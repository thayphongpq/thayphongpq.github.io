/* Bài giảng song ngữ – Bài 6. Thực hành: Đo tốc độ của vật chuyển động – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai06.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: a = (5/7)·9,78·sinα. α = 10°: a ≈ 1,21 m/s²; xA = 0,20 m, xB = 0,60 m: t_AB ≈ 0,420 s, v_tb ≈ 0,95 m/s; Mode B: t ≈ 0,0166 s, v_B = d/t ≈ 1,21 m/s (lí thuyết √(2a·0,6) ≈ 1,21 m/s). α = 15°: t_AB ≈ 0,344 s, v_tb ≈ 1,16 m/s, v_B ≈ 1,47 m/s. α = 20°: v_B ≈ 1,69 m/s. AI sai: tốc độ tại B = AB/t_AB.
   Bài cũ vl10-bai06 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai06-moi",
 "tomTat": "../#/bai/bai-6-thuc-hanh-do-toc-do-cua-vat-chuyen-dong",
 "tieuDe": {
  "vi": "Bài 6. Thực hành: Đo tốc độ của vật chuyển động (khung Góc Lý Tin)",
  "en": "Lesson 6. Practical: Measuring the speed of a moving object (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 5 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Bộ thí nghiệm của trường: máng nghiêng, viên bi thép, hai cổng quang, đồng hồ hiện số, thước cặp.",
     "en": "The school kit: a sloping track, a steel ball, two light gates, a digital timer and a vernier caliper."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Giới thiệu dụng cụ đo tốc độ qua video thật; dự đoán.",
     "en": "Introduce the speed kit through a real video; predict."
    },
    "noiDung": {
     "vi": "Video thực hành đo tốc độ (Bài 6); câu dự đoán.",
     "en": "Speed practical video (Lesson 6); prediction question."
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
     "vi": "Đo t_AB và t_B với ba góc nghiêng, mỗi lần 3 lần đo.",
     "en": "Measure t_AB and t_B at three slopes, three readings each."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-do-toc-do; bảng số liệu.",
     "en": "Simulation vl10-do-toc-do; data table."
    },
    "sanPham": {
     "vi": "Bảng α, chế độ, s, t, v.",
     "en": "A table of α, mode, s, t, v."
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
     "vi": "Tính v_tb = s/t, v_B = d/t; tính trung bình và sai số.",
     "en": "Work out v_avg = s/t and v_B = d/t; find means and errors."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm AVERAGE.",
     "en": "Spreadsheet, AVERAGE function."
    },
    "sanPham": {
     "vi": "Kết quả có sai số.",
     "en": "Results with errors."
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
     "vi": "Kiến thức: đo tốc độ của vật chuyển động",
     "en": "Explain: measuring the speed of a moving object"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cách đo tốc độ trung bình, tức thời song ngữ.",
     "en": "Explain how to measure average and instantaneous speed in both languages."
    },
    "noiDung": {
     "vi": "v = s/t; v_tức thời ≈ d/Δt khi d rất nhỏ.",
     "en": "v = s/t; v_instant ≈ d/Δt when d is very small."
    },
    "sanPham": {
     "vi": "Vở ghi, báo cáo thực hành.",
     "en": "Notes and practical report."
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
     "vi": "Phản biện lời giải AI lấy tốc độ trung bình làm tốc độ tức thời.",
     "en": "Question an AI solution that takes average speed as instantaneous speed."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đo.",
     "en": "The mistake shown with readings."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào camera tốc độ; củng cố từ vựng.",
     "en": "Practise and apply to speed cameras; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ giao thông, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, traffic example, card game, exit ticket."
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Thí nghiệm thật đo tốc độ bằng cổng quang → đo thời gian bi lăn qua hai cổng và chắn một cổng trên mô phỏng → tự tính tốc độ trung bình và tốc độ tức thời → kiểm chứng, phản biện cùng AI",
      "en": "A real practical measuring speed with light gates → time a rolling ball between two gates and through one gate on the simulation → work out average and instantaneous speed yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết (90 phút)",
      "en": "Time: 2 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. A speed camera catches a car in a fraction of a second. How can it know the speed so quickly?",
     "Chào cả lớp. Camera bắn tốc độ chỉ chụp trong tích tắc. Làm sao biết ngay tốc độ xe?"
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
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-do-toc-do (bi đường kính 2 cm lăn trên máng nghiêng 5–20°, a = (5/7)g·sinα; hai cổng quang A, B; Mode A↔B đo thời gian từ A đến B, Mode B đo thời gian bi chắn cổng B; số đo có sai số nhỏ). Bài cũ (vl10-bai06) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các dụng cụ đo tốc độ: cổng quang, đồng hồ hiện số và các chế độ đo.",
       "en": "**Recognise** the equipment for measuring speed: light gates, a digital timer and its modes."
      },
      {
       "vi": "**Đo thời gian và tính tốc độ trên mô phỏng**, xử lí sai số bằng bảng tính.",
       "en": "**Measure times and work out speeds on the simulation**, handling errors in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** cách đo tốc độ trung bình v = s/t và tốc độ tức thời v ≈ d/Δt.",
       "en": "**Explain how to measure average speed v = s/t and instantaneous speed v ≈ d/Δt in Vietnamese and in English**."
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
         "vi": "Xem thí nghiệm đo tốc độ thật; dự đoán",
         "en": "Watch a real speed practical; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo t ở hai chế độ trên mô phỏng",
         "en": "Measure t in two modes on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: v và sai số",
         "en": "Spreadsheet: v and its error"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tốc độ trung bình, tức thời song ngữ",
         "en": "Average and instantaneous speed in two languages"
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
         "vi": "Đề có lời giải trên trang, camera tốc độ",
         "en": "Practice test with solutions on the site, speed cameras"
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
         "vi": "digital timer",
         "en": "digital timer"
        },
        {
         "vi": "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
         "en": "/ˈdɪdʒɪtl ˈtaɪmə(r)/"
        },
        {
         "vi": "đồng hồ đo thời gian hiện số",
         "en": "đồng hồ đo thời gian hiện số"
        }
       ],
       [
        {
         "vi": "photogate",
         "en": "photogate"
        },
        {
         "vi": "/ˈfəʊtəʊɡeɪt/",
         "en": "/ˈfəʊtəʊɡeɪt/"
        },
        {
         "vi": "cổng quang điện",
         "en": "cổng quang điện"
        }
       ],
       [
        {
         "vi": "mode",
         "en": "mode"
        },
        {
         "vi": "/məʊd/",
         "en": "/məʊd/"
        },
        {
         "vi": "chế độ (đo)",
         "en": "chế độ (đo)"
        }
       ],
       [
        {
         "vi": "reset",
         "en": "reset"
        },
        {
         "vi": "/ˌriːˈset/",
         "en": "/ˌriːˈset/"
        },
        {
         "vi": "đặt lại (nút RESET)",
         "en": "đặt lại (nút RESET)"
        }
       ],
       [
        {
         "vi": "electromagnet",
         "en": "electromagnet"
        },
        {
         "vi": "/ɪˌlektrəʊˈmæɡnət/",
         "en": "/ɪˌlektrəʊˈmæɡnət/"
        },
        {
         "vi": "nam châm điện",
         "en": "nam châm điện"
        }
       ],
       [
        {
         "vi": "vernier caliper",
         "en": "vernier caliper"
        },
        {
         "vi": "/ˈvɜːniə ˈkælɪpə(r)/",
         "en": "/ˈvɜːniə ˈkælɪpə(r)/"
        },
        {
         "vi": "thước cặp",
         "en": "thước cặp"
        }
       ],
       [
        {
         "vi": "ticker-tape timer",
         "en": "ticker-tape timer"
        },
        {
         "vi": "/ˈtɪkə teɪp ˈtaɪmə(r)/",
         "en": "/ˈtɪkə teɪp ˈtaɪmə(r)/"
        },
        {
         "vi": "đồng hồ cần rung",
         "en": "đồng hồ cần rung"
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
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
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
    ],
    [
     "mode",
     "/məʊd/",
     "chế độ (đo)"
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
    "vi": "Thí nghiệm thật: đo tốc độ bằng cổng quang",
    "en": "Real practical: measuring speed with light gates"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành đo tốc độ của vật chuyển động – Bài 6, Vật lí 10",
       "en": "Measuring the speed of a moving object – Lesson 6, Physics 10"
      },
      "yt": "kKk7R-KNwKI",
      "nguon": "YouTube – kênh Học Vật Lý với thầy Khiêm, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Viên bi lăn trên máng nghiêng qua hai cổng quang nối với đồng hồ hiện số.",
        "en": "A ball rolls down a slope through two light gates connected to a digital timer."
       },
       {
        "vi": "Chú ý cách chọn chế độ đo trên đồng hồ.",
        "en": "Notice how the timer mode is chosen."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cổng quang điện dùng để",
       "en": "A light gate is used to"
      },
      "chon": [
       {
        "vi": "bắt đầu hoặc dừng đồng hồ khi vật chắn tia sáng.",
        "en": "start or stop the timer when the object blocks the beam."
       },
       {
        "vi": "đo khối lượng vật.",
        "en": "measure the object's mass."
       },
       {
        "vi": "đẩy viên bi.",
        "en": "push the ball."
       },
       {
        "vi": "chiếu sáng phòng thí nghiệm.",
        "en": "light the lab."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đồng hồ hiện số đo thời gian chính xác tới 0,001 s.",
       "en": "The digital timer measures to 0.001 s."
      }
     }
    }
   ],
   "giang": [
    [
     "The light gate starts and stops the timer.",
     "Cổng quang bật và tắt đồng hồ."
    ]
   ],
   "meo": "Nếu trường có bộ thí nghiệm, cho học sinh làm thật song song với mô phỏng."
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
      "vi": "Bi lăn nhanh dần từ A đến B. Tốc độ tại B so với tốc độ trung bình trên đoạn AB thì",
      "en": "The ball speeds up from A to B. Its speed at B compared with its average speed over AB is"
     }
    },
    {
     "ds": [
      {
       "vi": "A. nhỏ hơn.",
       "en": "A. smaller."
      },
      {
       "vi": "B. bằng nhau.",
       "en": "B. the same."
      },
      {
       "vi": "C. lớn hơn.",
       "en": "C. larger."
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
   "meo": "Đáp án C."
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
       "vi": "Đo tốc độ bằng cổng quang (mô phỏng của Góc Lý Tin)",
       "en": "Measuring speed with light gates (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-do-toc-do.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
    }
   ],
   "giang": [
    [
     "Mode A to B measures the average speed.",
     "Chế độ A↔B đo tốc độ trung bình."
    ]
   ],
   "lenh": [
    [
     "Which mode gives the speed at gate B?",
     "Chế độ nào cho tốc độ tại cổng B?"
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
        "vi": "α",
        "en": "α"
       },
       {
        "vi": "t_AB (s)",
        "en": "t_AB (s)"
       },
       {
        "vi": "v_tb = 0,40/t_AB (m/s)",
        "en": "v_avg = 0.40/t_AB (m/s)"
       },
       {
        "vi": "t_B (s)",
        "en": "t_B (s)"
       },
       {
        "vi": "v_B = 0,02/t_B (m/s)",
        "en": "v_B = 0.02/t_B (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "10°",
         "en": "10°"
        },
        {
         "vi": "0,420",
         "en": "0.420"
        },
        {
         "vi": "0,95",
         "en": "0.95"
        },
        {
         "vi": "0,0166",
         "en": "0.0166"
        },
        {
         "vi": "1,21",
         "en": "1.21"
        }
       ],
       [
        {
         "vi": "15°",
         "en": "15°"
        },
        {
         "vi": "0,344",
         "en": "0.344"
        },
        {
         "vi": "1,16",
         "en": "1.16"
        },
        {
         "vi": "0,0136",
         "en": "0.0136"
        },
        {
         "vi": "1,47",
         "en": "1.47"
        }
       ],
       [
        {
         "vi": "20°",
         "en": "20°"
        },
        {
         "vi": "0,300",
         "en": "0.300"
        },
        {
         "vi": "1,33",
         "en": "1.33"
        },
        {
         "vi": "0,0118",
         "en": "0.0118"
        },
        {
         "vi": "1,69",
         "en": "1.69"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The speed at B is larger than the average speed.",
     "Tốc độ tại B lớn hơn tốc độ trung bình."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính tốc độ và sai số bằng bảng tính",
    "en": "Work out speed and error in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Với mỗi góc, tính t̄ của 3 lần đo và Δt (như Bài 3).",
       "en": "For each angle, work out the mean of 3 readings and Δt (as in Lesson 3)."
      },
      {
       "vi": "v = s/t̄; sai số tỉ đối δv = δs + δt.",
       "en": "v = s/t̄; percentage error δv = δs + δt."
      },
      {
       "vi": "Ghi kết quả v = v̄ ± Δv cho tốc độ tại B ở góc 10°.",
       "en": "Write v = v̄ ± Δv for the speed at B at 10°."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: v_B ≈ 1,21 ± 0,04 m/s ở 10° (sai số tỉ đối khoảng 3 %, chủ yếu do thời gian chắn rất ngắn).",
      "en": "Sample result: v_B ≈ 1.21 ± 0.04 m/s at 10° (about 3% error, mainly from the very short blocking time)."
     }
    }
   ],
   "giang": [
    [
     "A very short time gives a large percentage error.",
     "Thời gian rất ngắn cho sai số tỉ đối lớn."
    ]
   ],
   "meo": "Năng lực số: công thức sai số tỉ đối. Số ± là ước lượng mẫu, phụ thuộc sai số học sinh đo được."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đo tốc độ trung bình và tức thời",
    "en": "Measuring average and instantaneous speed"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tốc độ là đại lượng đo gián tiếp: đo quãng đường s và thời gian t, rồi tính v = s/t.",
       "en": "Speed is measured indirectly: measure distance s and time t, then work out v = s/t."
      },
      {
       "vi": "Tốc độ trung bình trên đoạn AB: v_tb = AB/t_AB (chế độ A↔B).",
       "en": "Average speed over AB: v_avg = AB/t_AB (mode A↔B)."
      },
      {
       "vi": "Tốc độ tức thời tại B: v ≈ d/Δt, d là bề rộng vật chắn (đường kính bi), Δt là thời gian chắn cổng (chế độ B). d càng nhỏ, kết quả càng gần tốc độ tức thời.",
       "en": "Instantaneous speed at B: v ≈ d/Δt, where d is the width of the object (ball diameter) and Δt the blocking time (mode B). The smaller d, the closer to the instantaneous speed."
      }
     ]
    }
   ],
   "giang": [
    [
     "A narrow object gives a better instantaneous speed.",
     "Vật chắn hẹp cho tốc độ tức thời chính xác hơn."
    ]
   ],
   "lenh": [
    [
     "Explain how a light gate measures instantaneous speed.",
     "Giải thích cách cổng quang đo tốc độ tức thời."
    ]
   ],
   "tu": [
    [
     "instantaneous speed",
     "/ˌɪnstənˈteɪniəs spiːd/",
     "tốc độ tức thời"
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
      "vi": "Một xe có tấm chắn rộng 5,0 cm đi qua cổng quang trong 0,025 s. Tính tốc độ tức thời của xe.",
      "en": "A trolley with a 5.0 cm card passes a light gate in 0.025 s. Find its instantaneous speed."
     }
    },
    {
     "ds": [
      {
       "vi": "v = d/Δt = 0,050/0,025 = 2,0 m/s.",
       "en": "v = d/Δt = 0.050/0.025 = 2.0 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Convert centimetres to metres.",
     "Đổi xentimét ra mét."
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
      "vi": "Đề: bi lăn từ A đến B (AB = 0,40 m) mất 0,420 s. Tìm tốc độ của bi tại B. Chatbot: “v_B = AB/t = 0,40/0,420 ≈ 0,95 m/s.”",
      "en": "Problem: a ball rolls from A to B (AB = 0.40 m) in 0.420 s. Find its speed at B. A chatbot: “v_B = AB/t = 0.40/0.420 ≈ 0.95 m/s.”"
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
        "vi": "Đó là tốc độ trung bình trên AB; bi nhanh dần nên tốc độ tại B lớn hơn, cần đo ở chế độ B: ≈ 1,21 m/s.",
        "en": "That is the average speed over AB; the ball speeds up, so its speed at B is larger and needs mode B: ≈ 1.21 m/s."
       },
       {
        "vi": "Phải nhân thay vì chia.",
        "en": "It should multiply instead of divide."
       },
       {
        "vi": "Sai đơn vị.",
        "en": "Wrong unit."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mode B trên mô phỏng: t ≈ 0,0166 s, v = 0,02/0,0166 ≈ 1,21 m/s.",
       "en": "Mode B on the simulation: t ≈ 0.0166 s, v = 0.02/0.0166 ≈ 1.21 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Average speed is not the same as speed at a point.",
     "Tốc độ trung bình khác tốc độ tại một điểm."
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
       "vi": "Bi đường kính 2 cm chắn cổng quang trong 0,010 s. Tốc độ tức thời của bi là",
       "en": "A 2 cm ball blocks a light gate for 0.010 s. Its instantaneous speed is"
      },
      "chon": [
       {
        "vi": "2 m/s.",
        "en": "2 m/s."
       },
       {
        "vi": "0,2 m/s.",
        "en": "0.2 m/s."
       },
       {
        "vi": "20 m/s.",
        "en": "20 m/s."
       },
       {
        "vi": "0,02 m/s.",
        "en": "0.02 m/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 0,02/0,010 = 2 m/s.",
       "en": "v = 0.02/0.010 = 2 m/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 6 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 6 practice test with solutions on Góc Lý Tin."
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
    "vi": "Đo tốc độ trong giao thông",
    "en": "Measuring speed on the road"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Camera phạt nguội dùng hai vạch cảm biến hoặc radar để tính tốc độ xe.",
       "en": "Traffic cameras use two sensor lines or radar to work out a vehicle's speed."
      },
      {
       "vi": "Đo tốc độ trung bình theo đoạn: đo thời gian xe đi giữa hai trạm cách xa nhau.",
       "en": "Average-speed checks time a vehicle between two distant points."
      },
      {
       "vi": "Đồng hồ tốc độ trên xe chỉ tốc độ tức thời.",
       "en": "A vehicle's speedometer shows instantaneous speed."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đo tốc độ trung bình theo đoạn khó lách luật hơn camera một điểm?",
      "en": "Discuss: why are average-speed checks harder to cheat than single-point cameras?"
     }
    }
   ],
   "giang": [
    [
     "A speedometer shows your speed right now.",
     "Đồng hồ tốc độ cho biết tốc độ ngay lúc này."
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
        "indirect measurement",
        "phép đo gián tiếp"
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số"
       ],
       [
        "photogate",
        "cổng quang điện"
       ],
       [
        "mode",
        "chế độ (đo)"
       ],
       [
        "reset",
        "đặt lại (nút RESET)"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "vernier caliper",
        "thước cặp"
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
       "vi": "Viết công thức tính tốc độ tức thời bằng cổng quang, đọc bằng tiếng Anh.",
       "en": "Write how a light gate gives instantaneous speed and read it in English."
      },
      {
       "vi": "Chế độ A↔B đo đại lượng nào?",
       "en": "What does mode A↔B measure?"
      },
      {
       "vi": "s = 0,5 m, t = 0,25 s. Tính tốc độ trung bình.",
       "en": "s = 0.5 m, t = 0.25 s. Find the average speed."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: v = 2 m/s.",
      "en": "Answer to question 3: v = 2 m/s."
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
      "vi": "Bài sau: đồ thị độ dịch chuyển – thời gian. Về nhà hoàn thành báo cáo thực hành và đề tự luyện Bài 6 trên Góc Lý Tin.",
      "en": "Next lesson: displacement–time graphs. At home, finish the practical report and the Lesson 6 practice test on Góc Lý Tin."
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
