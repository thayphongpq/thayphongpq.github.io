/* Bài giảng song ngữ – Vật lí 10 – Bài 6. Thực hành: Đo tốc độ của vật chuyển động
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 6 Thực hành đo tốc độ của vật chuyển động.pptx" (Google Drive) – đã đọc
     phần chữ. Hình (Hình 6.5, 6.6…) bị mất khi đọc → dùng lại hình của trang bài học và vẽ thêm hình minh hoạ;
     bảng số liệu 6.1, 6.2 lấy đúng số trong PowerPoint, mọi phép tính sai số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 5;
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b06-thuc-hanh-do-toc-do.json (tên tiếng Anh của bài, MODE, nguyên nhân sai số, an toàn).
   Hình: dùng lại ../bai/hinh/vl10-b06-dong-ho-hien-so.svg (hình bố trí đã chép về vl10-bai06/ và sửa);
   hình mới tự vẽ trong thư mục vl10-bai06/ (băng giấy đồng hồ cần rung, sơ đồ hệ thống đo tự động).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Sai số: PowerPoint ghi cột “Sai số” = sai số ngẫu nhiên trung bình (Bảng 6.1: 0,002 s; Bảng 6.2: 0,001 s). Slide giữ
     số đó, rồi cộng thêm sai số dụng cụ 0,001 s theo Bài 3 SGK (Δt = Δt̄ + Δt_dc) để viết kết quả v = v̄ ± Δv. Nếu tổ chỉ
     dùng sai số ngẫu nhiên thì: v = 0,643 ± 0,002 m/s (Bảng 6.1).
   - PowerPoint kết luận “tốc độ trung bình gần bằng tốc độ tức thời, viên bi gần như chuyển động đều” (0,643 và 0,625 m/s).
     Thực tế bi lăn xuống máng nghiêng là nhanh dần; slide giữ nhận xét của PowerPoint và ghi chú thêm điều này.
   - PowerPoint câu 6: “đo tốc độ tức thời: MODE B”; slide ghi “MODE A hoặc MODE B” (tuỳ cổng nối ổ A hay ổ B) theo trang bài học.
   - Các bước “Đo tốc độ tức thời” trong PowerPoint thiếu bước 5–6 (chỉ có 1–4, 7–10) → slide đánh số lại liền mạch.
   Rà soát 13/12/2026: thêm slide 13 (thí nghiệm, them: true) gồm hai video thật: kKk7R-KNwKI (thí nghiệm Bài 6,
     kênh Học Vật Lý với thầy Khiêm) và NiaoU2UX8mg (trolley + light gates, Mr Simon Science); không dùng mô phỏng vì không có
     mô phỏng cổng quang điện ở nguồn được phép. các slide sau lùi 1 số, đã sửa chỗ nhắc số slide. Sửa: IPA caliper
     /ˈkælɪpə(r)/; nhận xét Bảng 6.2 không còn khẳng định “bi chuyển động đều” (bi lăn xuống máng nhanh dần); câu trả lời
     “photogate reacts in about a millisecond” → “tự động, đọc đến 0,001 s”; bước 2 slide 14 (tiếng Anh) khớp “phần gốc của máng”.
     Hình: chép hình bố trí dùng chung thành vl10-bai06/bo-tri-thi-nghiem.svg (nhãn song ngữ, bỏ chữ “máng nghiêng” đè mũi tên);
     hình mới tia-qua-tam.svg (slide 15: tia qua tâm / tia quá cao). Thêm khbd (8 hoạt động, phủ slide 1–26).
     Thầy xem lại: nhận xét Bảng 6.2 so với PowerPoint; nội dung hai video (mới kiểm tiêu đề).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Tài liệu của Bộ không có bài thực hành này: bảng từ vựng và phiếu bài tập do tổ biên soạn theo mẫu. Chỉnh phút: slide 2 (2→1), 3 (2→1), 5 ô chữ (5→4) để Tiết 1 còn 44 phút. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (25'), HĐ2.3. (21'), HĐ3. (14'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai06",
 "tomTat": "../#/bai/bai-6-thuc-hanh-do-toc-do-cua-vat-chuyen-dong",
 "tieuDe": {
  "vi": "Bài 6. Thực hành: Đo tốc độ của vật chuyển động",
  "en": "Lesson 6. Practical: Measuring the speed of a moving object"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 5 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu chiếu video thí nghiệm (slide 13).",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the experiment videos (slide 13)."
    },
    {
     "vi": "Mỗi nhóm một bộ thí nghiệm theo SGK: đồng hồ đo thời gian hiện số, 2 cổng quang điện, nam châm điện và hộp công tắc kép, máng nghiêng có giá đỡ và thước, viên bi thép, thước cặp, khay hứng bi.",
     "en": "One textbook set per group: digital timer, two photogates, electromagnet with switch box, ramp on a stand with a ruler, steel ball, vernier caliper, catching tray."
    },
    {
     "vi": "Một đồng hồ cần rung và băng giấy (nếu có) để giới thiệu; phiếu học tập câu 1 – 6; mẫu báo cáo thực hành in sẵn.",
     "en": "A ticker-tape timer and paper tape (if available); worksheet questions 1–6; printed lab report forms."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay; ôn Bài 3 (sai số) và Bài 5 (tốc độ).",
     "en": "Physics 10 textbook, notebook, calculator; review Lesson 3 (errors) and Lesson 5 (speed)."
    },
    {
     "vi": "Mỗi nhóm một máy tính hoặc điện thoại có bảng tính (Excel/Google Trang tính) nếu nhà trường cho phép; thẻ Đúng/Sai.",
     "en": "One computer or phone with a spreadsheet per group (if allowed); TRUE/FALSE cards."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng, câu lệnh thực hành song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các câu lệnh thực hành ngắn bằng tiếng Anh. Lớp khá: Mức 3 – viết báo cáo thực hành bằng tiếng Anh, dùng số liệu đo cho dự án cuối chương Động học – Động lực học (Project 1: Master of Motion – The Physics of Road Safety). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and lab instructions. New classes: Level 1 – only the vocabulary list and short English lab instructions. Stronger classes: Level 3 – write the lab report in English and use the data in the end-of-chapter project (Project 1: Master of Motion – The Physics of Road Safety). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "indirect measurement",
     "am": "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "nghia": "phép đo gián tiếp",
     "cau": "Speed is an indirect measurement because we calculate it from a measured distance and a measured time."
    },
    {
     "tu": "digital timer",
     "am": "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "nghia": "đồng hồ đo thời gian hiện số",
     "cau": "A digital timer can measure a time interval to 0.001 s."
    },
    {
     "tu": "photogate",
     "am": "/ˈfəʊtəʊɡeɪt/",
     "nghia": "cổng quang điện",
     "cau": "A photogate sends a signal to the timer when the steel ball blocks its infrared beam."
    },
    {
     "tu": "mode",
     "am": "/məʊd/",
     "nghia": "chế độ (đo)",
     "cau": "Set the digital timer to MODE A ↔ B to measure the time between two photogates."
    },
    {
     "tu": "reset",
     "am": "/ˌriːˈset/",
     "nghia": "đặt lại (nút RESET)",
     "cau": "Press RESET before each run so that the timer starts from zero."
    },
    {
     "tu": "electromagnet",
     "am": "/ɪˌlektrəʊˈmæɡnət/",
     "nghia": "nam châm điện",
     "cau": "The electromagnet holds the steel ball at the top of the ramp until the switch is turned off."
    },
    {
     "tu": "vernier caliper",
     "am": "/ˈvɜːniə ˈkælɪpə(r)/",
     "nghia": "thước cặp",
     "cau": "We use a vernier caliper to measure the diameter of the steel ball."
    },
    {
     "tu": "ticker-tape timer",
     "am": "/ˈtɪkə teɪp ˈtaɪmə(r)/",
     "nghia": "đồng hồ cần rung",
     "cau": "A ticker-tape timer makes a dot on the paper tape every 0.02 s."
    },
    {
     "tu": "average speed",
     "am": "/ˈævərɪdʒ spiːd/",
     "nghia": "tốc độ trung bình",
     "cau": "The average speed of the ball between the two photogates is the distance between them divided by the time taken."
    },
    {
     "tu": "instantaneous speed",
     "am": "/ˌɪnstənˈteɪniəs spiːd/",
     "nghia": "tốc độ tức thời",
     "cau": "The instantaneous speed of the ball at a photogate is its diameter divided by the time it blocks the beam."
    },
    {
     "tu": "mean value",
     "am": "/miːn ˈvæljuː/",
     "nghia": "giá trị trung bình",
     "cau": "We repeat the measurement three times and calculate the mean value of the time."
    },
    {
     "tu": "absolute error",
     "am": "/ˈæbsəluːt ˈerə(r)/",
     "nghia": "sai số tuyệt đối",
     "cau": "The absolute error of the time is the random error plus the instrument error of the timer."
    },
    {
     "tu": "relative error",
     "am": "/ˈrelətɪv ˈerə(r)/",
     "nghia": "sai số tỉ đối",
     "cau": "The relative error of the instantaneous speed is large because the blocking time is very short."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả dụng cụ và cách bố trí",
       "en": "Describing apparatus and the set-up"
      },
      "mau": [
       "The photogate is connected to socket A of the digital timer.",
       "The electromagnet holds the steel ball at the top of the ramp."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu các bước tiến hành (câu mệnh lệnh, từ nối)",
       "en": "Giving the steps of a procedure (instructions and sequencing words)"
      },
      "mau": [
       "First, press RESET. Then turn off the switch to release the ball.",
       "Finally, read the time and record it in the table."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo số liệu và kết quả có sai số",
       "en": "Reporting data and a result with its error"
      },
      "mau": [
       "The mean time is 0.778 seconds.",
       "Our result is v equals 0.643 plus or minus 0.003 metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguyên nhân sai số, đề xuất cải tiến",
       "en": "Explaining errors and suggesting improvements"
      },
      "mau": [
       "The relative error is large because the blocking time is very short.",
       "We could reduce the error by repeating the measurement and keeping the ramp still."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói tiếng Anh khi đánh vần từ trong ô chữ, nghe – làm theo tên chế độ MODE do GV đọc, phân công và trao đổi trong nhóm khi đo (“Press RESET.”, “Release the ball.”), đọc kết quả có sai số và viết nhận xét trong báo cáo thực hành.",
     "en": "Ss use English when they spell the crossword words, follow the MODE names read out by T, give each other instructions while measuring (“Press RESET.”, “Release the ball.”), read out results with errors and write comments in the lab report."
    }
   },
   "c4": {
    "content": {
     "vi": "Đo tốc độ là phép đo gián tiếp; đồng hồ đo thời gian hiện số, cổng quang điện, các MODE; tốc độ trung bình v = s/t (MODE A ↔ B), tốc độ tức thời v = d/t (MODE A hoặc B); giá trị trung bình, sai số tuyệt đối, sai số tỉ đối, kết quả v = v̄ ± Δv.",
     "en": "Measuring speed is an indirect measurement; digital timer, photogates and MODEs; average speed v = s/t (MODE A ↔ B), instantaneous speed v = d/t (MODE A or B); mean value, absolute and relative errors, the result v = v̄ ± Δv."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả dụng cụ, ra lệnh – làm theo trong nhóm, báo cáo số liệu kèm đơn vị và sai số.",
     "en": "Use the key words and the sentence frames in b) to describe apparatus, give and follow instructions in groups, and report data with units and errors."
    },
    "cognition": {
     "vi": "Thiết kế, so sánh phương án đo; xử lí số liệu, tính sai số; phát hiện số đo bất thường, nêu nguyên nhân sai số và cách khắc phục sự cố.",
     "en": "Plan and compare methods; process data and calculate errors; spot an unusual reading, explain causes of error and fix equipment problems."
    },
    "culture": {
     "vi": "Trung thực với số liệu, làm việc nhóm, an toàn và bảo quản thiết bị phòng thí nghiệm; máy đo tự động trong đời sống (bắn tốc độ, cổng tính giờ thể thao).",
     "en": "Honesty with data, teamwork, lab safety and care of equipment; automatic measuring systems in everyday life (speed cameras, sports timing gates)."
    }
   },
   "phieu": {
    "tomTat": [
     "Speed is found by an indirect measurement: we measure a distance and a time, then calculate the speed.",
     "Average speed between two photogates: v = s/t, where s is the distance between the gates and t is the time measured in MODE A ↔ B.",
     "Instantaneous speed at one photogate: v = d/t, where d is the diameter of the ball and t is the time it blocks the beam (MODE A or B).",
     "Repeat each measurement three times. Mean value: t̄ = (t₁ + t₂ + t₃)/3. Absolute error: Δt = Δt̄ + Δt_inst. Relative error of the speed: δv = Δs/s̄ + Δt/t̄. Result: v = v̄ ± Δv, where Δv = δv·v̄."
    ],
    "viDu": {
     "de": "A steel ball rolls down a ramp through two photogates that are s = 0.400 m apart (Δs = 0.0005 m). The digital timer (MODE A ↔ B, instrument error 0.001 s) shows 0.501 s, 0.498 s and 0.502 s. Write the average speed of the ball in the form v = v̄ ± Δv.",
     "buoc": [
      "Step 1 – Identify the known values: s = 0.400 m, Δs = 0.0005 m; t̄ = (0.501 + 0.498 + 0.502)/3 ≈ 0.500 s; Δt̄ = (0.001 + 0.002 + 0.002)/3 ≈ 0.002 s; Δt = 0.002 + 0.001 = 0.003 s.",
      "Step 2 – Write the formulas: v̄ = s/t̄; δv = Δs/s + Δt/t̄; Δv = δv·v̄.",
      "Step 3 – Substitute and conclude: v̄ = 0.400/0.500 = 0.800 m/s; δv = 0.0005/0.400 + 0.003/0.500 = 0.00125 + 0.006 ≈ 0.73%; Δv ≈ 0.800 × 0.0073 ≈ 0.006 m/s. Result: v = 0.800 ± 0.006 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which mode of the digital timer do you use to measure the time a ball takes to travel from photogate A to photogate B?",
      "chon": [
       "MODE A",
       "MODE B",
       "MODE A ↔ B",
       "MODE T"
      ],
      "dung": 2,
      "dap": "C. MODE A ↔ B measures the time between the moment the ball passes gate A and the moment it passes gate B."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "photogate",
        "cổng quang điện"
       ],
       [
        "vernier caliper",
        "thước cặp"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "relative error",
        "sai số tỉ đối"
       ]
      ],
      "dap": "1 – cổng quang điện; 2 – thước cặp; 3 – nam châm điện; 4 – sai số tỉ đối."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Speed is an ______ measurement. Press ______ before each run. A ticker-tape timer makes one dot every ______ s.",
      "dap": "indirect; RESET; 0.02."
     },
     {
      "loai": "dungSai",
      "de": "A group measures the instantaneous speed of a steel ball at one photogate.",
      "y": [
       {
        "en": "They need the diameter of the ball and the time the ball blocks the beam.",
        "dung": true
       },
       {
        "en": "The beam of the photogate should pass through the centre of the ball.",
        "dung": true
       },
       {
        "en": "Repeating the measurement three times removes all errors.",
        "dung": false
       },
       {
        "en": "Because the blocking time is very short, the relative error of the instantaneous speed is usually larger than that of the average speed.",
        "dung": true
       }
      ],
      "dap": "a True: v = d/t. b True: otherwise the ball blocks the beam for a shorter length than its diameter and the speed is wrong. c False: repeating reduces random errors but cannot remove instrument errors. d True: a small t makes Δt/t large (about 6% compared with about 0.5% in the sample data)."
     },
     {
      "loai": "tinh",
      "de": "The diameter of a steel ball is d = 2.00 cm (Δd = 0.002 cm). In MODE A, the ball blocks the beam for t = 0.025 s (Δt = 0.002 s). (a) Calculate the instantaneous speed of the ball in m/s. (b) Calculate the relative error and write the result as v = v̄ ± Δv.",
      "dap": "(a) v = d/t = 0.0200/0.025 = 0.80 m/s. (b) δv = 0.002/2.00 + 0.002/0.025 = 0.001 + 0.08 ≈ 8.1%; Δv ≈ 0.80 × 0.081 ≈ 0.06 m/s, so v = 0.80 ± 0.06 m/s."
     },
     {
      "loai": "tinh",
      "de": "A trolley pulls a paper tape through a ticker-tape timer. The length of 5 spaces between 6 consecutive dots is 6.0 cm. Calculate the average speed of the trolley over this part of the tape.",
      "dap": "Each space takes 0.02 s, so t = 5 × 0.02 = 0.10 s. v = s/t = 0.060/0.10 = 0.60 m/s."
     },
     {
      "loai": "giaiThich",
      "de": "A student suggests measuring the time a ball takes to roll 0.50 m down the ramp (about 0.8 s) with a hand-held stopwatch instead of photogates. Explain why this method gives a much larger error.",
      "dap": "Human reaction time is about 0.1–0.3 s at both start and stop, which is a large part of 0.8 s, so the relative error can be tens of percent. Photogates start and stop the digital timer automatically and read to 0.001 s, so the relative error is less than 1%."
     },
     {
      "loai": "giaiThich",
      "de": "In the sample data, the average speed between gates E and F is 0.643 m/s and the instantaneous speed at gate E is 0.625 m/s. A student concludes: “The ball moves at a constant speed.” Do you agree? Explain and suggest how to check.",
      "dap": "Not really. The two values are close, but the instantaneous speed at E (the start of the section) is smaller than the average speed over EF, which is what we expect for a ball speeding up down the ramp. To check, measure the instantaneous speed again with the gate at F: it should be larger than 0.643 m/s."
     }
    ],
    "nguon": "Phiếu bài tập do tổ biên soạn theo mẫu Worksheet (Summary – Worked example – câu hỏi nhiều dạng) trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng); số liệu ví dụ và câu 5, 6, 7 là số liệu minh hoạ, câu 8 dùng số liệu mẫu Bảng 6.1, 6.2 của bài; đã tính lại mọi đáp số."
   },
   "docCongThuc": [
    [
     "v = s/t",
     "v equals s over t",
     "Average speed equals the distance between the two photogates divided by the time taken."
    ],
    [
     "v = d/t",
     "v equals d over t",
     "Instantaneous speed equals the diameter of the ball divided by the blocking time."
    ],
    [
     "t̄ = (t₁ + t₂ + t₃)/3",
     "t bar equals t one plus t two plus t three, all over three",
     "The mean value of three readings."
    ],
    [
     "Δt = Δt̄ + Δt_inst",
     "delta t equals delta t bar plus delta t instrument",
     "The absolute error is the random error plus the instrument error."
    ],
    [
     "δv = Δs/s̄ + Δt/t̄",
     "lower-case delta v equals delta s over s bar plus delta t over t bar",
     "The relative error of a quotient is the sum of the relative errors."
    ],
    [
     "v = v̄ ± Δv",
     "v equals v bar plus or minus delta v",
     "How to write the result of a measurement."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lắp đúng dụng cụ, chọn đúng MODE, bấm RESET, đo và ghi số liệu trung thực.",
      "en": "Sets up the apparatus correctly, chooses the right MODE, presses RESET, and measures and records data honestly."
     },
     {
      "vi": "Tính đúng giá trị trung bình, sai số tuyệt đối, sai số tỉ đối và viết kết quả v = v̄ ± Δv.",
      "en": "Calculates the mean value, the absolute and relative errors correctly and writes the result as v = v̄ ± Δv."
     },
     {
      "vi": "Nêu được nguyên nhân sai số, cách khắc phục sự cố và so sánh hai phương án đo.",
      "en": "Explains the causes of error, fixes equipment problems and compares two methods."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: photogate, digital timer, vernier caliper, mean value, absolute error, relative error.",
      "en": "Uses the key words correctly: photogate, digital timer, vernier caliper, mean value, absolute error, relative error."
     },
     {
      "vi": "Hiểu và làm theo câu lệnh thực hành tiếng Anh; đọc đúng kết quả có sai số (“plus or minus”).",
      "en": "Understands and follows English lab instructions; reads a result with its error correctly (“plus or minus”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu chế độ MODE dùng để đo tốc độ trung bình và tốc độ tức thời (nói bằng tiếng Anh).",
      "en": "Say which MODE you use to measure the average speed and the instantaneous speed, in English."
     },
     {
      "vi": "Viết kết quả đo tốc độ của nhóm em dạng v = v̄ ± Δv và đọc to bằng tiếng Anh.",
      "en": "Write your group's speed in the form v = v̄ ± Δv and read it aloud in English."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: photogate, vernier caliper, relative error.",
      "en": "Write the Vietnamese meaning of 3 words: photogate, vernier caliper, relative error."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Đo tốc độ của viên bi thế nào? (6 phút)",
     "en": "Activity 1. Warm-up: how can we measure the speed of a ball? (6 min)"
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
     "vi": "Ôn khái niệm tốc độ, vận tốc; thấy được tốc độ là phép đo gián tiếp (đo s và t).",
     "en": "Review speed and velocity; see that speed is an indirect measurement (measure s and t)."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số, AI (slide 2–3); bảng từ vựng (slide 4); ô chữ 5 hàng, từ khoá SPEED (slide 5); câu hỏi “không có tốc kế thì đo tốc độ thế nào?” (slide 6).",
     "en": "Objectives, digital skills and AI; the vocabulary list; a 5-row crossword with the keyword SPEED; how to measure speed without a speedometer."
    },
    "sanPham": {
     "vi": "Các từ ô chữ và từ khoá SPEED; câu trả lời: đo quãng đường và thời gian rồi tính v = s/t.",
     "en": "The crossword answers and SPEED; the answer: measure distance and time, then v = s/t."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, ổn định theo nhóm thực hành (“Sit with your lab group, please.”), nhắc chưa chạm dụng cụ; giới thiệu mục tiêu (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); tổ chức ô chữ (slide 5): mỗi nhóm chọn một hàng, trả lời tiếng Anh 2 điểm.",
      "en": "T greets the class, asks Ss to sit in their lab groups (“Sit with your lab group, please.”) and not to touch the apparatus yet; T introduces the objectives (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T runs the crossword (slide 5): each group chooses a row, and an answer in English scores 2 points.",
      "noi": [
       [
        "Good morning, class. Sit with your lab group, please. Don't touch the apparatus yet.",
        "Chào cả lớp. Các em ngồi theo nhóm thực hành. Chưa chạm vào dụng cụ nhé."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Each group chooses a row of the crossword.",
        "Mỗi nhóm chọn một hàng của ô chữ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm nghe gợi ý, đánh vần từ bằng tiếng Anh; cá nhân suy nghĩ 30 giây câu hỏi slide 6 rồi nói với bạn.",
      "en": "Ss read the vocabulary list and repeat the words after T; the groups listen to the clues and spell the words in English; each student thinks about the question on slide 6 for 30 seconds, then tells a partner.",
      "noi": [
       [
        "Listen and repeat: photogate, vernier caliper, electromagnet.",
        "Nghe và nhắc lại: photogate, vernier caliper, electromagnet."
       ],
       [
        "Think for thirty seconds, then tell your partner.",
        "Suy nghĩ ba mươi giây rồi nói với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trả lời từng hàng; một học sinh nêu cách đo tốc độ của viên bi; lớp chọn đáp án câu hỏi nhanh.",
      "en": "The groups answer row by row; one student explains how to measure the speed of the ball; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Without a speedometer, how can we measure the speed of the ball?",
        "Không có tốc kế, ta đo tốc độ viên bi thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: muốn biết tốc độ phải đo quãng đường và thời gian (phép đo gián tiếp); hôm nay đo tốc độ trung bình và tốc độ tức thời của viên bi thép.",
      "en": "T concludes: to find a speed we must measure a distance and a time (an indirect measurement); today we measure the average speed and the instantaneous speed of a steel ball.",
      "noi": [
       [
        "Speed is an indirect measurement: we measure distance and time, then calculate.",
        "Tốc độ là phép đo gián tiếp: ta đo quãng đường và thời gian rồi tính."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Các phương pháp đo tốc độ (14 phút)",
     "en": "Activity 2.1. Ways to measure speed (14 min)"
    },
    "slide": [
     7,
     13
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan (dụng cụ đo thật), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual (real measuring instruments), cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu mục đích, đại lượng cần đo; nắm nguyên lí, các chế độ MODE của đồng hồ hiện số với cổng quang điện; hiểu đồng hồ cần rung (0,02 s giữa hai chấm). Nhận biết và lắp được bộ dụng cụ; đề xuất, so sánh phương án (bấm giây – cổng quang điện); nêu cách đo tốc độ trung bình (v = s/t, MODE A ↔ B) và tốc độ tức thời (v = d/t, MODE A hoặc B).",
     "en": "State the aim and what to measure; know how a digital timer with photogates works and its MODEs; understand the ticker-tape timer (0.02 s between dots). Know and set up the apparatus; suggest and compare methods; explain how to find average speed (v = s/t) and instantaneous speed (v = d/t)."
    },
    "noiDung": {
     "vi": "Câu 1, 2 (slide 7); bảng MODE A, B, A + B, A ↔ B, T và nút RESET (slide 8); băng giấy đồng hồ cần rung, ví dụ 1,2 cm → 0,6 m/s (slide 9). Danh mục dụng cụ, an toàn, sơ đồ bố trí (slide 10); bảng ưu – nhược điểm hai phương án (slide 11); phiếu học tập câu 1 – 4 (slide 12); hai video thí nghiệm thật (slide 13, phần thêm).",
     "en": "Questions 1 and 2; the MODE table and RESET; the ticker tape, 1.2 cm → 0.6 m/s. Apparatus list, safety, set-up diagram; advantages and disadvantages of two methods; worksheet questions 1–4; two real experiment videos (extra)."
    },
    "sanPham": {
     "vi": "Câu trả lời câu 1, 2; học sinh chọn đúng MODE A ↔ B; lời giải 0,6 m/s. Phiếu kiểm tra dụng cụ của nhóm; bảng so sánh phương án; câu trả lời câu 1 – 4; bộ thí nghiệm lắp sẵn cuối Tiết 1.",
     "en": "Answers to questions 1 and 2; the right MODE (A ↔ B); the answer 0.6 m/s. Each group's apparatus checklist; the comparison table; answers 1–4; the apparatus set up at the end of Period 1."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm thảo luận câu 1, 2 (slide 7, 3 phút); phát đồng hồ hiện số thật, yêu cầu tìm nút MODE, RESET và xoay núm khi GV đọc tên chế độ bằng tiếng Anh (slide 8); giới thiệu đồng hồ cần rung (slide 9). GV yêu cầu nhóm trưởng kiểm tra dụng cụ theo danh mục (slide 10, “Group leaders, check your equipment.”), nhắc an toàn; giao điền bảng ưu – nhược điểm (slide 11, 3 phút) và mỗi nhóm trả lời một câu trong phiếu (slide 12); nếu còn giờ chiếu video slide 13 (phần thêm).",
      "en": "T asks the groups to discuss questions 1 and 2 (slide 7, 3 minutes); T gives out real digital timers and asks Ss to find the MODE and RESET buttons and turn the knob when T says the name of a mode in English (slide 8); T introduces the ticker-tape timer (slide 9). T asks the group leaders to check the apparatus against the list (slide 10) and reminds Ss about safety; T asks Ss to complete the table of advantages and disadvantages (slide 11, 3 minutes), and each group answers one worksheet question (slide 12); if there is time, T shows the videos on slide 13 (extra).",
      "noi": [
       [
        "Discuss questions one and two in your group. You have three minutes.",
        "Thảo luận câu 1 và 2 trong nhóm. Các em có ba phút."
       ],
       [
        "Find the MODE button. Now turn the knob to MODE A.",
        "Tìm nút MODE. Bây giờ xoay núm sang MODE A."
       ],
       [
        "Group leaders, check your equipment.",
        "Nhóm trưởng kiểm tra dụng cụ của nhóm."
       ],
       [
        "What are the advantages and disadvantages of each method?",
        "Mỗi phương án có ưu điểm và nhược điểm gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thao tác trên đồng hồ thật, trả lời câu hỏi chọn MODE; tính tốc độ từ băng giấy vào vở. Nhóm kiểm tra, lắp máng, nam châm điện, cổng quang điện theo sơ đồ; thảo luận phương án; ghi câu trả lời phiếu; (phần thêm) quan sát video, ghi thứ tự các bước.",
      "en": "Ss work with the real timers and answer the question on choosing a MODE; they calculate a speed from the paper tape in their notebooks. The groups check the apparatus and set up the ramp, the electromagnet and the photogates following the diagram; they discuss the methods and write the worksheet answers; (extra) they watch the videos and note the order of the steps.",
      "noi": [
       [
        "Which mode do we use to measure the time from gate A to gate B?",
        "Ta dùng chế độ nào để đo thời gian từ cổng A tới cổng B?"
       ],
       [
        "Set up the ramp and the photogates as in the diagram.",
        "Lắp máng và cổng quang điện như trong sơ đồ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời; lớp bấm chọn đáp án câu hỏi nhanh slide 8, 9. Nhóm báo cáo bảng so sánh và câu trả lời; nhóm khác bổ sung.",
      "en": "Group representatives answer; the class chooses the answers to the quick questions on slides 8 and 9. The groups report their comparison tables and answers; other groups add to them.",
      "noi": [
       [
        "Group three, what is your answer?",
        "Nhóm ba, đáp án của nhóm em là gì?"
       ],
       [
        "Which method is more accurate? Why?",
        "Phương án nào chính xác hơn? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: đồng hồ hiện số đo đến 0,001 s, đo tự động nhờ cổng quang điện; luôn bấm RESET trước mỗi lần đo; đồng hồ cần rung: hai chấm liên tiếp cách nhau 0,02 s. GV chốt phương án 2 (đồng hồ hiện số + cổng quang điện), công thức v = s/t và v = d/t; giao các nhóm lắp sẵn bộ thí nghiệm, xem video slide 13 ở nhà nếu chưa xem.",
      "en": "T concludes: the digital timer reads to 0.001 s and is started and stopped automatically by the photogates; always press RESET before each run; on a ticker tape, two consecutive dots are 0.02 s apart. T concludes with method 2 (digital timer + photogates) and the formulas v = s/t and v = d/t; the groups leave the apparatus set up and watch the videos on slide 13 at home if they have not seen them.",
      "noi": [
       [
        "Always press RESET before each run.",
        "Luôn bấm RESET trước mỗi lần đo."
       ],
       [
        "We use a digital timer and two photogates. Average speed: v equals s over t. Instantaneous speed: v equals d over t.",
        "Ta dùng đồng hồ hiện số và hai cổng quang điện. Tốc độ trung bình: v = s/t. Tốc độ tức thời: v = d/t."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thí nghiệm 1: đo tốc độ trung bình (25 phút)",
     "en": "Activity 2.2. Experiment 1: measuring average speed (25 min)"
    },
    "slide": [
     14,
     14
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Thực hiện đúng các bước đo; thu thập số liệu trung thực vào Bảng 6.1, 6.2; xử lí sự cố khi vận hành thiết bị.",
     "en": "Follow the steps; record honest data in Tables 6.1 and 6.2; fix equipment problems."
    },
    "noiDung": {
     "vi": "Đo tốc độ trung bình: MODE A ↔ B, đo s = EF, 3 lần (slide 14); đo tốc độ tức thời: thước cặp đo d, MODE A hoặc B, tia qua tâm bi, 3 lần (slide 15).",
     "en": "Average speed: MODE A ↔ B, measure s = EF, three runs; instantaneous speed: caliper for d, MODE A or B, beam through the centre, three runs."
    },
    "sanPham": {
     "vi": "Bảng 6.1, 6.2 với số liệu thật của nhóm.",
     "en": "Tables 6.1 and 6.2 with each group's real data."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu nhiệm vụ và thời gian (slide 14–15): “Start the experiment now. You have fifteen minutes for both parts.”; nhắc bấm RESET mỗi lần, đo khoảng cách giữa hai tia, chỉnh tia qua tâm bi.",
      "en": "T gives the task and the time (slides 14–15): “Start the experiment now. You have fifteen minutes for both parts.”; T reminds Ss to press RESET each time, measure the distance between the two beams and adjust the beam to pass through the centre of the ball.",
      "noi": [
       [
        "Start the experiment now. You have fifteen minutes for both parts.",
        "Bắt đầu thí nghiệm. Các em có mười lăm phút cho cả hai phần."
       ],
       [
        "Make sure the beam passes through the centre of the ball.",
        "Bảo đảm tia sáng đi qua tâm viên bi."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công: 1 bạn thả bi, 1 bạn đọc đồng hồ, 1 bạn ghi bảng, 1 bạn đo s, d; GV đi quanh lớp kiểm tra thao tác, hỗ trợ sự cố.",
      "en": "Each group shares the jobs: one student releases the ball, one reads the timer, one records the data and one measures s and d; T walks around, checks the procedure and helps with problems.",
      "noi": [
       [
        "Who releases the ball? Who records the data?",
        "Ai thả bi? Ai ghi số liệu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm đọc nhanh một kết quả t để GV ghi lên bảng chung.",
      "en": "Each group quickly reads out one value of t for T to write on the class table.",
      "noi": [
       [
        "Read one of your times, please.",
        "Đọc một giá trị thời gian của nhóm em."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét thao tác, nhắc trung thực với số liệu (không sửa số đo); số đo bất thường phải đo lại.",
      "en": "T comments on the procedure and reminds Ss to be honest with the data (never change a reading); an unusual reading must be measured again.",
      "noi": [
       [
        "Never change your data. If a reading looks strange, measure it again.",
        "Không bao giờ sửa số liệu. Nếu số đo bất thường thì đo lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Thí nghiệm 2: đo tốc độ tức thời (21 phút)",
     "en": "Activity 2.3. Experiment 2: measuring instantaneous speed (21 min)"
    },
    "slide": [
     15,
     15
    ],
    "tiet": 2,
    "phut": 21,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Thực hiện đúng các bước đo; thu thập số liệu trung thực vào Bảng 6.1, 6.2; xử lí sự cố khi vận hành thiết bị.",
     "en": "Follow the steps; record honest data in Tables 6.1 and 6.2; fix equipment problems."
    },
    "noiDung": {
     "vi": "Đo tốc độ trung bình: MODE A ↔ B, đo s = EF, 3 lần (slide 14); đo tốc độ tức thời: thước cặp đo d, MODE A hoặc B, tia qua tâm bi, 3 lần (slide 15).",
     "en": "Average speed: MODE A ↔ B, measure s = EF, three runs; instantaneous speed: caliper for d, MODE A or B, beam through the centre, three runs."
    },
    "sanPham": {
     "vi": "Bảng 6.1, 6.2 với số liệu thật của nhóm.",
     "en": "Tables 6.1 and 6.2 with each group's real data."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu nhiệm vụ và thời gian (slide 14–15): “Start the experiment now. You have fifteen minutes for both parts.”; nhắc bấm RESET mỗi lần, đo khoảng cách giữa hai tia, chỉnh tia qua tâm bi.",
      "en": "T gives the task and the time (slides 14–15): “Start the experiment now. You have fifteen minutes for both parts.”; T reminds Ss to press RESET each time, measure the distance between the two beams and adjust the beam to pass through the centre of the ball.",
      "noi": [
       [
        "Start the experiment now. You have fifteen minutes for both parts.",
        "Bắt đầu thí nghiệm. Các em có mười lăm phút cho cả hai phần."
       ],
       [
        "Make sure the beam passes through the centre of the ball.",
        "Bảo đảm tia sáng đi qua tâm viên bi."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công: 1 bạn thả bi, 1 bạn đọc đồng hồ, 1 bạn ghi bảng, 1 bạn đo s, d; GV đi quanh lớp kiểm tra thao tác, hỗ trợ sự cố.",
      "en": "Each group shares the jobs: one student releases the ball, one reads the timer, one records the data and one measures s and d; T walks around, checks the procedure and helps with problems.",
      "noi": [
       [
        "Who releases the ball? Who records the data?",
        "Ai thả bi? Ai ghi số liệu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm đọc nhanh một kết quả t để GV ghi lên bảng chung.",
      "en": "Each group quickly reads out one value of t for T to write on the class table.",
      "noi": [
       [
        "Read one of your times, please.",
        "Đọc một giá trị thời gian của nhóm em."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét thao tác, nhắc trung thực với số liệu (không sửa số đo); số đo bất thường phải đo lại.",
      "en": "T comments on the procedure and reminds Ss to be honest with the data (never change a reading); an unusual reading must be measured again.",
      "noi": [
       [
        "Never change your data. If a reading looks strange, measure it again.",
        "Không bao giờ sửa số liệu. Nếu số đo bất thường thì đo lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Xử lí số liệu, luyện tập (14 phút)",
     "en": "Activity 3. Data processing and practice (14 min)"
    },
    "slide": [
     16,
     22
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tính giá trị trung bình, sai số tuyệt đối, sai số tỉ đối, viết kết quả v = v̄ ± Δv; nêu nguyên nhân sai số và cách khắc phục sự cố. Tổ chức, lưu trữ, truy xuất số liệu bằng bảng tính (1.3.NC1a, 5.2.NC1b); mô tả hệ thống đo tự động đầu vào – xử lí – đầu ra và quy trình thu thập – xử lí – đánh giá như phát triển công cụ AI (NLc, NLd). Củng cố cách chọn MODE, công thức v = s/t, v = d/t, cách tính sai số; luyện nói tiếng Anh.",
     "en": "Find the mean, absolute and relative errors; write v = v̄ ± Δv; give causes of error and fixes. Organise and store data in a spreadsheet; describe an automatic measuring system and the collect–process–evaluate steps of AI. Practise choosing the MODE, v = s/t, v = d/t and errors; practise English."
    },
    "noiDung": {
     "vi": "Công thức sai số (slide 16); Bảng 6.1 mẫu: v = 0,643 ± 0,003 m/s (slide 17); Bảng 6.2 mẫu: v = 0,63 ± 0,04 m/s (slide 18); câu 5 – 6 và bảng xử lí sự cố (slide 19). Đặt tên tệp, hàm AVERAGE, ABS, công thức tính v, quản lí phiên bản (slide 20); sơ đồ khối hệ thống đo tự động, câu hỏi dữ liệu đầu vào (slide 21). 8 hộp: MODE A; 0,80 m/s; 0,8 m/s; hộp may mắn; t̄ = 0,252 s, Δt̄ ≈ 0,001 s; đồng hồ cần rung; ưu điểm đồng hồ hiện số; vì sao bấm RESET.",
     "en": "Error formulas; Table 6.1 sample: 0.643 ± 0.003 m/s; Table 6.2 sample: 0.63 ± 0.04 m/s; questions 5–6 and troubleshooting. File names, AVERAGE and ABS, the speed formula, versions; the block diagram and the input question. Eight boxes: MODE A; 0.80 m/s; 0.8 m/s; lucky box; 0.252 s and 0.001 s; ticker tape; digital timer; RESET."
    },
    "sanPham": {
     "vi": "Kết quả đo của nhóm dạng v = v̄ ± Δv; nhận xét so sánh hai tốc độ; câu trả lời câu 5, 6. Tệp bảng tính của nhóm (đặt tên đúng quy ước); sơ đồ đầu vào – xử lí – đầu ra trong báo cáo. Câu trả lời các hộp; điểm của các nhóm.",
     "en": "Each group's result as v = v̄ ± Δv; a comment comparing the two speeds; answers 5 and 6. Each group's spreadsheet file; the input–processing–output diagram in the report. Answers; group scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu công thức (slide 16), giải mẫu Bảng 6.1 (slide 17); giao nhóm tự tính với số liệu của nhóm (“Now use your own data and calculate in the same way.”) và so sánh với Bảng 6.2 (slide 18); câu 5 – 6 và bảng xử lí sự cố (slide 19). GV làm mẫu nhập số liệu và hàm trên máy chiếu (slide 20); nêu câu hỏi “In a photogate system, what is the input data?” (slide 21). GV phổ biến luật (tiếng Anh 2 điểm, tiếng Việt 1 điểm, 20 giây thảo luận) cho trò chơi hộp quà (slide 22).",
      "en": "T introduces the formulas (slide 16) and works through Table 6.1 (slide 17); T asks the groups to use their own data and calculate in the same way, and to compare with Table 6.2 (slide 18); questions 5–6 and the troubleshooting table (slide 19). T demonstrates entering the data and the functions on the projector (slide 20) and asks “In a photogate system, what is the input data?” (slide 21). T explains the rules of the mystery-box game (slide 22): an answer in English scores 2 points, in Vietnamese 1 point; 20 seconds to discuss.",
      "noi": [
       [
        "Now use your own data and calculate in the same way.",
        "Bây giờ dùng số liệu của nhóm và tính tương tự."
       ],
       [
        "Type your raw data first. Then use the AVERAGE function.",
        "Nhập số liệu gốc trước. Sau đó dùng hàm AVERAGE."
       ],
       [
        "In a photogate system, what is the input data?",
        "Trong hệ thống cổng quang điện, dữ liệu đầu vào là gì?"
       ],
       [
        "You have twenty seconds to discuss with your group.",
        "Các em có hai mươi giây thảo luận với nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính bằng máy tính cầm tay; trả lời câu 5 – 6; đối chiếu bảng xử lí sự cố nếu số liệu lệch nhiều. Nhóm nhập số liệu của mình vào bảng tính (không có máy: kẻ bảng giấy, nhập ở nhà); ghi chú đầu vào, xử lí, đầu ra. Các nhóm lần lượt chọn hộp và trả lời.",
      "en": "The groups calculate with their calculators, answer questions 5–6 and use the troubleshooting table if their readings differ a lot. The groups enter their own data in a spreadsheet (without a device: draw a paper table and enter it at home); they note the input, the processing and the output. The groups take turns to choose a box and answer.",
      "noi": [
       [
        "First find the mean time, then the absolute error.",
        "Trước hết tính thời gian trung bình, rồi sai số tuyệt đối."
       ],
       [
        "Name your file with your class, your group, the lesson and the version, for example Class10A1_Group2_L6_v1.",
        "Đặt tên tệp gồm lớp, nhóm, bài và phiên bản, ví dụ Lop10A1_Nhom2_Bai6_v1."
       ],
       [
        "Which box do you choose?",
        "Nhóm em chọn hộp nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm trình bày kết quả và nhận xét; lớp so sánh sai số tỉ đối của hai phép đo (≈ 0,5% và ≈ 6%). Một nhóm chiếu tệp bảng tính; lớp chọn đáp án câu hỏi slide 21. Đại diện nhóm trả lời; GV bấm xem đáp án.",
      "en": "Two groups present their results and comments; the class compares the relative errors of the two measurements (about 0.5% and about 6%). One group shows its spreadsheet; the class chooses the answer to the question on slide 21. A group representative answers; T clicks to show the answer.",
      "noi": [
       [
        "Read your result: v equals … plus or minus … metres per second.",
        "Đọc kết quả: v bằng … cộng trừ … mét trên giây."
       ],
       [
        "Show us your spreadsheet, please.",
        "Nhóm em chiếu bảng tính cho cả lớp xem nhé."
       ],
       [
        "Let's check the answer.",
        "Cùng kiểm tra đáp án."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách viết kết quả, giải thích vì sao sai số tỉ đối của tốc độ tức thời lớn (t rất nhỏ); lưu ý bi lăn xuống máng thực ra nhanh dần. GV chốt: dữ liệu số phải được tổ chức rõ ràng, giữ số liệu gốc; máy đo nhanh và chính xác nhưng con người vẫn phải đánh giá kết quả. GV sửa lỗi đổi đơn vị (cm → m) và cách làm tròn sai số.",
      "en": "T finalises how to write a result and explains why the relative error of the instantaneous speed is large (t is very small); T notes that a ball rolling down a ramp actually speeds up. T concludes: digital data must be organised clearly and the raw data kept; machines measure quickly and accurately, but people still have to evaluate the results. T corrects mistakes in converting units (cm to m) and in rounding errors.",
      "noi": [
       [
        "The blocking time is very short, so the relative error is large.",
        "Thời gian chắn cổng rất ngắn nên sai số tỉ đối lớn."
       ],
       [
        "Keep your raw data. People must still check the results.",
        "Giữ số liệu gốc. Con người vẫn phải kiểm tra kết quả."
       ],
       [
        "Remember to change centimetres to metres.",
        "Nhớ đổi xăng-ti-mét ra mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng và báo cáo thực hành (10 phút)",
     "en": "Activity 4. Application and practical report (10 min)"
    },
    "slide": [
     23,
     26
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Hệ thống thuật ngữ và kiến thức; giao báo cáo thực hành; rèn trách nhiệm bảo quản thiết bị.",
     "en": "Sum up words and knowledge; give the lab report task; take care of the equipment."
    },
    "noiDung": {
     "vi": "Ghép thẻ Anh – Việt (slide 23); đúng/sai (slide 24, phần thêm); Ghi nhớ và mẫu báo cáo 5 mục (slide 25); chào lớp (slide 26).",
     "en": "Match the cards; true or false (extra); Remember box and the 5-part report; goodbye."
    },
    "sanPham": {
     "vi": "Kết quả trò chơi; báo cáo thực hành nộp theo nhóm buổi sau; dụng cụ được tắt, cất đủ.",
     "en": "Game results; a group lab report next lesson; equipment switched off and put away."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV mời mỗi nhóm cử 1 bạn ghép thẻ (slide 23) – kiểm tra nhanh các từ khoá của bảng từ vựng; nếu còn giờ chơi đúng/sai (slide 24, phần thêm); chiếu mẫu báo cáo (slide 25); yêu cầu “Switch off the timer and the electromagnet.”",
      "en": "T invites one student from each group to match the cards (slide 23) – a quick check of the key words in the vocabulary list; if there is time, the class plays true or false (slide 24, extra); T shows the lab report form (slide 25) and says “Switch off the timer and the electromagnet.”",
      "noi": [
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép thẻ."
       ],
       [
        "Switch off the timer and the electromagnet.",
        "Tắt đồng hồ và nam châm điện."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc to thuật ngữ khi ghép; nhóm tắt thiết bị, kiểm tra và trả dụng cụ.",
      "en": "Ss read the terms aloud as they match them; the groups switch off the equipment, check it and return it.",
      "noi": [
       [
        "Read the word aloud before you match it.",
        "Đọc to từ trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trưởng báo cáo dụng cụ đủ, nguyên vẹn.",
      "en": "Group leaders report that the apparatus is complete and undamaged.",
      "noi": [
       [
        "Group leaders, is all your equipment here?",
        "Nhóm trưởng, dụng cụ của nhóm đã đủ chưa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét tiết thực hành, giao nộp báo cáo và tệp bảng tính, đọc trước Bài 7; chào lớp (slide 26).",
      "en": "T comments on the practical, asks Ss to hand in the lab report and the spreadsheet file, and to read Lesson 7 before the next lesson; T says goodbye (slide 26).",
      "noi": [
       [
        "Please hand in your lab report next lesson. Thank you, class.",
        "Buổi sau các em nộp báo cáo thực hành. Cảm ơn cả lớp."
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
    "vi": "Chương II. Động học",
    "en": "Chapter 2. Kinematics"
   },
   "tieu": {
    "vi": "Bài 6. Thực hành: Đo tốc độ của vật chuyển động",
    "en": "Lesson 6. Practical: Measuring the speed of a moving object"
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
      "vi": "Thời lượng: 2 tiết · Tuần 5 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 5 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a practical lesson.",
     "Chào cả lớp. Hôm nay là tiết thực hành."
    ],
    [
     "We will measure the speed of a steel ball with a digital timer and photogates.",
     "Chúng ta sẽ đo tốc độ của một viên bi thép bằng đồng hồ đo thời gian hiện số và cổng quang điện."
    ],
    [
     "Please work carefully and keep the equipment safe.",
     "Các em làm việc cẩn thận và giữ gìn thiết bị."
    ]
   ],
   "lenh": [
    [
     "Sit with your lab group, please.",
     "Các em ngồi theo nhóm thực hành."
    ],
    [
     "Do not touch the equipment until I say so.",
     "Chưa chạm vào dụng cụ khi thầy/cô chưa cho phép."
    ]
   ],
   "tu": [
    [
     "practical",
     "/ˈpræktɪkl/",
     "thực hành"
    ],
    [
     "digital timer",
     "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "đồng hồ đo thời gian hiện số"
    ],
    [
     "photogate",
     "/ˈfəʊtəʊɡeɪt/",
     "cổng quang điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài thực hành 2 tiết (Phụ lục III: tuần 5). Tiết 1: từ vựng (slide 4), khởi động ôn Bài 4–5, I. Cách đo tốc độ trong phòng thí nghiệm, II. Dụng cụ đo thời gian (đồng hồ hiện số, đồng hồ cần rung), III. Dụng cụ, thiết kế phương án, phiếu học tập câu 1–4 (slide 1–13; slide 13 xem video thí nghiệm là phần thêm). Tiết 2: tiến hành đo tốc độ trung bình và tốc độ tức thời, xử lí số liệu (Bảng 6.1, 6.2), sai số, năng lực số/AI, luyện tập, báo cáo (slide 14–25). Chuẩn bị trước: mỗi nhóm 1 bộ thí nghiệm, phiếu báo cáo in sẵn. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nắm vững nguyên lí hoạt động của các dụng cụ đo tốc độ thông dụng.",
       "en": "Understand how common speed-measuring instruments work."
      },
      {
       "vi": "Biết dùng thiết bị đo hiện đại: thước cặp đo đường kính vật; đồng hồ đo thời gian hiện số với cổng quang điện để đo thời gian.",
       "en": "Use modern instruments: a vernier caliper to measure a diameter; a digital timer with photogates to measure time."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: đề xuất, chọn phương án tối ưu đo tốc độ trung bình và tốc độ tức thời của viên bi thép; lắp ráp nhanh, chính xác bộ thí nghiệm (máng nghiêng, viên bi, cổng quang điện); thu thập dữ liệu, tính sai số; so sánh ưu, nhược điểm của các phương pháp đo (bấm giây thủ công – cổng quang điện).",
      "en": "**Skills**: suggest and choose the best way to measure the average and instantaneous speed of a steel ball; set up the apparatus (ramp, ball, photogates) quickly and correctly; collect data and calculate errors; compare methods (hand stopwatch vs photogates)."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: khách quan, trung thực khi ghi chép, báo cáo số liệu; trách nhiệm, nghiêm túc khi làm việc nhóm và bảo quản thiết bị.",
      "en": "**Attitudes**: be objective and honest when you record and report data; be responsible in group work and take care of the equipment."
     }
    }
   ],
   "giang": [
    [
     "Today you will be scientists. You will measure, record and check your data.",
     "Hôm nay các em là nhà khoa học. Các em sẽ đo, ghi chép và kiểm tra số liệu."
    ],
    [
     "Write down the real numbers you measure. Never change them.",
     "Ghi đúng số liệu em đo được. Không bao giờ sửa số liệu."
    ]
   ],
   "hoiGV": [
    [
     "Which is more accurate: a hand stopwatch or a digital timer? Make a guess.",
     "Cách nào chính xác hơn: bấm giây bằng tay hay đồng hồ hiện số? Em thử đoán.",
     "The digital timer with photogates (đồng hồ hiện số với cổng quang điện)."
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
     "vernier caliper",
     "/ˈvɜːniə ˈkælɪpə(r)/",
     "thước cặp"
    ],
    [
     "steel ball",
     "/stiːl bɔːl/",
     "viên bi thép"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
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
         "vi": "Quản lí dữ liệu: tổ chức, lưu trữ, truy xuất có hệ thống số liệu đọc từ đồng hồ hiện số.",
         "en": "Manage data: organise, store and find again the readings from the digital timer."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Giải quyết vấn đề kĩ thuật: phát hiện, xử lí sự cố khi vận hành cổng quang điện, thước cặp để đo chính xác.",
         "en": "Solve technical problems: find and fix problems with photogates and calipers to measure accurately."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng đồng hồ hiện số thay cho bấm giây thủ công để giảm sai số.",
         "en": "Use a digital timer instead of a hand stopwatch to reduce errors."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Trình bày quy trình: thu thập dữ liệu từ cảm biến/cổng quang → xử lí số liệu → đánh giá kết quả; biết dùng ứng dụng đo tốc độ có thuật toán thông minh.",
         "en": "Describe the process: collect data from sensors/photogates → process data → evaluate results; use speed apps with smart algorithms."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả hệ thống đo tự động: đầu vào (ngắt tia cổng quang) → đầu ra (tốc độ hiển thị).",
         "en": "Describe an automatic system: input (the photogate beam is blocked) → output (the speed on the display)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A photogate is a sensor. It sends data to the timer very quickly and accurately.",
     "Cổng quang điện là một cảm biến. Nó gửi dữ liệu đến đồng hồ rất nhanh và chính xác."
    ],
    [
     "AI tools also collect data, process it and check the results.",
     "Các công cụ AI cũng thu thập dữ liệu, xử lí và kiểm tra kết quả."
    ]
   ],
   "hoiGV": [
    [
     "Where do you keep your lab data so you can find it again?",
     "Em lưu số liệu thí nghiệm ở đâu để tìm lại được?",
     "In a notebook and a spreadsheet file with a clear name (vở và tệp bảng tính đặt tên rõ ràng)."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 11 (so sánh phương án), slide 13 (video thí nghiệm thật), slide 19 (sự cố kĩ thuật), slide 20 (lưu dữ liệu bảng tính) và slide 21 (hệ thống đo tự động, quy trình AI)."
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
        "indirect measurement",
        "phép đo gián tiếp",
        "Speed is an indirect measurement because we calculate it from a measured distance and a measured time."
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số",
        "A digital timer can measure a time interval to 0.001 s."
       ],
       [
        "photogate",
        "cổng quang điện",
        "A photogate sends a signal to the timer when the steel ball blocks its infrared beam."
       ],
       [
        "mode",
        "chế độ (đo)",
        "Set the digital timer to MODE A ↔ B to measure the time between two photogates."
       ],
       [
        "reset",
        "đặt lại (nút RESET)",
        "Press RESET before each run so that the timer starts from zero."
       ],
       [
        "electromagnet",
        "nam châm điện",
        "The electromagnet holds the steel ball at the top of the ramp until the switch is turned off."
       ],
       [
        "vernier caliper",
        "thước cặp",
        "We use a vernier caliper to measure the diameter of the steel ball."
       ],
       [
        "ticker-tape timer",
        "đồng hồ cần rung",
        "A ticker-tape timer makes a dot on the paper tape every 0.02 s."
       ],
       [
        "average speed",
        "tốc độ trung bình",
        "The average speed of the ball between the two photogates is the distance between them divided by the time taken."
       ],
       [
        "instantaneous speed",
        "tốc độ tức thời",
        "The instantaneous speed of the ball at a photogate is its diameter divided by the time it blocks the beam."
       ],
       [
        "mean value",
        "giá trị trung bình",
        "We repeat the measurement three times and calculate the mean value of the time."
       ],
       [
        "absolute error",
        "sai số tuyệt đối",
        "The absolute error of the time is the random error plus the instrument error of the timer."
       ],
       [
        "relative error",
        "sai số tỉ đối",
        "The relative error of the instantaneous speed is large because the blocking time is very short."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Để đo tốc độ trung bình, chúng em đặt đồng hồ ở chế độ A ↔ B.”",
       "en": "Useful language: “To measure the average speed, we set the timer to MODE A ↔ B.”"
      },
      {
       "vi": "Mẫu câu: “Thời gian trung bình là … giây; sai số tuyệt đối là … giây.”",
       "en": "Useful language: “The mean time is … seconds, and the absolute error is … seconds.”"
      },
      {
       "vi": "Mẫu câu: “Kết quả của chúng em là v bằng … cộng trừ … mét trên giây.”",
       "en": "Useful language: “Our result is v equals … plus or minus … metres per second.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today's practical. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của tiết thực hành hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: photogate, vernier caliper, electromagnet.",
     "Nghe và nhắc lại: photogate, vernier caliper, electromagnet."
    ],
    [
     "You don't have to learn them by heart now. Keep the list next to your apparatus for the whole practical.",
     "Các em chưa cần học thuộc. Để bảng từ cạnh bộ dụng cụ suốt buổi thực hành."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “cổng quang điện”?",
     "Từ nào có nghĩa là “cổng quang điện”?",
     "Photogate."
    ],
    [
     "Which instrument do we use to measure the diameter of the ball?",
     "Ta dùng dụng cụ nào để đo đường kính viên bi?",
     "A vernier caliper (thước cặp)."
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
     "Keep this list next to your apparatus.",
     "Để bảng từ này cạnh bộ dụng cụ."
    ]
   ],
   "tu": [
    [
     "photogate",
     "/ˈfəʊtəʊɡeɪt/",
     "cổng quang điện"
    ],
    [
     "vernier caliper",
     "/ˈvɜːniə ˈkælɪpə(r)/",
     "thước cặp"
    ],
    [
     "electromagnet",
     "/ɪˌlektrəʊˈmæɡnət/",
     "nam châm điện"
    ],
    [
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (photogate, vernier caliper, electromagnet); không dịch cả bảng, không bắt học thuộc. Để bảng từ cạnh bộ dụng cụ suốt hai tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 23: digital timer, photogate, vernier caliper, absolute error, relative error…). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài thực hành này nên bảng từ do tổ biên soạn theo đúng mẫu; “average speed”, “instantaneous speed” dùng đúng nghĩa của bảng từ vựng Lesson 2 (Bài 5)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Đo tốc độ của viên bi thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how can we measure the speed of a ball?"
   },
   "tieu": {
    "vi": "Ô chữ: ôn Bài 4 và Bài 5",
    "en": "Crossword: review Lessons 4 and 5"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "SPEED",
      "hang": [
       {
        "dap": "SPEEDOMETER",
        "vt": 0,
        "goiY": {
         "vi": "Dụng cụ trên xe máy cho biết tốc độ tức thời (11 chữ cái).",
         "en": "The instrument on a motorbike that shows its instantaneous speed (11 letters)."
        }
       },
       {
        "dap": "SLOPE",
        "vt": 3,
        "goiY": {
         "vi": "Vận tốc tức thời = độ … của tiếp tuyến với đồ thị d – t.",
         "en": "Instantaneous velocity = the … of the tangent to the d–t graph."
        }
       },
       {
        "dap": "VECTOR",
        "vt": 1,
        "goiY": {
         "vi": "Độ dịch chuyển và vận tốc là đại lượng …",
         "en": "Displacement and velocity are … quantities."
        }
       },
       {
        "dap": "AVERAGE",
        "vt": 2,
        "goiY": {
         "vi": "Tốc độ … = quãng đường đi được : thời gian.",
         "en": "… speed = distance travelled ÷ time."
        }
       },
       {
        "dap": "DISPLACEMENT",
        "vt": 0,
        "goiY": {
         "vi": "Đại lượng vectơ có gốc ở vị trí đầu, ngọn ở vị trí cuối: d = x₂ − x₁.",
         "en": "A vector from the initial to the final position: d = x₂ − x₁."
        }
       }
      ],
      "loiKet": {
       "vi": "SPEED – tốc độ: hôm nay chúng ta sẽ đo nó!",
       "en": "SPEED – today we will measure it!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's review Lessons 4 and 5 with a crossword.",
     "Cùng ôn Bài 4 và Bài 5 bằng một ô chữ."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the formula for average speed?",
     "Công thức tốc độ trung bình là gì?",
     "v_tb = s / t."
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "SPEED (tốc độ)."
    ]
   ],
   "lenh": [
    [
     "Each group chooses a row.",
     "Mỗi nhóm chọn một hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "speedometer",
     "/spiːˈdɒmɪtə(r)/",
     "tốc kế"
    ],
    [
     "tangent",
     "/ˈtændʒənt/",
     "tiếp tuyến"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phần mở đầu là các câu hỏi ôn: định nghĩa tốc độ trung bình, tốc độ tức thời, độ dịch chuyển, vận tốc trung bình, vận tốc tức thời (độ dốc tiếp tuyến đồ thị d – t), vận tốc tổng hợp. Ở đây chuyển thành ô chữ tiếng Anh 5 hàng (từ khoá SPEED); sau mỗi hàng, hỏi lại định nghĩa tương ứng bằng tiếng Việt. Rà soát theo tài liệu tập huấn (13/12/2026): ô chữ còn 4 phút (hỏi lại định nghĩa thật ngắn), mục tiêu và năng lực số mỗi slide 1 phút, để dành 4 phút cho slide từ vựng (slide 4); Tiết 1 còn 44 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Đo tốc độ của viên bi thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how can we measure the speed of a ball?"
   },
   "tieu": {
    "vi": "Không có tốc kế thì đo tốc độ thế nào?",
    "en": "How do we measure speed without a speedometer?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Người đi xe máy làm sao biết mình đang đi nhanh hay chậm tại một thời điểm? → Nhìn **tốc kế**.",
       "en": "How does a motorcyclist know how fast they are going at a moment? → Look at the **speedometer**."
      },
      {
       "vi": "Với những vật **không gắn tốc kế** (viên bi, xe đồ chơi, em khi chạy…), làm sao biết vật nhanh hay chậm tại một thời điểm?",
       "en": "For objects **without a speedometer** (a ball, a toy car, you when you run…), how do we know how fast they move at a moment?"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn đo tốc độ của một vật, ta cần đo trực tiếp hai đại lượng nào?",
       "en": "To find the speed of an object, which two quantities do we measure directly?"
      },
      "chon": [
       {
        "vi": "Quãng đường và thời gian",
        "en": "Distance and time"
       },
       {
        "vi": "Khối lượng và thời gian",
        "en": "Mass and time"
       },
       {
        "vi": "Quãng đường và khối lượng",
        "en": "Distance and mass"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = s / t: đo quãng đường s và thời gian t, rồi tính v (phép đo gián tiếp).",
       "en": "v = s / t: measure the distance s and the time t, then calculate v (an indirect measurement)."
      }
     }
    }
   ],
   "giang": [
    [
     "A speedometer tells the speed of a motorbike. But a steel ball has no speedometer.",
     "Tốc kế cho biết tốc độ của xe máy. Nhưng viên bi thép không có tốc kế."
    ],
    [
     "So we measure the distance and the time, and then we calculate the speed.",
     "Vì vậy ta đo quãng đường và thời gian, rồi tính tốc độ."
    ]
   ],
   "hoiGV": [
    [
     "Is speed a direct or an indirect measurement?",
     "Tốc độ là phép đo trực tiếp hay gián tiếp?",
     "Indirect – we calculate it from s and t (gián tiếp)."
    ]
   ],
   "lenh": [
    [
     "Think for thirty seconds, then tell your partner.",
     "Suy nghĩ 30 giây rồi nói với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Người đi xe máy làm sao để biết được đang chuyển động nhanh hay chậm tại một thời điểm? – Tốc kế” và “Đối với những vật không gắn tốc kế…”. Nhắc lại Bài 3: tốc độ là phép đo gián tiếp."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "Mục đích và cách đo tốc độ",
    "en": "Aim and method"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Mục đích:** Đo được tốc độ trung bình và tốc độ tức thời của vật chuyển động.",
       "en": "**Aim:** Measure the average speed and the instantaneous speed of a moving object."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 1.** Để đo tốc độ chuyển động của một vật, ta cần đo những đại lượng nào?",
      "en": "**Question 1.** To measure the speed of an object, what do we need to measure?"
     }
    },
    {
     "p": {
      "vi": "→ Đo **thời gian** và **quãng đường** chuyển động của vật.",
      "en": "→ The **time** and the **distance** of the motion."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Dùng dụng cụ gì để đo quãng đường và thời gian chuyển động của vật?",
      "en": "**Question 2.** Which instruments do we use to measure the distance and the time?"
     }
    },
    {
     "ds": [
      {
       "vi": "Quãng đường: cho vật chuyển động trên một **máng thẳng có độ chia** (thước gắn trên máng).",
       "en": "Distance: let the object move along a **straight track with a scale** (a ruler on the track)."
      },
      {
       "vi": "Thời gian: dùng **đồng hồ bấm giây**; chính xác hơn là **đồng hồ đo thời gian hiện số** với cổng quang điện.",
       "en": "Time: use a **stopwatch**; more accurate: a **digital timer** with photogates."
      }
     ]
    }
   ],
   "giang": [
    [
     "Our aim is to measure two speeds: the average speed and the instantaneous speed.",
     "Mục đích là đo hai loại tốc độ: tốc độ trung bình và tốc độ tức thời."
    ],
    [
     "We measure distance with a ruler on the track and time with a timer.",
     "Ta đo quãng đường bằng thước trên máng và đo thời gian bằng đồng hồ."
    ]
   ],
   "hoiGV": [
    [
     "Why is a hand stopwatch not very accurate for a fast ball?",
     "Vì sao bấm giây bằng tay không chính xác lắm với viên bi chạy nhanh?",
     "Our reaction time is about 0.1–0.3 s (thời gian phản xạ của tay)."
    ]
   ],
   "lenh": [
    [
     "Discuss questions 1 and 2 in your group.",
     "Thảo luận câu 1 và câu 2 trong nhóm."
    ]
   ],
   "tu": [
    [
     "aim",
     "/eɪm/",
     "mục đích"
    ],
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ],
    [
     "track",
     "/træk/",
     "máng (đường chạy)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan (dụng cụ đo thật), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, mục “I. Cách đo tốc độ trong phòng thí nghiệm” (mục đích; câu 1, câu 2 và đáp án). Thời gian phản xạ 0,1–0,3 s là giá trị gần đúng thường gặp, chỉ dùng để giải thích."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "1. Đồng hồ đo thời gian hiện số",
    "en": "1. The digital timer"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b06-dong-ho-hien-so.svg",
        "w": 520,
        "h": 510,
        "alt": "Mặt đồng hồ đo thời gian hiện số: màn hình, nút MODE, RESET, ổ A, ổ B và các chế độ đo",
        "chu": {
         "vi": "Đồng hồ đo thời gian hiện số và các chế độ MODE.",
         "en": "A digital timer and its MODE settings."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "MODE",
           "en": "MODE"
          },
          {
           "vi": "Đo gì",
           "en": "What it measures"
          }
         ],
         "hang": [
          [
           {
            "vi": "A",
            "en": "A"
           },
           {
            "vi": "Thời gian vật chắn cổng quang điện nối với ổ A",
            "en": "The time the object blocks the gate in socket A"
           }
          ],
          [
           {
            "vi": "B",
            "en": "B"
           },
           {
            "vi": "Thời gian vật chắn cổng quang điện nối với ổ B",
            "en": "The time the object blocks the gate in socket B"
           }
          ],
          [
           {
            "vi": "A + B",
            "en": "A + B"
           },
           {
            "vi": "Tổng hai khoảng thời gian vật chắn cổng A và cổng B",
            "en": "The sum of the blocking times at gate A and gate B"
           }
          ],
          [
           {
            "vi": "A ↔ B",
            "en": "A ↔ B"
           },
           {
            "vi": "Thời gian vật đi từ cổng A tới cổng B",
            "en": "The time the object takes from gate A to gate B"
           }
          ],
          [
           {
            "vi": "T",
            "en": "T"
           },
           {
            "vi": "Khoảng thời gian của từng chu kì dao động",
            "en": "The time of each oscillation period"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Nút **RESET**: đặt lại số chỉ về 0.000. Thang đo 9,999 s đọc được đến 0,001 s.",
         "en": "The **RESET** button sets the reading back to 0.000. The 9.999 s range reads to 0.001 s."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Đo thời gian viên bi đi từ cổng E (ổ A) đến cổng F (ổ B), chọn MODE nào?",
          "en": "To time the ball from gate E (socket A) to gate F (socket B), which MODE do we choose?"
         },
         "chon": [
          {
           "vi": "A ↔ B",
           "en": "A ↔ B"
          },
          {
           "vi": "A + B",
           "en": "A + B"
          },
          {
           "vi": "T",
           "en": "T"
          },
          {
           "vi": "A",
           "en": "A"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "MODE A ↔ B đo khoảng thời gian từ cổng A tới cổng B.",
          "en": "MODE A ↔ B measures the time from gate A to gate B."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The timer has five modes. Today we use A to B for the average speed and A or B for the instantaneous speed.",
     "Đồng hồ có năm chế độ. Hôm nay dùng A ↔ B để đo tốc độ trung bình và A hoặc B để đo tốc độ tức thời."
    ],
    [
     "The photogate sends an infrared beam. When the ball blocks the beam, the timer starts or stops.",
     "Cổng quang điện phát một chùm tia hồng ngoại. Khi viên bi chắn tia, đồng hồ bắt đầu hoặc dừng đếm."
    ],
    [
     "Always press RESET before each measurement.",
     "Luôn bấm RESET trước mỗi lần đo."
    ]
   ],
   "hoiGV": [
    [
     "What does the timer read before you start?",
     "Trước khi đo, đồng hồ phải chỉ số mấy?",
     "0.000 – press RESET (0.000, bấm RESET)."
    ]
   ],
   "lenh": [
    [
     "Find the MODE button and the RESET button on your timer.",
     "Tìm nút MODE và nút RESET trên đồng hồ của nhóm."
    ]
   ],
   "tu": [
    [
     "mode",
     "/məʊd/",
     "chế độ"
    ],
    [
     "socket",
     "/ˈsɒkɪt/",
     "ổ cắm"
    ],
    [
     "infrared beam",
     "/ˌɪnfrəˈred biːm/",
     "chùm tia hồng ngoại"
    ],
    [
     "reset",
     "/ˌriːˈset/",
     "đặt lại"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “II. Giới thiệu dụng cụ đo thời gian” (MODE A, B, A + B, A ↔ B, T; nút RESET đặt về 0.000). Cho từng nhóm cầm đồng hồ thật, xoay núm MODE khi giáo viên đọc tên chế độ bằng tiếng Anh."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "2. Đồng hồ cần rung",
    "en": "2. The ticker-tape timer"
   },
   "khoi": [
    {
     "hinh": "vl10-bai06/bang-giay-can-rung.svg",
     "w": 800,
     "h": 250,
     "alt": "Băng giấy có các chấm, hai chấm liên tiếp cách nhau 0,02 s; chấm càng xa nhau xe càng nhanh",
     "chu": {
      "vi": "Băng giấy của đồng hồ cần rung (hình minh hoạ, theo ý Hình 6.5 SGK).",
      "en": "The paper tape of a ticker-tape timer (illustration of the idea in Figure 6.5)."
     }
    },
    {
     "ds": [
      {
       "vi": "Cần rung đều đặn khoảng **50 lần trong 1 s**, đánh dấu các chấm trên băng giấy gắn vào xe chuyển động.",
       "en": "The arm vibrates about **50 times per second** and prints dots on a paper tape attached to the moving trolley."
      },
      {
       "vi": "Hai chấm liên tiếp cách nhau về thời gian **1 / 50 = 0,02 s**. Đo khoảng cách giữa các chấm → quãng đường xe đi được trong 0,02 s.",
       "en": "Two dots next to each other are **1 / 50 = 0.02 s** apart. Measure the gap between dots → the distance the trolley moves in 0.02 s."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai chấm liên tiếp cách nhau 1,2 cm. Tốc độ trung bình của xe trong khoảng đó là",
       "en": "Two dots next to each other are 1.2 cm apart. The trolley's average speed in that interval is"
      },
      "chon": [
       {
        "vi": "0,6 m/s",
        "en": "0.6 m/s"
       },
       {
        "vi": "0,024 m/s",
        "en": "0.024 m/s"
       },
       {
        "vi": "60 m/s",
        "en": "60 m/s"
       },
       {
        "vi": "6 m/s",
        "en": "6 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 0,012 m / 0,02 s = 0,6 m/s.",
       "en": "v = 0.012 m ÷ 0.02 s = 0.6 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "The ticker-tape timer makes fifty dots every second.",
     "Đồng hồ cần rung tạo ra 50 chấm mỗi giây."
    ],
    [
     "So the time between two dots is two hundredths of a second.",
     "Vậy thời gian giữa hai chấm là 0,02 giây."
    ]
   ],
   "hoiGV": [
    [
     "The dots are getting further apart. What does that tell you?",
     "Các chấm ngày càng xa nhau. Điều đó cho biết gì?",
     "The trolley is speeding up (xe chuyển động nhanh dần)."
    ]
   ],
   "lenh": [
    [
     "Calculate the speed in your notebook.",
     "Tính tốc độ vào vở."
    ]
   ],
   "tu": [
    [
     "ticker-tape timer",
     "/ˈtɪkə teɪp ˈtaɪmə(r)/",
     "đồng hồ cần rung"
    ],
    [
     "vibrate",
     "/vaɪˈbreɪt/",
     "rung"
    ],
    [
     "trolley",
     "/ˈtrɒli/",
     "xe (thí nghiệm)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Tìm hiểu đồng hồ cần rung” (rung đều khoảng 50 lần trong 1 s; khoảng cách giữa các chấm là quãng đường xe đi trong 0,02 s – Hình 6.5). Hình SGK bị mất, vẽ lại minh hoạ. Câu hỏi 1,2 cm là ví dụ minh hoạ, đã tính lại: 0,012 / 0,02 = 0,6 m/s."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "Dụng cụ và bố trí thí nghiệm",
    "en": "Apparatus and set-up"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Đồng hồ đo thời gian hiện số",
          "en": "Digital timer"
         },
         {
          "vi": "Cổng quang điện (2 cái: E, F)",
          "en": "Photogates (two: E and F)"
         },
         {
          "vi": "Nam châm điện (giữ và thả bi) và hộp công tắc",
          "en": "Electromagnet (holds and releases the ball) and a switch box"
         },
         {
          "vi": "Máng có giá đỡ, gắn thước đo",
          "en": "A ramp on a stand, with a ruler"
         },
         {
          "vi": "Viên bi thép",
          "en": "A steel ball"
         },
         {
          "vi": "Thước cặp đo đường kính viên bi",
          "en": "A vernier caliper for the ball's diameter"
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "**An toàn:** cắm điện đúng điện áp; lắp giá, máng chắc chắn; đặt khay hứng bi ở cuối máng; tắt đồng hồ và nam châm điện khi làm xong.",
         "en": "**Safety:** use the right voltage; fix the stand and ramp firmly; put a tray at the end to catch the ball; switch off the timer and the electromagnet when you finish."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai06/bo-tri-thi-nghiem.svg",
        "w": 520,
        "h": 396,
        "alt": "Máng nghiêng, nam châm điện giữ viên bi, hai cổng quang điện E và F cách nhau s, nối với đồng hồ hiện số MODE A↔B",
        "chu": {
         "vi": "Bố trí thí nghiệm (theo Hình 6.6 SGK).",
         "en": "The set-up (after Figure 6.6 in the textbook)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check the apparatus. Group leaders, please tick each item.",
     "Kiểm tra dụng cụ. Nhóm trưởng đánh dấu từng món."
    ],
    [
     "The electromagnet holds the ball. When we switch it off, the ball rolls down.",
     "Nam châm điện giữ viên bi. Khi ngắt điện, viên bi lăn xuống."
    ],
    [
     "Put a tray at the end so the ball does not fall on the floor.",
     "Đặt khay ở cuối máng để bi không rơi xuống sàn."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use an electromagnet instead of our hand to release the ball?",
     "Vì sao dùng nam châm điện thả bi thay vì thả bằng tay?",
     "The ball starts from the same place with no push every time (bi xuất phát cùng vị trí, không bị đẩy)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, check your equipment.",
     "Nhóm trưởng kiểm tra dụng cụ."
    ],
    [
     "Raise your hand if something is missing.",
     "Giơ tay nếu thiếu dụng cụ."
    ]
   ],
   "tu": [
    [
     "electromagnet",
     "/ɪˌlektrəʊˈmæɡnət/",
     "nam châm điện"
    ],
    [
     "ramp",
     "/ræmp/",
     "máng nghiêng"
    ],
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "bộ dụng cụ"
    ],
    [
     "tray",
     "/treɪ/",
     "khay"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “III. Thực hành đo tốc độ chuyển động – Dụng cụ” (đồng hồ đo thời gian hiện số, cổng quang điện, nam châm điện, máng có giá đỡ gắn thước đo, bi thép, giá đỡ, thước cặp). Phần an toàn theo trang bài học bai/vl10-b06-thuc-hanh-do-toc-do."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "Thiết kế phương án đo và so sánh",
    "en": "Design a method and compare"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Phương án 1:** máng thẳng có vạch chia, dùng **đồng hồ bấm giây** đo thời gian.",
       "en": "**Method 1:** a straight track with a scale; time with a **stopwatch**."
      },
      {
       "vi": "**Phương án 2:** dùng **đồng hồ đo thời gian hiện số** với cổng quang điện. **[5.2.NC1b]**",
       "en": "**Method 2:** use a **digital timer** with photogates. **[5.2.NC1b]**"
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
        "vi": "Ưu điểm",
        "en": "Advantages"
       },
       {
        "vi": "Nhược điểm",
        "en": "Disadvantages"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phương án 1",
         "en": "Method 1"
        },
        {
         "vi": "Dễ thiết kế, ít tốn chi phí",
         "en": "Easy to set up, cheap"
        },
        {
         "vi": "Sai số lớn: tay bấm đồng hồ lúc vật bắt đầu và kết thúc chuyển động không chính xác",
         "en": "Large errors: we cannot press the stopwatch exactly when the object starts and stops"
        }
       ],
       [
        {
         "vi": "Phương án 2",
         "en": "Method 2"
        },
        {
         "vi": "Sai số nhỏ, kết quả chính xác hơn (đến 0,001 s), đo tự động bằng cổng quang điện",
         "en": "Small errors, more accurate (to 0.001 s), automatic with photogates"
        },
        {
         "vi": "Chi phí cao, thiết bị cồng kềnh",
         "en": "Expensive, bulky equipment"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Method one is cheap, but our hands are slow. Method two is accurate, but it is expensive.",
     "Phương án 1 rẻ nhưng tay ta chậm. Phương án 2 chính xác nhưng đắt."
    ],
    [
     "Today we choose method two.",
     "Hôm nay ta chọn phương án 2."
    ]
   ],
   "hoiGV": [
    [
     "If you only have a phone, how can you measure the time better than with a stopwatch?",
     "Nếu chỉ có điện thoại, em đo thời gian thế nào cho tốt hơn bấm giây?",
     "Film the ball and count frames, or use a phone sensor app (quay video đếm khung hình hoặc dùng ứng dụng cảm biến)."
    ]
   ],
   "lenh": [
    [
     "Fill in the table in your group. You have three minutes.",
     "Điền bảng theo nhóm. Các em có ba phút."
    ]
   ],
   "tu": [
    [
     "advantage",
     "/ədˈvɑːntɪdʒ/",
     "ưu điểm"
    ],
    [
     "disadvantage",
     "/ˌdɪsədˈvɑːntɪdʒ/",
     "nhược điểm"
    ],
    [
     "expensive",
     "/ɪkˈspensɪv/",
     "đắt"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Thiết kế các phương án đo tốc độ và so sánh ưu, nhược điểm” (đáp án bảng giữ đúng PowerPoint; ý “thiết bị cồng kềnh” lấy từ phiếu học tập câu 2). Gắn năng lực số 5.2.NC1b: đồng hồ hiện số là giải pháp công nghệ thay bấm giây thủ công."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "Phiếu học tập: Câu 1 – 4",
    "en": "Worksheet: Questions 1 – 4"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**1.** Làm thế nào để bi thép đi qua cổng quang điện?",
         "en": "**1.** How do we make the steel ball pass through the photogate?"
        }
       },
       {
        "p": {
         "vi": "→ Đặt bi tại vị trí tiếp xúc với nam châm điện để bị giữ lại; nhấn nút công tắc kép để ngắt điện vào nam châm → bi lăn xuống, đi qua cổng quang điện.",
         "en": "→ Put the ball against the electromagnet so it is held; press the switch to cut the current → the ball rolls down through the photogate."
        }
       },
       {
        "p": {
         "vi": "**2.** Dùng đồng hồ hiện số và cổng quang điện có ưu, nhược điểm gì?",
         "en": "**2.** What are the advantages and disadvantages of a digital timer with photogates?"
        }
       },
       {
        "p": {
         "vi": "→ Ưu: đo chính xác đến phần nghìn giây, điều khiển bằng cổng quang điện. Nhược: đắt, cồng kềnh.",
         "en": "→ Advantages: accurate to a thousandth of a second, controlled by photogates. Disadvantages: expensive and bulky."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**3.** Xác định tốc độ trung bình của bi từ cổng E đến cổng F thế nào?",
         "en": "**3.** How do we find the ball's average speed from gate E to gate F?"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Đo quãng đường **s = EF** trên thước của máng; MODE **A ↔ B** đo thời gian t (ít nhất 3 lần): **v = s / t**",
          "en": "Measure **s = EF** on the ramp's ruler; MODE **A ↔ B** gives t (at least 3 times): **v = s / t**"
         }
        ]
       },
       {
        "p": {
         "vi": "**4.** Xác định tốc độ tức thời của bi khi đi qua cổng E hoặc F thế nào?",
         "en": "**4.** How do we find the ball's instantaneous speed at gate E or F?"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Đo đường kính **d** của bi bằng thước cặp; MODE **A** (hoặc **B**) đo thời gian t bi chắn cổng: **v = d / t**",
          "en": "Measure the diameter **d** with the caliper; MODE **A** (or **B**) gives the time t the ball blocks the gate: **v = d / t**"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "For the average speed, we use the distance between the two gates.",
     "Với tốc độ trung bình, ta dùng khoảng cách giữa hai cổng."
    ],
    [
     "For the instantaneous speed, we use the diameter of the ball, because the time is very short.",
     "Với tốc độ tức thời, ta dùng đường kính viên bi, vì thời gian rất ngắn."
    ]
   ],
   "hoiGV": [
    [
     "Why can d / t be called an instantaneous speed?",
     "Vì sao d / t được coi là tốc độ tức thời?",
     "The time is very short (about 0.03 s), so the speed hardly changes (thời gian rất ngắn nên tốc độ gần như không đổi)."
    ]
   ],
   "lenh": [
    [
     "Each group answers one question, then we share.",
     "Mỗi nhóm trả lời một câu rồi chia sẻ."
    ]
   ],
   "tu": [
    [
     "diameter",
     "/daɪˈæmɪtə(r)/",
     "đường kính"
    ],
    [
     "switch",
     "/swɪtʃ/",
     "công tắc"
    ],
    [
     "block",
     "/blɒk/",
     "chắn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập” câu 1 – 4 và các bước trả lời (tốc độ trung bình: đo EF, đo thời gian ít nhất 3 lần, lập bảng, v = s/t; tốc độ tức thời: đo đường kính bi, đọc thời gian ở cổng E hoặc F, v = d/t). Hết Tiết 1: các nhóm lắp sẵn bộ thí nghiệm."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Các phương pháp đo tốc độ",
    "en": "Period 1 · Activity 2.1. Ways to measure speed"
   },
   "tieu": {
    "vi": "Xem trước thí nghiệm: hai video thí nghiệm thật",
    "en": "Preview the experiment: two real videos"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo tốc độ bằng cổng quang (mô phỏng của Góc Lý Tin)",
       "en": "Measuring speed with light gates (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-do-toc-do.html",
      "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
      "kiem": "20/12/2026: mở thử trên trang; α = 10°, xA = 0,20 m, xB = 0,60 m cho t_AB ≈ 0,420 s",
      "ds": [
       {
        "vi": "α = 10°, xA = 0,20 m, xB = 0,60 m. Mode A↔B: thả bi 3 lần, ghi t_AB.",
        "en": "α = 10°, xA = 0.20 m, xB = 0.60 m. Mode A↔B: release 3 times and record t_AB."
       },
       {
        "vi": "Mode B: thả 3 lần, ghi thời gian bi chắn cổng B (bi đường kính 2 cm).",
        "en": "Mode B: release 3 times and record how long the ball blocks gate B (ball diameter 2 cm)."
       },
       {
        "vi": "Lặp lại với α = 15° và 20°.",
        "en": "Repeat at α = 15° and 20°."
       }
      ]
     }
    },
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thực hành đo tốc độ của vật chuyển động – Bài 6, Vật lí 10",
          "en": "Measuring the speed of a moving object – Lesson 6, Physics 10 (real experiment)"
         },
         "yt": "kKk7R-KNwKI",
         "nguon": "YouTube – kênh Học Vật Lý với thầy Khiêm, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Thực hành đo tốc độ của vật chuyển động, bài 6, vật lí 10, kết nối tri thức với cuộc sống #gdpt2018”, tác giả Học Vật Lý với thầy Khiêm",
         "ds": [
          {
           "vi": "Trước khi xem: kể tên các dụng cụ và chế độ MODE cần dùng (A ↔ B; A hoặc B).",
           "en": "Before watching: name the apparatus and the MODEs we need (A ↔ B; A or B)."
          },
          {
           "vi": "Khi xem: chú ý cách đặt bi vào nam châm điện, bấm RESET, đọc số chỉ đồng hồ.",
           "en": "While watching: notice how the ball is held by the electromagnet, when RESET is pressed and how the timer is read."
          },
          {
           "vi": "Sau khi xem: nhóm thống nhất thứ tự các bước sẽ làm ở Tiết 2.",
           "en": "After watching: agree on the order of the steps for Period 2."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Việt: thầy/cô tắt tiếng, tự thuyết minh bằng các câu tiếng Anh ngắn ở phần lời giảng.",
          "en": "The video is in Vietnamese: mute it and describe the steps in short English sentences."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thực hành đo tốc độ của vật chuyển động – Bài 6, Vật lí 10",
          "en": "Góc Lý Tin Real experiments: Measuring the speed of a moving object – Lesson 6, Physics 10 (real experiment)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/kKk7R-KNwKI",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video kKk7R-KNwKI có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Xe lăn xuống máng nghiêng qua hai cổng quang điện (tiếng Anh)",
          "en": "Acceleration of a trolley down a ramp with light gates"
         },
         "yt": "NiaoU2UX8mg",
         "nguon": "YouTube – kênh Mr Simon Science, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Acceleration of a trolley down a ramp with light gates - GCSE Physics Demo”, tác giả Mr Simon Science",
         "ds": [
          {
           "vi": "Từ mới: light gate = cổng quang điện (tiếng Anh – Anh); card = tấm chắn sáng gắn trên xe.",
           "en": "New words: a light gate is a photogate; the card on the trolley blocks the beam."
          },
          {
           "vi": "Dự đoán: tốc độ ở cổng thứ hai lớn hơn hay bằng tốc độ ở cổng thứ nhất?",
           "en": "Predict: is the speed at the second gate bigger than, or equal to, the speed at the first gate?"
          },
          {
           "vi": "Quan sát số liệu trong video; tốc độ ở mỗi cổng = bề rộng tấm chắn / thời gian chắn (giống v = d / t).",
           "en": "Watch the readings; the speed at each gate = card width ÷ blocking time (like v = d / t)."
          },
          {
           "vi": "Kết luận: vật lăn xuống máng nghiêng chuyển động nhanh dần.",
           "en": "Conclusion: an object rolling down a ramp speeds up."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Xe lăn xuống máng nghiêng qua hai cổng quang điện (tiếng Anh)",
          "en": "Góc Lý Tin Real experiments: Acceleration of a trolley down a ramp with light gates"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/NiaoU2UX8mg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video NiaoU2UX8mg có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Before we do the experiment, let's watch it once.",
     "Trước khi làm thí nghiệm, chúng ta xem nó một lần."
    ],
    [
     "Look at the timer. When does the teacher press RESET?",
     "Nhìn đồng hồ. Khi nào thầy bấm RESET?"
    ],
    [
     "In the second video, the card on the trolley works like the ball's diameter.",
     "Trong video thứ hai, tấm chắn trên xe đóng vai trò như đường kính viên bi."
    ],
    [
     "Speed equals the card width divided by the blocking time. The trolley is faster at the second gate.",
     "Tốc độ bằng bề rộng tấm chắn chia cho thời gian chắn cổng. Ở cổng thứ hai xe nhanh hơn."
    ]
   ],
   "hoiGV": [
    [
     "Which MODE do we need for the average speed in the video's experiment?",
     "Thí nghiệm trong video cần MODE nào để đo tốc độ trung bình?",
     "MODE A ↔ B (from gate E to gate F)."
    ],
    [
     "A 2.0 cm card blocks a gate for 0.040 s. What is the speed?",
     "Tấm chắn 2,0 cm che cổng trong 0,040 s. Tốc độ bằng bao nhiêu?",
     "v = 0.020 ÷ 0.040 = 0.50 m/s (0,50 m/s)."
    ]
   ],
   "lenh": [
    [
     "Watch carefully and write down the steps.",
     "Quan sát kĩ và ghi lại các bước."
    ],
    [
     "Work in your lab group. Plan your experiment for next period.",
     "Làm theo nhóm thực hành. Lên kế hoạch thí nghiệm cho tiết sau."
    ]
   ],
   "tu": [
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang điện (Anh – Anh)"
    ],
    [
     "card",
     "/kɑːd/",
     "tấm chắn sáng"
    ],
    [
     "blocking time",
     "/ˈblɒkɪŋ taɪm/",
     "thời gian chắn cổng"
    ]
   ],
   "meo": "Slide thêm (13/12/2026), dùng cuối Tiết 1 hoặc giao xem ở nhà trước Tiết 2. Video 1 (tiếng Việt) đúng thí nghiệm SGK: máng nghiêng, nam châm điện, cổng quang điện, đồng hồ hiện số. Video 2 (tiếng Anh, GCSE – Anh) dùng xe lăn và hai light gates: cho thấy tốc độ ở cổng sau lớn hơn → bổ sung cho nhận xét ở slide 18 (bi lăn xuống máng thực ra nhanh dần). Bài là bài thực hành nên không dùng mô phỏng (không tìm được mô phỏng cổng quang điện trong các nguồn được phép: PhET, oPhysics, GeoGebra, walter-fendt). Đã tính lại câu hỏi: 0,020 / 0,040 = 0,50 m/s. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm 1: đo tốc độ trung bình",
    "en": "Period 1 · Activity 2.2. Experiment 1: measuring average speed"
   },
   "tieu": {
    "vi": "Đo tốc độ trung bình (MODE A ↔ B)",
    "en": "Measuring the average speed (MODE A ↔ B)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bố trí thí nghiệm như Hình 6.6.",
       "en": "Set up the apparatus as in Figure 6.6."
      },
      {
       "vi": "Nới vít hãm, đặt cổng quang điện E cách chân phần gốc của máng nghiêng một khoảng thích hợp, vặn chặt.",
       "en": "Loosen the screw, put gate E at a suitable distance from the start of the ramp, and tighten it."
      },
      {
       "vi": "Nối hai cổng E, F vào hai ổ cắm A, B ở mặt sau đồng hồ.",
       "en": "Connect gates E and F to sockets A and B at the back of the timer."
      },
      {
       "vi": "Đặt MODE ở chế độ **A ↔ B**.",
       "en": "Set the MODE to **A ↔ B**."
      },
      {
       "vi": "Dịch cổng F đến vị trí thích hợp, vặn chặt; đo quãng đường **s = EF**, ghi vào Bảng 6.1.",
       "en": "Move gate F to a suitable place and tighten it; measure **s = EF** and write it in Table 6.1."
      },
      {
       "vi": "Đặt viên bi tiếp xúc với nam châm điện N để bị giữ lại.",
       "en": "Put the ball against the electromagnet N so it is held."
      },
      {
       "vi": "Nhấn **RESET** để số chỉ về 0.000.",
       "en": "Press **RESET** so the display reads 0.000."
      },
      {
       "vi": "Nhấn nút hộp công tắc kép để ngắt điện vào nam châm: bi lăn xuống qua hai cổng.",
       "en": "Press the switch to cut the current to the magnet: the ball rolls down through both gates."
      },
      {
       "vi": "Ghi thời gian t hiển thị trên đồng hồ.",
       "en": "Write down the time t on the display."
      },
      {
       "vi": "Lặp lại bước 6 – 9 ba lần, ghi kết quả.",
       "en": "Repeat steps 6 – 9 three times and record the results."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Follow the steps in order. Don't forget to press RESET every time.",
     "Làm theo đúng thứ tự các bước. Đừng quên bấm RESET mỗi lần."
    ],
    [
     "Measure the distance between the two beams, not between the gate frames.",
     "Đo khoảng cách giữa hai tia sáng, không phải giữa hai khung cổng."
    ]
   ],
   "hoiGV": [
    [
     "What happens if you forget to press RESET?",
     "Nếu quên bấm RESET thì sao?",
     "The timer may add the new time to the old one, so the reading is wrong (số chỉ cộng dồn, kết quả sai)."
    ]
   ],
   "lenh": [
    [
     "Start the experiment now. You have fifteen minutes for both parts.",
     "Bắt đầu thí nghiệm. Các em có 15 phút cho cả hai phần."
    ],
    [
     "Record every reading in the table.",
     "Ghi mọi số đo vào bảng."
    ]
   ],
   "tu": [
    [
     "screw",
     "/skruː/",
     "vít"
    ],
    [
     "tighten",
     "/ˈtaɪtn/",
     "vặn chặt"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, “Tiến hành thí nghiệm – Đo tốc độ trung bình” bước 1 – 10 (bước 10 trong PowerPoint: “dịch chuyển cổng quang điện ra xa dần nam châm điện, thực hiện lại các thao tác 6, 7, 8, 9 ba lần”). Thời gian đo thực tế ở slide 14 và 15 cộng lại khoảng 15 phút; nếu nhóm làm chậm, giảm còn 3 lần đo mỗi phần."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thí nghiệm 2: đo tốc độ tức thời",
    "en": "Period 2 · Activity 2.3. Experiment 2: measuring instantaneous speed"
   },
   "tieu": {
    "vi": "Đo tốc độ tức thời (MODE A hoặc B)",
    "en": "Measuring the instantaneous speed (MODE A or B)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Nới vít cổng quang điện, dịch đến vị trí thích hợp và vặn chặt.",
          "en": "Loosen the photogate screw, move the gate to a suitable place and tighten it."
         },
         {
          "vi": "Dùng **thước cặp** đo đường kính d của viên bi, ghi vào Bảng 6.2.",
          "en": "Measure the ball's diameter d with the **vernier caliper**; write it in Table 6.2."
         },
         {
          "vi": "Bật công tắc nguồn đồng hồ, vặn MODE về **A** (cổng nối ổ A) hoặc **B** (cổng nối ổ B).",
          "en": "Switch on the timer; set MODE to **A** (gate in socket A) or **B** (gate in socket B)."
         },
         {
          "vi": "Đặt viên bi tiếp xúc với nam châm điện N để bị giữ lại.",
          "en": "Put the ball against the electromagnet N so it is held."
         },
         {
          "vi": "Nhấn **RESET** để số chỉ về 0.000.",
          "en": "Press **RESET** so the display reads 0.000."
         },
         {
          "vi": "Nhấn nút hộp công tắc kép: bi lăn xuống, đi qua cổng quang điện.",
          "en": "Press the switch: the ball rolls down through the photogate."
         },
         {
          "vi": "Ghi thời gian t bi chắn cổng hiển thị trên đồng hồ.",
          "en": "Write down the blocking time t on the display."
         },
         {
          "vi": "Lặp lại bước 4 – 7 ba lần, ghi kết quả.",
          "en": "Repeat steps 4 – 7 three times and record the results."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Chú ý:** điều chỉnh độ cao cổng sao cho tia hồng ngoại đi qua **tâm** viên bi, nếu không đoạn bi chắn tia ngắn hơn d.",
         "en": "**Note:** adjust the gate height so the infrared beam passes through the **centre** of the ball; otherwise the blocked length is shorter than d."
        }
       },
       {
        "hinh": "vl10-bai06/tia-qua-tam.svg",
        "w": 800,
        "h": 430,
        "alt": "Nhìn ngang: a) tia hồng ngoại đi qua tâm bi, đoạn bi chắn tia bằng d; b) tia đặt quá cao, đoạn chắn tia ngắn hơn d nên thời gian đo ngắn, tốc độ tính ra lớn hơn",
        "chu": {
         "vi": "Tia qua tâm: đoạn chắn tia = d. Tia quá cao: đoạn chắn < d → t nhỏ → v = d/t lớn hơn thực tế.",
         "en": "Beam through the centre: blocked length = d. Beam too high: blocked length < d → t too short → v = d/t too big."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now we measure the instantaneous speed at one gate.",
     "Bây giờ ta đo tốc độ tức thời tại một cổng."
    ],
    [
     "The beam must pass through the centre of the ball.",
     "Tia sáng phải đi qua tâm viên bi."
    ]
   ],
   "hoiGV": [
    [
     "The beam is too high and only cuts the top of the ball. Is the measured time too long or too short?",
     "Tia sáng đặt quá cao, chỉ cắt phần đỉnh viên bi. Thời gian đo được dài hơn hay ngắn hơn thực tế?",
     "Too short – so the calculated speed is too big (ngắn hơn, nên tốc độ tính ra lớn hơn thực tế)."
    ]
   ],
   "lenh": [
    [
     "Read the caliper carefully: main scale first, then the vernier.",
     "Đọc thước cặp cẩn thận: thang chính trước, du xích sau."
    ]
   ],
   "tu": [
    [
     "centre",
     "/ˈsentə(r)/",
     "tâm"
    ],
    [
     "main scale",
     "/meɪn skeɪl/",
     "thang chính"
    ],
    [
     "vernier scale",
     "/ˈvɜːniə skeɪl/",
     "du xích"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, “Tiến hành thí nghiệm – Đo tốc độ tức thời” (PowerPoint có bước 1–4 và 7–10, thiếu 5–6; ở đây đánh số lại liền mạch 1–8, giữ đúng nội dung). Chú ý tia qua tâm viên bi lấy từ trang bài học (nguyên nhân sai số); hình tia-qua-tam.svg (mới, 13/12/2026) minh hoạ câu hỏi: tia đặt cao 5/7 bán kính thì đoạn chắn ≈ 0,7d."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Cách xử lí số liệu và tính sai số",
    "en": "Processing data and finding errors"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Đo t n lần (n = 3):",
         "en": "Measure t n times (n = 3):"
        }
       },
       {
        "ds": [
         {
          "vi": "Giá trị trung bình: **t̄ = (t₁ + t₂ + t₃) / 3**",
          "en": "Mean value: **t̄ = (t₁ + t₂ + t₃) / 3**"
         },
         {
          "vi": "Sai số mỗi lần: **Δtᵢ = |t̄ − tᵢ|**",
          "en": "Error of each reading: **Δtᵢ = |t̄ − tᵢ|**"
         },
         {
          "vi": "Sai số ngẫu nhiên: **Δt̄ = (Δt₁ + Δt₂ + Δt₃) / 3**",
          "en": "Random error: **Δt̄ = (Δt₁ + Δt₂ + Δt₃) / 3**"
         },
         {
          "vi": "Sai số tuyệt đối: **Δt = Δt̄ + Δt_dc** (đồng hồ hiện số: Δt_dc = 0,001 s)",
          "en": "Absolute error: **Δt = Δt̄ + Δt_inst** (digital timer: Δt_inst = 0.001 s)"
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "Tốc độ (phép đo gián tiếp):",
         "en": "Speed (indirect measurement):"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "**v̄ = s̄ / t̄**",
          "en": "**v̄ = s̄ / t̄**"
         },
         {
          "vi": "Sai số tỉ đối: **δv = Δs / s̄ + Δt / t̄**",
          "en": "Relative error: **δv = Δs / s̄ + Δt / t̄**"
         },
         {
          "vi": "**Δv = δv · v̄**; kết quả: **v = v̄ ± Δv**",
          "en": "**Δv = δv × v̄**; result: **v = v̄ ± Δv**"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First find the mean time. Then find how far each reading is from the mean.",
     "Trước hết tìm thời gian trung bình. Sau đó tìm mỗi lần đo lệch bao nhiêu so với trung bình."
    ],
    [
     "For a quotient, we add the relative errors.",
     "Với một thương, ta cộng các sai số tỉ đối."
    ]
   ],
   "hoiGV": [
    [
     "Why do we add the instrument error?",
     "Vì sao phải cộng thêm sai số dụng cụ?",
     "No instrument is perfect; the timer reads only to 0.001 s (dụng cụ có giới hạn độ chia)."
    ]
   ],
   "lenh": [
    [
     "Copy the formulas into your report.",
     "Chép các công thức vào báo cáo."
    ]
   ],
   "tu": [
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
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
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Công thức sai số theo Bài 3 SGK và trang bài học (PowerPoint chỉ còn số liệu, công thức bị mất). Δt_dc lấy bằng độ chia nhỏ nhất 0,001 s; Δs lấy theo PowerPoint (0,0005 m – nửa độ chia 1 mm của thước trên máng)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Bảng 6.1: Tốc độ trung bình (số liệu mẫu)",
    "en": "Table 6.1: Average speed (sample data)"
   },
   "khoi": [
    {
     "p": {
      "vi": "s = 0,500 m; Δs = 0,0005 m; MODE A ↔ B.",
      "en": "s = 0.500 m; Δs = 0.0005 m; MODE A ↔ B."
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
        "en": "Reading 1"
       },
       {
        "vi": "Lần 2",
        "en": "Reading 2"
       },
       {
        "vi": "Lần 3",
        "en": "Reading 3"
       },
       {
        "vi": "Trung bình",
        "en": "Mean"
       }
      ],
      "hang": [
       [
        {
         "vi": "t (s)",
         "en": "t (s)"
        },
        {
         "vi": "0,777",
         "en": "0.777"
        },
        {
         "vi": "0,780",
         "en": "0.780"
        },
        {
         "vi": "0,776",
         "en": "0.776"
        },
        {
         "vi": "t̄ ≈ 0,778",
         "en": "t̄ ≈ 0.778"
        }
       ],
       [
        {
         "vi": "Δtᵢ (s)",
         "en": "Δtᵢ (s)"
        },
        {
         "vi": "0,001",
         "en": "0.001"
        },
        {
         "vi": "0,002",
         "en": "0.002"
        },
        {
         "vi": "0,002",
         "en": "0.002"
        },
        {
         "vi": "Δt̄ ≈ 0,002",
         "en": "Δt̄ ≈ 0.002"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Δt = Δt̄ + Δt_dc ≈ 0,002 + 0,001 = 0,003 s → **t = 0,778 ± 0,003 s**.",
       "en": "Δt = Δt̄ + Δt_inst ≈ 0.002 + 0.001 = 0.003 s → **t = 0.778 ± 0.003 s**."
      },
      {
       "vi": "v̄ = 0,500 / 0,778 ≈ **0,643 m/s**.",
       "en": "v̄ = 0.500 ÷ 0.778 ≈ **0.643 m/s**."
      },
      {
       "vi": "δv = 0,0005 / 0,500 + 0,003 / 0,778 ≈ 0,10% + 0,39% ≈ 0,49%; Δv ≈ 0,643 · 0,0049 ≈ 0,003 m/s.",
       "en": "δv = 0.0005 / 0.500 + 0.003 / 0.778 ≈ 0.10% + 0.39% ≈ 0.49%; Δv ≈ 0.643 × 0.0049 ≈ 0.003 m/s."
      },
      {
       "vi": "Kết quả: **v = 0,643 ± 0,003 m/s**.",
       "en": "Result: **v = 0.643 ± 0.003 m/s**."
      }
     ]
    }
   ],
   "giang": [
    [
     "The mean time is zero point seven seven eight seconds.",
     "Thời gian trung bình là 0,778 giây."
    ],
    [
     "The average speed is about zero point six four three metres per second.",
     "Tốc độ trung bình khoảng 0,643 mét trên giây."
    ]
   ],
   "hoiGV": [
    [
     "Which error is bigger here: the error of s or the error of t?",
     "Ở đây sai số nào lớn hơn: của s hay của t?",
     "The error of t (0.39% > 0.10%) (sai số của t)."
    ]
   ],
   "lenh": [
    [
     "Now use your own data and calculate in the same way.",
     "Bây giờ dùng số liệu của nhóm em và tính tương tự."
    ]
   ],
   "tu": [
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, lần đọc"
    ],
    [
     "result",
     "/rɪˈzʌlt/",
     "kết quả"
    ]
   ],
   "meo": "Số liệu lấy đúng PowerPoint của thầy (Bảng 6.1: s = 0,5 m; Δs = 0,0005 m; t = 0,777; 0,780; 0,776 s; trung bình 0,778 s; Δt₁ = 0,001, Δt₂ = 0,002, Δt₃ = 0,002 s; sai số 0,002 s). Đã tính lại: t̄ = 0,7777 ≈ 0,778 s; Δt̄ = 0,0017 ≈ 0,002 s; v̄ = 0,6427 m/s; δv = 0,49%; Δv = 0,0031 m/s. Nếu chỉ dùng sai số ngẫu nhiên 0,002 s (không cộng Δt_dc): δv = 0,36%, Δv ≈ 0,002 m/s."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Bảng 6.2: Tốc độ tức thời (số liệu mẫu)",
    "en": "Table 6.2: Instantaneous speed (sample data)"
   },
   "khoi": [
    {
     "p": {
      "vi": "d = 0,020 m; Δd = 0,00002 m (thước cặp); MODE A.",
      "en": "d = 0.020 m; Δd = 0.00002 m (caliper); MODE A."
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
        "en": "Reading 1"
       },
       {
        "vi": "Lần 2",
        "en": "Reading 2"
       },
       {
        "vi": "Lần 3",
        "en": "Reading 3"
       },
       {
        "vi": "Trung bình",
        "en": "Mean"
       }
      ],
      "hang": [
       [
        {
         "vi": "t (s)",
         "en": "t (s)"
        },
        {
         "vi": "0,033",
         "en": "0.033"
        },
        {
         "vi": "0,032",
         "en": "0.032"
        },
        {
         "vi": "0,031",
         "en": "0.031"
        },
        {
         "vi": "t̄ = 0,032",
         "en": "t̄ = 0.032"
        }
       ],
       [
        {
         "vi": "Δtᵢ (s)",
         "en": "Δtᵢ (s)"
        },
        {
         "vi": "0,001",
         "en": "0.001"
        },
        {
         "vi": "0,000",
         "en": "0.000"
        },
        {
         "vi": "0,001",
         "en": "0.001"
        },
        {
         "vi": "Δt̄ ≈ 0,001",
         "en": "Δt̄ ≈ 0.001"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Δt ≈ 0,001 + 0,001 = 0,002 s; v̄ = 0,020 / 0,032 = **0,625 m/s**.",
       "en": "Δt ≈ 0.001 + 0.001 = 0.002 s; v̄ = 0.020 ÷ 0.032 = **0.625 m/s**."
      },
      {
       "vi": "δv = 0,00002 / 0,020 + 0,002 / 0,032 ≈ 0,1% + 6,3% = 6,4%; Δv ≈ 0,04 m/s → **v = 0,63 ± 0,04 m/s**.",
       "en": "δv = 0.00002 / 0.020 + 0.002 / 0.032 ≈ 0.1% + 6.3% = 6.4%; Δv ≈ 0.04 m/s → **v = 0.63 ± 0.04 m/s**."
      },
      {
       "vi": "**Nhận xét:** tốc độ trung bình (0,643 m/s) gần bằng tốc độ tức thời (0,625 m/s) → trên đoạn đo ngắn này tốc độ thay đổi không nhiều. (Thực ra bi lăn xuống máng nghiêng chuyển động nhanh dần: đặt cổng ở E rồi ở F để so sánh.)",
       "en": "**Comment:** the average speed (0.643 m/s) is close to the instantaneous speed (0.625 m/s) → over this short part of the ramp the speed changes only a little. (A ball rolling down a ramp really speeds up: put the gate at E, then at F, and compare.)"
      }
     ]
    }
   ],
   "giang": [
    [
     "The blocking time is very short, so its relative error is big.",
     "Thời gian chắn cổng rất ngắn nên sai số tỉ đối lớn."
    ],
    [
     "The two speeds are close, but the ball is really speeding up. Measure at gate F and you will see a bigger speed.",
     "Hai tốc độ gần bằng nhau, nhưng thực ra bi đang nhanh dần. Đo ở cổng F em sẽ thấy tốc độ lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why is the relative error here (6.4%) much bigger than in Table 6.1 (0.49%)?",
     "Vì sao sai số tỉ đối ở đây (6,4%) lớn hơn nhiều so với Bảng 6.1 (0,49%)?",
     "t is only 0.032 s, so an error of 0.002 s is a big part of it (t rất nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Compare your two speeds and write a comment.",
     "So sánh hai tốc độ của nhóm em và viết nhận xét."
    ]
   ],
   "tu": [
    [
     "uniform motion",
     "/ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động đều"
    ],
    [
     "close to",
     "/kləʊs tuː/",
     "gần bằng"
    ]
   ],
   "meo": "Số liệu lấy đúng PowerPoint của thầy (Bảng 6.2: d = 0,02 m; Δd = 0,00002 m; t = 0,033; 0,032; 0,031 s; trung bình 0,032 s; Δt = 0,001; 0,000; 0,001 s; sai số 0,001 s; nhận xét “tốc độ trung bình gần bằng tốc độ tức thời, viên bi gần như chuyển động đều”). Đã tính lại: v̄ = 0,625 m/s; δv = 6,35%; Δv = 0,040 m/s. Lưu ý thêm cho giáo viên: bi lăn xuống máng nghiêng thực chất nhanh dần; nếu đặt cổng ở vị trí khác nhau (bước 10), học sinh sẽ thấy tốc độ tức thời tăng dần – dẫn sang Bài 7, 8."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Phiếu học tập: Câu 5 – 6 và xử lí sự cố",
    "en": "Worksheet: Questions 5 – 6 and troubleshooting"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**5.** Yếu tố gây sai số và cách giảm sai số?",
         "en": "**5.** What causes errors, and how can we reduce them?"
        }
       },
       {
        "ds": [
         {
          "vi": "Gây sai số: dụng cụ đo thời gian, đo quãng đường (độ chia có giới hạn); tia sáng không qua tâm bi; máng rung, không thẳng.",
          "en": "Causes: the instruments for time and distance (limited scale divisions); the beam not through the ball's centre; a shaky or bent ramp."
         },
         {
          "vi": "Giảm sai số: đo nhiều lần, làm cẩn thận, cải tiến bộ thí nghiệm.",
          "en": "To reduce errors: repeat the measurements, work carefully, improve the apparatus."
         }
        ]
       },
       {
        "p": {
         "vi": "**6.** Đo tốc độ trung bình: MODE **A ↔ B**; đo tốc độ tức thời: MODE **A** hoặc **B**.",
         "en": "**6.** Average speed: MODE **A ↔ B**; instantaneous speed: MODE **A** or **B**."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Sự cố",
           "en": "Problem"
          },
          {
           "vi": "Cách xử lí",
           "en": "Fix"
          }
         ],
         "hang": [
          [
           {
            "vi": "Đồng hồ không đếm",
            "en": "The timer does not count"
           },
           {
            "vi": "Kiểm tra dây cổng cắm đúng ổ A/B, MODE đúng, đã bấm RESET",
            "en": "Check the gate cables in A/B, the MODE and RESET"
           }
          ],
          [
           {
            "vi": "Số chỉ cộng dồn",
            "en": "The reading keeps adding up"
           },
           {
            "vi": "Bấm RESET trước mỗi lần đo",
            "en": "Press RESET before each run"
           }
          ],
          [
           {
            "vi": "Thời gian lệch nhiều giữa các lần",
            "en": "Times differ a lot"
           },
           {
            "vi": "Thả bi bằng nam châm điện, siết chặt vít, máng không rung",
            "en": "Release with the magnet, tighten screws, keep the ramp still"
           }
          ],
          [
           {
            "vi": "Thước cặp chỉ khác 0 khi khép kín",
            "en": "The caliper does not read 0 when closed"
           },
           {
            "vi": "Ghi sai số hệ thống và trừ đi",
            "en": "Note the zero error and subtract it"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "**[5.1.NC1a]**",
         "en": "**[5.1.NC1a]**"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "If your timer does not work, check the cables, the mode and the reset button.",
     "Nếu đồng hồ không chạy, kiểm tra dây, chế độ đo và nút đặt lại."
    ],
    [
     "Repeating the measurement reduces random errors.",
     "Đo lặp lại nhiều lần làm giảm sai số ngẫu nhiên."
    ]
   ],
   "hoiGV": [
    [
     "Your three times are 0.777 s, 0.780 s and 0.950 s. What should you do?",
     "Ba lần đo được 0,777 s; 0,780 s và 0,950 s. Em nên làm gì?",
     "Check the set-up and measure again; 0.950 s is probably a mistake (kiểm tra lại và đo lại lần đó)."
    ]
   ],
   "lenh": [
    [
     "Tell me if your timer has a problem.",
     "Báo cho thầy/cô nếu đồng hồ của nhóm gặp sự cố."
    ]
   ],
   "tu": [
    [
     "troubleshooting",
     "/ˈtrʌblʃuːtɪŋ/",
     "xử lí sự cố"
    ],
    [
     "zero error",
     "/ˈzɪərəʊ ˈerə(r)/",
     "sai số điểm 0"
    ],
    [
     "cable",
     "/ˈkeɪbl/",
     "dây nối"
    ]
   ],
   "meo": "Câu 5, 6 theo PowerPoint của thầy (sai số do dụng cụ đo thời gian, đo quãng đường; giảm sai số: đo nhiều lần, cẩn thận, cải tiến bộ thí nghiệm; MODE A ↔ B và MODE B – ở đây ghi “A hoặc B” vì tuỳ cổng nối ổ nào). Bảng xử lí sự cố bổ sung theo năng lực số 5.1.NC1a của Phụ lục I/III."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Lưu và xử lí số liệu bằng bảng tính",
    "en": "Activity: Store and process data in a spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tạo tệp bảng tính, đặt tên rõ ràng: `Lop10A1_Nhom2_Bai6_v1`. Mỗi trang tính một phương án (Bảng 6.1, Bảng 6.2). **[1.3.NC1a]**",
          "en": "Make a spreadsheet file with a clear name: `Class10A1_Group2_L6_v1`. One sheet per method (Table 6.1, Table 6.2). **[1.3.NC1a]**"
         },
         {
          "vi": "Nhập t₁, t₂, t₃ vào B2:B4. Trung bình: `=AVERAGE(B2:B4)`; sai số từng lần: `=ABS($B$5-B2)`.",
          "en": "Type t₁, t₂, t₃ in B2:B4. Mean: `=AVERAGE(B2:B4)`; error of each reading: `=ABS($B$5-B2)`."
         },
         {
          "vi": "Tốc độ: `=0.5/B5`; ghi đơn vị trong tiêu đề cột: t (s), v (m/s).",
          "en": "Speed: `=0.5/B5`; put units in the column headings: t (s), v (m/s)."
         },
         {
          "vi": "Lưu tệp vào thư mục chung của lớp; không sửa số liệu gốc, chỉ thêm phiên bản mới (v2, v3…). **[5.2.NC1b]**",
          "en": "Save the file in the class folder; never change raw data – add a new version (v2, v3…). **[5.2.NC1b]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "",
           "en": ""
          },
          {
           "vi": "A",
           "en": "A"
          },
          {
           "vi": "B",
           "en": "B"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "Lần đo",
            "en": "Reading"
           },
           {
            "vi": "t (s)",
            "en": "t (s)"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,777",
            "en": "0.777"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "0,780",
            "en": "0.780"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "0,776",
            "en": "0.776"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "Trung bình",
            "en": "Mean"
           },
           {
            "vi": "0,778",
            "en": "0.778"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Máy cài tiếng Việt có thể dùng dấu phẩy thập phân và dấu ; trong công thức.",
         "en": "A computer set to Vietnamese may use decimal commas and ; in formulas."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Digital data must be organised. Use clear file names and clear column headings.",
     "Dữ liệu số phải được tổ chức. Đặt tên tệp và tiêu đề cột rõ ràng."
    ],
    [
     "Never change your raw data. Save a new version instead.",
     "Không bao giờ sửa số liệu gốc. Hãy lưu phiên bản mới."
    ]
   ],
   "hoiGV": [
    [
     "Why do we keep the raw data?",
     "Vì sao phải giữ lại số liệu gốc?",
     "To check our work and to be honest (để kiểm tra và trung thực)."
    ]
   ],
   "lenh": [
    [
     "Type your group's data into the spreadsheet.",
     "Nhập số liệu của nhóm vào bảng tính."
    ],
    [
     "Save your file in the class folder.",
     "Lưu tệp vào thư mục của lớp."
    ]
   ],
   "tu": [
    [
     "raw data",
     "/rɔː ˈdeɪtə/",
     "số liệu gốc"
    ],
    [
     "file name",
     "/faɪl neɪm/",
     "tên tệp"
    ],
    [
     "version",
     "/ˈvɜːʃn/",
     "phiên bản"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 1.3.NC1a (tổ chức, lưu trữ, truy xuất dữ liệu từ đồng hồ hiện số) và 5.2.NC1b của Phụ lục I/III, gắn với phẩm chất trung thực khi ghi số liệu. Không có máy tính: kẻ bảng trên giấy, tính bằng máy tính cầm tay; nhập bảng tính ở nhà. Hàm AVERAGE, ABS có trong Excel và Google Trang tính; B5 là ô trung bình."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Hệ thống đo tự động và quy trình AI",
    "en": "Automatic measurement and the AI process"
   },
   "khoi": [
    {
     "hinh": "vl10-bai06/he-thong-do-tu-dong.svg",
     "w": 800,
     "h": 330,
     "alt": "Sơ đồ khối: đầu vào cổng quang bị chắn t = 0,032 s, xử lí v = d/t với d = 0,020 m, đầu ra 0,625 m/s; ba bước thu thập – xử lí – đánh giá",
     "chu": {
      "vi": "Đầu vào → xử lí → đầu ra; giống các bước phát triển một công cụ AI. **[NLc, NLd]**",
      "en": "Input → processing → output; the same steps as building an AI tool. **[NLc, NLd]**"
     }
    },
    {
     "ds": [
      {
       "vi": "**Thu thập dữ liệu:** cổng quang điện (cảm biến) ghi thời điểm tia bị chắn và hết chắn.",
       "en": "**Collect data:** the photogate (a sensor) records when the beam is blocked and unblocked."
      },
      {
       "vi": "**Xử lí:** thuật toán tính t và v = d / t trong vài phần nghìn giây – nhanh và đều hơn tay người.",
       "en": "**Process:** an algorithm calculates t and v = d / t in a few milliseconds – faster and steadier than a human hand."
      },
      {
       "vi": "**Đánh giá:** con người so sánh nhiều lần đo, tính sai số, phát hiện số đo bất thường. Ứng dụng đo tốc độ có AI (ví dụ phân tích video) cũng cần được kiểm tra như vậy.",
       "en": "**Evaluate:** people compare readings, find errors and spot strange values. Speed apps with AI (for example video analysis) need the same checks."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong hệ thống đo bằng cổng quang điện, đâu là dữ liệu đầu vào?",
       "en": "In a photogate system, what is the input data?"
      },
      "chon": [
       {
        "vi": "Thời gian tia hồng ngoại bị chắn",
        "en": "The time the infrared beam is blocked"
       },
       {
        "vi": "Số chỉ tốc độ trên màn hình",
        "en": "The speed on the display"
       },
       {
        "vi": "Công thức v = d / t",
        "en": "The formula v = d / t"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đầu vào là tín hiệu ngắt tia (thời gian chắn); công thức là phần xử lí; số trên màn hình là đầu ra.",
       "en": "The input is the beam signal (blocking time); the formula is the processing; the number on the display is the output."
      }
     }
    }
   ],
   "giang": [
    [
     "Every automatic system has three parts: input, processing and output.",
     "Mọi hệ thống tự động có ba phần: đầu vào, xử lí và đầu ra."
    ],
    [
     "AI tools are built in the same way: collect data, process it, then evaluate the results.",
     "Công cụ AI cũng được xây dựng như vậy: thu thập dữ liệu, xử lí, rồi đánh giá kết quả."
    ],
    [
     "Machines are fast, but people must still check the results.",
     "Máy móc nhanh, nhưng con người vẫn phải kiểm tra kết quả."
    ]
   ],
   "hoiGV": [
    [
     "Why is the photogate more accurate than your hand?",
     "Vì sao cổng quang điện chính xác hơn tay em?",
     "It starts and stops the timer automatically, and the timer reads to 0.001 s; our reaction time is about 0.1–0.3 s (tự động, đọc đến 0,001 s)."
    ]
   ],
   "lenh": [
    [
     "Label the input, processing and output on your report.",
     "Ghi chú đầu vào, xử lí, đầu ra trong báo cáo."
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
     "evaluate",
     "/ɪˈvæljueɪt/",
     "đánh giá"
    ],
    [
     "millisecond",
     "/ˈmɪlisekənd/",
     "mili giây"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (nhận thức sức mạnh của AI trong thu thập, xử lí dữ liệu tốc độ thời gian thực, chính xác cao so với phương pháp truyền thống) và khung 3439 NLc (quy trình thu thập – xử lí – đánh giá), NLd (thành phần hệ thống đo tự động, đầu vào ngắt cổng quang → đầu ra tốc độ hiển thị) của Phụ lục I/III. Số trên hình dùng số liệu Bảng 6.2 (0,020 / 0,032 = 0,625 m/s)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu, luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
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
         "vi": "Đo thời gian bi chắn một cổng quang điện nối với ổ A, chọn MODE nào?",
         "en": "To time the ball blocking the gate in socket A, which MODE?"
        },
        "chon": [
         "A",
         "A ↔ B",
         "A + B",
         "T"
        ],
        "dung": 0,
        "dap": {
         "vi": "MODE A.",
         "en": "MODE A."
        }
       },
       {
        "cau": {
         "vi": "Hai cổng cách nhau 0,40 m, thời gian bi đi giữa hai cổng 0,50 s. Tốc độ trung bình là",
         "en": "The gates are 0.40 m apart; the ball takes 0.50 s between them. The average speed is"
        },
        "chon": [
         "0,80 m/s / 0.80 m/s",
         "1,25 m/s / 1.25 m/s",
         "0,20 m/s / 0.20 m/s",
         "0,90 m/s / 0.90 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v = 0,40 / 0,50 = 0,80 m/s.",
         "en": "v = 0.40 ÷ 0.50 = 0.80 m/s."
        }
       },
       {
        "cau": {
         "vi": "Bi đường kính 2,0 cm chắn cổng trong 0,025 s. Tốc độ tức thời của bi là",
         "en": "A 2.0 cm ball blocks the gate for 0.025 s. Its instantaneous speed is"
        },
        "chon": [
         "0,8 m/s / 0.8 m/s",
         "80 m/s",
         "0,05 m/s / 0.05 m/s",
         "1,25 m/s / 1.25 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v = 0,020 / 0,025 = 0,8 m/s.",
         "en": "v = 0.020 ÷ 0.025 = 0.8 m/s."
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
         "vi": "Ba lần đo: 0,250 s; 0,254 s; 0,252 s. Tính t̄ và Δt̄.",
         "en": "Three readings: 0.250 s, 0.254 s, 0.252 s. Find t̄ and Δt̄."
        },
        "dap": {
         "vi": "t̄ = 0,252 s; Δtᵢ = 0,002; 0,002; 0 → Δt̄ ≈ 0,001 s.",
         "en": "t̄ = 0.252 s; Δtᵢ = 0.002, 0.002, 0 → Δt̄ ≈ 0.001 s."
        }
       },
       {
        "cau": {
         "vi": "Đồng hồ cần rung tạo bao nhiêu chấm trong 1 s? Hai chấm liên tiếp cách nhau bao lâu?",
         "en": "How many dots does a ticker-tape timer make in 1 s? How long between two dots?"
        },
        "dap": {
         "vi": "Khoảng 50 chấm; 0,02 s.",
         "en": "About 50 dots; 0.02 s."
        }
       },
       {
        "cau": {
         "vi": "Nêu hai ưu điểm của đồng hồ hiện số so với bấm giây bằng tay (bằng tiếng Anh được 2 điểm).",
         "en": "Give two advantages of a digital timer over a hand stopwatch."
        },
        "dap": {
         "vi": "Chính xác đến 0,001 s; tự động bắt đầu/dừng nhờ cổng quang, không phụ thuộc phản xạ của tay.",
         "en": "Accurate to 0.001 s; starts and stops automatically with photogates, not with our reaction time."
        }
       },
       {
        "cau": {
         "vi": "Vì sao phải bấm RESET trước mỗi lần đo?",
         "en": "Why do we press RESET before each run?"
        },
        "dap": {
         "vi": "Để số chỉ về 0.000, không cộng dồn thời gian lần trước.",
         "en": "To set the display to 0.000 so the old time is not added."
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
     "We choose box number three, please. (Đội em chọn hộp số 3 ạ – học sinh nói số hộp bằng tiếng Anh.)"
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
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Các hộp ôn MODE, công thức v = s/t, v = d/t, cách tính sai số và đồng hồ cần rung. Số liệu là ví dụ minh hoạ, đã tính lại (0,40/0,50 = 0,80 m/s; 0,020/0,025 = 0,8 m/s; trung bình 0,252 s, Δt̄ = 0,0013 ≈ 0,001 s)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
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
        "digital timer",
        "đồng hồ đo thời gian hiện số"
       ],
       [
        "photogate",
        "cổng quang điện"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "vernier caliper",
        "thước cặp"
       ],
       [
        "ticker-tape timer",
        "đồng hồ cần rung"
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
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What does a photogate do?",
     "Cổng quang điện làm nhiệm vụ gì?",
     "It sends a signal to start or stop the timer when the beam is blocked (gửi tín hiệu cho đồng hồ khi tia bị chắn)."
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
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Mỗi nhóm cử 1 bạn lên ghép; nhóm ghép nhanh và đọc đúng được cộng điểm."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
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
        "vi": "MODE A ↔ B đo thời gian vật đi từ cổng A tới cổng B.",
        "en": "MODE A ↔ B measures the time from gate A to gate B.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Để đo tốc độ tức thời bằng một cổng quang điện, ta dùng quãng đường EF.",
        "en": "To measure the instantaneous speed with one photogate, we use the distance EF.",
        "dung": false,
        "giai": {
         "vi": "Sai. Dùng đường kính viên bi d: v = d / t.",
         "en": "False. Use the ball's diameter d: v = d / t."
        }
       },
       {
        "vi": "Đo nhiều lần rồi lấy trung bình giúp giảm sai số ngẫu nhiên.",
        "en": "Repeating measurements and taking the mean reduces random errors.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Đồng hồ cần rung đánh dấu 2 chấm liên tiếp cách nhau 0,2 s.",
        "en": "A ticker-tape timer makes two dots 0.2 s apart.",
        "dung": false,
        "giai": {
         "vi": "Sai. Cách nhau 0,02 s (50 chấm/s).",
         "en": "False. They are 0.02 s apart (50 dots per second)."
        }
       },
       {
        "vi": "Bấm giây bằng tay luôn chính xác hơn đồng hồ hiện số.",
        "en": "A hand stopwatch is always more accurate than a digital timer.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tay có thời gian phản xạ; đồng hồ hiện số đo đến 0,001 s.",
         "en": "False. Hands have a reaction time; a digital timer reads to 0.001 s."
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
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ (thường bài thực hành không đủ thời gian)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
   },
   "tieu": {
    "vi": "Em đã học – Mẫu báo cáo thực hành",
    "en": "What we learnt – Lab report"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tốc độ trung bình: **v = s / t**, s = EF, MODE A ↔ B. Tốc độ tức thời: **v = d / t**, d là đường kính bi, MODE A hoặc B.",
       "en": "Average speed: **v = s / t**, s = EF, MODE A ↔ B. Instantaneous speed: **v = d / t**, d = the ball's diameter, MODE A or B."
      },
      {
       "vi": "Kết quả viết dạng **v = v̄ ± Δv**, với δv = Δs / s̄ + Δt / t̄.",
       "en": "Write the result as **v = v̄ ± Δv**, with δv = Δs / s̄ + Δt / t̄."
      }
     ]
    },
    {
     "p": {
      "vi": "**Mẫu báo cáo (nộp theo nhóm):**",
      "en": "**Lab report (one per group):**"
     }
    },
    {
     "ds": [
      {
       "vi": "Họ tên các thành viên, lớp, nhóm; mục đích thí nghiệm.",
       "en": "Names, class and group; the aim of the experiment."
      },
      {
       "vi": "Dụng cụ; sơ đồ bố trí thí nghiệm (vẽ tay hoặc vẽ bằng máy).",
       "en": "Apparatus; a diagram of the set-up (by hand or on a computer)."
      },
      {
       "vi": "Bảng 6.1, Bảng 6.2 với số liệu thật của nhóm; tính v̄, Δv; viết kết quả.",
       "en": "Tables 6.1 and 6.2 with your real data; calculate v̄ and Δv; write the results."
      },
      {
       "vi": "Nhận xét: so sánh tốc độ trung bình và tốc độ tức thời; nguyên nhân sai số; so sánh với bấm giây bằng tay.",
       "en": "Comments: compare the average and instantaneous speeds; causes of error; compare with a hand stopwatch."
      },
      {
       "vi": "Tệp bảng tính của nhóm (đặt tên đúng quy ước). Đọc trước Bài 7. Đồ thị độ dịch chuyển – thời gian.",
       "en": "Your group's spreadsheet file (named correctly). Read Lesson 7. Displacement–time graphs."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Let's sum up. We measured two speeds with a digital timer and photogates.",
     "Cùng tổng kết. Chúng ta đã đo hai loại tốc độ bằng đồng hồ hiện số và cổng quang điện."
    ],
    [
     "Please switch off the timer and put the equipment back carefully.",
     "Các em tắt đồng hồ và cất dụng cụ cẩn thận."
    ],
    [
     "Hand in your lab report next lesson. Thank you, class!",
     "Nộp báo cáo thực hành vào buổi sau. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "Which MODE do we use for the average speed?",
     "Đo tốc độ trung bình dùng MODE nào?",
     "A ↔ B."
    ]
   ],
   "lenh": [
    [
     "Switch off the timer and the electromagnet.",
     "Tắt đồng hồ và nam châm điện."
    ],
    [
     "Put the equipment back in the box.",
     "Cất dụng cụ vào hộp."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "hand in",
     "/hænd ɪn/",
     "nộp"
    ]
   ],
   "meo": "Mẫu báo cáo theo yêu cầu bài thực hành (hướng dẫn soạn) và tiến trình PowerPoint (“Báo cáo kết quả thí nghiệm”). Dành 2 phút cuối để các nhóm tắt thiết bị, kiểm tra và trả dụng cụ (phẩm chất trách nhiệm, bảo quản thiết bị – Phụ lục I)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 7. Đồ thị độ dịch chuyển – thời gian.",
      "en": "See you in Lesson 7. Displacement–time graphs."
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
