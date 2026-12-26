/* Bài giảng song ngữ – Vật lí 10 – Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 3 Thuc hanh tinh sai so trong phep do - ghi ket qua do.pptx" (Google Drive) –
     đã đọc phần chữ: ôn Bài 2 (dùng ở Bài 2), I. Phép đo trực tiếp – gián tiếp (bình chia độ, cân; Phiếu 1 – đo tốc độ
     xe ô tô đồ chơi), II.1 Phân loại sai số (VD1 Hình 3.3 hai thước; VD2 Hình 3.2; VD3 Hình 3.4 cân trái cây),
     Phiếu 2 (cách tính sai số), Phiếu 3 (sai số phép đo gián tiếp), quy tắc làm tròn, các bước làm bài toán sai số,
     Luyện tập Câu 3 (Bảng 3.1: 5 lần đo s, t), Câu 1 (t = 2,2458 s; Δt = 0,00256 s), Câu 2 (a = 51 ± 1 cm, b = 49 ± 1 cm).
     Công thức (Equation) bị mất → dựng lại theo SGK. Mọi số liệu tính lại bằng máy (Python).
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 2;
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b03-sai-so-phep-do.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: vl10-bai03/sai-so.svg (vẽ lại song ngữ từ ../bai/hinh/vl10-b03-sai-so.svg), vl10-bai03/so-do-xe.svg; hình mới vl10-bai03/hai-thuoc.svg (VD1, vẽ lại
   theo ý Hình 3.3, bút chì dài 7,3 cm là số liệu minh hoạ), vl10-bai03/du-lieu-dau-ra.svg (sơ đồ NLd).
   Rà soát 13/12/2026: kiểm lại toàn bộ số liệu (không thấy sai); hình sai số slide 10 vẽ lại song ngữ thành
   vl10-bai03/sai-so.svg (thay ../bai/hinh/vl10-b03-sai-so.svg: dấu gạch trên chữ t hiển thị lỗi, thiếu phần tách sai số);
   thêm hình vl10-bai03/so-do-xe.svg (slide 13); thêm slide 15 thí nghiệm (PhET Pendulum Lab + video lỗi thị sai);
   đánh lại số slide trong mẹo; thêm khbd.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học.
   Kí hiệu: giá trị trung bình Ā, s̄, t̄, v̄ (dấu gạch trên); sai số dụng cụ ΔA_dc (en: instrument error).
   Thầy/cô nên kiểm tra lại:
   - Câu 3 (Bảng 3.1): PowerPoint ghi kết quả "0,6514 ± 0,00218 (m)", "3,514 ± 0,0218 (s)" (chưa làm tròn sai số). Ở đây
     làm tròn theo quy tắc: s = 0,6514 ± 0,0022 m; t = 3,514 ± 0,022 s (2 chữ số có nghĩa) hoặc 0,651 ± 0,002 m;
     3,51 ± 0,02 s (1 chữ số có nghĩa); v = 0,1854 ± 0,0018 m/s. Sai số dụng cụ lấy bằng nửa độ chia nhỏ nhất
     (0,0005 m; 0,005 s) như PowerPoint.
   - PowerPoint có một dòng "a. = 0,25 cm; b. = 0,05 cm" sau Phiếu 2 (không rõ ví dụ) – không đưa vào; VD1 dùng
     0,5 cm và 0,05 cm theo slide VD1 của PowerPoint.
   - Bảng dụng cụ đo (slide 7): độ chia nhỏ nhất là giá trị thường gặp ở phòng thí nghiệm, thầy/cô đối chiếu thiết bị
     của trường.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (4'), HĐ2.1. (9'), HĐ2.2. (13'), HĐ3. (15'), HĐ4. (4'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai03",
 "tomTat": "../#/bai/bai-3-thuc-hanh-tinh-sai-so-trong-phep-do-ghi-ket-qua-do",
 "tieuDe": {
  "vi": "Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo",
  "en": "Lesson 3. Practical: calculating measurement errors and recording results"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu); bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video; tệp bảng tính mẫu (Excel hoặc Google Trang tính).",
     "en": "Computer, TV (or projector); this bilingual slideshow; Internet for the PhET simulation and the video; a sample spreadsheet (Excel or Google Sheets)."
    },
    {
     "vi": "Phiếu học tập số 1–3 (theo PowerPoint của thầy); hình 3.1–3.4 SGK; hai thước (chia 1 cm và 1 mm), bút chì, cân, bình chia độ để minh hoạ.",
     "en": "Worksheets 1–3; textbook Figures 3.1–3.4; two rulers (1 cm and 1 mm divisions), a pencil, a balance and a measuring cylinder to show."
    },
    {
     "vi": "Mỗi nhóm: xe đồ chơi chạy pin, thước có độ chia nhỏ nhất 1 mm, đồng hồ đo thời gian (hoặc đồng hồ bấm giây) có độ chia nhỏ nhất 0,01 s, băng dính đánh dấu A, B.",
     "en": "For each group: a battery toy car, a ruler with 1 mm divisions, a timer (or stopwatch) with 0.01 s divisions, tape to mark A and B."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay; đọc trước Bài 3.",
     "en": "Physics 10 textbook, notebook, calculator; read Lesson 3 before class."
    },
    {
     "vi": "Nhóm 4 bạn: bảng nhóm, bút dạ; một máy tính hoặc điện thoại có bảng tính (nếu nhà trường cho phép).",
     "en": "Groups of four: a group board and markers; one computer or phone with a spreadsheet app (if the school allows)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, tên dụng cụ đo và cách đọc kết quả “A = Ā ± ΔA” bằng tiếng Anh. Lớp khá: Mức 3 – các nhóm trình bày báo cáo thực hành đo tốc độ xe đồ chơi bằng tiếng Anh (chương Mở đầu không có dự án cuối chương trong tài liệu). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the names of the instruments and how to read “A = Ā ± ΔA” aloud in English. Stronger classes: Level 3 – groups present their practical report on the speed of a toy car in English (the guide has no end-of-chapter project for the Introduction chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "measurement",
     "am": "/ˈmeʒəmənt/",
     "nghia": "phép đo",
     "cau": "A measurement compares a quantity with a unit of the same kind."
    },
    {
     "tu": "direct measurement",
     "am": "/dəˈrekt ˈmeʒəmənt/",
     "nghia": "phép đo trực tiếp",
     "cau": "Measuring the length of a book with a ruler is a direct measurement."
    },
    {
     "tu": "indirect measurement",
     "am": "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "nghia": "phép đo gián tiếp",
     "cau": "Finding the speed v = s / t from s and t is an indirect measurement."
    },
    {
     "tu": "range / smallest division",
     "am": "/reɪndʒ/ · /ˈsmɔːlɪst dɪˈvɪʒn/",
     "nghia": "giới hạn đo / độ chia nhỏ nhất",
     "cau": "This ruler has a range of 30 cm and a smallest division of 1 mm."
    },
    {
     "tu": "instrument error",
     "am": "/ˈɪnstrəmənt ˈerə(r)/",
     "nghia": "sai số dụng cụ",
     "cau": "The instrument error is usually half of the smallest division."
    },
    {
     "tu": "set to zero",
     "am": "/set tə ˈzɪərəʊ/",
     "nghia": "hiệu chỉnh về số 0",
     "cau": "Set the newton meter to zero before you hang the weight on it."
    },
    {
     "tu": "systematic error",
     "am": "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "nghia": "sai số hệ thống",
     "cau": "A balance that is not set to zero gives a systematic error."
    },
    {
     "tu": "random error",
     "am": "/ˈrændəm ˈerə(r)/",
     "nghia": "sai số ngẫu nhiên",
     "cau": "We measure many times and take the mean to reduce random error."
    },
    {
     "tu": "mean value",
     "am": "/miːn ˈvæljuː/",
     "nghia": "giá trị trung bình",
     "cau": "The mean value of 24.1 cm, 24.3 cm and 24.2 cm is 24.2 cm."
    },
    {
     "tu": "absolute error",
     "am": "/ˈæbsəluːt ˈerə(r)/",
     "nghia": "sai số tuyệt đối",
     "cau": "The absolute error ΔA has the same unit as the quantity A."
    },
    {
     "tu": "relative error",
     "am": "/ˈrelətɪv ˈerə(r)/",
     "nghia": "sai số tỉ đối",
     "cau": "A smaller relative error means a more accurate measurement."
    },
    {
     "tu": "significant figure",
     "am": "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/",
     "nghia": "chữ số có nghĩa",
     "cau": "The number 0.0260 has three significant figures."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách đo",
       "en": "Describing how to measure"
      },
      "mau": [
       "First, we set the stopwatch to zero. Then we measure the time five times.",
       "We measure the distance directly with a tape measure."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại, so sánh sai số",
       "en": "Classifying and comparing errors"
      },
      "mau": [
       "This is a systematic error because it is repeated in every measurement.",
       "The relative error of t is larger than the relative error of s."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và ghi kết quả đo",
       "en": "Reading and recording results"
      },
      "mau": [
       "The mean value of t is 3.514 seconds.",
       "The speed is 0.185 plus or minus 0.002 metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân, đề xuất cách khắc phục",
       "en": "Explaining causes and suggesting improvements"
      },
      "mau": [
       "The results are different because of our reaction time.",
       "To reduce random error, we should measure many times and take the mean."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi gọi tên dụng cụ và đọc độ chia nhỏ nhất, phân loại sai số theo mẫu “This is a … error because …”, đọc to kết quả “A equals A bar plus or minus delta A”, trình bày bảng số liệu của nhóm, trả lời hộp quà và viết phiếu ra lớp.",
     "en": "Ss produce English when they name the instruments and read the smallest division, classify errors with “This is a … error because …”, read results aloud (“A equals A bar plus or minus delta A”), present their group's data table, answer the mystery boxes and write the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phép đo trực tiếp, gián tiếp; dụng cụ đo cơ bản (giới hạn đo, độ chia nhỏ nhất); sai số hệ thống, sai số ngẫu nhiên; sai số tuyệt đối, sai số tỉ đối; chữ số có nghĩa, cách ghi kết quả; sai số của phép đo gián tiếp; thực hành đo tốc độ xe đồ chơi.",
     "en": "Direct and indirect measurements; basic instruments (range, smallest division); systematic and random errors; absolute and relative errors; significant figures and how to write results; errors of indirect measurements; a practical on the speed of a toy car."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả cách đo, phân loại sai số, đọc kết quả và giải thích nguyên nhân sai số.",
     "en": "Use the key words and the sentence frames in b) to describe measuring, classify errors, read results and explain the causes of errors."
    },
    "cognition": {
     "vi": "Phân loại phép đo, loại sai số; tính giá trị trung bình, sai số tuyệt đối, tỉ đối; so sánh độ chính xác của các phép đo; đánh giá số liệu nghi ngờ ghi nhầm (liên hệ dữ liệu cho AI).",
     "en": "Classify measurements and errors; calculate mean values, absolute and relative errors; compare how accurate measurements are; judge a reading that may be a mistake (link to data for AI)."
    },
    "culture": {
     "vi": "Trung thực, khách quan khi ghi số liệu; làm việc nhóm có phân vai; liên hệ đo đạc trong đời sống (cân hàng ở chợ chưa chỉnh về số 0, bấm giờ thi chạy ở trường).",
     "en": "Honesty and objectivity with data; group work with clear roles; measuring in daily life (a market scale not set to zero, timing a school running race)."
    }
   },
   "phieu": {
    "tomTat": [
     "A measurement compares a quantity with a unit. In a direct measurement we read the value on an instrument; in an indirect measurement we calculate it with a formula.",
     "Before measuring, check the range and the smallest division, and set the instrument to zero. The instrument error is usually half of the smallest division.",
     "A systematic error is repeated in every measurement; a random error makes the results scatter around the mean value. To reduce random error, measure many times and take the mean.",
     "Mean value: Ā = (A₁ + A₂ + … + Aₙ)/n. Absolute error: ΔA = ΔĀ + ΔA_dc. Relative error: δA = ΔA/Ā · 100%. Write the result as A = Ā ± ΔA.",
     "Round the absolute error to one or two significant figures, then round the mean value to the same decimal place. For a sum or difference, add the absolute errors; for a product or quotient, add the relative errors."
    ],
    "viDu": {
     "de": "A student times a ball rolling down a slope five times with a stopwatch whose smallest division is 0.01 s: 2.03 s, 2.05 s, 2.01 s, 2.03 s, 2.03 s. Find the mean time, the absolute error and the relative error, and write the result.",
     "buoc": [
      "Step 1 – Find the mean value: t̄ = (2.03 + 2.05 + 2.01 + 2.03 + 2.03) / 5 = 10.15 / 5 = 2.03 s.",
      "Step 2 – Find the absolute error: Δt₁…Δt₅ = 0; 0.02; 0.02; 0; 0 s, so Δt̄ = 0.04 / 5 = 0.008 s. The instrument error is 0.01 / 2 = 0.005 s, so Δt = 0.008 + 0.005 = 0.013 s.",
      "Step 3 – Find the relative error and write the result: δt = 0.013 / 2.03 · 100% ≈ 0.64%. Rounding Δt to one significant figure: t = 2.03 ± 0.01 s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is an indirect measurement?",
      "chon": [
       "Measuring the mass of a bag with a balance.",
       "Measuring the length of a desk with a tape measure.",
       "Finding the density of a stone from its mass and its volume.",
       "Measuring the time of a race with a stopwatch."
      ],
      "dung": 2,
      "dap": "C. The density D = m/V is calculated with a formula from m and V, which are measured directly."
     },
     {
      "loai": "ghep",
      "de": "Match each term with its meaning.",
      "cap": [
       [
        "systematic error",
        "an error that follows a pattern and is repeated in every measurement"
       ],
       [
        "random error",
        "an error that makes the results scatter around the mean value"
       ],
       [
        "absolute error",
        "the error with the same unit as the quantity, written after the ± sign"
       ],
       [
        "relative error",
        "the absolute error divided by the mean value, as a percentage"
       ]
      ],
      "dap": "1 – repeated in every measurement; 2 – results scatter around the mean; 3 – same unit, written after ±; 4 – absolute error divided by the mean value, as a percentage."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: To reduce random error, we measure ______ times and take the ______ value. The instrument error is usually ______ of the smallest division. Before measuring, we set the instrument to ______.",
      "dap": "many; mean; half; zero."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The relative error shows how accurate a measurement is.",
        "dung": true
       },
       {
        "en": "Measuring many times removes a systematic error.",
        "dung": false
       },
       {
        "en": "The absolute error has the same unit as the measured quantity.",
        "dung": true
       },
       {
        "en": "The number 0.0050 has four significant figures.",
        "dung": false
       }
      ],
      "dap": "a True. b False: measuring many times reduces random error; a systematic error needs setting to zero or a better instrument. c True. d False: the zeros at the front are not significant, so 0.0050 has two significant figures (5 and the last 0)."
     },
     {
      "loai": "chon",
      "de": "The mean time is 2.031 s and the absolute error is 0.013 s. Which result is written correctly with the error rounded to one significant figure?",
      "chon": [
       "t = 2.031 ± 0.013 s",
       "t = 2.031 ± 0.01 s",
       "t = 2.03 ± 0.01 s",
       "t = 2.0 ± 0.01 s"
      ],
      "dung": 2,
      "dap": "C. Round the error first: 0.013 s ≈ 0.01 s (two decimal places), then round the mean to two decimal places: 2.03 s."
     },
     {
      "loai": "tinh",
      "de": "The mass of an object is measured four times with an electronic balance whose smallest division is 0.1 g: 25.3 g, 25.5 g, 25.4 g, 25.4 g. Find the mean mass, the absolute error and the relative error, and write the result.",
      "dap": "m̄ = (25.3 + 25.5 + 25.4 + 25.4) / 4 = 25.4 g. Δm₁…Δm₄ = 0.1; 0.1; 0; 0 g → Δm̄ = 0.2 / 4 = 0.05 g. Instrument error = 0.05 g → Δm = 0.05 + 0.05 = 0.10 g. δm = 0.10 / 25.4 · 100% ≈ 0.39%. Result: m = 25.4 ± 0.1 g."
     },
     {
      "loai": "tinh",
      "de": "A toy car travels s = 1.20 ± 0.01 m in t = 2.40 ± 0.02 s. Calculate its speed v = s/t, the relative error and the absolute error of v, and write the result.",
      "dap": "v̄ = 1.20 / 2.40 = 0.500 m/s. δv = δs + δt = 0.01/1.20 + 0.02/2.40 ≈ 0.83% + 0.83% ≈ 1.7%. Δv = 0.500 × 0.0167 ≈ 0.008 m/s. Result: v = 0.500 ± 0.008 m/s."
     },
     {
      "loai": "giaiThich",
      "de": "To find the period of a pendulum, a student times 10 oscillations and divides by 10 instead of timing just one oscillation. Explain why this is better.",
      "dap": "The main error comes from the reaction time when we start and stop the stopwatch, and it is about the same for one oscillation or for ten. When we divide the time of 10 oscillations by 10, this error is also divided by 10, so the absolute and relative errors of the period are about 10 times smaller."
     }
    ],
    "nguon": "Phiếu do tổ biên soạn theo mẫu Worksheet (Summary – Worked example – Questions) trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng); nội dung theo SGK Bài 3 và các slide của bài giảng; số liệu ví dụ và câu tính do tổ đặt, đã tự kiểm tra mọi đáp số."
   },
   "docCongThuc": [
    [
     "Ā = (A₁ + A₂ + … + Aₙ)/n",
     "A bar equals A one plus A two plus … plus A n, all over n",
     "The mean value of n measurements."
    ],
    [
     "ΔAᵢ = |Ā − Aᵢ|",
     "delta A i equals the absolute value of A bar minus A i",
     "The absolute error of each measurement."
    ],
    [
     "ΔA = ΔĀ + ΔA_dc",
     "delta A equals delta A bar plus the instrument error",
     "The absolute error of the measurement: the mean absolute error plus the instrument error."
    ],
    [
     "δA = ΔA/Ā · 100%",
     "small delta A equals delta A over A bar, times one hundred per cent",
     "The relative error: it shows how accurate the measurement is."
    ],
    [
     "A = Ā ± ΔA",
     "A equals A bar plus or minus delta A",
     "How to write the result of a measurement."
    ],
    [
     "v = s/t → δv = δs + δt",
     "v equals s over t, so small delta v equals small delta s plus small delta t",
     "For a quotient (or a product), add the relative errors."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt phép đo trực tiếp, gián tiếp; sai số hệ thống, sai số ngẫu nhiên và nêu cách khắc phục.",
      "en": "Tells direct from indirect measurements and systematic from random errors, and says how to reduce them."
     },
     {
      "vi": "Tính đúng giá trị trung bình, sai số tuyệt đối (cộng sai số dụng cụ), sai số tỉ đối; tính sai số của phép đo gián tiếp.",
      "en": "Calculates the mean value, the absolute error (with the instrument error) and the relative error correctly; finds the error of an indirect measurement."
     },
     {
      "vi": "Ghi kết quả đúng dạng A = Ā ± ΔA, làm tròn đúng chữ số có nghĩa; ghi số liệu trung thực.",
      "en": "Writes results as A = Ā ± ΔA with correct rounding and significant figures; records data honestly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: direct / indirect measurement, systematic error, random error, absolute error, relative error, mean value.",
      "en": "Uses the key words correctly: direct / indirect measurement, systematic error, random error, absolute error, relative error, mean value."
     },
     {
      "vi": "Đọc to được kết quả đo (“… plus or minus …”) và phân loại sai số theo mẫu “This is a … error because …”.",
      "en": "Reads results aloud (“… plus or minus …”) and classifies errors with “This is a … error because …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết kết quả bằng tiếng Anh rồi đọc to: t̄ = 1,52 s; Δt = 0,02 s.",
      "en": "Write the result in English and read it aloud: t̄ = 1.52 s; Δt = 0.02 s."
     },
     {
      "vi": "Một cái cân chưa chỉnh về số 0. Đây là sai số gì? Khắc phục thế nào?",
      "en": "A balance is not set to zero. What kind of error is this? How can you fix it?"
     },
     {
      "vi": "Ghép từ với nghĩa: systematic error, random error, absolute error, relative error – sai số ngẫu nhiên, sai số tỉ đối, sai số hệ thống, sai số tuyệt đối.",
      "en": "Match the words with their meanings: systematic error, random error, absolute error, relative error."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vì sao mỗi bạn đo một kết quả khác nhau? (4 phút)",
     "en": "Activity 1. Warm-up: why does each student get a different result? (4 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 4,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Tạo nhu cầu học: vì sao nhiều lần đo cùng một đại lượng cho kết quả khác nhau và phải ghi kết quả thế nào.",
     "en": "Raise the question: why repeated measurements differ and how to write the result."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI trong bài; tình huống ba bạn đo quyển sách được 24,1 cm; 24,3 cm; 24,2 cm.",
     "en": "Objectives, digital skills and AI; three students measure a book: 24.1 cm, 24.3 cm, 24.2 cm."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh về nguyên nhân sai khác; lựa chọn cách ghi 24,2 ± 0,1 cm.",
     "en": "Students' guesses about the causes; the choice 24.2 ± 0.1 cm."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chiếu tình huống ba bạn đo quyển sách, hỏi vì sao kết quả khác nhau và nên ghi thế nào (slide 5, 1 phút).",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3, 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T shows three students' results for one book and asks why they differ and how to write the length (slide 5, 1 minute).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 3: measurement errors.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 3: sai số trong phép đo."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Three students measure one book. Why are the results different?",
        "Ba bạn đo một quyển sách. Vì sao kết quả khác nhau?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; suy nghĩ cá nhân, chọn một cách ghi kết quả.",
      "en": "Ss read the vocabulary list and repeat the words after T; Ss think alone and choose one way to write the result.",
      "noi": [
       [
        "Listen and repeat after me.",
        "Nghe và nhắc lại theo thầy/cô."
       ],
       [
        "Guess first, then we will check.",
        "Đoán trước đã, rồi chúng ta kiểm tra."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cả lớp giơ tay bình chọn đáp án; 1–2 học sinh nêu lí do (khuyến khích dùng mẫu câu “The mean value is …”).",
      "en": "The class votes by raising hands; 1–2 Ss give a reason (encourage the frame “The mean value is …”).",
      "noi": [
       [
        "Hands up for answer A.",
        "Ai chọn A giơ tay."
       ],
       [
        "Why do you choose it?",
        "Vì sao em chọn đáp án đó?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phép đo nào cũng có sai số; kết quả ghi bằng giá trị trung bình kèm sai số; vào bài.",
      "en": "T concludes: every measurement has an error; we write the mean value with its error; T moves on to the lesson.",
      "noi": [
       [
        "Nobody is cheating. Every measurement has an error.",
        "Không ai gian lận cả. Phép đo nào cũng có sai số."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Phép đo và sai số (9 phút)",
     "en": "Activity 2.1. Measurements and errors (9 min)"
    },
    "slide": [
     6,
     9
    ],
    "tiet": 1,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phân biệt phép đo trực tiếp và gián tiếp; biết giới hạn đo, độ chia nhỏ nhất và sai số dụng cụ của một số dụng cụ đo cơ bản. Phân biệt sai số hệ thống và sai số ngẫu nhiên, nêu cách khắc phục; tính được sai số tuyệt đối, sai số tỉ đối của phép đo trực tiếp và gián tiếp; ghi đúng kết quả đo.",
     "en": "Tell direct from indirect measurements; know the range, smallest division and instrument error of basic instruments. Tell systematic from random errors and how to reduce them; calculate absolute and relative errors of direct and indirect measurements; write results correctly."
    },
    "noiDung": {
     "vi": "Bảng so sánh trực tiếp – gián tiếp (D = m/V, v = s/t); Phiếu 1 – Câu 2 (đo tốc độ xe đồ chơi); bảng dụng cụ đo độ dài, lực, thời gian, nhiệt độ, khối lượng. VD1 hai thước (Hình 3.3); VD2, VD3 nguyên nhân sai số (Hình 3.2, 3.4); công thức Ā, ΔAᵢ, ΔĀ, ΔA_dc, ΔA; δA; quy tắc làm tròn; sai số của tổng, hiệu, tích, thương; các bước giải bài toán sai số.",
     "en": "The direct–indirect table (D = m/V, v = s/t); Worksheet 1, Question 2 (speed of a toy car); the instrument table. Example 1 with two rulers; Examples 2–3 on causes of errors; formulas for Ā, ΔAᵢ, ΔĀ, ΔA_dc, ΔA and δA; rounding rules; errors of sums, differences, products and quotients; the solving steps."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1 hoàn chỉnh; câu trả lời “sai số dụng cụ nhiệt kế chia 1 °C là 0,5 °C”. Phiếu học tập 2, 3; vở ghi công thức; câu trả lời chọn thước b (VD1) và ghi kết quả 25,36 ± 0,12.",
     "en": "Completed Worksheet 1; the answer “0.5 °C” for a thermometer with 1 °C divisions. Worksheets 2–3; formulas in notebooks; answers: ruler b (Example 1) and the result 25.36 ± 0.12."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng so sánh (slide 6), giao cặp đôi làm Phiếu 1 trong 2 phút; cho học sinh tự đọc bảng dụng cụ đo, quan sát dụng cụ trên bàn và tìm độ chia nhỏ nhất (slide 7, 1 phút). GV chiếu VD1, VD2, VD3 (slide 8–9), giao nhóm chỉ ra nguyên nhân và loại sai số; phát Phiếu 2 (slide 10–11) và Phiếu 3 (slide 12), mỗi phiếu 3 phút.",
      "en": "T shows the comparison table (slide 6) and gives pairs 2 minutes for Worksheet 1; Ss read the instrument table by themselves, look at the instrument on their desk and find its smallest division (slide 7, 1 minute). T shows Examples 1, 2 and 3 (slides 8–9) and asks groups to find the cause and the kind of each error; T hands out Worksheet 2 (slides 10–11) and Worksheet 3 (slide 12), 3 minutes for each.",
      "noi": [
       [
        "Work in pairs. Is it a direct or an indirect measurement?",
        "Làm theo cặp. Đây là phép đo trực tiếp hay gián tiếp?"
       ],
       [
        "Look at the instrument on your desk. Find its smallest division.",
        "Quan sát dụng cụ trên bàn. Tìm độ chia nhỏ nhất của nó."
       ],
       [
        "Look at the picture. What causes this error?",
        "Quan sát hình. Điều gì gây ra sai số này?"
       ],
       [
        "Is it a systematic error or a random error?",
        "Đây là sai số hệ thống hay sai số ngẫu nhiên?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, phân loại ví dụ trực tiếp – gián tiếp; đọc độ chia nhỏ nhất trên dụng cụ. Nhóm quan sát hình, thảo luận; học sinh chép công thức, tính ví dụ bằng máy tính cầm tay; GV hỗ trợ nhóm chậm.",
      "en": "Ss discuss in pairs and sort the examples into direct and indirect measurements; Ss read the smallest division on the instrument. Groups look at the pictures and discuss; Ss copy the formulas and work out the examples with a calculator; T helps slower groups.",
      "noi": [
       [
        "Use your calculator. Find the mean value first.",
        "Dùng máy tính cầm tay. Tính giá trị trung bình trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trình bày Câu 2 (các bước đo tốc độ xe); học sinh trả lời câu hỏi về sai số dụng cụ của nhiệt kế. Nhóm trình bày phân loại sai số (mẫu câu “This is a systematic error because …”); học sinh lên bảng tính ví dụ 0,400 ± 0,002 s và ghi kết quả có làm tròn; nhóm khác nhận xét.",
      "en": "A pair presents Question 2 (the steps to measure the speed of the car); Ss answer the question on the instrument error of a thermometer. Groups present how they sorted the errors (frame: “This is a systematic error because …”); a student works out the example 0.400 ± 0.002 s on the board and rounds the result; other groups comment.",
      "noi": [
       [
        "A thermometer has a smallest division of 1 °C. What is its instrument error?",
        "Nhiệt kế có độ chia nhỏ nhất 1 °C. Sai số dụng cụ là bao nhiêu?"
       ],
       [
        "Can you read the result aloud?",
        "Em đọc to kết quả được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa phép đo trực tiếp, gián tiếp; sai số dụng cụ thường lấy bằng nửa độ chia nhỏ nhất (dụng cụ hiện số: theo nhà sản xuất). GV chốt: ΔA = ΔĀ + ΔA_dc; δA = ΔA / Ā · 100%; ghi A = Ā ± ΔA; tổng, hiệu cộng sai số tuyệt đối; tích, thương cộng sai số tỉ đối.",
      "en": "T concludes with the definitions of direct and indirect measurements; the instrument error is usually half of the smallest division (for digital instruments: as given by the maker). T concludes: ΔA = ΔĀ + ΔA_dc; δA = ΔA / Ā · 100%; write A = Ā ± ΔA; for a sum or difference add the absolute errors; for a product or quotient add the relative errors.",
      "noi": [
       [
        "The instrument error is usually half of the smallest division.",
        "Sai số dụng cụ thường bằng một nửa độ chia nhỏ nhất."
       ],
       [
        "A equals A bar plus or minus delta A.",
        "A bằng A trung bình cộng trừ đenta A."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Cách tính sai số và ghi kết quả đo (13 phút)",
     "en": "Activity 2.2. Calculating errors and writing results (13 min)"
    },
    "slide": [
     10,
     12
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phân biệt sai số hệ thống và sai số ngẫu nhiên, nêu cách khắc phục; tính được sai số tuyệt đối, sai số tỉ đối của phép đo trực tiếp và gián tiếp; ghi đúng kết quả đo.",
     "en": "Tell systematic from random errors and how to reduce them; calculate absolute and relative errors of direct and indirect measurements; write results correctly."
    },
    "noiDung": {
     "vi": "VD1 hai thước (Hình 3.3); VD2, VD3 nguyên nhân sai số (Hình 3.2, 3.4); công thức Ā, ΔAᵢ, ΔĀ, ΔA_dc, ΔA; δA; quy tắc làm tròn; sai số của tổng, hiệu, tích, thương; các bước giải bài toán sai số.",
     "en": "Example 1 with two rulers; Examples 2–3 on causes of errors; formulas for Ā, ΔAᵢ, ΔĀ, ΔA_dc, ΔA and δA; rounding rules; errors of sums, differences, products and quotients; the solving steps."
    },
    "sanPham": {
     "vi": "Phiếu học tập 2, 3; vở ghi công thức; câu trả lời chọn thước b (VD1) và ghi kết quả 25,36 ± 0,12.",
     "en": "Worksheets 2–3; formulas in notebooks; answers: ruler b (Example 1) and the result 25.36 ± 0.12."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu VD1, VD2, VD3 (slide 8–9), giao nhóm chỉ ra nguyên nhân và loại sai số; phát Phiếu 2 (slide 10–11) và Phiếu 3 (slide 12), mỗi phiếu 3 phút.",
      "en": "T shows Examples 1, 2 and 3 (slides 8–9) and asks groups to find the cause and the kind of each error; T hands out Worksheet 2 (slides 10–11) and Worksheet 3 (slide 12), 3 minutes for each.",
      "noi": [
       [
        "Look at the picture. What causes this error?",
        "Quan sát hình. Điều gì gây ra sai số này?"
       ],
       [
        "Is it a systematic error or a random error?",
        "Đây là sai số hệ thống hay sai số ngẫu nhiên?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm quan sát hình, thảo luận; học sinh chép công thức, tính ví dụ bằng máy tính cầm tay; GV hỗ trợ nhóm chậm.",
      "en": "Groups look at the pictures and discuss; Ss copy the formulas and work out the examples with a calculator; T helps slower groups.",
      "noi": [
       [
        "Use your calculator. Find the mean value first.",
        "Dùng máy tính cầm tay. Tính giá trị trung bình trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày phân loại sai số (mẫu câu “This is a systematic error because …”); học sinh lên bảng tính ví dụ 0,400 ± 0,002 s và ghi kết quả có làm tròn; nhóm khác nhận xét.",
      "en": "Groups present how they sorted the errors (frame: “This is a systematic error because …”); a student works out the example 0.400 ± 0.002 s on the board and rounds the result; other groups comment.",
      "noi": [
       [
        "Can you read the result aloud?",
        "Em đọc to kết quả được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ΔA = ΔĀ + ΔA_dc; δA = ΔA / Ā · 100%; ghi A = Ā ± ΔA; tổng, hiệu cộng sai số tuyệt đối; tích, thương cộng sai số tỉ đối.",
      "en": "T concludes: ΔA = ΔĀ + ΔA_dc; δA = ΔA / Ā · 100%; write A = Ā ± ΔA; for a sum or difference add the absolute errors; for a product or quotient add the relative errors.",
      "noi": [
       [
        "A equals A bar plus or minus delta A.",
        "A bằng A trung bình cộng trừ đenta A."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Thực hành đo thời gian và luyện tập (15 phút)",
     "en": "Activity 3. Practical: timing and practice (15 min)"
    },
    "slide": [
     13,
     18
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm.",
     "en": "Methods: practice. Techniques: group work."
    },
    "mucTieu": {
     "vi": "Thực hiện được phép đo trực tiếp s, t và phép đo gián tiếp v; xử lí số liệu, tính sai số, ghi kết quả; rèn tính trung thực khi ghi số liệu. Dùng bảng tính tính giá trị trung bình và sai số, lưu tệp (1.3.NC1a, 5.2.NC1b); xử lí sự cố thường gặp (5.1.NC1a); hiểu chất lượng dữ liệu đầu vào quyết định độ tin cậy của kết quả và của mô hình AI (NLc, NLd). Vận dụng quy tắc làm tròn và sai số của phép đo gián tiếp.",
     "en": "Carry out direct measurements of s and t and an indirect measurement of v; process data, find errors and write results honestly. Use a spreadsheet for means and errors and save the file; fix common problems; understand that input data quality decides how reliable results and AI models are (NLc, NLd). Apply the rounding rules and the errors of indirect measurements."
    },
    "noiDung": {
     "vi": "Sơ đồ đo xe đồ chơi; Bảng 3.1 (5 lần đo s, t); xử lí a–f: Δs = 0,00218 m, Δt = 0,0218 s, v̄ ≈ 0,1854 m/s, δv ≈ 0,96%, v = 0,1854 ± 0,0018 m/s; slide 15 (thêm): con lắc PhET đo 10 dao động 5 lần, video lỗi thị sai. Hàm AVERAGE, ABS, AVEDEV; dấu $ cố định ô; sự cố dấu phẩy – dấu chấm, chế độ Fix; tình huống ghi nhầm 0,605 m → Δs ≈ 0,013 m (gấp khoảng 6 lần); sơ đồ mục tiêu – dữ liệu – xử lí – đầu ra. Câu 1: t̄ = 2,2458 s, Δt = 0,00256 s; Câu 2: a = 51 ± 1 cm, b = 49 ± 1 cm.",
     "en": "The toy-car diagram; Table 3.1; steps a–f: Δs = 0.00218 m, Δt = 0.0218 s, v̄ ≈ 0.1854 m/s, δv ≈ 0.96%, v = 0.1854 ± 0.0018 m/s; slide 15 (extra): PhET pendulum, parallax-error video. AVERAGE, ABS, AVEDEV; the $ sign; decimal comma problems and Fix mode; a wrong reading 0.605 m → Δs ≈ 0.013 m (about 6 times larger); the goal–data–processing–output diagram. Question 1: t̄ = 2.2458 s, Δt = 0.00256 s; Question 2: a = 51 ± 1 cm, b = 49 ± 1 cm."
    },
    "sanPham": {
     "vi": "Bảng số liệu của nhóm; bài xử lí số liệu Câu 3; (nếu làm slide 15) bảng 5 lần đo 10 dao động và chu kì T kèm sai số. Tệp bảng tính của nhóm (đặt tên theo nhóm); câu trả lời về cách phát hiện số liệu sai và vì sao không được tự ý xoá số liệu. Đáp án Câu 1: 2,246 ± 0,003 s; 2,2458 ± 0,0026 s. Câu 2: B (a − b, 100%).",
     "en": "Each group's data table; the worked Question 3; (if slide 15 is used) the pendulum table and T with its error. Each group's spreadsheet file; answers on spotting a wrong reading and why we must not just delete data. Answers: Question 1 – 2.246 ± 0.003 s and 2.2458 ± 0.0026 s; Question 2 – B (a − b, 100%)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát dụng cụ, chia vai trong nhóm (thả xe, bấm giờ, ghi chép), nhắc an toàn (slide 13); giao nhóm xử lí số liệu theo các ý a–f (slide 14); slide 15 (nếu có mạng, còn giờ hoặc lớp không có xe): đo chu kì con lắc ảo, xem video. GV làm mẫu nhập cột s và công thức (slide 16), giao nhóm làm tiếp; chiếu tình huống ghi nhầm số liệu (slide 17), giao cặp đôi chỉ ra mục tiêu, dữ liệu, đầu ra. GV chiếu Câu 1, Câu 2 (slide 18), giao làm cá nhân 2 phút.",
      "en": "T hands out the equipment, gives roles in each group (release the car, use the stopwatch, record the data) and reminds Ss about safety (slide 13); groups process the data in steps a–f (slide 14); slide 15 (if there is internet, time, or no toy car): time a virtual pendulum and watch the video. T demonstrates how to enter the s column and the formulas (slide 16), then groups continue; T shows the case of a wrong reading (slide 17) and asks pairs to name the goal, the data and the output. T shows Questions 1 and 2 (slide 18); Ss work alone for 2 minutes.",
      "noi": [
       [
        "Who releases the car? Who uses the stopwatch? Who writes the data?",
        "Ai thả xe? Ai bấm giờ? Ai ghi số liệu?"
       ],
       [
        "Measure the time five times and write down every result.",
        "Đo thời gian năm lần và ghi lại mọi kết quả."
       ],
       [
        "Type the formula, then press Enter.",
        "Gõ công thức, rồi nhấn Enter."
       ],
       [
        "Which reading looks wrong? How do you know?",
        "Số liệu nào có vẻ sai? Làm sao em biết?"
       ],
       [
        "Work alone for two minutes, then check with your partner.",
        "Làm cá nhân hai phút, rồi kiểm tra với bạn bên cạnh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo s một lần cẩn thận, đo t 5 lần, ghi trung thực; tính bằng máy tính cầm tay; GV quan sát thao tác bấm giờ, đặt mắt. Nhóm nhập số liệu, gõ công thức, so sánh với kết quả máy tính cầm tay; cặp đôi thảo luận về chất lượng dữ liệu. Học sinh làm cá nhân rồi kiểm tra chéo với bạn bên cạnh.",
      "en": "Groups measure s once carefully and t five times, and record honestly; Ss calculate with a calculator; T watches how Ss use the stopwatch and where they put their eyes. Groups enter the data, type the formulas and compare with their calculator results; pairs discuss data quality. Ss work alone, then check each other's answers in pairs.",
      "noi": [
       [
        "Put your eye level with the mark.",
        "Đặt mắt ngang vạch chia."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 nhóm treo bảng số liệu và kết quả v; lớp so sánh với bảng mẫu 3.1, nhận xét nguyên nhân sai số. Một nhóm chiếu bảng tính, giải thích công thức; học sinh nêu cách phát hiện số liệu sai. Học sinh giơ tay chọn đáp án Câu 2; một học sinh trình bày Câu 1 trên bảng.",
      "en": "1–2 groups put up their data table and their result for v; the class compares it with Table 3.1 and comments on the causes of errors. One group shows its spreadsheet and explains the formulas; Ss say how to spot a wrong reading. Ss raise their hands to choose the answer to Question 2; one student presents Question 1 on the board.",
      "noi": [
       [
        "The speed is … plus or minus … metres per second.",
        "Tốc độ là … cộng trừ … mét trên giây."
       ],
       [
        "Please explain your formula to the class.",
        "Em giải thích công thức cho cả lớp."
       ],
       [
        "Which quantity has the largest relative error?",
        "Đại lượng nào có sai số tỉ đối lớn nhất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước xử lí số liệu, cách làm tròn sai số; thời gian đo kém chính xác hơn quãng đường (δt > δs); đo nhiều dao động rồi chia giúp giảm sai số do phản xạ. GV chốt: máy tính nhanh nhưng không tự biết dữ liệu sai; với AI, thu thập và làm sạch dữ liệu rất quan trọng; chỉ loại số liệu khi có bằng chứng ghi nhầm. GV chốt: làm tròn sai số trước rồi làm tròn giá trị trung bình; hiệu của hai số gần nhau có sai số tỉ đối rất lớn.",
      "en": "T sums up the steps of data processing and how to round the error; the time is less accurate than the distance (δt > δs); timing many oscillations and dividing reduces the reaction-time error. T concludes: a computer is fast but cannot tell that data is wrong; for AI, collecting and cleaning data is very important; remove a reading only when there is evidence of a mistake. T concludes: round the error first, then round the mean value; the difference of two close numbers has a very large relative error.",
      "noi": [
       [
        "Good data gives good results. This is also true for AI.",
        "Dữ liệu tốt cho kết quả tốt. Điều này cũng đúng với AI."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: báo cáo phép đo (4 phút)",
     "en": "Activity 4. Application: reporting a measurement (4 min)"
    },
    "slide": [
     19,
     22
    ],
    "tiet": 1,
    "phut": 4,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Hệ thống kiến thức; vận dụng đo và tính sai số với tình huống thực tế ở nhà. Củng cố kiến thức sai số và thuật ngữ tiếng Anh của bài khi còn thời gian.",
     "en": "Sum up the lesson; apply measuring and error calculation at home. Review the errors and the English terms if there is time."
    },
    "noiDung": {
     "vi": "Khung ghi nhớ: phép đo, loại sai số, công thức, cách ghi kết quả; nhiệm vụ: báo cáo thực hành, đo 5 lần thời gian đi bộ 10 m, đọc trước Bài 4. Các hộp câu hỏi về sai số; ghép thẻ thuật ngữ (absolute error, relative error, mean value…).",
     "en": "Key points; homework: the practical report, timing a 10 m walk five times, reading Lesson 4. Question boxes on errors; matching cards (absolute error, relative error, mean value…)."
    },
    "sanPham": {
     "vi": "Báo cáo thực hành của nhóm (kèm tệp bảng tính); bài đo thời gian đi bộ 10 m của cá nhân (nộp buổi sau). Câu trả lời của các đội; bảng ghép thuật ngữ đúng.",
     "en": "Each group's practical report with its spreadsheet; each student's 10 m walk results (next lesson). The teams' answers; the correct matching."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV mời học sinh nhắc lại công thức sai số; giao nhiệm vụ về nhà và mẫu báo cáo (slide 19); phát phiếu ra lớp (3 câu, có câu ghép từ khoá). GV chia lớp thành 2–4 đội, nêu luật chơi (slide 20); chiếu thẻ ghép thuật ngữ (slide 21).",
      "en": "T asks Ss to say the error formulas again; T gives the homework and the report template (slide 19); T hands out the exit ticket (3 items, one on key words). T divides the class into 2–4 teams and explains the rules (slide 20); T shows the word-matching cards (slide 21).",
      "noi": [
       [
        "What is the difference between absolute and relative error?",
        "Sai số tuyệt đối và sai số tỉ đối khác nhau thế nào?"
       ],
       [
        "Write down your homework.",
        "Ghi bài tập về nhà."
       ],
       [
        "Each team chooses a box.",
        "Mỗi đội chọn một hộp."
       ],
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tóm tắt bằng lời, ghi nhiệm vụ, làm phiếu ra lớp; ở nhà làm báo cáo, đo thời gian đi bộ 10 m. Các đội chọn hộp, trả lời; học sinh ghép thẻ Anh – Việt.",
      "en": "Ss sum up in their own words, write down the homework and do the exit ticket; at home they write the report and time a 10 m walk. Teams choose boxes and answer; Ss match the English and Vietnamese cards.",
      "noi": [
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có 20 giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nộp phiếu ra lớp; buổi sau nhóm nộp báo cáo, GV gọi 2–3 học sinh trình bày kết quả đi bộ 10 m. Đội trả lời to; GV mở đáp án trên slide.",
      "en": "Ss hand in the exit ticket; next lesson groups hand in the report and T asks 2–3 Ss to present their 10 m walk results. Teams answer aloud; T opens the answers on the slide."
     },
     "ketLuan": {
      "vi": "GV nhận xét, đánh giá báo cáo theo mục đích, số liệu, xử lí, nhận xét nguyên nhân sai số. GV tổng kết điểm các đội, sửa phát âm thuật ngữ; chào lớp (slide 22).",
      "en": "T gives feedback and assesses the report by its aim, data, processing and comments on the causes of errors. T adds up the teams' points, corrects the pronunciation of the terms and says goodbye (slide 22).",
      "noi": [
       [
        "Thank you, class. See you next time!",
        "Cảm ơn cả lớp. Hẹn gặp lại!"
       ],
       [
        "Who wants to come to the board?",
        "Em nào xung phong lên bảng?"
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
    "vi": "Chương I. Mở đầu",
    "en": "Chapter 1. Introduction"
   },
   "tieu": {
    "vi": "Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo",
    "en": "Lesson 3. Practical: calculating measurement errors and recording results"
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
      "vi": "Thời lượng: 1 tiết · Tuần 2 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 2 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we learn Lesson 3: measurement errors.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 3: sai số trong phép đo."
    ],
    [
     "No measurement is perfect. Today you will learn how to find the error and write the result correctly.",
     "Không phép đo nào hoàn hảo. Hôm nay các em sẽ học cách tính sai số và ghi kết quả cho đúng."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 3, please.",
     "Các em mở sách đến Bài 3."
    ],
    [
     "Take out your calculators.",
     "Các em lấy máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "measurement",
     "/ˈmeʒəmənt/",
     "phép đo"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
    ],
    [
     "result",
     "/rɪˈzʌlt/",
     "kết quả"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 1 tiết (Phụ lục III: tuần 2). Tiến trình: từ vựng (slide 4, 4 phút) → khởi động (1 phút) → I. Phép đo trực tiếp, gián tiếp → II.1 Sai số hệ thống, ngẫu nhiên → II.2 Cách tính sai số, ghi kết quả → II.3 Sai số gián tiếp → thực hành, xử lí số liệu Câu 3 → năng lực số (bảng tính), AI (chất lượng dữ liệu) → luyện tập → tổng kết (slide 1–19; slide 15 – thí nghiệm ảo – và slide 20–21 là phần thêm). Nếu thiếu giờ: bỏ slide 15 hoặc giao về nhà; slide 16 (bảng tính) làm mẫu 2 phút, giao nhóm hoàn thành ở nhà; slide 7 (dụng cụ đo) cho học sinh tự đọc. Tiến trình bám theo PowerPoint của thầy."
  },
  {
   "phut": 1,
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
       "vi": "Phát biểu được định nghĩa phép đo; phân biệt phép đo trực tiếp và phép đo gián tiếp.",
       "en": "Define a measurement; tell a direct measurement from an indirect one."
      },
      {
       "vi": "Nắm được sai số hệ thống, sai số ngẫu nhiên, sai số tuyệt đối, sai số tỉ đối.",
       "en": "Understand systematic error, random error, absolute error and relative error."
      },
      {
       "vi": "Nhận dạng được chữ số có nghĩa khi ghi kết quả đo.",
       "en": "Recognise significant figures when you record a result."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: phân biệt hai loại sai số; tính sai số tuyệt đối, tỉ đối; viết đúng kết quả đo; dùng dụng cụ đo độ dài, lực, thời gian, nhiệt độ, khối lượng; xác định sai số của phép đo gián tiếp.",
      "en": "**Skills**: tell the two kinds of error apart; calculate absolute and relative errors; write results correctly; use instruments for length, force, time, temperature and mass; find the error of an indirect measurement."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: trung thực, khách quan khi ghi số liệu – không sửa số liệu cho “đẹp”; nghiêm túc, bảo quản thiết bị đo.",
      "en": "**Attitudes**: be honest and objective with your data – never change numbers to make them “nice”; work seriously and look after the instruments."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "Remember: write down what you really measure. Never change your data.",
     "Nhớ nhé: ghi đúng những gì em thật sự đo được. Không bao giờ sửa số liệu."
    ]
   ],
   "hoiGV": [
    [
     "Why is it wrong to change your data to make it look nice?",
     "Vì sao sửa số liệu cho “đẹp” là sai?",
     "It is dishonest and the result is no longer true (không trung thực, kết quả không còn đúng)."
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
     "direct measurement",
     "/dəˈrekt ˈmeʒəmənt/",
     "phép đo trực tiếp"
    ],
    [
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
    ],
    [
     "significant figure",
     "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/",
     "chữ số có nghĩa"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
         "vi": "Tổ chức, lưu trữ, truy xuất số liệu đo trong bảng tính.",
         "en": "Organise, store and find your measurement data in a spreadsheet."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra và xử lí sự cố kĩ thuật khi dùng máy tính cầm tay, phần mềm tính toán.",
         "en": "Find and fix technical problems with calculators and calculation software."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Chọn công cụ số phù hợp để tính sai số tuyệt đối, tỉ đối chính xác.",
         "en": "Choose suitable digital tools to calculate absolute and relative errors accurately."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Hiểu khâu thu thập, xử lí dữ liệu trong phát triển AI; đánh giá hiệu quả công cụ tính toán số khi xử lí sai số.",
         "en": "Understand data collection and processing in AI development; judge how well digital tools handle errors."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Liên hệ mục tiêu đo – dữ liệu thu thập – kết quả đầu ra của một hệ thống xử lí số liệu.",
         "en": "Link the goal of a measurement, the data collected and the output of a simple data-processing system."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we use a calculator and a spreadsheet to find errors.",
     "Hôm nay chúng ta dùng máy tính cầm tay và bảng tính để tính sai số."
    ],
    [
     "Good data gives good results. This is also true for AI.",
     "Dữ liệu tốt cho kết quả tốt. Điều này cũng đúng với AI."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu, số liệu"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 16 (bảng tính, sự cố máy tính) và slide 17 (chất lượng dữ liệu, sơ đồ mục tiêu – dữ liệu – đầu ra)."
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
        "measurement",
        "phép đo",
        "A measurement compares a quantity with a unit of the same kind."
       ],
       [
        "direct measurement",
        "phép đo trực tiếp",
        "Measuring the length of a book with a ruler is a direct measurement."
       ],
       [
        "indirect measurement",
        "phép đo gián tiếp",
        "Finding the speed v = s / t from s and t is an indirect measurement."
       ],
       [
        "range / smallest division",
        "giới hạn đo / độ chia nhỏ nhất",
        "This ruler has a range of 30 cm and a smallest division of 1 mm."
       ],
       [
        "instrument error",
        "sai số dụng cụ",
        "The instrument error is usually half of the smallest division."
       ],
       [
        "set to zero",
        "hiệu chỉnh về số 0",
        "Set the newton meter to zero before you hang the weight on it."
       ],
       [
        "systematic error",
        "sai số hệ thống",
        "A balance that is not set to zero gives a systematic error."
       ],
       [
        "random error",
        "sai số ngẫu nhiên",
        "We measure many times and take the mean to reduce random error."
       ],
       [
        "mean value",
        "giá trị trung bình",
        "The mean value of 24.1 cm, 24.3 cm and 24.2 cm is 24.2 cm."
       ],
       [
        "absolute error",
        "sai số tuyệt đối",
        "The absolute error ΔA has the same unit as the quantity A."
       ],
       [
        "relative error",
        "sai số tỉ đối",
        "A smaller relative error means a more accurate measurement."
       ],
       [
        "significant figure",
        "chữ số có nghĩa",
        "The number 0.0260 has three significant figures."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Giá trị trung bình của t là … giây.”",
       "en": "Useful language: “The mean value of t is … seconds.”"
      },
      {
       "vi": "Mẫu câu: “Kết quả được ghi là … cộng trừ …”",
       "en": "Useful language: “The result is written as … plus or minus …”"
      },
      {
       "vi": "Mẫu câu: “Đây là sai số hệ thống vì …”",
       "en": "Useful language: “This is a systematic error because …”"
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
     "Listen and repeat: systematic error, absolute error, relative error, significant figure.",
     "Nghe và nhắc lại: systematic error, absolute error, relative error, significant figure."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “sai số tỉ đối”?",
     "Từ nào có nghĩa là “sai số tỉ đối”?",
     "Relative error."
    ],
    [
     "How many significant figures does 0.0260 have?",
     "Số 0,0260 có mấy chữ số có nghĩa?",
     "Three (ba chữ số: 2, 6, 0)."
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
     "systematic error",
     "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "sai số hệ thống"
    ],
    [
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ],
    [
     "significant figure",
     "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/",
     "chữ số có nghĩa"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (systematic, absolute, relative, significant); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng phiếu ra lớp (câu 3 của danhGia.exit: ghép systematic error, random error, absolute error, relative error với nghĩa); còn giờ hoặc đầu tiết sau dùng trò ghép thẻ (slide 21, phần thêm – 8 cặp đều là từ khoá của bảng). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài tương ứng (Bài 3 thuộc chương Mở đầu) nên tổ tự soạn bảng từ theo đúng mẫu, dùng thuật ngữ SGK Vật lí 10."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao mỗi bạn đo một kết quả khác nhau?",
    "en": "Period 1 · Activity 1. Warm-up: why does each student get a different result?"
   },
   "tieu": {
    "vi": "Ba bạn đo, ba kết quả – ai đúng?",
    "en": "Three students, three results – who is right?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ba bạn cùng đo chiều dài một quyển sách bằng một thước, được: **24,1 cm; 24,3 cm; 24,2 cm**. Vì sao kết quả khác nhau? Ta nên ghi chiều dài quyển sách thế nào?",
      "en": "Three students measure the length of the same book with the same ruler: **24.1 cm, 24.3 cm, 24.2 cm**. Why are the results different? How should we write the length of the book?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách ghi nào hợp lí nhất?",
       "en": "Which is the best way to write the result?"
      },
      "chon": [
       {
        "vi": "24,2 ± 0,1 cm",
        "en": "24.2 ± 0.1 cm"
       },
       {
        "vi": "24,3 cm vì lớn nhất",
        "en": "24.3 cm because it is the largest"
       },
       {
        "vi": "24,1 cm vì đo trước",
        "en": "24.1 cm because it was first"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lấy giá trị trung bình (24,2 cm) và ghi kèm sai số. Hôm nay ta học cách tính sai số đó.",
       "en": "Take the mean (24.2 cm) and write it with an error. Today we learn how to calculate that error."
      }
     }
    }
   ],
   "giang": [
    [
     "Three students measure one book. They get three different numbers.",
     "Ba bạn đo một quyển sách. Các bạn được ba số khác nhau."
    ],
    [
     "Nobody is cheating. Every measurement has an error.",
     "Không ai gian lận cả. Phép đo nào cũng có sai số."
    ]
   ],
   "hoiGV": [
    [
     "Why are the three results different?",
     "Vì sao ba kết quả khác nhau?",
     "The ruler, the eyes, the way we put the ruler… (dụng cụ, mắt nhìn, cách đặt thước…)."
    ]
   ],
   "lenh": [
    [
     "Guess first, then we will check.",
     "Đoán trước đã, rồi chúng ta kiểm tra."
    ]
   ],
   "tu": [
    [
     "mean",
     "/miːn/",
     "giá trị trung bình"
    ],
    [
     "guess",
     "/ɡes/",
     "đoán"
    ]
   ],
   "meo": "Tình huống khởi động do người soạn đặt (số liệu minh hoạ); trung bình (24,1 + 24,3 + 24,2) : 3 = 24,2 cm; sai số ngẫu nhiên trung bình (0,1 + 0,1 + 0) : 3 ≈ 0,07 cm, cộng sai số dụng cụ 0,05 cm (thước chia mm) ≈ 0,1 cm. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút); để tiết vẫn 45 phút, mục tiêu (slide 2) và khởi động (slide 5) giảm còn 1 phút mỗi slide (khởi động: chỉ cho cả lớp bình chọn đáp án, chưa giải thích), slide 7 (dụng cụ đo) còn 1 phút – học sinh tự đọc bảng, GV hỏi một câu."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phép đo và sai số",
    "en": "Period 1 · Activity 2.1. Measurements and errors"
   },
   "tieu": {
    "vi": "Phép đo trực tiếp và phép đo gián tiếp",
    "en": "Direct and indirect measurements"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Phép đo** một đại lượng vật lí là phép so sánh nó với đại lượng cùng loại được chọn làm đơn vị. Ví dụ: đo thể tích bằng **bình chia độ** (dụng cụ đo), đo khối lượng bằng **cân**.",
      "en": "**Measuring** a physical quantity means comparing it with a quantity of the same kind chosen as the unit. Examples: measure volume with a **measuring cylinder** (the instrument), mass with a **balance**."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phép đo trực tiếp",
        "en": "Direct measurement"
       },
       {
        "vi": "Phép đo gián tiếp",
        "en": "Indirect measurement"
       }
      ],
      "hang": [
       [
        {
         "vi": "Giá trị đọc **trực tiếp** trên dụng cụ đo.",
         "en": "We read the value **directly** on the instrument."
        },
        {
         "vi": "Giá trị xác định **qua công thức** từ các đại lượng đo trực tiếp.",
         "en": "We find the value **with a formula** from directly measured quantities."
        }
       ],
       [
        {
         "vi": "Ví dụ: khối lượng (cân), thể tích (bình chia độ), quãng đường (thước), thời gian (đồng hồ).",
         "en": "Examples: mass (balance), volume (measuring cylinder), distance (ruler), time (clock)."
        },
        {
         "vi": "Ví dụ: khối lượng riêng **D = m / V**; tốc độ **v = s / t**.",
         "en": "Examples: density **D = m / V**; speed **v = s / t**."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Phiếu 1 – Câu 2.** Đo tốc độ xe ô tô đồ chơi chỉ bằng thước và đồng hồ bấm giây: chọn vạch xuất phát; bấm giờ từ lúc xe chạy đến lúc dừng; đo quãng đường bằng thước; tính **v = s / t**. Đo s, t là phép đo **trực tiếp**; đo v là phép đo **gián tiếp**.",
      "en": "**Worksheet 1 – Question 2.** Measure the speed of a toy car with only a ruler and a stopwatch: choose a start line; time the car from start to stop; measure the distance with the ruler; calculate **v = s / t**. Measuring s and t is **direct**; finding v is **indirect**."
     }
    }
   ],
   "giang": [
    [
     "A direct measurement: we read the number on the instrument.",
     "Phép đo trực tiếp: ta đọc số trên dụng cụ đo."
    ],
    [
     "An indirect measurement: we calculate it with a formula.",
     "Phép đo gián tiếp: ta tính bằng công thức."
    ],
    [
     "Speed is an indirect measurement because v equals s divided by t.",
     "Tốc độ là phép đo gián tiếp vì v bằng s chia t."
    ]
   ],
   "hoiGV": [
    [
     "Is measuring your height with a tape measure direct or indirect?",
     "Đo chiều cao bằng thước dây là trực tiếp hay gián tiếp?",
     "Direct (trực tiếp)."
    ],
    [
     "Is finding the area of the classroom from its length and width direct or indirect?",
     "Tính diện tích lớp học từ chiều dài và chiều rộng là trực tiếp hay gián tiếp?",
     "Indirect – S = a · b (gián tiếp)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Complete Worksheet 1.",
     "Làm theo cặp. Hoàn thành Phiếu học tập 1."
    ]
   ],
   "tu": [
    [
     "instrument",
     "/ˈɪnstrəmənt/",
     "dụng cụ đo"
    ],
    [
     "measuring cylinder",
     "/ˈmeʒərɪŋ ˈsɪlɪndə(r)/",
     "bình chia độ"
    ],
    [
     "balance",
     "/ˈbæləns/",
     "cân"
    ],
    [
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “I. Phép đo trực tiếp và phép đo gián tiếp” (bình chia độ, cân; Câu 1; khối lượng riêng) và Phiếu học tập số 1 – Câu 2 (phương án đo tốc độ xe ô tô đồ chơi, a–d). Công thức trong PowerPoint bị mất → D = m/V, v = s/t."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phép đo và sai số",
    "en": "Period 1 · Activity 2.1. Measurements and errors"
   },
   "tieu": {
    "vi": "Một số dụng cụ đo cơ bản",
    "en": "Some basic measuring instruments"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Dụng cụ",
        "en": "Instrument"
       },
       {
        "vi": "Độ chia nhỏ nhất (thường gặp)",
        "en": "Smallest division (typical)"
       },
       {
        "vi": "Sai số dụng cụ ≈ ½ độ chia nhỏ nhất",
        "en": "Instrument error ≈ ½ division"
       }
      ],
      "hang": [
       [
        {
         "vi": "Độ dài",
         "en": "Length"
        },
        {
         "vi": "Thước kẻ, thước dây",
         "en": "Ruler, tape measure"
        },
        {
         "vi": "1 mm",
         "en": "1 mm"
        },
        {
         "vi": "0,5 mm",
         "en": "0.5 mm"
        }
       ],
       [
        {
         "vi": "Lực",
         "en": "Force"
        },
        {
         "vi": "Lực kế",
         "en": "Newton meter"
        },
        {
         "vi": "0,1 N",
         "en": "0.1 N"
        },
        {
         "vi": "0,05 N",
         "en": "0.05 N"
        }
       ],
       [
        {
         "vi": "Thời gian",
         "en": "Time"
        },
        {
         "vi": "Đồng hồ bấm giây, đồng hồ đo thời gian hiện số",
         "en": "Stopwatch, digital timer"
        },
        {
         "vi": "0,01 s",
         "en": "0.01 s"
        },
        {
         "vi": "0,005 s",
         "en": "0.005 s"
        }
       ],
       [
        {
         "vi": "Nhiệt độ",
         "en": "Temperature"
        },
        {
         "vi": "Nhiệt kế",
         "en": "Thermometer"
        },
        {
         "vi": "1 °C",
         "en": "1 °C"
        },
        {
         "vi": "0,5 °C",
         "en": "0.5 °C"
        }
       ],
       [
        {
         "vi": "Khối lượng",
         "en": "Mass"
        },
        {
         "vi": "Cân điện tử",
         "en": "Electronic balance"
        },
        {
         "vi": "0,1 g",
         "en": "0.1 g"
        },
        {
         "vi": "0,05 g",
         "en": "0.05 g"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Trước khi đo: xem **giới hạn đo** và **độ chia nhỏ nhất**, hiệu chỉnh về số 0.",
      "en": "Before measuring: check the **range** and the **smallest division**, and set the instrument to zero."
     }
    }
   ],
   "giang": [
    [
     "Each instrument has a range and a smallest division.",
     "Mỗi dụng cụ đo có giới hạn đo và độ chia nhỏ nhất."
    ],
    [
     "The instrument error is usually half of the smallest division.",
     "Sai số dụng cụ thường bằng một nửa độ chia nhỏ nhất."
    ]
   ],
   "hoiGV": [
    [
     "A thermometer has a smallest division of 1 °C. What is its instrument error?",
     "Nhiệt kế có độ chia nhỏ nhất 1 °C. Sai số dụng cụ là bao nhiêu?",
     "0.5 °C."
    ]
   ],
   "lenh": [
    [
     "Look at the instrument on your desk. Find its smallest division.",
     "Quan sát dụng cụ trên bàn. Tìm độ chia nhỏ nhất của nó."
    ]
   ],
   "tu": [
    [
     "smallest division",
     "/ˈsmɔːlɪst dɪˈvɪʒn/",
     "độ chia nhỏ nhất"
    ],
    [
     "newton meter",
     "/ˈnjuːtn ˈmiːtə(r)/",
     "lực kế"
    ],
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ]
   ],
   "meo": "Theo Phụ lục I (“Sử dụng được một số dụng cụ thí nghiệm cơ bản để đo độ dài, lực, thời gian, nhiệt độ, khối lượng”). Độ chia nhỏ nhất là giá trị thường gặp (số liệu minh hoạ) – cho học sinh xem dụng cụ thật của trường và ghi lại. Với dụng cụ hiện số, sai số dụng cụ lấy theo nhà sản xuất (thường là một đơn vị của chữ số cuối). Rà soát (13/12/2026): slide còn 1 phút – học sinh tự đọc bảng, GV chỉ hỏi câu về nhiệt kế; xem dụng cụ thật để ở slide thực hành."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phép đo và sai số",
    "en": "Period 1 · Activity 2.1. Measurements and errors"
   },
   "tieu": {
    "vi": "1a. Sai số hệ thống",
    "en": "1a. Systematic error"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Sai số hệ thống**: có tính quy luật, lặp lại ở tất cả các lần đo.",
       "en": "**Systematic error**: follows a pattern and is repeated in every measurement."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Nguyên nhân: dụng cụ đo (chưa hiệu chỉnh về số 0…); độ chia nhỏ nhất của dụng cụ (**sai số dụng cụ**, thường bằng ½ độ chia nhỏ nhất).",
          "en": "Causes: the instrument (not set to zero…); its smallest division (**instrument error**, usually ½ of the smallest division)."
         },
         {
          "vi": "Hạn chế: chọn dụng cụ chính xác, độ chia nhỏ nhất và giới hạn đo phù hợp; hiệu chỉnh dụng cụ trước khi đo.",
          "en": "Reduce it: choose an accurate instrument with a suitable division and range; set the instrument to zero before measuring."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "VD1: Để đo chiều dài bút chì chính xác hơn, nên dùng thước nào?",
          "en": "Example 1: To measure the pencil more accurately, which ruler should you use?"
         },
         "chon": [
          {
           "vi": "Thước b (chia 1 mm)",
           "en": "Ruler b (1 mm divisions)"
          },
          {
           "vi": "Thước a (chia 1 cm)",
           "en": "Ruler a (1 cm divisions)"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Sai số dụng cụ: thước a 0,5 cm; thước b 0,05 cm → thước b chính xác hơn.",
          "en": "Instrument error: ruler a 0.5 cm; ruler b 0.05 cm → ruler b is more accurate."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai03/hai-thuoc.svg",
        "w": 800,
        "h": 390,
        "alt": "Hai thước đo bút chì: thước chia 1 cm và thước chia 1 mm",
        "chu": {
         "vi": "VD1 (ý Hình 3.3 SGK): thước a chia 1 cm, thước b chia 1 mm.",
         "en": "Example 1 (idea of textbook Figure 3.3): ruler a has 1 cm divisions, ruler b has 1 mm divisions."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A systematic error repeats in every measurement.",
     "Sai số hệ thống lặp lại ở mọi lần đo."
    ],
    [
     "For example, a scale that is not set to zero always gives a wrong reading.",
     "Ví dụ, cân chưa chỉnh về số 0 luôn cho số chỉ sai."
    ],
    [
     "Ruler b has smaller divisions, so it is more accurate.",
     "Thước b có độ chia nhỏ hơn nên chính xác hơn."
    ]
   ],
   "hoiGV": [
    [
     "How can we reduce a systematic error?",
     "Làm thế nào để hạn chế sai số hệ thống?",
     "Set the instrument to zero; choose a better instrument (hiệu chỉnh; chọn dụng cụ phù hợp)."
    ]
   ],
   "lenh": [
    [
     "Look at the two rulers and compare.",
     "Nhìn hai thước và so sánh."
    ]
   ],
   "tu": [
    [
     "systematic error",
     "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "sai số hệ thống"
    ],
    [
     "instrument error",
     "/ˈɪnstrəmənt ˈerə(r)/",
     "sai số dụng cụ"
    ],
    [
     "set to zero",
     "/set tə ˈzɪərəʊ/",
     "hiệu chỉnh về số 0"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “1. Phân loại sai số – a. Sai số hệ thống” và VD1 (Hình 3.3: sai số dụng cụ thước a 0,5 cm, thước b 0,05 cm → dùng thước b). Hình hai thước vẽ lại, chiều dài bút chì 7,3 cm là số liệu minh hoạ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phép đo và sai số",
    "en": "Period 1 · Activity 2.1. Measurements and errors"
   },
   "tieu": {
    "vi": "1b. Sai số ngẫu nhiên",
    "en": "1b. Random error"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Sai số ngẫu nhiên**: do sai sót, phản xạ của người đo hoặc yếu tố ngẫu nhiên bên ngoài; nguyên nhân không rõ ràng; làm kết quả **phân tán** quanh giá trị trung bình. Hạn chế: **đo nhiều lần, lấy giá trị trung bình**.",
       "en": "**Random error**: comes from the observer's mistakes and reactions or from random outside factors; the cause is not clear; the results **scatter** around the mean. Reduce it: **measure many times and take the mean**."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống (SGK)",
        "en": "Situation (textbook)"
       },
       {
        "vi": "Nguyên nhân sai số",
        "en": "Cause of error"
       },
       {
        "vi": "Cách hạn chế",
        "en": "How to reduce it"
       }
      ],
      "hang": [
       [
        {
         "vi": "VD2a – đo bút chì",
         "en": "Ex 2a – measuring a pencil"
        },
        {
         "vi": "Chưa đặt đầu bút đúng vạch số 0",
         "en": "The pencil end is not at the zero mark"
        },
        {
         "vi": "Đặt một đầu vật trùng vạch 0",
         "en": "Put one end exactly at zero"
        }
       ],
       [
        {
         "vi": "VD2b – đọc thước",
         "en": "Ex 2b – reading a ruler"
        },
        {
         "vi": "Hướng đặt mắt chưa đúng",
         "en": "Eye in the wrong position"
        },
        {
         "vi": "Đặt mắt vuông góc với vạch chia",
         "en": "Look straight at the mark"
        }
       ],
       [
        {
         "vi": "VD2c, VD3 – cân",
         "en": "Ex 2c, Ex 3 – a scale"
        },
        {
         "vi": "Chưa hiệu chỉnh cân về 0; đĩa cân lệch; nhìn kim lệch",
         "en": "Scale not at zero; pan not level; looking at the needle from the side"
        },
        {
         "vi": "Hiệu chỉnh về 0; đặt cân thăng bằng; nhìn trực diện kim",
         "en": "Set to zero; level the pan; look straight at the needle"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A random error has no clear pattern. Sometimes the result is bigger, sometimes smaller.",
     "Sai số ngẫu nhiên không có quy luật rõ ràng. Lúc kết quả lớn hơn, lúc nhỏ hơn."
    ],
    [
     "To reduce it, we measure many times and take the mean.",
     "Để hạn chế, ta đo nhiều lần rồi lấy giá trị trung bình."
    ]
   ],
   "hoiGV": [
    [
     "Why do we measure five times instead of once?",
     "Vì sao đo năm lần thay vì một lần?",
     "To reduce random error (để hạn chế sai số ngẫu nhiên)."
    ]
   ],
   "lenh": [
    [
     "Look at Figure 3.2 in your textbook.",
     "Quan sát Hình 3.2 trong SGK."
    ]
   ],
   "tu": [
    [
     "random error",
     "/ˈrændəm ˈerə(r)/",
     "sai số ngẫu nhiên"
    ],
    [
     "scatter",
     "/ˈskætə(r)/",
     "phân tán"
    ],
    [
     "observer",
     "/əbˈzɜːvə(r)/",
     "người đo, người quan sát"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “b. Sai số ngẫu nhiên”, VD2 (Hình 3.2: chưa đặt đầu bút đúng vạch 0; hướng mắt chưa đúng; chưa hiệu chỉnh cân) và VD3 (Hình 3.4: cân túi trái cây – hiệu chỉnh về 0, đặt đĩa cân thăng bằng, mắt nhìn trực diện kim). PowerPoint xếp VD2a, VD2c, VD3 vào nguyên nhân gây sai số nói chung (có ý thuộc sai số hệ thống như cân chưa chỉnh 0)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Cách tính sai số và ghi kết quả đo",
    "en": "Period 1 · Activity 2.2. Calculating errors and writing results"
   },
   "tieu": {
    "vi": "2. Cách xác định sai số của phép đo trực tiếp (Phiếu 2)",
    "en": "2. Finding the error of a direct measurement (Worksheet 2)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Giá trị trung bình: **Ā = (A₁ + A₂ + … + Aₙ) / n**",
          "en": "Mean value: **Ā = (A₁ + A₂ + … + Aₙ) / n**"
         },
         {
          "vi": "Sai số tuyệt đối mỗi lần đo: **ΔAᵢ = |Ā − Aᵢ|**",
          "en": "Absolute error of each reading: **ΔAᵢ = |Ā − Aᵢ|**"
         },
         {
          "vi": "Sai số tuyệt đối trung bình (sai số ngẫu nhiên): **ΔĀ = (ΔA₁ + ΔA₂ + … + ΔAₙ) / n**",
          "en": "Mean absolute error (random error): **ΔĀ = (ΔA₁ + ΔA₂ + … + ΔAₙ) / n**"
         },
         {
          "vi": "Sai số dụng cụ **ΔA_dc** ≈ ½ độ chia nhỏ nhất (thước kẻ, cân, bình chia độ…).",
          "en": "Instrument error **ΔA_dc** ≈ ½ of the smallest division (ruler, scale, measuring cylinder…)."
         },
         {
          "vi": "Sai số tuyệt đối của phép đo: **ΔA = ΔĀ + ΔA_dc**",
          "en": "Absolute error of the measurement: **ΔA = ΔĀ + ΔA_dc**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai03/sai-so.svg",
        "w": 800,
        "h": 470,
        "alt": "Năm lần đo thời gian nằm quanh giá trị trung bình 0,400 s; sai số ngẫu nhiên 0,0012 s cộng sai số dụng cụ 0,001 s, kết quả 0,400 ± 0,002 s",
        "chu": {
         "vi": "Ví dụ: 5 lần đo t nằm quanh t̄ = 0,400 s; Δt = 0,0012 + 0,001 ≈ 0,002 s → t = 0,400 ± 0,002 s.",
         "en": "Example: 5 readings of t scatter around t̄ = 0.400 s; Δt = 0.0012 + 0.001 ≈ 0.002 s → t = 0.400 ± 0.002 s."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Step one: find the mean. Step two: find the difference for each reading.",
     "Bước một: tính giá trị trung bình. Bước hai: tính độ lệch của từng lần đo."
    ],
    [
     "Step three: find the mean of these differences. This is the random error.",
     "Bước ba: tính trung bình các độ lệch. Đó là sai số ngẫu nhiên."
    ],
    [
     "Finally, add the instrument error.",
     "Cuối cùng, cộng thêm sai số dụng cụ."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use the absolute value in ΔAᵢ?",
     "Vì sao dùng giá trị tuyệt đối trong ΔAᵢ?",
     "Errors are positive; otherwise they cancel out (sai số luôn dương, nếu không chúng triệt tiêu nhau)."
    ],
    [
     "How do you read “ΔA” in English?",
     "Đọc “ΔA” bằng tiếng Anh thế nào?",
     "Delta A."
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
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ],
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, số chỉ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, Phiếu học tập số 2 (giá trị trung bình, sai số tuyệt đối mỗi lần đo, sai số tuyệt đối trung bình, sai số dụng cụ bằng nửa độ chia nhỏ nhất, sai số tuyệt đối = sai số ngẫu nhiên + sai số dụng cụ). Công thức bị mất khi đọc → viết lại theo SGK. Hình vl10-bai03/sai-so.svg vẽ lại song ngữ từ hình của trang bài học (ví dụ đồng hồ hiện số, độ chia 0,001 s; với dụng cụ hiện số, sai số dụng cụ thường lấy bằng một đơn vị của chữ số cuối → Δt_dc = 0,001 s; số đo 0,401; 0,399; 0,402; 0,398; 0,400 → Δt̄ = 0,0012 s)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Cách tính sai số và ghi kết quả đo",
    "en": "Period 1 · Activity 2.2. Calculating errors and writing results"
   },
   "tieu": {
    "vi": "Sai số tỉ đối và cách ghi kết quả đo",
    "en": "Relative error and how to write the result"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Sai số tỉ đối: **δA = (ΔA / Ā) · 100%** – cho biết mức độ chính xác của phép đo (δA càng nhỏ càng chính xác).",
          "en": "Relative error: **δA = (ΔA / Ā) · 100%** – it shows how accurate the measurement is (the smaller δA, the more accurate)."
         },
         {
          "vi": "Ghi kết quả: **A = Ā ± ΔA**",
          "en": "Write the result: **A = Ā ± ΔA**"
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "ΔA lấy 1 (tối đa 2) chữ số có nghĩa; Ā viết đến **cùng hàng thập phân** với ΔA.",
          "en": "Round ΔA to 1 (at most 2) significant figures; write Ā to the **same decimal place** as ΔA."
         },
         {
          "vi": "Làm tròn: chữ số bỏ đi < 5 → giữ nguyên (4,134 → 4,13 hoặc 4,1); ≥ 5 → tăng 1 đơn vị (4,168 → 4,17 hoặc 4,2).",
          "en": "Rounding: dropped digit < 5 → keep (4.134 → 4.13 or 4.1); ≥ 5 → add one (4.168 → 4.17 or 4.2)."
         },
         {
          "vi": "Chữ số có nghĩa: tính từ chữ số khác 0 đầu tiên bên trái. Ví dụ 0,0350 có 3 chữ số có nghĩa.",
          "en": "Significant figures start from the first non-zero digit on the left. Example: 0.0350 has 3 significant figures."
         }
        ]
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Đo được l̄ = 25,36 cm, Δl = 0,12 cm. Cách ghi đúng (ΔA lấy 1 chữ số có nghĩa) là",
          "en": "You get l̄ = 25.36 cm and Δl = 0.12 cm. The correct result (Δl to 1 significant figure) is"
         },
         "chon": [
          {
           "vi": "l = 25,4 ± 0,1 cm",
           "en": "l = 25.4 ± 0.1 cm"
          },
          {
           "vi": "l = 25,36 ± 0,1 cm",
           "en": "l = 25.36 ± 0.1 cm"
          },
          {
           "vi": "l = 25 ± 0,12 cm",
           "en": "l = 25 ± 0.12 cm"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Δl ≈ 0,1 cm (hàng phần mười) → l̄ làm tròn đến hàng phần mười: 25,4 cm.",
          "en": "Δl ≈ 0.1 cm (tenths) → round l̄ to tenths: 25.4 cm."
         }
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Số 0,0350 có bao nhiêu chữ số có nghĩa?",
          "en": "How many significant figures does 0.0350 have?"
         },
         "chon": [
          {
           "vi": "3",
           "en": "3"
          },
          {
           "vi": "5",
           "en": "5"
          },
          {
           "vi": "2",
           "en": "2"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Các chữ số 3, 5, 0 (số 0 ở cuối phần thập phân có nghĩa).",
          "en": "The digits 3, 5 and 0 (the final zero after the decimal point counts)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The relative error tells us how accurate the measurement is.",
     "Sai số tỉ đối cho biết phép đo chính xác đến mức nào."
    ],
    [
     "We write the result as A equals A bar plus or minus delta A.",
     "Ta ghi kết quả là A bằng A trung bình cộng trừ đenta A."
    ],
    [
     "The mean and the error must end at the same decimal place.",
     "Giá trị trung bình và sai số phải kết thúc ở cùng một hàng thập phân."
    ]
   ],
   "hoiGV": [
    [
     "Which is more accurate: δ = 0.5% or δ = 2%?",
     "Phép đo nào chính xác hơn: δ = 0,5% hay δ = 2%?",
     "0.5% (sai số tỉ đối nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Round these numbers on your mini-board.",
     "Làm tròn các số này trên bảng con."
    ]
   ],
   "tu": [
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ],
    [
     "round",
     "/raʊnd/",
     "làm tròn"
    ],
    [
     "decimal place",
     "/ˈdesɪml pleɪs/",
     "hàng thập phân"
    ],
    [
     "plus or minus",
     "/plʌs ɔː ˈmaɪnəs/",
     "cộng trừ (±)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nêu cách xác định sai số tỉ đối… cách ghi giá trị A” và “4. Cách ghi kết quả đo” (quy tắc làm tròn: 4,134 → 4,13 hoặc 4,1; 4,168 → 4,17 hoặc 4,2). Câu 25,36 ± 0,12 lấy theo trang bài học."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Cách tính sai số và ghi kết quả đo",
    "en": "Period 1 · Activity 2.2. Calculating errors and writing results"
   },
   "tieu": {
    "vi": "3. Sai số của phép đo gián tiếp (Phiếu 3) – các bước giải",
    "en": "3. Errors in indirect measurements (Worksheet 3) – the steps"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Tổng hoặc hiệu:** F = X + Y hoặc F = X − Y → **ΔF = ΔX + ΔY** (cộng sai số tuyệt đối).",
          "en": "**Sum or difference:** F = X + Y or F = X − Y → **ΔF = ΔX + ΔY** (add the absolute errors)."
         },
         {
          "vi": "**Tích hoặc thương:** F = X · Y hoặc F = X / Y → **δF = δX + δY** (cộng sai số tỉ đối).",
          "en": "**Product or quotient:** F = X · Y or F = X / Y → **δF = δX + δY** (add the relative errors)."
         },
         {
          "vi": "Sau đó: **ΔF = δF · F̄**.",
          "en": "Then: **ΔF = δF · F̄**."
         }
        ]
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Phép đo trực tiếp",
           "en": "Direct measurement"
          },
          {
           "vi": "Phép đo gián tiếp",
           "en": "Indirect measurement"
          }
         ],
         "hang": [
          [
           {
            "vi": "B1: tính Ā",
            "en": "S1: find Ā"
           },
           {
            "vi": "B1: tính F̄ theo công thức (từ các giá trị trung bình)",
            "en": "S1: find F̄ with the formula (use the means)"
           }
          ],
          [
           {
            "vi": "B2: tính ΔAᵢ và ΔĀ",
            "en": "S2: find ΔAᵢ and ΔĀ"
           },
           {
            "vi": "B2: tính ΔF (tổng, hiệu) hoặc δF (tích, thương) rồi ΔF",
            "en": "S2: find ΔF (sum, difference) or δF (product, quotient), then ΔF"
           }
          ],
          [
           {
            "vi": "B3: ΔA = ΔĀ + ΔA_dc",
            "en": "S3: ΔA = ΔĀ + ΔA_dc"
           },
           {
            "vi": "B3: ghi F = F̄ ± ΔF",
            "en": "S3: write F = F̄ ± ΔF"
           }
          ],
          [
           {
            "vi": "B4: ghi A = Ā ± ΔA",
            "en": "S4: write A = Ā ± ΔA"
           },
           {
            "vi": "—",
            "en": "—"
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Diện tích hình chữ nhật S = a · b, biết δa = 1%, δb = 2%. Sai số tỉ đối δS là",
       "en": "The area of a rectangle is S = a · b, with δa = 1% and δb = 2%. The relative error δS is"
      },
      "chon": [
       {
        "vi": "3%",
        "en": "3%"
       },
       {
        "vi": "2%",
        "en": "2%"
       },
       {
        "vi": "1%",
        "en": "1%"
       },
       {
        "vi": "0,5%",
        "en": "0.5%"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tích → cộng sai số tỉ đối: δS = 1% + 2% = 3%.",
       "en": "Product → add relative errors: δS = 1% + 2% = 3%."
      }
     }
    }
   ],
   "giang": [
    [
     "For a sum or a difference, add the absolute errors.",
     "Với tổng hoặc hiệu, cộng các sai số tuyệt đối."
    ],
    [
     "For a product or a quotient, add the relative errors.",
     "Với tích hoặc thương, cộng các sai số tỉ đối."
    ]
   ],
   "hoiGV": [
    [
     "Speed v = s / t. Which rule do we use?",
     "Tốc độ v = s / t. Ta dùng quy tắc nào?",
     "Quotient → δv = δs + δt (thương → cộng sai số tỉ đối)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Complete Worksheet 3.",
     "Làm theo cặp. Hoàn thành Phiếu học tập 3."
    ]
   ],
   "tu": [
    [
     "sum",
     "/sʌm/",
     "tổng"
    ],
    [
     "difference",
     "/ˈdɪfrəns/",
     "hiệu"
    ],
    [
     "product",
     "/ˈprɒdʌkt/",
     "tích"
    ],
    [
     "quotient",
     "/ˈkwəʊʃnt/",
     "thương"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 3 (sai số tuyệt đối của tổng, hiệu; sai số tỉ đối của tích, thương) và slide “Các bước làm bài toán tính sai số” (trực tiếp B1–B4, gián tiếp B1–B3). Công thức bị mất → viết lại theo SGK. Câu δS lấy theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Thực hành đo thời gian và luyện tập",
    "en": "Period 1 · Activity 3. Practical: timing and practice"
   },
   "tieu": {
    "vi": "Thực hành: Đo thời gian chuyển động của xe đồ chơi (Bảng 3.1)",
    "en": "Practical: Timing a toy car (Table 3.1)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** xe đồ chơi chạy pin, thước có độ chia nhỏ nhất 1 mm, đồng hồ đo thời gian có độ chia nhỏ nhất 0,01 s.",
         "en": "**Equipment:** a battery toy car, a ruler with 1 mm divisions, a timer with 0.01 s divisions."
        }
       },
       {
        "ds": [
         {
          "vi": "Đánh dấu điểm A (xe xuất phát, v_A = 0) và điểm B.",
          "en": "Mark point A (the car starts from rest, v_A = 0) and point B."
         },
         {
          "vi": "Đo quãng đường s = AB bằng thước; ghi vào bảng.",
          "en": "Measure the distance s = AB with the ruler; record it."
         },
         {
          "vi": "Thả xe tại A, đo thời gian t xe đi từ A đến B.",
          "en": "Release the car at A and time it from A to B."
         },
         {
          "vi": "Lặp lại 5 lần; ghi **trung thực** từng số đo.",
          "en": "Repeat 5 times; record every reading **honestly**."
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "**An toàn:** tắt công tắc xe khi không đo; không để xe lao khỏi bàn; cất pin đúng nơi quy định.",
         "en": "**Safety:** switch the car off between runs; don't let it fall off the bench; put batteries in the right place."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần đo",
           "en": "Trial"
          },
          {
           "vi": "s (m)",
           "en": "s (m)"
          },
          {
           "vi": "Δs (m)",
           "en": "Δs (m)"
          },
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "Δt (s)",
           "en": "Δt (s)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,649",
            "en": "0.649"
           },
           {
            "vi": "0,0024",
            "en": "0.0024"
           },
           {
            "vi": "3,49",
            "en": "3.49"
           },
           {
            "vi": "0,024",
            "en": "0.024"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "0,651",
            "en": "0.651"
           },
           {
            "vi": "0,0004",
            "en": "0.0004"
           },
           {
            "vi": "3,51",
            "en": "3.51"
           },
           {
            "vi": "0,004",
            "en": "0.004"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "0,654",
            "en": "0.654"
           },
           {
            "vi": "0,0026",
            "en": "0.0026"
           },
           {
            "vi": "3,54",
            "en": "3.54"
           },
           {
            "vi": "0,026",
            "en": "0.026"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "0,653",
            "en": "0.653"
           },
           {
            "vi": "0,0016",
            "en": "0.0016"
           },
           {
            "vi": "3,53",
            "en": "3.53"
           },
           {
            "vi": "0,016",
            "en": "0.016"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "0,650",
            "en": "0.650"
           },
           {
            "vi": "0,0014",
            "en": "0.0014"
           },
           {
            "vi": "3,50",
            "en": "3.50"
           },
           {
            "vi": "0,014",
            "en": "0.014"
           }
          ],
          [
           {
            "vi": "**Trung bình**",
            "en": "**Mean**"
           },
           {
            "vi": "**s̄ = 0,6514**",
            "en": "**s̄ = 0.6514**"
           },
           {
            "vi": "**Δs̄ = 0,00168**",
            "en": "**Δs̄ = 0.00168**"
           },
           {
            "vi": "**t̄ = 3,514**",
            "en": "**t̄ = 3.514**"
           },
           {
            "vi": "**Δt̄ = 0,0168**",
            "en": "**Δt̄ = 0.0168**"
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hinh": "vl10-bai03/so-do-xe.svg",
     "w": 800,
     "h": 280,
     "alt": "Sơ đồ đo: xe đồ chơi xuất phát tại A, đi đến B; quãng đường s = AB đo bằng thước 1 mm; thời gian đo bằng đồng hồ 0,01 s, 5 lần",
     "chu": {
      "vi": "Đo s = AB bằng thước (1 mm); đo t từ A đến B bằng đồng hồ (0,01 s), lặp lại 5 lần.",
      "en": "Measure s = AB with the ruler (1 mm); time the car from A to B (0.01 s timer), 5 trials."
     }
    }
   ],
   "giang": [
    [
     "Now it's your turn to measure. Work in groups of four.",
     "Bây giờ đến lượt các em đo. Làm việc nhóm bốn người."
    ],
    [
     "Measure the distance once carefully and the time five times.",
     "Đo quãng đường cẩn thận và đo thời gian năm lần."
    ],
    [
     "Write down every number. Do not change any data.",
     "Ghi lại mọi con số. Không sửa bất kì số liệu nào."
    ]
   ],
   "hoiGV": [
    [
     "Why are the five times not the same?",
     "Vì sao năm lần đo thời gian không giống nhau?",
     "Our reaction, the car, the surface… random errors (phản xạ, xe, mặt bàn… sai số ngẫu nhiên)."
    ]
   ],
   "lenh": [
    [
     "One student releases the car, one times it, one records.",
     "Một bạn thả xe, một bạn bấm giờ, một bạn ghi chép."
    ],
    [
     "Switch off the car after each run.",
     "Tắt xe sau mỗi lần chạy."
    ]
   ],
   "tu": [
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo, lần thử"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: chia nhóm. — Theo PowerPoint của thầy, “Luyện tập – Củng cố Câu 3” (Bảng 3.1, Hình 3.1: thước độ chia nhỏ nhất 1 mm, đồng hồ 0,01 s, 5 lần đo; số liệu s, t lấy đúng PowerPoint). Đã tính lại: s̄ = 3,257 : 5 = 0,6514 m; tổng Δsᵢ = 0,0084 → Δs̄ = 0,00168 m; t̄ = 17,57 : 5 = 3,514 s; tổng Δtᵢ = 0,084 → Δt̄ = 0,0168 s. Nếu lớp có xe đồ chơi: cho nhóm đo thật, dùng bảng này làm mẫu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Thực hành đo thời gian và luyện tập",
    "en": "Period 1 · Activity 3. Practical: timing and practice"
   },
   "tieu": {
    "vi": "Xử lí số liệu: sai số, tốc độ trung bình, ghi kết quả",
    "en": "Processing the data: errors, average speed, results"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**a. Nguyên nhân** sai khác giữa các lần đo: đặc điểm, cấu tạo dụng cụ; điều kiện thí nghiệm chưa chuẩn; thao tác khi đo.",
       "en": "**a. Causes** of the differences: the instruments; the conditions are not perfect; how we measure."
      },
      {
       "vi": "**b. Sai số tuyệt đối:** Δs = Δs̄ + Δs_dc = 0,00168 + 0,0005 = 0,00218 m; Δt = Δt̄ + Δt_dc = 0,0168 + 0,005 = 0,0218 s.",
       "en": "**b. Absolute errors:** Δs = Δs̄ + Δs_dc = 0.00168 + 0.0005 = 0.00218 m; Δt = Δt̄ + Δt_dc = 0.0168 + 0.005 = 0.0218 s."
      },
      {
       "vi": "**c. Kết quả đo** (sai số lấy 2 chữ số có nghĩa): **s = 0,6514 ± 0,0022 m**; **t = 3,514 ± 0,022 s**.",
       "en": "**c. Results** (errors to 2 significant figures): **s = 0.6514 ± 0.0022 m**; **t = 3.514 ± 0.022 s**."
      },
      {
       "vi": "**d. Tốc độ trung bình:** v̄ = s̄ / t̄ = 0,6514 / 3,514 ≈ 0,1854 m/s.",
       "en": "**d. Average speed:** v̄ = s̄ / t̄ = 0.6514 / 3.514 ≈ 0.1854 m/s."
      },
      {
       "vi": "**e. Sai số tỉ đối:** δs = 0,00218 / 0,6514 ≈ 0,33%; δt = 0,0218 / 3,514 ≈ 0,62%; δv = δs + δt ≈ 0,96%.",
       "en": "**e. Relative errors:** δs = 0.00218 / 0.6514 ≈ 0.33%; δt = 0.0218 / 3.514 ≈ 0.62%; δv = δs + δt ≈ 0.96%."
      },
      {
       "vi": "**f. Kết quả v:** Δv = δv · v̄ ≈ 0,0096 · 0,1854 ≈ 0,0018 m/s → **v = 0,1854 ± 0,0018 m/s**.",
       "en": "**f. Result for v:** Δv = δv · v̄ ≈ 0.0096 · 0.1854 ≈ 0.0018 m/s → **v = 0.1854 ± 0.0018 m/s**."
      }
     ]
    },
    {
     "p": {
      "vi": "Nếu lấy sai số 1 chữ số có nghĩa: s = 0,651 ± 0,002 m; t = 3,51 ± 0,02 s; v = 0,185 ± 0,002 m/s.",
      "en": "With errors to 1 significant figure: s = 0.651 ± 0.002 m; t = 3.51 ± 0.02 s; v = 0.185 ± 0.002 m/s."
     }
    }
   ],
   "giang": [
    [
     "Add the instrument error to the random error.",
     "Cộng sai số dụng cụ vào sai số ngẫu nhiên."
    ],
    [
     "Speed is a quotient, so we add the relative errors of s and t.",
     "Tốc độ là một thương, nên ta cộng sai số tỉ đối của s và t."
    ],
    [
     "The final result is zero point one eight five four, plus or minus zero point zero zero one eight metres per second.",
     "Kết quả cuối cùng là 0,1854 ± 0,0018 m/s."
    ]
   ],
   "hoiGV": [
    [
     "Which is more accurate here: the distance or the time?",
     "Ở đây đại lượng nào đo chính xác hơn: quãng đường hay thời gian?",
     "The distance – δs ≈ 0.33% < δt ≈ 0.62% (quãng đường)."
    ],
    [
     "How could we make the time measurement more accurate?",
     "Làm sao đo thời gian chính xác hơn?",
     "Use light gates and a digital timer; measure more times (dùng cổng quang, đo nhiều lần hơn)."
    ]
   ],
   "lenh": [
    [
     "Check each step with your calculator.",
     "Kiểm tra từng bước bằng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "average speed",
     "/ˈævərɪdʒ spiːd/",
     "tốc độ trung bình"
    ],
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ],
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang điện"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Câu 3 các ý a–f. PowerPoint ghi “0,6514 ± 0,00218 (m)”, “3,514 ± 0,0218 (s)” (chưa làm tròn sai số); ở đây làm tròn theo quy tắc ghi kết quả. Tính lại bằng máy: v̄ = 0,185373 m/s; δs = 0,3347%; δt = 0,6204%; δv = 0,9550%; Δv = 0,00177 m/s."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Thực hành đo thời gian và luyện tập",
    "en": "Period 1 · Activity 3. Practical: timing and practice"
   },
   "tieu": {
    "vi": "Đo nhiều lần, tính sai số: con lắc ảo và lỗi đặt mắt",
    "en": "Repeat, then find the error: a virtual pendulum and parallax error"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Phòng thí nghiệm con lắc (PhET): đo thời gian 10 dao động",
          "en": "Pendulum Lab (PhET): time 10 swings"
         },
         "url": "https://phet.colorado.edu/sims/html/pendulum-lab/latest/pendulum-lab_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Pendulum Lab”",
         "ds": [
          {
           "vi": "Chọn màn hình **Lab**, đặt chiều dài dây **1,00 m**, kéo con lắc lệch góc nhỏ (khoảng 10°) rồi thả.",
           "en": "Choose the **Lab** screen, set the length to **1.00 m**, pull the bob to a small angle (about 10°) and let go."
          },
          {
           "vi": "Bật **đồng hồ bấm giây** (Stopwatch), một bạn bấm giờ **10 dao động**; lặp lại **5 lần**, ghi vào bảng.",
           "en": "Turn on the **Stopwatch**; one student times **10 swings**; repeat **5 times** and record the readings."
          },
          {
           "vi": "Tính t̄, Δt̄, Δt (cộng sai số dụng cụ 0,005 s như slide 14); suy ra chu kì **T = t / 10** (phép đo gián tiếp, ΔT = Δt / 10).",
           "en": "Find t̄, Δt̄ and Δt (add the 0.005 s instrument error, as on slide 14); then **T = t / 10** (an indirect measurement, ΔT = Δt / 10)."
          },
          {
           "vi": "So sánh với **đồng hồ đo chu kì** (Period Timer) của mô phỏng: T ≈ 2,0 s. Vì sao bấm tay lệch nhiều hơn?",
           "en": "Compare with the sim's **Period Timer**: T ≈ 2.0 s. Why do hand timings vary more?"
          }
         ],
         "ghi": {
          "vi": "Đo 10 dao động rồi chia 10 giúp giảm sai số do phản xạ bấm giờ đi khoảng 10 lần.",
          "en": "Timing 10 swings and dividing by 10 makes the reaction-time error about 10 times smaller."
         }
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lỗi thị sai khi đọc thước (video tiếng Anh)",
          "en": "Parallax error when reading a scale (video)"
         },
         "yt": "C-vSdlJ-Fa8",
         "nguon": "YouTube – kênh Physics Online, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “A Level Practical Endorsement - Parallax Error”, tác giả Physics Online",
         "ds": [
          {
           "vi": "Quan sát: đặt mắt lệch so với vạch chia thì số đọc sai lệch thế nào?",
           "en": "Watch: what happens to the reading when your eye is not level with the mark?"
          },
          {
           "vi": "Liên hệ VD2 (slide 9): hướng mắt chưa đúng là một nguyên nhân gây sai số → khắc phục: mắt nhìn **vuông góc** với vạch chia.",
           "en": "Link to Example 2 (slide 9): a wrong eye position causes errors → fix: look **at right angles** to the scale."
          }
         ],
         "ghi": {
          "vi": "Video trình độ A-level (Anh), có thể bật phụ đề; thầy/cô xem trước, chỉ chiếu đoạn minh hoạ cách đặt mắt.",
          "en": "An A-level (UK) video; turn on subtitles. Preview it and show only the part about eye position."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's practise with a virtual pendulum. We time ten swings, five times.",
     "Hãy luyện tập với con lắc ảo. Ta đo thời gian mười dao động, năm lần."
    ],
    [
     "Then we divide by ten to get the period. This is an indirect measurement.",
     "Sau đó chia cho mười để được chu kì. Đây là phép đo gián tiếp."
    ],
    [
     "In the video, watch where the eye should be when we read a scale.",
     "Trong video, hãy chú ý mắt phải đặt ở đâu khi đọc vạch chia."
    ]
   ],
   "hoiGV": [
    [
     "Why do we time ten swings instead of one?",
     "Vì sao ta đo thời gian mười dao động thay vì một?",
     "The reaction-time error is shared by ten swings, so the error in T is smaller (sai số do phản xạ chia cho 10 dao động nên sai số của T nhỏ hơn)."
    ],
    [
     "Is the reading error in the video a random or a systematic error?",
     "Sai số khi đọc trong video là sai số ngẫu nhiên hay hệ thống?",
     "If the eye position changes each time, it is random; if it is always too high, it is systematic (nếu mỗi lần đặt mắt một khác là ngẫu nhiên; nếu luôn lệch một phía là hệ thống)."
    ]
   ],
   "lenh": [
    [
     "One student times, one student records. Swap roles after each trial.",
     "Một bạn bấm giờ, một bạn ghi. Đổi vai sau mỗi lần đo."
    ],
    [
     "Write down your five readings before you calculate.",
     "Ghi đủ năm số đo trước khi tính."
    ]
   ],
   "tu": [
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "swing",
     "/swɪŋ/",
     "dao động (một lần đi về)"
    ],
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "parallax error",
     "/ˈpærəlæks ˈerə(r)/",
     "sai số thị sai"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) – luyện cách tính sai số phép đo trực tiếp (t) và gián tiếp (T = t/10) khi lớp không có xe đồ chơi hoặc muốn đo thêm. Với L = 1,00 m, g = 9,81 m/s²: T = 2π√(L/g) ≈ 2,01 s, 10 dao động ≈ 20,1 s (học sinh chưa học công thức này, chỉ dùng để thầy/cô đối chiếu). Cần mạng: mô phỏng mở trên slide hoặc tab mới; video bấm “▶ Mở ngay trên slide”. Không có mạng: treo vật nặng bằng sợi chỉ dài khoảng 1 m, đo 10 dao động bằng đồng hồ điện thoại.",
   "them": true
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tính sai số bằng bảng tính",
    "en": "Activity: Calculate errors with a spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Nhập số liệu: cột A lần đo, cột B giá trị s (B2:B6). Đặt tên trang tính, lưu tệp theo tên nhóm. **[1.3.NC1a]**",
          "en": "Enter the data: column A for the trial, column B for s (B2:B6). Name the sheet and save the file with your group name. **[1.3.NC1a]**"
         },
         {
          "vi": "Giá trị trung bình: `=AVERAGE(B2:B6)` (ô B7).",
          "en": "Mean: `=AVERAGE(B2:B6)` (cell B7)."
         },
         {
          "vi": "Độ lệch từng lần: `=ABS(B2-$B$7)` rồi kéo xuống; sai số ngẫu nhiên `=AVERAGE(C2:C6)` (hoặc `=AVEDEV(B2:B6)`).",
          "en": "Each difference: `=ABS(B2-$B$7)`, then fill down; random error `=AVERAGE(C2:C6)` (or `=AVEDEV(B2:B6)`)."
         },
         {
          "vi": "Sai số tuyệt đối: cộng sai số dụng cụ 0,0005; sai số tỉ đối = Δs / s̄ (định dạng %). **[5.2.NC1b]**",
          "en": "Absolute error: add the instrument error 0.0005; relative error = Δs / s̄ (percentage format). **[5.2.NC1b]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Sự cố thường gặp** **[5.1.NC1a]**",
         "en": "**Common problems** **[5.1.NC1a]**"
        }
       },
       {
        "ds": [
         {
          "vi": "Máy tính bỏ dấu phẩy thành dấu chấm (hoặc ngược lại) → bảng tính hiểu số là chữ: kiểm tra cài đặt vùng (máy tiếng Việt dùng dấu `;` giữa các đối số).",
          "en": "Decimal comma vs decimal point → the spreadsheet reads numbers as text: check the region setting (Vietnamese settings use `;` between arguments)."
         },
         {
          "vi": "Máy tính cầm tay để chế độ làm tròn (Fix) → kết quả bị làm tròn sớm: chuyển về Norm.",
          "en": "The calculator is in Fix mode → results are rounded too early: switch back to Norm."
         },
         {
          "vi": "Gõ nhầm một số đo → sai cả kết quả: luôn đối chiếu lại với phiếu ghi tay.",
          "en": "One number typed wrongly → the whole result is wrong: always compare with your paper record."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A spreadsheet can calculate the mean and the errors in seconds.",
     "Bảng tính có thể tính giá trị trung bình và sai số trong vài giây."
    ],
    [
     "But the computer only does what you type. Check your data and your settings.",
     "Nhưng máy chỉ làm theo những gì em gõ. Hãy kiểm tra số liệu và cài đặt."
    ]
   ],
   "hoiGV": [
    [
     "Does the spreadsheet give the same mean as your calculator?",
     "Bảng tính có cho cùng giá trị trung bình như máy tính cầm tay không?",
     "Yes, s̄ = 0.6514 m (có)."
    ],
    [
     "What does the dollar sign in $B$7 do?",
     "Dấu $ trong $B$7 có tác dụng gì?",
     "It keeps the cell fixed when we fill down (giữ cố định ô khi kéo công thức)."
    ]
   ],
   "lenh": [
    [
     "Open a new spreadsheet and type in the data.",
     "Mở bảng tính mới và nhập số liệu."
    ],
    [
     "Save your file with your group's name.",
     "Lưu tệp bằng tên nhóm."
    ]
   ],
   "tu": [
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "cell",
     "/sel/",
     "ô (bảng tính)"
    ],
    [
     "fill down",
     "/fɪl daʊn/",
     "kéo (sao chép) công thức xuống"
    ],
    [
     "setting",
     "/ˈsetɪŋ/",
     "cài đặt"
    ]
   ],
   "meo": "Theo năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b (Phụ lục I/III). Hàm AVERAGE, ABS, AVEDEV có trong Excel và Google Trang tính; AVEDEV trả về trung bình độ lệch tuyệt đối so với giá trị trung bình, đúng bằng ΔĀ. Không có máy tính: làm bằng máy tính cầm tay (chế độ thống kê nếu máy có), giáo viên chiếu bảng tính mẫu. Thiếu giờ: làm mẫu cột s, giao nhóm làm cột t ở nhà."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Thực hành đo thời gian và luyện tập",
    "en": "Period 1 · Activity 3. Practical: timing and practice"
   },
   "tieu": {
    "vi": "Dữ liệu tốt – kết quả tốt: bài học cho AI",
    "en": "Good data, good results: a lesson for AI"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai03/du-lieu-dau-ra.svg",
        "w": 800,
        "h": 330,
        "alt": "Sơ đồ mục tiêu, dữ liệu, xử lí, đầu ra; dữ liệu sai cho kết quả sai",
        "chu": {
         "vi": "Mục tiêu – dữ liệu – xử lí – đầu ra. **[NLd]**",
         "en": "Goal – data – processing – output. **[NLd]**"
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Một bạn ghi nhầm lần đo thứ 6: **0,605 m** (đúng ra là 0,650 m). Với 6 số liệu này:",
         "en": "A student records a 6th reading wrongly: **0.605 m** (it should be 0.650 m). With these 6 readings:"
        }
       },
       {
        "ds": [
         {
          "vi": "s̄ ≈ 0,6437 m (thay vì 0,6514 m); Δs ≈ 0,0129 + 0,0005 ≈ **0,013 m** – lớn gấp khoảng 6 lần so với 0,0022 m.",
          "en": "s̄ ≈ 0.6437 m (not 0.6514 m); Δs ≈ 0.0129 + 0.0005 ≈ **0.013 m** – about 6 times bigger than 0.0022 m."
         },
         {
          "vi": "AI cũng vậy: mô hình học từ dữ liệu sai, thiếu, lệch sẽ dự đoán sai. Khâu **thu thập và làm sạch dữ liệu** rất quan trọng. **[NLc]**",
          "en": "AI is the same: a model trained on wrong, missing or biased data makes wrong predictions. **Collecting and cleaning data** is very important. **[NLc]**"
         },
         {
          "vi": "Phần mềm tính rất nhanh và không nhầm phép tính, nhưng **không tự biết** số liệu nhập vào sai.",
          "en": "Software calculates fast and without arithmetic mistakes, but it **cannot tell** that the input data are wrong."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "One wrong number can spoil the whole result.",
     "Một số liệu sai có thể làm hỏng cả kết quả."
    ],
    [
     "AI models learn from data. If the data are bad, the predictions are bad.",
     "Mô hình AI học từ dữ liệu. Dữ liệu xấu thì dự đoán cũng sai."
    ],
    [
     "So we check our data before we process it.",
     "Vì vậy ta kiểm tra số liệu trước khi xử lí."
    ]
   ],
   "hoiGV": [
    [
     "How can you spot the wrong reading in the table?",
     "Làm sao phát hiện số liệu sai trong bảng?",
     "It is far from the others; compare with the paper record (lệch xa các số khác; đối chiếu bản ghi tay)."
    ],
    [
     "Should we delete a reading just because it is different? Why not?",
     "Có nên xoá một số đo chỉ vì nó khác các số khác không? Vì sao?",
     "No – only if we find a real mistake; otherwise it is dishonest (không, chỉ bỏ khi tìm được lỗi thật)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs: what are the goal, the data and the output here?",
     "Thảo luận cặp: ở đây mục tiêu, dữ liệu và đầu ra là gì?"
    ]
   ],
   "tu": [
    [
     "data quality",
     "/ˈdeɪtə ˈkwɒləti/",
     "chất lượng dữ liệu"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "clean data",
     "/kliːn ˈdeɪtə/",
     "làm sạch dữ liệu"
    ],
    [
     "train (a model)",
     "/treɪn/",
     "huấn luyện (mô hình)"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (chất lượng dữ liệu đầu vào quyết định độ tin cậy của mô hình dự đoán) và khung 3439 NLc, NLd (Phụ lục I/III). Số liệu tính lại: 6 số liệu (thêm 0,605) → s̄ = 0,64367 m, Δs̄ = 0,01289 m, Δs = 0,01339 m ≈ 0,013 m. Nhấn mạnh phẩm chất trung thực: chỉ loại số liệu khi có bằng chứng ghi nhầm, ghi rõ lí do."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Thực hành đo thời gian và luyện tập",
    "en": "Period 1 · Activity 3. Practical: timing and practice"
   },
   "tieu": {
    "vi": "Luyện tập: Câu 1 và Câu 2",
    "en": "Practice: Questions 1 and 2"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Đo thời gian đi hết quãng đường s: t̄ = 2,2458 s, Δt = 0,00256 s. Viết kết quả khi: a) Δt lấy 1 chữ số có nghĩa; b) Δt lấy 2 chữ số có nghĩa.",
      "en": "**Question 1.** Timing a distance s: t̄ = 2.2458 s, Δt = 0.00256 s. Write the result when: a) Δt has 1 significant figure; b) Δt has 2 significant figures."
     }
    },
    {
     "p": {
      "vi": "→ a) Δt ≈ 0,003 s → **t = 2,246 ± 0,003 s**; b) Δt ≈ 0,0026 s → **t = 2,2458 ± 0,0026 s**.",
      "en": "→ a) Δt ≈ 0.003 s → **t = 2.246 ± 0.003 s**; b) Δt ≈ 0.0026 s → **t = 2.2458 ± 0.0026 s**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 2.** Hai đoạn thẳng a = 51 ± 1 cm, b = 49 ± 1 cm. Đại lượng nào có sai số tỉ đối lớn nhất?",
       "en": "**Question 2.** Two lengths: a = 51 ± 1 cm, b = 49 ± 1 cm. Which quantity has the largest relative error?"
      },
      "chon": [
       {
        "vi": "A. a + b",
        "en": "A. a + b"
       },
       {
        "vi": "B. a − b",
        "en": "B. a − b"
       },
       {
        "vi": "C. a × b",
        "en": "C. a × b"
       },
       {
        "vi": "D. a / b",
        "en": "D. a / b"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "a + b = 100 ± 2 cm → 2%; a − b = 2 ± 2 cm → 100%; a × b và a / b: δ = 1/51 + 1/49 ≈ 4,0%. Lớn nhất: a − b.",
       "en": "a + b = 100 ± 2 cm → 2%; a − b = 2 ± 2 cm → 100%; a × b and a / b: δ = 1/51 + 1/49 ≈ 4.0%. The largest: a − b."
      }
     }
    }
   ],
   "giang": [
    [
     "In question one, round the error first, then round the mean to the same decimal place.",
     "Ở câu một, làm tròn sai số trước, rồi làm tròn giá trị trung bình đến cùng hàng thập phân."
    ],
    [
     "In question two, a difference of two close numbers has a very large relative error.",
     "Ở câu hai, hiệu của hai số gần nhau có sai số tỉ đối rất lớn."
    ]
   ],
   "hoiGV": [
    [
     "Why is the relative error of a − b so large?",
     "Vì sao sai số tỉ đối của a − b lớn như vậy?",
     "The errors add up (2 cm) but the result is very small (2 cm) (sai số cộng lại nhưng kết quả rất nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Work alone for two minutes, then check with your partner.",
     "Làm cá nhân hai phút, rồi kiểm tra với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "significant figure",
     "/sɪɡˈnɪfɪkənt ˈfɪɡə(r)/",
     "chữ số có nghĩa"
    ],
    [
     "largest",
     "/ˈlɑːdʒɪst/",
     "lớn nhất"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Luyện tập – Củng cố” Câu 1 (đáp án a. 2,246 ± 0,003 s; b. 2,2458 ± 0,0026 s – khớp với tính lại) và Câu 2 (a = 51 ± 1 cm, b = 49 ± 1 cm; PowerPoint không ghi đáp án → đã tính: đáp án B, δ(a − b) = 100%)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: báo cáo phép đo",
    "en": "Period 1 · Activity 4. Application: reporting a measurement"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phép đo trực tiếp: đọc trên dụng cụ; phép đo gián tiếp: tính qua công thức.",
       "en": "Direct: read on the instrument; indirect: calculate with a formula."
      },
      {
       "vi": "Sai số hệ thống (hiệu chỉnh, chọn dụng cụ phù hợp) và sai số ngẫu nhiên (đo nhiều lần, lấy trung bình).",
       "en": "Systematic error (set to zero, choose a suitable instrument) and random error (measure many times, take the mean)."
      },
      {
       "vi": "**ΔA = ΔĀ + ΔA_dc**; **δA = ΔA / Ā · 100%**; ghi **A = Ā ± ΔA**.",
       "en": "**ΔA = ΔĀ + ΔA_dc**; **δA = ΔA / Ā · 100%**; write **A = Ā ± ΔA**."
      },
      {
       "vi": "Tổng, hiệu: cộng sai số tuyệt đối; tích, thương: cộng sai số tỉ đối.",
       "en": "Sum, difference: add absolute errors; product, quotient: add relative errors."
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
       "vi": "Hoàn thành báo cáo thực hành: bảng số liệu, tính sai số, kết quả s, t, v (nộp kèm tệp bảng tính của nhóm).",
       "en": "Finish the practical report: data table, error calculations, results for s, t and v (hand in with your group's spreadsheet)."
      },
      {
       "vi": "Đo 5 lần thời gian em đi bộ 10 m; tính t̄, Δt, δt và ghi kết quả (đồng hồ bấm giây có độ chia nhỏ nhất 0,01 s).",
       "en": "Time yourself walking 10 m five times; find t̄, Δt, δt and write the result (stopwatch with 0.01 s divisions)."
      },
      {
       "vi": "Đọc trước Bài 4. Độ dịch chuyển và quãng đường đi được.",
       "en": "Read Lesson 4. Displacement and distance travelled."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Every measurement has an error.",
     "Cùng tổng kết. Phép đo nào cũng có sai số."
    ],
    [
     "Write the result as the mean plus or minus the error.",
     "Ghi kết quả là giá trị trung bình cộng trừ sai số."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between absolute and relative error?",
     "Sai số tuyệt đối và sai số tỉ đối khác nhau thế nào?",
     "Absolute error has a unit; relative error is a percentage and shows accuracy (sai số tuyệt đối có đơn vị; tỉ đối là phần trăm)."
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
     "practical report",
     "/ˈpræktɪkl rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Tổng kết theo các bước làm bài toán sai số trong PowerPoint của thầy. Mẫu báo cáo: mục đích; dụng cụ; bảng số liệu (như slide 13); xử lí số liệu (như slide 14); nhận xét nguyên nhân sai số và cách khắc phục. Trang bai/vl10-b03-sai-so-phep-do có thêm ví dụ, câu tự kiểm tra để giao thêm."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: báo cáo phép đo",
    "en": "Period 1 · Activity 4. Application: reporting a measurement"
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
         "vi": "Đo khối lượng riêng D = m / V là phép đo trực tiếp hay gián tiếp?",
         "en": "Is finding density D = m / V a direct or an indirect measurement?"
        },
        "chon": [
         "gián tiếp / indirect",
         "trực tiếp / direct"
        ],
        "dung": 0,
        "dap": {
         "vi": "Gián tiếp – tính qua công thức từ m và V đo trực tiếp.",
         "en": "Indirect – calculated from m and V, which are measured directly."
        }
       },
       {
        "cau": {
         "vi": "Cân chưa chỉnh về số 0 gây ra loại sai số nào?",
         "en": "A scale not set to zero causes which kind of error?"
        },
        "chon": [
         "sai số hệ thống / systematic",
         "sai số ngẫu nhiên / random"
        ],
        "dung": 0,
        "dap": {
         "vi": "Sai số hệ thống – lặp lại ở mọi lần đo.",
         "en": "Systematic – it is repeated in every measurement."
        }
       },
       {
        "cau": {
         "vi": "Thước có độ chia nhỏ nhất 1 mm. Sai số dụng cụ là bao nhiêu?",
         "en": "A ruler has 1 mm divisions. What is the instrument error?"
        },
        "chon": [
         "0,5 mm / 0.5 mm",
         "1 cm",
         "0,1 mm / 0.1 mm",
         "2 mm"
        ],
        "dung": 0,
        "dap": {
         "vi": "Một nửa độ chia nhỏ nhất: 0,5 mm.",
         "en": "Half the smallest division: 0.5 mm."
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
         "vi": "Làm tròn 4,168 đến hàng phần trăm.",
         "en": "Round 4.168 to two decimal places."
        },
        "dap": {
         "vi": "4,17 (chữ số bỏ đi là 8 ≥ 5).",
         "en": "4.17 (the dropped digit 8 ≥ 5)."
        }
       },
       {
        "cau": {
         "vi": "s = 0,500 ± 0,001 m; t = 0,400 ± 0,002 s. Tính δv của v = s / t.",
         "en": "s = 0.500 ± 0.001 m; t = 0.400 ± 0.002 s. Find δv for v = s / t."
        },
        "dap": {
         "vi": "δv = 0,001/0,500 + 0,002/0,400 = 0,2% + 0,5% = 0,7%.",
         "en": "δv = 0.001/0.500 + 0.002/0.400 = 0.2% + 0.5% = 0.7%."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “A = Ā ± ΔA”.",
         "en": "Read aloud in English: “A = Ā ± ΔA”."
        },
        "dap": {
         "vi": "“A equals A bar plus or minus delta A.”",
         "en": "“A equals A bar plus or minus delta A.”"
        }
       },
       {
        "cau": {
         "vi": "Vì sao mô hình AI cần dữ liệu huấn luyện chính xác?",
         "en": "Why does an AI model need accurate training data?"
        },
        "dap": {
         "vi": "Dữ liệu sai → mô hình học sai → dự đoán sai (giống số liệu đo sai cho kết quả sai).",
         "en": "Wrong data → the model learns wrongly → wrong predictions (like wrong measurements give wrong results)."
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
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Phần thêm, dùng khi còn giờ hoặc đầu tiết sau để ôn. Hộp 6 lấy theo ví dụ trang bài học (đã tính lại: 0,2% + 0,5% = 0,7%)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: báo cáo phép đo",
    "en": "Period 1 · Activity 4. Application: reporting a measurement"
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
        "direct measurement",
        "phép đo trực tiếp"
       ],
       [
        "indirect measurement",
        "phép đo gián tiếp"
       ],
       [
        "systematic error",
        "sai số hệ thống"
       ],
       [
        "random error",
        "sai số ngẫu nhiên"
       ],
       [
        "absolute error",
        "sai số tuyệt đối"
       ],
       [
        "relative error",
        "sai số tỉ đối"
       ],
       [
        "mean value",
        "giá trị trung bình"
       ],
       [
        "significant figure",
        "chữ số có nghĩa"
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
     "Which error can we reduce by measuring many times?",
     "Sai số nào hạn chế được bằng cách đo nhiều lần?",
     "Random error (sai số ngẫu nhiên)."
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
   "meo": "Phần thêm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 4. Độ dịch chuyển và quãng đường đi được.",
      "en": "See you in Lesson 4. Displacement and distance travelled."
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
