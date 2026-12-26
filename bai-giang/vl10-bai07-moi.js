/* Bài giảng song ngữ – Bài 7. Đồ thị độ dịch chuyển – thời gian – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai07.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Mỗi giai đoạn 3 s. v₁ = 3, v₂ = 0, v₃ = −2 m/s: d = 9 + 0 − 6 = 3 m; s = 9 + 0 + 6 = 15 m; t = 9 s; vận tốc trung bình d/t ≈ 0,33 m/s; tốc độ trung bình s/t ≈ 1,67 m/s. v₁ = v₂ = v₃ = 2 m/s: d = s = 18 m, đồ thị là đường thẳng hệ số góc 2. AI sai: đồ thị đi xuống nghĩa là vật đang chậm lại.
   Bài cũ vl10-bai07 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai07-moi",
 "tomTat": "../#/bai/bai-7-do-thi-do-dich-chuyen-thoi-gian",
 "tieuDe": {
  "vi": "Bài 7. Đồ thị độ dịch chuyển – thời gian (khung Góc Lý Tin)",
  "en": "Lesson 7. Displacement–time graphs (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 6 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Thước dây kéo dọc lớp, đồng hồ bấm giây, giấy kẻ ô hoặc bảng tính.",
     "en": "A tape measure along the classroom, a stopwatch, graph paper or a spreadsheet."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “Master of Motion – The Physics of Road Safety” (Project 1, có đồ thị d – t do học sinh tự vẽ). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1, which includes a d–t graph drawn by the students). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "uniform linear motion",
     "am": "/ˈjuːnɪfɔːm ˈlɪniə ˈməʊʃn/",
     "nghia": "chuyển động thẳng đều",
     "cau": "For an object in uniform linear motion without changing direction, the distance travelled equals the magnitude of its displacement, and its speed equals the magnitude of its velocity."
    },
    {
     "tu": "displacement–time graph (d–t graph)",
     "am": "/dɪsˈpleɪsmənt taɪm ɡrɑːf/",
     "nghia": "đồ thị độ dịch chuyển – thời gian",
     "cau": "The displacement–time graph for an object moving at constant velocity is a straight line."
    },
    {
     "tu": "plot a graph",
     "am": "/plɒt ə ɡrɑːf/",
     "nghia": "vẽ đồ thị",
     "cau": "Plot a graph of displacement against time using the data."
    },
    {
     "tu": "constant velocity",
     "am": "/ˈkɒnstənt vəˈlɒsəti/",
     "nghia": "vận tốc không đổi",
     "cau": "A race car moves at a constant velocity of 300 km/h."
    },
    {
     "tu": "straight line",
     "am": "/streɪt laɪn/",
     "nghia": "đường thẳng",
     "cau": "A straight line on a d–t graph represents motion at a constant velocity."
    },
    {
     "tu": "horizontal line",
     "am": "/ˌhɒrɪˈzɒntl laɪn/",
     "nghia": "đường nằm ngang",
     "cau": "A horizontal line on a d–t graph shows that the object is at rest."
    },
    {
     "tu": "steeper",
     "am": "/ˈstiːpə(r)/",
     "nghia": "dốc hơn",
     "cau": "A steeper straight line on a d–t graph represents a higher constant velocity."
    },
    {
     "tu": "origin",
     "am": "/ˈɒrɪdʒɪn/",
     "nghia": "gốc toạ độ",
     "cau": "The graph starts at the origin, where the displacement is zero at time zero."
    },
    {
     "tu": "axis / axes",
     "am": "/ˈæksɪs/ · /ˈæksiːz/",
     "nghia": "trục (toạ độ)",
     "cau": "Displacement is plotted on the vertical axis and time on the horizontal axis."
    },
    {
     "tu": "gradient (slope)",
     "am": "/ˈɡreɪdiənt/ · /sləʊp/",
     "nghia": "độ dốc/hệ số góc",
     "cau": "The gradient of a d–t graph represents the object's velocity."
    },
    {
     "tu": "change direction",
     "am": "/tʃeɪndʒ dəˈrekʃn/",
     "nghia": "đổi chiều chuyển động",
     "cau": "When the gradient of a d–t graph changes from positive to negative (or vice versa), the object has changed direction."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả đồ thị và chuyển động",
       "en": "Describing a graph and the motion"
      },
      "mau": [
       "From 0 to 25 s, the line goes up, so the swimmer moves in the positive direction.",
       "From 25 s to 35 s, the line is horizontal, so the swimmer is at rest."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính độ dốc, nêu kết quả có đơn vị",
       "en": "Calculating the gradient and giving a result with a unit"
      },
      "mau": [
       "The gradient is delta d over delta t, which is … metres per second.",
       "The velocity of the object is … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Line A is steeper than line B, so object A has a greater velocity."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích sự đổi chiều",
       "en": "Explaining a change of direction"
      },
      "mau": [
       "The gradient changes from positive to negative, so the object has changed direction.",
       "The distance is greater than the displacement because the object turns back."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi kể “câu chuyện của đồ thị” người bơi, trình bày câu 4 – 7, chỉ ra lỗi trong câu trả lời của AI, ghép thẻ từ vựng và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they tell the story of the swimmer's graph, present questions 4–7, point out the mistakes in the AI answer, match the vocabulary cards and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Chuyển động thẳng; quãng đường – độ dịch chuyển, tốc độ – vận tốc; đồ thị d – t của chuyển động thẳng đều là đoạn thẳng; v = Δd/Δt = độ dốc của đồ thị d – t.",
     "en": "Straight-line motion; distance vs displacement, speed vs velocity; the d–t graph of uniform linear motion is a straight line; v = Δd/Δt = the gradient of the d–t graph."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả đồ thị, nêu độ dốc có đơn vị, so sánh hai đường, giải thích sự đổi chiều.",
     "en": "Use the key words and the sentence frames in b) to describe a graph, give a gradient with its unit, compare two lines and explain a change of direction."
    },
    "cognition": {
     "vi": "Vẽ đồ thị từ bảng số liệu (tay và bảng tính), đọc số liệu từ đồ thị, tính độ dốc, phát hiện mô hình sai trong kết luận của AI.",
     "en": "Plot graphs from data (by hand and with a spreadsheet), read data from a graph, calculate gradients and spot a wrong model in an AI conclusion."
    },
    "culture": {
     "vi": "Đi học, đi siêu thị, bơi lội, hành trình xe buýt hằng ngày; dùng AI có trách nhiệm – con người kiểm chứng kết luận.",
     "en": "Walking to school and to the supermarket, swimming, a daily bus journey; using AI responsibly – people check its conclusions."
    }
   },
   "phieu": {
    "tomTat": [
     "A displacement–time graph can be interpreted to describe an object's motion: when it moves in the positive or negative direction, when it is at rest and when it changes direction.",
     "For uniform linear motion, the d–t graph is a straight line. A horizontal line means the object is at rest. A steeper line means a higher constant velocity.",
     "The velocity of the object equals the gradient (slope) of the displacement–time graph: v = Δd/Δt = (d₂ − d₁)/(t₂ − t₁)."
    ],
    "viDu": {
     "de": "The displacement–time graph in Figure 7.2 shows the motion of a swimmer in a 50 m pool. The straight-line section OA passes through the points (10 s, 20 m) and (25 s, 50 m). Calculate the swimmer's velocity during this section.",
     "buoc": [
      "Step 1 – Identify two points on the straight-line section: (t₁, d₁) = (10 s, 20 m) and (t₂, d₂) = (25 s, 50 m).",
      "Step 2 – Write the formula: v = gradient = Δd/Δt = (d₂ − d₁)/(t₂ − t₁).",
      "Step 3 – Substitute and conclude: v = (50 − 20)/(25 − 10) = 30/15 = 2.0 m/s. The swimmer moves in the positive direction at 2.0 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two straight lines are shown on the same displacement–time graph. Both lines start from the origin. Line A is steeper than line B. What can be concluded?",
      "chon": [
       "Object A is moving with a greater constant velocity than object B.",
       "Object A has travelled a greater distance than object B, regardless of time.",
       "Object B started before object A.",
       "Object A and object B always have the same displacement."
      ],
      "dung": 0,
      "dap": "A. A steeper line has a greater gradient, and the gradient of a d–t graph is the velocity."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "gradient (slope)",
        "độ dốc/hệ số góc"
       ],
       [
        "origin",
        "gốc toạ độ"
       ],
       [
        "horizontal line",
        "đường nằm ngang"
       ],
       [
        "constant velocity",
        "vận tốc không đổi"
       ]
      ],
      "dap": "1 – độ dốc/hệ số góc; 2 – gốc toạ độ; 3 – đường nằm ngang; 4 – vận tốc không đổi."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A ______ line on a d–t graph shows that the object is at rest. The ______ of a d–t graph gives the velocity of the object.",
      "dap": "horizontal; gradient (slope)."
     },
     {
      "loai": "dungSai",
      "de": "A student records the displacement of a cyclist moving along a straight road: t = 0 s, d = 0 m; t = 50 s, d = 200 m; t = 100 s, d = 400 m; t = 150 s, d = 600 m; t = 200 s, d = 800 m; t = 250 s, d = 1 000 m; t = 300 s, d = 800 m.",
      "y": [
       {
        "en": "From 0 s to 250 s, the cyclist moves at a constant velocity of 4 m/s.",
        "dung": true
       },
       {
        "en": "From 250 s to 300 s, the velocity of the cyclist is 4 m/s.",
        "dung": false
       },
       {
        "en": "The cyclist changes direction at t = 250 s.",
        "dung": true
       },
       {
        "en": "The distance travelled in 300 s is 800 m.",
        "dung": false
       }
      ],
      "dap": "a True: v = 1 000/250 = 4 m/s (the points lie on one straight line). b False: v = (800 − 1 000)/(300 − 250) = −4 m/s. c True: the gradient changes from positive to negative at 250 s. d False: s = 1 000 + 200 = 1 200 m; 800 m is the displacement."
     },
     {
      "loai": "tinh",
      "de": "Use the cyclist's data in the previous question. (a) Plot the displacement–time graph. (b) Describe the motion of the cyclist during each section of the graph. (c) Calculate the velocity of the cyclist between t = 250 s and t = 300 s.",
      "dap": "(a) A straight line from the origin to (250 s, 1 000 m), then a straight line down to (300 s, 800 m). (b) 0–250 s: uniform linear motion in the positive direction; 250–300 s: uniform motion in the negative direction (the cyclist has changed direction). (c) v = (800 − 1 000)/(300 − 250) = −200/50 = −4 m/s."
     },
     {
      "loai": "tinh",
      "de": "The d–t graph of a toy car joins these points with straight lines: (0 s, 0 m), (4 s, 8 m), (6 s, 8 m), (10 s, 0 m). (a) Describe the motion of the toy car during each section. (b) Calculate the velocity between t = 0 s and t = 4 s, and between t = 6 s and t = 10 s. (c) Explain what happens to the direction of motion after t = 6 s.",
      "dap": "(a) 0–4 s: constant velocity in the positive direction; 4–6 s: at rest (horizontal line); 6–10 s: constant velocity in the negative direction. (b) v = (8 − 0)/(4 − 0) = 2 m/s; v = (0 − 8)/(10 − 6) = −2 m/s. (c) The gradient becomes negative, so the toy car has changed direction and moves back to its starting point, which it reaches at t = 10 s."
     },
     {
      "loai": "giaiThich",
      "de": "A bus company uses a displacement–time graph to show a bus journey along a straight route. The journey lasts 30 minutes and includes a 5-minute stop and a section where traffic makes the bus slow down. Sketch a possible d–t graph for this journey and explain how a passenger could use the graph to find the part of the journey where the bus was travelling fastest.",
      "dap": "Sample sketch: a line rising from the origin (normal driving), a horizontal section lasting 5 minutes (the stop), a less steep rising section (slow traffic), then a steeper rising section until 30 minutes. The passenger looks for the steepest section: the greatest gradient Δd/Δt means the greatest velocity, so the bus was fastest there."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); Hình 3.2 (xe đồ chơi) không có trong bản chữ nên tổ cho toạ độ các điểm ngay trong đề; câu 2 của tài liệu tách thành câu Đúng/Sai và câu tính; thêm câu nối cột và điền khuyết; ví dụ mẫu dùng lại đồ thị người bơi Hình 7.2 (điểm (10 s; 20 m) nằm trên đoạn OA)."
   },
   "docCongThuc": [
    [
     "v = Δd/Δt",
     "v equals delta d over delta t",
     "Velocity equals the change in displacement divided by the time taken."
    ],
    [
     "v = (d₂ − d₁)/(t₂ − t₁)",
     "v equals d two minus d one, over t two minus t one",
     "The velocity equals the gradient of the line between two points on the d–t graph."
    ],
    [
     "d = v·t",
     "d equals v t",
     "In uniform linear motion starting at the origin, displacement equals velocity times time."
    ],
    [
     "m/s",
     "metres per second",
     "The SI unit of velocity and speed."
    ],
    [
     "(25 s, 50 m)",
     "the point twenty-five seconds, fifty metres",
     "A point on the d–t graph: at t = 25 s, d = 50 m."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Vẽ đúng đồ thị d – t từ bảng số liệu: tên trục, đơn vị, tỉ lệ.",
      "en": "Plots a d–t graph correctly from data, with axis labels, units and scales."
     },
     {
      "vi": "Mô tả đúng chuyển động từ hình dạng đồ thị (đi lên, nằm ngang, đi xuống; đổi chiều).",
      "en": "Describes the motion correctly from the shape of the graph (going up, horizontal, going down; change of direction)."
     },
     {
      "vi": "Tính đúng vận tốc bằng độ dốc Δd/Δt, có dấu và đơn vị m/s; phân biệt quãng đường với độ dịch chuyển.",
      "en": "Calculates the velocity as the gradient Δd/Δt with the correct sign and the unit m/s; tells distance from displacement."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: displacement–time graph, gradient, horizontal line, steeper, origin.",
      "en": "Uses the key words correctly: displacement–time graph, gradient, horizontal line, steeper, origin."
     },
     {
      "vi": "Đọc đúng “delta d over delta t”, “metres per second”; mô tả đồ thị theo mẫu câu.",
      "en": "Says “delta d over delta t” and “metres per second” correctly and describes a graph using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Một đồ thị d – t đi qua (2 s; 4 m) và (5 s; 13 m). Tính vận tốc (đáp số: 3 m/s).",
      "en": "A d–t graph passes through (2 s, 4 m) and (5 s, 13 m). Calculate the velocity (answer: 3 m/s)."
     },
     {
      "vi": "Đoạn nằm ngang trên đồ thị d – t cho biết gì? Trả lời bằng một câu tiếng Anh.",
      "en": "What does a horizontal line on a d–t graph show? Answer in one English sentence."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: gradient, origin, steeper.",
      "en": "Write the Vietnamese meaning of: gradient, origin, steeper."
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
     "vi": "Gợi tò mò: chuyển động thành hình vẽ; dự đoán.",
     "en": "Spark curiosity: motion turned into a picture; predict."
    },
    "noiDung": {
     "vi": "Video đi bộ trước cảm biến; câu dự đoán.",
     "en": "Motion sensor video; prediction question."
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
     "vi": "Đổi v₁, v₂, v₃, quan sát đồ thị, ghi d, s.",
     "en": "Change v₁, v₂, v₃, watch the graph, record d and s."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-do-thi-dt; bảng số liệu.",
     "en": "Simulation vl10-do-thi-dt; data table."
    },
    "sanPham": {
     "vi": "Bảng v, d, s.",
     "en": "A table of v, d, s."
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
     "vi": "Vẽ đồ thị d – t bằng bảng tính, tính hệ số góc từng đoạn.",
     "en": "Plot the d – t graph in a spreadsheet and find each section's slope."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ đường.",
     "en": "Spreadsheet, line chart."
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
     "vi": "Kiến thức: đồ thị độ dịch chuyển – thời gian",
     "en": "Explain: displacement–time graphs"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ý nghĩa đồ thị d – t song ngữ; giải ví dụ.",
     "en": "State what a d – t graph shows in both languages; solve an example."
    },
    "noiDung": {
     "vi": "v = Δd/Δt = hệ số góc; nằm ngang: đứng yên; đi xuống: chuyển động ngược chiều dương.",
     "en": "v = Δd/Δt = slope; flat: at rest; downward: moving in the negative direction."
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
     "vi": "Phản biện lời giải AI hiểu sai đoạn đi xuống.",
     "en": "Question an AI solution that misreads a downward section."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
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
     "vi": "Luyện tập, vẽ đồ thị hành trình đi học; củng cố từ vựng.",
     "en": "Practise, sketch the trip to school; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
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
    "vi": "Chương II. Động học",
    "en": "Chapter 2. Kinematics"
   },
   "tieu": {
    "vi": "Bài 7. Đồ thị độ dịch chuyển – thời gian",
    "en": "Lesson 7. Displacement–time graphs"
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
      "vi": "Đi bộ trước cảm biến chuyển động để vẽ đồ thị → đổi vận tốc ba giai đoạn trên mô phỏng, đọc đồ thị d – t → tự rút ra hệ số góc là vận tốc → kiểm chứng, phản biện cùng AI",
      "en": "Walk in front of a motion sensor to draw graphs → change the velocity in three stages on the simulation and read the d – t graph → find that the slope is the velocity yourself → check and question it with AI"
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
     "Good morning, class. If I walk away from you, stop, then walk back, what would a graph of my position look like?",
     "Chào cả lớp. Nếu thầy đi ra xa, dừng lại, rồi đi về, đồ thị vị trí của thầy trông thế nào?"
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
     "uniform linear motion",
     "/ˈjuːnɪfɔːm ˈlɪniə ˈməʊʃn/",
     "chuyển động thẳng đều"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-do-thi-dt (xe đi thẳng ba giai đoạn, mỗi giai đoạn 3 s, vận tốc v₁, v₂, v₃ từ −4 đến 4 m/s; vẽ đồ thị d – t, tính d, s, d/t, s/t). Bài cũ (vl10-bai07) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** đồ thị độ dịch chuyển – thời gian của chuyển động thẳng đều.",
       "en": "**Recognise** displacement–time graphs of uniform linear motion."
      },
      {
       "vi": "**Vẽ và đọc đồ thị d – t trên mô phỏng**, tính vận tốc từ hệ số góc bằng bảng tính.",
       "en": "**Draw and read d – t graphs on the simulation** and find velocity from the slope in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** ý nghĩa của độ dốc, đoạn nằm ngang, đoạn đi xuống.",
       "en": "**Explain what the slope, a flat section and a downward section mean in Vietnamese and in English**."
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
         "vi": "Xem đi bộ trước cảm biến; dự đoán",
         "en": "Watch walking in front of a sensor; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đổi v, đọc đồ thị trên mô phỏng",
         "en": "Change v and read the graph on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: vẽ đồ thị d – t",
         "en": "Spreadsheet: plot the d – t graph"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Đồ thị d – t song ngữ",
         "en": "d – t graphs in two languages"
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
         "vi": "Đề có lời giải trên trang, hành trình đi học",
         "en": "Practice test with solutions on the site, the trip to school"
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Phát triển nội dung số: dùng bảng tính, phần mềm để vẽ, chỉnh sửa đồ thị d – t từ số liệu đo.",
         "en": "Develop digital content: use a spreadsheet or software to draw and edit d–t graphs from measured data."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Tích hợp, tinh chỉnh dữ liệu thực nghiệm trong phần mềm phân tích video (Coach, Analise…) để có đồ thị chuyển động chính xác.",
         "en": "Integrate and refine experimental data in video analysis software (Coach, Analise…) to get accurate motion graphs."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ đồ thị, báo cáo số với giáo viên và bạn qua công cụ số phù hợp để thảo luận.",
         "en": "Share graphs and digital reports with your teacher and classmates using suitable digital tools."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Đưa dữ liệu thực nghiệm vào mô hình đồ thị số để AI nhận diện tính chất chuyển động (thẳng đều, đứng yên); đánh giá hiệu quả của AI khi vẽ và khớp hàm đồ thị.",
         "en": "Put experimental data into digital graph models so AI can recognise the motion (uniform, at rest); judge how well AI draws and fits graphs."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Vai trò của con người: kiểm soát, xác thực kết luận AI đưa ra từ đồ thị chuyển động.",
         "en": "The human role: control and check the conclusions AI makes from motion graphs."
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
         "vi": "uniform linear motion",
         "en": "uniform linear motion"
        },
        {
         "vi": "/ˈjuːnɪfɔːm ˈlɪniə ˈməʊʃn/",
         "en": "/ˈjuːnɪfɔːm ˈlɪniə ˈməʊʃn/"
        },
        {
         "vi": "chuyển động thẳng đều",
         "en": "chuyển động thẳng đều"
        }
       ],
       [
        {
         "vi": "displacement–time graph (d–t graph)",
         "en": "displacement–time graph (d–t graph)"
        },
        {
         "vi": "/dɪsˈpleɪsmənt taɪm ɡrɑːf/",
         "en": "/dɪsˈpleɪsmənt taɪm ɡrɑːf/"
        },
        {
         "vi": "đồ thị độ dịch chuyển – thời gian",
         "en": "đồ thị độ dịch chuyển – thời gian"
        }
       ],
       [
        {
         "vi": "plot a graph",
         "en": "plot a graph"
        },
        {
         "vi": "/plɒt ə ɡrɑːf/",
         "en": "/plɒt ə ɡrɑːf/"
        },
        {
         "vi": "vẽ đồ thị",
         "en": "vẽ đồ thị"
        }
       ],
       [
        {
         "vi": "constant velocity",
         "en": "constant velocity"
        },
        {
         "vi": "/ˈkɒnstənt vəˈlɒsəti/",
         "en": "/ˈkɒnstənt vəˈlɒsəti/"
        },
        {
         "vi": "vận tốc không đổi",
         "en": "vận tốc không đổi"
        }
       ],
       [
        {
         "vi": "straight line",
         "en": "straight line"
        },
        {
         "vi": "/streɪt laɪn/",
         "en": "/streɪt laɪn/"
        },
        {
         "vi": "đường thẳng",
         "en": "đường thẳng"
        }
       ],
       [
        {
         "vi": "horizontal line",
         "en": "horizontal line"
        },
        {
         "vi": "/ˌhɒrɪˈzɒntl laɪn/",
         "en": "/ˌhɒrɪˈzɒntl laɪn/"
        },
        {
         "vi": "đường nằm ngang",
         "en": "đường nằm ngang"
        }
       ],
       [
        {
         "vi": "steeper",
         "en": "steeper"
        },
        {
         "vi": "/ˈstiːpə(r)/",
         "en": "/ˈstiːpə(r)/"
        },
        {
         "vi": "dốc hơn",
         "en": "dốc hơn"
        }
       ],
       [
        {
         "vi": "origin",
         "en": "origin"
        },
        {
         "vi": "/ˈɒrɪdʒɪn/",
         "en": "/ˈɒrɪdʒɪn/"
        },
        {
         "vi": "gốc toạ độ",
         "en": "gốc toạ độ"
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
     "uniform linear motion",
     "/ˈjuːnɪfɔːm ˈlɪniə ˈməʊʃn/",
     "chuyển động thẳng đều"
    ],
    [
     "displacement–time graph (d–t graph)",
     "/dɪsˈpleɪsmənt taɪm ɡrɑːf/",
     "đồ thị độ dịch chuyển – thời gian"
    ],
    [
     "plot a graph",
     "/plɒt ə ɡrɑːf/",
     "vẽ đồ thị"
    ],
    [
     "constant velocity",
     "/ˈkɒnstənt vəˈlɒsəti/",
     "vận tốc không đổi"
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
    "vi": "Thí nghiệm thật: đi bộ trước cảm biến chuyển động",
    "en": "Real experiment: walking in front of a motion sensor"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đi bộ trước cảm biến chuyển động để vẽ đồ thị vị trí – thời gian (Flipping Physics)",
       "en": "Walking in front of a motion sensor to make position–time graphs (Flipping Physics)"
      },
      "yt": "Mjnu5ePzXDM",
      "nguon": "YouTube – kênh Flipping Physics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một người đi ra xa, đứng yên, rồi đi lại gần cảm biến; máy tính vẽ đồ thị ngay.",
        "en": "A person walks away, stands still, then walks back to a sensor; the computer draws the graph live."
       },
       {
        "vi": "Mỗi kiểu đi tạo ra hình dạng đồ thị gì?",
        "en": "What graph shape does each kind of walking make?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi người đứng yên, đồ thị vị trí – thời gian là",
       "en": "When the person stands still, the position–time graph is"
      },
      "chon": [
       {
        "vi": "đường nằm ngang.",
        "en": "a horizontal line."
       },
       {
        "vi": "đường dốc lên.",
        "en": "a line sloping up."
       },
       {
        "vi": "đường thẳng đứng.",
        "en": "a vertical line."
       },
       {
        "vi": "đường dốc xuống.",
        "en": "a line sloping down."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vị trí không đổi theo thời gian nên đồ thị nằm ngang.",
       "en": "Position does not change with time, so the graph is flat."
      }
     }
    }
   ],
   "giang": [
    [
     "A flat line means not moving.",
     "Đường nằm ngang nghĩa là đứng yên."
    ]
   ],
   "meo": "Làm thật: một bạn đi dọc thước dây, bạn khác đọc vị trí mỗi 2 giây."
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
      "vi": "Hai người đi đều, người A nhanh hơn người B. Trên đồ thị d – t, đường của A",
      "en": "Two people walk steadily; A is faster than B. On a d – t graph, A's line"
     }
    },
    {
     "ds": [
      {
       "vi": "A. dốc hơn.",
       "en": "A. is steeper."
      },
      {
       "vi": "B. thoải hơn.",
       "en": "B. is less steep."
      },
      {
       "vi": "C. dài hơn nhưng cùng độ dốc.",
       "en": "C. is longer with the same slope."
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
   "meo": "Đáp án A."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc đồ thị trên mô phỏng",
    "en": "Read the graph on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đồ thị độ dịch chuyển – thời gian (mô phỏng của Góc Lý Tin)",
       "en": "Displacement–time graph (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-do-thi-dt.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; v₁ = 3, v₂ = 0, v₃ = −2 m/s cho d = 3 m, s = 15 m",
      "ds": [
       {
        "vi": "Đặt v₁ = 3, v₂ = 0, v₃ = −2 m/s. Chạy, quan sát đồ thị ba đoạn, ghi d và s.",
        "en": "Set v₁ = 3, v₂ = 0, v₃ = −2 m/s. Run it, watch the three sections and record d and s."
       },
       {
        "vi": "Đặt cả ba vận tốc bằng 2 m/s: đồ thị có dạng gì?",
        "en": "Set all three velocities to 2 m/s: what shape is the graph?"
       },
       {
        "vi": "Đổi v₁ = 1 và 4 m/s: đoạn đầu dốc thế nào?",
        "en": "Try v₁ = 1 and 4 m/s: how steep is the first section?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Steeper line, faster motion.",
     "Đường dốc hơn, chuyển động nhanh hơn."
    ]
   ],
   "lenh": [
    [
     "Describe each section of the graph.",
     "Mô tả từng đoạn của đồ thị."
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
        "vi": "v₁, v₂, v₃ (m/s)",
        "en": "v₁, v₂, v₃ (m/s)"
       },
       {
        "vi": "d (m)",
        "en": "d (m)"
       },
       {
        "vi": "s (m)",
        "en": "s (m)"
       },
       {
        "vi": "d/t (m/s)",
        "en": "d/t (m/s)"
       },
       {
        "vi": "s/t (m/s)",
        "en": "s/t (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "3; 0; −2",
         "en": "3; 0; −2"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "0,33",
         "en": "0.33"
        },
        {
         "vi": "1,67",
         "en": "1.67"
        }
       ],
       [
        {
         "vi": "2; 2; 2",
         "en": "2; 2; 2"
        },
        {
         "vi": "18",
         "en": "18"
        },
        {
         "vi": "18",
         "en": "18"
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
         "vi": "4; 0; −4",
         "en": "4; 0; −4"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "24",
         "en": "24"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "2,67",
         "en": "2.67"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Displacement can be smaller than distance.",
     "Độ dịch chuyển có thể nhỏ hơn quãng đường."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Vẽ đồ thị bằng bảng tính",
    "en": "Plot the graph in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột t = 0, 1, 2, …, 9 s. Cột d tính theo v₁ = 3, v₂ = 0, v₃ = −2 m/s.",
       "en": "Column t = 0, 1, 2, …, 9 s. Column d using v₁ = 3, v₂ = 0, v₃ = −2 m/s."
      },
      {
       "vi": "Vẽ biểu đồ đường d theo t.",
       "en": "Make a line chart of d against t."
      },
      {
       "vi": "Tính hệ số góc từng đoạn bằng SLOPE và so với v.",
       "en": "Find each section's slope with SLOPE and compare with v."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: ba đoạn thẳng có hệ số góc 3; 0; −2 m/s, đúng bằng vận tốc từng giai đoạn.",
      "en": "Sample result: three straight sections with slopes 3, 0 and −2 m/s, exactly the velocity in each stage."
     }
    }
   ],
   "giang": [
    [
     "The slope of the graph is the velocity.",
     "Hệ số góc của đồ thị là vận tốc."
    ]
   ],
   "meo": "Năng lực số: biểu đồ đường, hàm SLOPE trên một đoạn dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đồ thị độ dịch chuyển – thời gian",
    "en": "Displacement–time graphs"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chuyển động thẳng đều có đồ thị d – t là đường thẳng. Vận tốc v = Δd/Δt bằng hệ số góc (độ dốc) của đường thẳng.",
       "en": "Uniform linear motion has a straight d – t graph. Velocity v = Δd/Δt equals its slope."
      },
      {
       "vi": "Đường dốc lên: chuyển động theo chiều dương; nằm ngang: đứng yên; dốc xuống: chuyển động theo chiều âm. Dốc hơn thì nhanh hơn.",
       "en": "Sloping up: moving in the positive direction; flat: at rest; sloping down: moving in the negative direction. Steeper means faster."
      },
      {
       "vi": "Vận tốc trung bình = độ dịch chuyển/thời gian; tốc độ trung bình = quãng đường/thời gian.",
       "en": "Average velocity = displacement/time; average speed = distance/time."
      }
     ]
    }
   ],
   "giang": [
    [
     "A downward slope means moving backwards, not slowing down.",
     "Đường dốc xuống nghĩa là đi ngược lại, không phải chậm lại."
    ]
   ],
   "lenh": [
    [
     "Describe a journey from its graph.",
     "Mô tả hành trình từ đồ thị."
    ]
   ],
   "tu": [
    [
     "steeper",
     "/ˈstiːpə/",
     "dốc hơn"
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
      "vi": "Đồ thị: từ 0 đến 10 s, d tăng đều từ 0 đến 50 m; từ 10 s đến 15 s, d không đổi. Mô tả chuyển động và tính vận tốc mỗi đoạn.",
      "en": "Graph: from 0 to 10 s, d rises steadily from 0 to 50 m; from 10 to 15 s, d stays the same. Describe the motion and find the velocity in each section."
     }
    },
    {
     "ds": [
      {
       "vi": "0–10 s: chuyển động đều theo chiều dương, v = 50/10 = 5 m/s.",
       "en": "0–10 s: steady motion in the positive direction, v = 50/10 = 5 m/s."
      },
      {
       "vi": "10–15 s: đứng yên, v = 0.",
       "en": "10–15 s: at rest, v = 0."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Read the change in d and the change in t.",
     "Đọc độ thay đổi của d và của t."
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
      "vi": "Câu hỏi: từ 6 s đến 9 s, đồ thị d – t là đường thẳng dốc xuống. Vật làm gì? Chatbot: “Vật đang chậm dần rồi dừng lại.”",
      "en": "Question: from 6 s to 9 s the d – t graph is a straight line sloping down. What is the object doing? A chatbot: “It is slowing down and stopping.”"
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
        "vi": "Đường thẳng dốc xuống nghĩa là vật chuyển động đều theo chiều âm (đi ngược lại), không phải chậm dần.",
        "en": "A straight downward line means steady motion in the negative direction (going back), not slowing down."
       },
       {
        "vi": "Vật đứng yên.",
        "en": "It is at rest."
       },
       {
        "vi": "Vật nhanh dần.",
        "en": "It is speeding up."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: v₃ = −2 m/s cho đoạn thẳng dốc xuống, xe đi ngược lại với tốc độ không đổi.",
       "en": "Simulation: v₃ = −2 m/s gives a straight downward section; the car goes back at a steady speed."
      }
     }
    }
   ],
   "giang": [
    [
     "Slope tells direction and speed.",
     "Độ dốc cho biết chiều và độ nhanh."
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
       "vi": "Đồ thị d – t là đường thẳng đi qua (0 s; 0 m) và (4 s; 12 m). Vận tốc của vật là",
       "en": "A d – t graph is a straight line through (0 s, 0 m) and (4 s, 12 m). The velocity is"
      },
      "chon": [
       {
        "vi": "3 m/s.",
        "en": "3 m/s."
       },
       {
        "vi": "12 m/s.",
        "en": "12 m/s."
       },
       {
        "vi": "48 m/s.",
        "en": "48 m/s."
       },
       {
        "vi": "0,33 m/s.",
        "en": "0.33 m/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 12/4 = 3 m/s.",
       "en": "v = 12/4 = 3 m/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 7 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 7 practice test with solutions on Góc Lý Tin."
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
    "vi": "Đồ thị hành trình của em",
    "en": "Your own journey graph"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ phác đồ thị d – t cho đường từ nhà đến trường: đi, dừng đèn đỏ, đi tiếp.",
       "en": "Sketch a d – t graph for your trip to school: moving, stopping at a red light, moving again."
      },
      {
       "vi": "Ứng dụng chạy bộ, bản đồ trên điện thoại vẽ đồ thị quãng đường theo thời gian từ GPS.",
       "en": "Running and map apps draw distance–time graphs from GPS."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: đoạn nào trên đồ thị của em dốc nhất? Vì sao?",
      "en": "Discuss: which part of your graph is steepest? Why?"
     }
    }
   ],
   "giang": [
    [
     "Your phone can draw this graph for you.",
     "Điện thoại có thể vẽ đồ thị này cho em."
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
        "uniform linear motion",
        "chuyển động thẳng đều"
       ],
       [
        "displacement–time graph (d–t graph)",
        "đồ thị độ dịch chuyển – thời gian"
       ],
       [
        "plot a graph",
        "vẽ đồ thị"
       ],
       [
        "constant velocity",
        "vận tốc không đổi"
       ],
       [
        "straight line",
        "đường thẳng"
       ],
       [
        "horizontal line",
        "đường nằm ngang"
       ],
       [
        "steeper",
        "dốc hơn"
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
       "vi": "Đường nằm ngang trên đồ thị d – t cho biết gì? Trả lời bằng tiếng Việt và tiếng Anh.",
       "en": "What does a flat line on a d – t graph show? Answer in Vietnamese and in English."
      },
      {
       "vi": "Vận tốc được tính từ đồ thị d – t thế nào?",
       "en": "How do you find velocity from a d – t graph?"
      },
      {
       "vi": "Vật đi 20 m trong 5 s rồi quay lại 10 m trong 5 s. Tính độ dịch chuyển và quãng đường.",
       "en": "An object goes 20 m in 5 s, then back 10 m in 5 s. Find its displacement and distance."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: d = 10 m, s = 30 m.",
      "en": "Answer to question 3: d = 10 m, s = 30 m."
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
      "vi": "Bài sau: chuyển động biến đổi, gia tốc. Về nhà làm đề tự luyện Bài 7 trên Góc Lý Tin.",
      "en": "Next lesson: changing motion and acceleration. At home, do the Lesson 7 practice test on Góc Lý Tin."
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
