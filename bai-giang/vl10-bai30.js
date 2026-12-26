/* Bài giảng song ngữ – Vật lí 10 – Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 30. Thực hành Xác định động lượng của vật trước và sau va chạm.pptx"
     (Google Drive) – đã đọc phần chữ và hai bảng số liệu mẫu (Bảng 30.1, 30.2). Hình trong PowerPoint bị mất → vẽ lại sơ đồ.
     Tiến trình bám PowerPoint: Hộp quà bí mật (ôn Bài 28–29) → I. Dụng cụ (11 dụng cụ, đồng hồ hiện số, bơm, cân) →
     II. Thiết kế phương án (Phiếu học tập 4 câu, hai trường hợp) → III. Tiến hành (va chạm mềm 8 bước, va chạm đàn hồi 6 bước)
     → Bảng 30.1, 30.2 → so sánh động lượng trước và sau.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 30; năng lực số 1.3.NC1a, 5.1.NC1a, 3.2.NC1a; mục tiêu tích hợp AI;
     khung 3439 NLc, NLd (Phụ lục III bị lệch cột, đọc theo nội dung).
   - Trang bài học bai/vl10-b30-thuc-hanh-dong-luong.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: tự vẽ trong thư mục vl10-bai30/ (bo-tri-dem-khi.svg, bieu-do-dong-luong.svg, quy-trinh-du-lieu.svg).
   Không dùng lại hình ../bai/hinh/vl10-b30-*.svg vì hình đó ghi tấm chắn sáng 10,0 mm và số liệu khác với PowerPoint của thầy
   (PowerPoint: độ dài tấm cản quang 0,1 m).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến. Các trường giang/hoiGV/lenh/tu/meo như bài mẫu.
   Thầy/cô nên kiểm tra lại:
   - Số liệu Bảng 30.1, 30.2 lấy từ PowerPoint, đã tính lại từ t và d = 0,1 m (giữ 3 chữ số thập phân). Khác biệt nhỏ:
     Bảng 30.1 lần 1: p′ = 0,119 (PowerPoint 0,118); lần 3: p′ = 0,114 (PowerPoint 0,113) – do PowerPoint cộng số đã làm tròn.
     Bảng 30.2 lần 2, 3: p′ = −0,004 và −0,001 (PowerPoint ghi 0,004 và 0,001, thiếu dấu trừ) – chiều dương là chiều xe 1.
   - Thí nghiệm “va chạm đàn hồi” của PowerPoint (Hình 30.3) là hai xe đứng yên bị lò xo đẩy ra hai phía (p trước = 0);
     giữ đúng tên gọi theo PowerPoint/SGK, slide 13 giải thích thêm.
   - Công thức sai số tương đối δp = |p′ − p| / p · 100% do người soạn chọn cho bài này (cách tính theo Bài 3).
   Rà soát 13/12/2026: tính lại Bảng 30.1, 30.2 từ t và d = 0,1 m, δp (1,1%; 1,5%; 2,5%), câu hỏi nhanh, hộp quà – đều đúng;
   tiếng Anh: “size” → “magnitude” (5 chỗ, kể cả thuật ngữ và IPA ở slide 17), “twice as heavy” → “almost twice as heavy”
   (0,41 kg so với 0,21 kg); 3 hình tự vẽ đã xem PNG, đúng số liệu, không chồng chữ – giữ nguyên; thêm slide 14 thí nghiệm
   (them): PhET Collision Lab (Explore 1D, va chạm mềm với m₂ = 0,2; 0,3; 0,4 kg) + video YouTube “Verifying the principle
   of conservation of momentum with an air track” (c4science); các slide sau lùi 1 số, đã sửa các chỗ nhắc số slide;
   thêm khbd 8 hoạt động. Thầy xem lại: video c4science chỉ kiểm tra được tiêu đề – xem trước; Phụ lục III bài này lệch cột.
   (Số slide trong các ghi chú trên đã theo cách đánh số mới, sau khi thêm slide Từ vựng.)
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (15'), HĐ2.2. (24'), HĐ2.3. (20'), HĐ3. (15'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai30",
 "tomTat": "../#/bai/bai-30-thuc-hanh-xac-dinh-dong-luong-cua-vat-truoc-va-sau-va-cham",
 "tieuDe": {
  "vi": "Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm",
  "en": "Lesson 30. Practical: determining the momentum of objects before and after a collision"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 30 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Mỗi nhóm một bộ thí nghiệm theo SGK: băng đệm khí, bơm nén khí, đồng hồ đo thời gian hiện số, hai cổng quang điện, hai xe trượt, hai tấm chắn sáng (d = 0,1 m), cân điện tử, gia trọng, lò xo (hoặc thanh nhựa chữ U có dây cao su), chốt ghim, dây nối, chỉ, kéo.",
     "en": "One set per group (textbook): air track, air pump, digital timer, two light gates, two gliders, two flags (d = 0.1 m), electronic balance, extra masses, a spring (or a U-shaped bar with an elastic band), pins, wires, thread, scissors."
    },
    {
     "vi": "Máy tính, máy chiếu (hoặc TV); bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video (slide 14).",
     "en": "Computer, projector (or TV); this bilingual slideshow; Internet for the PhET simulation and the video (slide 14)."
    },
    {
     "vi": "Phiếu học tập thiết kế phương án (4 câu); mẫu Bảng 30.1, 30.2; mẫu báo cáo thực hành; thẻ ghép Anh – Việt, thẻ Đúng/Sai.",
     "en": "The planning worksheet (4 questions); blank Tables 30.1 and 30.2; the report template; word cards and TRUE/FALSE cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay; ôn Bài 28, 29 (p = mv, hệ kín, định luật bảo toàn động lượng).",
     "en": "Physics 10 textbook, notebook, calculator; review Lessons 28 and 29 (p = mv, closed systems, conservation of momentum)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại/máy tính có ứng dụng bảng tính (Excel/Google Trang tính) để nhập số liệu, vẽ biểu đồ; giấy kẻ ô nếu không có máy.",
     "en": "One phone or computer with a spreadsheet app per group for data and charts; graph paper if there is no device."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng và câu lệnh phòng thí nghiệm song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ (tên dụng cụ) và vài câu lệnh tiếng Anh. Lớp khá: Mức 3 – viết báo cáo thực hành bằng tiếng Anh và làm dự án cuối chương (Project 2 “The Water Rocket Challenge” của tài liệu: định luật III Newton, động lượng, năng lượng). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and lab instructions. New classes: Level 1 – only the vocabulary list (equipment names) and a few English instructions. Stronger classes: Level 3 – write the practical report in English and do the end-of-chapter project (Project 2 “The Water Rocket Challenge” in the guide: Newton's third law, momentum, energy). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "air track",
     "am": "/eə træk/",
     "nghia": "băng đệm khí",
     "cau": "Air is blown out through small holes in the air track, so the gliders move with almost no friction."
    },
    {
     "tu": "glider",
     "am": "/ˈɡlaɪdə(r)/",
     "nghia": "xe trượt (trên đệm khí)",
     "cau": "Each glider carries a flag that blocks the light gate as the glider passes."
    },
    {
     "tu": "light gate",
     "am": "/laɪt ɡeɪt/",
     "nghia": "cổng quang điện",
     "cau": "A light gate detects the moment the flag starts and stops blocking its light beam."
    },
    {
     "tu": "digital timer",
     "am": "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "nghia": "đồng hồ đo thời gian hiện số",
     "cau": "The digital timer shows the time the flag blocks the light gate, for example 0.179 s."
    },
    {
     "tu": "flag",
     "am": "/flæɡ/",
     "nghia": "tấm chắn sáng",
     "cau": "The flag is 0.1 m long, so the velocity of the glider is v = 0.1/t."
    },
    {
     "tu": "electronic balance",
     "am": "/ɪˌlekˈtrɒnɪk ˈbæləns/",
     "nghia": "cân điện tử",
     "cau": "We use an electronic balance to measure the mass of each glider, including its flag and pins."
    },
    {
     "tu": "extra mass",
     "am": "/ˈekstrə mæs/",
     "nghia": "gia trọng",
     "cau": "We add an extra mass to glider 2 and repeat the experiment with a different mass."
    },
    {
     "tu": "trial",
     "am": "/ˈtraɪəl/",
     "nghia": "lần đo",
     "cau": "We repeat each experiment for three trials and record every reading in the table."
    },
    {
     "tu": "momentum before / after the collision",
     "am": "/məˈmentəm bɪˈfɔː/ · /ˈɑːftə kəˈlɪʒn/",
     "nghia": "động lượng trước / sau va chạm",
     "cau": "The momentum after the collision is approximately equal to the momentum before the collision, so the law is verified."
    },
    {
     "tu": "relative error",
     "am": "/ˈrelətɪv ˈerə(r)/",
     "nghia": "sai số tương đối",
     "cau": "The relative error between p and p′ is only 1.1%, which is within the experimental error."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả các bước tiến hành",
       "en": "Describing a procedure"
      },
      "mau": [
       "First, we weigh the two gliders. Then, we push glider 1 through light gate 1. Finally, we read the time on the digital timer.",
       "We repeat the measurement three times with different extra masses."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và ghi số đo",
       "en": "Reading and recording measurements"
      },
      "mau": [
       "The timer shows nought point one seven nine seconds.",
       "The mass of glider 2 is nought point three one kilograms."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh kết quả, kết luận",
       "en": "Comparing results and drawing a conclusion"
      },
      "mau": [
       "The momentum after the collision is approximately equal to the momentum before the collision.",
       "The relative error is only … percent, so the law is verified within the experimental error."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích sai số, đề xuất cách khắc phục",
       "en": "Explaining errors and suggesting improvements"
      },
      "mau": [
       "The difference may be caused by friction because the track is not perfectly level.",
       "To reduce the error, we can level the track and put the light gates close to the collision point."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, đọc số đo trên đồng hồ, báo cáo p và p′ của nhóm, nêu nguyên nhân sai số, viết kết luận trong báo cáo thực hành và trả lời phiếu ra lớp.",
     "en": "Ss use English when they name the equipment, read the timer values aloud, report their group's p and p′, give causes of error, write the conclusion of the practical report and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Đo vận tốc bằng cổng quang v = d/t; động lượng hệ p = m₁v₁ + m₂v₂; so sánh p trước và p′ sau trong va chạm mềm và khi lò xo đẩy hai xe (p = 0); sai số tương đối δp.",
     "en": "Measuring velocity with light gates, v = d/t; the total momentum p = m₁v₁ + m₂v₂; comparing p before and p′ after in an inelastic collision and when a spring pushes two gliders apart (p = 0); the relative error δp."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để gọi tên dụng cụ, mô tả các bước, đọc số đo, báo cáo và giải thích kết quả.",
     "en": "Use the key words and the sentence frames in b) to name the equipment, describe the steps, read measurements, and report and explain the results."
    },
    "cognition": {
     "vi": "Thiết kế, lựa chọn phương án; xử lí số liệu bằng bảng tính; so sánh với số liệu mẫu; phân tích nguyên nhân sai số và đề xuất cách khắc phục; liên hệ quy trình dữ liệu – thuật toán – đánh giá của AI.",
     "en": "Design and choose a plan; process data in a spreadsheet; compare with sample data; analyse causes of error and suggest improvements; link the work to the data – algorithm – evaluation process of AI."
    },
    "culture": {
     "vi": "An toàn và nề nếp phòng thí nghiệm (điện, bơm khí, kéo; thu dọn dụng cụ); trung thực với số liệu; làm việc nhóm có phân công.",
     "en": "Lab safety and good lab habits (electricity, the air pump, scissors; tidying up); honesty with data; teamwork with clear roles."
    }
   },
   "phieu": {
    "tomTat": [
     "On an air track the gliders move with almost no friction, so the two gliders can be treated as a closed system.",
     "A light gate and a digital timer measure the time t for which the flag (length d) blocks the light beam. The velocity of the glider is v = d/t.",
     "Momentum p = mv; the total momentum of two gliders is p = m₁v₁ + m₂v₂. Choose a positive direction: a velocity in the opposite direction is negative.",
     "Compare the momentum before (p) and after (p′) the collision. The relative error is δp = |p′ − p|/p × 100%. If δp is only a few percent, the law of conservation of momentum is verified within the experimental error."
    ],
    "viDu": {
     "de": "Glider 1 (m₁ = 0.30 kg) passes light gate 1 and its 0.10 m flag blocks the gate for t₁ = 0.200 s. It then hits and sticks to glider 2 (m₂ = 0.20 kg), which is at rest. Together they pass light gate 2, and the flag blocks it for t′ = 0.340 s. (a) Find the momentum of the system before and after the collision. (b) Find the relative error and draw a conclusion.",
     "buoc": [
      "Step 1 – Identify the known values: m₁ = 0.30 kg, m₂ = 0.20 kg, d = 0.10 m, t₁ = 0.200 s, v₂ = 0, t′ = 0.340 s; after the collision the gliders move together.",
      "Step 2 – Write the formulas: v = d/t; p = m₁v₁; p′ = (m₁ + m₂)v′; δp = |p′ − p|/p × 100%.",
      "Step 3 – Substitute and conclude: v₁ = 0.10/0.200 = 0.50 m/s, p = 0.30 × 0.50 = 0.150 kg·m/s; v′ = 0.10/0.340 ≈ 0.294 m/s, p′ = 0.50 × 0.294 ≈ 0.147 kg·m/s; δp = 0.003/0.150 × 100% ≈ 2%. The momentum is conserved within the experimental error."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Why must the air pump be switched on before we push a glider along the air track?",
      "chon": [
       "To make a layer of air so that friction is almost zero and the two gliders form a nearly closed system.",
       "To increase the mass of the glider.",
       "To measure the time the flag blocks the light gate.",
       "To push the glider forwards."
      ],
      "dung": 0,
      "dap": "A. The air cushion removes almost all the friction, so the external forces balance out and the system can be treated as closed."
     },
     {
      "loai": "ghep",
      "de": "Match each piece of equipment with its job.",
      "cap": [
       [
        "air track",
        "makes a layer of air so the gliders move with almost no friction"
       ],
       [
        "light gate",
        "detects when the flag blocks its light beam"
       ],
       [
        "digital timer",
        "shows the time for which the flag blocks the gate"
       ],
       [
        "electronic balance",
        "measures the mass of each glider"
       ]
      ],
      "dap": "air track – makes a layer of air (almost no friction); light gate – detects the flag; digital timer – shows the blocking time; electronic balance – measures the mass."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with words from the vocabulary list: The velocity of a glider is v = d/t, where d is the length of the ______ and t is the time shown on the ______. Before each ______, we press RESET. To change the mass of glider 2, we add an ______.",
      "dap": "flag; digital timer; trial; extra mass."
     },
     {
      "loai": "dungSai",
      "de": "Two gliders are held at rest with a compressed spring between them. The thread is cut and the spring pushes them apart. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The total momentum of the two gliders before the thread is cut is zero.",
        "dung": true
       },
       {
        "en": "After the thread is cut, the two gliders move in the same direction.",
        "dung": false
       },
       {
        "en": "If glider 2 is heavier than glider 1, glider 2 moves more slowly.",
        "dung": true
       },
       {
        "en": "A result of p₁′ = 0.124 kg·m/s and p₂′ = −0.122 kg·m/s shows that momentum is not conserved.",
        "dung": false
       }
      ],
      "dap": "a True: both gliders are at rest, so p = 0. b False: the total momentum must stay zero, so they move in opposite directions. c True: m₁v₁′ = m₂|v₂′|, so the heavier glider has the smaller speed. d False: p′ = 0.002 kg·m/s ≈ 0; the small difference is within the experimental error."
     },
     {
      "loai": "tinh",
      "de": "In an inelastic-collision trial, m₁ = m₂ = 0.25 kg, the flag is 0.10 m long, glider 2 is at rest, t₁ = 0.125 s and t′ = 0.245 s. Calculate p, p′ and the relative error.",
      "dap": "v₁ = 0.10/0.125 = 0.80 m/s, p = 0.25 × 0.80 = 0.200 kg·m/s; v′ = 0.10/0.245 ≈ 0.408 m/s, p′ = 0.50 × 0.408 ≈ 0.204 kg·m/s; δp = 0.004/0.200 × 100% ≈ 2%. Momentum is conserved within the experimental error."
     },
     {
      "loai": "tinh",
      "de": "In the spring experiment, m₁ = 0.20 kg and m₂ = 0.40 kg. After the thread is cut, the 0.10 m flag of glider 1 blocks its gate for 0.160 s and the flag of glider 2 blocks the other gate for 0.330 s. Take the direction of glider 1 as positive. Find p₁′, p₂′ and the total momentum p′ after the release. Compare p′ with the total momentum before.",
      "dap": "v₁′ = 0.10/0.160 = 0.625 m/s, p₁′ = 0.20 × 0.625 = 0.125 kg·m/s; v₂′ = −0.10/0.330 ≈ −0.303 m/s, p₂′ = 0.40 × (−0.303) ≈ −0.121 kg·m/s; p′ ≈ 0.125 − 0.121 = 0.004 kg·m/s ≈ 0, which is (almost) equal to the total momentum before (p = 0)."
     },
     {
      "loai": "giaiThich",
      "de": "A group obtains p = 0.150 kg·m/s before the collision and p′ = 0.128 kg·m/s after it (a relative error of about 15%). Suggest two possible causes of this large error and one way to reduce each.",
      "dap": "δp = 0.022/0.150 × 100% ≈ 15%. Possible causes: the track is not level or some air holes are blocked, so friction slows the gliders – level the track and check the pump; light gate 2 is far from the collision point, so the gliders slow down before they reach it – move the gate closer; the mass of the flag, pins or extra mass was not included in m – weigh each glider with everything on it; the timer was not reset or was in the wrong mode – press RESET and check the mode before each trial."
     }
    ],
    "nguon": "Phiếu do tổ biên soạn theo mẫu Worksheet của tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài thực hành tương ứng): tóm tắt, ví dụ giải 3 bước, câu hỏi từ nhận biết đến phân tích; số liệu ví dụ và câu tính toán do tổ chọn, đã tính lại (δp ≈ 2%; p′ ≈ 0,004 kg·m/s)."
   },
   "docCongThuc": [
    [
     "v = d/t",
     "v equals d over t",
     "Velocity equals the length of the flag divided by the time for which it blocks the light gate."
    ],
    [
     "p = m₁v₁ + m₂v₂",
     "p equals m one v one plus m two v two",
     "The total momentum of the two gliders."
    ],
    [
     "p′ = (m₁ + m₂)v′",
     "p prime equals m one plus m two, all times v prime",
     "The total momentum after a perfectly inelastic collision, when the gliders move together."
    ],
    [
     "δp = |p′ − p|/p × 100%",
     "delta p equals the absolute value of p prime minus p, over p, times one hundred percent",
     "The relative error between the momentum after and the momentum before the collision."
    ],
    [
     "0.179 s",
     "nought point one seven nine seconds",
     "Reading a timer value: say each digit after the decimal point separately."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lắp đặt, chỉnh băng nằm ngang, tiến hành đúng các bước, ghi trung thực số liệu 3 lần đo.",
      "en": "Sets up and levels the track, follows the steps correctly and records honest data for 3 trials."
     },
     {
      "vi": "Tính đúng v, p, p′ và δp (chú ý dấu, cộng m₁ + m₂), kết luận về sự bảo toàn động lượng.",
      "en": "Works out v, p, p′ and δp correctly (signs, adding m₁ + m₂) and draws a conclusion about momentum conservation."
     },
     {
      "vi": "Nêu được ít nhất hai nguyên nhân sai số và cách khắc phục.",
      "en": "Gives at least two causes of error and how to reduce them."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ: air track, glider, light gate, digital timer, electronic balance.",
      "en": "Names the equipment correctly: air track, glider, light gate, digital timer, electronic balance."
     },
     {
      "vi": "Đọc đúng số đo thập phân (“nought point one seven nine seconds”), mô tả các bước với First – Then – Finally.",
      "en": "Reads decimal values correctly (“nought point one seven nine seconds”) and describes the steps with First – Then – Finally."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính vận tốc xe từ số đo của cổng quang và đọc nó bằng tiếng Anh.",
      "en": "Write the formula for the velocity of a glider from the light-gate reading, and say it in English."
     },
     {
      "vi": "p = 0,120 kg·m/s, p′ = 0,117 kg·m/s. Tính sai số tương đối và kết luận. (Đáp số: 2,5%; động lượng được bảo toàn trong phạm vi sai số)",
      "en": "p = 0.120 kg·m/s and p′ = 0.117 kg·m/s. Find the relative error and draw a conclusion. (Answer: 2.5%; momentum is conserved within the experimental error)"
     },
     {
      "vi": "Viết tên tiếng Anh của: băng đệm khí, cổng quang điện, đồng hồ đo thời gian hiện số, gia trọng.",
      "en": "Write the English names of four items of equipment that T says in Vietnamese (the air track, the light gate, the digital timer, an extra mass)."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Kiểm nghiệm định luật bảo toàn động lượng thế nào? (6 phút)",
     "en": "Activity 1. Warm-up: how can we test the law of conservation of momentum? (6 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn kiến thức Bài 28, 29 cần cho bài thực hành; tạo hứng thú.",
     "en": "Review Lessons 28 and 29 for the practical; get interested."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; trò chơi hộp quà bí mật (công thức động lượng, hệ kín, định luật, hai kiểu va chạm, động lượng xe tải 30 000 kg·m/s).",
     "en": "Objectives, digital skills and AI; the mystery-box game (momentum formula, closed system, the law, two kinds of collision, a lorry's momentum 30 000 kg m/s)."
    },
    "sanPham": {
     "vi": "Câu trả lời của các nhóm; điểm trò chơi.",
     "en": "Groups' answers; game scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, yêu cầu ngồi theo nhóm thực hành, chưa chạm dụng cụ; giới thiệu mục tiêu (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức hộp quà (slide 5, 4 phút).",
      "en": "T greets the class and asks Ss to sit in their practical groups without touching the equipment; T introduces the objectives (slides 1–3, 4 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the mystery-box game (slide 5, 4 minutes).",
      "noi": [
       [
        "Good morning, class. Please sit in your groups. Don't touch the equipment yet.",
        "Chào cả lớp. Các em ngồi theo nhóm. Chưa chạm vào dụng cụ nhé."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; mỗi nhóm chọn một hộp, thảo luận 20 giây, trả lời bằng tiếng Anh (2 điểm) hoặc tiếng Việt (1 điểm).",
      "en": "Ss read the vocabulary list and repeat the words after T; each group chooses a box, discusses for 20 seconds and answers in English (2 points) or Vietnamese (1 point).",
      "noi": [
       [
        "Listen and repeat: glider, digital timer, electronic balance.",
        "Nghe và nhắc lại: glider, digital timer, electronic balance."
       ],
       [
        "Each group chooses one box. You have twenty seconds.",
        "Mỗi nhóm chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời; nhóm khác bổ sung.",
      "en": "A group representative answers; other groups add to the answer.",
      "noi": [
       [
        "Can another group add anything?",
        "Nhóm khác có bổ sung gì không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các ý: p = mv, hệ kín, m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′; nêu nhiệm vụ hôm nay: đo để kiểm chứng định luật.",
      "en": "T sums up the key ideas: p = mv, a closed system, m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′; T states today's task: take measurements to test the law.",
      "noi": [
       [
        "Today we will measure the momentum before and after a collision to test the law.",
        "Hôm nay ta sẽ đo động lượng trước và sau va chạm để kiểm chứng định luật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Dụng cụ và phương án thí nghiệm (15 phút)",
     "en": "Activity 2.1. Equipment and plan (15 min)"
    },
    "slide": [
     6,
     11
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu mục đích thí nghiệm; nắm cách đo vận tốc bằng cổng quang (v = d/t); nhận biết 11 dụng cụ và công dụng của đồng hồ hiện số, bơm khí, cân điện tử. Thiết kế hoặc lựa chọn được phương án đo động lượng cho va chạm mềm và cho hai xe bị lò xo đẩy ra; nêu các lưu ý an toàn; phân công nhóm.",
     "en": "State the aim; know how light gates measure velocity (v = d/t); recognise the 11 items and what the timer, pump and balance do. Design or choose a plan for the inelastic collision and for two carts pushed apart by a spring; know the safety rules; give roles."
    },
    "noiDung": {
     "vi": "Mục đích; v = d/t, p = mv, p hệ = m₁v₁ + m₂v₂; 11 dụng cụ, sơ đồ bố trí; các nút MODE, A, B, A↔B, T, RESET. Phiếu học tập 4 câu (hệ kín, đại lượng cần đo, hai trường hợp, cách đo); phương án 1 (xe dính nhau) và phương án 2 (lò xo đẩy, p trước = 0), mỗi phương án 5 bước; an toàn điện, bơm khí, kéo; trung thực số liệu.",
     "en": "The aim; v = d/t, p = mv, system p = m₁v₁ + m₂v₂; the 11 items and the setup diagram; the MODE, A, B, A↔B, T and RESET buttons. The 4-question worksheet (closed system, what to measure, two cases, how to measure); plan 1 (carts stick) and plan 2 (spring, p before = 0), 5 steps each; safety with power, the pump and scissors; honest data."
    },
    "sanPham": {
     "vi": "Đáp án câu hỏi nhanh (0,5 m/s; chế độ đo thời gian chắn cổng A, B); học sinh kể tên, nêu công dụng dụng cụ. Phiếu học tập hoàn chỉnh; phương án nhóm chọn; băng đệm khí đã lắp, chỉnh nằm ngang; bảng phân công 4 vai trò.",
     "en": "Quick-question answers (0.5 m/s; the blocking-time mode A, B); students name the equipment and its use. The completed worksheet; each group's chosen plan; an assembled, level air track; 4 roles assigned."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu mục đích và cơ sở lí thuyết (slide 6, 4 phút); yêu cầu nhóm đối chiếu bộ dụng cụ trên bàn với danh sách (slide 7, 5 phút); giới thiệu đồng hồ hiện số (slide 8, 4 phút): “Press RESET. Show me 0.000.” GV giao Phiếu học tập, cho nhóm lắp đặt và đẩy thử xe (slide 9, 7 phút); trình bày hai phương án (slide 10, 6 phút); nêu lưu ý an toàn, yêu cầu phân công (slide 11, 4 phút).",
      "en": "T states the aim and the theory (slide 6, 4 minutes); T asks groups to check the equipment on their table against the list (slide 7, 5 minutes); T introduces the digital timer (slide 8, 4 minutes): “Press RESET. Show me 0.000.” T gives out the worksheet and lets groups set up the apparatus and push a glider as a test (slide 9, 7 minutes); T presents the two plans (slide 10, 6 minutes); T gives the safety rules and asks groups to assign roles (slide 11, 4 minutes).",
      "noi": [
       [
        "Check your equipment against the list. Is anything missing?",
        "Đối chiếu dụng cụ với danh sách. Có thiếu gì không?"
       ],
       [
        "Press RESET. Show me nought point nought nought nought.",
        "Bấm RESET. Cho thầy/cô xem số 0,000."
       ],
       [
        "Set up the apparatus as shown in the diagram.",
        "Lắp dụng cụ như sơ đồ."
       ],
       [
        "Discuss the four questions on the worksheet with your group.",
        "Thảo luận bốn câu hỏi trong phiếu với nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh kiểm tra đủ dụng cụ, gọi tên bằng tiếng Anh; thử bấm MODE, RESET trên đồng hồ. Nhóm lắp băng đệm khí, nối cổng quang, chỉnh vít cho băng nằm ngang (đặt xe lên khi bật bơm, xe đứng yên); thảo luận 4 câu; phân công: đẩy xe, đọc đồng hồ, ghi bảng, nhập bảng tính.",
      "en": "Ss check that they have all the equipment and name each item in English; they try the MODE and RESET buttons on the timer. Groups set up the air track, connect the light gates and adjust the screws until the track is level (with the pump on, a glider placed on it stays still); they discuss the 4 questions; they assign roles: pushing the glider, reading the timer, recording the table, typing into the spreadsheet.",
      "noi": [
       [
        "Point to the light gate. Now point to the flag.",
        "Chỉ vào cổng quang điện. Giờ chỉ vào tấm chắn sáng."
       ],
       [
        "Switch on the pump. Does the glider stay still? Then the track is level.",
        "Bật bơm. Xe có đứng yên không? Nếu có thì băng đã nằm ngang."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo thiếu/đủ dụng cụ; vài học sinh nêu công dụng bơm khí, cân, đồng hồ. Đại diện nhóm trả lời các câu của phiếu; GV kiểm tra nhanh việc lắp đặt từng nhóm.",
      "en": "Groups report whether any equipment is missing; a few Ss say what the air pump, the balance and the timer are used for. Group representatives answer the worksheet questions; T quickly checks each group's setup.",
      "noi": [
       [
        "What is the electronic balance used for?",
        "Cân điện tử dùng để làm gì?"
       ],
       [
        "Which quantities do we need to measure? Why?",
        "Ta cần đo những đại lượng nào? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: đo d, t để tính v; đo m bằng cân (kể cả tấm chắn, chốt, gia trọng); chọn chế độ đo thời gian chắn cổng; RESET trước mỗi lần đo. GV chốt hai phương án và lưu ý an toàn: bật bơm trước khi đẩy xe, RESET mỗi lần đo, ghi đúng số đo. Hết tiết 1: các nhóm để nguyên bộ đã lắp (nếu được).",
      "en": "T concludes: measure d and t to work out v; measure m with the balance (including the flag, pins and extra masses); choose the blocking-time mode; press RESET before each trial. T finalises the two plans and the safety rules: switch on the pump before pushing a glider, press RESET for each trial, record the readings honestly. End of period 1: groups leave their apparatus set up (if possible).",
      "noi": [
       [
        "v equals d over t. Remember to press RESET before each trial.",
        "v bằng d chia t. Nhớ bấm RESET trước mỗi lần đo."
       ],
       [
        "Be careful! Switch on the pump before you push the glider.",
        "Cẩn thận! Bật bơm trước khi đẩy xe."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thí nghiệm 1: va chạm mềm (24 phút)",
     "en": "Activity 2.2. Experiment 1: an inelastic collision (24 min)"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Tiến hành được hai thí nghiệm theo đúng các bước, đo nhanh, chính xác; ghi trung thực số liệu vào Bảng 30.1, 30.2.",
     "en": "Carry out both experiments step by step, quickly and accurately; record honest data in Tables 30.1 and 30.2."
    },
    "noiDung": {
     "vi": "Thí nghiệm va chạm mềm (8 bước, 3 lần đo với m₂ khác nhau); thí nghiệm lò xo đẩy hai xe (6 bước, 3 lần đo, v₂′ mang dấu âm); mô phỏng PhET Collision Lab và video băng đệm khí (phần thêm).",
     "en": "The inelastic experiment (8 steps, 3 trials with different m₂); the spring experiment (6 steps, 3 trials, v₂′ negative); PhET Collision Lab and the air-track video (extra)."
    },
    "sanPham": {
     "vi": "Bảng 30.1, 30.2 của nhóm với số đo t, m thật; dự đoán trên mô phỏng (0,3; 0,24; 0,2 m/s).",
     "en": "Each group's Tables 30.1 and 30.2 with real t and m; simulation predictions (0.3, 0.24, 0.2 m/s)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu các bước thí nghiệm 1 (slide 12, 8 phút) và thí nghiệm 2 (slide 13, 7 phút); để màn hình ở slide 12 hoặc 13 khi các nhóm đo (khoảng 15 phút cho cả hai thí nghiệm). Slide 14 (phần thêm, 6 phút): dùng khi thiếu bộ thí nghiệm hoặc cho nhóm làm xong sớm.",
      "en": "T shows the steps of experiment 1 (slide 12, 8 minutes) and experiment 2 (slide 13, 7 minutes) and keeps slide 12 or 13 on the screen while groups measure (about 15 minutes for both experiments). Slide 14 (extra, 6 minutes) is used when there are not enough kits or for groups that finish early.",
      "noi": [
       [
        "Follow the steps on the screen. Repeat the measurement three times.",
        "Làm theo các bước trên màn hình. Lặp lại phép đo ba lần."
       ],
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm theo vai trò đã phân công: cân xe, RESET, đẩy xe/cắt dây, đọc t, ghi bảng; lặp lại 3 lần với gia trọng khác nhau; GV đi từng nhóm, nhắc dấu của v₂′, kiểm tra chế độ đo.",
      "en": "Groups work in their roles: weigh the gliders, press RESET, push the glider or cut the thread, read t and record it; they repeat 3 times with different extra masses; T visits each group, reminds them of the sign of v₂′ and checks the timer mode.",
      "noi": [
       [
        "Glider 2 moves the other way, so its velocity is negative.",
        "Xe 2 chạy ngược chiều nên vận tốc của nó mang dấu âm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Thư kí nhóm đọc số đo một lần đo bằng tiếng Anh (“zero point one seven nine seconds”); GV ghi nhanh lên bảng để so sánh giữa các nhóm.",
      "en": "Each group's recorder reads the data of one trial aloud in English (“nought point one seven nine seconds”); T writes them quickly on the board to compare the groups.",
      "noi": [
       [
        "Read your timer value aloud, please.",
        "Em đọc to số đo trên đồng hồ nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc: lần đo hỏng (xe chạm thành, cổng báo lỗi) ghi chú và đo lại, không sửa số; với thí nghiệm 2 chọn chiều dương là chiều xe 1.",
      "en": "T reminds Ss: note any failed trial (the glider hits the end, the gate shows an error) and measure again – never change the numbers; in experiment 2, take the direction of glider 1 as positive.",
      "noi": [
       [
        "Never change your data. If a trial fails, write a note and repeat it.",
        "Không bao giờ sửa số liệu. Lần đo hỏng thì ghi chú và đo lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Thí nghiệm 2: hai xe bật ra xa nhau (20 phút)",
     "en": "Activity 2.3. Experiment 2: two carts pushed apart (20 min)"
    },
    "slide": [
     13,
     14
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Tiến hành được hai thí nghiệm theo đúng các bước, đo nhanh, chính xác; ghi trung thực số liệu vào Bảng 30.1, 30.2.",
     "en": "Carry out both experiments step by step, quickly and accurately; record honest data in Tables 30.1 and 30.2."
    },
    "noiDung": {
     "vi": "Thí nghiệm va chạm mềm (8 bước, 3 lần đo với m₂ khác nhau); thí nghiệm lò xo đẩy hai xe (6 bước, 3 lần đo, v₂′ mang dấu âm); mô phỏng PhET Collision Lab và video băng đệm khí (phần thêm).",
     "en": "The inelastic experiment (8 steps, 3 trials with different m₂); the spring experiment (6 steps, 3 trials, v₂′ negative); PhET Collision Lab and the air-track video (extra)."
    },
    "sanPham": {
     "vi": "Bảng 30.1, 30.2 của nhóm với số đo t, m thật; dự đoán trên mô phỏng (0,3; 0,24; 0,2 m/s).",
     "en": "Each group's Tables 30.1 and 30.2 with real t and m; simulation predictions (0.3, 0.24, 0.2 m/s)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu các bước thí nghiệm 1 (slide 12, 8 phút) và thí nghiệm 2 (slide 13, 7 phút); để màn hình ở slide 12 hoặc 13 khi các nhóm đo (khoảng 15 phút cho cả hai thí nghiệm). Slide 14 (phần thêm, 6 phút): dùng khi thiếu bộ thí nghiệm hoặc cho nhóm làm xong sớm.",
      "en": "T shows the steps of experiment 1 (slide 12, 8 minutes) and experiment 2 (slide 13, 7 minutes) and keeps slide 12 or 13 on the screen while groups measure (about 15 minutes for both experiments). Slide 14 (extra, 6 minutes) is used when there are not enough kits or for groups that finish early.",
      "noi": [
       [
        "Follow the steps on the screen. Repeat the measurement three times.",
        "Làm theo các bước trên màn hình. Lặp lại phép đo ba lần."
       ],
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm theo vai trò đã phân công: cân xe, RESET, đẩy xe/cắt dây, đọc t, ghi bảng; lặp lại 3 lần với gia trọng khác nhau; GV đi từng nhóm, nhắc dấu của v₂′, kiểm tra chế độ đo.",
      "en": "Groups work in their roles: weigh the gliders, press RESET, push the glider or cut the thread, read t and record it; they repeat 3 times with different extra masses; T visits each group, reminds them of the sign of v₂′ and checks the timer mode.",
      "noi": [
       [
        "Glider 2 moves the other way, so its velocity is negative.",
        "Xe 2 chạy ngược chiều nên vận tốc của nó mang dấu âm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Thư kí nhóm đọc số đo một lần đo bằng tiếng Anh (“zero point one seven nine seconds”); GV ghi nhanh lên bảng để so sánh giữa các nhóm.",
      "en": "Each group's recorder reads the data of one trial aloud in English (“nought point one seven nine seconds”); T writes them quickly on the board to compare the groups.",
      "noi": [
       [
        "Read your timer value aloud, please.",
        "Em đọc to số đo trên đồng hồ nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc: lần đo hỏng (xe chạm thành, cổng báo lỗi) ghi chú và đo lại, không sửa số; với thí nghiệm 2 chọn chiều dương là chiều xe 1.",
      "en": "T reminds Ss: note any failed trial (the glider hits the end, the gate shows an error) and measure again – never change the numbers; in experiment 2, take the direction of glider 1 as positive.",
      "noi": [
       [
        "Never change your data. If a trial fails, write a note and repeat it.",
        "Không bao giờ sửa số liệu. Lần đo hỏng thì ghi chú và đo lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Xử lí số liệu và luyện tập (15 phút)",
     "en": "Activity 3. Data processing and practice (15 min)"
    },
    "slide": [
     15,
     19
    ],
    "tiet": 2,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tổ chức, lưu trữ số liệu số (1.3.NC1a); tính v, p, p′, δp từ số liệu, vẽ biểu đồ cột (3.2.NC1a); so sánh động lượng trước và sau để kiểm chứng định luật. Nhận ra nguyên nhân sai số (ma sát, lỗi cổng quang…) và cách khắc phục (5.1.NC1a); hiểu quy trình thu thập dữ liệu cảm biến – thuật toán – đánh giá sai số (NLc), mô tả tín hiệu ngắt cổng quang (đầu vào) → kết quả động lượng (đầu ra) (NLd).",
     "en": "Organise and save digital data; work out v, p, p′ and δp, and draw a column chart; compare momentum before and after to test the law. Find causes of error (friction, light-gate faults…) and fixes; understand collect sensor data – algorithm – evaluate errors, and describe light-gate signal (input) → momentum result (output)."
    },
    "noiDung": {
     "vi": "Công thức bảng tính (=$H$1/C2…); biểu đồ p – p′; Bảng 30.1 mẫu (p ≈ p′, lệch 1,1–2,5%); Bảng 30.2 mẫu (p′ ≈ 0). Bảng nguyên nhân – cách khắc phục; câu hỏi vì sao lần 3 sai lệch lớn nhất; sơ đồ đầu vào → thuật toán → đầu ra → đánh giá; “garbage in, garbage out”.",
     "en": "Spreadsheet formulas (=$H$1/C2…); the p and p′ chart; sample Table 30.1 (p ≈ p′, 1.1–2.5% apart); sample Table 30.2 (p′ ≈ 0). The cause–fix table; why trial 3 has the biggest difference; the input → algorithm → output → evaluate diagram; “garbage in, garbage out”."
    },
    "sanPham": {
     "vi": "Tệp bảng tính “Nhom_…_Bai30” có hai trang và biểu đồ; đáp án câu hỏi nhanh (p′ ≈ 0,119 kg·m/s); nhận xét so với số liệu mẫu. Hai nguyên nhân sai số và hai cách khắc phục của nhóm (ghi vào báo cáo); sơ đồ hệ thống đo tự động.",
     "en": "The file “Group_…_Lesson30” with two sheets and a chart; quick-question answer (p′ ≈ 0.119 kg m/s); comments compared with the sample data. Each group's two causes of error and two fixes (in the report); a diagram of the automatic measuring system."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn nhập công thức và vẽ biểu đồ (slide 15, 5 phút); chiếu số liệu mẫu Bảng 30.1 (slide 16, 4 phút) và Bảng 30.2 (slide 17, 4 phút), yêu cầu so sánh với số liệu nhóm. GV hỏi “Our results are close, but not exactly equal. Why?” (slide 18, 5 phút); giới thiệu sơ đồ quy trình dữ liệu (slide 19, 4 phút).",
      "en": "T shows how to type the formulas and draw the chart (slide 15, 5 minutes); T shows the sample data in Table 30.1 (slide 16, 4 minutes) and Table 30.2 (slide 17, 4 minutes) and asks Ss to compare them with their group's data. T asks “Our results are close, but not exactly equal. Why?” (slide 18, 5 minutes); T introduces the data-process diagram (slide 19, 4 minutes).",
      "noi": [
       [
        "Type the formula in cell D2, then copy it down.",
        "Gõ công thức vào ô D2 rồi sao chép xuống."
       ],
       [
        "Compare your group's results with the sample data.",
        "So sánh kết quả của nhóm với số liệu mẫu."
       ],
       [
        "Our results are close, but not exactly equal. Why?",
        "Kết quả gần bằng nhau nhưng không bằng hẳn. Vì sao?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Bạn nhập liệu gõ số đo, cả nhóm kiểm tra công thức, dấu của v₂′; vẽ biểu đồ cột p, p′; không có máy thì tính bằng máy tính cầm tay và vẽ trên giấy kẻ ô. Nhóm đối chiếu số liệu của mình, tìm nguyên nhân (băng chưa ngang, cổng xa chỗ va chạm, quên RESET…); ghép các bước đo với các khâu của quy trình AI.",
      "en": "The data person types in the readings and the group checks the formulas and the sign of v₂′; they draw a column chart of p and p′; groups without a device calculate with a calculator and draw on graph paper. Groups look at their own data and find the causes (the track is not level, a gate is far from the collision point, someone forgot RESET…); they match the measuring steps with the stages of an AI process.",
      "noi": [
       [
        "Check the sign of v two prime.",
        "Kiểm tra dấu của v hai phẩy."
       ],
       [
        "Discuss in your group: what caused the difference?",
        "Thảo luận nhóm: điều gì gây ra chênh lệch?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài nhóm chiếu biểu đồ hoặc đọc p, p′ và δp; lớp so sánh với số liệu mẫu. Đại diện nhóm nêu một nguyên nhân và cách khắc phục; học sinh trả lời câu hỏi “dữ liệu huấn luyện” bằng tiếng Anh ngắn.",
      "en": "A few groups show their chart or read p, p′ and δp; the class compares them with the sample data. A group representative gives one cause and one way to fix it; Ss answer the “training data” question in short English sentences.",
      "noi": [
       [
        "Is p approximately equal to p prime? What is the difference in percent?",
        "p có xấp xỉ bằng p phẩy không? Chênh lệch bao nhiêu phần trăm?"
       ],
       [
        "The difference may be caused by friction. To reduce it, we can level the track.",
        "Chênh lệch có thể do ma sát. Để giảm, ta chỉnh băng nằm ngang."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: trong phạm vi sai số p ≈ p′ ở cả hai thí nghiệm → định luật được kiểm chứng; lỗi hay gặp: quên cộng m₁ + m₂ khi tính p′, quên dấu âm. GV chốt: sai số luôn có, phải giải thích chứ không sửa số; dữ liệu đầu vào tốt thì kết quả tốt – giống dữ liệu huấn luyện AI.",
      "en": "T concludes: within the experimental error p ≈ p′ in both experiments, so the law is verified; common mistakes: forgetting to add m₁ + m₂ when working out p′, forgetting the minus sign. T concludes: errors always exist; we explain them instead of changing the numbers; good input data gives good results – just like training data for AI.",
      "noi": [
       [
        "Within the errors, the momentum is conserved. The law is verified.",
        "Trong phạm vi sai số, động lượng được bảo toàn. Định luật được kiểm chứng."
       ],
       [
        "Garbage in, garbage out: good data gives good results.",
        "Dữ liệu vào tồi thì kết quả tồi: dữ liệu tốt cho kết quả tốt."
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
     "vi": "Trình bày được kết quả thí nghiệm trong báo cáo 6 mục, kèm biểu đồ (3.2.NC1a). Hệ thống kiến thức, thuật ngữ dụng cụ; kiểm tra nhanh; thu dọn dụng cụ đúng cách.",
     "en": "Present the results in a 6-part report with a chart. Sum up knowledge and equipment words; quick check; tidy up the equipment properly."
    },
    "noiDung": {
     "vi": "Mẫu báo cáo: thông tin, mục đích, dụng cụ – phương án, số liệu, xử lí (biểu đồ, δp), kết luận. Ghép thẻ Anh – Việt (tên dụng cụ); đúng/sai (phần thêm); Ghi nhớ; nhiệm vụ về nhà; thu dọn.",
     "en": "The template: information, aim, equipment and plan, data, processing (chart, δp), conclusion. Match the cards (equipment); true or false (extra); Remember box; homework; tidying up."
    },
    "sanPham": {
     "vi": "Khung báo cáo của nhóm (hoàn thành ở nhà). Kết quả trò chơi; dụng cụ được cất gọn; học sinh ghi nhiệm vụ về nhà.",
     "en": "Each group's report outline (finished at home). Game results; equipment put away; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu mẫu báo cáo (slide 20, 3 phút): “Your report has six parts. Use your real data.” GV tổ chức ghép thẻ (slide 21, 3 phút) – kiểm tra nhanh từ khoá của bảng từ vựng; đúng/sai nếu còn giờ (slide 22, 4 phút); chiếu tổng kết (slide 23, 2 phút).",
      "en": "T introduces the report template (slide 20, 3 minutes): “Your report has six parts. Use your real data.” T organises the card-matching game (slide 21, 3 minutes) as a quick check of the key words in the vocabulary list; true or false if there is time (slide 22, 4 minutes); T shows the summary (slide 23, 2 minutes).",
      "noi": [
       [
        "Your report has six parts. Use your real data.",
        "Báo cáo gồm sáu mục. Dùng số liệu thật của nhóm."
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm ghi khung báo cáo, phân công người viết từng mục. Đội cử bạn lên ghép, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai; nhóm tắt bơm, đồng hồ, tháo dây, cất xe và gia trọng.",
      "en": "Groups write the report outline and decide who writes each part. Each team sends one student to match the cards and read the English word aloud; the class shows TRUE/FALSE cards; groups switch off the pump and the timer, disconnect the wires and put away the gliders and extra masses.",
      "noi": [
       [
        "Switch off the pump and the timer. Tidy up your table before you leave.",
        "Tắt bơm và đồng hồ. Thu dọn bàn trước khi ra về."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm nêu kết luận dự kiến. Đội nhanh, đúng được khen; nhóm trưởng báo cáo đã thu dọn xong.",
      "en": "One group gives its expected conclusion. The fastest team with correct answers is praised; group leaders report that they have tidied up.",
      "noi": [
       [
        "What is your conclusion?",
        "Kết luận của nhóm em là gì?"
       ],
       [
        "Well done! Have you finished tidying up?",
        "Giỏi lắm! Các em đã thu dọn xong chưa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhấn mạnh kết luận phải trả lời “p có xấp xỉ p′ không, vì sao chênh lệch”; hạn nộp buổi sau. GV tổng kết, giao hoàn thành báo cáo, tính lại p, p′ từ số liệu nhóm; dặn đọc trước Bài 31; chào lớp (slide 24).",
      "en": "T stresses that the conclusion must answer “Is p approximately equal to p′, and why is there a difference?”; the report is due next lesson. T sums up and asks Ss to finish the report and recalculate p and p′ from their group's data; T asks them to read Lesson 31 before the next lesson; T says goodbye (slide 24).",
      "noi": [
       [
        "Hand in your report next lesson, please.",
        "Nộp báo cáo vào buổi sau nhé."
       ],
       [
        "To sum up, our data show that momentum is conserved within the errors.",
        "Tóm lại, số liệu cho thấy động lượng được bảo toàn trong phạm vi sai số."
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
    "vi": "Chương V. Động lượng",
    "en": "Chapter 5. Momentum"
   },
   "tieu": {
    "vi": "Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm",
    "en": "Lesson 30. Practical: determining the momentum of objects before and after a collision"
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
      "vi": "Thời lượng: 2 tiết · Tuần 30 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 30 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a practical lesson.",
     "Chào cả lớp. Hôm nay là tiết thực hành."
    ],
    [
     "We will measure the momentum of two carts before and after a collision.",
     "Chúng ta sẽ đo động lượng của hai xe trước và sau va chạm."
    ],
    [
     "Then we check the law of conservation of momentum.",
     "Sau đó kiểm chứng định luật bảo toàn động lượng."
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
     "measure",
     "/ˈmeʒə(r)/",
     "đo"
    ],
    [
     "collision",
     "/kəˈlɪʒn/",
     "va chạm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 30). Tiết 1: từ vựng (slide 4), khởi động (hộp quà), I. Dụng cụ, II. Thiết kế phương án, an toàn và phân công nhóm (slide 1–11). Tiết 2: III. Tiến hành hai thí nghiệm, nhập số liệu vào bảng tính, xử lí kết quả, sai số, AI, báo cáo (slide 12–23). Khi học sinh đo, để màn hình ở slide 12 hoặc 13. Thời gian ghi ở `phut` là ước lượng; nếu thiếu giờ, phần biểu đồ và báo cáo số (slide 15, 20) làm ở nhà; slide 14 (thí nghiệm ảo, video) và slide 22 là phần thêm. Tiến trình bám theo PowerPoint của thầy."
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
      "vi": "**Kiến thức**: thiết kế hoặc lựa chọn và thực hiện được phương án thí nghiệm xác định động lượng của vật trong hai loại va chạm: va chạm mềm và va chạm đàn hồi.",
      "en": "**Knowledge**: design or choose, and carry out, an experiment to find the momentum of objects in two kinds of collision: inelastic and elastic."
     }
    },
    {
     "p": {
      "vi": "**Năng lực**",
      "en": "**Skills**"
     }
    },
    {
     "ds": [
      {
       "vi": "Lắp ráp bộ dụng cụ, đo các đại lượng cần thiết nhanh và chính xác.",
       "en": "Set up the equipment and measure the quantities you need quickly and accurately."
      },
      {
       "vi": "Tính động lượng trước và sau va chạm từ số liệu thực nghiệm, so sánh và đánh giá để kiểm chứng định luật bảo toàn.",
       "en": "Calculate the momentum before and after the collision from your data, then compare and judge it to test the conservation law."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Phẩm chất**: trung thực khi thu thập số liệu; tỉ mỉ, khoa học khi lắp ráp thiết bị và xử lí sai số.",
      "en": "**Attitudes**: be honest with your data; be careful and scientific when you set up the equipment and deal with errors."
     }
    }
   ],
   "giang": [
    [
     "Here are today's objectives.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "You will plan, measure, calculate and compare.",
     "Các em sẽ lập phương án, đo, tính toán và so sánh."
    ],
    [
     "Real data always has errors. Write down what you really measure.",
     "Số liệu thật luôn có sai số. Hãy ghi đúng những gì em đo được."
    ]
   ],
   "hoiGV": [
    [
     "Why must we be honest with our data?",
     "Vì sao phải trung thực với số liệu?",
     "Changed data cannot test a law – the experiment becomes useless (số liệu bị sửa không kiểm chứng được gì)."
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
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thí nghiệm"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "số liệu"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
    ]
   ],
   "meo": "Mục tiêu lấy từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý."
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Quản lí dữ liệu: tổ chức, lưu trữ số liệu từ đồng hồ hiện số, cổng quang; so sánh động lượng trước và sau va chạm.",
         "en": "Manage data: organise and save data from the digital timer and light gates; compare momentum before and after."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Giải quyết vấn đề kĩ thuật: nhận ra sai số do ma sát, lỗi cổng quang… và xử lí để số liệu chính xác hơn.",
         "en": "Solve technical problems: find errors from friction, light gate faults… and fix them to get better data."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Tích hợp nội dung số: đưa số liệu vào báo cáo số, kèm biểu đồ động lượng để đánh giá độ tin cậy của định luật.",
         "en": "Integrate digital content: put your data into a digital report with a momentum chart to judge how reliable the law is."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Hiểu quy trình phát triển AI qua thực hành: thu thập dữ liệu cảm biến → thuật toán tính động lượng → đánh giá sai số.",
         "en": "Understand the AI process through practice: collect sensor data → an algorithm calculates momentum → evaluate the errors."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả hệ thống đo tự động: tín hiệu ngắt cổng quang (đầu vào) → kết quả động lượng (đầu ra).",
         "en": "Describe an automatic measuring system: the light gate signal (input) → the momentum result (output)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today the light gates and the timer collect data for us, like sensors in an AI system.",
     "Hôm nay cổng quang và đồng hồ thu thập dữ liệu giúp ta, giống cảm biến trong hệ thống AI."
    ],
    [
     "We use a spreadsheet to calculate and draw a chart.",
     "Ta dùng bảng tính để tính toán và vẽ biểu đồ."
    ]
   ],
   "hoiGV": [
    [
     "What is a sensor? Give an example in your phone.",
     "Cảm biến là gì? Kể một ví dụ trong điện thoại.",
     "A device that detects a change, e.g. the light sensor or the camera (thiết bị phát hiện thay đổi)."
    ]
   ],
   "tu": [
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang điện"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "digital report",
     "/ˈdɪdʒɪtl rɪˈpɔːt/",
     "báo cáo số"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III. Phụ lục III của bài này bị lệch cột (năng lực số nằm ở ô “Địa điểm”), đã đọc theo nội dung. Thực hiện ở slide 15 (bảng tính, biểu đồ), slide 18 (sai số kĩ thuật) và slide 19 (quy trình dữ liệu như AI)."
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
        "air track",
        "băng đệm khí",
        "Air is blown out through small holes in the air track, so the gliders move with almost no friction."
       ],
       [
        "glider",
        "xe trượt (trên đệm khí)",
        "Each glider carries a flag that blocks the light gate as the glider passes."
       ],
       [
        "light gate",
        "cổng quang điện",
        "A light gate detects the moment the flag starts and stops blocking its light beam."
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số",
        "The digital timer shows the time the flag blocks the light gate, for example 0.179 s."
       ],
       [
        "flag",
        "tấm chắn sáng",
        "The flag is 0.1 m long, so the velocity of the glider is v = 0.1/t."
       ],
       [
        "electronic balance",
        "cân điện tử",
        "We use an electronic balance to measure the mass of each glider, including its flag and pins."
       ],
       [
        "extra mass",
        "gia trọng",
        "We add an extra mass to glider 2 and repeat the experiment with a different mass."
       ],
       [
        "trial",
        "lần đo",
        "We repeat each experiment for three trials and record every reading in the table."
       ],
       [
        "momentum before / after the collision",
        "động lượng trước / sau va chạm",
        "The momentum after the collision is approximately equal to the momentum before the collision, so the law is verified."
       ],
       [
        "relative error",
        "sai số tương đối",
        "The relative error between p and p′ is only 1.1%, which is within the experimental error."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Đầu tiên, chúng em cân hai xe. Sau đó, chúng em đẩy xe 1 qua cổng quang 1.”",
       "en": "Useful language: “First, we weigh the two gliders. Then, we push glider 1 through light gate 1.”"
      },
      {
       "vi": "Mẫu câu: “Đồng hồ chỉ không phẩy một bảy chín giây.”",
       "en": "Useful language: “The timer shows nought point one seven nine seconds.”"
      },
      {
       "vi": "Mẫu câu: “Động lượng sau va chạm xấp xỉ bằng động lượng trước va chạm; độ chênh lệch chỉ … phần trăm.”",
       "en": "Useful language: “The momentum after the collision is approximately equal to the momentum before the collision; the difference is only … percent.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today's practical. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài thực hành hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: glider, digital timer, electronic balance.",
     "Nghe và nhắc lại: glider, digital timer, electronic balance."
    ],
    [
     "You don't have to learn them by heart now. Keep the list next to your equipment for the whole lesson.",
     "Các em chưa cần học thuộc. Để bảng từ cạnh bộ dụng cụ suốt buổi thực hành."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “cổng quang điện”?",
     "Từ nào có nghĩa là “cổng quang điện”?",
     "Light gate."
    ],
    [
     "What do we measure with the electronic balance?",
     "Ta đo đại lượng gì bằng cân điện tử?",
     "The mass of each glider (khối lượng của mỗi xe)."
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
     "Keep this list next to your equipment.",
     "Để bảng từ cạnh bộ dụng cụ."
    ]
   ],
   "tu": [
    [
     "glider",
     "/ˈɡlaɪdə(r)/",
     "xe trượt (trên đệm khí)"
    ],
    [
     "digital timer",
     "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "đồng hồ đo thời gian hiện số"
    ],
    [
     "electronic balance",
     "/ɪˌlekˈtrɒnɪk ˈbæləns/",
     "cân điện tử"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tương đối"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (glider, digital timer, electronic balance); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn thí nghiệm suốt buổi; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: air track, light gate, digital timer, electronic balance, flag, glider, extra mass). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài thực hành tương ứng: tổ biên soạn theo đúng mẫu bảng từ vựng (Key word(s) – Meaning – Word in context), dùng thống nhất với Bài 29 (air track, inelastic collision)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Kiểm nghiệm định luật bảo toàn động lượng thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how can we test the law of conservation of momentum?"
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
         "vi": "Nêu công thức và đơn vị đo của động lượng.",
         "en": "Give the formula and the unit of momentum."
        },
        "dap": {
         "vi": "p⃗ = m·v⃗ (vectơ cùng hướng với vận tốc); đơn vị kg·m/s.",
         "en": "p⃗ = m·v⃗ (a vector in the direction of the velocity); unit kg·m/s."
        }
       },
       {
        "qua": {
         "vi": "Bạn được một tràng pháo tay!",
         "en": "A big round of applause for you!"
        }
       },
       {
        "cau": {
         "vi": "Hệ kín (hay hệ cô lập) là gì?",
         "en": "What is a closed (isolated) system?"
        },
        "dap": {
         "vi": "Hệ nhiều vật tác dụng lẫn nhau, không có ngoại lực tác dụng vào hệ hoặc các ngoại lực cân bằng nhau.",
         "en": "A system of interacting objects with no external force on it, or with balanced external forces."
        }
       },
       {
        "cau": {
         "vi": "Phát biểu định luật bảo toàn động lượng; viết biểu thức cho hệ kín gồm hai vật m₁, m₂.",
         "en": "State the law of conservation of momentum and write it for a closed system of two objects m₁, m₂."
        },
        "dap": {
         "vi": "Động lượng toàn phần của hệ kín là một đại lượng bảo toàn: m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′.",
         "en": "The total momentum of a closed system is conserved: m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′."
        }
       },
       {
        "qua": {
         "vi": "Bạn được +8 điểm!",
         "en": "You get 8 points!"
        }
       },
       {
        "cau": {
         "vi": "Có mấy kiểu va chạm thường gặp? Kể tên.",
         "en": "How many common kinds of collision are there? Name them."
        },
        "chon": [
         "2: đàn hồi và mềm / 2: elastic and inelastic",
         "1: va chạm mềm / 1: inelastic",
         "3 kiểu / 3 kinds",
         "4 kiểu / 4 kinds"
        ],
        "dung": 0,
        "dap": {
         "vi": "Hai kiểu: va chạm đàn hồi và va chạm mềm.",
         "en": "Two: elastic and inelastic collisions."
        }
       },
       {
        "cau": {
         "vi": "Tính độ lớn động lượng của xe tải 2 tấn chuyển động với tốc độ 54 km/h.",
         "en": "Find the momentum of a 2-tonne truck moving at 54 km/h."
        },
        "chon": [
         "30 000 kg·m/s",
         "108 000 kg·m/s",
         "108 kg·m/s",
         "30 kg·m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "m = 2 000 kg; v = 54 km/h = 15 m/s → p = 2 000·15 = 30 000 kg·m/s.",
         "en": "m = 2 000 kg; v = 54 km/h = 15 m/s → p = 2 000 × 15 = 30 000 kg·m/s."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's start with the mystery boxes. They review Lessons 28 and 29.",
     "Bắt đầu bằng hộp quà bí mật, ôn lại Bài 28 và 29."
    ],
    [
     "Some boxes have a question. Some boxes have a gift.",
     "Có hộp chứa câu hỏi, có hộp chứa quà."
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
     "Each group chooses one box.",
     "Mỗi nhóm chọn một hộp."
    ],
    [
     "Answer in English for two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "tu": [
    [
     "tonne",
     "/tʌn/",
     "tấn"
    ],
    [
     "round of applause",
     "/raʊnd əv əˈplɔːz/",
     "tràng pháo tay"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “TRÒ CHƠI HỘP QUÀ BÍ MẬT” (5 câu hỏi và các hộp quà: tràng pháo tay, + điểm, 8 điểm). Câu 1 trong PowerPoint có ý “động lượng đặc trưng cho sự truyền tương tác giữa các vật”; ở đây chỉ giữ công thức và đơn vị. Câu xe tải đã tính lại: 2000·15 = 30 000 kg·m/s. Rà soát theo tài liệu tập huấn (13/12/2026): giảm 7 → 4 phút để dành 4 phút cho slide Từ vựng (slide 4) – mở khoảng 5 hộp (3–4 câu hỏi) rồi vào bài; tiết 2 giảm slide 16 (số liệu mẫu Bảng 30.1) 5 → 4 phút để tiết 2 đủ 45 phút."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "Mục đích và cơ sở lí thuyết",
    "en": "Aim and theory"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mục đích**: xác định động lượng của từng xe và của hệ hai xe **trước và sau va chạm**, từ đó kiểm chứng định luật bảo toàn động lượng.",
      "en": "**Aim**: find the momentum of each cart and of the two-cart system **before and after a collision**, and so test the law of conservation of momentum."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Xe chạy qua cổng quang trong thời gian rất ngắn → coi là chuyển động thẳng đều: **v = d / t** (d: độ dài tấm chắn sáng; t: thời gian tấm chắn che cổng quang).",
       "en": "A cart passes a light gate in a very short time → treat it as uniform motion: **v = d / t** (d: length of the flag; t: time the flag blocks the gate)."
      },
      {
       "vi": "Động lượng: **p = m·v**; của hệ: **p = m₁v₁ + m₂v₂** (chú ý dấu theo chiều dương).",
       "en": "Momentum: **p = m·v**; of the system: **p = m₁v₁ + m₂v₂** (mind the signs)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tấm chắn sáng dài 0,1 m che cổng quang trong 0,200 s. Vận tốc của xe là",
       "en": "A 0.1 m flag blocks a light gate for 0.200 s. The cart's velocity is"
      },
      "chon": [
       {
        "vi": "0,5 m/s",
        "en": "0.5 m/s"
       },
       {
        "vi": "2 m/s",
        "en": "2 m/s"
       },
       {
        "vi": "0,02 m/s",
        "en": "0.02 m/s"
       },
       {
        "vi": "20 m/s",
        "en": "20 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 0,1 / 0,200 = 0,5 m/s.",
       "en": "v = 0.1 / 0.200 = 0.5 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "We cannot see momentum directly. We measure mass and velocity.",
     "Ta không nhìn thấy động lượng trực tiếp. Ta đo khối lượng và vận tốc."
    ],
    [
     "The light gate measures the time the flag blocks the beam. Then v equals d over t.",
     "Cổng quang đo thời gian tấm chắn che tia sáng. Rồi v bằng d chia t."
    ]
   ],
   "hoiGV": [
    [
     "Why can we treat the motion through the gate as uniform?",
     "Vì sao coi chuyển động qua cổng quang là thẳng đều?",
     "The time is very short, so the velocity hardly changes (thời gian rất ngắn, vận tốc gần như không đổi)."
    ]
   ],
   "tu": [
    [
     "flag",
     "/flæɡ/",
     "tấm chắn sáng"
    ],
    [
     "uniform motion",
     "/ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động thẳng đều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy: “Do vật thực hiện chuyển động trong thời gian ngắn nên coi vật chuyển động thẳng đều, vận tốc v = s/t; động lượng p = m.v”. PowerPoint viết s (độ dài tấm cản quang), ở đây viết d cho thống nhất với Bài 6; độ dài tấm chắn trong số liệu của thầy là 0,1 m."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "I. Dụng cụ thực hành",
    "en": "I. Equipment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "(1) Băng đệm khí",
          "en": "(1) Air track"
         },
         {
          "vi": "(2) Đồng hồ đo thời gian hiện số",
          "en": "(2) Digital timer"
         },
         {
          "vi": "(3) Hai cổng quang điện",
          "en": "(3) Two light gates"
         },
         {
          "vi": "(4) Bơm nén khí",
          "en": "(4) Air pump"
         },
         {
          "vi": "(5) Hai xe trượt",
          "en": "(5) Two gliders (carts)"
         },
         {
          "vi": "(6) Hai tấm chắn sáng",
          "en": "(6) Two flags"
         },
         {
          "vi": "(7) Cân điện tử",
          "en": "(7) Electronic balance"
         },
         {
          "vi": "(8) Một số quả nặng (gia trọng)",
          "en": "(8) Some extra masses"
         },
         {
          "vi": "(9) Lò xo hoặc thanh nhựa hình chữ U mắc dây cao su đàn hồi",
          "en": "(9) A spring, or a U-shaped plastic bar with an elastic band"
         },
         {
          "vi": "(10) Chốt ghim; (11) Các dây nối điện",
          "en": "(10) Pins; (11) Connecting wires"
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai30/bo-tri-dem-khi.svg",
        "w": 800,
        "h": 560,
        "alt": "Sơ đồ bố trí: băng đệm khí, bơm, hai cổng quang A, B nối đồng hồ hiện số; phương án 1 xe 1 đến va chạm xe 2 đứng yên; phương án 2 hai xe nén lò xo buộc dây",
        "chu": {
         "vi": "Sơ đồ bố trí hai phương án thí nghiệm (sơ đồ minh hoạ).",
         "en": "The setup for the two experiments (diagram)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's look at the equipment. There are eleven items.",
     "Cùng xem dụng cụ. Có mười một loại."
    ],
    [
     "The air pump makes a layer of air on the track, so there is almost no friction.",
     "Bơm khí tạo lớp đệm không khí trên băng, nên hầu như không có ma sát."
    ],
    [
     "The electronic balance measures the mass of each cart.",
     "Cân điện tử đo khối lượng mỗi xe."
    ]
   ],
   "hoiGV": [
    [
     "What is the air pump for?",
     "Bơm nén khí dùng để làm gì?",
     "To make an air cushion, so friction is very small (tạo đệm khí, giảm ma sát)."
    ],
    [
     "Which items measure time? Which item measures mass?",
     "Dụng cụ nào đo thời gian? Dụng cụ nào đo khối lượng?",
     "Light gates + digital timer; electronic balance (cổng quang + đồng hồ; cân điện tử)."
    ]
   ],
   "lenh": [
    [
     "Check your equipment. Tell me if something is missing.",
     "Kiểm tra dụng cụ. Báo thầy/cô nếu thiếu."
    ]
   ],
   "tu": [
    [
     "air track",
     "/eə træk/",
     "băng (máng) đệm khí"
    ],
    [
     "digital timer",
     "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "đồng hồ đo thời gian hiện số"
    ],
    [
     "electronic balance",
     "/ɪˌlekˈtrɒnɪk ˈbæləns/",
     "cân điện tử"
    ],
    [
     "air pump",
     "/eə pʌmp/",
     "bơm nén khí"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “I. Dụng cụ thực hành” (đúng 11 dụng cụ, đánh số như PowerPoint). Nhiệm vụ trong PowerPoint: kể tên dụng cụ, trình bày công dụng của đồng hồ đo thời gian, bơm nén khí, cân điện tử. Hình là sơ đồ tự vẽ, không phải ảnh bộ thí nghiệm thật – cho học sinh xem bộ thật trên bàn."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "Đồng hồ đo thời gian hiện số, bơm khí, cân",
    "en": "The digital timer, the air pump and the balance"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nút / chế độ",
        "en": "Button / mode"
       },
       {
        "vi": "Chức năng",
        "en": "What it does"
       }
      ],
      "hang": [
       [
        {
         "vi": "MODE",
         "en": "MODE"
        },
        {
         "vi": "Chọn kiểu làm việc của máy đo thời gian",
         "en": "Chooses how the timer works"
        }
       ],
       [
        {
         "vi": "A",
         "en": "A"
        },
        {
         "vi": "Đo thời gian vật chắn cổng quang nối với ổ A",
         "en": "Time the object blocks the gate in socket A"
        }
       ],
       [
        {
         "vi": "B",
         "en": "B"
        },
        {
         "vi": "Đo thời gian vật chắn cổng quang nối với ổ B",
         "en": "Time the object blocks the gate in socket B"
        }
       ],
       [
        {
         "vi": "A ↔ B",
         "en": "A ↔ B"
        },
        {
         "vi": "Đo thời gian vật đi từ cổng A tới cổng B",
         "en": "Time the object takes to go from gate A to gate B"
        }
       ],
       [
        {
         "vi": "T",
         "en": "T"
        },
        {
         "vi": "Đo chu kì của từng dao động",
         "en": "Time of each oscillation (period)"
        }
       ],
       [
        {
         "vi": "RESET",
         "en": "RESET"
        },
        {
         "vi": "Đưa chỉ số về 0.000",
         "en": "Sets the reading back to 0.000"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Bơm khí** tạo lớp đệm không khí trên băng đệm khí (giảm ma sát). **Cân điện tử** đo khối lượng xe (kể cả tấm chắn, chốt, gia trọng).",
      "en": "**The air pump** makes an air cushion on the track (less friction). **The electronic balance** measures the mass of each cart (with its flag, pins and extra masses)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong bài này, cần đo thời gian tấm chắn che **từng** cổng quang. Chọn chế độ nào?",
       "en": "In this lesson we measure the time the flag blocks **each** gate. Which mode do we choose?"
      },
      "chon": [
       {
        "vi": "Chế độ đo thời gian chắn cổng (A, B)",
        "en": "The blocking-time mode (A, B)"
       },
       {
        "vi": "A ↔ B",
        "en": "A ↔ B"
       },
       {
        "vi": "T",
        "en": "T"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A ↔ B đo thời gian đi giữa hai cổng; ta cần thời gian chắn từng cổng để tính v = d/t.",
       "en": "A ↔ B measures the time between gates; we need the blocking time at each gate to find v = d/t."
      }
     }
    }
   ],
   "giang": [
    [
     "This is the digital timer. Press MODE to choose the mode.",
     "Đây là đồng hồ hiện số. Bấm MODE để chọn chế độ."
    ],
    [
     "Always press RESET before each trial.",
     "Luôn bấm RESET trước mỗi lần đo."
    ]
   ],
   "hoiGV": [
    [
     "What happens if you forget to press RESET?",
     "Nếu quên bấm RESET thì sao?",
     "The old reading stays or adds up – wrong data (số cũ còn lại hoặc cộng dồn – sai số liệu)."
    ]
   ],
   "lenh": [
    [
     "Press RESET. Show me 0.000.",
     "Bấm RESET. Cho thầy/cô thấy số 0.000."
    ]
   ],
   "tu": [
    [
     "mode",
     "/məʊd/",
     "chế độ"
    ],
    [
     "reset",
     "/ˌriːˈset/",
     "đặt lại về 0"
    ],
    [
     "air cushion",
     "/eə ˈkʊʃn/",
     "đệm không khí"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Dụng cụ đo thời gian – chức năng của một số nút trên đồng hồ” (MODE, MODE A, MODE B, MODE A↔B, MODE T, RESET) và slide bơm khí, cân điện tử. Tên chế độ trên máy cụ thể của trường có thể khác – thầy/cô đối chiếu với máy thật."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "II. Thiết kế phương án thí nghiệm – Phiếu học tập",
    "en": "II. Planning the experiment – Worksheet"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lắp đặt: chỉnh băng đệm khí nằm ngang, nối ống dẫn khí từ bơm; lắp hai cổng quang lên giá, cách nhau một khoảng; nối dây cổng quang vào đồng hồ; lắp tấm chắn sáng, chốt cắm lên xe, đặt xe lên băng; cấp điện cho bơm và đồng hồ. Đẩy thử hai xe va chạm nhau rồi thảo luận:",
      "en": "Set-up: make the air track horizontal and connect the air pump; put the two light gates on stands some distance apart; connect them to the timer; fix the flags and pins on the carts and put the carts on the track; switch on the pump and the timer. Push the carts to collide, then discuss:"
     }
    },
    {
     "ds": [
      {
       "vi": "**1.** Hệ hai xe trên đệm khí nằm ngang có phải hệ kín không? → **Có**, vì các ngoại lực (trọng lực, phản lực của đệm khí) cân bằng nhau, ma sát rất nhỏ.",
       "en": "**1.** Are the two carts on a horizontal air track a closed system? → **Yes**: the external forces (weight and the push of the air) balance, and friction is very small."
      },
      {
       "vi": "**2.** Cần đo những đại lượng nào? → **Khối lượng** của hai xe và **vận tốc** của hai xe trước và sau va chạm.",
       "en": "**2.** What must we measure? → The **masses** of the two carts and their **velocities** before and after the collision."
      },
      {
       "vi": "**3.** Các trường hợp có thể xảy ra: TH1 – sau va chạm hai xe **dính vào nhau**; TH2 – sau va chạm hai xe chuyển động về **hai phía ngược nhau**.",
       "en": "**3.** Possible cases: Case 1 – after the collision the carts **stick together**; Case 2 – the carts move **in opposite directions**."
      },
      {
       "vi": "**4.** Cách đo: cân khối lượng hai xe; đo độ dài tấm chắn sáng, RESET đồng hồ; làm thí nghiệm, ghi thời gian, tính v = d/t và p = m·v.",
       "en": "**4.** How to measure: weigh the two carts; measure the flag length and RESET the timer; do the experiment, record the times, find v = d/t and p = m·v."
      }
     ]
    }
   ],
   "giang": [
    [
     "Work in your group. Try pushing the carts and discuss the four questions.",
     "Làm việc nhóm. Đẩy thử hai xe và thảo luận bốn câu hỏi."
    ],
    [
     "To find momentum, we need mass and velocity.",
     "Để tìm động lượng, ta cần khối lượng và vận tốc."
    ]
   ],
   "hoiGV": [
    [
     "How can we make the carts stick together?",
     "Làm sao để hai xe dính vào nhau sau va chạm?",
     "Use a pin and soft clay, or Velcro on the front of the carts (dùng chốt ghim cắm vào đất nặn hoặc băng dính gai)."
    ],
    [
     "How can we check that the track is horizontal?",
     "Làm sao kiểm tra băng đệm khí nằm ngang?",
     "Put a cart on it with the pump on – it should stay at rest (đặt xe lên, xe phải đứng yên)."
    ]
   ],
   "lenh": [
    [
     "Discuss in groups for five minutes. Write your plan.",
     "Thảo luận nhóm năm phút. Viết phương án."
    ]
   ],
   "tu": [
    [
     "plan",
     "/plæn/",
     "phương án"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "nằm ngang"
    ],
    [
     "weigh",
     "/weɪ/",
     "cân"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “II. Thiết kế phương án thí nghiệm” (5 bước lắp đặt) và “PHIẾU HỌC TẬP” (4 câu, đáp án đúng theo PowerPoint). Gợi ý cách làm xe dính (chốt ghim, đất nặn) là của người soạn, thầy/cô điều chỉnh theo bộ thí nghiệm của trường."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "Hai phương án đo động lượng",
    "en": "Two ways to measure momentum"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Phương án 1 – Hai xe dính vào nhau**",
         "en": "**Plan 1 – The carts stick together**"
        }
       },
       {
        "ds": [
         {
          "vi": "Nối hai cổng quang vào ổ A, ổ B của đồng hồ (đo thời gian chắn cổng).",
          "en": "Connect the gates to sockets A and B of the timer (blocking-time mode)."
         },
         {
          "vi": "Đặt xe 2 giữa hai cổng quang; xe 1 ở ngoài hai cổng.",
          "en": "Put cart 2 between the gates; put cart 1 outside them."
         },
         {
          "vi": "Đẩy xe 1 va chạm vào xe 2.",
          "en": "Push cart 1 into cart 2."
         },
         {
          "vi": "Đọc t₁ (xe 1 qua cổng A) và t′ (hai xe qua cổng B).",
          "en": "Read t₁ (cart 1 at gate A) and t′ (both carts at gate B)."
         },
         {
          "vi": "Tính v₁, v′; tính p trước, p′ sau và so sánh.",
          "en": "Find v₁ and v′; find p before and p′ after; compare."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Phương án 2 – Hai xe chuyển động ngược nhau**",
         "en": "**Plan 2 – The carts move apart**"
        }
       },
       {
        "ds": [
         {
          "vi": "Nối hai cổng quang vào ổ A, ổ B của đồng hồ.",
          "en": "Connect the gates to sockets A and B."
         },
         {
          "vi": "Đặt hai xe giữa hai cổng; buộc dây nhỏ để nén lò xo giữa hai xe.",
          "en": "Put both carts between the gates; tie them with a thin string so the spring is squeezed."
         },
         {
          "vi": "Cắt đứt dây: lò xo bung ra, đẩy hai xe về hai phía.",
          "en": "Cut the string: the spring pushes the carts apart."
         },
         {
          "vi": "Đọc t₁′ (xe 1 qua cổng A) và t₂′ (xe 2 qua cổng B).",
          "en": "Read t₁′ (cart 1 at gate A) and t₂′ (cart 2 at gate B)."
         },
         {
          "vi": "Tính v₁′, v₂′; tính p trước (= 0), p′ sau và so sánh.",
          "en": "Find v₁′, v₂′; find p before (= 0) and p′ after; compare."
         }
        ],
        "so": true
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở phương án 2, tổng động lượng của hệ trước khi cắt dây bằng bao nhiêu?",
       "en": "In plan 2, what is the total momentum before we cut the string?"
      },
      "chon": [
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "m₁v₁′",
        "en": "m₁v₁′"
       },
       {
        "vi": "(m₁ + m₂)·v",
        "en": "(m₁ + m₂)·v"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai xe đứng yên nên p = 0; sau đó p′ = m₁v₁′ + m₂v₂′ phải gần bằng 0 (v₁′, v₂′ ngược dấu).",
       "en": "Both carts are at rest, so p = 0; then p′ = m₁v₁′ + m₂v₂′ should be close to 0 (v₁′ and v₂′ have opposite signs)."
      }
     }
    }
   ],
   "giang": [
    [
     "In plan one, cart one hits cart two and they stick together.",
     "Ở phương án một, xe một đâm vào xe hai và chúng dính vào nhau."
    ],
    [
     "In plan two, both carts are at rest. A spring pushes them apart.",
     "Ở phương án hai, hai xe đứng yên. Lò xo đẩy chúng ra hai phía."
    ],
    [
     "Before the spring is released, the total momentum is zero.",
     "Trước khi lò xo bung, tổng động lượng bằng không."
    ]
   ],
   "hoiGV": [
    [
     "In plan two, which cart moves faster: the light one or the heavy one?",
     "Ở phương án 2, xe nhẹ hay xe nặng chạy nhanh hơn?",
     "The light one: m₁v₁′ = m₂v₂′ in magnitude (xe nhẹ)."
    ]
   ],
   "lenh": [
    [
     "Choose your group's plan for the first experiment.",
     "Nhóm chọn phương án cho thí nghiệm thứ nhất."
    ]
   ],
   "tu": [
    [
     "release",
     "/rɪˈliːs/",
     "thả, giải phóng"
    ],
    [
     "squeeze",
     "/skwiːz/",
     "nén, ép"
    ],
    [
     "string",
     "/strɪŋ/",
     "sợi dây"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Câu 4 của Phiếu học tập: hai phương án, mỗi phương án 5 bước (giữ đúng thứ tự). Phương án 2 là thí nghiệm mà PowerPoint gọi là “va chạm đàn hồi” (Hình 30.3)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "An toàn và lưu ý khi làm thí nghiệm",
    "en": "Safety and tips"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kiểm tra nguồn điện, dây nối trước khi bật; không chạm tay ướt vào ổ cắm.",
       "en": "Check the power supply and wires before you switch on. Do not touch sockets with wet hands."
      },
      {
       "vi": "Chỉ đẩy xe khi bơm khí đang chạy; không để xe trượt trên băng khi bơm tắt (làm xước băng đệm khí).",
       "en": "Push the carts only when the pump is on. Do not slide carts on the track when the pump is off (it scratches the track)."
      },
      {
       "vi": "Đẩy xe nhẹ nhàng; giữ tay ở hai đầu băng để đón xe, không để xe rơi.",
       "en": "Push gently. Keep hands at both ends of the track to catch the carts; do not let them fall."
      },
      {
       "vi": "Cắt dây bằng kéo cẩn thận, hướng lưỡi kéo ra xa người.",
       "en": "Cut the string carefully with scissors, pointing away from people."
      },
      {
       "vi": "Ghi **đúng** số đo; lần đo hỏng (xe chạm thành, cổng quang báo lỗi) thì ghi chú và đo lại, không tự sửa số.",
       "en": "Write down the **real** readings. If a trial goes wrong (the cart hits the side, the gate gives an error), note it and repeat – never change numbers."
      }
     ]
    },
    {
     "p": {
      "vi": "Phân công nhóm: 1 bạn đẩy xe, 1 bạn đọc đồng hồ, 1 bạn ghi bảng số liệu, 1 bạn nhập bảng tính.",
      "en": "Group roles: one pushes the carts, one reads the timer, one writes the data table, one types into the spreadsheet."
     }
    }
   ],
   "giang": [
    [
     "Safety first. Check the wires and switch on the pump before you push.",
     "An toàn trước hết. Kiểm tra dây và bật bơm trước khi đẩy xe."
    ],
    [
     "Be honest. If a trial goes wrong, repeat it.",
     "Hãy trung thực. Nếu một lần đo hỏng, hãy đo lại."
    ]
   ],
   "hoiGV": [
    [
     "Why must the pump be on before the carts move?",
     "Vì sao phải bật bơm trước khi xe chuyển động?",
     "Without the air cushion there is a lot of friction and the track gets scratched (không có đệm khí: ma sát lớn, xước băng)."
    ]
   ],
   "lenh": [
    [
     "Decide your roles now.",
     "Bây giờ các nhóm phân công nhiệm vụ."
    ],
    [
     "Raise your hand if you need help.",
     "Giơ tay nếu cần giúp."
    ]
   ],
   "tu": [
    [
     "safety",
     "/ˈseɪfti/",
     "an toàn"
    ],
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo"
    ],
    [
     "scissors",
     "/ˈsɪzəz/",
     "cái kéo"
    ]
   ],
   "meo": "PowerPoint của thầy không có slide an toàn riêng; slide này thêm theo khung bài thực hành và phẩm chất “trung thực, tỉ mỉ” của Phụ lục I. Hết tiết 1: các nhóm đã lắp xong, chỉnh băng nằm ngang, phân công."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm 1: va chạm mềm",
    "en": "Period 1 · Activity 2.2. Experiment 1: an inelastic collision"
   },
   "tieu": {
    "vi": "Thí nghiệm 1: Va chạm mềm (Bảng 30.1)",
    "en": "Experiment 1: Inelastic collision (Table 30.1)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bố trí thí nghiệm như Hình 30.2 (phương án 1).",
       "en": "Set up as in Figure 30.2 (plan 1)."
      },
      {
       "vi": "Lắp tấm chắn sáng và chốt cắm thích hợp lên hai xe; cân khối lượng hai xe.",
       "en": "Fix the flags and suitable pins on the two carts; weigh both carts."
      },
      {
       "vi": "Cấp điện cho bơm và đồng hồ; chỉnh tốc độ bơm thích hợp; chọn chế độ đo thời gian vật chắn cổng quang.",
       "en": "Switch on the pump and the timer; set a suitable pump speed; choose the blocking-time mode."
      },
      {
       "vi": "Ấn RESET để đưa đồng hồ về 0.000.",
       "en": "Press RESET to set the timer to 0.000."
      },
      {
       "vi": "Đặt xe 2 giữa hai cổng quang, xe 1 ở ngoài hai cổng.",
       "en": "Put cart 2 between the gates and cart 1 outside them."
      },
      {
       "vi": "Đẩy xe 1 va chạm vào xe 2.",
       "en": "Push cart 1 into cart 2."
      },
      {
       "vi": "Đọc lần lượt t₁ và t′, ghi vào Bảng 30.1.",
       "en": "Read t₁ and t′ and write them in Table 30.1."
      },
      {
       "vi": "Gắn thêm gia trọng vào xe 2, lặp lại các bước 4 – 7 hai lần.",
       "en": "Add extra masses to cart 2 and repeat steps 4 – 7 twice."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Follow the eight steps. Press RESET before every trial.",
     "Làm theo tám bước. Bấm RESET trước mỗi lần đo."
    ],
    [
     "After the collision, the two carts move together through gate B.",
     "Sau va chạm, hai xe cùng chuyển động qua cổng B."
    ],
    [
     "Add extra masses and repeat two more times.",
     "Gắn thêm gia trọng và làm lại thêm hai lần."
    ]
   ],
   "hoiGV": [
    [
     "Why do we change the mass of cart 2 and repeat?",
     "Vì sao phải thay đổi khối lượng xe 2 và đo lặp lại?",
     "To check the law in different cases and to reduce random errors (kiểm chứng trong nhiều trường hợp, giảm sai số ngẫu nhiên)."
    ]
   ],
   "lenh": [
    [
     "Start experiment 1 now. You have fifteen minutes.",
     "Bắt đầu thí nghiệm 1. Các em có mười lăm phút."
    ],
    [
     "Recorder, write the times in the table.",
     "Bạn thư kí ghi thời gian vào bảng."
    ]
   ],
   "tu": [
    [
     "procedure",
     "/prəˈsiːdʒə(r)/",
     "các bước tiến hành"
    ],
    [
     "extra mass",
     "/ˈekstrə mæs/",
     "gia trọng"
    ],
    [
     "repeat",
     "/rɪˈpiːt/",
     "lặp lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, slide “III. Tiến hành thí nghiệm – Thí nghiệm va chạm mềm” (8 bước, giữ đúng thứ tự: bước 1–2 bố trí, cân; bước 3–8 đo). Phút ghi 8 là thời gian giới thiệu; thời gian đo thực tế khoảng 15 phút cho cả hai thí nghiệm nếu nhóm đã lắp sẵn ở tiết 1."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thí nghiệm 2: hai xe bật ra xa nhau",
    "en": "Period 2 · Activity 2.3. Experiment 2: two carts pushed apart"
   },
   "tieu": {
    "vi": "Thí nghiệm 2: Va chạm đàn hồi – lò xo đẩy hai xe (Bảng 30.2)",
    "en": "Experiment 2: Elastic interaction – a spring pushes the carts apart (Table 30.2)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bố trí thí nghiệm như Hình 30.3 (phương án 2).",
       "en": "Set up as in Figure 30.3 (plan 2)."
      },
      {
       "vi": "Gắn lò xo (hoặc thanh nhựa hình chữ U có dây cao su) vào xe 1; cân hai xe, ghi vào Bảng 30.2.",
       "en": "Fix the spring (or the U-shaped bar with an elastic band) on cart 1; weigh both carts and write the masses in Table 30.2."
      },
      {
       "vi": "Đặt hai xe giữa hai cổng quang, buộc dây nhỏ để nén lò xo; ấn RESET.",
       "en": "Put both carts between the gates and tie them so the spring is squeezed; press RESET."
      },
      {
       "vi": "Cắt sợi dây để lò xo bung ra, đẩy hai xe về hai phía.",
       "en": "Cut the string so the spring pushes the carts apart."
      },
      {
       "vi": "Đọc lần lượt t₁′, t₂′, ghi vào Bảng 30.2.",
       "en": "Read t₁′ and t₂′ and write them in Table 30.2."
      },
      {
       "vi": "Gắn thêm gia trọng vào xe 2, lặp lại các bước 3 – 5 hai lần nữa.",
       "en": "Add extra masses to cart 2 and repeat steps 3 – 5 twice more."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Lưu ý: ở thí nghiệm này hai xe ban đầu đứng yên (v₁ = v₂ = 0, p = 0); lò xo giữa hai xe tương tác đàn hồi rồi hai xe tách rời. Chọn chiều dương là chiều chuyển động của xe 1 → v₂′ mang dấu “−”.",
      "en": "Note: here both carts start at rest (v₁ = v₂ = 0, p = 0). The spring between them pushes elastically, then the carts separate. Choose the direction of cart 1 as positive → v₂′ is negative."
     }
    }
   ],
   "giang": [
    [
     "Now both carts start at rest, with a squeezed spring between them.",
     "Bây giờ hai xe ban đầu đứng yên, có lò xo bị nén ở giữa."
    ],
    [
     "Cut the string. The carts move in opposite directions.",
     "Cắt dây. Hai xe chuyển động ngược chiều nhau."
    ],
    [
     "Give cart two's velocity a minus sign.",
     "Gán dấu trừ cho vận tốc của xe hai."
    ]
   ],
   "hoiGV": [
    [
     "Why does cart 2 get a negative velocity?",
     "Vì sao vận tốc xe 2 mang dấu âm?",
     "It moves opposite to the positive direction we chose (nó chuyển động ngược chiều dương đã chọn)."
    ]
   ],
   "lenh": [
    [
     "Start experiment 2. Be careful with the scissors.",
     "Bắt đầu thí nghiệm 2. Cẩn thận với kéo."
    ]
   ],
   "tu": [
    [
     "spring",
     "/sprɪŋ/",
     "lò xo"
    ],
    [
     "elastic band",
     "/ɪˈlæstɪk bænd/",
     "dây cao su"
    ],
    [
     "opposite directions",
     "/ˈɒpəzɪt dəˈrekʃnz/",
     "hai chiều ngược nhau"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, slide “III. Tiến hành thí nghiệm – Thí nghiệm va chạm đàn hồi” (6 bước, giữ đúng thứ tự). Tên “va chạm đàn hồi” giữ theo PowerPoint; giải thích cho học sinh: đây là tương tác đàn hồi qua lò xo, hai xe tách rời sau tương tác, tổng động lượng trước bằng 0."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thí nghiệm 2: hai xe bật ra xa nhau",
    "en": "Period 2 · Activity 2.3. Experiment 2: two carts pushed apart"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo và video thí nghiệm thật trên băng đệm khí",
    "en": "A virtual lab and a real air-track experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Phòng thí nghiệm va chạm – màn hình Explore 1D (PhET)",
          "en": "Collision Lab – Explore 1D screen (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "dai": "~4 phút",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Collision Lab”",
         "ghi": {
          "vi": "Dùng khi thiếu bộ thí nghiệm, hoặc để các nhóm dự đoán trước khi đo thật.",
          "en": "Use it when there is not enough equipment, or for predictions before the real measurements."
         },
         "ds": [
          {
           "vi": "Va chạm mềm (Elasticity 0%): bi 1: 0,2 kg, 0,6 m/s; bi 2: 0,2 kg đứng yên. Dự đoán v′ = 0,12 / 0,4 = 0,3 m/s, p = p′ = 0,12 kg·m/s.",
           "en": "Inelastic (Elasticity 0%): ball 1: 0.2 kg, 0.6 m/s; ball 2: 0.2 kg, at rest. Predict v′ = 0.12 / 0.4 = 0.3 m/s, p = p′ = 0.12 kg m/s."
          },
          {
           "vi": "Đổi m₂ = 0,3 kg rồi 0,4 kg (như gắn gia trọng): dự đoán v′ = 0,24 m/s; 0,2 m/s. Bấm Play, đọc số liệu.",
           "en": "Change m₂ to 0.3 kg, then 0.4 kg (like adding extra masses): predict v′ = 0.24 m/s, 0.2 m/s. Press Play and read the values."
          },
          {
           "vi": "So sánh với Bảng 30.1: trong mô phỏng không có ma sát nên p′ = p đúng bằng nhau; ở thí nghiệm thật p′ lệch 1–3%.",
           "en": "Compare with Table 30.1: the simulation has no friction, so p′ = p exactly; in the real experiment p′ differs by 1–3%."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Kiểm chứng định luật bảo toàn động lượng bằng băng đệm khí",
          "en": "Verifying the conservation of momentum with an air track"
         },
         "yt": "DfixfBRZXMY",
         "nguon": "YouTube – kênh c4science, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Verifying the principle of conservation of momentum with an air track”, kênh c4science",
         "ghi": {
          "vi": "Thầy/cô xem trước; nếu video không có tiếng Việt, tắt tiếng và tự thuyết minh.",
          "en": "Preview the video; you can mute it and explain it yourself."
         },
         "ds": [
          {
           "vi": "Quan sát cách bố trí: băng đệm khí, xe trượt có tấm chắn sáng, cổng quang – đối chiếu với sơ đồ ở slide 7.",
           "en": "Look at the setup: the air track, gliders with flags, light gates – compare with the diagram on slide 7."
          },
          {
           "vi": "Ghi lại các bước người làm thí nghiệm thực hiện; so sánh với 8 bước ở slide 12.",
           "en": "Write down the steps in the video and compare them with the 8 steps on slide 12."
          },
          {
           "vi": "Rút ra: động lượng trước và sau va chạm gần bằng nhau – giống kết quả mẫu Bảng 30.1, 30.2.",
           "en": "Conclude: the momentum before and after is almost the same – like the sample results in Tables 30.1 and 30.2."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Kiểm chứng định luật bảo toàn động lượng bằng băng đệm khí",
          "en": "Góc Lý Tin Real experiments: Verifying the conservation of momentum with an air track"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/DfixfBRZXMY",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video DfixfBRZXMY có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Before you measure, let's try a virtual lab.",
     "Trước khi đo, cùng thử một phòng thí nghiệm ảo."
    ],
    [
     "In the simulation there is no friction, so the momentum before and after is exactly the same.",
     "Trong mô phỏng không có ma sát nên động lượng trước và sau bằng nhau tuyệt đối."
    ],
    [
     "Now watch a real air-track experiment. Compare the steps with ours.",
     "Bây giờ xem một thí nghiệm thật trên băng đệm khí. So sánh các bước với bài của chúng ta."
    ]
   ],
   "hoiGV": [
    [
     "Cart 1 (0.2 kg, 0.6 m/s) sticks to cart 2 (0.2 kg, at rest). What is the velocity after?",
     "Xe 1 (0,2 kg; 0,6 m/s) dính vào xe 2 (0,2 kg, đứng yên). Vận tốc sau va chạm?",
     "v′ = 0.2 × 0.6 / 0.4 = 0.3 m/s (0,3 m/s)."
    ],
    [
     "Why are the real results not exactly equal, while the simulation results are?",
     "Vì sao kết quả thật không bằng nhau tuyệt đối, còn mô phỏng thì bằng?",
     "The real track has some friction and measurement errors; the simulation is ideal (băng thật có ma sát, sai số đo; mô phỏng là lí tưởng)."
    ]
   ],
   "lenh": [
    [
     "Predict first, then press Play.",
     "Dự đoán trước, rồi bấm Play."
    ],
    [
     "Write down the steps you see in the video.",
     "Ghi lại các bước em thấy trong video."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "ideal",
     "/aɪˈdiːəl/",
     "lí tưởng"
    ],
    [
     "glider",
     "/ˈɡlaɪdə(r)/",
     "xe trượt (trên đệm khí)"
    ]
   ],
   "meo": "Slide thêm (13/12/2026). Dùng mô phỏng để các nhóm dự đoán trước khi đo, hoặc thay thế khi trường thiếu bộ băng đệm khí; video thật giúp học sinh thấy cách thao tác. Đã tính lại: 0,2·0,6 = 0,12 kg·m/s; v′ = 0,12/0,4 = 0,3; 0,12/0,5 = 0,24; 0,12/0,6 = 0,2 m/s. Cần mạng: mô phỏng nhúng được trên slide (bản tiếng Anh); video bấm “▶ Mở ngay trên slide”. Video chỉ kiểm tra được tiêu đề – nên xem trước.",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Xử lí số liệu bằng bảng tính và vẽ biểu đồ",
    "en": "Process the data with a spreadsheet and draw a chart"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tạo tệp bảng tính tên “Nhom_…_Bai30”; mỗi thí nghiệm một trang tính. **[1.3.NC1a]**",
          "en": "Make a spreadsheet file called “Group_…_Lesson30”, one sheet for each experiment. **[1.3.NC1a]**"
         },
         {
          "vi": "Cột A: m₁; B: m₂; C: t₁; D: t′. Ô d = 0,1 đặt ở H1.",
          "en": "Column A: m₁; B: m₂; C: t₁; D: t′. Put d = 0.1 in cell H1."
         },
         {
          "vi": "Công thức: v₁ `=$H$1/C2`; p `=A2*E2`; v′ `=$H$1/D2`; p′ `=(A2+B2)*G2`; sai lệch `=ABS(p′−p)/p`.",
          "en": "Formulas: v₁ `=$H$1/C2`; p `=A2*E2`; v′ `=$H$1/D2`; p′ `=(A2+B2)*G2`; difference `=ABS(p′−p)/p`."
         },
         {
          "vi": "Vẽ biểu đồ cột p và p′ cho 3 lần đo; chèn biểu đồ vào báo cáo số. **[3.2.NC1a]**",
          "en": "Draw a column chart of p and p′ for the 3 trials and put it in your digital report. **[3.2.NC1a]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai30/bieu-do-dong-luong.svg",
        "w": 800,
        "h": 440,
        "alt": "Biểu đồ cột: lần 1 p = 0,117, p′ = 0,119; lần 2 p = 0,134, p′ = 0,136; lần 3 p = 0,117, p′ = 0,114 kg·m/s",
        "chu": {
         "vi": "Biểu đồ từ số liệu Bảng 30.1 trong PowerPoint của thầy.",
         "en": "A chart made from Table 30.1 in the teacher's slides."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Type your data into the spreadsheet. Let the formulas do the calculations.",
     "Nhập số liệu vào bảng tính. Để công thức tính giúp."
    ],
    [
     "Then draw a column chart. Are the two bars almost the same height?",
     "Sau đó vẽ biểu đồ cột. Hai cột có gần bằng nhau không?"
    ]
   ],
   "hoiGV": [
    [
     "Why do we write $H$1 with dollar signs?",
     "Vì sao viết $H$1 có dấu đô la?",
     "So the cell stays the same when we copy the formula down (để giữ cố định ô khi sao chép công thức)."
    ]
   ],
   "lenh": [
    [
     "Save your file with your group name.",
     "Lưu tệp bằng tên nhóm."
    ],
    [
     "Share the file with your teacher.",
     "Chia sẻ tệp cho thầy/cô."
    ]
   ],
   "tu": [
    [
     "column chart",
     "/ˈkɒləm tʃɑːt/",
     "biểu đồ cột"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "cell",
     "/sel/",
     "ô (bảng tính)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo năng lực số Phụ lục I/III: 1.3.NC1a (tổ chức, lưu trữ dữ liệu đo) và 3.2.NC1a (báo cáo số kèm biểu đồ). Trong công thức, thay “p′”, “p” bằng địa chỉ ô thật (ví dụ `=ABS(H2−F2)/F2`); máy cài tiếng Việt dùng dấu ; thay cho dấu ,. Không có máy tính: tính bằng máy tính cầm tay, vẽ biểu đồ cột trên giấy kẻ ô."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Kết quả mẫu: Bảng 30.1 – Va chạm mềm",
    "en": "Sample results: Table 30.1 – Inelastic collision"
   },
   "khoi": [
    {
     "p": {
      "vi": "d = 0,1 m; v₂ = 0; sau va chạm v₁′ = v₂′ = v′. Khối lượng tính bằng kg, thời gian bằng s, vận tốc bằng m/s, động lượng bằng kg·m/s.",
      "en": "d = 0.1 m; v₂ = 0; after the collision v₁′ = v₂′ = v′. Mass in kg, time in s, velocity in m/s, momentum in kg·m/s."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần",
        "en": "Trial"
       },
       {
        "vi": "m₁",
        "en": "m₁"
       },
       {
        "vi": "m₂",
        "en": "m₂"
       },
       {
        "vi": "t₁",
        "en": "t₁"
       },
       {
        "vi": "v₁",
        "en": "v₁"
       },
       {
        "vi": "p",
        "en": "p"
       },
       {
        "vi": "t′",
        "en": "t′"
       },
       {
        "vi": "v′",
        "en": "v′"
       },
       {
        "vi": "p′",
        "en": "p′"
       },
       {
        "vi": "δp",
        "en": "δp"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,179",
         "en": "0.179"
        },
        {
         "vi": "0,559",
         "en": "0.559"
        },
        {
         "vi": "0,117",
         "en": "0.117"
        },
        {
         "vi": "0,354",
         "en": "0.354"
        },
        {
         "vi": "0,282",
         "en": "0.282"
        },
        {
         "vi": "0,119",
         "en": "0.119"
        },
        {
         "vi": "1,1 %",
         "en": "1.1 %"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,31",
         "en": "0.31"
        },
        {
         "vi": "0,157",
         "en": "0.157"
        },
        {
         "vi": "0,637",
         "en": "0.637"
        },
        {
         "vi": "0,134",
         "en": "0.134"
        },
        {
         "vi": "0,383",
         "en": "0.383"
        },
        {
         "vi": "0,261",
         "en": "0.261"
        },
        {
         "vi": "0,136",
         "en": "0.136"
        },
        {
         "vi": "1,5 %",
         "en": "1.5 %"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,41",
         "en": "0.41"
        },
        {
         "vi": "0,180",
         "en": "0.180"
        },
        {
         "vi": "0,556",
         "en": "0.556"
        },
        {
         "vi": "0,117",
         "en": "0.117"
        },
        {
         "vi": "0,545",
         "en": "0.545"
        },
        {
         "vi": "0,183",
         "en": "0.183"
        },
        {
         "vi": "0,114",
         "en": "0.114"
        },
        {
         "vi": "2,5 %",
         "en": "2.5 %"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lần 1: m₁ = m₂ = 0,21 kg, t₁ = 0,179 s, t′ = 0,354 s. Tính p′.",
       "en": "Trial 1: m₁ = m₂ = 0.21 kg, t₁ = 0.179 s, t′ = 0.354 s. Find p′."
      },
      "chon": [
       {
        "vi": "≈ 0,119 kg·m/s",
        "en": "≈ 0.119 kg·m/s"
       },
       {
        "vi": "≈ 0,059 kg·m/s",
        "en": "≈ 0.059 kg·m/s"
       },
       {
        "vi": "≈ 0,235 kg·m/s",
        "en": "≈ 0.235 kg·m/s"
       },
       {
        "vi": "≈ 0,117 kg·m/s",
        "en": "≈ 0.117 kg·m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v′ = 0,1 / 0,354 ≈ 0,2825 m/s; p′ = (0,21 + 0,21)·0,2825 ≈ 0,119 kg·m/s (0,059 chỉ là động lượng của một xe).",
       "en": "v′ = 0.1 / 0.354 ≈ 0.2825 m/s; p′ = (0.21 + 0.21) × 0.2825 ≈ 0.119 kg·m/s (0.059 is the momentum of one cart only)."
      }
     }
    }
   ],
   "giang": [
    [
     "These are the sample data from our school's lab.",
     "Đây là số liệu mẫu của phòng thí nghiệm."
    ],
    [
     "Compare column p with column p prime. They are almost equal.",
     "So sánh cột p với cột p phẩy. Chúng gần bằng nhau."
    ]
   ],
   "hoiGV": [
    [
     "Is momentum conserved within the errors?",
     "Trong phạm vi sai số, động lượng có được bảo toàn không?",
     "Yes – the difference is only 1–3% (có, chỉ lệch 1–3%)."
    ]
   ],
   "lenh": [
    [
     "Compare your group's results with the sample.",
     "So sánh kết quả của nhóm với số liệu mẫu."
    ]
   ],
   "tu": [
    [
     "sample data",
     "/ˈsɑːmpl ˈdeɪtə/",
     "số liệu mẫu"
    ],
    [
     "difference",
     "/ˈdɪfrəns/",
     "độ chênh lệch"
    ]
   ],
   "meo": "Số liệu Bảng 30.1 lấy từ PowerPoint của thầy (bảng trong PowerPoint bị lệch một cột khi đọc, đã đọc lại theo nội dung). Đã tính lại từ t và d = 0,1 m: v₁ = 0,5587; 0,6369; 0,5556 m/s; v′ = 0,2825; 0,2611; 0,1835 m/s; p′ = 0,1186; 0,1358; 0,1138 kg·m/s. PowerPoint ghi p′ lần 1 = 0,118, lần 3 = 0,113 (cộng p′₁ + p′₂ đã làm tròn). δp = |p′ − p| / p."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Kết quả mẫu: Bảng 30.2 – Lò xo đẩy hai xe",
    "en": "Sample results: Table 30.2 – The spring pushes the carts apart"
   },
   "khoi": [
    {
     "p": {
      "vi": "d = 0,1 m; v₁ = v₂ = 0 nên p = 0. Chiều dương là chiều chuyển động của xe 1.",
      "en": "d = 0.1 m; v₁ = v₂ = 0, so p = 0. The positive direction is the direction of cart 1."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần",
        "en": "Trial"
       },
       {
        "vi": "m₁",
        "en": "m₁"
       },
       {
        "vi": "m₂",
        "en": "m₂"
       },
       {
        "vi": "t₁′",
        "en": "t₁′"
       },
       {
        "vi": "t₂′",
        "en": "t₂′"
       },
       {
        "vi": "v₁′",
        "en": "v₁′"
       },
       {
        "vi": "v₂′",
        "en": "v₂′"
       },
       {
        "vi": "p₁′",
        "en": "p₁′"
       },
       {
        "vi": "p₂′",
        "en": "p₂′"
       },
       {
        "vi": "p′",
        "en": "p′"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,170",
         "en": "0.170"
        },
        {
         "vi": "0,172",
         "en": "0.172"
        },
        {
         "vi": "0,588",
         "en": "0.588"
        },
        {
         "vi": "−0,581",
         "en": "−0.581"
        },
        {
         "vi": "0,124",
         "en": "0.124"
        },
        {
         "vi": "−0,122",
         "en": "−0.122"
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
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,31",
         "en": "0.31"
        },
        {
         "vi": "0,174",
         "en": "0.174"
        },
        {
         "vi": "0,248",
         "en": "0.248"
        },
        {
         "vi": "0,575",
         "en": "0.575"
        },
        {
         "vi": "−0,403",
         "en": "−0.403"
        },
        {
         "vi": "0,121",
         "en": "0.121"
        },
        {
         "vi": "−0,125",
         "en": "−0.125"
        },
        {
         "vi": "−0,004",
         "en": "−0.004"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        },
        {
         "vi": "0,41",
         "en": "0.41"
        },
        {
         "vi": "0,175",
         "en": "0.175"
        },
        {
         "vi": "0,338",
         "en": "0.338"
        },
        {
         "vi": "0,571",
         "en": "0.571"
        },
        {
         "vi": "−0,296",
         "en": "−0.296"
        },
        {
         "vi": "0,120",
         "en": "0.120"
        },
        {
         "vi": "−0,121",
         "en": "−0.121"
        },
        {
         "vi": "−0,001",
         "en": "−0.001"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "→ p′ ≈ 0 = p: hai xe có động lượng **cùng độ lớn, ngược hướng**. Xe nặng hơn chạy chậm hơn.",
      "en": "→ p′ ≈ 0 = p: the two carts have momenta of **the same magnitude in opposite directions**. The heavier cart moves more slowly."
     }
    }
   ],
   "giang": [
    [
     "Before, the total momentum is zero. After, it is almost zero too.",
     "Trước tương tác, tổng động lượng bằng không. Sau đó cũng gần bằng không."
    ],
    [
     "The two momenta have the same magnitude but opposite directions.",
     "Hai động lượng có cùng độ lớn nhưng ngược hướng."
    ]
   ],
   "hoiGV": [
    [
     "In trial 3, cart 2 is almost twice as heavy as cart 1. Compare their speeds.",
     "Ở lần 3, xe 2 nặng gần gấp đôi xe 1. So sánh tốc độ hai xe.",
     "Cart 2 is about half as fast: 0.296 vs 0.571 m/s (xe 2 chậm khoảng một nửa)."
    ]
   ],
   "lenh": [
    [
     "Check the signs in your table.",
     "Kiểm tra dấu trong bảng của em."
    ]
   ],
   "tu": [
    [
     "negative",
     "/ˈneɡətɪv/",
     "âm"
    ],
    [
     "same magnitude",
     "/seɪm ˈmæɡnɪtjuːd/",
     "cùng độ lớn"
    ]
   ],
   "meo": "Số liệu Bảng 30.2 lấy từ PowerPoint của thầy, đã tính lại: p₁′ = 0,1235; 0,1207; 0,1200; p₂′ = −0,1221; −0,1250; −0,1213; p′ = 0,0014; −0,0043; −0,0013 kg·m/s. PowerPoint ghi p′ lần 1 = 0,002 (từ số đã làm tròn 0,124 − 0,122), lần 2 = 0,004 và lần 3 = 0,001 (thiếu dấu trừ). Ở đây giữ 3 chữ số thập phân từ giá trị chưa làm tròn."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "So sánh, đánh giá sai số và cách khắc phục",
    "en": "Compare, judge the errors and improve"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Động lượng trước và sau va chạm trong hai thí nghiệm **gần bằng nhau**. Nếu bỏ qua sai số của phép đo thì động lượng của hệ hai xe trước và sau va chạm **bằng nhau** → định luật được kiểm chứng.",
       "en": "In both experiments, the momentum before and after is **almost equal**. If we ignore measurement errors, the momentum of the two carts before and after is **the same** → the law is confirmed."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nguyên nhân sai số",
        "en": "Cause of error"
       },
       {
        "vi": "Cách khắc phục",
        "en": "How to reduce it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ma sát, lực cản không khí; băng chưa nằm ngang",
         "en": "Friction, air resistance; the track is not level"
        },
        {
         "vi": "Bật bơm đủ mạnh, chỉnh vít cân bằng, lau sạch băng",
         "en": "Use enough air, adjust the levelling screws, clean the track"
        }
       ],
       [
        {
         "vi": "Cổng quang đặt xa chỗ va chạm, xe kịp chậm lại",
         "en": "Gates far from the collision point, so the carts slow down"
        },
        {
         "vi": "Đặt cổng gần chỗ va chạm (nhưng không chắn khi đang va chạm)",
         "en": "Put the gates close to the collision point (but not blocking during the collision)"
        }
       ],
       [
        {
         "vi": "Lỗi cổng quang: tấm chắn đi lệch, che tia hai lần, quên RESET",
         "en": "Light gate faults: the flag is crooked, blocks twice, no RESET"
        },
        {
         "vi": "Gắn chắc tấm chắn, kiểm tra chế độ đo, RESET mỗi lần",
         "en": "Fix the flags firmly, check the mode, RESET every time"
        }
       ],
       [
        {
         "vi": "Đo khối lượng, độ dài tấm chắn chưa chính xác",
         "en": "Inaccurate mass or flag length"
        },
        {
         "vi": "Cân lại cả chốt, gia trọng; đo lặp lại nhiều lần",
         "en": "Weigh pins and masses too; repeat the measurements"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Our results are close, but not exactly equal. Why?",
     "Kết quả gần bằng nhau nhưng không bằng hẳn. Vì sao?"
    ],
    [
     "Friction and light gate faults cause errors. We can reduce them.",
     "Ma sát và lỗi cổng quang gây sai số. Ta có thể giảm chúng."
    ]
   ],
   "hoiGV": [
    [
     "In Table 30.1, trial 3 has the biggest error. Suggest a reason.",
     "Ở Bảng 30.1, lần 3 có sai lệch lớn nhất. Hãy đề xuất nguyên nhân.",
     "The carts are slow after the collision (0.18 m/s), so friction matters more and the time is longer (xe chậm, ma sát ảnh hưởng nhiều hơn)."
    ],
    [
     "If p′ is much bigger than p, what may be wrong?",
     "Nếu p′ lớn hơn p nhiều thì có thể sai ở đâu?",
     "Wrong mass, the track slopes down, or a wrong time reading (sai khối lượng, băng dốc xuống, đọc sai thời gian)."
    ]
   ],
   "lenh": [
    [
     "Write two causes of error and two improvements in your report.",
     "Ghi hai nguyên nhân sai số và hai cách khắc phục vào báo cáo."
    ]
   ],
   "tu": [
    [
     "cause",
     "/kɔːz/",
     "nguyên nhân"
    ],
    [
     "reduce",
     "/rɪˈdjuːs/",
     "giảm"
    ],
    [
     "level",
     "/ˈlevl/",
     "nằm ngang, cân bằng"
    ]
   ],
   "meo": "Kết luận lấy đúng câu trả lời trong PowerPoint của thầy (“Động lượng trước và sau va chạm trong hai thí nghiệm gần bằng nhau. Nếu bỏ qua sai số của phép đo thì động lượng của 2 xe trước va chạm và sau va chạm bằng nhau.”). Bảng nguyên nhân – cách khắc phục là phần thêm theo năng lực số 5.1.NC1a (sai số do ma sát máng trượt, lỗi cổng quang) của Phụ lục I."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Hệ thống đo tự động và quy trình phát triển AI",
    "en": "Automatic measurement and the AI development process"
   },
   "khoi": [
    {
     "hinh": "vl10-bai30/quy-trinh-du-lieu.svg",
     "w": 800,
     "h": 330,
     "alt": "Sơ đồ: cổng quang (đầu vào, thời gian t) → thuật toán v = d/t, p = mv → đầu ra p, p′ → đánh giá sai số; tương ứng quy trình AI: thu thập dữ liệu → xử lí → đánh giá",
     "chu": {
      "vi": "Từ tín hiệu ngắt cổng quang đến kết quả động lượng. **[NLd]**",
      "en": "From the light gate signal to the momentum result. **[NLd]**"
     }
    },
    {
     "ds": [
      {
       "vi": "**Đầu vào**: tia sáng bị tấm chắn ngắt → đồng hồ đo thời gian t. Dữ liệu tốt (đủ lần đo, đúng chế độ) thì kết quả mới tốt – giống dữ liệu huấn luyện AI. **[NLc]**",
       "en": "**Input**: the flag blocks the beam → the timer gives t. Good data (enough trials, correct mode) gives good results – like training data for AI. **[NLc]**"
      },
      {
       "vi": "**Thuật toán**: v = d/t, p = m·v, p′ = … (công thức trong bảng tính).",
       "en": "**Algorithm**: v = d/t, p = m·v, p′ = … (the spreadsheet formulas)."
      },
      {
       "vi": "**Đánh giá**: so sánh p′ với p (lí thuyết bảo toàn), tính sai lệch, tìm nguyên nhân và cải tiến.",
       "en": "**Evaluate**: compare p′ with p (the conservation law), find the difference, find causes and improve."
      }
     ]
    }
   ],
   "giang": [
    [
     "A light gate is a sensor. It gives the input data.",
     "Cổng quang là một cảm biến. Nó cho dữ liệu đầu vào."
    ],
    [
     "The formulas are the algorithm. The table and chart are the output.",
     "Các công thức là thuật toán. Bảng và biểu đồ là đầu ra."
    ],
    [
     "AI systems also collect data, process it and check the errors.",
     "Hệ thống AI cũng thu thập dữ liệu, xử lí và kiểm tra sai số."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the result if the input data is wrong?",
     "Nếu dữ liệu đầu vào sai thì kết quả thế nào?",
     "The output is wrong too – “garbage in, garbage out” (đầu vào sai thì đầu ra sai)."
    ],
    [
     "Which part of our system is like the “training data” of an AI?",
     "Phần nào trong hệ thống giống “dữ liệu huấn luyện” của AI?",
     "The measured times and masses from many trials (các số đo thời gian, khối lượng của nhiều lần đo)."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "training data",
     "/ˈtreɪnɪŋ ˈdeɪtə/",
     "dữ liệu huấn luyện"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (quy trình thu thập và xử lí dữ liệu tự động của cổng quang, cảm biến tương đương khâu huấn luyện dữ liệu trong AI) và khung 3439 NLc (thu thập dữ liệu cảm biến – thuật toán – đánh giá sai số), NLd (tín hiệu ngắt cổng quang – kết quả hiển thị) trong Phụ lục I/III. Không cần mạng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
   },
   "tieu": {
    "vi": "Mẫu báo cáo thực hành",
    "en": "Practical report template"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mục",
        "en": "Section"
       },
       {
        "vi": "Nội dung cần viết",
        "en": "What to write"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Thông tin",
         "en": "1. Information"
        },
        {
         "vi": "Họ tên, lớp, nhóm, ngày làm thí nghiệm",
         "en": "Names, class, group, date"
        }
       ],
       [
        {
         "vi": "2. Mục đích",
         "en": "2. Aim"
        },
        {
         "vi": "Xác định động lượng trước và sau va chạm, kiểm chứng định luật",
         "en": "Find the momentum before and after; test the law"
        }
       ],
       [
        {
         "vi": "3. Dụng cụ, phương án",
         "en": "3. Equipment, plan"
        },
        {
         "vi": "Liệt kê dụng cụ; sơ đồ bố trí; các bước",
         "en": "List the equipment; draw the setup; write the steps"
        }
       ],
       [
        {
         "vi": "4. Số liệu",
         "en": "4. Data"
        },
        {
         "vi": "Bảng 30.1 và 30.2 của nhóm (d, m, t, v, p, p′)",
         "en": "Your Tables 30.1 and 30.2 (d, m, t, v, p, p′)"
        }
       ],
       [
        {
         "vi": "5. Xử lí",
         "en": "5. Processing"
        },
        {
         "vi": "Biểu đồ cột p, p′; tính δp",
         "en": "Column chart of p and p′; find δp"
        }
       ],
       [
        {
         "vi": "6. Kết luận",
         "en": "6. Conclusion"
        },
        {
         "vi": "Động lượng có bảo toàn không? Nguyên nhân sai số, cách khắc phục",
         "en": "Is momentum conserved? Causes of error and improvements"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Your report has six parts. Use your real data.",
     "Báo cáo gồm sáu phần. Dùng số liệu thật của nhóm."
    ],
    [
     "You can write it on paper or as a digital report with a chart.",
     "Em có thể viết trên giấy hoặc làm báo cáo số có biểu đồ."
    ]
   ],
   "hoiGV": [
    [
     "What is the most important part of the conclusion?",
     "Phần quan trọng nhất của kết luận là gì?",
     "Whether p ≈ p′ and why there is a small difference (p có xấp xỉ p′ không và vì sao có chênh lệch)."
    ]
   ],
   "lenh": [
    [
     "Hand in your report next lesson.",
     "Nộp báo cáo vào buổi học sau."
    ]
   ],
   "tu": [
    [
     "report",
     "/rɪˈpɔːt/",
     "báo cáo"
    ],
    [
     "conclusion",
     "/kənˈkluːʒn/",
     "kết luận"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Mẫu báo cáo theo khung bài thực hành của hướng dẫn soạn; thầy/cô có thể thay bằng mẫu báo cáo in trong SGK. Báo cáo số (bảng tính + biểu đồ) thực hiện năng lực số 3.2.NC1a."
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
        "air track",
        "băng đệm khí"
       ],
       [
        "light gate",
        "cổng quang điện"
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số"
       ],
       [
        "electronic balance",
        "cân điện tử"
       ],
       [
        "flag",
        "tấm chắn sáng"
       ],
       [
        "glider",
        "xe trượt (trên đệm khí)"
       ],
       [
        "extra mass",
        "gia trọng"
       ],
       [
        "measurement error",
        "sai số của phép đo"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the names of the equipment in English.",
     "Cùng ôn tên dụng cụ bằng tiếng Anh."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "Which item makes the air cushion?",
     "Dụng cụ nào tạo đệm khí?",
     "The air pump (bơm nén khí)."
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
     "glider",
     "/ˈɡlaɪdə(r)/",
     "xe trượt (trên đệm khí)"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Đây cũng là bước kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 7 cặp là từ khoá của bảng từ vựng (slide 4)."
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
        "vi": "Hai xe trên băng đệm khí nằm ngang được coi gần đúng là hệ kín.",
        "en": "Two carts on a horizontal air track can be treated as a closed system.",
        "dung": true,
        "giai": {
         "vi": "Đúng: ngoại lực cân bằng, ma sát rất nhỏ.",
         "en": "True: the external forces balance and friction is very small."
        }
       },
       {
        "vi": "Vận tốc của xe được tính bằng v = t / d.",
        "en": "The cart's velocity is v = t / d.",
        "dung": false,
        "giai": {
         "vi": "Sai. v = d / t.",
         "en": "False. v = d / t."
        }
       },
       {
        "vi": "Có thể bật bơm khí sau khi đã đẩy xe.",
        "en": "You can switch on the air pump after you push the cart.",
        "dung": false,
        "giai": {
         "vi": "Sai. Phải bật bơm trước, nếu không ma sát lớn và xước băng.",
         "en": "False. Switch it on first, or there is a lot of friction and the track gets scratched."
        }
       },
       {
        "vi": "Ở thí nghiệm lò xo đẩy hai xe, tổng động lượng sau gần bằng 0.",
        "en": "In the spring experiment, the total momentum after is almost zero.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì trước đó hai xe đứng yên.",
         "en": "True, because both carts were at rest before."
        }
       },
       {
        "vi": "Nếu p′ khác p một chút thì phải sửa số liệu cho bằng nhau.",
        "en": "If p′ is a little different from p, we should change the data to make them equal.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ghi trung thực, giải thích nguyên nhân sai số.",
         "en": "False. Record honestly and explain the errors."
        }
       },
       {
        "vi": "Bấm RESET trước mỗi lần đo.",
        "en": "Press RESET before each trial.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Đo vận tốc bằng cổng quang và đồng hồ hiện số: **v = d / t**; động lượng **p = m·v**.",
       "en": "Measure velocity with light gates and a digital timer: **v = d / t**; momentum **p = m·v**."
      },
      {
       "vi": "Va chạm mềm: p = m₁v₁ (xe 2 đứng yên), p′ = (m₁ + m₂)·v′.",
       "en": "Inelastic: p = m₁v₁ (cart 2 at rest), p′ = (m₁ + m₂)·v′."
      },
      {
       "vi": "Lò xo đẩy hai xe: p = 0, p′ = m₁v₁′ + m₂v₂′ ≈ 0.",
       "en": "Spring pushes the carts apart: p = 0, p′ = m₁v₁′ + m₂v₂′ ≈ 0."
      },
      {
       "vi": "Trong phạm vi sai số, **p ≈ p′**: động lượng của hệ kín được bảo toàn.",
       "en": "Within the errors, **p ≈ p′**: the momentum of a closed system is conserved."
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
       "vi": "Hoàn thành báo cáo thực hành (giấy hoặc báo cáo số có biểu đồ), nộp buổi sau.",
       "en": "Finish your practical report (on paper or digital with a chart) for next lesson."
      },
      {
       "vi": "Tính lại p, p′ từ số liệu của nhóm; so sánh với số liệu mẫu.",
       "en": "Recalculate p and p′ from your group's data and compare with the sample data."
      },
      {
       "vi": "Đọc trước Bài 31. Động học của chuyển động tròn đều.",
       "en": "Read Lesson 31. Kinematics of uniform circular motion."
      }
     ]
    }
   ],
   "giang": [
    [
     "Today we tested the law of conservation of momentum ourselves.",
     "Hôm nay chúng ta đã tự kiểm chứng định luật bảo toàn động lượng."
    ],
    [
     "Please tidy the equipment and switch off the pump. Thank you, class!",
     "Các em thu dọn dụng cụ và tắt bơm. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What did you find? Is momentum conserved?",
     "Em rút ra điều gì? Động lượng có được bảo toàn không?",
     "Yes, p ≈ p′ within a few per cent (có, p xấp xỉ p′, lệch vài phần trăm)."
    ]
   ],
   "lenh": [
    [
     "Switch off the pump and the timer.",
     "Tắt bơm và đồng hồ."
    ],
    [
     "Put the equipment back in the box.",
     "Cất dụng cụ vào hộp."
    ]
   ],
   "tu": [
    [
     "tidy up",
     "/ˈtaɪdi ʌp/",
     "thu dọn"
    ],
    [
     "switch off",
     "/swɪtʃ ɒf/",
     "tắt"
    ]
   ],
   "meo": "Nhắc học sinh thu dọn: tắt bơm và đồng hồ, tháo dây, cất xe, gia trọng. Trang bai/vl10-b30-thuc-hanh-dong-luong có thêm câu tự kiểm tra."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 31. Động học của chuyển động tròn đều.",
      "en": "See you in Lesson 31. Kinematics of uniform circular motion."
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
