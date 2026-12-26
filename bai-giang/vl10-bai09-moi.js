/* Bài giảng song ngữ – Bài 9. Chuyển động thẳng biến đổi đều – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai09.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: v = v₀ + at; d = v₀t + at²/2; v² − v₀² = 2ad. v₀ = 2 m/s, a = 1 m/s²: t = 1 → v = 3, d = 2,5; t = 2 → v = 4, d = 6; t = 4 → v = 6, d = 16 m (diện tích hình thang (2 + 6)·4/2 = 16); 6² − 2² = 32 = 2·1·16. Hãm phanh v₀ = 10 m/s, a = −2 m/s²: dừng sau 5 s, d = 25 m. Từ trạng thái nghỉ, quãng đường trong các giây liên tiếp tỉ lệ 1 : 3 : 5 : 7. AI sai: d = v·t = 6·4 = 24 m.
   Bài cũ vl10-bai09 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai09-moi",
 "tomTat": "../#/bai/bai-9-chuyen-dong-thang-bien-doi-deu",
 "tieuDe": {
  "vi": "Bài 9. Chuyển động thẳng biến đổi đều (khung Góc Lý Tin)",
  "en": "Lesson 9. Uniformly accelerated linear motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 8 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máng nghiêng (thước dài hoặc ống nhựa bổ đôi), viên bi, đồng hồ bấm giây hoặc điện thoại quay chậm.",
     "en": "A sloping track (a long ruler or half a plastic pipe), a marble and a stopwatch or a phone's slow-motion camera."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về quãng đường mỗi giây; dự đoán.",
     "en": "Spark curiosity about the distance each second; predict."
    },
    "noiDung": {
     "vi": "Video máng lăn có chuông; câu dự đoán.",
     "en": "Video of the track with bells; prediction question."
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
     "vi": "Đọc v, d theo t với hai bộ v₀, a; bật tô diện tích.",
     "en": "Read v and d against t for two sets of v₀ and a; shade the area."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-bien-doi-deu; bảng số liệu.",
     "en": "Simulation vl10-bien-doi-deu; data table."
    },
    "sanPham": {
     "vi": "Bảng t, v, d.",
     "en": "A table of t, v, d."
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
     "vi": "Vẽ v – t, tính hệ số góc và diện tích, so với d đọc được.",
     "en": "Plot v – t, find its slope and area and compare with the d you read."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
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
     "vi": "Kiến thức: chuyển động thẳng biến đổi đều",
     "en": "Explain: uniformly accelerated linear motion"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ba công thức song ngữ; giải ví dụ.",
     "en": "State the three equations in both languages; solve an example."
    },
    "noiDung": {
     "vi": "v = v₀ + at; d = v₀t + at²/2; v² − v₀² = 2ad; nhanh dần: a cùng dấu v; chậm dần: a ngược dấu v.",
     "en": "v = v₀ + at; d = v₀t + at²/2; v² − v₀² = 2ad; speeding up: a has the same sign as v; slowing down: opposite sign."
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
     "vi": "Phản biện lời giải AI tính d = v·t.",
     "en": "Question an AI solution that uses d = v·t."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, d = 16 m.",
     "en": "The mistake named and d = 16 m."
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
     "vi": "Luyện tập, vận dụng vào quãng đường phanh; củng cố từ vựng.",
     "en": "Practise and apply to braking distance; review vocabulary."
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
    "vi": "Bài 9. Chuyển động thẳng biến đổi đều",
    "en": "Lesson 9. Uniformly accelerated linear motion"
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
      "vi": "Máng lăn có chuông của Galilei → đọc vận tốc, quãng đường trên mô phỏng → tự rút ra v = v₀ + at, d = v₀t + at²/2 từ đồ thị v – t → kiểm chứng, phản biện cùng AI",
      "en": "Galileo's track with bells → read velocity and distance on the simulation → find v = v₀ + at and d = v₀t + at²/2 from the v – t graph yourself → check and question it with AI"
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
     "Good morning, class. A ball rolls down a ramp. Does it cover the same distance every second?",
     "Chào cả lớp. Viên bi lăn xuống dốc. Mỗi giây nó đi được quãng đường bằng nhau không?"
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
     "uniformly accelerated motion",
     "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/",
     "chuyển động thẳng biến đổi đều"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-bien-doi-deu (v₀ −6 đến 12 m/s, a −3 đến 3 m/s²; đồ thị v – t có tô diện tích, đọc v và d theo t). Bài cũ (vl10-bai09) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chuyển động thẳng nhanh dần đều, chậm dần đều và đồ thị v – t.",
       "en": "**Recognise** uniformly speeding-up and slowing-down motion and the v – t graph."
      },
      {
       "vi": "**Đọc vận tốc, quãng đường trên mô phỏng**, xử lí bằng bảng tính để tìm a và quãng đường từ đồ thị.",
       "en": "**Read velocity and distance on the simulation** and use a spreadsheet to find a and the distance from the graph."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** các công thức v = v₀ + at, d = v₀t + at²/2, v² − v₀² = 2ad.",
       "en": "**State v = v₀ + at, d = v₀t + at²/2 and v² − v₀² = 2ad in Vietnamese and in English**."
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
         "vi": "Xem máng lăn có chuông; dự đoán",
         "en": "Watch the track with bells; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc v, d trên mô phỏng",
         "en": "Read v and d on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị v – t, diện tích",
         "en": "Spreadsheet: v – t graph, area"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Công thức biến đổi đều song ngữ",
         "en": "Equations of motion in two languages"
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
         "vi": "Đề có lời giải trên trang, phanh xe, khoảng cách an toàn",
         "en": "Practice test with solutions on the site, braking, safe distance"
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
         "vi": "uniformly accelerated motion",
         "en": "uniformly accelerated motion"
        },
        {
         "vi": "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/",
         "en": "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/"
        },
        {
         "vi": "chuyển động thẳng biến đổi đều",
         "en": "chuyển động thẳng biến đổi đều"
        }
       ],
       [
        {
         "vi": "initial velocity",
         "en": "initial velocity"
        },
        {
         "vi": "/ɪˈnɪʃl vəˈlɒsəti/",
         "en": "/ɪˈnɪʃl vəˈlɒsəti/"
        },
        {
         "vi": "vận tốc ban đầu",
         "en": "vận tốc ban đầu"
        }
       ],
       [
        {
         "vi": "equations of motion",
         "en": "equations of motion"
        },
        {
         "vi": "/ɪˈkweɪʒnz əv ˈməʊʃn/",
         "en": "/ɪˈkweɪʒnz əv ˈməʊʃn/"
        },
        {
         "vi": "các công thức của chuyển động",
         "en": "các công thức của chuyển động"
        }
       ],
       [
        {
         "vi": "velocity–time graph (v–t graph)",
         "en": "velocity–time graph (v–t graph)"
        },
        {
         "vi": "/vəˈlɒsəti taɪm ɡrɑːf/",
         "en": "/vəˈlɒsəti taɪm ɡrɑːf/"
        },
        {
         "vi": "đồ thị vận tốc – thời gian",
         "en": "đồ thị vận tốc – thời gian"
        }
       ],
       [
        {
         "vi": "segment (of a graph)",
         "en": "segment (of a graph)"
        },
        {
         "vi": "/ˈseɡmənt/",
         "en": "/ˈseɡmənt/"
        },
        {
         "vi": "đoạn (trên đồ thị)",
         "en": "đoạn (trên đồ thị)"
        }
       ],
       [
        {
         "vi": "area under the graph",
         "en": "area under the graph"
        },
        {
         "vi": "/ˈeəriə ˈʌndə ðə ɡrɑːf/",
         "en": "/ˈeəriə ˈʌndə ðə ɡrɑːf/"
        },
        {
         "vi": "diện tích dưới đồ thị",
         "en": "diện tích dưới đồ thị"
        }
       ],
       [
        {
         "vi": "trapezium",
         "en": "trapezium"
        },
        {
         "vi": "/trəˈpiːziəm/",
         "en": "/trəˈpiːziəm/"
        },
        {
         "vi": "hình thang",
         "en": "hình thang"
        }
       ],
       [
        {
         "vi": "derive (a formula)",
         "en": "derive (a formula)"
        },
        {
         "vi": "/dɪˈraɪv/",
         "en": "/dɪˈraɪv/"
        },
        {
         "vi": "suy ra / chứng minh (công thức)",
         "en": "suy ra / chứng minh (công thức)"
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
     "uniformly accelerated motion",
     "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd ˈməʊʃn/",
     "chuyển động thẳng biến đổi đều"
    ],
    [
     "initial velocity",
     "/ɪˈnɪʃl vəˈlɒsəti/",
     "vận tốc ban đầu"
    ],
    [
     "equations of motion",
     "/ɪˈkweɪʒnz əv ˈməʊʃn/",
     "các công thức của chuyển động"
    ],
    [
     "velocity–time graph (v–t graph)",
     "/vəˈlɒsəti taɪm ɡrɑːf/",
     "đồ thị vận tốc – thời gian"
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
    "vi": "Thí nghiệm thật: máng lăn có chuông của Galilei",
    "en": "Real experiment: Galileo's track with bells"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Máng lăn có chuông của Galilei: bi lăn nhanh dần đều (Bruce Yeany)",
       "en": "Galileo's marble acceleration track with bells (Bruce Yeany)"
      },
      "yt": "kjx0vECLxgg",
      "nguon": "YouTube – kênh Homemade Science with Bruce Yeany, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Các chuông trên máng được đặt sao cho bi chạm chuông theo nhịp đều.",
        "en": "The bells on the track are placed so the marble hits them at a steady beat."
       },
       {
        "vi": "Khoảng cách giữa các chuông thay đổi thế nào?",
        "en": "How does the spacing between the bells change?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuông xa nhau dần nhưng tiếng kêu đều nhịp cho thấy bi",
       "en": "Bells further and further apart but ringing at a steady beat shows the marble"
      },
      "chon": [
       {
        "vi": "chuyển động nhanh dần.",
        "en": "is speeding up."
       },
       {
        "vi": "chuyển động đều.",
        "en": "moves at constant speed."
       },
       {
        "vi": "chậm dần.",
        "en": "is slowing down."
       },
       {
        "vi": "đứng yên.",
        "en": "is at rest."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trong những khoảng thời gian bằng nhau bi đi quãng đường ngày càng dài, theo tỉ lệ 1 : 3 : 5 : 7.",
       "en": "In equal times the marble covers longer and longer distances, in the ratio 1 : 3 : 5 : 7."
      }
     }
    }
   ],
   "giang": [
    [
     "Listen to the rhythm of the bells.",
     "Nghe nhịp của tiếng chuông."
    ]
   ],
   "meo": "Làm thật: cho bi lăn trên thước dài nghiêng, quay chậm bằng điện thoại."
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
      "vi": "Bi bắt đầu lăn từ trạng thái nghỉ. Quãng đường đi trong giây thứ 2 so với giây thứ 1 là",
      "en": "A marble starts from rest. The distance in the 2nd second compared with the 1st is"
     }
    },
    {
     "ds": [
      {
       "vi": "A. bằng nhau.",
       "en": "A. the same."
      },
      {
       "vi": "B. gấp đôi.",
       "en": "B. twice as far."
      },
      {
       "vi": "C. gấp ba.",
       "en": "C. three times as far."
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
    "vi": "Đọc trên mô phỏng",
    "en": "Read on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Chuyển động thẳng biến đổi đều (mô phỏng của Góc Lý Tin)",
       "en": "Uniformly accelerated motion (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-bien-doi-deu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   "giang": [
    [
     "Pause and read the velocity and the distance.",
     "Dừng và đọc vận tốc, quãng đường."
    ]
   ],
   "lenh": [
    [
     "Compare the shaded area with the distance.",
     "So diện tích tô với quãng đường."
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
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "v (m/s)",
        "en": "v (m/s)"
       },
       {
        "vi": "d (m)",
        "en": "d (m)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "6",
         "en": "6"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "10,5",
         "en": "10.5"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "16",
         "en": "16"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The velocity goes up by one metre per second every second.",
     "Mỗi giây vận tốc tăng 1 m/s."
    ]
   ],
   "meo": "Hãm phanh: dừng sau 5 s, d = 25 m."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị v – t bằng bảng tính",
    "en": "The v – t graph in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ v theo t, thêm đường xu hướng tuyến tính: hệ số góc là gì?",
       "en": "Plot v against t with a linear trendline: what is the slope?"
      },
      {
       "vi": "Tính diện tích hình thang dưới đồ thị từ 0 đến 4 s, so với d = 16 m.",
       "en": "Work out the trapezium area under the graph from 0 to 4 s and compare with d = 16 m."
      },
      {
       "vi": "Thêm cột quãng đường trong từng giây (d hiện tại trừ d trước).",
       "en": "Add a column for the distance in each second (this d minus the previous d)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: hệ số góc = 1 m/s² = a; diện tích (2 + 6)·4/2 = 16 m = d; quãng đường từng giây tăng đều 1 m.",
      "en": "Sample result: slope = 1 m/s² = a; area (2 + 6)·4/2 = 16 m = d; the distance each second grows by 1 m."
     }
    }
   ],
   "giang": [
    [
     "The slope is the acceleration; the area is the distance.",
     "Hệ số góc là gia tốc; diện tích là quãng đường."
    ]
   ],
   "meo": "Năng lực số: đường xu hướng, công thức hiệu hai ô."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Các công thức của chuyển động biến đổi đều",
    "en": "The equations of uniformly accelerated motion"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Vận tốc: v = v₀ + at. Đồ thị v – t là đường thẳng, hệ số góc bằng a.",
       "en": "Velocity: v = v₀ + at. The v – t graph is a straight line with slope a."
      },
      {
       "vi": "Độ dịch chuyển: d = v₀t + at²/2, bằng diện tích dưới đồ thị v – t.",
       "en": "Displacement: d = v₀t + at²/2, equal to the area under the v – t graph."
      },
      {
       "vi": "Liên hệ: v² − v₀² = 2ad. Nhanh dần: a cùng dấu v; chậm dần: a ngược dấu v.",
       "en": "Link: v² − v₀² = 2ad. Speeding up: a has the same sign as v; slowing down: opposite signs."
      }
     ]
    }
   ],
   "giang": [
    [
     "Displacement equals the area under the velocity–time graph.",
     "Độ dịch chuyển bằng diện tích dưới đồ thị vận tốc – thời gian."
    ]
   ],
   "lenh": [
    [
     "Read each equation aloud in English.",
     "Đọc to từng công thức bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "area under the graph",
     "/ˈeəriə ˈʌndə ðə ɡræf/",
     "diện tích dưới đồ thị"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1: 1 : 3."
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
      "vi": "Ô tô đang chạy 20 m/s thì phanh, chậm dần đều với a = −4 m/s². Tìm thời gian và quãng đường đến khi dừng.",
      "en": "A car at 20 m/s brakes with a = −4 m/s². Find the time and distance to stop."
     }
    },
    {
     "ds": [
      {
       "vi": "t = (0 − 20)/(−4) = 5 s.",
       "en": "t = (0 − 20)/(−4) = 5 s."
      },
      {
       "vi": "d = (0² − 20²)/(2·(−4)) = 50 m.",
       "en": "d = (0² − 20²)/(2 × (−4)) = 50 m."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Use the equation without time to find the distance.",
     "Dùng công thức không có thời gian để tìm quãng đường."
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
      "vi": "Đề: v₀ = 2 m/s, a = 1 m/s². Tìm quãng đường sau 4 s. Chatbot: “Sau 4 s, v = 6 m/s nên d = v·t = 6·4 = 24 m.”",
      "en": "Problem: v₀ = 2 m/s, a = 1 m/s². Find the distance after 4 s. A chatbot: “After 4 s, v = 6 m/s, so d = v·t = 6 × 4 = 24 m.”"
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
        "vi": "Dùng vận tốc cuối như thể vật đi đều; đúng là d = v₀t + at²/2 = 16 m.",
        "en": "It used the final speed as if the speed were constant; it should be d = v₀t + at²/2 = 16 m."
       },
       {
        "vi": "Sai vận tốc cuối.",
        "en": "Wrong final speed."
       },
       {
        "vi": "Phải chia cho a.",
        "en": "It should divide by a."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trên mô phỏng, t = 4 s: d = 16 m, đúng bằng diện tích hình thang chứ không phải hình chữ nhật 6 × 4.",
       "en": "On the simulation at t = 4 s: d = 16 m, the trapezium area, not the 6 × 4 rectangle."
      }
     }
    }
   ],
   "giang": [
    [
     "The speed was not six metres per second the whole time.",
     "Vận tốc không phải lúc nào cũng là 6 m/s."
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
       "vi": "Xe bắt đầu chạy nhanh dần đều, sau 10 s đạt 15 m/s. Quãng đường đi được là",
       "en": "A vehicle starts from rest and reaches 15 m/s in 10 s. The distance covered is"
      },
      "chon": [
       {
        "vi": "75 m.",
        "en": "75 m."
       },
       {
        "vi": "150 m.",
        "en": "150 m."
       },
       {
        "vi": "15 m.",
        "en": "15 m."
       },
       {
        "vi": "1,5 m.",
        "en": "1.5 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = 1,5 m/s²; d = at²/2 = 1,5·100/2 = 75 m (hoặc diện tích tam giác 15·10/2).",
       "en": "a = 1.5 m/s²; d = at²/2 = 1.5 × 100/2 = 75 m (or the triangle area 15 × 10/2)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 9 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 9 practice test with solutions on Góc Lý Tin."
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
    "vi": "Quãng đường phanh và an toàn giao thông",
    "en": "Braking distance and road safety"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Quãng đường phanh d = v₀²/(2|a|) tỉ lệ với bình phương tốc độ: chạy gấp đôi tốc độ thì cần quãng đường phanh gấp bốn.",
       "en": "Braking distance d = v₀²/(2|a|) grows with the square of speed: twice the speed needs four times the distance."
      },
      {
       "vi": "Vì vậy luật quy định khoảng cách an toàn tăng theo tốc độ.",
       "en": "That is why the safe following distance in the law grows with speed."
      },
      {
       "vi": "Đường ướt làm |a| nhỏ đi, quãng đường phanh dài hơn.",
       "en": "Wet roads make |a| smaller, so braking takes longer."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: xe máy chạy 40 km/h và 80 km/h, quãng đường phanh khác nhau thế nào?",
      "en": "Discuss: how do the braking distances at 40 km/h and 80 km/h compare?"
     }
    }
   ],
   "giang": [
    [
     "Double the speed means four times the braking distance.",
     "Gấp đôi tốc độ thì quãng đường phanh gấp bốn."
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
        "uniformly accelerated motion",
        "chuyển động thẳng biến đổi đều"
       ],
       [
        "initial velocity",
        "vận tốc ban đầu"
       ],
       [
        "equations of motion",
        "các công thức của chuyển động"
       ],
       [
        "velocity–time graph (v–t graph)",
        "đồ thị vận tốc – thời gian"
       ],
       [
        "segment (of a graph)",
        "đoạn (trên đồ thị)"
       ],
       [
        "area under the graph",
        "diện tích dưới đồ thị"
       ],
       [
        "trapezium",
        "hình thang"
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
       "vi": "Viết ba công thức của chuyển động biến đổi đều, đọc bằng tiếng Anh.",
       "en": "Write the three equations of uniformly accelerated motion and read them in English."
      },
      {
       "vi": "Diện tích dưới đồ thị v – t cho biết gì?",
       "en": "What does the area under a v – t graph tell you?"
      },
      {
       "vi": "v₀ = 4 m/s, a = 2 m/s². Tính v và d sau 3 s.",
       "en": "v₀ = 4 m/s, a = 2 m/s². Find v and d after 3 s."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: v = 10 m/s, d = 21 m.",
      "en": "Answer to question 3: v = 10 m/s, d = 21 m."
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
      "vi": "Bài sau: sự rơi tự do. Về nhà làm đề tự luyện Bài 9 trên Góc Lý Tin.",
      "en": "Next lesson: free fall. At home, do the Lesson 9 practice test on Góc Lý Tin."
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
