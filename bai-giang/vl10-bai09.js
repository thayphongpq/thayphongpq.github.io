/* Bài giảng song ngữ – Vật lí 10 – Bài 9. Chuyển động thẳng biến đổi đều
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 9 Chuyen dong thang bien doi deu.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     mọi đề bài lấy đúng chữ trong PowerPoint, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 8;
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI (mô hình AI dự báo vị trí, vận tốc); khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-chuyen-dong-bien-doi-deu.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b08-nhanh-cham-dan.svg (chiều của a⃗ và v⃗), ../bai/hinh/vl10-b09-do-thi-v-t.svg;
   hình mới tự vẽ trong thư mục vl10-bai09/ (vẽ lại Hình 9.1, 9.2, 9.3b, 9.4, 9.5 của SGK theo số liệu/lời giải trong
   PowerPoint – sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình mở bài (ô tô và vận động viên, PHT số 1 Câu 3): hình và số liệu bị mất (PowerPoint chỉ còn "10 km/h = 25/9 m/s")
     → slide dùng SỐ LIỆU MINH HOẠ (ô tô tăng 10 km/h mỗi giây; người chạy giảm 1 m/s mỗi giây).
   - Hình 9.2 (bạn đi trong siêu thị): giá trị vận tốc (1 m/s; −0,5 m/s) là MINH HOẠ, vẽ khớp với lời mô tả trong PowerPoint.
   - Hình 9.4: PowerPoint ghi "từ giây 4 đến 6: tăng tốc với vận tốc −2 m/s; 6–9 s: đều với −2 m/s" nhưng lại tính
     d₃ = −4·3 = −12 m. Slide dùng v = −4 m/s cho 6–9 s (khớp d₃ = −12 m và đồ thị là một đoạn thẳng từ 0 đến 6 s,
     a = −2 m/s²). Thầy/cô đối chiếu Hình 9.4 SGK.
   - Hình 9.5 (chó con): mô tả trong PowerPoint có chỗ gõ nhầm ("từ giây 4 đến giây 8 dừng lại", "a = (0−3)/(7−4) = 2/2");
     slide sửa theo đồ thị: 7–8 s đứng yên, a = −1 m/s².
   - Trò khởi động: PowerPoint là trò "Đào vàng"; ở đây chuyển thành Hộp quà 6 hộp (4 câu của PowerPoint + 2 hộp vàng).
   - Số liệu đo vị trí xe trong hoạt động AI dự báo (slide 18) là SỐ LIỆU MINH HOẠ.
   Rà soát 13/12/2026: đối chiếu lời giải SGK (vietjack.com): Hình 9.3b (4 → 16 m/s trong 6 s, 60 m), Hình 9.4 (8 → 0 → −4 m/s;
     16 m, −4 m, −12 m; −2 m/s²), Hình 9.5 chó con (2; 6; 10,5 m; sau 10 s s = 12 m, d = 9 m), Bài 2 trang 43 (−2,5 m/s²; 4 s; 5 m/s)
     – khớp slide. Sửa: “size” → “magnitude” (3 chỗ); nhiệm vụ về nhà ghi nhầm “bài tập trang 43 SGK (bảng vận động viên xe đạp,
     đồ thị xe máy)” – trang 43 chỉ có Bài 1 chó con, Bài 2 xe đạp qua vạch đích → sửa lại; meo slide 14 ghi đã đối chiếu SGK.
     Hình: rút gọn tiêu đề sieu-thi.svg (tràn khung); thêm vl10-bai09/o-to-van-dong-vien.svg (slide 6, v – t ô tô và vận động viên).
     Thêm slide 15 (thí nghiệm, them): mô phỏng Walter Fendt “Motion with constant acceleration” + video Bruce Yeany kjx0vECLxgg
     (máng lăn có chuông của Galilei); slide sau lùi 1 số (tổng 23 slide). Chỉnh phut slide 5 (6→7), 20 (3→4) để mỗi tiết đủ 45 phút.
     Thêm khbd 8 hoạt động. Thầy xem lại: số liệu PHT số 1 (ô tô, vận động viên) và Hình 9.2 (siêu thị) vẫn là minh hoạ – hình SGK
     không có số trong lời giải trên mạng; bảng vận tốc xe đạp ở slide 20 theo PowerPoint (không phải bài tập SGK trang 43).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (22'), HĐ2.2. (16'), HĐ2.3. (14'), HĐ3. (21'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai09",
 "tomTat": "../#/bai/bai-9-chuyen-dong-thang-bien-doi-deu",
 "tieuDe": {
  "vi": "Bài 9. Chuyển động thẳng biến đổi đều",
  "en": "Lesson 9. Uniformly accelerated linear motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 8 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho phần tìm kiếm, mô phỏng Walter Fendt và video máng lăn Galilei (slide 11, 15).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the search task, the Walter Fendt simulation and the Galileo ramp video (slides 11, 15)."
    },
    {
     "vi": "Phiếu học tập số 1 – 6 (in theo slide 6, 8, 9, 10, 12, 13, 14); bảng phụ vẽ sẵn lưới ô vuông để vẽ đồ thị v – t.",
     "en": "Worksheets 1 – 6 (from slides 6, 8, 9, 10, 12, 13, 14); a squared board for v–t graphs."
    },
    {
     "vi": "Nếu trường có: máng nghiêng, viên bi, thước, đồng hồ bấm giây (bộ thí nghiệm Vật lí 10) để làm lại thí nghiệm Galilei.",
     "en": "If available: a ramp, a marble, a ruler and a stopwatch (Physics 10 kit) to repeat Galileo's experiment."
    },
    {
     "vi": "Tệp bảng tính mẫu cho hoạt động mô hình dự báo (slide 18); thẻ ✔/✘.",
     "en": "A template spreadsheet for the prediction model (slide 18); ✔/✘ cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, giấy kẻ ô, thước, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, graph paper, ruler, calculator."
    },
    {
     "vi": "Ôn Bài 8 (gia tốc, a·v, đổi đơn vị); mỗi nhóm một điện thoại hoặc máy tính có mạng (tìm kiếm, bảng tính, sơ đồ tư duy số) nếu có.",
     "en": "Review Lesson 8 (acceleration, a·v, units); one phone or computer with Internet per group (search, spreadsheet, digital mind map) if available."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “Master of Motion – The Physics of Road Safety” (Project 1: quãng đường dừng xe, đồ thị v – t, các công thức của chuyển động). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1: stopping distance, v–t graphs, equations of motion). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 5, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "uniformly accelerated motion",
     "am": "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/",
     "nghia": "chuyển động thẳng biến đổi đều",
     "cau": "In uniformly accelerated motion, the magnitude of the velocity increases or decreases uniformly with time."
    },
    {
     "tu": "initial velocity",
     "am": "/ɪˈnɪʃl vəˈlɒsəti/",
     "nghia": "vận tốc ban đầu",
     "cau": "The initial velocity of the ball as it leaves the thrower's hand is 10 m/s."
    },
    {
     "tu": "equations of motion",
     "am": "/ɪˈkweɪʒnz əv ˈməʊʃn/",
     "nghia": "các công thức của chuyển động",
     "cau": "The equations of motion allow us to solve problems involving objects moving with constant acceleration."
    },
    {
     "tu": "velocity–time graph (v–t graph)",
     "am": "/vəˈlɒsəti taɪm ɡrɑːf/",
     "nghia": "đồ thị vận tốc – thời gian",
     "cau": "Plot the velocity–time graph for the cart's motion."
    },
    {
     "tu": "segment (of a graph)",
     "am": "/ˈseɡmənt/",
     "nghia": "đoạn (trên đồ thị)",
     "cau": "Describe the motion represented by each segment of the graph."
    },
    {
     "tu": "area under the graph",
     "am": "/ˈeəriə ˈʌndə ðə ɡrɑːf/",
     "nghia": "diện tích dưới đồ thị",
     "cau": "The area under the graph of velocity against time represents the displacement of the object."
    },
    {
     "tu": "trapezium",
     "am": "/trəˈpiːziəm/",
     "nghia": "hình thang",
     "cau": "The area of the trapezium under the velocity–time graph gives the displacement during that time interval."
    },
    {
     "tu": "derive (a formula)",
     "am": "/dɪˈraɪv/",
     "nghia": "suy ra / chứng minh (công thức)",
     "cau": "Derive an expression for the object's final velocity."
    },
    {
     "tu": "rearrange (an equation)",
     "am": "/ˌriːəˈreɪndʒ/",
     "nghia": "biến đổi (phương trình)",
     "cau": "Rearrange the equation so that acceleration is the subject."
    },
    {
     "tu": "come to rest / stop",
     "am": "/kʌm tə rest/ · /stɒp/",
     "nghia": "dừng lại",
     "cau": "Calculate the time taken for the car to come to rest after the brakes are applied."
    },
    {
     "tu": "time interval",
     "am": "/taɪm ˈɪntəvl/",
     "nghia": "khoảng thời gian",
     "cau": "The velocity is measured at equal time intervals."
    },
    {
     "tu": "constant acceleration",
     "am": "/ˈkɒnstənt əkˌseləˈreɪʃn/",
     "nghia": "gia tốc không đổi",
     "cau": "An object moving with constant acceleration has equal changes in velocity in equal time intervals."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chuyển động từ đồ thị v – t",
       "en": "Describing motion from a v–t graph"
      },
      "mau": [
       "From 0 to 2 s, the toy car speeds up uniformly from rest.",
       "From 4 s to 7 s, the toy car slows down uniformly until it comes to rest."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The acceleration is … metres per second squared.",
       "The displacement equals the area of the trapezium, which is … metres."
      ]
     },
     {
      "chucNang": {
       "vi": "Chọn và giải thích công thức",
       "en": "Choosing an equation and explaining why"
      },
      "mau": [
       "We use v squared minus v nought squared equals two a d because we do not know the time.",
       "We rearrange the equation so that a is the subject."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, lập luận",
       "en": "Comparing and reasoning"
      },
      "mau": [
       "If the speed is doubled, the braking distance is four times as long.",
       "The aircraft with a greater acceleration needs a shorter runway because d = v²/(2a)."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi mô tả từng đoạn của đồ thị v – t (PHT số 4), trình bày phần chứng minh công thức, nêu tham số của mô hình dự báo, mô tả đồ thị xe đạp và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they describe each segment of a v–t graph (Worksheet 4), present the derivation of the equations, report the parameters of the prediction model, describe the cyclist's graph and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Chuyển động thẳng biến đổi đều: a không đổi; v = v₀ + at; đồ thị v – t là đường thẳng, độ dốc = a; d = v₀t + ½at² = diện tích dưới đồ thị v – t; v² − v₀² = 2ad; x = x₀ + v₀t + ½at².",
     "en": "Uniformly accelerated linear motion: constant a; v = v₀ + at; the v–t graph is a straight line with gradient a; d = v₀t + ½at² = the area under the v–t graph; v² − v₀² = 2ad; x = x₀ + v₀t + ½at²."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả từng đoạn đồ thị, nêu kết quả có đơn vị, giải thích vì sao chọn công thức.",
     "en": "Use the key words and the sentence frames in b) to describe each segment of a graph, give results with units and explain the choice of an equation."
    },
    "cognition": {
     "vi": "Đọc và vẽ đồ thị v – t, tính diện tích hình thang, suy ra và biến đổi công thức, chọn công thức phù hợp, kiểm thử mô hình dự báo với số liệu.",
     "en": "Read and plot v–t graphs, calculate the area of a trapezium, derive and rearrange equations, choose a suitable equation and test a prediction model against data."
    },
    "culture": {
     "vi": "An toàn giao thông (quãng đường dừng xe tăng nhanh theo tốc độ); đường băng sân bay; thí nghiệm máng nghiêng của Galilei.",
     "en": "Road safety (stopping distance grows quickly with speed); airport runways; Galileo's inclined-plane experiment."
    }
   },
   "phieu": {
    "tomTat": [
     "Uniformly accelerated motion is motion in a straight line with constant acceleration.",
     "The velocity–time graph for uniformly accelerated motion is a straight line. The gradient of a v–t graph gives the acceleration. The area under a v–t graph gives the displacement.",
     "Equations of motion: v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad."
    ],
    "viDu": {
     "de": "The velocity–time graph of a toy car travelling in a straight line joins these points with straight lines: (0 s, 0 m/s), (2 s, 4 m/s), (4 s, 4 m/s), (7 s, 0 m/s). (a) Describe the motion of the toy car during each section. (b) Calculate the acceleration during the first section (0–2 s) and the last section (4–7 s).",
     "buoc": [
      "Step 1 – Identify the known values and describe the motion: 0–2 s: the car speeds up uniformly from rest, v₀ = 0, v = 4 m/s, Δt = 2 s; 2–4 s: constant velocity of 4 m/s; 4–7 s: the car slows down uniformly until it comes to rest, v₀ = 4 m/s, v = 0, Δt = 3 s.",
      "Step 2 – Write the formula: a = (v − v₀)/Δt.",
      "Step 3 – Substitute and conclude: 0–2 s: a = (4 − 0)/2 = 2.0 m/s²; 4–7 s: a = (0 − 4)/3 ≈ −1.33 m/s² (negative: opposite to the velocity, so the car slows down)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which quantity is given by the area under a velocity–time graph?",
      "chon": [
       "Acceleration",
       "Displacement",
       "Velocity",
       "Time"
      ],
      "dung": 1,
      "dap": "B. The area under a v–t graph gives the displacement; the gradient gives the acceleration."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "trapezium",
        "hình thang"
       ],
       [
        "initial velocity",
        "vận tốc ban đầu"
       ],
       [
        "come to rest",
        "dừng lại"
       ],
       [
        "time interval",
        "khoảng thời gian"
       ]
      ],
      "dap": "1 – hình thang; 2 – vận tốc ban đầu; 3 – dừng lại; 4 – khoảng thời gian."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The ______ of a velocity–time graph gives the acceleration. The area of the ______ under the velocity–time graph gives the displacement during that time interval.",
      "dap": "gradient (slope); trapezium."
     },
     {
      "loai": "dungSai",
      "de": "A car starts from rest and accelerates uniformly at 2 m/s² for 5 s along a straight road.",
      "y": [
       {
        "en": "The velocity of the car after 5 s is 10 m/s.",
        "dung": true
       },
       {
        "en": "The displacement of the car in 5 s is 50 m.",
        "dung": false
       },
       {
        "en": "The velocity–time graph of the car is a straight line through the origin.",
        "dung": true
       },
       {
        "en": "The car travels 2 m in every second.",
        "dung": false
       }
      ],
      "dap": "a True: v = 0 + 2 × 5 = 10 m/s. b False: d = ½ × 2 × 5² = 25 m. c True: v = 2t, a straight line through the origin. d False: the velocity increases by 2 m/s every second; the distance travelled in each second increases (1 m, 3 m, 5 m, …)."
     },
     {
      "loai": "tinh",
      "de": "A cyclist crosses the finish line at 10 m/s and then slows down uniformly, travelling a further 20 m before coming to rest. (a) Calculate the cyclist's acceleration. (b) Calculate the time taken for the cyclist to come to rest. (c) Calculate the cyclist's average velocity while slowing down.",
      "dap": "(a) v² − v₀² = 2ad → a = (0 − 10²)/(2 × 20) = −2.5 m/s². (b) t = (v − v₀)/a = (0 − 10)/(−2.5) = 4 s. (c) v_avg = d/t = 20/4 = 5 m/s (= (10 + 0)/2)."
     },
     {
      "loai": "tinh",
      "de": "The velocity–time graph of a remote-controlled racing car moving in a straight line joins these points with straight lines: (0 s, 0 m/s), (4 s, 6 m/s), (12 s, 6 m/s), (28 s, −2 m/s). (a) Describe the motion during each section. (b) Calculate the acceleration during the intervals 0–4 s and 12–28 s. (c) Explain what the negative velocity between 24 s and 28 s indicates about the motion.",
      "dap": "(a) 0–4 s: speeds up uniformly from rest; 4–12 s: constant velocity of 6 m/s; 12–24 s: slows down uniformly and comes to rest at 24 s; 24–28 s: speeds up uniformly in the opposite direction. (b) a = (6 − 0)/4 = 1.5 m/s²; a = (−2 − 6)/(28 − 12) = −0.5 m/s². (c) The car has changed direction: it moves backwards (in the negative direction), and its speed increases from 0 to 2 m/s."
     },
     {
      "loai": "giaiThich",
      "de": "An airport is redesigning a runway for a new type of aircraft. The aircraft starts from rest and must reach the same take-off speed before leaving the ground. Explain why an aircraft with a greater constant acceleration requires a shorter runway than one with a smaller constant acceleration.",
      "dap": "From v² − v₀² = 2ad with v₀ = 0: d = v²/(2a). The take-off speed v is the same, so d is inversely proportional to a: a greater acceleration reaches the take-off speed in a shorter distance, so the runway can be shorter."
     },
     {
      "loai": "giaiThich",
      "de": "A driving instructor explains that a car's stopping distance has two parts: the thinking distance (travelled at constant speed during the driver's reaction time) and the braking distance (travelled while slowing down uniformly to rest). If the car's initial speed is doubled, explain how each part is affected and which part increases by the greater factor.",
      "dap": "Thinking distance = v × reaction time, so it doubles. Braking distance = v²/(2|a|) (from v² − v₀² = 2ad with the same deceleration), so it becomes 2² = 4 times as long. The braking distance increases by the greater factor."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 5, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); Hình 5.1 và 5.2 không có trong bản chữ nên ghi toạ độ các điểm ngay trong đề; số liệu Hình 5.2 do tổ chọn (xe đua điều khiển từ xa, tốc độ thực tế: 6 m/s, lùi 2 m/s, v = 0 đúng lúc 24 s như đề hỏi); thêm câu trắc nghiệm, nối cột, điền khuyết và Đúng/Sai. Câu xe đạp qua vạch đích trùng Bài 2 trang 43 SGK (đáp số −2,5 m/s²; 4 s; 5 m/s)."
   },
   "docCongThuc": [
    [
     "v = v₀ + at",
     "v equals v nought plus a t",
     "The final velocity equals the initial velocity plus the acceleration times the time."
    ],
    [
     "d = v₀t + ½at²",
     "d equals v nought t plus a half a t squared",
     "The displacement equals the initial velocity times the time plus half the acceleration times the time squared."
    ],
    [
     "v² − v₀² = 2ad",
     "v squared minus v nought squared equals two a d",
     "An equation of motion without time: use it when t is unknown."
    ],
    [
     "x = x₀ + v₀t + ½at²",
     "x equals x nought plus v nought t plus a half a t squared",
     "The position at time t: the initial position plus the displacement."
    ],
    [
     "a = (v − v₀)/t",
     "a equals v minus v nought, all over t",
     "The acceleration equals the change in velocity divided by the time; it is the gradient of the v–t graph."
    ],
    [
     "m/s²",
     "metres per second squared",
     "The SI unit of acceleration."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả đúng chuyển động từng đoạn của đồ thị v – t; tính gia tốc bằng độ dốc, có dấu và đơn vị m/s².",
      "en": "Describes the motion in each segment of a v–t graph correctly; calculates the acceleration as the gradient with the correct sign and the unit m/s²."
     },
     {
      "vi": "Tính độ dịch chuyển bằng diện tích dưới đồ thị v – t và bằng công thức; hai cách cho cùng kết quả.",
      "en": "Finds the displacement from the area under a v–t graph and from the equations, with the same result."
     },
     {
      "vi": "Chọn đúng công thức theo dữ kiện (không biết t → v² − v₀² = 2ad), biến đổi công thức chính xác.",
      "en": "Chooses the right equation from the given data (t unknown → v² − v₀² = 2ad) and rearranges it correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: uniformly accelerated motion, initial velocity, area under the graph, trapezium, come to rest.",
      "en": "Uses the key words correctly: uniformly accelerated motion, initial velocity, area under the graph, trapezium, come to rest."
     },
     {
      "vi": "Đọc đúng các công thức (“v equals v nought plus a t”), mô tả đoạn đồ thị theo mẫu câu.",
      "en": "Reads the equations aloud correctly (“v equals v nought plus a t”) and describes a segment using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Một xe buýt bắt đầu chuyển động từ trạng thái nghỉ, sau 20 s đạt 10 m/s. Tính gia tốc và quãng đường đi được (đáp số: 0,5 m/s²; 100 m).",
      "en": "A bus starts from rest and reaches 10 m/s after 20 s. Calculate its acceleration and the distance travelled (answer: 0.5 m/s²; 100 m)."
     },
     {
      "vi": "Viết một câu tiếng Anh giải thích khi nào dùng công thức v² − v₀² = 2ad.",
      "en": "Write one English sentence explaining when to use v² − v₀² = 2ad."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: trapezium, initial velocity, come to rest.",
      "en": "Write the Vietnamese meaning of: trapezium, initial velocity, come to rest."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Hai chuyển động có gì giống và khác nhau? (7 phút)",
     "en": "Activity 1. Warm-up: how are the two motions alike and different? (7 min)"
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
     "vi": "Ôn gia tốc, nhanh dần – chậm dần (Bài 8); tạo hứng thú; đặt vấn đề về chuyển động có gia tốc không đổi. Rút ra a = Δv/Δt không đổi; nêu đặc điểm vectơ gia tốc trong nhanh dần đều, chậm dần đều; nêu định nghĩa vận tốc tức thời, công thức v = v₀ + at; lấy ví dụ thực tế.",
     "en": "Review acceleration, speeding up and slowing down; get interested; raise the question of motion with constant acceleration. Derive constant a = Δv/Δt; describe the acceleration vector when speeding up or slowing down uniformly; define instantaneous velocity and v = v₀ + at; give real examples."
    },
    "noiDung": {
     "vi": "Mục tiêu bài học, năng lực số và AI; bảng từ vựng của bài (12 từ khoá theo tài liệu tập huấn); trò chơi hộp quà (thay trò Đào vàng của PowerPoint) ôn Bài 8. PHT số 1 (ô tô và vận động viên, số liệu minh hoạ, đồ thị v – t); định nghĩa chuyển động thẳng biến đổi đều, chiều của a⃗ so với v⃗; PHT số 2: v = v₀ + at, v = at.",
     "en": "Objectives, digital skills and AI; the vocabulary list (12 key words from the MOET guide); the box game (instead of the PowerPoint's gold-digging game) reviewing Lesson 8. Worksheet 1 (car and runner, illustrative data, v–t graph); definition and the direction of a⃗; Worksheet 2: v = v₀ + at, v = at."
    },
    "sanPham": {
     "vi": "Câu trả lời ôn tập về gia tốc, đơn vị m/s², dấu a·v; điểm các đội. a ≈ 2,78 m/s² (ô tô), a = −1 m/s² (vận động viên); câu hỏi nhanh: gia tốc hướng Tây; v = 0,5·20 = 10 m/s.",
     "en": "Review answers on acceleration, m/s² and the sign of a·v; team scores. a ≈ 2.78 m/s² (car), a = −1 m/s² (runner); quick questions: west; v = 0.5 × 20 = 10 m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chia 2 đội, phổ biến luật hộp quà (slide 5): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. GV giao PHT số 1 theo cặp (slide 6, 5 phút); hỏi “Gia tốc có thay đổi không?”, dẫn tới định nghĩa (slide 7); giao PHT số 2: từ a = (v − v₀)/(t − t₀) rút ra v (slide 8).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T divides the class into 2 teams and explains the box-game rules (slide 5): an answer in English scores 2 points, in Vietnamese 1 point. T gives Worksheet 1 to pairs (slide 6, 5 minutes); T asks “Does the acceleration change?” and leads to the definition (slide 7); T gives Worksheet 2: rearrange a = (v − v₀)/(t − t₀) to find v (slide 8).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 9: uniformly accelerated linear motion.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 9: Chuyển động thẳng biến đổi đều."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Let's dig for gold! Two teams. Choose a box and answer the question.",
        "Cùng đào vàng! Hai đội. Chọn một hộp và trả lời câu hỏi."
       ],
       [
        "Work in pairs. Calculate the acceleration of the car every second.",
        "Làm theo cặp. Tính gia tốc của ô tô sau mỗi giây."
       ],
       [
        "Rearrange the equation so that v is the subject.",
        "Biến đổi phương trình để rút ra v."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội lần lượt chọn hộp, thảo luận nhanh, trả lời; GV đọc câu hỏi tiếng Anh, hộp có cục vàng được +2 điểm. Học sinh đổi 10 km/h = 25/9 m/s, tính a mỗi giây, nhìn đồ thị thấy hai đường thẳng; dùng tay chỉ chiều v và a; biến đổi công thức vào vở.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the teams take turns to choose a box, discuss quickly and answer; T reads the questions in English; a box with a gold nugget gives 2 points. Ss convert 10 km/h = 25/9 m/s, calculate a for each second and see two straight lines on the graph; they use their hands to show the directions of v and a; they rearrange the formula in their notebooks.",
      "noi": [
       [
        "Listen and repeat: trapezium, derive, rearrange.",
        "Nghe và nhắc lại: trapezium, derive, rearrange."
       ],
       [
        "You have fifteen seconds. Discuss with your team.",
        "Các em có mười lăm giây. Thảo luận với đội."
       ],
       [
        "Convert kilometres per hour into metres per second first.",
        "Đổi kilômét trên giờ ra mét trên giây trước."
       ],
       [
        "Show me the direction of the velocity and the acceleration with your hands.",
        "Dùng tay chỉ chiều của vận tốc và gia tốc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời; GV mở đáp án, cộng điểm. Cặp trình bày PHT 1; cả lớp chọn đáp án hai câu hỏi nhanh; một học sinh lên bảng biến đổi ra v = v₀ + at.",
      "en": "A team answers; T shows the answer and gives points. A pair presents Worksheet 1; the class chooses the answers to two quick questions; one S rearranges the formula on the board to get v = v₀ + at.",
      "noi": [
       [
        "Is that right? Can the other team add anything?",
        "Đúng chưa? Đội bạn có bổ sung gì không?"
       ],
       [
        "Does the acceleration change with time?",
        "Gia tốc có thay đổi theo thời gian không?"
       ],
       [
        "Come to the board and derive the formula for v, please.",
        "Em lên bảng suy ra công thức tính v nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức Bài 8 và đặt vấn đề: “Nếu vận tốc tăng (giảm) đều theo thời gian thì chuyển động có gì đặc biệt?”. GV chốt: chuyển động thẳng biến đổi đều có a không đổi; nhanh dần đều a⃗ cùng chiều v⃗, chậm dần đều a⃗ ngược chiều v⃗; v = v₀ + at.",
      "en": "T reviews Lesson 8 and asks: “If the velocity increases (or decreases) uniformly with time, what is special about the motion?”. T concludes: uniformly accelerated linear motion has a constant acceleration; when speeding up uniformly, a⃗ is in the same direction as v⃗; when slowing down uniformly, a⃗ is opposite to v⃗; v = v₀ + at.",
      "noi": [
       [
        "What if the velocity changes by the same amount every second? Let's find out.",
        "Nếu vận tốc thay đổi một lượng như nhau mỗi giây thì sao? Cùng tìm hiểu."
       ],
       [
        "An object moving with constant acceleration has equal changes in velocity in equal time intervals.",
        "Vật có gia tốc không đổi thì vận tốc thay đổi những lượng bằng nhau trong những khoảng thời gian bằng nhau."
       ],
       [
        "v equals v nought plus a t.",
        "v bằng v không cộng a nhân t."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian (22 phút)",
     "en": "Activity 2.1. Acceleration, velocity and velocity–time graphs (22 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs), cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Rút ra a = Δv/Δt không đổi; nêu đặc điểm vectơ gia tốc trong nhanh dần đều, chậm dần đều; nêu định nghĩa vận tốc tức thời, công thức v = v₀ + at; lấy ví dụ thực tế. Vẽ và nhận dạng đồ thị v – t của chuyển động biến đổi đều; mô tả chuyển động từ đồ thị; tìm kiếm ví dụ thực tế (1.1.NC1b); chọn phần mềm mô phỏng nhận dạng vectơ gia tốc (5.2.NC1b).",
     "en": "Derive constant a = Δv/Δt; describe the acceleration vector when speeding up or slowing down uniformly; define instantaneous velocity and v = v₀ + at; give real examples. Draw and recognise v–t graphs; describe motion from a graph; search for real examples (1.1.NC1b); choose a simulation to see the acceleration vector (5.2.NC1b)."
    },
    "noiDung": {
     "vi": "PHT số 1 (ô tô và vận động viên, số liệu minh hoạ, đồ thị v – t); định nghĩa chuyển động thẳng biến đổi đều, chiều của a⃗ so với v⃗; PHT số 2: v = v₀ + at, v = at. Hình 9.1 (ba dạng đồ thị), độ dốc = a; PHT số 4 (Hình 9.2, bạn đi trong siêu thị); tìm kiếm có chọn lọc, mô phỏng đặt v₀ > 0 với a > 0 và a < 0.",
     "en": "Worksheet 1 (car and runner, illustrative data, v–t graph); definition and the direction of a⃗; Worksheet 2: v = v₀ + at, v = at. Figure 9.1, slope = a; Worksheet 4 (Figure 9.2, the supermarket); careful searching; a simulation with a > 0 and a < 0."
    },
    "sanPham": {
     "vi": "a ≈ 2,78 m/s² (ô tô), a = −1 m/s² (vận động viên); câu hỏi nhanh: gia tốc hướng Tây; v = 0,5·20 = 10 m/s. Nhận dạng ba đồ thị; bảng mô tả 6 giai đoạn ở siêu thị; bảng ghi kết quả mô phỏng; danh sách ví dụ có nguồn tin cậy.",
     "en": "a ≈ 2.78 m/s² (car), a = −1 m/s² (runner); quick questions: west; v = 0.5 × 20 = 10 m/s. The three graphs identified; the 6-stage supermarket table; a table of simulation results; examples with reliable sources."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao PHT số 1 theo cặp (slide 6, 5 phút); hỏi “Gia tốc có thay đổi không?”, dẫn tới định nghĩa (slide 7); giao PHT số 2: từ a = (v − v₀)/(t − t₀) rút ra v (slide 8). GV hỏi “v = v₀ + at là hàm số gì của t?”, giao PHT số 3 nhận dạng đồ thị (slide 9), PHT số 4 mô tả chuyển động (slide 10); hướng dẫn nhiệm vụ tìm kiếm và mô phỏng (slide 11).",
      "en": "T gives Worksheet 1 to pairs (slide 6, 5 minutes); T asks “Does the acceleration change?” and leads to the definition (slide 7); T gives Worksheet 2: rearrange a = (v − v₀)/(t − t₀) to find v (slide 8). T asks “What kind of function of t is v = v₀ + at?”, gives Worksheet 3 to identify the graphs (slide 9) and Worksheet 4 to describe the motion (slide 10); T explains the search and simulation task (slide 11).",
      "noi": [
       [
        "Work in pairs. Calculate the acceleration of the car every second.",
        "Làm theo cặp. Tính gia tốc của ô tô sau mỗi giây."
       ],
       [
        "Rearrange the equation so that v is the subject.",
        "Biến đổi phương trình để rút ra v."
       ],
       [
        "v equals v nought plus a t. What kind of function of t is it?",
        "v = v₀ + at là hàm số gì của t?"
       ],
       [
        "Describe the motion represented by each segment of the graph.",
        "Mô tả chuyển động ứng với từng đoạn của đồ thị."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi 10 km/h = 25/9 m/s, tính a mỗi giây, nhìn đồ thị thấy hai đường thẳng; dùng tay chỉ chiều v và a; biến đổi công thức vào vở. Học sinh làm cặp, điền bảng mô tả; nhóm có mạng tìm ví dụ máy bay cất cánh, xe tăng tốc và ghi nguồn; quan sát mũi tên v, a trong mô phỏng (hoặc dùng mũi tên tay).",
      "en": "Ss convert 10 km/h = 25/9 m/s, calculate a for each second and see two straight lines on the graph; they use their hands to show the directions of v and a; they rearrange the formula in their notebooks. Ss work in pairs and complete the description table; groups with Internet search for examples (a plane taking off, a car speeding up) and note the source; they watch the v and a arrows in the simulation (or use hand arrows).",
      "noi": [
       [
        "Convert kilometres per hour into metres per second first.",
        "Đổi kilômét trên giờ ra mét trên giây trước."
       ],
       [
        "Show me the direction of the velocity and the acceleration with your hands.",
        "Dùng tay chỉ chiều của vận tốc và gia tốc."
       ],
       [
        "Search for one real example and write down the source.",
        "Tìm một ví dụ thực tế và ghi lại nguồn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp trình bày PHT 1; cả lớp chọn đáp án hai câu hỏi nhanh; một học sinh lên bảng biến đổi ra v = v₀ + at. Đại diện cặp mô tả từng giai đoạn bằng tiếng Anh ngắn; nhóm nêu một ví dụ và nguồn; lớp chọn đáp án câu hỏi nhanh (v = 5 − 1·5 = 0).",
      "en": "A pair presents Worksheet 1; the class chooses the answers to two quick questions; one S rearranges the formula on the board to get v = v₀ + at. Pair representatives describe each stage in short English sentences; groups give one example and its source; the class answers the quick question (v = 5 − 1 × 5 = 0).",
      "noi": [
       [
        "Does the acceleration change with time?",
        "Gia tốc có thay đổi theo thời gian không?"
       ],
       [
        "Come to the board and derive the formula for v, please.",
        "Em lên bảng suy ra công thức tính v nhé."
       ],
       [
        "What happens from 2 s to 4 s? Use “speeds up uniformly” or “slows down uniformly”.",
        "Từ giây 2 đến giây 4 thì sao? Dùng “nhanh dần đều” hoặc “chậm dần đều”."
       ],
       [
        "Is your source reliable? How do you know?",
        "Nguồn của em có đáng tin không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chuyển động thẳng biến đổi đều có a không đổi; nhanh dần đều a⃗ cùng chiều v⃗, chậm dần đều a⃗ ngược chiều v⃗; v = v₀ + at. GV chốt: đồ thị v – t là đường thẳng, độ dốc là gia tốc; đọc v₀ ở giao điểm với trục v; nguồn thông tin phải đáng tin. Phần tìm kiếm có thể giao về nhà. Hết tiết 1.",
      "en": "T concludes: uniformly accelerated linear motion has a constant acceleration; when speeding up uniformly, a⃗ is in the same direction as v⃗; when slowing down uniformly, a⃗ is opposite to v⃗; v = v₀ + at. T concludes: the v–t graph is a straight line and its slope is the acceleration; read v₀ where the line meets the v-axis; information sources must be reliable. The search task may be done at home. End of period 1.",
      "noi": [
       [
        "An object moving with constant acceleration has equal changes in velocity in equal time intervals.",
        "Vật có gia tốc không đổi thì vận tốc thay đổi những lượng bằng nhau trong những khoảng thời gian bằng nhau."
       ],
       [
        "v equals v nought plus a t.",
        "v bằng v không cộng a nhân t."
       ],
       [
        "The gradient of a velocity–time graph gives the acceleration.",
        "Độ dốc của đồ thị vận tốc – thời gian cho biết gia tốc."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Độ dịch chuyển qua đồ thị (16 phút)",
     "en": "Activity 2.2. Displacement from a graph (16 min)"
    },
    "slide": [
     12,
     14
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị). Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs). Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Tính độ dịch chuyển bằng diện tích dưới đồ thị v – t; chứng minh d = v₀t + ½at², v² − v₀² = 2ad; viết x = x₀ + v₀t + ½at²; kiểm chứng bằng mô phỏng và thí nghiệm Galilei.",
     "en": "Find displacement as the area under a v–t graph; prove d = v₀t + ½at² and v² − v₀² = 2ad; write x = x₀ + v₀t + ½at²; check with a simulation and Galileo's experiment."
    },
    "noiDung": {
     "vi": "PHT số 5 (Hình 9.3b, 60 m, 2 m/s²); PHT số 6 (chứng minh công thức); Hình 9.4 (mô tả, d₁, d₂, d₃, a); mô phỏng Walter Fendt và video máng lăn có chuông.",
     "en": "Worksheet 5 (Figure 9.3b); Worksheet 6 (proofs); Figure 9.4; the Walter Fendt simulation and the bell-ramp video."
    },
    "sanPham": {
     "vi": "d = 60 m, a = 2 m/s²; hai chứng minh trong vở; câu hỏi nhanh 50 m; Hình 9.4: 16 m, −4 m, −12 m, a = −2 m/s²; dự đoán t = 4 s, v = 6 m/s được mô phỏng xác nhận; tỉ lệ 1 : 4 : 9 : 16.",
     "en": "60 m and 2 m/s²; the two proofs; quick question 50 m; Figure 9.4: 16 m, −4 m, −12 m, −2 m/s²; the 4 s and 6 m/s prediction checked; the ratio 1 : 4 : 9 : 16."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Chuyển động đều thì d bằng diện tích hình gì?”, giao PHT số 5 (slide 12, 7 phút), PHT số 6 theo nhóm (slide 13, 6 phút), Câu 4 Hình 9.4 (slide 14, 6 phút); slide 15 (thêm): ghi dự đoán rồi chạy mô phỏng, xem video.",
      "en": "T asks “In uniform motion, d equals the area of which shape?” and gives Worksheet 5 (slide 12, 7 minutes), Worksheet 6 to groups (slide 13, 6 minutes) and question 4 with Figure 9.4 (slide 14, 6 minutes); slide 15 (extra): Ss write a prediction, then T runs the simulation and plays the video.",
      "noi": [
       [
        "In uniform motion, the displacement equals the area of which shape?",
        "Trong chuyển động đều, độ dịch chuyển bằng diện tích hình gì?"
       ],
       [
        "Work in groups. Derive the equation for the displacement.",
        "Làm việc nhóm. Chứng minh công thức tính độ dịch chuyển."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đếm ô, tính diện tích hình thang; nhóm thay (2) vào (1) để chứng minh; đọc đồ thị Hình 9.4, chú ý diện tích dưới trục t mang dấu âm; giải phương trình t² + 4t − 32 = 0, nghe nhịp chuông.",
      "en": "Ss count the squares and calculate the area of the trapezium; groups substitute (2) into (1) to derive the equation; they read Figure 9.4, noting that the area below the t-axis is negative; they solve t² + 4t − 32 = 0 and listen to the rhythm of the bells.",
      "noi": [
       [
        "Calculate the area of the trapezium under the graph.",
        "Tính diện tích hình thang dưới đồ thị."
       ],
       [
        "Remember: the area below the time axis is negative.",
        "Nhớ: diện tích phía dưới trục thời gian mang dấu âm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày chứng minh trên bảng; lớp chọn đáp án câu hỏi nhanh; so dự đoán với kết quả mô phỏng.",
      "en": "Group representatives present the derivation on the board; the class answers the quick question; Ss compare their predictions with the simulation.",
      "noi": [
       [
        "Group 3, please show us your derivation.",
        "Nhóm 3, trình bày phần chứng minh của nhóm nhé."
       ],
       [
        "Was your prediction correct?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt hệ thống công thức: v = v₀ + at; d = v₀t + ½at² (= diện tích dưới đồ thị v – t); v² − v₀² = 2ad; x = x₀ + v₀t + ½at². Thiếu giờ thì bỏ slide 15 (phần thêm).",
      "en": "T sums up the equations of motion: v = v₀ + at; d = v₀t + ½at² (= the area under the v–t graph); v² − v₀² = 2ad; x = x₀ + v₀t + ½at². If time is short, skip slide 15 (extra).",
      "noi": [
       [
        "The area under a velocity–time graph gives the displacement.",
        "Diện tích dưới đồ thị vận tốc – thời gian cho biết độ dịch chuyển."
       ],
       [
        "d equals v nought t plus a half a t squared.",
        "d bằng v không nhân t cộng một phần hai a t bình phương."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Các công thức của chuyển động thẳng biến đổi đều (14 phút)",
     "en": "Activity 2.3. Equations of uniformly accelerated motion (14 min)"
    },
    "slide": [
     15,
     15
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Tính độ dịch chuyển bằng diện tích dưới đồ thị v – t; chứng minh d = v₀t + ½at², v² − v₀² = 2ad; viết x = x₀ + v₀t + ½at²; kiểm chứng bằng mô phỏng và thí nghiệm Galilei.",
     "en": "Find displacement as the area under a v–t graph; prove d = v₀t + ½at² and v² − v₀² = 2ad; write x = x₀ + v₀t + ½at²; check with a simulation and Galileo's experiment."
    },
    "noiDung": {
     "vi": "PHT số 5 (Hình 9.3b, 60 m, 2 m/s²); PHT số 6 (chứng minh công thức); Hình 9.4 (mô tả, d₁, d₂, d₃, a); mô phỏng Walter Fendt và video máng lăn có chuông.",
     "en": "Worksheet 5 (Figure 9.3b); Worksheet 6 (proofs); Figure 9.4; the Walter Fendt simulation and the bell-ramp video."
    },
    "sanPham": {
     "vi": "d = 60 m, a = 2 m/s²; hai chứng minh trong vở; câu hỏi nhanh 50 m; Hình 9.4: 16 m, −4 m, −12 m, a = −2 m/s²; dự đoán t = 4 s, v = 6 m/s được mô phỏng xác nhận; tỉ lệ 1 : 4 : 9 : 16.",
     "en": "60 m and 2 m/s²; the two proofs; quick question 50 m; Figure 9.4: 16 m, −4 m, −12 m, −2 m/s²; the 4 s and 6 m/s prediction checked; the ratio 1 : 4 : 9 : 16."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Chuyển động đều thì d bằng diện tích hình gì?”, giao PHT số 5 (slide 12, 7 phút), PHT số 6 theo nhóm (slide 13, 6 phút), Câu 4 Hình 9.4 (slide 14, 6 phút); slide 15 (thêm): ghi dự đoán rồi chạy mô phỏng, xem video.",
      "en": "T asks “In uniform motion, d equals the area of which shape?” and gives Worksheet 5 (slide 12, 7 minutes), Worksheet 6 to groups (slide 13, 6 minutes) and question 4 with Figure 9.4 (slide 14, 6 minutes); slide 15 (extra): Ss write a prediction, then T runs the simulation and plays the video.",
      "noi": [
       [
        "In uniform motion, the displacement equals the area of which shape?",
        "Trong chuyển động đều, độ dịch chuyển bằng diện tích hình gì?"
       ],
       [
        "Work in groups. Derive the equation for the displacement.",
        "Làm việc nhóm. Chứng minh công thức tính độ dịch chuyển."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đếm ô, tính diện tích hình thang; nhóm thay (2) vào (1) để chứng minh; đọc đồ thị Hình 9.4, chú ý diện tích dưới trục t mang dấu âm; giải phương trình t² + 4t − 32 = 0, nghe nhịp chuông.",
      "en": "Ss count the squares and calculate the area of the trapezium; groups substitute (2) into (1) to derive the equation; they read Figure 9.4, noting that the area below the t-axis is negative; they solve t² + 4t − 32 = 0 and listen to the rhythm of the bells.",
      "noi": [
       [
        "Calculate the area of the trapezium under the graph.",
        "Tính diện tích hình thang dưới đồ thị."
       ],
       [
        "Remember: the area below the time axis is negative.",
        "Nhớ: diện tích phía dưới trục thời gian mang dấu âm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày chứng minh trên bảng; lớp chọn đáp án câu hỏi nhanh; so dự đoán với kết quả mô phỏng.",
      "en": "Group representatives present the derivation on the board; the class answers the quick question; Ss compare their predictions with the simulation.",
      "noi": [
       [
        "Group 3, please show us your derivation.",
        "Nhóm 3, trình bày phần chứng minh của nhóm nhé."
       ],
       [
        "Was your prediction correct?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt hệ thống công thức: v = v₀ + at; d = v₀t + ½at² (= diện tích dưới đồ thị v – t); v² − v₀² = 2ad; x = x₀ + v₀t + ½at². Thiếu giờ thì bỏ slide 15 (phần thêm).",
      "en": "T sums up the equations of motion: v = v₀ + at; d = v₀t + ½at² (= the area under the v–t graph); v² − v₀² = 2ad; x = x₀ + v₀t + ½at². If time is short, skip slide 15 (extra).",
      "noi": [
       [
        "The area under a velocity–time graph gives the displacement.",
        "Diện tích dưới đồ thị vận tốc – thời gian cho biết độ dịch chuyển."
       ],
       [
        "d equals v nought t plus a half a t squared.",
        "d bằng v không nhân t cộng một phần hai a t bình phương."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (21 phút)",
     "en": "Activity 3. Practice (21 min)"
    },
    "slide": [
     16,
     19
    ],
    "tiet": 2,
    "phut": 21,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo.",
     "en": "Methods: practice. Techniques: pair cross-checking."
    },
    "mucTieu": {
     "vi": "Giải bài toán chuyển động thẳng biến đổi đều; chọn công thức phù hợp; tính quãng đường, độ dịch chuyển từ đồ thị và công thức. Dùng mô hình dự báo dựa trên quy luật biến đổi đều để xác định vị trí, vận tốc tương lai; tuỳ chỉnh mô hình, kiểm chứng bằng AI (NLc); kiểm thử, điều chỉnh v₀, a cho khớp thực tế (NLd).",
     "en": "Solve problems on uniform acceleration; choose the right equation; find distance and displacement from a graph and from equations. Use a model based on uniform acceleration to predict future position and velocity; adjust it and check with AI (NLc); test and tune v₀ and a to match data (NLd)."
    },
    "noiDung": {
     "vi": "Bài 1: chú chó con (Hình 9.5); Bài 2: vận động viên xe đạp qua vạch đích (10 m/s, 20 m). Bảng vị trí đo (minh hoạ), mô hình x = v₀t + ½at² trong bảng tính; thử 1 (a = 1), thử 2 (a = 1,2); dự báo t = 8 s; hộp quà bí mật (thêm).",
     "en": "Problem 1: the puppy (Figure 9.5); Problem 2: the cyclist at the finish line (10 m/s, 20 m). Measured positions (illustrative), the model in a spreadsheet; try 1 (a = 1), try 2 (a = 1.2); prediction at 8 s; mystery boxes (extra)."
    },
    "sanPham": {
     "vi": "Bài 1: s = d = 2; 6; 10,5 m; sau 10 s: s = 12 m, d = 9 m; Bài 2: a = −2,5 m/s², t = 4 s, v_tb = 5 m/s. Tham số chọn v₀ = 2 m/s, a = 1,2 m/s²; dự báo x = 54,4 m, v = 11,6 m/s; nhận xét về giới hạn của dự báo; (thêm) đáp án hộp quà 11 m/s, 100 m, 2 m/s², 50 m…",
     "en": "Problem 1: 2; 6; 10.5 m; after 10 s: s = 12 m, d = 9 m; Problem 2: −2.5 m/s², 4 s, 5 m/s. Chosen v₀ = 2 m/s, a = 1.2 m/s²; prediction 54.4 m and 11.6 m/s; comments on the limits; (extra) box answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Bài 1 theo nhóm 4 (mỗi nhóm một mốc thời gian, slide 16, 6 phút), Bài 2 cá nhân (slide 17, 4 phút). GV chiếu bảng số liệu, giao nhóm nhập công thức =$F$1*A2+0.5*$F$2*A2^2, thử và chỉnh a (slide 18, 7 phút); còn giờ thì chơi hộp quà (slide 19).",
      "en": "T gives problem 1 to groups of four (each group one time point, slide 16, 6 minutes) and problem 2 to individual Ss (slide 17, 4 minutes). T shows the data table and asks groups to type the formula =$F$1*A2+0.5*$F$2*A2^2, then test and adjust a (slide 18, 7 minutes); if there is time, the mystery-box game (slide 19).",
      "noi": [
       [
        "Each group works on one time point. You have six minutes.",
        "Mỗi nhóm làm một mốc thời gian. Các em có sáu phút."
       ],
       [
        "Type the formula and compare the model with the measured data.",
        "Nhập công thức và so sánh mô hình với số liệu đo."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tính diện tích từng đoạn, kiểm tra bằng công thức; Bài 2 chọn v² − v₀² = 2ad vì chưa biết t. Nhóm so sánh cột mô hình với cột đo, đổi tham số đến khi lệch ≤ 0,1 m; tính dự báo t = 8 s; hỏi trợ lí AI cùng câu hỏi và đối chiếu (nếu có mạng).",
      "en": "Ss calculate the area of each segment and check it with the equations; in problem 2 they choose v² − v₀² = 2ad because t is unknown. Groups compare the model column with the measured column and change the parameters until the difference is ≤ 0.1 m; they predict the position at t = 8 s; they ask an AI assistant the same question and compare (if there is Internet).",
      "noi": [
       [
        "Which equation do you need if you don't know the time?",
        "Chưa biết thời gian thì dùng công thức nào?"
       ],
       [
        "Change the acceleration until the model fits the data.",
        "Đổi gia tốc đến khi mô hình khớp với số liệu."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm điền bảng Bài 1; một học sinh trình bày Bài 2 và kiểm tra câu c bằng (v₀ + v)/2. Nhóm nêu tham số đã chọn và dự báo; chỉ ra chỗ AI đúng/sai; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Group representatives fill in the table for problem 1; one S presents problem 2 and checks part c with (v₀ + v)/2. Groups report the chosen parameters and their prediction; they point out where the AI is right or wrong; the class answers the quick question.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết câu trả lời nhé."
       ],
       [
        "Almost right – check your units.",
        "Gần đúng rồi – kiểm tra lại đơn vị."
       ],
       [
        "What values of v nought and a did you choose? Where will the car be after 8 seconds?",
        "Nhóm chọn v₀ và a bằng bao nhiêu? Sau 8 giây xe ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách chọn công thức: không biết t → v² − v₀² = 2ad; có đổi chiều → s ≠ |d|. GV chốt: số liệu thật là chuẩn, điều chỉnh mô hình chứ không sửa số liệu; dự báo chỉ đúng khi a không đổi.",
      "en": "T explains how to choose an equation: if t is unknown, use v² − v₀² = 2ad; if the object changes direction, s ≠ |d|. T concludes: real data are the standard – adjust the model, never change the data; the prediction is only valid if a stays constant.",
      "noi": [
       [
        "If you don't know the time, use v squared minus v nought squared equals two a d.",
        "Nếu chưa biết thời gian, dùng v² − v₀² = 2ad."
       ],
       [
        "We change the model, not the data.",
        "Ta chỉnh mô hình, không sửa số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: quãng đường phanh (10 phút)",
     "en": "Activity 4. Application: braking distance (10 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Vẽ đồ thị v – t từ bảng số liệu thực tế, mô tả chuyển động; thể hiện hiểu biết bằng sơ đồ tư duy số hoặc slide (3.1.NC1b). Hệ thống công thức, từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Draw a v–t graph from real data and describe the motion; show understanding in a digital mind map or slides (3.1.NC1b). Sum up the equations and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Bảng vận tốc vận động viên xe đạp 0 – 50 s; sơ đồ tư duy số 4 công thức và 3 dạng đồ thị v – t. Ghép thẻ Anh – Việt; Đúng hay sai (thêm); nội dung cần nắm; bài tập, sơ đồ tư duy, bảng tính dự báo; xem trước Bài 10.",
     "en": "The cyclist's velocity table 0 – 50 s; a mind map of 4 equations and 3 kinds of v–t graphs. Matching cards; True or false (extra); key points; homework; read Lesson 10."
    },
    "sanPham": {
     "vi": "Đồ thị v – t và mô tả các giai đoạn (a = 0,6; 0,2; 0,4 m/s²); sơ đồ tư duy số nộp qua nhóm lớp. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "The v–t graph and description (a = 0.6; 0.2; 0.4 m/s²); the digital mind map shared in the class group. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bảng số liệu (slide 20), yêu cầu phác đồ thị và mô tả 2 giai đoạn đầu trên lớp, phần còn lại và sơ đồ tư duy số làm ở nhà. GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 21, 3 phút); còn giờ thì chơi Đúng hay sai (slide 22); chiếu nội dung cần nắm và phiếu ra lớp (slide 23).",
      "en": "T gives the data table (slide 20) and asks Ss to sketch the graph and describe the first 2 stages in class; the rest and the digital mind map are done at home. T runs the card-matching game as a quick vocabulary check (slide 21, 3 minutes); if there is time, the True-or-false game (slide 22); T shows the key points and the exit ticket (slide 23).",
      "noi": [
       [
        "Plot the velocity–time graph and describe the first two stages.",
        "Vẽ đồ thị vận tốc – thời gian và mô tả hai giai đoạn đầu."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chấm điểm, nối đoạn thẳng, tính a từng đoạn. Mỗi đội cử một bạn lên ghép, đọc to từ tiếng Anh; cả lớp giơ thẻ ✔/✘; học sinh viết phiếu ra lớp.",
      "en": "Ss plot the points, join them with straight lines and calculate a for each segment. Each team sends one S to match the cards and read the English words aloud; the class holds up ✔/✘ cards; Ss write the exit ticket.",
      "noi": [
       [
        "Read it aloud, please.",
        "Em đọc to nhé."
       ],
       [
        "Thumbs up if you agree, thumbs down if you don't.",
        "Giơ ngón cái lên nếu đồng ý, chúc xuống nếu không."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh mô tả bằng tiếng Anh theo mẫu “From 30 s to 45 s, the cyclist speeds up uniformly.” Đội nhanh, đúng được khen; học sinh đọc to bốn công thức bằng tiếng Anh (“v equals v nought plus a t”); nộp phiếu ra lớp.",
      "en": "Two Ss describe the motion in English, following the frame “From 30 s to 45 s, the cyclist speeds up uniformly.” The fastest correct team is praised; Ss read the four equations aloud in English (“v equals v nought plus a t”) and hand in the exit ticket.",
      "noi": [
       [
        "Describe the first segment in English, please.",
        "Em mô tả đoạn đầu tiên bằng tiếng Anh nhé."
       ],
       [
        "Read the four equations of motion aloud.",
        "Đọc to bốn công thức của chuyển động."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mỗi đoạn thẳng đi lên trên đồ thị v – t là một giai đoạn nhanh dần đều; đoạn nằm ngang là chuyển động đều. GV tổng kết, giao bài về nhà, dặn xem trước Bài 10. Sự rơi tự do; chào lớp (slide 24).",
      "en": "T concludes: each rising straight segment on a v–t graph is a stage of uniform speeding up; a horizontal segment is uniform motion. T sums up, gives homework and asks Ss to read Lesson 10 (free fall) before the next lesson; T says goodbye (slide 24).",
      "noi": [
       [
        "A horizontal segment on a v–t graph means constant velocity.",
        "Đoạn nằm ngang trên đồ thị v – t nghĩa là vận tốc không đổi."
       ],
       [
        "To sum up, in uniformly accelerated motion the acceleration is constant.",
        "Tóm lại, trong chuyển động thẳng biến đổi đều, gia tốc không đổi."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây thôi. Hẹn gặp lại."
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
    "vi": "Bài 9. Chuyển động thẳng biến đổi đều",
    "en": "Lesson 9. Uniformly accelerated linear motion"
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
      "vi": "Thời lượng: 2 tiết · Tuần 8 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 8 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we learn Lesson 9: uniformly accelerated linear motion.",
     "Hôm nay chúng ta học Bài 9: Chuyển động thẳng biến đổi đều."
    ],
    [
     "The velocity changes by the same amount every second. That makes it easy to predict the motion.",
     "Vận tốc thay đổi một lượng như nhau mỗi giây. Nhờ vậy ta dễ dàng dự đoán chuyển động."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 9, please.",
     "Các em mở sách đến Bài 9."
    ],
    [
     "Take out your notebooks, a ruler and a calculator.",
     "Các em lấy vở, thước và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "uniformly accelerated motion",
     "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/",
     "chuyển động biến đổi đều"
    ],
    [
     "linear",
     "/ˈlɪniə(r)/",
     "thẳng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 8). Tiết 1: khởi động (Đào vàng → hộp quà), PHT số 1, I. Gia tốc của chuyển động thẳng biến đổi đều, II. Vận tốc tức thời, III. Đồ thị v – t, PHT số 4 (siêu thị), hoạt động năng lực số (slide 1–11). Tiết 2: IV. Độ dịch chuyển (đồ thị, công thức, phương trình chuyển động), PHT số 2 Câu 4, góc thí nghiệm (slide 15, thêm), luyện tập (chó con, vận động viên xe đạp), AI dự báo, vận dụng, củng cố (slide 12–23). Hộp quà luyện tập và Đúng/Sai là phần thêm. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nêu được định nghĩa vận tốc tức thời; lấy ví dụ thực tế về chuyển động thẳng nhanh dần đều, chậm dần đều.",
       "en": "Define instantaneous velocity; give real examples of uniform speeding up and uniform slowing down."
      },
      {
       "vi": "Rút ra công thức a = Δv / Δt; nêu đặc điểm của vectơ gia tốc trong chuyển động nhanh dần đều, chậm dần đều.",
       "en": "Derive a = Δv / Δt; describe the acceleration vector when an object speeds up or slows down uniformly."
      },
      {
       "vi": "Hệ thống công thức: v = v₀ + at; d = v₀t + ½at²; x = x₀ + v₀t + ½at²; v² − v₀² = 2ad.",
       "en": "Use the equations: v = v₀ + at; d = v₀t + ½at²; x = x₀ + v₀t + ½at²; v² − v₀² = 2ad."
      },
      {
       "vi": "Vẽ, nhận dạng đồ thị v – t; tính độ dịch chuyển bằng diện tích dưới đồ thị v – t.",
       "en": "Draw and read v–t graphs; find displacement from the area under a v–t graph."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: phân biệt các loại chuyển động biến đổi đều qua vectơ gia tốc; chọn công thức phù hợp với từng tình huống; viết biểu thức vận tốc từ đồ thị v – t và ngược lại.",
      "en": "**Skills**: tell the kinds of uniformly accelerated motion by the acceleration vector; choose the right equation for each situation; write the velocity equation from a v–t graph and the other way round."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú, tự giác; liên hệ chuyển động trong đời sống (xe cộ, máy bay tăng tốc); cẩn thận, trung thực khi xử lí số liệu.",
      "en": "**Attitudes**: be keen and independent; link motion to real life (cars and planes speeding up); be careful and honest with data."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "You will learn four equations of motion and how to use a v–t graph.",
     "Các em sẽ học bốn công thức chuyển động và cách dùng đồ thị v – t."
    ]
   ],
   "hoiGV": [
    [
     "What does “uniformly” mean?",
     "“Uniformly” (đều) nghĩa là gì?",
     "In the same way all the time – here: the same change in velocity every second (thay đổi đều)."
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
     "equations of motion",
     "/ɪˈkweɪʒnz əv ˈməʊʃn/",
     "các công thức chuyển động"
    ],
    [
     "velocity–time graph",
     "/vəˈlɒsəti taɪm ɡrɑːf/",
     "đồ thị vận tốc – thời gian"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc thông tin, hình ảnh, video về chuyển động nhanh dần đều thực tế (máy bay cất cánh, xe tăng tốc).",
         "en": "Search for and filter information, pictures and videos of real uniform speeding up (a plane taking off, a car speeding up)."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Chọn và dùng phần mềm mô phỏng chuyển động để nhận ra chiều của vectơ gia tốc khi nhanh dần đều, chậm dần đều.",
         "en": "Choose and use motion simulation software to see the direction of the acceleration vector when speeding up or slowing down uniformly."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Thiết kế sơ đồ tư duy số hoặc slide trình bày các công thức chuyển động thẳng biến đổi đều.",
         "en": "Design a digital mind map or slides about the equations of uniformly accelerated motion."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Dùng mô hình dự báo (Predictive AI) xác định vị trí, vận tốc của vật ở các thời điểm tương lai theo quy luật biến đổi đều.",
         "en": "Use a predictive model (predictive AI) to find the future position and velocity of an object that accelerates uniformly."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Tuỳ chỉnh mô hình mô phỏng có sẵn để dự đoán toạ độ x; dùng công cụ AI hỗ trợ học tập để kiểm chứng các công thức.",
         "en": "Customise a ready-made simulation model to predict the coordinate x; use AI study tools to check the equations."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số (v₀, a) của mô hình để kết quả khớp với thực tế.",
         "en": "Test the model and adjust its parameters (v₀, a) until the results match reality."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we will also build a small prediction model in a spreadsheet.",
     "Hôm nay chúng ta còn xây dựng một mô hình dự báo nhỏ trên bảng tính."
    ],
    [
     "A model is good only if it matches real data.",
     "Một mô hình chỉ tốt khi khớp với số liệu thực tế."
    ]
   ],
   "hoiGV": [
    [
     "How can a map app predict when you will arrive?",
     "Ứng dụng bản đồ dự đoán giờ em đến nơi bằng cách nào?",
     "It uses your speed and the distance – a model (dùng tốc độ và quãng đường – một mô hình)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán, dự báo"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "mind map",
     "/maɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 11 (tìm kiếm, mô phỏng), slide 18 (mô hình dự báo), slide 20 (sơ đồ tư duy số – giao về nhà); mô phỏng ở slide 15."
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
        "uniformly accelerated motion",
        "chuyển động thẳng biến đổi đều",
        "In uniformly accelerated motion, the magnitude of the velocity increases or decreases uniformly with time."
       ],
       [
        "initial velocity",
        "vận tốc ban đầu",
        "The initial velocity of the ball as it leaves the thrower's hand is 10 m/s."
       ],
       [
        "equations of motion",
        "các công thức của chuyển động",
        "The equations of motion allow us to solve problems involving objects moving with constant acceleration."
       ],
       [
        "velocity–time graph (v–t graph)",
        "đồ thị vận tốc – thời gian",
        "Plot the velocity–time graph for the cart's motion."
       ],
       [
        "segment (of a graph)",
        "đoạn (trên đồ thị)",
        "Describe the motion represented by each segment of the graph."
       ],
       [
        "area under the graph",
        "diện tích dưới đồ thị",
        "The area under the graph of velocity against time represents the displacement of the object."
       ],
       [
        "trapezium",
        "hình thang",
        "The area of the trapezium under the velocity–time graph gives the displacement during that time interval."
       ],
       [
        "derive (a formula)",
        "suy ra / chứng minh (công thức)",
        "Derive an expression for the object's final velocity."
       ],
       [
        "rearrange (an equation)",
        "biến đổi (phương trình)",
        "Rearrange the equation so that acceleration is the subject."
       ],
       [
        "come to rest / stop",
        "dừng lại",
        "Calculate the time taken for the car to come to rest after the brakes are applied."
       ],
       [
        "time interval",
        "khoảng thời gian",
        "The velocity is measured at equal time intervals."
       ],
       [
        "constant acceleration",
        "gia tốc không đổi",
        "An object moving with constant acceleration has equal changes in velocity in equal time intervals."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Xe nhanh dần đều vì vận tốc tăng thêm 2 m/s sau mỗi giây.”",
       "en": "Useful language: “The car speeds up uniformly because its velocity increases by 2 m/s every second.”"
      },
      {
       "vi": "Mẫu câu: “Độ dịch chuyển bằng diện tích dưới đồ thị v – t.”",
       "en": "Useful language: “The displacement equals the area under the v–t graph.”"
      },
      {
       "vi": "Mẫu câu: “Ta dùng v² − v₀² = 2ad vì chưa biết thời gian.”",
       "en": "Useful language: “We use v squared minus v nought squared equals two a d because we do not know the time.”"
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
     "Listen and repeat: uniformly accelerated motion, trapezium, derive, rearrange.",
     "Nghe và nhắc lại: uniformly accelerated motion, trapezium, derive, rearrange."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hình thang”?",
     "Từ nào có nghĩa là “hình thang”?",
     "Trapezium."
    ],
    [
     "What does the area under a v–t graph represent?",
     "Diện tích dưới đồ thị v – t biểu diễn đại lượng nào?",
     "The displacement (độ dịch chuyển)."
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
     "uniformly accelerated",
     "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd/",
     "biến đổi đều"
    ],
    [
     "trapezium",
     "/trəˈpiːziəm/",
     "hình thang"
    ],
    [
     "derive",
     "/dɪˈraɪv/",
     "suy ra, chứng minh"
    ],
    [
     "rearrange",
     "/ˌriːəˈreɪndʒ/",
     "biến đổi (phương trình)"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (uniformly accelerated, trapezium, derive); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: uniformly accelerated motion, initial velocity, velocity–time graph, area under the graph, constant acceleration). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 5 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Hai chuyển động có gì giống và khác nhau?",
    "en": "Period 1 · Activity 1. Warm-up: how are the two motions alike and different?"
   },
   "tieu": {
    "vi": "Trò chơi: Đào vàng – ôn Bài 8",
    "en": "Game: Gold digging – review Lesson 8"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Thế nào là chuyển động biến đổi?",
         "en": "What is non-uniform motion?"
        },
        "dap": {
         "vi": "Là chuyển động có vận tốc thay đổi.",
         "en": "It is motion with a changing velocity."
        }
       },
       {
        "qua": {
         "vi": "Cục vàng to! Đội em được +2 điểm mà không cần trả lời.",
         "en": "A big gold nugget! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Đại lượng nào đặc trưng cho sự biến thiên nhanh, chậm của vận tốc? Kí hiệu và đơn vị?",
         "en": "Which quantity describes how fast the velocity changes? Its symbol and unit?"
        },
        "dap": {
         "vi": "Gia tốc; kí hiệu a; đơn vị m/s².",
         "en": "Acceleration; symbol a; unit m/s²."
        }
       },
       {
        "cau": {
         "vi": "Nêu một ví dụ vật chuyển động có tốc độ liên tục thay đổi.",
         "en": "Give an example of an object whose speed keeps changing."
        },
        "dap": {
         "vi": "Xe bắt đầu chuyển động, tốc độ tăng dần (hoặc xe hãm phanh vào bến).",
         "en": "A car starts to move and its speed increases (or a bus brakes at a stop)."
        }
       },
       {
        "qua": {
         "vi": "Cục vàng to! Đội em được +2 điểm mà không cần trả lời.",
         "en": "A big gold nugget! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Một ô tô cứ mỗi giây tăng thêm 10 km/h; một vận động viên cứ mỗi giây giảm 1 m/s. Hai chuyển động giống và khác nhau thế nào?",
         "en": "A car goes 10 km/h faster every second; a runner goes 1 m/s slower every second. How are the two motions alike and different?"
        },
        "dap": {
         "vi": "Giống: vận tốc thay đổi những lượng bằng nhau sau những khoảng thời gian bằng nhau. Khác: ô tô nhanh dần, vận động viên chậm dần.",
         "en": "Alike: the velocity changes by equal amounts in equal times. Different: the car speeds up, the runner slows down."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's dig for gold! Choose a box. Two boxes have gold nuggets.",
     "Cùng đào vàng! Chọn một hộp. Hai hộp có cục vàng."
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
     "Let's divide the class into two teams.",
     "Cả lớp chia thành hai đội."
    ]
   ],
   "tu": [
    [
     "gold",
     "/ɡəʊld/",
     "vàng"
    ],
    [
     "dig",
     "/dɪɡ/",
     "đào"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Đào vàng” (các ô 20$, 50$, 100$, 150$; câu hỏi ôn Bài 8 và câu “hình ô tô, người… giống, khác nhau”). Ở đây chuyển thành 6 hộp (4 câu của PowerPoint + 2 hộp vàng); câu hình ô tô – người dùng số liệu minh hoạ vì hình bị mất. Hộp 6 dẫn vào bài. Rà soát theo tài liệu tập huấn (13/12/2026): giảm còn 4 phút (slide 3 còn 1 phút) để dành 4 phút cho slide từ vựng (slide 4) – mở khoảng 3 hộp, luôn mở hộp 6 cuối cùng để dẫn vào bài."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Hai chuyển động có gì giống và khác nhau?",
    "en": "Period 1 · Activity 1. Warm-up: how are the two motions alike and different?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1 – Câu 3: Tính gia tốc",
    "en": "Worksheet 1 – Q3: Find the acceleration"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Vận tốc của ô tô và vận động viên sau những khoảng thời gian bằng nhau (số liệu minh hoạ):",
         "en": "The velocity of a car and a runner after equal time intervals (illustrative data):"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "0",
           "en": "0"
          },
          {
           "vi": "1",
           "en": "1"
          },
          {
           "vi": "2",
           "en": "2"
          },
          {
           "vi": "3",
           "en": "3"
          }
         ],
         "hang": [
          [
           {
            "vi": "Ô tô (km/h)",
            "en": "Car (km/h)"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "10",
            "en": "10"
           },
           {
            "vi": "20",
            "en": "20"
           },
           {
            "vi": "30",
            "en": "30"
           }
          ],
          [
           {
            "vi": "Vận động viên (m/s)",
            "en": "Runner (m/s)"
           },
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "2",
            "en": "2"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "Ô tô: mỗi giây Δv = 10 km/h = 25/9 m/s → a = 25/9 ≈ **2,78 m/s²** (không đổi).",
          "en": "Car: every second Δv = 10 km/h = 25/9 m/s → a = 25/9 ≈ **2.78 m/s²** (constant)."
         },
         {
          "vi": "Vận động viên: mỗi giây Δv = −1 m/s → a = **−1 m/s²** (không đổi).",
          "en": "Runner: every second Δv = −1 m/s → a = **−1 m/s²** (constant)."
         },
         {
          "vi": "Gia tốc không đổi → cả hai đều là **chuyển động thẳng biến đổi đều**.",
          "en": "The acceleration is constant → both are **uniformly accelerated linear motion**."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai09/o-to-van-dong-vien.svg",
        "w": 800,
        "h": 430,
        "alt": "Đồ thị v – t của ô tô (0; 2,78; 5,56; 8,33 m/s) và vận động viên (5; 4; 3; 2 m/s) tại 0, 1, 2, 3 s: hai đường thẳng",
        "chu": {
         "vi": "Vẽ v – t từ bảng (số liệu minh hoạ): cả hai là đường thẳng → a không đổi.",
         "en": "v–t graphs from the table (illustrative data): both are straight lines → constant a."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the table. The car's velocity increases by ten kilometres per hour every second.",
     "Nhìn bảng. Vận tốc ô tô tăng 10 km/h mỗi giây."
    ],
    [
     "The runner's velocity decreases by one metre per second every second.",
     "Vận tốc của vận động viên giảm 1 m/s mỗi giây."
    ],
    [
     "In both cases, the acceleration does not change.",
     "Trong cả hai trường hợp, gia tốc không đổi."
    ]
   ],
   "hoiGV": [
    [
     "What is ten kilometres per hour in metres per second?",
     "10 km/h bằng bao nhiêu m/s?",
     "10 ÷ 3.6 = 25/9 ≈ 2.78 m/s."
    ],
    [
     "Is the acceleration the same in every second?",
     "Gia tốc trong mỗi giây có như nhau không?",
     "Yes – it is constant (có, không đổi)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs.",
     "Làm việc theo cặp."
    ]
   ],
   "tu": [
    [
     "constant",
     "/ˈkɒnstənt/",
     "không đổi"
    ],
    [
     "runner",
     "/ˈrʌnə(r)/",
     "người chạy, vận động viên chạy"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “PHT số 1 – Câu 3” (tính gia tốc của ô tô, người chạy trong hình; “10 km/h = 25/9 m/s”; kết luận: là chuyển động thẳng biến đổi đều). Hình gốc bị mất → SỐ LIỆU MINH HOẠ; thầy/cô thay bằng số liệu hình SGK nếu khác. Đã tính lại 10 : 3,6 = 2,777… ≈ 2,78 m/s²."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian",
    "en": "Period 1 · Activity 2.1. Acceleration, velocity and velocity–time graphs"
   },
   "tieu": {
    "vi": "I. Gia tốc của chuyển động thẳng biến đổi đều",
    "en": "I. Acceleration in uniformly accelerated linear motion"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Chuyển động thẳng biến đổi đều**: quỹ đạo thẳng, độ lớn vận tốc tăng đều hoặc giảm đều theo thời gian.",
          "en": "**Uniformly accelerated linear motion**: a straight path; the magnitude of the velocity increases or decreases at a steady rate."
         },
         {
          "vi": "Nhanh dần đều: độ lớn vận tốc **tăng đều**; chậm dần đều: độ lớn vận tốc **giảm đều**.",
          "en": "Uniform speeding up: the magnitude of the velocity **increases steadily**; uniform slowing down: it **decreases steadily**."
         },
         {
          "vi": "Gia tốc **không đổi** theo thời gian: **a = Δv / Δt = hằng số**.",
          "en": "The acceleration is **constant**: **a = Δv / Δt = constant**."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "Nhanh dần đều: a⃗ **cùng chiều** v⃗ (a·v > 0).",
          "en": "Uniform speeding up: a⃗ **in the same direction as** v⃗ (a·v > 0)."
         },
         {
          "vi": "Chậm dần đều: a⃗ **ngược chiều** v⃗ (a·v < 0).",
          "en": "Uniform slowing down: a⃗ **opposite to** v⃗ (a·v < 0)."
         }
        ]
       }
      ],
      [
       {
        "hinh": "../bai/hinh/vl10-b08-nhanh-cham-dan.svg",
        "w": 520,
        "h": 390,
        "alt": "Vectơ gia tốc cùng chiều vận tốc khi nhanh dần, ngược chiều khi chậm dần",
        "chu": {
         "vi": "Chiều của a⃗ so với v⃗.",
         "en": "The direction of a⃗ compared with v⃗."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Ô tô hãm phanh, chạy chậm dần đều về phía Đông. Vectơ gia tốc hướng về phía",
          "en": "A car brakes and slows down uniformly while moving east. The acceleration vector points"
         },
         "chon": [
          {
           "vi": "Tây",
           "en": "west"
          },
          {
           "vi": "Đông",
           "en": "east"
          },
          {
           "vi": "Bắc",
           "en": "north"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Chậm dần đều: a⃗ ngược chiều v⃗ → hướng Tây.",
          "en": "Slowing down uniformly: a⃗ is opposite to v⃗ → west."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In this motion, the path is a straight line and the acceleration is constant.",
     "Trong chuyển động này, quỹ đạo là đường thẳng và gia tốc không đổi."
    ],
    [
     "When it speeds up, acceleration and velocity point the same way.",
     "Khi nhanh dần, gia tốc và vận tốc cùng chiều."
    ],
    [
     "When it slows down, they point opposite ways.",
     "Khi chậm dần, chúng ngược chiều."
    ]
   ],
   "hoiGV": [
    [
     "Is a car in city traffic in uniformly accelerated motion? Why?",
     "Ô tô chạy trong phố đông có chuyển động biến đổi đều không? Vì sao?",
     "Usually not – its acceleration keeps changing (thường không, gia tốc luôn thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Copy the definitions.",
     "Chép các định nghĩa."
    ]
   ],
   "tu": [
    [
     "steadily",
     "/ˈstedɪli/",
     "đều đặn"
    ],
    [
     "path",
     "/pɑːθ/",
     "quỹ đạo, đường đi"
    ],
    [
     "deceleration",
     "/ˌdiːseləˈreɪʃn/",
     "sự giảm tốc (chậm dần)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint của thầy, PHT số 1 Câu 1, Câu 2 và slide “I. Gia tốc của chuyển động thẳng biến đổi đều” (định nghĩa; a không đổi theo thời gian). Đặc điểm vectơ gia tốc theo Phụ lục I. Hình dùng lại từ trang bài học Bài 8."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian",
    "en": "Period 1 · Activity 2.1. Acceleration, velocity and velocity–time graphs"
   },
   "tieu": {
    "vi": "II. Vận tốc tức thời của chuyển động thẳng biến đổi đều",
    "en": "II. Instantaneous velocity in uniformly accelerated motion"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vận tốc tức thời** là vận tốc tại một thời điểm xác định (số chỉ tốc kế cho biết độ lớn của nó).",
      "en": "**Instantaneous velocity** is the velocity at a particular moment (a speedometer shows its magnitude)."
     }
    },
    {
     "p": {
      "vi": "**PHT số 2.** Từ a = (v − v₀) / (t − t₀):",
      "en": "**Worksheet 2.** From a = (v − v₀) / (t − t₀):"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Chọn t₀ = 0: **v = v₀ + a·t**",
       "en": "Choose t₀ = 0: **v = v₀ + a·t**"
      },
      {
       "vi": "Vật bắt đầu chuyển động (v₀ = 0): **v = a·t**",
       "en": "The object starts from rest (v₀ = 0): **v = a·t**"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Xe bắt đầu chuyển động nhanh dần đều với a = 0,5 m/s². Vận tốc sau 20 s là",
       "en": "A car starts from rest with a = 0.5 m/s². Its velocity after 20 s is"
      },
      "chon": [
       {
        "vi": "10 m/s",
        "en": "10 m/s"
       },
       {
        "vi": "40 m/s",
        "en": "40 m/s"
       },
       {
        "vi": "20,5 m/s",
        "en": "20.5 m/s"
       },
       {
        "vi": "100 m/s",
        "en": "100 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = a·t = 0,5 · 20 = 10 m/s.",
       "en": "v = a·t = 0.5 × 20 = 10 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Start from the acceleration formula and make v the subject.",
     "Bắt đầu từ công thức gia tốc và rút v ra."
    ],
    [
     "We get v equals v nought plus a t.",
     "Ta được v bằng v không cộng a nhân t."
    ],
    [
     "If the object starts from rest, v nought is zero, so v equals a t.",
     "Nếu vật bắt đầu từ trạng thái nghỉ, v₀ = 0 nên v = a·t."
    ]
   ],
   "hoiGV": [
    [
     "What does “from rest” mean?",
     "“From rest” nghĩa là gì?",
     "It starts with zero velocity (bắt đầu với v₀ = 0)."
    ],
    [
     "Is v a linear function of t?",
     "v có phải là hàm bậc nhất của t không?",
     "Yes, v = v₀ + at (có)."
    ]
   ],
   "lenh": [
    [
     "Make v the subject of the formula.",
     "Rút v từ công thức."
    ]
   ],
   "tu": [
    [
     "instantaneous velocity",
     "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "vận tốc tức thời"
    ],
    [
     "from rest",
     "/frəm rest/",
     "từ trạng thái nghỉ"
    ],
    [
     "v nought",
     "/viː nɔːt/",
     "v không (v₀)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, PHT số 2 (Câu 1–3) và slide “II. Vận tốc tức thời của chuyển động thẳng biến đổi đều”: v = v₀ + a.t (1); v₀ = 0: v = a.t (2). Công thức bị mất khi đọc, viết lại theo SGK. Đọc “v₀” trong tiếng Anh: “v nought” hoặc “v zero”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian",
    "en": "Period 1 · Activity 2.1. Acceleration, velocity and velocity–time graphs"
   },
   "tieu": {
    "vi": "III. Đồ thị vận tốc – thời gian (PHT số 3)",
    "en": "III. Velocity–time graphs (Worksheet 3)"
   },
   "khoi": [
    {
     "hinh": "vl10-bai09/ba-dang-do-thi.svg",
     "w": 800,
     "h": 310,
     "alt": "Ba dạng đồ thị v – t: v = at; v = v₀ + at với a dương; v = v₀ + at với a âm",
     "chu": {
      "vi": "Hình 9.1 (vẽ lại): v là hàm bậc nhất của t → đồ thị v – t là đoạn thẳng.",
      "en": "Figure 9.1 (redrawn): v is a linear function of t → the v–t graph is a straight line."
     }
    },
    {
     "ds": [
      {
       "vi": "a) v = a·t (v₀ = 0): nhanh dần đều. b) v = v₀ + a·t, a > 0: nhanh dần đều. c) v = v₀ + a·t, a < 0: chậm dần đều.",
       "en": "a) v = a·t (v₀ = 0): speeding up. b) v = v₀ + a·t, a > 0: speeding up. c) v = v₀ + a·t, a < 0: slowing down."
      },
      {
       "vi": "Độ dốc của đồ thị v – t bằng gia tốc: **a = Δv / Δt**.",
       "en": "The slope of a v–t graph is the acceleration: **a = Δv / Δt**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đồ thị v – t là một đường thẳng nằm ngang (song song trục t). Vật chuyển động",
       "en": "A v–t graph is a horizontal line (parallel to the t-axis). The object is"
      },
      "chon": [
       {
        "vi": "thẳng đều (a = 0)",
        "en": "moving at constant velocity (a = 0)"
       },
       {
        "vi": "nhanh dần đều",
        "en": "speeding up uniformly"
       },
       {
        "vi": "đứng yên",
        "en": "at rest"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vận tốc không đổi → a = 0 (nếu đường nằm trên trục t, tức v = 0, thì vật đứng yên).",
       "en": "The velocity does not change → a = 0 (if the line is on the t-axis, v = 0 and the object is at rest)."
      }
     }
    }
   ],
   "giang": [
    [
     "The v–t graph of this motion is a straight line.",
     "Đồ thị v – t của chuyển động này là một đường thẳng."
    ],
    [
     "A line going up means speeding up. A line going down means slowing down.",
     "Đường đi lên là nhanh dần. Đường đi xuống là chậm dần."
    ],
    [
     "The slope of the line is the acceleration.",
     "Độ dốc của đường là gia tốc."
    ]
   ],
   "hoiGV": [
    [
     "In graph b, where do you read v₀?",
     "Ở đồ thị b, đọc v₀ ở đâu?",
     "Where the line meets the v-axis (giao điểm với trục v)."
    ]
   ],
   "lenh": [
    [
     "Sketch the three graphs in your notebook.",
     "Vẽ phác ba đồ thị vào vở."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "độ dốc"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "nằm ngang"
    ],
    [
     "linear function",
     "/ˈlɪniə ˈfʌŋkʃn/",
     "hàm bậc nhất"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “III. Đồ thị vận tốc – thời gian” và PHT số 3 Câu 4 (đồ thị a: v = at, nhanh dần đều; b: v = v₀ + at, a > 0, nhanh dần đều; c: v = v₀ + at, a < 0, chậm dần đều). Hình 9.1 vẽ lại dạng định tính. Lưu ý: đồ thị c có v > 0, a < 0."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian",
    "en": "Period 1 · Activity 2.1. Acceleration, velocity and velocity–time graphs"
   },
   "tieu": {
    "vi": "PHT số 4 – Câu 5: Mô tả chuyển động từ đồ thị",
    "en": "Worksheet 4 – Q5: Describe the motion from a graph"
   },
   "khoi": [
    {
     "hinh": "vl10-bai09/sieu-thi.svg",
     "w": 800,
     "h": 380,
     "alt": "Đồ thị v – t của một bạn đi trong siêu thị",
     "chu": {
      "vi": "Hình 9.2 (vẽ lại, số liệu minh hoạ): một bạn đi trong siêu thị.",
      "en": "Figure 9.2 (redrawn, illustrative values): a student walking in a supermarket."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thời gian",
        "en": "Time"
       },
       {
        "vi": "Chuyển động",
        "en": "Motion"
       }
      ],
      "hang": [
       [
        {
         "vi": "0 – 4 s",
         "en": "0 – 4 s"
        },
        {
         "vi": "Đi đều (theo chiều dương)",
         "en": "Walks at constant velocity (positive direction)"
        }
       ],
       [
        {
         "vi": "4 – 6 s",
         "en": "4 – 6 s"
        },
        {
         "vi": "Đi chậm dần (đều)",
         "en": "Slows down (uniformly)"
        }
       ],
       [
        {
         "vi": "6 – 7 s",
         "en": "6 – 7 s"
        },
        {
         "vi": "Dừng lại (nghỉ)",
         "en": "Stops (rests)"
        }
       ],
       [
        {
         "vi": "7 – 8 s",
         "en": "7 – 8 s"
        },
        {
         "vi": "Đi nhanh dần theo chiều âm",
         "en": "Speeds up in the negative direction"
        }
       ],
       [
        {
         "vi": "8 – 9 s",
         "en": "8 – 9 s"
        },
        {
         "vi": "Đi đều theo chiều âm",
         "en": "Walks at constant velocity in the negative direction"
        }
       ],
       [
        {
         "vi": "9 – 10 s",
         "en": "9 – 10 s"
        },
        {
         "vi": "Đi chậm dần theo chiều âm rồi dừng",
         "en": "Slows down in the negative direction and stops"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the graph from left to right, one part at a time.",
     "Đọc đồ thị từ trái sang phải, từng đoạn một."
    ],
    [
     "A flat line above the axis means walking at a constant velocity.",
     "Đường nằm ngang phía trên trục nghĩa là đi đều."
    ],
    [
     "Below the axis, the velocity is negative: the student walks back.",
     "Phía dưới trục, vận tốc âm: bạn đi ngược lại."
    ]
   ],
   "hoiGV": [
    [
     "When is the student not moving?",
     "Khi nào bạn ấy đứng yên?",
     "From 6 s to 7 s, and at t = 10 s (từ 6 s đến 7 s)."
    ],
    [
     "From 7 s to 8 s, the acceleration is negative. Is the student slowing down?",
     "Từ 7 s đến 8 s gia tốc âm. Bạn đó có chậm dần không?",
     "No – v and a are both negative: speeding up (không, nhanh dần theo chiều âm)."
    ]
   ],
   "lenh": [
    [
     "Describe each part to your partner in English.",
     "Mô tả từng đoạn cho bạn bên cạnh bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "supermarket",
     "/ˈsuːpəmɑːkɪt/",
     "siêu thị"
    ],
    [
     "negative direction",
     "/ˈneɡətɪv dəˈrekʃn/",
     "chiều âm"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “PHT số 4 – Câu 5” (Hình 9.2; lời mô tả: 4 s đầu đi đều; 2 s tiếp chậm dần; 1 s dừng; 1 s nhanh dần theo chiều âm; 8–9 s đều theo chiều âm; 9–10 s chậm dần theo chiều âm và dừng). Hình bị mất, vẽ lại với giá trị minh hoạ 1 m/s và −0,5 m/s (thầy/cô đối chiếu Hình 9.2 SGK)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Gia tốc, vận tốc và đồ thị vận tốc – thời gian",
    "en": "Period 1 · Activity 2.1. Acceleration, velocity and velocity–time graphs"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm ví dụ thực tế và quan sát vectơ gia tốc bằng mô phỏng",
    "en": "Activity: Find real examples and watch the acceleration vector in a simulation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tìm kiếm [1.1.NC1b]:** dùng từ khoá chính xác, ví dụ `\"máy bay cất cánh\" gia tốc`, `airplane takeoff acceleration`; lọc theo nguồn tin cậy (trang giáo dục, nhà sản xuất); ghi lại nguồn.",
       "en": "**Search [1.1.NC1b]:** use exact keywords, for example `\"airplane takeoff\" acceleration`; filter for reliable sources (education sites, makers); write down the source."
      },
      {
       "vi": "**Mô phỏng [5.2.NC1b]:** chọn một phần mềm mô phỏng chuyển động có hiện mũi tên vận tốc và gia tốc (ví dụ mô phỏng PhET); đặt v₀ > 0, a > 0 rồi v₀ > 0, a < 0; quan sát chiều hai mũi tên.",
       "en": "**Simulation [5.2.NC1b]:** choose a motion simulation that shows velocity and acceleration arrows (for example a PhET simulation); set v₀ > 0, a > 0, then v₀ > 0, a < 0; watch the two arrows."
      },
      {
       "vi": "Ghi kết quả vào bảng: tình huống – chiều v⃗ – chiều a⃗ – nhanh/chậm dần.",
       "en": "Record in a table: situation – direction of v⃗ – direction of a⃗ – speeding up or slowing down."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong mô phỏng, đặt v₀ = 5 m/s, a = −1 m/s². Sau 5 s, điều gì xảy ra?",
       "en": "In the simulation, set v₀ = 5 m/s and a = −1 m/s². What happens after 5 s?"
      },
      "chon": [
       {
        "vi": "Vật dừng lại (v = 0), sau đó chuyển động ngược chiều nếu a giữ nguyên",
        "en": "The object stops (v = 0), then moves backwards if a stays the same"
       },
       {
        "vi": "Vật có v = 10 m/s",
        "en": "The object has v = 10 m/s"
       },
       {
        "vi": "Vật đi đều mãi mãi",
        "en": "The object moves at constant velocity forever"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 5 + (−1)·5 = 0; sau đó v < 0: vật đổi chiều, nhanh dần theo chiều âm.",
       "en": "v = 5 + (−1) × 5 = 0; after that v < 0: the object turns back and speeds up in the negative direction."
      }
     }
    }
   ],
   "giang": [
    [
     "Use exact keywords and choose reliable sources.",
     "Dùng từ khoá chính xác và chọn nguồn tin cậy."
    ],
    [
     "In the simulation, watch the two arrows: velocity and acceleration.",
     "Trong mô phỏng, quan sát hai mũi tên: vận tốc và gia tốc."
    ]
   ],
   "hoiGV": [
    [
     "How do you know a website is reliable?",
     "Làm sao biết một trang web đáng tin cậy?",
     "Known author or organisation, date, sources, no adverts pretending to be facts (tác giả rõ, có nguồn)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. One student searches, one runs the simulation, one writes.",
     "Làm nhóm: một bạn tìm kiếm, một bạn chạy mô phỏng, một bạn ghi chép."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "arrow",
     "/ˈærəʊ/",
     "mũi tên"
    ]
   ],
   "meo": "Theo năng lực số 1.1.NC1b và 5.2.NC1b của Phụ lục I/III. Không có mạng: giáo viên chuẩn bị sẵn 2–3 hình/đoạn mô tả máy bay cất cánh, xe tăng tốc; thay mô phỏng bằng trò “mũi tên tay” (học sinh giơ tay chỉ chiều v và a). Có thể giao phần tìm kiếm về nhà, nộp kèm sơ đồ tư duy (slide 20). Mô phỏng Walter Fendt ở slide 15 dùng được cho phần 5.2.NC1b. Đã tính lại: 5 + (−1)·5 = 0."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Độ dịch chuyển qua đồ thị",
    "en": "Period 1 · Activity 2.2. Displacement from a graph"
   },
   "tieu": {
    "vi": "1. Tính độ dịch chuyển bằng đồ thị v – t (PHT số 5)",
    "en": "1. Displacement from a v–t graph (Worksheet 5)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai09/hinh-thang.svg",
        "w": 800,
        "h": 440,
        "alt": "Đồ thị v – t từ 4 m/s đến 16 m/s trong 6 s, diện tích hình thang 60 m",
        "chu": {
         "vi": "Hình 9.3b (vẽ lại): mỗi ô 2 m/s (trục tung), 1 s (trục hoành).",
         "en": "Figure 9.3b (redrawn): each square is 2 m/s (vertical) and 1 s (horizontal)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Chuyển động đều: d = v·t = diện tích **hình chữ nhật** dưới đồ thị.",
          "en": "Constant velocity: d = v·t = the area of the **rectangle** under the graph."
         },
         {
          "vi": "Biến đổi đều: d = diện tích **hình thang** dưới đồ thị.",
          "en": "Uniform acceleration: d = the area of the **trapezium** under the graph."
         },
         {
          "vi": "a) v₀ = 4 m/s; v = 16 m/s; t = 6 s → d = (4 + 16)·6 / 2 = **60 m**.",
          "en": "a) v₀ = 4 m/s; v = 16 m/s; t = 6 s → d = (4 + 16) × 6 ÷ 2 = **60 m**."
         },
         {
          "vi": "b) Cứ mỗi 1 s, v tăng 2 m/s → a = Δv / Δt = 2 / 1 = **2 m/s²** (= (16 − 4) / 6). Gia tốc đọc được từ độ dốc đồ thị.",
          "en": "b) Every 1 s, v increases by 2 m/s → a = Δv / Δt = 2 ÷ 1 = **2 m/s²** (= (16 − 4) ÷ 6). We read the acceleration from the slope."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The area under a v–t graph gives the displacement.",
     "Diện tích dưới đồ thị v – t cho ta độ dịch chuyển."
    ],
    [
     "Here the shape is a trapezium. Add the two parallel sides, multiply by the height, divide by two.",
     "Ở đây hình là hình thang. Cộng hai đáy, nhân chiều cao, chia hai."
    ],
    [
     "The slope of the same graph gives the acceleration.",
     "Độ dốc của cùng đồ thị cho ta gia tốc."
    ]
   ],
   "hoiGV": [
    [
     "What are the two parallel sides of the trapezium?",
     "Hai đáy của hình thang là gì?",
     "v₀ = 4 m/s and v = 16 m/s."
    ],
    [
     "What does the height of the trapezium stand for?",
     "Chiều cao hình thang ứng với đại lượng nào?",
     "The time t = 6 s (thời gian)."
    ]
   ],
   "lenh": [
    [
     "Count the squares to check your answer.",
     "Đếm ô để kiểm tra đáp số."
    ]
   ],
   "tu": [
    [
     "area under the graph",
     "/ˈeəriə ˈʌndə ðə ɡrɑːf/",
     "diện tích dưới đồ thị"
    ],
    [
     "trapezium",
     "/trəˈpiːziəm/",
     "hình thang"
    ],
    [
     "rectangle",
     "/ˈrektæŋɡl/",
     "hình chữ nhật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị) · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “IV. Độ dịch chuyển – 1. Tính độ dịch chuyển bằng đồ thị” và PHT số 5 Câu 1 (Hình 9.3b: v₀ = 4 m/s, v = 16 m/s, t = 6 s; mỗi ô 2 m/s, 1 s). Đã tính lại: (4 + 16)·6/2 = 60 m; a = 12/6 = 2 m/s². Tiếng Anh–Anh: trapezium; tiếng Anh–Mĩ: trapezoid."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Độ dịch chuyển qua đồ thị",
    "en": "Period 1 · Activity 2.2. Displacement from a graph"
   },
   "tieu": {
    "vi": "2. Tính độ dịch chuyển bằng công thức (PHT số 6)",
    "en": "2. Displacement from the equations (Worksheet 6)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 2. Chứng minh:** d = diện tích hình thang = (v₀ + v)·t / 2 (1); v = v₀ + a·t (2). Thay (2) vào (1):",
         "en": "**Q2. Proof:** d = area of the trapezium = (v₀ + v)·t / 2 (1); v = v₀ + a·t (2). Put (2) into (1):"
        }
       },
       {
        "p": {
         "vi": "d = (2v₀ + a·t)·t / 2 = **v₀t + ½at²**",
         "en": "d = (2v₀ + a·t)·t / 2 = **v₀t + ½at²**"
        }
       },
       {
        "p": {
         "vi": "**Câu 3. Chứng minh:** từ (2): t = (v − v₀) / a. Thay vào d = (v₀ + v)·t / 2:",
         "en": "**Q3. Proof:** from (2): t = (v − v₀) / a. Put it into d = (v₀ + v)·t / 2:"
        }
       },
       {
        "p": {
         "vi": "d = (v + v₀)(v − v₀) / (2a) → **v² − v₀² = 2ad**",
         "en": "d = (v + v₀)(v − v₀) / (2a) → **v² − v₀² = 2ad**"
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**v = v₀ + at**",
          "en": "**v = v₀ + at**"
         },
         {
          "vi": "**d = v₀t + ½at²**",
          "en": "**d = v₀t + ½at²**"
         },
         {
          "vi": "**v² − v₀² = 2ad**",
          "en": "**v² − v₀² = 2ad**"
         },
         {
          "vi": "Phương trình chuyển động (toạ độ): **x = x₀ + v₀t + ½at²** (vì d = x − x₀)",
          "en": "Equation of motion (position): **x = x₀ + v₀t + ½at²** (because d = x − x₀)"
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Ô tô đang chạy 20 m/s thì hãm phanh với a = −4 m/s². Quãng đường đến khi dừng là",
          "en": "A car at 20 m/s brakes with a = −4 m/s². Its stopping distance is"
         },
         "chon": [
          {
           "vi": "50 m",
           "en": "50 m"
          },
          {
           "vi": "5 m",
           "en": "5 m"
          },
          {
           "vi": "100 m",
           "en": "100 m"
          },
          {
           "vi": "80 m",
           "en": "80 m"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "0 − 20² = 2·(−4)·d → d = 400 / 8 = 50 m.",
          "en": "0 − 20² = 2 × (−4) × d → d = 400 ÷ 8 = 50 m."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "We can prove the displacement formula from the area of the trapezium.",
     "Ta có thể chứng minh công thức độ dịch chuyển từ diện tích hình thang."
    ],
    [
     "If the time is not given, use v squared minus v nought squared equals two a d.",
     "Nếu đề không cho thời gian, dùng v² − v₀² = 2ad."
    ],
    [
     "Choose the equation that has the quantities you know.",
     "Chọn công thức chứa các đại lượng em đã biết."
    ]
   ],
   "hoiGV": [
    [
     "Which equation does not contain time?",
     "Công thức nào không chứa thời gian?",
     "v² − v₀² = 2ad."
    ],
    [
     "What is the difference between d and x?",
     "d và x khác nhau thế nào?",
     "x is the position (coordinate); d = x − x₀ is the change in position (x là toạ độ, d là độ dịch chuyển)."
    ]
   ],
   "lenh": [
    [
     "Learn these four equations by heart.",
     "Học thuộc bốn công thức này."
    ]
   ],
   "tu": [
    [
     "prove",
     "/pruːv/",
     "chứng minh"
    ],
    [
     "stopping distance",
     "/ˈstɒpɪŋ ˈdɪstəns/",
     "quãng đường dừng xe"
    ],
    [
     "coordinate",
     "/kəʊˈɔːdɪnət/",
     "toạ độ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, PHT số 6 Câu 2 (chứng minh d = v₀t + ½at²) và Câu 3 (chứng minh v² − v₀² = 2ad, công thức 9.5), slide “2. Tính độ dịch chuyển bằng công thức”. Phương trình x = x₀ + v₀t + ½at² theo Phụ lục I. Câu hỏi nhanh đã tính lại: 400/8 = 50 m. Lưu ý: trong chuyển động thẳng không đổi chiều, quãng đường s = |d|."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Độ dịch chuyển qua đồ thị",
    "en": "Period 1 · Activity 2.2. Displacement from a graph"
   },
   "tieu": {
    "vi": "Phiếu học tập – Câu 4: Dùng đồ thị Hình 9.4",
    "en": "Worksheet – Q4: Use the graph in Figure 9.4"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai09/do-thi-9-4.svg",
        "w": 800,
        "h": 420,
        "alt": "Đồ thị v – t: 8 m/s giảm về 0 lúc 4 s, đến −4 m/s lúc 6 s, giữ −4 m/s đến 9 s",
        "chu": {
         "vi": "Hình 9.4 (vẽ lại): diện tích phía dưới trục t mang dấu âm.",
         "en": "Figure 9.4 (redrawn): the area below the t-axis is negative."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) 0 – 4 s: chậm dần đều từ 8 m/s về 0; 4 – 6 s: nhanh dần đều theo chiều âm đến −4 m/s; 6 – 9 s: đều theo chiều âm, v = −4 m/s.",
          "en": "a) 0 – 4 s: slows down uniformly from 8 m/s to 0; 4 – 6 s: speeds up uniformly in the negative direction to −4 m/s; 6 – 9 s: constant velocity −4 m/s."
         },
         {
          "vi": "b) d₁ = ½·8·4 = **16 m**; d₂ = ½·(−4)·2 = **−4 m**; d₃ = (−4)·3 = **−12 m**.",
          "en": "b) d₁ = ½ × 8 × 4 = **16 m**; d₂ = ½ × (−4) × 2 = **−4 m**; d₃ = (−4) × 3 = **−12 m**."
         },
         {
          "vi": "c) a₁ = (0 − 8) / 4 = **−2 m/s²**. d) a₂ = (−4 − 0) / 2 = **−2 m/s²**.",
          "en": "c) a₁ = (0 − 8) ÷ 4 = **−2 m/s²**. d) a₂ = (−4 − 0) ÷ 2 = **−2 m/s²**."
         },
         {
          "vi": "Kiểm tra bằng công thức: d₁ = 8·4 + ½(−2)·4² = 16 m; d₂ = 0·2 + ½(−2)·2² = −4 m ✔",
          "en": "Check with the equations: d₁ = 8 × 4 + ½(−2) × 4² = 16 m; d₂ = 0 × 2 + ½(−2) × 2² = −4 m ✔"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Part of the graph is below the time axis. There the displacement is negative.",
     "Một phần đồ thị nằm dưới trục thời gian. Ở đó độ dịch chuyển âm."
    ],
    [
     "From zero to six seconds, the graph is one straight line, so the acceleration is the same: minus two.",
     "Từ 0 đến 6 giây, đồ thị là một đoạn thẳng nên gia tốc như nhau: −2."
    ]
   ],
   "hoiGV": [
    [
     "What is the total displacement after 9 s?",
     "Độ dịch chuyển tổng cộng sau 9 s là bao nhiêu?",
     "16 − 4 − 12 = 0 m – back at the start (về chỗ cũ)."
    ],
    [
     "And the total distance travelled?",
     "Còn tổng quãng đường đi được?",
     "16 + 4 + 12 = 32 m."
    ]
   ],
   "lenh": [
    [
     "Check your answer with the equations.",
     "Kiểm tra đáp số bằng công thức."
    ]
   ],
   "tu": [
    [
     "time axis",
     "/taɪm ˈæksɪs/",
     "trục thời gian"
    ],
    [
     "total",
     "/ˈtəʊtl/",
     "tổng cộng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 2 – Câu 4” (Hình 9.4; mô tả, d trong 4 s đầu, 2 s tiếp, 3 s cuối; a trong 4 s đầu và từ giây 4 đến 6; kiểm tra bằng công thức; PowerPoint có d₃ = −4.3 = −12 m). PowerPoint ghi “vận tốc −2 m/s” ở đoạn 4–6 s và 6–9 s, mâu thuẫn với d₃ = −12 m → slide dùng v = −4 m/s. Rà soát 13/12/2026: đã đối chiếu lời giải SGK (vietjack.com): Hình 9.4 là 8 m/s → 0 (0–4 s), 0 → −4 m/s (4–6 s), −4 m/s (6–9 s); d₁ = 16 m, d₂ = −4 m, d₃ = −12 m; a = −2 m/s² – khớp slide. Đã tính lại mọi số; câu hỏi giáo viên: tổng d = 0, tổng s = 32 m."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Các công thức của chuyển động thẳng biến đổi đều",
    "en": "Period 2 · Activity 2.3. Equations of uniformly accelerated motion"
   },
   "tieu": {
    "vi": "Kiểm chứng các công thức biến đổi đều: mô phỏng và máng lăn của Galilei",
    "en": "Checking the equations of uniform acceleration: a simulation and Galileo's ramp"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động thẳng biến đổi đều (mô phỏng của Góc Lý Tin)",
          "en": "Uniformly accelerated motion (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-bien-doi-deu.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; v₀ = 2 m/s, a = 1 m/s² cho v = 6 m/s, d = 16 m lúc t = 4 s",
         "ds": [
          {
           "vi": "Đặt v₀ = 2 m/s, a = 1 m/s². Dừng ở t = 1; 2; 3; 4 s, ghi v và d.",
           "en": "Set v₀ = 2 m/s, a = 1 m/s². Pause at t = 1, 2, 3, 4 s; record v and d."
          },
          {
           "vi": "Bật tô diện tích dưới đồ thị v – t: so diện tích với d.",
           "en": "Shade the area under the v – t graph: compare it with d."
          },
          {
           "vi": "Đặt v₀ = 10 m/s, a = −2 m/s²: khi nào vật dừng, đi được bao xa?",
           "en": "Set v₀ = 10 m/s, a = −2 m/s²: when does it stop and how far has it gone?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Máng lăn có chuông của Galilei: bi lăn nhanh dần đều (Bruce Yeany)",
          "en": "Galileo's marble acceleration track with bells (Bruce Yeany)"
         },
         "yt": "kjx0vECLxgg",
         "nguon": "YouTube – kênh Homemade Science with Bruce Yeany, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Galileo's Ingenious Marble Acceleration Track”, tác giả Homemade Science with Bruce Yeany",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: bi lăn từ nghỉ, d = ½at² → sau 1, 2, 3, 4 khoảng thời gian bằng nhau, quãng đường tỉ lệ 1 : 4 : 9 : 16.",
           "en": "Ask before watching: the marble starts from rest, d = ½at² → after 1, 2, 3, 4 equal times, the distances are in the ratio 1 : 4 : 9 : 16."
          },
          {
           "vi": "Nghe tiếng chuông: chuông đặt cách xa dần theo tỉ lệ đó thì kêu đều nhịp → chuyển động nhanh dần đều.",
           "en": "Listen to the bells: when they are spaced in that ratio, they ring at a steady beat → uniformly accelerated motion."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh: chiếu đoạn bi lăn qua các chuông, có thể tắt tiếng lời bình và để học sinh nghe nhịp chuông.",
          "en": "The video is in English: show the part where the marble passes the bells; you can let students just listen to the beat."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Máng lăn có chuông của Galilei: bi lăn nhanh dần đều (Bruce Yeany)",
          "en": "Góc Lý Tin Real experiments: Galileo's marble acceleration track with bells (Bruce Yeany)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/kjx0vECLxgg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video kjx0vECLxgg có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our equations with a simulation and a real experiment.",
     "Cùng kiểm chứng các công thức bằng một mô phỏng và một thí nghiệm thật."
    ],
    [
     "The car starts at two metres per second and speeds up at one metre per second squared. When does it reach sixteen metres?",
     "Xe bắt đầu với 2 m/s và nhanh dần với 1 m/s². Khi nào xe đi được 16 m?"
    ],
    [
     "Galileo used a ramp and bells. If the marble speeds up uniformly, the distances grow as one, four, nine, sixteen.",
     "Galilei dùng máng nghiêng và chuông. Nếu bi nhanh dần đều, quãng đường tăng theo 1, 4, 9, 16."
    ],
    [
     "Listen to the bells. Do they ring at a steady beat?",
     "Nghe tiếng chuông. Chúng có kêu đều nhịp không?"
    ]
   ],
   "hoiGV": [
    [
     "With v₀ = 2 m/s and a = 1 m/s², when does the car reach x = 16 m?",
     "Với v₀ = 2 m/s, a = 1 m/s², khi nào xe đến x = 16 m?",
     "16 = 2t + 0.5t² → t² + 4t − 32 = 0 → t = 4 s (t = 4 s)."
    ],
    [
     "What is the velocity at that moment? Check with v² − v₀² = 2ad.",
     "Lúc đó vận tốc bằng bao nhiêu? Kiểm tra bằng v² − v₀² = 2ad.",
     "v = 2 + 4 = 6 m/s; 36 − 4 = 32 = 2 × 1 × 16 ✔."
    ],
    [
     "Why are the bells not equally spaced?",
     "Vì sao các chuông không đặt cách đều nhau?",
     "The marble speeds up, so it goes further in each equal time: d ∝ t² (bi nhanh dần nên mỗi khoảng thời gian bằng nhau đi được xa hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Clap with the bells.",
     "Vỗ tay theo nhịp chuông."
    ]
   ],
   "tu": [
    [
     "marble",
     "/ˈmɑːbl/",
     "viên bi"
    ],
    [
     "ramp",
     "/ræmp/",
     "máng nghiêng"
    ],
    [
     "barrier",
     "/ˈbæriə(r)/",
     "vạch chắn"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ lệ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Slide thêm (sau mục IV) để kiểm chứng v = v₀ + at, d = v₀t + ½at², v² − v₀² = 2ad và đồ thị v – t (Phụ lục I), đồng thời thực hiện năng lực số 5.2.NC1b (chọn, dùng phần mềm mô phỏng nhận dạng nhanh dần/chậm dần). Đã tính: t² + 4t − 32 = 0 → t = 4 s (loại −8); v = 6 m/s; 6² − 2² = 32 = 2·1·16; tỉ lệ 1 : 4 : 9 : 16 = 1² : 2² : 3² : 4². Cần mạng: mô phỏng mở tab mới (nhập số rồi nhấn Enter); video bấm “▶ Mở ngay trên slide”. Không có mạng: thả bi trên máng nghiêng của bộ thí nghiệm, đánh dấu vị trí sau mỗi nhịp gõ thước. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập 1: Chú chó con chạy trong ngõ hẹp",
    "en": "Problem 1: A puppy running in a narrow lane"
   },
   "khoi": [
    {
     "hinh": "vl10-bai09/cho-con.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị v – t của chú chó con trong 10 s",
     "chu": {
      "vi": "a) Mô tả chuyển động. b) Tính quãng đường đi được và độ dịch chuyển sau 2 s, 4 s, 7 s, 10 s.",
      "en": "a) Describe the motion. b) Find the distance travelled and the displacement after 2 s, 4 s, 7 s and 10 s."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Giai đoạn",
        "en": "Stage"
       },
       {
        "vi": "Chuyển động",
        "en": "Motion"
       },
       {
        "vi": "Sau t",
        "en": "After t"
       },
       {
        "vi": "s (m)",
        "en": "s (m)"
       },
       {
        "vi": "d (m)",
        "en": "d (m)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0 – 2 s",
         "en": "0 – 2 s"
        },
        {
         "vi": "đều, v = 1 m/s",
         "en": "constant, v = 1 m/s"
        },
        {
         "vi": "2 s",
         "en": "2 s"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "2",
         "en": "2"
        }
       ],
       [
        {
         "vi": "2 – 4 s",
         "en": "2 – 4 s"
        },
        {
         "vi": "nhanh dần đều, a = 1 m/s²",
         "en": "speeds up, a = 1 m/s²"
        },
        {
         "vi": "4 s",
         "en": "4 s"
        },
        {
         "vi": "2 + 4 = 6",
         "en": "2 + 4 = 6"
        },
        {
         "vi": "6",
         "en": "6"
        }
       ],
       [
        {
         "vi": "4 – 7 s",
         "en": "4 – 7 s"
        },
        {
         "vi": "chậm dần đều, a = −1 m/s²",
         "en": "slows down, a = −1 m/s²"
        },
        {
         "vi": "7 s",
         "en": "7 s"
        },
        {
         "vi": "6 + 4,5 = 10,5",
         "en": "6 + 4.5 = 10.5"
        },
        {
         "vi": "10,5",
         "en": "10.5"
        }
       ],
       [
        {
         "vi": "7 – 8 s",
         "en": "7 – 8 s"
        },
        {
         "vi": "đứng yên",
         "en": "at rest"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "8 – 10 s",
         "en": "8 – 10 s"
        },
        {
         "vi": "8–9 s: nhanh dần đều chiều âm (a = −1 m/s²); 9–10 s: đều, v = −1 m/s",
         "en": "8–9 s: speeds up in the negative direction (a = −1 m/s²); 9–10 s: constant, v = −1 m/s"
        },
        {
         "vi": "10 s",
         "en": "10 s"
        },
        {
         "vi": "10,5 + 0,5 + 1 = 12",
         "en": "10.5 + 0.5 + 1 = 12"
        },
        {
         "vi": "10,5 − 0,5 − 1 = 9",
         "en": "10.5 − 0.5 − 1 = 9"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kiểm tra bằng công thức, ví dụ 2 – 4 s: d = v₀t + ½at² = 1·2 + ½·1·2² = 4 m; 4 – 7 s: d = 3·3 + ½·(−1)·3² = 4,5 m ✔",
      "en": "Check with the equations, for example 2 – 4 s: d = v₀t + ½at² = 1 × 2 + ½ × 1 × 2² = 4 m; 4 – 7 s: d = 3 × 3 + ½ × (−1) × 3² = 4.5 m ✔"
     }
    }
   ],
   "giang": [
    [
     "Find the area of each part of the graph.",
     "Tính diện tích từng phần của đồ thị."
    ],
    [
     "After eight seconds, the puppy runs back. The displacement gets smaller, but the distance gets bigger.",
     "Sau giây thứ 8, chó con chạy ngược lại. Độ dịch chuyển giảm nhưng quãng đường vẫn tăng."
    ]
   ],
   "hoiGV": [
    [
     "Why is the distance after 10 s bigger than the displacement?",
     "Vì sao sau 10 s quãng đường lớn hơn độ dịch chuyển?",
     "The puppy changes direction (chó con đổi chiều chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Each group does one stage, then we put the answers together.",
     "Mỗi nhóm làm một giai đoạn, sau đó ghép đáp số."
    ]
   ],
   "tu": [
    [
     "puppy",
     "/ˈpʌpi/",
     "chó con"
    ],
    [
     "lane",
     "/leɪn/",
     "ngõ, làn"
    ],
    [
     "stage",
     "/steɪdʒ/",
     "giai đoạn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo. — Theo PowerPoint của thầy, “Bài tập 1” (Hình 9.5; đáp số s = d = 2 m, 6 m, 10,5 m; sau 10 s: s = 12 m, d = 9 m). Mô tả trong PowerPoint có chỗ gõ nhầm (“từ giây 4 đến giây 8: dừng lại”, “a = (0 − 3)/(7 − 4) = 2/2”, đơn vị “m/s” cho quãng đường) – slide đã sửa theo đồ thị. Đã tính lại: 1·2 = 2; (1 + 3)·2/2 = 4; 3·3/2 = 4,5; 8–9 s: ½·1·1 = 0,5; 9–10 s: 1."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập 2: Vận động viên xe đạp qua vạch đích",
    "en": "Problem 2: A cyclist crosses the finish line"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một vận động viên đua xe đạp đường dài vượt qua vạch đích với tốc độ 10 m/s, sau đó đi chậm dần đều thêm 20 m mới dừng lại. Coi chuyển động là thẳng. a) Tính gia tốc. b) Tính thời gian từ khi cán đích đến khi dừng. c) Tính vận tốc trung bình trên quãng đường dừng xe.",
      "en": "A long-distance cyclist crosses the finish line at 10 m/s, then slows down uniformly for 20 m and stops. Take the motion as a straight line. a) Find the acceleration. b) Find the time from the finish line until the cyclist stops. c) Find the average velocity over the stopping distance."
     }
    },
    {
     "ds": [
      {
       "vi": "a) v² − v₀² = 2ad → 0 − 10² = 2·a·20 → a = −100 / 40 = **−2,5 m/s²**.",
       "en": "a) v² − v₀² = 2ad → 0 − 10² = 2 × a × 20 → a = −100 ÷ 40 = **−2.5 m/s²**."
      },
      {
       "vi": "b) Δt = Δv / a = (0 − 10) / (−2,5) = **4 s**.",
       "en": "b) Δt = Δv ÷ a = (0 − 10) ÷ (−2.5) = **4 s**."
      },
      {
       "vi": "c) v_tb = d / t = 20 / 4 = **5 m/s**.",
       "en": "c) v_tb = d ÷ t = 20 ÷ 4 = **5 m/s**."
      }
     ]
    }
   ],
   "giang": [
    [
     "We know v nought, v and d, but not t. Which equation do we use?",
     "Ta biết v₀, v và d, chưa biết t. Dùng công thức nào?"
    ],
    [
     "We use v squared minus v nought squared equals two a d.",
     "Dùng v² − v₀² = 2ad."
    ]
   ],
   "hoiGV": [
    [
     "Check part c another way.",
     "Kiểm tra câu c bằng cách khác.",
     "For uniform acceleration, v_tb = (v₀ + v) ÷ 2 = (10 + 0) ÷ 2 = 5 m/s."
    ]
   ],
   "lenh": [
    [
     "Write the given data first.",
     "Viết tóm tắt trước."
    ]
   ],
   "tu": [
    [
     "finish line",
     "/ˈfɪnɪʃ laɪn/",
     "vạch đích"
    ],
    [
     "cyclist",
     "/ˈsaɪklɪst/",
     "người đi xe đạp, vận động viên xe đạp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Bài tập 2” (đáp số a = −2,5 m/s²; 4 s; 5 m/s). Đã tính lại. Gợi ý thêm: với chuyển động biến đổi đều v_tb = (v₀ + v)/2."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Mô hình dự báo: Xe sẽ ở đâu sau 8 giây?",
    "en": "A prediction model: Where will the car be after 8 seconds?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Vị trí một xe tăng tốc đo từ video (số liệu minh hoạ). Mô hình: **x = v₀t + ½at²** (x₀ = 0). Nhập vào bảng tính, ô C2: `=$F$1*A2+0.5*$F$2*A2^2` (F1 = v₀, F2 = a).",
         "en": "The position of a car that speeds up, measured from a video (illustrative data). Model: **x = v₀t + ½at²** (x₀ = 0). In a spreadsheet, cell C2: `=$F$1*A2+0.5*$F$2*A2^2` (F1 = v₀, F2 = a)."
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "x đo (m)",
           "en": "x measured (m)"
          },
          {
           "vi": "Thử 1: v₀ = 2, a = 1",
           "en": "Try 1: v₀ = 2, a = 1"
          },
          {
           "vi": "Thử 2: v₀ = 2, a = 1,2",
           "en": "Try 2: v₀ = 2, a = 1.2"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "2,7",
            "en": "2.7"
           },
           {
            "vi": "2,5",
            "en": "2.5"
           },
           {
            "vi": "2,6",
            "en": "2.6"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "6,3",
            "en": "6.3"
           },
           {
            "vi": "6,0",
            "en": "6.0"
           },
           {
            "vi": "6,4",
            "en": "6.4"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "11,5",
            "en": "11.5"
           },
           {
            "vi": "10,5",
            "en": "10.5"
           },
           {
            "vi": "11,4",
            "en": "11.4"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "17,5",
            "en": "17.5"
           },
           {
            "vi": "16,0",
            "en": "16.0"
           },
           {
            "vi": "17,6",
            "en": "17.6"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "25,1",
            "en": "25.1"
           },
           {
            "vi": "22,5",
            "en": "22.5"
           },
           {
            "vi": "25,0",
            "en": "25.0"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Kiểm thử [NLd]:** thử 1 lệch dần (2,6 m ở t = 5 s) → tăng a; thử 2 lệch không quá 0,1 m → giữ.",
          "en": "**Test [NLd]:** try 1 drifts away (2.6 m at t = 5 s) → increase a; try 2 is within 0.1 m → keep it."
         },
         {
          "vi": "**Dự báo [NLc]:** t = 8 s: x = 2·8 + ½·1,2·8² = **54,4 m**; v = 2 + 1,2·8 = **11,6 m/s**.",
          "en": "**Predict [NLc]:** t = 8 s: x = 2 × 8 + ½ × 1.2 × 8² = **54.4 m**; v = 2 + 1.2 × 8 = **11.6 m/s**."
         },
         {
          "vi": "Hỏi trợ lí AI cùng câu hỏi, so sánh với kết quả trên; nếu khác → tìm xem AI hay mình sai ở bước nào.",
          "en": "Ask an AI assistant the same question and compare. If the answers differ, find who made a mistake and in which step."
         },
         {
          "vi": "Giới hạn: dự báo chỉ đúng khi a vẫn không đổi – nếu xe phanh, mô hình sai.",
          "en": "Limit: the prediction is right only while a stays constant – if the car brakes, the model is wrong."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Mô hình dự báo vị trí xe bị lệch ngày càng nhiều so với số đo. Nên làm gì?",
          "en": "The model's predicted positions move further and further from the measurements. What should we do?"
         },
         "chon": [
          {
           "vi": "Điều chỉnh tham số (v₀, a) rồi kiểm thử lại",
           "en": "Adjust the parameters (v₀, a) and test again"
          },
          {
           "vi": "Sửa số đo cho khớp với mô hình",
           "en": "Change the measurements to fit the model"
          },
          {
           "vi": "Tin mô hình, bỏ qua số đo",
           "en": "Trust the model and ignore the data"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Số liệu thật là chuẩn; mô hình phải được điều chỉnh để khớp thực tế, không sửa số liệu.",
          "en": "Real data come first; we adjust the model to match reality, never the data."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A prediction model uses an equation and some parameters.",
     "Mô hình dự báo dùng một công thức và một số tham số."
    ],
    [
     "We test the model with real data and adjust the parameters.",
     "Ta kiểm thử mô hình bằng số liệu thật và điều chỉnh tham số."
    ],
    [
     "When it fits well, we can use it to predict the future.",
     "Khi khớp tốt, ta dùng nó để dự báo tương lai."
    ]
   ],
   "hoiGV": [
    [
     "Why is try 2 better than try 1?",
     "Vì sao thử 2 tốt hơn thử 1?",
     "Its values are much closer to the measured values (gần số đo hơn)."
    ],
    [
     "Can this model predict the car's position after 60 seconds?",
     "Mô hình này có dự báo được vị trí xe sau 60 giây không?",
     "Not reliably – the car will not keep the same acceleration for so long (không chắc, gia tốc khó giữ không đổi)."
    ]
   ],
   "lenh": [
    [
     "Change a in cell F2 and watch the numbers.",
     "Đổi a ở ô F2 và quan sát các số."
    ]
   ],
   "tu": [
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "adjust",
     "/əˈdʒʌst/",
     "điều chỉnh"
    ],
    [
     "predictive AI",
     "/prɪˈdɪktɪv ˌeɪ ˈaɪ/",
     "AI dự báo"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (Predictive AI dự báo vị trí, vận tốc) và khung 3439 NLc (tuỳ chỉnh mô hình, dùng AI kiểm chứng công thức), NLd (kiểm thử, điều chỉnh v₀, a) của Phụ lục I/III. SỐ LIỆU MINH HOẠ, tạo từ x = 2t + 0,6t² có thêm sai số nhỏ. Đã tính lại: thử 1: 2,5; 6,0; 10,5; 16,0; 22,5; thử 2: 2,6; 6,4; 11,4; 17,6; 25,0; t = 8 s: 16 + 38,4 = 54,4 m; v = 11,6 m/s. Google Trang tính cài tiếng Việt có thể cần dấu ; thay dấu , trong hàm. Không có máy: tính tay 2 hàng."
  },
  {
   "them": true,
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
         "vi": "v₀ = 5 m/s, a = 2 m/s². Vận tốc sau 3 s là",
         "en": "v₀ = 5 m/s, a = 2 m/s². The velocity after 3 s is"
        },
        "chon": [
         "11 m/s",
         "6 m/s",
         "10 m/s",
         "30 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v = 5 + 2·3 = 11 m/s.",
         "en": "v = 5 + 2 × 3 = 11 m/s."
        }
       },
       {
        "cau": {
         "vi": "Xe bắt đầu chạy với a = 0,5 m/s². Quãng đường đi được trong 20 s là",
         "en": "A car starts from rest with a = 0.5 m/s². The distance in 20 s is"
        },
        "chon": [
         "10 m",
         "100 m",
         "200 m",
         "5 m"
        ],
        "dung": 1,
        "dap": {
         "vi": "d = ½·0,5·20² = 100 m.",
         "en": "d = ½ × 0.5 × 20² = 100 m."
        }
       },
       {
        "cau": {
         "vi": "Xe tăng tốc từ nghỉ đến 20 m/s trên quãng đường 100 m. Gia tốc của xe?",
         "en": "A car speeds up from rest to 20 m/s over 100 m. Its acceleration?"
        },
        "dap": {
         "vi": "a = (20² − 0) / (2·100) = 2 m/s².",
         "en": "a = (20² − 0) ÷ (2 × 100) = 2 m/s²."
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
         "vi": "Đồ thị v – t là đường thẳng đi xuống, v > 0. Vật chuyển động thế nào?",
         "en": "A v–t graph is a straight line going down, with v > 0. How does the object move?"
        },
        "chon": [
         "chậm dần đều / slowing down uniformly",
         "nhanh dần đều / speeding up uniformly",
         "thẳng đều / constant velocity"
        ],
        "dung": 0,
        "dap": {
         "vi": "a < 0, v > 0 → a·v < 0: chậm dần đều.",
         "en": "a < 0, v > 0 → a·v < 0: slowing down uniformly."
        }
       },
       {
        "cau": {
         "vi": "Ô tô chạy 72 km/h thì hãm phanh với a = −4 m/s². Quãng đường đến khi dừng?",
         "en": "A car at 72 km/h brakes with a = −4 m/s². What is the stopping distance?"
        },
        "dap": {
         "vi": "v₀ = 20 m/s; d = (0 − 20²) / (2·(−4)) = 50 m.",
         "en": "v₀ = 20 m/s; d = (0 − 20²) ÷ (2 × (−4)) = 50 m."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: v = v₀ + at",
         "en": "Read aloud in English: v = v₀ + at"
        },
        "dap": {
         "vi": "“v equals v nought plus a t.”",
         "en": "“v equals v nought plus a t.”"
        }
       },
       {
        "cau": {
         "vi": "Phương trình chuyển động x = 10 + 4t − t² (x: m, t: s). Tìm x₀, v₀, a và vận tốc lúc t = 2 s.",
         "en": "The equation of motion is x = 10 + 4t − t² (x in m, t in s). Find x₀, v₀, a and the velocity at t = 2 s."
        },
        "dap": {
         "vi": "x₀ = 10 m; v₀ = 4 m/s; ½a = −1 → a = −2 m/s²; v = 4 − 2·2 = 0.",
         "en": "x₀ = 10 m; v₀ = 4 m/s; ½a = −1 → a = −2 m/s²; v = 4 − 2 × 2 = 0."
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
     "Choose the right equation first.",
     "Chọn đúng công thức trước."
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
     "You have thirty seconds for each box.",
     "Mỗi hộp các em có 30 giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Phần thêm (Tiết 2 đã đủ thời lượng với các bài tập của PowerPoint). Dùng khi còn giờ hoặc tiết ôn tập. Đã tính lại mọi đáp số: 11; 100; 2; 50 m; x₀ = 10, v₀ = 4, a = −2, v(2) = 0."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: quãng đường phanh",
    "en": "Period 2 · Activity 4. Application: braking distance"
   },
   "tieu": {
    "vi": "Vận dụng: Vận động viên xe đạp trên đường thẳng",
    "en": "Real life: A cyclist on a straight road"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vận tốc của vận động viên tại mỗi thời điểm được ghi trong bảng. Vẽ đồ thị v – t (trên giấy hoặc bảng tính) và mô tả tính chất chuyển động.",
      "en": "The table shows the cyclist's velocity at different times. Draw the v–t graph (on paper or in a spreadsheet) and describe the motion."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "5",
        "en": "5"
       },
       {
        "vi": "10",
        "en": "10"
       },
       {
        "vi": "15",
        "en": "15"
       },
       {
        "vi": "20",
        "en": "20"
       },
       {
        "vi": "25",
        "en": "25"
       },
       {
        "vi": "30",
        "en": "30"
       },
       {
        "vi": "35",
        "en": "35"
       },
       {
        "vi": "40",
        "en": "40"
       },
       {
        "vi": "45",
        "en": "45"
       },
       {
        "vi": "50",
        "en": "50"
       }
      ],
      "hang": [
       [
        {
         "vi": "v (m/s)",
         "en": "v (m/s)"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "9",
         "en": "9"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "14",
         "en": "14"
        },
        {
         "vi": "16",
         "en": "16"
        },
        {
         "vi": "16",
         "en": "16"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Gợi ý: 0–5 s đều; 5–10 s nhanh dần (a = 0,6 m/s²); 10–20 s nhanh dần (a = 0,2 m/s²); 20–30 s đều; 30–45 s nhanh dần đều (a = 0,4 m/s²); 45–50 s đều.",
      "en": "Hint: 0–5 s constant; 5–10 s speeding up (a = 0.6 m/s²); 10–20 s speeding up (a = 0.2 m/s²); 20–30 s constant; 30–45 s uniform speeding up (a = 0.4 m/s²); 45–50 s constant."
     }
    },
    {
     "p": {
      "vi": "**Sản phẩm số [3.1.NC1b]:** thiết kế sơ đồ tư duy số (hoặc 3–4 slide) tóm tắt 4 công thức và 3 dạng đồ thị v – t của bài.",
      "en": "**Digital product [3.1.NC1b]:** design a digital mind map (or 3–4 slides) that sums up the 4 equations and the 3 kinds of v–t graphs."
     }
    }
   ],
   "giang": [
    [
     "Real motion often has several stages. Each stage can be uniform or uniformly accelerated.",
     "Chuyển động thực thường có nhiều giai đoạn. Mỗi giai đoạn có thể đều hoặc biến đổi đều."
    ],
    [
     "Draw the graph at home and describe each stage.",
     "Ở nhà các em vẽ đồ thị và mô tả từng giai đoạn."
    ]
   ],
   "hoiGV": [
    [
     "From 30 s to 45 s, is the acceleration constant? How do you know?",
     "Từ 30 s đến 45 s gia tốc có không đổi không? Vì sao?",
     "Yes – v increases by 2 m/s every 5 s (mỗi 5 s tăng 2 m/s)."
    ]
   ],
   "lenh": [
    [
     "Do this at home and send me your file.",
     "Làm ở nhà và gửi tệp cho thầy/cô."
    ]
   ],
   "tu": [
    [
     "stage",
     "/steɪdʒ/",
     "giai đoạn"
    ],
    [
     "digital product",
     "/ˈdɪdʒɪtl ˈprɒdʌkt/",
     "sản phẩm số"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, phần “Vận dụng” (Bài 1: bảng vận tốc vận động viên xe đạp – vẽ đồ thị v – t, mô tả; Bài 2: xe máy theo đồ thị). Lưu ý: trang 43 SGK chỉ có Bài 1 (chó con) và Bài 2 (vận động viên xe đạp qua vạch đích, 10 m/s, 20 m) – đã dùng ở slide 16, 17; bảng vận tốc xe đạp ở đây theo PowerPoint, không phải bài tập trang 43 (đối chiếu lời giải SGK trên vietjack.com, 13/12/2026). Gợi ý đã tính lại: (8 − 5)/5 = 0,6; (10 − 8)/10 = 0,2; (16 − 10)/15 = 0,4 m/s². Ghi chú: 10–20 s vận tốc tăng 1 m/s mỗi 5 s (đoạn 5–10 s tăng 3 m/s) nên 5–20 s không phải một đoạn biến đổi đều. Sơ đồ tư duy số theo năng lực 3.1.NC1b."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: quãng đường phanh",
    "en": "Period 2 · Activity 4. Application: braking distance"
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
        "uniformly accelerated motion",
        "chuyển động thẳng biến đổi đều"
       ],
       [
        "initial velocity",
        "vận tốc ban đầu"
       ],
       [
        "velocity–time graph",
        "đồ thị vận tốc – thời gian"
       ],
       [
        "area under the graph",
        "diện tích dưới đồ thị"
       ],
       [
        "constant acceleration",
        "gia tốc không đổi"
       ],
       [
        "instantaneous velocity",
        "vận tốc tức thời"
       ],
       [
        "slope",
        "độ dốc"
       ],
       [
        "stopping distance",
        "quãng đường dừng xe"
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
     "What does the slope of a v–t graph tell us?",
     "Độ dốc của đồ thị v – t cho biết gì?",
     "The acceleration (gia tốc)."
    ]
   ],
   "lenh": [
    [
     "Read it aloud, please.",
     "Em đọc to nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Theo tài liệu tập huấn: đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp đầu là từ khoá của bảng từ vựng (slide 4): uniformly accelerated motion, initial velocity, velocity–time graph, area under the graph, constant acceleration."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: quãng đường phanh",
    "en": "Period 2 · Activity 4. Application: braking distance"
   },
   "tieu": {
    "vi": "Ôn tập: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Trong chuyển động thẳng biến đổi đều, gia tốc không đổi.",
        "en": "In uniformly accelerated linear motion, the acceleration is constant.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Đồ thị v – t của chuyển động thẳng biến đổi đều là một đường cong.",
        "en": "The v–t graph of uniformly accelerated motion is a curve.",
        "dung": false,
        "giai": {
         "vi": "Sai. v = v₀ + at là hàm bậc nhất → đường thẳng.",
         "en": "False. v = v₀ + at is linear → a straight line."
        }
       },
       {
        "vi": "Diện tích dưới đồ thị v – t cho biết độ dịch chuyển.",
        "en": "The area under a v–t graph gives the displacement.",
        "dung": true,
        "giai": {
         "vi": "Đúng (phần dưới trục t mang dấu âm).",
         "en": "True (the area below the t-axis is negative)."
        }
       },
       {
        "vi": "Công thức v² − v₀² = 2ad có chứa thời gian t.",
        "en": "The equation v² − v₀² = 2ad contains the time t.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đây là công thức không chứa t.",
         "en": "False. It is the equation without t."
        }
       },
       {
        "vi": "Chuyển động chậm dần đều thì a⃗ ngược chiều v⃗.",
        "en": "When slowing down uniformly, a⃗ is opposite to v⃗.",
        "dung": true,
        "giai": {
         "vi": "Đúng, a·v < 0.",
         "en": "True, a·v < 0."
        }
       },
       {
        "vi": "Vật xuất phát từ nghỉ thì d = ½at².",
        "en": "For an object starting from rest, d = ½at².",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì v₀ = 0.",
         "en": "True, because v₀ = 0."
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
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "tu": [
    [
     "curve",
     "/kɜːv/",
     "đường cong"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: quãng đường phanh",
    "en": "Period 2 · Activity 4. Application: braking distance"
   },
   "tieu": {
    "vi": "Nội dung cần nắm – Nhiệm vụ về nhà",
    "en": "Key points – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chuyển động thẳng biến đổi đều: quỹ đạo thẳng, **a = hằng số**; nhanh dần đều: a⃗ cùng chiều v⃗; chậm dần đều: a⃗ ngược chiều v⃗.",
       "en": "Uniformly accelerated linear motion: straight path, **a = constant**; speeding up: a⃗ same direction as v⃗; slowing down: a⃗ opposite to v⃗."
      },
      {
       "vi": "**v = v₀ + at** – đồ thị v – t là đường thẳng, độ dốc = a.",
       "en": "**v = v₀ + at** – the v–t graph is a straight line; its slope = a."
      },
      {
       "vi": "**d = v₀t + ½at²** = diện tích dưới đồ thị v – t; **x = x₀ + v₀t + ½at²**.",
       "en": "**d = v₀t + ½at²** = the area under the v–t graph; **x = x₀ + v₀t + ½at²**."
      },
      {
       "vi": "**v² − v₀² = 2ad** (không chứa t).",
       "en": "**v² − v₀² = 2ad** (no t)."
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
       "vi": "Học bài, hoàn thành bài tập trang 43 SGK (Bài 1 chú chó con, Bài 2 vận động viên xe đạp qua vạch đích – đã chữa ở slide 16, 17) và bài vận dụng (slide 20).",
       "en": "Revise the lesson and finish the exercises on page 43 of the textbook (Problem 1: the puppy; Problem 2: the cyclist at the finish line – done on slides 16 and 17) and the real-life task (slide 20)."
      },
      {
       "vi": "Hoàn thành sơ đồ tư duy số về các công thức (slide 20) và bảng tính mô hình dự báo (slide 18).",
       "en": "Finish your digital mind map of the equations (slide 20) and the prediction spreadsheet (slide 18)."
      },
      {
       "vi": "Xem trước Bài 10. Sự rơi tự do.",
       "en": "Read Lesson 10. Free fall."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up the four equations of uniformly accelerated motion.",
     "Cùng tổng kết bốn công thức của chuyển động biến đổi đều."
    ],
    [
     "Next lesson, we study free fall – a special case of this motion.",
     "Bài sau chúng ta học sự rơi tự do – một trường hợp riêng của chuyển động này."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "Which equation do you use if you do not know the time?",
     "Không biết thời gian thì dùng công thức nào?",
     "v² − v₀² = 2ad."
    ]
   ],
   "lenh": [
    [
     "Write down your homework.",
     "Ghi bài tập về nhà."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "free fall",
     "/friː fɔːl/",
     "rơi tự do"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nội dung cần nắm” (I – IV) và nhiệm vụ “Học bài và làm bài tập trang 43 SGK; xem trước Bài 10”. Trang bai/vl10-chuyen-dong-bien-doi-deu và 3 đề luyện tập Bài 9 trên trang để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 10. Sự rơi tự do.",
      "en": "See you in Lesson 10. Free fall."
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
