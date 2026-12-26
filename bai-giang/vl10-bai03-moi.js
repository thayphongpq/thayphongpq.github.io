/* Bài giảng song ngữ – Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai03.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: AB = 0,50 m, thả cách cổng A 5 cm, g = 9,78: t lí thuyết ≈ 0,234 s (AB = 0,30 m → 0,166 s; 0,70 m → 0,291 s). Số mẫu đồng hồ hiện số: 0,235; 0,233; 0,234; 0,236; 0,232 s → t̄ = 0,234 s, Δt̄ = 0,0012 s, Δt_dc = 0,001 s, Δt ≈ 0,002 s, t = 0,234 ± 0,002 s, δt ≈ 0,9 %. Bấm tay: số đo lệch vài phần trăm giây. AI sai: lấy sai số bằng hiệu số lớn nhất trừ nhỏ nhất rồi bỏ sai số dụng cụ.
   Bài cũ vl10-bai03 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai03-moi",
 "tomTat": "../#/bai/bai-3-thuc-hanh-tinh-sai-so-trong-phep-do-ghi-ket-qua-do",
 "tieuDe": {
  "vi": "Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo (khung Góc Lý Tin)",
  "en": "Lesson 3. Practical: calculating measurement errors and recording results (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Thước kẻ, bút chì, đồng hồ bấm giây trên điện thoại.",
     "en": "A ruler, a pencil and a phone stopwatch."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về sai số khi đọc dụng cụ; dự đoán.",
     "en": "Spark curiosity about reading errors; predict."
    },
    "noiDung": {
     "vi": "Video lỗi thị sai; câu dự đoán.",
     "en": "Parallax video; prediction question."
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
     "vi": "Đo t năm lần với mỗi loại đồng hồ.",
     "en": "Take five readings with each timer."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-sai-so; bảng số liệu.",
     "en": "Simulation vl10-sai-so; data table."
    },
    "sanPham": {
     "vi": "Bảng t và |t − t̄|.",
     "en": "A table of t and |t − t̄|."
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
     "vi": "Tính t̄, Δt̄, Δt, δt bằng bảng tính.",
     "en": "Work out t̄, Δt̄, Δt and δt in a spreadsheet."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm AVERAGE, ABS.",
     "en": "Spreadsheet, AVERAGE and ABS functions."
    },
    "sanPham": {
     "vi": "Kết quả đo được ghi đúng.",
     "en": "A correctly written result."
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
     "vi": "Kiến thức: sai số phép đo và cách ghi kết quả",
     "en": "Explain: measurement error and writing results"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phát biểu các loại sai số, cách ghi kết quả song ngữ.",
     "en": "State the kinds of error and how to write results in both languages."
    },
    "noiDung": {
     "vi": "Δt = Δt̄ + Δt_dc; t = t̄ ± Δt; δt = Δt/t̄·100 %.",
     "en": "Δt = Δt̄ + Δt_instrument; t = t̄ ± Δt; δt = Δt/t̄ × 100%."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phản biện lời giải AI tính sai số sai cách.",
     "en": "Question an AI solution that works out the error wrongly."
    },
    "noiDung": {
     "vi": "Lời giải AI, số liệu.",
     "en": "The AI solution and the data."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Luyện tập ghi kết quả; củng cố từ vựng.",
     "en": "Practise writing results; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Lỗi thị sai khi đọc thước → đo thời gian rơi nhiều lần bằng đồng hồ hiện số và bấm tay trên mô phỏng → tự tính giá trị trung bình, sai số, ghi kết quả → kiểm chứng, phản biện cùng AI",
      "en": "Parallax error when reading a scale → time a fall many times with a digital timer and a stopwatch on the simulation → work out the mean, the error and write the result yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 1 tiết (45 phút)",
      "en": "Time: 1 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. If five people time the same race, will they all get exactly the same time?",
     "Chào cả lớp. Năm người bấm giờ cùng một cuộc đua, có chắc ra cùng một số không?"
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
     "measurement",
     "/ˈmeʒəmənt/",
     "phép đo"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-sai-so (vật rơi qua hai cổng quang cách nhau AB; đồng hồ hiện số 0,001 s có sai số ngẫu nhiên nhỏ, đồng hồ bấm tay 0,01 s có sai số phản xạ lớn). Bài 1 tiết nên mỗi bước làm gọn. Bài cũ (vl10-bai03) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** sai số hệ thống, sai số ngẫu nhiên, sai số dụng cụ.",
       "en": "**Recognise** systematic, random and instrument errors."
      },
      {
       "vi": "**Đo thời gian nhiều lần trên mô phỏng**, tính giá trị trung bình và sai số bằng bảng tính.",
       "en": "**Take repeated time readings on the simulation** and work out the mean and error in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** cách ghi kết quả đo A = Ā ± ΔA và sai số tỉ đối.",
       "en": "**State how to write a result A = Ā ± ΔA and the percentage error in Vietnamese and in English**."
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
         "vi": "Xem lỗi thị sai; dự đoán",
         "en": "Watch parallax error; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo t nhiều lần trên mô phỏng",
         "en": "Take repeated readings on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: trung bình, sai số",
         "en": "Spreadsheet: mean and error"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Sai số và cách ghi kết quả song ngữ",
         "en": "Errors and results in two languages"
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
         "vi": "Đề có lời giải trên trang, đo trong đời sống",
         "en": "Practice test with solutions on the site, measuring in daily life"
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
         "vi": "measurement",
         "en": "measurement"
        },
        {
         "vi": "/ˈmeʒəmənt/",
         "en": "/ˈmeʒəmənt/"
        },
        {
         "vi": "phép đo",
         "en": "phép đo"
        }
       ],
       [
        {
         "vi": "direct measurement",
         "en": "direct measurement"
        },
        {
         "vi": "/dəˈrekt ˈmeʒəmənt/",
         "en": "/dəˈrekt ˈmeʒəmənt/"
        },
        {
         "vi": "phép đo trực tiếp",
         "en": "phép đo trực tiếp"
        }
       ],
       [
        {
         "vi": "indirect measurement",
         "en": "indirect measurement"
        },
        {
         "vi": "/ˌɪndəˈrekt ˈmeʒəmənt/",
         "en": "/ˌɪndəˈrekt ˈmeʒəmənt/"
        },
        {
         "vi": "phép đo gián tiếp",
         "en": "phép đo gián tiếp"
        }
       ],
       [
        {
         "vi": "range / smallest division",
         "en": "range / smallest division"
        },
        {
         "vi": "/reɪndʒ/ · /ˈsmɔːlɪst dɪˈvɪʒn/",
         "en": "/reɪndʒ/ · /ˈsmɔːlɪst dɪˈvɪʒn/"
        },
        {
         "vi": "giới hạn đo / độ chia nhỏ nhất",
         "en": "giới hạn đo / độ chia nhỏ nhất"
        }
       ],
       [
        {
         "vi": "instrument error",
         "en": "instrument error"
        },
        {
         "vi": "/ˈɪnstrəmənt ˈerə(r)/",
         "en": "/ˈɪnstrəmənt ˈerə(r)/"
        },
        {
         "vi": "sai số dụng cụ",
         "en": "sai số dụng cụ"
        }
       ],
       [
        {
         "vi": "set to zero",
         "en": "set to zero"
        },
        {
         "vi": "/set tə ˈzɪərəʊ/",
         "en": "/set tə ˈzɪərəʊ/"
        },
        {
         "vi": "hiệu chỉnh về số 0",
         "en": "hiệu chỉnh về số 0"
        }
       ],
       [
        {
         "vi": "systematic error",
         "en": "systematic error"
        },
        {
         "vi": "/ˌsɪstəˈmætɪk ˈerə(r)/",
         "en": "/ˌsɪstəˈmætɪk ˈerə(r)/"
        },
        {
         "vi": "sai số hệ thống",
         "en": "sai số hệ thống"
        }
       ],
       [
        {
         "vi": "random error",
         "en": "random error"
        },
        {
         "vi": "/ˈrændəm ˈerə(r)/",
         "en": "/ˈrændəm ˈerə(r)/"
        },
        {
         "vi": "sai số ngẫu nhiên",
         "en": "sai số ngẫu nhiên"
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
     "measurement",
     "/ˈmeʒəmənt/",
     "phép đo"
    ],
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
     "range / smallest division",
     "/reɪndʒ/ · /ˈsmɔːlɪst dɪˈvɪʒn/",
     "giới hạn đo / độ chia nhỏ nhất"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Video: lỗi thị sai khi đọc thước",
    "en": "Video: parallax error when reading a scale"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lỗi thị sai khi đọc thước",
       "en": "Parallax error when reading a scale"
      },
      "yt": "C-vSdlJ-Fa8",
      "nguon": "YouTube – kênh Physics Online, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Cùng một vạch đo, nhìn từ trên, nhìn thẳng và nhìn từ dưới cho số đọc khác nhau.",
        "en": "The same mark read from above, straight on and from below gives different readings."
       },
       {
        "vi": "Cách đọc nào đúng?",
        "en": "Which way is right?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Để tránh lỗi thị sai, ta phải",
       "en": "To avoid parallax error, you should"
      },
      "chon": [
       {
        "vi": "đặt mắt nhìn vuông góc với thước tại vạch cần đọc.",
        "en": "look at right angles to the scale at the mark."
       },
       {
        "vi": "nhìn từ trên xuống.",
        "en": "look down from above."
       },
       {
        "vi": "đọc thật nhanh.",
        "en": "read very quickly."
       },
       {
        "vi": "dùng thước dài hơn.",
        "en": "use a longer ruler."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đây là một nguyên nhân gây sai số hệ thống nếu luôn đọc lệch một phía.",
       "en": "This causes systematic error if you always read from one side."
      }
     }
    }
   ],
   "giang": [
    [
     "Keep your eye level with the mark.",
     "Đặt mắt ngang vạch đo."
    ]
   ],
   "meo": "Làm thật: hai bạn cùng đọc độ dài cây bút từ hai góc nhìn khác nhau."
  },
  {
   "phut": 2,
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
      "vi": "Đo thời gian vật rơi bằng đồng hồ bấm tay và đồng hồ hiện số có cổng quang. Đồng hồ nào cho số đo phân tán nhiều hơn?",
      "en": "Timing a fall with a hand stopwatch and with a digital timer and light gates. Which gives more scattered readings?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Bấm tay.",
       "en": "A. The stopwatch."
      },
      {
       "vi": "B. Hiện số.",
       "en": "B. The digital timer."
      },
      {
       "vi": "C. Như nhau.",
       "en": "C. The same."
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
   "meo": "Đáp án A: phản xạ của người bấm gây sai số lớn."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo nhiều lần trên mô phỏng",
    "en": "Repeated readings on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Sai số trong phép đo (mô phỏng của Góc Lý Tin)",
       "en": "Measurement errors (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-sai-so.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; AB = 0,50 m cho t lí thuyết ≈ 0,234 s",
      "ds": [
       {
        "vi": "Đặt AB = 0,50 m, chọn đồng hồ hiện số. Thả vật 5 lần, ghi t.",
        "en": "Set AB = 0.50 m and choose the digital timer. Drop 5 times and record t."
       },
       {
        "vi": "Chuyển sang đồng hồ bấm tay, đo 5 lần nữa.",
        "en": "Switch to the hand stopwatch and take 5 more readings."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Repeat the measurement five times.",
     "Lặp lại phép đo năm lần."
    ]
   ],
   "lenh": [
    [
     "Which timer gives more consistent readings?",
     "Đồng hồ nào cho số đo ổn định hơn?"
    ]
   ]
  },
  {
   "phut": 3,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Bảng số liệu mẫu (đồng hồ hiện số)",
    "en": "Sample data (digital timer)"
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
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "|t − t̄| (s)",
        "en": "|t − t̄| (s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,235",
         "en": "0.235"
        },
        {
         "vi": "0,001",
         "en": "0.001"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0,233",
         "en": "0.233"
        },
        {
         "vi": "0,001",
         "en": "0.001"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0,234",
         "en": "0.234"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "0,236",
         "en": "0.236"
        },
        {
         "vi": "0,002",
         "en": "0.002"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0,232",
         "en": "0.232"
        },
        {
         "vi": "0,002",
         "en": "0.002"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The readings scatter a little around the mean.",
     "Số đo phân tán một chút quanh giá trị trung bình."
    ]
   ],
   "meo": "Đây là số mẫu; số của học sinh sẽ khác vì sai số ngẫu nhiên. Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính sai số bằng bảng tính",
    "en": "Work out the error in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "t̄ = AVERAGE(các ô t).",
       "en": "t̄ = AVERAGE(the t cells)."
      },
      {
       "vi": "Cột |t − t̄| = ABS(t − t̄); Δt̄ = AVERAGE(cột đó).",
       "en": "Column |t − t̄| = ABS(t − t̄); Δt̄ = AVERAGE(that column)."
      },
      {
       "vi": "Δt = Δt̄ + Δt_dc (đồng hồ hiện số: 0,001 s). δt = Δt/t̄·100 %.",
       "en": "Δt = Δt̄ + Δt_instrument (digital timer: 0.001 s). δt = Δt/t̄ × 100%."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: t̄ = 0,234 s; Δt̄ = 0,0012 s; Δt ≈ 0,002 s; t = 0,234 ± 0,002 s; δt ≈ 0,9 %.",
      "en": "Sample result: t̄ = 0.234 s; Δt̄ = 0.0012 s; Δt ≈ 0.002 s; t = 0.234 ± 0.002 s; δt ≈ 0.9%."
     }
    }
   ],
   "giang": [
    [
     "Round the error to one significant figure.",
     "Làm tròn sai số đến một chữ số có nghĩa."
    ]
   ],
   "meo": "Năng lực số: hàm AVERAGE, ABS, định dạng số chữ số thập phân."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sai số và cách ghi kết quả",
    "en": "Errors and how to write results"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sai số hệ thống: lệch về một phía do dụng cụ hoặc cách đo (chưa chỉnh về 0, thị sai). Sai số ngẫu nhiên: lệch lúc lớn lúc nhỏ do nhiều nguyên nhân khó kiểm soát; giảm bằng cách đo nhiều lần.",
       "en": "Systematic error: always off in one direction, from the instrument or method (not zeroed, parallax). Random error: scattered both ways from many small causes; reduced by repeating."
      },
      {
       "vi": "Sai số tuyệt đối Δt = Δt̄ + Δt_dc; Δt_dc thường lấy bằng độ chia nhỏ nhất (đồng hồ hiện số) hoặc nửa độ chia nhỏ nhất (dụng cụ có vạch).",
       "en": "Absolute error Δt = Δt̄ + Δt_instrument; the instrument error is usually the smallest division (digital) or half of it (scales)."
      },
      {
       "vi": "Ghi kết quả: t = t̄ ± Δt. Sai số tỉ đối δt = Δt/t̄·100 %.",
       "en": "Write the result: t = t̄ ± Δt. Percentage error δt = Δt/t̄ × 100%."
      }
     ]
    }
   ],
   "giang": [
    [
     "Repeat to reduce random error.",
     "Đo nhiều lần để giảm sai số ngẫu nhiên."
    ]
   ],
   "lenh": [
    [
     "Write your result with its error.",
     "Ghi kết quả kèm sai số."
    ]
   ],
   "tu": [
    [
     "random error",
     "/ˈrændəm ˈerə/",
     "sai số ngẫu nhiên"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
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
      "vi": "Đề: năm lần đo t (bảng mẫu), đồng hồ có độ chia 0,001 s. Chatbot: “Δt = t_max − t_min = 0,236 − 0,232 = 0,004 s, nên t = 0,234 ± 0,004 s.”",
      "en": "Problem: five readings of t (sample table), timer resolution 0.001 s. A chatbot: “Δt = t_max − t_min = 0.236 − 0.232 = 0.004 s, so t = 0.234 ± 0.004 s.”"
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
        "vi": "Theo SGK, Δt = trung bình các |t − t̄| cộng sai số dụng cụ: Δt ≈ 0,002 s.",
        "en": "By the textbook method, Δt = mean of |t − t̄| plus instrument error: Δt ≈ 0.002 s."
       },
       {
        "vi": "Không cần sai số.",
        "en": "No error is needed."
       },
       {
        "vi": "Phải cộng tất cả số đo.",
        "en": "It should add all the readings."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "AI dùng cách ước lượng khác và bỏ quên sai số dụng cụ.",
       "en": "The AI used a different estimate and forgot the instrument error."
      }
     }
    }
   ],
   "giang": [
    [
     "Follow the method agreed in class.",
     "Làm theo cách tính đã thống nhất trong lớp."
    ]
   ]
  },
  {
   "phut": 4,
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
       "vi": "Đo chiều dài được l = 25,0 ± 0,5 cm. Sai số tỉ đối là",
       "en": "A length is measured as l = 25.0 ± 0.5 cm. The percentage error is"
      },
      "chon": [
       {
        "vi": "2 %.",
        "en": "2%."
       },
       {
        "vi": "0,5 %.",
        "en": "0.5%."
       },
       {
        "vi": "5 %.",
        "en": "5%."
       },
       {
        "vi": "20 %.",
        "en": "20%."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "δl = 0,5/25·100 % = 2 %.",
       "en": "δl = 0.5/25 × 100% = 2%."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 3 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 3 practice test with solutions on Góc Lý Tin."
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
   "phut": 2,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Sai số trong đời sống",
    "en": "Errors in daily life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thi điền kinh dùng đồng hồ điện tử vì bấm tay sai tới vài phần mười giây.",
       "en": "Athletics uses electronic timing because hand timing can be off by tenths of a second."
      },
      {
       "vi": "Cân điện tử cần chỉnh về 0 trước khi cân, tránh sai số hệ thống.",
       "en": "Digital scales must be zeroed before weighing to avoid systematic error."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Electronic timing reduces human error.",
     "Bấm giờ điện tử giảm sai số do người."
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
        "measurement",
        "phép đo"
       ],
       [
        "direct measurement",
        "phép đo trực tiếp"
       ],
       [
        "indirect measurement",
        "phép đo gián tiếp"
       ],
       [
        "range / smallest division",
        "giới hạn đo / độ chia nhỏ nhất"
       ],
       [
        "instrument error",
        "sai số dụng cụ"
       ],
       [
        "set to zero",
        "hiệu chỉnh về số 0"
       ],
       [
        "systematic error",
        "sai số hệ thống"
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
       "vi": "Phân biệt sai số hệ thống và sai số ngẫu nhiên bằng tiếng Việt và tiếng Anh.",
       "en": "Tell systematic from random error in Vietnamese and in English."
      },
      {
       "vi": "Viết cách ghi kết quả đo.",
       "en": "Write how a measurement result is recorded."
      },
      {
       "vi": "t̄ = 2,00 s, Δt = 0,02 s. Tính δt.",
       "en": "t̄ = 2.00 s, Δt = 0.02 s. Find δt."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: δt = 1 %.",
      "en": "Answer to question 3: δt = 1%."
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
      "vi": "Bài sau: độ dịch chuyển và quãng đường. Về nhà làm đề tự luyện Bài 3 trên Góc Lý Tin.",
      "en": "Next lesson: displacement and distance. At home, do the Lesson 3 practice test on Góc Lý Tin."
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
