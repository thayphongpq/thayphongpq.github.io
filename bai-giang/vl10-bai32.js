/* Bài giảng song ngữ – Vật lí 10 – Bài 32. Lực hướng tâm và gia tốc hướng tâm
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 32. lực hướng tâm và gia tốc hướng tâm.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy đúng chữ trong PowerPoint (phiếu học tập 1–4, ví dụ vệ tinh, Mặt Trăng, kim phút), mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 32;
     năng lực số 5.2.NC1b, 2.2.NC1a, 1.3.NC1b; mục tiêu tích hợp AI (AI phân tích rủi ro, điều khiển xe thông minh ở khúc cua);
     khung 3439 NLd, NLb.
   - Trang bài học bai/vl10-b32-luc-huong-tam.json (tên tiếng Anh của bài, thuật ngữ, ví dụ ô tô vào cua và xe qua cầu).
   Hình: dùng lại ../bai/hinh/vl10-b32-gia-toc-huong-tam.svg, ../bai/hinh/vl10-b32-xe-qua-cau.svg;
   hình mới tự vẽ trong thư mục vl10-bai32/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: a_ht (gia tốc hướng tâm), F_ht (lực hướng tâm), F_msn (lực ma sát nghỉ), ω (tốc độ góc), T (chu kì; trong hình là lực căng).
   Thầy/cô nên kiểm tra lại:
   - Tên chương: ghi "Chương VI. Chuyển động tròn" theo SGK (trang web đang ghi "Chuyển động tròn đều").
   - Hình 32.4 của SGK (PHT 3, câu 2) được hiểu là con lắc nón (vật treo bằng dây quay tròn trong mặt phẳng ngang) – vẽ lại.
   - Ví dụ máy giặt (1 200 vòng/phút, lồng bán kính 0,25 m), số liệu ở hoạt động bảng tính và ở hoạt động AI là số liệu minh hoạ.
   - PowerPoint có ảnh "tai nạn khi xe đi tốc độ cao ở đoạn đường vòng" – không đưa ảnh vào trang, thay bằng thảo luận an toàn.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (vệ tinh, Mặt Trăng, kim phút, con lắc nón, xe vào cua, đường nghiêng, cầu vồng,
   bảng tính, AI, hộp quà, máy giặt, bài về nhà) – không có sai số học. “size/Size” → “magnitude” (gia tốc, tiêu đề III); câu giải
   “slowly falls” → vật rơi xuống do trọng lực; giải thích tay đua nghiêng xe: lực ma sát nghỉ là lực hướng tâm, nghiêng xe để giữ
   thăng bằng (bản cũ nói “hợp lực của N, ma sát, trọng lực”). Hình: thay ../bai/hinh/vl10-b32-gia-toc-huong-tam.svg bằng bản sao
   song ngữ vl10-bai32/gia-toc-huong-tam.svg (nhãn a_ht chạm mũi tên, dòng chú thích căn giữa có chỉ số dưới dễ bị chồng chữ);
   con-lac-non.svg, xe-vao-cua.svg: bỏ căn giữa ở dòng có chỉ số dưới (chồng chữ), dời nhãn F_ht khỏi nét đứt.
   Thêm slide 13 (thí nghiệm, them: true): mô phỏng “Model of a Carousel (Centripetal Force)” (walter-fendt.de) và video
   YouTube “Demonstration of Centripetal Force - Stopper on a String” (thomaspalmerphysics, ID amVeCB7sJQI); đánh số lại
   các tham chiếu slide phía sau (nay đã tính cả slide Từ vựng). Thêm khbd (9 hoạt động). Thầy xem lại: nội dung video chưa xem được (chỉ kiểm
   tra tiêu đề); ô nhập của mô phỏng đu quay (chu kì…) chưa xác nhận từng ô.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (25'), HĐ2.3. (17'), HĐ3. (16'), HĐ4. (12'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai32",
 "tomTat": "../#/bai/bai-32-luc-huong-tam-va-gia-toc-huong-tam",
 "tieuDe": {
  "vi": "Bài 32. Lực hướng tâm và gia tốc hướng tâm",
  "en": "Lesson 32. Centripetal force and centripetal acceleration"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 32 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bảng phấn; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng và video.",
     "en": "Computer, TV (or projector), speakers; board and chalk; this bilingual slideshow; Internet for the simulation and the video."
    },
    {
     "vi": "Bộ quay cục tẩy cho mỗi nhóm: cục tẩy (hoặc nút cao su) buộc vào sợi dây nhẹ, không dãn dài khoảng 40–50 cm; một con lắc đơn để minh hoạ con lắc nón.",
     "en": "For each group: an eraser (or a rubber stopper) tied to a light, inextensible string about 40–50 cm long; a simple pendulum to show a conical pendulum."
    },
    {
     "vi": "Phiếu học tập 1–4; bảng phụ vẽ sơ đồ lực xe vào cua (đường ngang, đường nghiêng) và xe qua cầu vồng.",
     "en": "Worksheets 1–4; a board with force diagrams of a car on a flat bend, a banked bend and a humpback bridge."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay, thước kẻ.",
     "en": "Physics 10 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn Bài 31 (tốc độ góc, chu kì, v = ωr) và định luật II Newton; mỗi nhóm một điện thoại hoặc máy tính có bảng tính.",
     "en": "Review Lesson 31 (angular speed, period, v = ωr) and Newton's second law; one phone or computer with a spreadsheet per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm phần trình bày infographic “Qua cua an toàn” bằng tiếng Anh (tài liệu không có dự án cuối chương cho chương Chuyển động tròn). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add an English presentation of the “Safe on bends” infographic (the guide has no end-of-chapter project for Circular motion). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 24, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "centripetal acceleration",
     "am": "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/",
     "nghia": "gia tốc hướng tâm",
     "cau": "In uniform circular motion, the centripetal acceleration always points towards the centre of the circular path."
    },
    {
     "tu": "centripetal force",
     "am": "/ˌsentrɪˈpiːtl fɔːs/",
     "nghia": "lực hướng tâm",
     "cau": "The net force that produces the centripetal acceleration of an object in circular motion is called the centripetal force."
    },
    {
     "tu": "change direction (of velocity)",
     "am": "/tʃeɪndʒ dəˈrekʃn/",
     "nghia": "thay đổi hướng (của vận tốc)",
     "cau": "Even though the speed is constant, the centripetal acceleration is needed to continuously change the direction of the velocity."
    },
    {
     "tu": "banked curve / banked road",
     "am": "/bæŋkt kɜːv/ · /bæŋkt rəʊd/",
     "nghia": "khúc cua nghiêng (mặt đường được làm nghiêng)",
     "cau": "On a banked curve, the road surface is tilted towards the centre of the curve to help provide the centripetal force."
    },
    {
     "tu": "normal (reaction) force",
     "am": "/ˈnɔːml riˈækʃn fɔːs/",
     "nghia": "phản lực (pháp tuyến)",
     "cau": "On a flat road, the normal force from the road balances the weight of the vehicle."
    },
    {
     "tu": "tension (in a string)",
     "am": "/ˈtenʃn/",
     "nghia": "lực căng (của dây)",
     "cau": "When an object is whirled on a string, the tension in the string can provide the centripetal force."
    },
    {
     "tu": "loop-the-loop (vertical circular track)",
     "am": "/ˈluːp ðə luːp/",
     "nghia": "vòng xiếc (đường tròn thẳng đứng)",
     "cau": "On a vertical loop-the-loop track, the components of gravity and the normal force along the radius combine to provide the centripetal force at every point."
    },
    {
     "tu": "friction (providing centripetal force)",
     "am": "/ˈfrɪkʃn/",
     "nghia": "lực ma sát (đóng vai trò lực hướng tâm)",
     "cau": "On a flat, unbanked curve, friction between the tyres and the road provides the centripetal force needed for the car to turn."
    },
    {
     "tu": "minimum speed",
     "am": "/ˈmɪnɪməm spiːd/",
     "nghia": "tốc độ tối thiểu",
     "cau": "There is a minimum speed at the top of a vertical loop below which the object cannot stay in contact with the track."
    },
    {
     "tu": "resultant force (net force)",
     "am": "/rɪˈzʌltənt fɔːs/ · /net fɔːs/",
     "nghia": "hợp lực",
     "cau": "The resultant force (net force) acting on an object in uniform circular motion is equal to the centripetal force."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, mô tả hướng của đại lượng",
       "en": "Defining a quantity and describing its direction"
      },
      "mau": [
       "The centripetal force is the resultant force that keeps an object moving in a circle.",
       "The centripetal acceleration points towards the centre and is at right angles to the velocity."
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận diện lực đóng vai trò lực hướng tâm",
       "en": "Identifying the force that provides the centripetal force"
      },
      "mau": [
       "On a flat bend, static friction provides the centripetal force.",
       "For a satellite, the Earth's gravitational force provides the centripetal force."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The centripetal acceleration is … metres per second squared.",
       "The tension in the string is … newtons."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích, đưa lời khuyên an toàn",
       "en": "Explaining and giving safety advice"
      },
      "mau": [
       "The normal force is smaller than the weight because the resultant force must point towards the centre.",
       "You should slow down before a bend because the maximum safe speed is √(μgr)."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu giải thích bằng tiếng Anh khi báo cáo Phiếu học tập 1 và 4, đọc công thức a_ht, F_ht, chữa câu Đúng hay sai, nêu lời khuyên an toàn ở khúc cua và trả lời phiếu ra lớp.",
     "en": "Ss produce English explanations when they present Worksheets 1 and 4, read the formulas for a_ht and F_ht aloud, correct the true-or-false statements, give safety tips for bends and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Lực hướng tâm (lực hoặc hợp lực hướng vào tâm, không phải loại lực mới); gia tốc hướng tâm a_ht = v²/r = ω²r; F_ht = m·v²/r = m·ω²·r; lực hướng tâm trong thực tế (vệ tinh, xe vào cua, đường nghiêng, cầu vồng).",
     "en": "Centripetal force (a force or resultant force towards the centre, not a new kind of force); centripetal acceleration a_ht = v²/r = ω²r; F_ht = m·v²/r = m·ω²·r; centripetal force in real life (satellites, bends, banked roads, humpback bridges)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nhận diện lực hướng tâm, nêu kết quả có đơn vị và đưa lời khuyên an toàn.",
     "en": "Use the key words and the sentence frames in b) to define, identify the centripetal force, give results with units and give safety advice."
    },
    "cognition": {
     "vi": "Phân tích lực, vẽ hợp lực; đổi đơn vị và tính a_ht, F_ht; suy luận F_ht ∝ v², ∝ 1/r từ bảng tính; kiểm tra câu trả lời của AI.",
     "en": "Analyse forces and draw the resultant; convert units and calculate a_ht and F_ht; deduce F_ht ∝ v² and ∝ 1/r from a spreadsheet; check an AI answer."
    },
    "culture": {
     "vi": "An toàn giao thông ở khúc cua (giảm tốc trước khi vào cua, đường ướt); thiết kế cầu, đường; vệ tinh nhân tạo; trách nhiệm của con người khi dùng AI trên xe tự hành.",
     "en": "Road safety on bends (slow down before the bend, wet roads); bridge and road design; artificial satellites; human responsibility when AI drives a car."
    }
   },
   "phieu": {
    "tomTat": [
     "In uniform circular motion, the acceleration always points towards the centre of the circular path. Its magnitude is a_ht = v²/r = ω²r (unit: m/s²).",
     "The force (or the resultant of the forces) acting on an object in uniform circular motion that produces the centripetal acceleration is called the centripetal force: F_ht = m·a_ht = m·v²/r = m·ω²·r.",
     "The centripetal force is not a new kind of force: gravity, tension, friction, the normal force or their resultant can provide it."
    ],
    "viDu": {
     "de": "A stone of mass 0.5 kg is tied to a string and whirled in a horizontal circle of radius 1.2 m on a smooth horizontal table at a constant speed of 3 m/s. Calculate (a) the centripetal acceleration of the stone, (b) the tension in the string.",
     "buoc": [
      "Step 1 – Identify the known values: m = 0.5 kg, r = 1.2 m, v = 3 m/s.",
      "Step 2 – Write the formulas: a_ht = v²/r; the tension is the only horizontal force, so T = F_ht = m·a_ht.",
      "Step 3 – Substitute and conclude: (a) a_ht = 3²/1.2 = 9/1.2 = 7.5 m/s². (b) T = 0.5 × 7.5 = 3.75 N."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In uniform circular motion:",
      "chon": [
       "the velocity vector never changes.",
       "the centripetal acceleration always points towards the centre and has a constant magnitude.",
       "the angular velocity changes continuously with time.",
       "no force is needed to keep the object moving in a circle."
      ],
      "dung": 1,
      "dap": "B. The direction of the velocity changes all the time, so there is an acceleration towards the centre; its magnitude v²/r is constant because v and r are constant."
     },
     {
      "loai": "chon",
      "de": "The centripetal force acting on an object in circular motion is:",
      "chon": [
       "an entirely new type of force, unrelated to gravity, tension, friction or the normal force.",
       "the resultant of the real forces (such as gravity, tension, friction or the normal force) acting on the object, directed towards the centre.",
       "always equal to the object's weight.",
       "zero whenever the object's speed is constant."
      ],
      "dung": 1,
      "dap": "B. The centripetal force is the job of a real force or of the resultant of the real forces, and it points towards the centre."
     },
     {
      "loai": "ghep",
      "de": "Match each situation with the force that provides the centripetal force.",
      "cap": [
       [
        "a satellite orbiting the Earth",
        "the Earth's gravitational force"
       ],
       [
        "a stone whirled on a string on a smooth table",
        "the tension in the string"
       ],
       [
        "a car on a flat, unbanked bend",
        "static friction between the tyres and the road"
       ],
       [
        "a car at the top of a humpback bridge",
        "the resultant of the weight and the normal force"
       ]
      ],
      "dap": "1 – gravitational force; 2 – tension; 3 – static friction; 4 – resultant of the weight and the normal force (P − N)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The centripetal acceleration is always at right ______ to the velocity. It does not change the speed; it only changes the ______ of the velocity. Its SI unit is metres per second ______.",
      "dap": "angles; direction; squared."
     },
     {
      "loai": "dungSai",
      "de": "A 0.2 kg ball tied to a string moves in a horizontal circle of radius 0.5 m on a smooth table at a constant speed of 2 m/s.",
      "y": [
       {
        "en": "The centripetal acceleration of the ball is 8 m/s².",
        "dung": true
       },
       {
        "en": "The tension in the string is 1.6 N.",
        "dung": true
       },
       {
        "en": "If the speed is doubled, the tension in the string is doubled.",
        "dung": false
       },
       {
        "en": "If the string breaks, the ball moves off along the tangent to the circle.",
        "dung": true
       }
      ],
      "dap": "a True: a_ht = v²/r = 4/0.5 = 8 m/s². b True: T = m·a_ht = 0.2 × 8 = 1.6 N. c False: T = mv²/r is proportional to v², so it becomes 4 times larger (6.4 N). d True: with no centripetal force, the ball keeps moving in the direction of its velocity, along the tangent."
     },
     {
      "loai": "chon",
      "de": "Sputnik 1, the first artificial satellite of the Earth, was launched on 4 October 1957. It travelled at about 8 km/s and took 96.20 minutes to complete one orbit. Assuming the orbit is uniformly circular, the centripetal acceleration of the satellite is:",
      "chon": [
       "8.7 m/s²",
       "8.7 km/s²",
       "8.7 m/h²",
       "8.7 km/h²"
      ],
      "dung": 0,
      "dap": "A. T = 96.20 × 60 = 5772 s; ω = 2π/T ≈ 1.09 × 10⁻³ rad/s; a_ht = ω·v = 2πv/T = 2π × 8000/5772 ≈ 8.7 m/s² (the radius is r = vT/2π ≈ 7.35 × 10⁶ m)."
     },
     {
      "loai": "tinh",
      "de": "A car of mass 1500 kg crosses a bridge that curves like an arc of radius 50 m at a constant speed of 36 km/h (10 m/s). Take g = 10 m/s². Calculate the normal force exerted by the bridge on the car (a) at the highest point of a convex bridge (arching upward), (b) at the lowest point of a concave bridge (dipping downward). Explain why bridge engineers prefer convex or straight bridges to concave ones.",
      "dap": "a_ht = v²/r = 100/50 = 2 m/s². (a) The centre is below the car: mg − N = m·a_ht, so N = m(g − v²/r) = 1500 × (10 − 2) = 12 000 N. (b) The centre is above the car: N − mg = m·a_ht, so N = m(g + v²/r) = 1500 × (10 + 2) = 18 000 N. On a concave bridge the car presses harder than its weight (18 000 N > 15 000 N), so the bridge is under more stress; a convex bridge carries less load."
     },
     {
      "loai": "giaiThich",
      "de": "A car passes (a) over a convex (hump) bridge and (b) through a concave dip at the same speed. N is the normal force from the road on the car and mg is the car's weight. Using the fact that the resultant of N and mg provides the centripetal force, explain why N is smaller than mg in case (a) but greater than mg in case (b).",
      "dap": "The resultant force must point towards the centre of the circle. (a) The centre is below the car, so the resultant points down: mg > N, and mg − N = mv²/r. (b) The centre is above the car, so the resultant points up: N > mg, and N − mg = mv²/r."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 24, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); số liệu của tài liệu đã kiểm tra lại, đúng (ví dụ mẫu 7,5 m/s² và 3,75 N; Sputnik ≈ 8,7 m/s²); thêm câu nối cột, điền khuyết, đúng/sai và đáp án tính số cho câu cầu cong."
   },
   "docCongThuc": [
    [
     "a_ht = v²/r",
     "a h t equals v squared over r",
     "The centripetal acceleration equals the speed squared divided by the radius."
    ],
    [
     "a_ht = ω²r",
     "a h t equals omega squared r",
     "The centripetal acceleration equals the angular speed squared times the radius."
    ],
    [
     "F_ht = m·v²/r = m·ω²·r",
     "F h t equals m v squared over r, equals m omega squared r",
     "The centripetal force equals the mass times the centripetal acceleration."
    ],
    [
     "v_max = √(μgr)",
     "v max equals the square root of mu g r",
     "The highest speed at which a car can go round a flat bend without skidding."
    ],
    [
     "N = m(g − v²/r)",
     "N equals m times g minus v squared over r",
     "The normal force on a car at the top of a convex bridge; it is smaller than the weight."
    ],
    [
     "m/s² · rad/s",
     "metres per second squared · radians per second",
     "The units of centripetal acceleration and angular speed."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng phương, chiều của gia tốc hướng tâm, lực hướng tâm; không coi lực hướng tâm là loại lực mới.",
      "en": "States the direction of the centripetal acceleration and force correctly and does not treat the centripetal force as a new kind of force."
     },
     {
      "vi": "Tính đúng a_ht, F_ht, có đổi đơn vị (km/h, ngày, phút) và ghi đơn vị m/s², N.",
      "en": "Calculates a_ht and F_ht correctly, converting units (km/h, days, minutes) and giving the units m/s² and N."
     },
     {
      "vi": "Nhận diện được lực đóng vai trò lực hướng tâm trong ví dụ thực tế (xe vào cua, cầu vồng, con lắc nón).",
      "en": "Identifies the force that provides the centripetal force in real examples (bends, humpback bridges, the conical pendulum)."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: centripetal force, centripetal acceleration, tension, resultant force, banked curve.",
      "en": "Uses the key words correctly: centripetal force, centripetal acceleration, tension, resultant force, banked curve."
     },
     {
      "vi": "Đọc đúng công thức “F h t equals m v squared over r” và đơn vị “metres per second squared”.",
      "en": "Reads “F h t equals m v squared over r” and the unit “metres per second squared” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức gia tốc hướng tâm và lực hướng tâm, đọc bằng tiếng Anh.",
      "en": "Write the formulas for centripetal acceleration and centripetal force, and read them aloud in English."
     },
     {
      "vi": "Ô tô vào cua trên đường nằm ngang: lực nào đóng vai trò lực hướng tâm? Vì sao phải giảm tốc khi đường ướt?",
      "en": "A car goes round a flat bend: which force provides the centripetal force? Why must it slow down on a wet road?"
     },
     {
      "vi": "Ghép 3 từ khoá với nghĩa: centripetal force, tension, banked curve; viết một câu tiếng Anh với “centripetal force”.",
      "en": "Match 3 key words with their meanings: centripetal force, tension, banked curve; write one English sentence with “centripetal force”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vì sao phải giảm tốc độ khi vào cua? (6 phút)",
     "en": "Activity 1. Warm-up: why must we slow down on a bend? (6 min)"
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
     "vi": "Tạo hứng thú; nhận ra các vật chuyển động tròn đều chịu một lực hướng vào tâm; làm quen từ centripetal. Phát biểu được định nghĩa và nêu được phương, chiều của lực hướng tâm; hiểu lực hướng tâm không phải loại lực mới.",
     "en": "Get interested; notice that objects in circular motion feel a force towards the centre; meet the word centripetal. State the definition and direction of centripetal force; understand that it is not a new kind of force."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; 4 tình huống: Trái Đất – Mặt Trời, vệ tinh, ném tạ xích, đu quay dây văng. Quay cục tẩy bằng dây: lực căng hướng vào tâm; buông tay → cục tẩy bay theo tiếp tuyến; định nghĩa lực hướng tâm.",
     "en": "Objectives, digital skills and AI; 4 situations: the Earth and the Sun, a satellite, the hammer throw, a swing ride. Whirling an eraser on a string: the tension points to the centre; let go → it flies off along the tangent; definition of centripetal force."
    },
    "sanPham": {
     "vi": "Tên lực trong mỗi tình huống (lực hấp dẫn, lực căng, ma sát); tên chung “lực hướng tâm”. Đáp án Phiếu học tập 1 (câu 1: lực căng dây; câu 2: văng theo tiếp tuyến); định nghĩa trong vở.",
     "en": "The force in each situation (gravity, tension, friction); the common name “centripetal force”. Answers to Worksheet 1 (Q1: tension; Q2: along the tangent); the definition in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chiếu 4 hình (slide 5, 3 phút), hỏi “Lực nào giữ vật chuyển động tròn?”. GV phát Phiếu học tập 1, mời 2–3 học sinh quay cục tẩy ở cuối lớp (slide 6, 6 phút); nêu câu 2 “buông tay thì sao?” (slide 7, 4 phút).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T shows 4 pictures (slide 5, 3 minutes) and asks “Which force keeps each object moving in a circle?”. T gives out Worksheet 1 and invites 2–3 Ss to whirl an eraser at the back of the class (slide 6, 6 minutes); T asks question 2 “What happens if you let go?” (slide 7, 4 minutes).",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 32: centripetal force and centripetal acceleration.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 32: Lực hướng tâm và gia tốc hướng tâm."
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Look at the four pictures. Which force keeps each object moving in a circle?",
        "Nhìn bốn hình. Lực nào giữ mỗi vật chuyển động tròn?"
       ],
       [
        "Whirl the eraser slowly. What do you feel in your hand?",
        "Quay cục tẩy thật chậm. Tay em cảm thấy gì?"
       ],
       [
        "What do you think will happen if you let go of the string?",
        "Em nghĩ điều gì sẽ xảy ra nếu buông dây?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp 1 phút, trả lời từng tình huống bằng tiếng Anh ngắn (gravity, tension…). Học sinh quay chậm, cảm nhận dây kéo tay; dự đoán rồi buông dây; chọn đáp án trên slide.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss in pairs for 1 minute and answer each situation with short English words (gravity, tension…). Ss whirl the eraser slowly and feel the string pull their hand; they predict, then let go of the string; they choose the answer on the slide.",
      "noi": [
       [
        "Listen and repeat: centripetal, centripetal force, resultant force.",
        "Nghe và nhắc lại: centripetal, centripetal force, resultant force."
       ],
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn bên cạnh trong một phút."
       ],
       [
        "Be careful! Whirl it slowly and keep away from your friends.",
        "Cẩn thận! Quay chậm và tránh xa các bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số cặp trả lời; GV bấm hiện dần đáp án. Học sinh mô tả hướng bay của cục tẩy; lớp chọn đáp án câu 1, 2.",
      "en": "Some pairs answer; T reveals the answers one by one. Ss describe the direction in which the eraser flies off; the class chooses the answers to questions 1 and 2.",
      "noi": [
       [
        "Picture one: which force is it?",
        "Hình một: đó là lực nào?"
       ],
       [
        "Which force provides the centripetal force here?",
        "Ở đây lực nào đóng vai trò lực hướng tâm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: các lực khác nhau nhưng đều hướng vào tâm → gọi chung là lực hướng tâm; vào bài. GV chốt định nghĩa: lực (hợp lực) tác dụng lên vật chuyển động tròn đều, hướng vào tâm; không vẽ thêm “lực hướng tâm” cạnh các lực thật. Nhắc an toàn khi quay dây.",
      "en": "T concludes: the forces are different, but they all point towards the centre → we call them the centripetal force; T moves on to the lesson. T finalises the definition: the force (or resultant force) acting on an object in uniform circular motion, pointing towards the centre; Ss should not draw an extra “centripetal force” next to the real forces. T reminds Ss about safety when whirling the string.",
      "noi": [
       [
        "These forces all point towards the centre. We call them the centripetal force.",
        "Các lực này đều hướng vào tâm. Ta gọi chung là lực hướng tâm."
       ],
       [
        "The centripetal force is not a new kind of force. It is the job of a real force or of the resultant force.",
        "Lực hướng tâm không phải loại lực mới. Đó là vai trò của một lực thật hoặc của hợp lực."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Lực hướng tâm (14 phút)",
     "en": "Activity 2.1. Centripetal force (14 min)"
    },
    "slide": [
     7,
     7
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu được định nghĩa và nêu được phương, chiều của lực hướng tâm; hiểu lực hướng tâm không phải loại lực mới.",
     "en": "State the definition and direction of centripetal force; understand that it is not a new kind of force."
    },
    "noiDung": {
     "vi": "Quay cục tẩy bằng dây: lực căng hướng vào tâm; buông tay → cục tẩy bay theo tiếp tuyến; định nghĩa lực hướng tâm.",
     "en": "Whirling an eraser on a string: the tension points to the centre; let go → it flies off along the tangent; definition of centripetal force."
    },
    "sanPham": {
     "vi": "Đáp án Phiếu học tập 1 (câu 1: lực căng dây; câu 2: văng theo tiếp tuyến); định nghĩa trong vở.",
     "en": "Answers to Worksheet 1 (Q1: tension; Q2: along the tangent); the definition in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát Phiếu học tập 1, mời 2–3 học sinh quay cục tẩy ở cuối lớp (slide 6, 6 phút); nêu câu 2 “buông tay thì sao?” (slide 7, 4 phút).",
      "en": "T gives out Worksheet 1 and invites 2–3 Ss to whirl an eraser at the back of the class (slide 6, 6 minutes); T asks question 2 “What happens if you let go?” (slide 7, 4 minutes).",
      "noi": [
       [
        "Whirl the eraser slowly. What do you feel in your hand?",
        "Quay cục tẩy thật chậm. Tay em cảm thấy gì?"
       ],
       [
        "What do you think will happen if you let go of the string?",
        "Em nghĩ điều gì sẽ xảy ra nếu buông dây?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quay chậm, cảm nhận dây kéo tay; dự đoán rồi buông dây; chọn đáp án trên slide.",
      "en": "Ss whirl the eraser slowly and feel the string pull their hand; they predict, then let go of the string; they choose the answer on the slide.",
      "noi": [
       [
        "Be careful! Whirl it slowly and keep away from your friends.",
        "Cẩn thận! Quay chậm và tránh xa các bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh mô tả hướng bay của cục tẩy; lớp chọn đáp án câu 1, 2.",
      "en": "Ss describe the direction in which the eraser flies off; the class chooses the answers to questions 1 and 2.",
      "noi": [
       [
        "Which force provides the centripetal force here?",
        "Ở đây lực nào đóng vai trò lực hướng tâm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa: lực (hợp lực) tác dụng lên vật chuyển động tròn đều, hướng vào tâm; không vẽ thêm “lực hướng tâm” cạnh các lực thật. Nhắc an toàn khi quay dây.",
      "en": "T finalises the definition: the force (or resultant force) acting on an object in uniform circular motion, pointing towards the centre; Ss should not draw an extra “centripetal force” next to the real forces. T reminds Ss about safety when whirling the string.",
      "noi": [
       [
        "The centripetal force is not a new kind of force. It is the job of a real force or of the resultant force.",
        "Lực hướng tâm không phải loại lực mới. Đó là vai trò của một lực thật hoặc của hợp lực."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Gia tốc hướng tâm (25 phút)",
     "en": "Activity 2.2. Centripetal acceleration (25 min)"
    },
    "slide": [
     8,
     10
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm, phương, chiều, độ lớn của gia tốc hướng tâm a_ht = v²/r = ω²r; thiết lập F_ht = m·v²/r = m·ω²·r; tính được a_ht, F_ht trong bài toán đơn giản.",
     "en": "Describe centripetal acceleration (direction, a_ht = v²/r = ω²r); derive F_ht = m·v²/r = m·ω²·r; calculate a_ht and F_ht in simple problems."
    },
    "noiDung": {
     "vi": "Phiếu học tập 2: gia tốc hướng tâm; ví dụ vệ tinh (8,19 m/s²), Mặt Trăng (2,74·10⁻³ m/s²), kim phút (2,44·10⁻⁷ m/s²); Phiếu học tập 3, câu 1: công thức lực hướng tâm.",
     "en": "Worksheet 2: centripetal acceleration; examples: a satellite (8.19 m/s²), the Moon (2.74 × 10⁻³ m/s²), a minute hand (2.44 × 10⁻⁷ m/s²); Worksheet 3, Q1: the formula for centripetal force."
    },
    "sanPham": {
     "vi": "Công thức a_ht, F_ht và bảng đơn vị trong vở; lời giải 3 ví dụ; đáp án câu hỏi nhanh (4 lần; 4 N).",
     "en": "Formulas for a_ht and F_ht with units; answers to the 3 examples; quick-question answers (4 times; 4 N)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giảng gia tốc hướng tâm bằng hình (slide 8, 6 phút); giao cặp giải ví dụ vệ tinh (slide 9, 5 phút); nhóm A làm bài Mặt Trăng, nhóm B làm bài kim phút (slide 10, 7 phút); giao Phiếu học tập 3, câu 1 (slide 11, 5 phút).",
      "en": "T explains centripetal acceleration with a diagram (slide 8, 6 minutes); T asks pairs to solve the satellite example (slide 9, 5 minutes); group A works on the Moon problem and group B on the minute hand (slide 10, 7 minutes); T gives Worksheet 3, question 1 (slide 11, 5 minutes).",
      "noi": [
       [
        "The speed is constant, but the direction of the velocity changes. So there is an acceleration.",
        "Tốc độ không đổi nhưng hướng của vận tốc thay đổi. Vì vậy có gia tốc."
       ],
       [
        "Group A, do the Moon. Group B, do the minute hand. You have five minutes.",
        "Nhóm A làm bài Mặt Trăng. Nhóm B làm bài kim phút. Các em có năm phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi đơn vị, dùng máy tính cầm tay; nhóm đổi chéo kết quả; tự viết F_ht từ F = m·a.",
      "en": "Ss convert the units and use calculators; the groups swap and check each other's results; Ss write F_ht themselves from F = m·a.",
      "noi": [
       [
        "Convert kilometres to metres and days to seconds first.",
        "Đổi ki-lô-mét ra mét và ngày ra giây trước."
       ],
       [
        "Swap your results with the other group and check.",
        "Đổi kết quả với nhóm kia và kiểm tra."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày lời giải; lớp bấm chọn đáp án các câu hỏi nhanh; học sinh đọc công thức bằng tiếng Anh.",
      "en": "Group representatives present their solutions; the class chooses the answers to the quick questions; Ss read the formulas aloud in English.",
      "noi": [
       [
        "Read the formula aloud, please: a equals v squared over r.",
        "Em đọc to công thức: a bằng v bình phương chia r."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: a_ht hướng vào tâm, vuông góc với v, chỉ làm đổi hướng vận tốc; F_ht = m·a_ht. Hết tiết 1, giao đọc trước mục IV (ví dụ lực hướng tâm trong thực tế).",
      "en": "T concludes: a_ht points towards the centre, at right angles to v, and only changes the direction of the velocity; F_ht = m·a_ht. End of period 1; T asks Ss to read Part IV (centripetal force in real life) before the next period.",
      "noi": [
       [
        "Remember: the centripetal acceleration changes the direction of the velocity, not the speed.",
        "Ghi nhớ: gia tốc hướng tâm làm đổi hướng vận tốc, không đổi tốc độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Công thức độ lớn lực hướng tâm (17 phút)",
     "en": "Activity 2.3. The formula for centripetal force (17 min)"
    },
    "slide": [
     11,
     18
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm, phương, chiều, độ lớn của gia tốc hướng tâm a_ht = v²/r = ω²r; thiết lập F_ht = m·v²/r = m·ω²·r; tính được a_ht, F_ht trong bài toán đơn giản. Xác định được lực hướng tâm là hợp lực của trọng lực và lực căng (con lắc nón); tính F_ht = mg·tan α; kiểm chứng bằng mô phỏng và video. Nhận diện lực hướng tâm trong ví dụ thực tế; phân tích bài toán xe vào cua (v ≤ √(μgr)), đường nghiêng, cầu vồng; đề xuất giải pháp an toàn ở khúc cua.",
     "en": "Describe centripetal acceleration (direction, a_ht = v²/r = ω²r); derive F_ht = m·v²/r = m·ω²·r; calculate a_ht and F_ht in simple problems. Show that the centripetal force is the resultant of the weight and the tension (conical pendulum); find F_ht = mg·tan α; check with a simulation and a video. Identify the centripetal force in real examples; analyse a car on a bend (v ≤ √(μgr)), banked roads and humpback bridges; suggest safety measures on bends."
    },
    "noiDung": {
     "vi": "Phiếu học tập 2: gia tốc hướng tâm; ví dụ vệ tinh (8,19 m/s²), Mặt Trăng (2,74·10⁻³ m/s²), kim phút (2,44·10⁻⁷ m/s²); Phiếu học tập 3, câu 1: công thức lực hướng tâm. Phiếu học tập 3, câu 2 (SGK Hình 32.4); ví dụ m = 0,2 kg, α = 30° → 1,13 N; mô phỏng đu quay Walter Fendt; video quay nút cao su. Bảng các tình huống; Phiếu học tập 4 (ô tô vào cua đường ngang); Ví dụ 4 (tốc độ an toàn 15,8 m/s); nghiêng xe, đường nghiêng (α ≈ 11,5°); Ví dụ 5 (N = 9 600 N ở đỉnh cầu).",
     "en": "Worksheet 2: centripetal acceleration; examples: a satellite (8.19 m/s²), the Moon (2.74 × 10⁻³ m/s²), a minute hand (2.44 × 10⁻⁷ m/s²); Worksheet 3, Q1: the formula for centripetal force. Worksheet 3, Q2 (textbook Figure 32.4); example m = 0.2 kg, α = 30° → 1.13 N; the Walter Fendt carousel; the stopper video. Table of situations; Worksheet 4 (a car on a flat bend); Example 4 (safe speed 15.8 m/s); leaning and banked roads (α ≈ 11.5°); Example 5 (N = 9,600 N at the top of a bridge)."
    },
    "sanPham": {
     "vi": "Công thức a_ht, F_ht và bảng đơn vị trong vở; lời giải 3 ví dụ; đáp án câu hỏi nhanh (4 lần; 4 N). Hình bình hành lực trong vở; F_ht ≈ 1,13 N; nhận xét từ mô phỏng: hợp lực nằm ngang, hướng vào trục, tăng khi quay nhanh. Bảng lực đóng vai trò lực hướng tâm; Phiếu học tập 4; lời giải Ví dụ 4, 5; câu trả lời “nghiêng xe vào trong”.",
     "en": "Formulas for a_ht and F_ht with units; answers to the 3 examples; quick-question answers (4 times; 4 N). The force parallelogram; F_ht ≈ 1.13 N; observations: the net force is horizontal, towards the axis, and grows with faster turning. The completed table; Worksheet 4; answers to Examples 4 and 5; the answer “lean inwards”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giảng gia tốc hướng tâm bằng hình (slide 8, 6 phút); giao cặp giải ví dụ vệ tinh (slide 9, 5 phút); nhóm A làm bài Mặt Trăng, nhóm B làm bài kim phút (slide 10, 7 phút); giao Phiếu học tập 3, câu 1 (slide 11, 5 phút). GV quay con lắc đơn thành con lắc nón, giao học sinh vẽ hợp lực P⃗ + T⃗ (slide 12, 5 phút); slide 13 (phần thêm): yêu cầu dự đoán hướng hợp lực rồi chạy mô phỏng, chiếu video (6 phút). GV cho học sinh che cột phải và đoán lực (slide 14, 3 phút); giao nhóm 4 làm Phiếu học tập 4 (slide 15, 6 phút); giao cá nhân Ví dụ 4 (slide 16, 4 phút); hỏi “vì sao tay đua nghiêng xe?” (slide 17, 3 phút); giao tự tính N ở đỉnh cầu (slide 18, 4 phút).",
      "en": "T explains centripetal acceleration with a diagram (slide 8, 6 minutes); T asks pairs to solve the satellite example (slide 9, 5 minutes); group A works on the Moon problem and group B on the minute hand (slide 10, 7 minutes); T gives Worksheet 3, question 1 (slide 11, 5 minutes). T turns a simple pendulum into a conical pendulum and asks Ss to draw the resultant force P⃗ + T⃗ (slide 12, 5 minutes); slide 13 (extra): T asks Ss to predict the direction of the resultant force, then runs the simulation and plays the video (6 minutes). T asks Ss to cover the right-hand column and guess the force (slide 14, 3 minutes); groups of four do Worksheet 4 (slide 15, 6 minutes); Ss do Example 4 individually (slide 16, 4 minutes); T asks “Why do racers lean their motorbikes?” (slide 17, 3 minutes); Ss calculate N at the top of the bridge (slide 18, 4 minutes).",
      "noi": [
       [
        "The speed is constant, but the direction of the velocity changes. So there is an acceleration.",
        "Tốc độ không đổi nhưng hướng của vận tốc thay đổi. Vì vậy có gia tốc."
       ],
       [
        "Group A, do the Moon. Group B, do the minute hand. You have five minutes.",
        "Nhóm A làm bài Mặt Trăng. Nhóm B làm bài kim phút. Các em có năm phút."
       ],
       [
        "Draw the weight and the tension, then complete the parallelogram.",
        "Vẽ trọng lực và lực căng, rồi vẽ hình bình hành."
       ],
       [
        "Let's make a prediction: where does the resultant force point?",
        "Hãy dự đoán: hợp lực hướng về đâu?"
       ],
       [
        "Cover the right-hand column. Which force provides the centripetal force?",
        "Che cột bên phải. Lực nào đóng vai trò lực hướng tâm?"
       ],
       [
        "Work in groups of four on Worksheet 4.",
        "Làm việc nhóm bốn người với Phiếu học tập 4."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi đơn vị, dùng máy tính cầm tay; nhóm đổi chéo kết quả; tự viết F_ht từ F = m·a. Học sinh dùng thước vẽ hình bình hành, tính F_ht; quan sát mũi tên đỏ trong mô phỏng khi đổi chu kì; xem video. Học sinh phân tích lực, vẽ sơ đồ, tính toán; dùng bàn tay minh hoạ mặt đường nghiêng.",
      "en": "Ss convert the units and use calculators; the groups swap and check each other's results; Ss write F_ht themselves from F = m·a. Ss draw the parallelogram with a ruler and calculate F_ht; they watch the red arrow in the simulation as the period changes; they watch the video. Ss analyse the forces, draw force diagrams and calculate; they use their hands to show a banked road.",
      "noi": [
       [
        "Convert kilometres to metres and days to seconds first.",
        "Đổi ki-lô-mét ra mét và ngày ra giây trước."
       ],
       [
        "Swap your results with the other group and check.",
        "Đổi kết quả với nhóm kia và kiểm tra."
       ],
       [
        "Use your ruler. You have three minutes.",
        "Dùng thước. Các em có ba phút."
       ],
       [
        "Draw all the forces on the car first.",
        "Vẽ tất cả các lực tác dụng lên xe trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày lời giải; lớp bấm chọn đáp án các câu hỏi nhanh; học sinh đọc công thức bằng tiếng Anh. Một học sinh vẽ trên bảng; lớp so sánh dự đoán với mô phỏng. Đại diện nhóm trình bày Phiếu 4; học sinh lên bảng giải Ví dụ 4, 5; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Group representatives present their solutions; the class chooses the answers to the quick questions; Ss read the formulas aloud in English. One student draws on the board; the class compares their predictions with the simulation. Group representatives present Worksheet 4; Ss solve Examples 4 and 5 on the board; the class chooses the answers to the quick questions.",
      "noi": [
       [
        "Read the formula aloud, please: a equals v squared over r.",
        "Em đọc to công thức: a bằng v bình phương chia r."
       ],
       [
        "Come to the board and draw the resultant force, please.",
        "Em lên bảng vẽ hợp lực nhé."
       ],
       [
        "On a flat road, friction provides the centripetal force. Do you agree?",
        "Trên đường ngang, ma sát đóng vai trò lực hướng tâm. Các em đồng ý không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: a_ht hướng vào tâm, vuông góc với v, chỉ làm đổi hướng vận tốc; F_ht = m·a_ht. Hết tiết 1, giao đọc trước mục IV (ví dụ lực hướng tâm trong thực tế). GV chốt: lực hướng tâm có thể là một lực hoặc hợp lực; quay càng nhanh thì cần lực hướng tâm càng lớn. GV chốt: đường ngang – ma sát nghỉ; đường nghiêng – P⃗ + N⃗; đỉnh cầu – P − N; tốc độ an toàn không phụ thuộc khối lượng; luôn giảm tốc trước khúc cua.",
      "en": "T concludes: a_ht points towards the centre, at right angles to v, and only changes the direction of the velocity; F_ht = m·a_ht. End of period 1; T asks Ss to read Part IV (centripetal force in real life) before the next period. T concludes: the centripetal force can be one force or a resultant force; the faster the object turns, the larger the centripetal force needed. T concludes: flat road – static friction; banked road – P⃗ + N⃗; top of the bridge – P − N; the safe speed does not depend on the mass; always slow down before a bend.",
      "noi": [
       [
        "Remember: the centripetal acceleration changes the direction of the velocity, not the speed.",
        "Ghi nhớ: gia tốc hướng tâm làm đổi hướng vận tốc, không đổi tốc độ."
       ],
       [
        "Here, the resultant of the weight and the tension provides the centripetal force.",
        "Ở đây hợp lực của trọng lực và lực căng đóng vai trò lực hướng tâm."
       ],
       [
        "The safe speed on a bend does not depend on the mass of the car.",
        "Tốc độ an toàn ở khúc cua không phụ thuộc khối lượng xe."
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
     19,
     21
    ],
    "tiet": 2,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: group work, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tổ chức dữ liệu F_ht theo v và r trong bảng tính (1.3.NC1b); dùng công cụ số phân tích xe vào cua (5.2.NC1b); chia sẻ infographic an toàn (2.2.NC1a); tìm hiểu AI phân tích rủi ro, kiểm thử tham số, đánh giá câu trả lời AI, trách nhiệm của con người (NLd, NLb). Củng cố tính a_ht, F_ht, tốc độ an toàn; nhận diện lực hướng tâm; đọc công thức bằng tiếng Anh.",
     "en": "Organise F_ht data against v and r in a spreadsheet; analyse cars on bends with digital tools; share a safety infographic; learn how AI judges risk on bends; test inputs; check an AI answer; discuss human responsibility. Practise a_ht, F_ht and the safe speed; identify centripetal forces; read formulas in English."
    },
    "noiDung": {
     "vi": "Bảng tính `=1000*A2^2/B2` và `IF`; biểu đồ F_ht – v, F_ht – r; sơ đồ cảm biến → xử lí → hành động; bảng kiểm thử μ = 0,5 / 0,25; câu trả lời AI mẫu có lỗi (v_max tỉ lệ √r). 8 hộp quà (1 hộp may mắn).",
     "en": "Spreadsheet `=1000*A2^2/B2` and `IF`; charts of F_ht against v and r; sensor → processing → action; tests with μ = 0.5 / 0.25; a sample AI answer with a mistake (v_max ∝ √r). 8 boxes (1 lucky box)."
    },
    "sanPham": {
     "vi": "Tệp bảng tính và biểu đồ của nhóm; nhận xét F_ht ∝ v², ∝ 1/r; chỉ ra lỗi AI; một quy tắc an toàn cho xe tự hành; infographic (về nhà). Câu trả lời các hộp (8 m/s²; ×4; ma sát nghỉ; 15,8 N; 20 m/s; tiếp tuyến); điểm các đội.",
     "en": "Each group's spreadsheet and charts; F_ht ∝ v² and ∝ 1/r; the AI mistake found; one safety rule for self-driving cars; an infographic (homework). Answers (8 m/s²; ×4; static friction; 15.8 N; 20 m/s; tangent); team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm mẫu bảng tính (slide 19, 4 phút); chiếu sơ đồ hệ thống AI và câu trả lời AI mẫu, giao nhóm tìm lỗi, thảo luận trách nhiệm (slide 20, 4 phút). GV tổ chức trò chơi theo 4 đội, mỗi hộp 20 giây (slide 21, 4 phút).",
      "en": "T demonstrates the spreadsheet (slide 19, 4 minutes); T shows the AI system diagram and a sample AI answer, and asks groups to find the mistake and discuss responsibility (slide 20, 4 minutes). T organises the game with 4 teams, 20 seconds per box (slide 21, 4 minutes).",
      "noi": [
       [
        "Type the formula in cell C2 and copy it down.",
        "Gõ công thức vào ô C2 rồi sao chép xuống."
       ],
       [
        "Is the AI answer correct? Check it with the formula.",
        "Câu trả lời của AI có đúng không? Kiểm tra bằng công thức."
       ],
       [
        "Each team chooses a box. You have twenty seconds.",
        "Mỗi đội chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm nhập 5 hàng số liệu, so sánh hàng; tính v_max khi r gấp đôi để kiểm chứng câu trả lời AI; viết quy tắc an toàn. Đội chọn hộp, thảo luận, tính bằng máy tính cầm tay.",
      "en": "Groups enter 5 rows of data and compare the rows; they calculate v_max when r is doubled to check the AI answer; they write a safety rule. Each team chooses a box, discusses and calculates with a calculator.",
      "noi": [
       [
        "What happens to the force if we double the speed?",
        "Lực thay đổi thế nào nếu ta tăng gấp đôi tốc độ?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc nhận xét; chọn đáp án “AI đúng không?”; một nhóm đọc quy tắc an toàn. Đội trả lời; trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Groups read out their conclusions; they choose the answer to “Is the AI right?”; one group reads out its safety rule. A team answers; an answer in English scores 2 points.",
      "noi": [
       [
        "Read your safety rule to the class, please.",
        "Nhóm em đọc quy tắc an toàn cho cả lớp nghe."
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét; nhấn mạnh con người kiểm tra và chịu trách nhiệm với AI. Không có máy: tính bằng máy tính cầm tay; infographic giao nhóm làm ở nhà, đăng lên nhóm lớp. GV công bố đáp án, sửa lỗi đổi đơn vị.",
      "en": "T gives feedback and stresses that people must check AI and take responsibility for it. Without computers, Ss calculate with calculators; the infographic is group homework, posted on the class group. T shows the answers and corrects unit-conversion mistakes.",
      "noi": [
       [
        "AI can make mistakes. People must check it and take responsibility.",
        "AI có thể sai. Con người phải kiểm tra và chịu trách nhiệm."
       ],
       [
        "Don't forget to convert the units first.",
        "Đừng quên đổi đơn vị trước."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: an toàn khi vào cua (12 phút)",
     "en": "Activity 4. Application: safety on bends (12 min)"
    },
    "slide": [
     22,
     26
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Giải thích hiện tượng li tâm (máy giặt, máy li tâm, người trên xe buýt); đề xuất biện pháp an toàn khi qua đoạn đường cong; ý thức trách nhiệm khi tham gia giao thông. Hệ thống kiến thức, từ vựng; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Explain the centrifugal effect (washing machine, centrifuge, bus passengers); suggest safety measures on bends; be responsible on the road. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Máy giặt vắt (≈ 3 950 m/s²), máy li tâm, an toàn giao thông ở khúc cua, câu hỏi đi xe máy vào cua lúc mưa. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); Ghi nhớ; bài tập về nhà, infographic, chuẩn bị Bài 33.",
     "en": "A washing machine on spin (≈ 3,950 m/s²), centrifuges, road safety on bends, a motorbike in the rain. Match the cards; true or false (extra); Remember box; homework, infographic, prepare Lesson 33."
    },
    "sanPham": {
     "vi": "Ba lời khuyên an toàn ở khúc cua của mỗi cặp; đáp án “giảm tốc trước khi vào cua”. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Three safety tips per pair; the answer “slow down before the bend”. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu các tình huống (slide 22, 3 phút), giao cặp thảo luận ba lời khuyên an toàn. GV tổ chức ghép thẻ (slide 23, 3 phút; kiểm tra nhanh từ khoá của slide 4) và đúng/sai nếu còn giờ (slide 24); chiếu tổng kết (slide 25, 2 phút).",
      "en": "T presents the situations (slide 22, 3 minutes) and asks pairs to discuss three safety tips. T runs the card-matching game (slide 23, 3 minutes; a quick check of the key words from slide 4) and the true-or-false game if there is time (slide 24); T shows the summary (slide 25, 2 minutes).",
      "noi": [
       [
        "Discuss in pairs: three safety tips for bends.",
        "Thảo luận theo cặp: ba lời khuyên an toàn ở khúc cua."
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận 1 phút, liên hệ khúc cua gần trường. Học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai.",
      "en": "Ss discuss for 1 minute and think of a bend near the school. Ss come to the board to match the cards and read the English words aloud; the whole class shows True/False cards.",
      "noi": [
       [
        "Think of a dangerous bend near our school.",
        "Nghĩ về một khúc cua nguy hiểm gần trường mình."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Vài cặp đọc lời khuyên bằng tiếng Anh; lớp chọn đáp án câu hỏi. Đội nhanh và đúng nhất được khen.",
      "en": "Some pairs read their tips in English; the class chooses the answer to the question. The fastest team with all correct answers is praised.",
      "noi": [
       [
        "Well done, team A!",
        "Đội A làm tốt lắm!"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: “li tâm” là do quán tính, không có lực đẩy ra ngoài; giảm tốc trước khúc cua, không vượt ở khúc cua. GV tổng kết, giao bài tập (5 m/s², 2,5 N; kim giờ 1,27·10⁻⁹ m/s²), infographic “Qua cua an toàn”; giới thiệu Bài 33; chào lớp (slide 26).",
      "en": "T concludes: the “centrifugal” effect is due to inertia; there is no force pushing outwards; slow down before a bend and never overtake on a bend. T sums up and gives homework (5 m/s², 2.5 N; hour hand 1.27 × 10⁻⁹ m/s²) and the infographic “Safe on bends”; T introduces Lesson 33 and says goodbye (slide 26).",
      "noi": [
       [
        "There is no force pushing you outwards. You tend to go straight on because of inertia.",
        "Không có lực đẩy em ra ngoài. Em có xu hướng đi thẳng do quán tính."
       ],
       [
        "To sum up, the centripetal force always points towards the centre: F equals m v squared over r.",
        "Tóm lại, lực hướng tâm luôn hướng vào tâm: F bằng m v bình phương chia r."
       ],
       [
        "For homework, please do the exercises on the slide. See you next time.",
        "Về nhà làm bài tập trên slide. Hẹn gặp lại."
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
    "vi": "Chương VI. Chuyển động tròn",
    "en": "Chapter 6. Circular motion"
   },
   "tieu": {
    "vi": "Bài 32. Lực hướng tâm và gia tốc hướng tâm",
    "en": "Lesson 32. Centripetal force and centripetal acceleration"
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
      "vi": "Thời lượng: 2 tiết · Tuần 32 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 32 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we study Lesson 32: centripetal force and centripetal acceleration.",
     "Hôm nay chúng ta học Bài 32: Lực hướng tâm và gia tốc hướng tâm."
    ],
    [
     "Centripetal means \"towards the centre\".",
     "Centripetal có nghĩa là \"hướng vào tâm\"."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 32, please.",
     "Các em mở sách đến Bài 32."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "centripetal",
     "/ˌsentrɪˈpiːtl/",
     "hướng tâm"
    ],
    [
     "circular motion",
     "/ˈsɜːkjələ ˈməʊʃn/",
     "chuyển động tròn"
    ],
    [
     "centre",
     "/ˈsentə(r)/",
     "tâm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 32). Tiết 1: từ vựng (slide 4), khởi động “Lực nào?”, I. Lực hướng tâm (phiếu học tập 1: quay cục tẩy), II. Gia tốc hướng tâm và 3 ví dụ của PowerPoint (vệ tinh, Mặt Trăng, kim phút), III. Công thức lực hướng tâm (slide 1–11). Tiết 2: con lắc nón, IV. Ví dụ lực hướng tâm trong thực tế (phiếu học tập 4: xe vào cua, nghiêng xe, cầu vồng lên), hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 12–25). Nếu thiếu giờ: hoạt động bảng tính (slide 19) giao nhóm làm ở nhà; slide “Đúng hay sai?” là phần thêm. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Phát biểu được định nghĩa và nêu được đặc điểm (phương, chiều) của vectơ gia tốc hướng tâm và lực hướng tâm.",
       "en": "State the definitions and describe the direction of centripetal acceleration and centripetal force."
      },
      {
       "vi": "Nhận diện được lực hướng tâm trong ví dụ thực tế: vật quay tròn, xe đi vào đoạn đường cong.",
       "en": "Identify the centripetal force in real examples: an object whirled in a circle, a car going round a bend."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: tính được độ lớn gia tốc và lực hướng tâm trong bài toán đơn giản; phân tích bài toán thực tế (xe vào cua, hiện tượng li tâm); thảo luận, đề xuất giải pháp an toàn khi xe đi qua đoạn đường cong.",
      "en": "**Skills**: calculate centripetal acceleration and force in simple problems; analyse real problems (cars on bends, the centrifugal effect); discuss and suggest safety rules for vehicles on bends."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú liên hệ thực tế (trò chơi cảm giác mạnh, vệ tinh); có trách nhiệm giữ an toàn cho bản thân và cộng đồng ở khúc cua; tỉ mỉ, khách quan khi xử lí số liệu, mô phỏng.",
      "en": "**Attitudes**: enjoy linking physics to real life (fairground rides, satellites); be responsible for your own and other people's safety on bends; be careful and objective with data and simulations."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn two new quantities: centripetal acceleration and centripetal force.",
     "Chúng ta học hai đại lượng mới: gia tốc hướng tâm và lực hướng tâm."
    ],
    [
     "We will also learn how to drive safely round a bend.",
     "Chúng ta cũng học cách đi xe an toàn qua khúc cua."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever felt pushed outwards on a bus going round a bend?",
     "Em đã bao giờ thấy mình như bị đẩy ra ngoài khi xe buýt vào cua chưa?",
     "Yes – we will explain it today (có – hôm nay sẽ giải thích)."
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
     "direction",
     "/dəˈrekʃn/",
     "hướng"
    ],
    [
     "bend",
     "/bend/",
     "khúc cua"
    ],
    [
     "safety",
     "/ˈseɪfti/",
     "an toàn"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ cần đọc lướt; cuối bài quay lại kiểm tra."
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
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, mô phỏng) phân tích bài toán xe vào cua, hiện tượng li tâm; đề xuất giải pháp công nghệ bảo đảm an toàn.",
         "en": "Use digital tools (spreadsheets, simulations) to analyse cars on bends and the centrifugal effect; suggest technical solutions for safety."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ bài trình bày, infographic hoặc video ngắn về an toàn khi xe đi qua đoạn đường cong qua nền tảng số của lớp.",
         "en": "Share a presentation, an infographic or a short video about safety on bends on the class's online platform."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Sắp xếp dữ liệu độ lớn lực hướng tâm theo tốc độ và bán kính quỹ đạo vào bảng tính có cấu trúc.",
         "en": "Organise data on how the centripetal force depends on speed and radius in a structured spreadsheet."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Tìm hiểu cách AI phân tích rủi ro và điều khiển tốc độ của xe thông minh khi vào cua.",
         "en": "Learn how AI analyses risk and controls the speed of smart vehicles on bends."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số (tốc độ, bán kính) trong hệ thống AI mô phỏng để tránh trượt ra khỏi khúc cua.",
         "en": "Test and adjust the inputs (speed, radius) in a simulated AI system to stop the car from skidding off the bend."
        }
       ],
       [
        {
         "vi": "NLb",
         "en": "NLb"
        },
        {
         "vi": "Đề xuất quy tắc an toàn và trách nhiệm của con người khi vận hành, thiết kế AI điều khiển xe tự hành.",
         "en": "Suggest safety rules and human responsibility when people use or design AI in self-driving cars."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use a spreadsheet, a simulation and an AI system.",
     "Trong bài này, chúng ta còn dùng bảng tính, mô phỏng và một hệ thống AI."
    ],
    [
     "A self-driving car must slow down before a bend. How does it know the safe speed? Physics tells it.",
     "Xe tự hành phải giảm tốc trước khúc cua. Làm sao nó biết tốc độ an toàn? Vật lí cho nó biết."
    ]
   ],
   "hoiGV": [
    [
     "Who is responsible if a self-driving car crashes on a bend?",
     "Nếu xe tự hành gặp tai nạn ở khúc cua thì ai chịu trách nhiệm?",
     "Free answer – we discuss it in slide 20 (thảo luận ở slide 20)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "self-driving car",
     "/ˌself ˈdraɪvɪŋ kɑː(r)/",
     "xe tự hành"
    ],
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "risk",
     "/rɪsk/",
     "rủi ro"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 5.2.NC1b, 2.2.NC1a, 1.3.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLb). Các năng lực này được thực hiện ở slide 19 (bảng tính lực hướng tâm) và slide 20 (AI điều khiển xe tự hành vào cua); sản phẩm infographic giao về nhà (slide 25)."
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
        "centripetal acceleration",
        "gia tốc hướng tâm",
        "In uniform circular motion, the centripetal acceleration always points towards the centre of the circular path."
       ],
       [
        "centripetal force",
        "lực hướng tâm",
        "The net force that produces the centripetal acceleration of an object in circular motion is called the centripetal force."
       ],
       [
        "change direction (of velocity)",
        "thay đổi hướng (của vận tốc)",
        "Even though the speed is constant, the centripetal acceleration is needed to continuously change the direction of the velocity."
       ],
       [
        "banked curve / banked road",
        "khúc cua nghiêng (mặt đường được làm nghiêng)",
        "On a banked curve, the road surface is tilted towards the centre of the curve to help provide the centripetal force."
       ],
       [
        "normal (reaction) force",
        "phản lực (pháp tuyến)",
        "On a flat road, the normal force from the road balances the weight of the vehicle."
       ],
       [
        "tension (in a string)",
        "lực căng (của dây)",
        "When an object is whirled on a string, the tension in the string can provide the centripetal force."
       ],
       [
        "loop-the-loop (vertical circular track)",
        "vòng xiếc (đường tròn thẳng đứng)",
        "On a vertical loop-the-loop track, the components of gravity and the normal force along the radius combine to provide the centripetal force at every point."
       ],
       [
        "friction (providing centripetal force)",
        "lực ma sát (đóng vai trò lực hướng tâm)",
        "On a flat, unbanked curve, friction between the tyres and the road provides the centripetal force needed for the car to turn."
       ],
       [
        "minimum speed",
        "tốc độ tối thiểu",
        "There is a minimum speed at the top of a vertical loop below which the object cannot stay in contact with the track."
       ],
       [
        "resultant force (net force)",
        "hợp lực",
        "The resultant force (net force) acting on an object in uniform circular motion is equal to the centripetal force."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Lực căng của dây đóng vai trò lực hướng tâm.”",
       "en": "Useful language: “The tension in the string provides the centripetal force.”"
      },
      {
       "vi": "Mẫu câu: “Gia tốc hướng tâm luôn hướng vào tâm của quỹ đạo tròn.”",
       "en": "Useful language: “The centripetal acceleration always points towards the centre of the circle.”"
      },
      {
       "vi": "Mẫu câu: “Lực hướng tâm bằng m nhân v bình phương chia cho r, tức là … niutơn.”",
       "en": "Useful language: “The centripetal force equals m v squared over r, so it is … newtons.”"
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
     "Listen and repeat: centripetal, centripetal acceleration, resultant force.",
     "Nghe và nhắc lại: centripetal, centripetal acceleration, resultant force."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “lực hướng tâm”?",
     "Từ nào có nghĩa là “lực hướng tâm”?",
     "Centripetal force."
    ],
    [
     "When you whirl an eraser on a string, which force pulls it towards the centre?",
     "Khi quay cục tẩy bằng dây, lực nào kéo nó vào tâm?",
     "The tension in the string (lực căng dây)."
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
     "centripetal",
     "/ˌsentrɪˈpiːtl/",
     "hướng tâm"
    ],
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ],
    [
     "banked curve",
     "/bæŋkt kɜːv/",
     "khúc cua nghiêng"
    ],
    [
     "loop-the-loop",
     "/ˈluːp ðə luːp/",
     "vòng xiếc"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (centripetal, resultant, loop-the-loop); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 23: centripetal force, centripetal acceleration, tension, banked curve). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 24 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất; “vòng xiếc” và “tốc độ tối thiểu” không có trong SGK bài này – chỉ giới thiệu, không kiểm tra."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao phải giảm tốc độ khi vào cua?",
    "en": "Period 1 · Activity 1. Warm-up: why must we slow down on a bend?"
   },
   "tieu": {
    "vi": "Lực nào giữ chúng chuyển động tròn?",
    "en": "Which force keeps them moving in a circle?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai32/khoi-dong.svg",
        "w": 800,
        "h": 440,
        "alt": "Bốn tình huống: Trái Đất quanh Mặt Trời, vệ tinh quanh Trái Đất, ném tạ xích, đu quay dây văng; mỗi hình có một lực hướng vào tâm",
        "chu": {
         "vi": "Bốn vật chuyển động (gần) tròn – mỗi vật đều chịu một lực hướng vào tâm.",
         "en": "Four objects move in (nearly) circular paths – each one feels a force towards the centre."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**1.** Lực nào giữ Trái Đất chuyển động quanh Mặt Trời? → **Lực hấp dẫn** của Mặt Trời, hướng về Mặt Trời.",
          "en": "**1.** Which force keeps the Earth moving round the Sun? → The Sun's **gravitational force**, towards the Sun."
         },
         {
          "vi": "**2.** Vệ tinh nhân tạo? → **Lực hấp dẫn** của Trái Đất.",
          "en": "**2.** A satellite? → The Earth's **gravitational force**."
         },
         {
          "vi": "**3.** Quả tạ xích? → **Lực căng dây** hướng về tâm quay.",
          "en": "**3.** The hammer? → The **tension** in the wire, towards the centre."
         },
         {
          "vi": "**4.** Vì sao người không văng khỏi ghế khi đu quay tăng tốc? → **Lực căng dây đu** hoặc **lực ma sát** giữa người và ghế.",
          "en": "**4.** Why don't riders fly off the swing ride when it speeds up? → The **tension** in the chains or **friction** between the rider and the seat."
         }
        ]
       },
       {
        "p": {
         "vi": "Các lực này khác nhau nhưng có điểm chung: đều **hướng vào tâm**. Gọi chung là **LỰC … ?**",
         "en": "These forces are different, but they all point **towards the centre**. We call them the **… FORCE?**"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the four pictures. Each object moves in a circle.",
     "Nhìn bốn hình. Mỗi vật đều chuyển động tròn."
    ],
    [
     "Which force keeps each object on its circle?",
     "Lực nào giữ mỗi vật trên đường tròn của nó?"
    ],
    [
     "The forces are different, but they all point to the centre. Today we give them one name.",
     "Các lực khác nhau nhưng đều hướng vào tâm. Hôm nay ta đặt cho chúng một tên chung."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the satellite if the Earth's gravity disappears?",
     "Nếu lực hấp dẫn của Trái Đất biến mất thì vệ tinh sẽ ra sao?",
     "It flies away in a straight line (bay ra theo đường thẳng)."
    ],
    [
     "What is the common name of these forces?",
     "Tên chung của các lực này là gì?",
     "Centripetal force (lực hướng tâm)."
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
     "gravitational force",
     "/ˌɡrævɪˈteɪʃənl fɔːs/",
     "lực hấp dẫn"
    ],
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "satellite",
     "/ˈsætəlaɪt/",
     "vệ tinh"
    ],
    [
     "hammer throw",
     "/ˈhæmə θrəʊ/",
     "ném tạ xích"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phần khởi động: Trái Đất – Mặt Trời, người trên vòng quay, vệ tinh nhân tạo, quả tạ với lực căng T, rồi câu hỏi “LỰC ?” → “Lực hướng tâm”. Hình vẽ lại dạng sơ đồ. Cho học sinh trả lời từng tình huống trước khi hiện đáp án (bấm chuyển dần). Rà soát theo tài liệu tập huấn (13/12/2026): khởi động giảm 5 → 3 phút, slide Năng lực số và AI 2 → 1 phút, slide Mặt Trăng – kim phút 8 → 7 phút để dành 4 phút cho slide Từ vựng (slide 4); tiết 2: hộp quà 5 → 4 phút cho tiết 2 đủ 45 phút. Khởi động: cặp trả lời nhanh 4 tình huống, không cần giải thích dài."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao phải giảm tốc độ khi vào cua?",
    "en": "Period 1 · Activity 1. Warm-up: why must we slow down on a bend?"
   },
   "tieu": {
    "vi": "Phiếu học tập 1: Quay cục tẩy bằng sợi dây",
    "en": "Worksheet 1: Whirl an eraser on a string"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Dùng một sợi dây nhẹ, không dãn buộc vào một cục tẩy. Quay dây sao cho cục tẩy chuyển động tròn trong mặt phẳng ngang, tâm là đầu dây mà tay giữ.",
         "en": "Tie a light string that does not stretch to an eraser. Whirl it so that the eraser moves in a horizontal circle. The centre is the end of the string in your hand."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Câu 1: Lực nào sau đây làm cục tẩy chuyển động tròn?",
          "en": "Question 1: Which force makes the eraser move in a circle?"
         },
         "chon": [
          {
           "vi": "Trọng lực tác dụng lên cục tẩy",
           "en": "The weight of the eraser"
          },
          {
           "vi": "Lực cản của không khí",
           "en": "Air resistance"
          },
          {
           "vi": "Lực căng dây hướng vào tâm quỹ đạo",
           "en": "The tension in the string, towards the centre of the circle"
          }
         ],
         "dung": 2,
         "giai": {
          "vi": "Lực căng dây luôn hướng vào tâm, kéo cục tẩy khỏi đường thẳng và giữ nó trên đường tròn.",
          "en": "The tension always points to the centre. It pulls the eraser away from a straight line and keeps it on the circle."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai32/tay-quay-day.svg",
        "w": 800,
        "h": 400,
        "alt": "Nhìn từ trên xuống: a) cục tẩy quay tròn quanh O, lực căng T hướng vào O, vận tốc v tiếp tuyến; b) buông tay, cục tẩy bay theo phương tiếp tuyến",
        "chu": {
         "vi": "a) Lực căng T hướng vào tâm O. b) Buông tay: cục tẩy bay theo phương tiếp tuyến.",
         "en": "a) The tension T points to the centre O. b) Let go: the eraser flies off along the tangent."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's do a quick experiment. Tie an eraser to a string and whirl it.",
     "Làm một thí nghiệm nhanh. Buộc cục tẩy vào sợi dây rồi quay."
    ],
    [
     "Can you feel the string pulling your hand? The string also pulls the eraser towards the centre.",
     "Em có thấy dây kéo tay không? Dây cũng kéo cục tẩy về phía tâm."
    ],
    [
     "This pull is the tension. It keeps the eraser on the circle.",
     "Lực kéo này là lực căng. Nó giữ cục tẩy trên đường tròn."
    ]
   ],
   "hoiGV": [
    [
     "If you whirl faster, does the string pull harder?",
     "Quay nhanh hơn thì dây kéo mạnh hơn không?",
     "Yes, the tension gets bigger (có, lực căng lớn hơn)."
    ],
    [
     "Why is the weight not the answer?",
     "Vì sao trọng lực không phải đáp án?",
     "Weight points down, not to the centre (trọng lực hướng xuống, không hướng vào tâm)."
    ]
   ],
   "lenh": [
    [
     "Stand up, keep away from your friends and whirl slowly.",
     "Đứng lên, tránh xa bạn và quay chậm thôi."
    ],
    [
     "Hold the string tightly.",
     "Giữ chặt sợi dây."
    ]
   ],
   "tu": [
    [
     "eraser",
     "/ɪˈreɪzə(r)/",
     "cục tẩy"
    ],
    [
     "string",
     "/strɪŋ/",
     "sợi dây"
    ],
    [
     "whirl",
     "/wɜːl/",
     "quay tít"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "nằm ngang"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 1” (câu 1, đáp án C). Cho 2–3 học sinh làm thật ở cuối lớp; nhắc an toàn: dây ngắn, quay chậm, không quay gần mặt bạn."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực hướng tâm",
    "en": "Period 1 · Activity 2.1. Centripetal force"
   },
   "tieu": {
    "vi": "Lực hướng tâm là gì?",
    "en": "What is centripetal force?"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Câu 2: Cục tẩy đang chuyển động tròn mà ta buông tay ra thì",
       "en": "Question 2: The eraser is moving in a circle and you let go. Then the eraser"
      },
      "chon": [
       {
        "vi": "tiếp tục chuyển động tròn",
        "en": "keeps moving in a circle"
       },
       {
        "vi": "rơi xuống đất theo phương thẳng đứng",
        "en": "falls straight down to the floor"
       },
       {
        "vi": "văng theo phương tiếp tuyến với quỹ đạo, theo hướng vận tốc tại điểm đó",
        "en": "flies off along the tangent, in the direction of its velocity at that point"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Mất lực căng, không còn lực hướng vào tâm; do quán tính, cục tẩy đi tiếp theo hướng vận tốc (tiếp tuyến), đồng thời rơi xuống do trọng lực.",
       "en": "There is no tension, so no force towards the centre. Because of inertia, the eraser keeps moving along its velocity (the tangent) while its weight pulls it down to the floor."
      }
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Lực hướng tâm**: lực (hay hợp lực của các lực) tác dụng lên vật chuyển động tròn đều, **hướng vào tâm quỹ đạo**.",
       "en": "**Centripetal force**: the force (or the resultant of the forces) on an object in uniform circular motion. It **points to the centre of the circle**."
      },
      {
       "vi": "Lực hướng tâm **không phải một loại lực mới**: đó là tên gọi của lực căng, lực hấp dẫn, lực ma sát nghỉ… hay hợp lực đang giữ vật trên quỹ đạo tròn.",
       "en": "Centripetal force is **not a new kind of force**. It is the job of a real force – tension, gravity, static friction… – or of the resultant force that keeps the object on the circle."
      }
     ]
    }
   ],
   "giang": [
    [
     "When you let go, the eraser does not fly straight out from the centre. It flies along the tangent.",
     "Khi buông tay, cục tẩy không bay thẳng ra xa tâm. Nó bay theo phương tiếp tuyến."
    ],
    [
     "So an object in circular motion needs a force towards the centre. We call it the centripetal force.",
     "Vậy vật chuyển động tròn cần một lực hướng vào tâm. Ta gọi nó là lực hướng tâm."
    ],
    [
     "Remember: centripetal force is not a new force. It is a job done by a real force.",
     "Nhớ: lực hướng tâm không phải lực mới. Đó là vai trò của một lực có thật."
    ]
   ],
   "hoiGV": [
    [
     "In the warm-up, which force does the job of the centripetal force for the satellite?",
     "Trong phần khởi động, lực nào đóng vai trò lực hướng tâm đối với vệ tinh?",
     "The Earth's gravitational force (lực hấp dẫn của Trái Đất)."
    ],
    [
     "When we draw forces on a diagram, do we draw an extra arrow for the centripetal force?",
     "Khi vẽ các lực tác dụng, có vẽ thêm một mũi tên “lực hướng tâm” không?",
     "No – draw only real forces (không, chỉ vẽ các lực thật)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition into your notebook.",
     "Chép định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "centripetal force",
     "/ˌsentrɪˈpiːtl fɔːs/",
     "lực hướng tâm"
    ],
    [
     "tangent",
     "/ˈtændʒənt/",
     "tiếp tuyến"
    ],
    [
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ],
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy: “I. Lực hướng tâm là gì?” (định nghĩa) và câu 2 của Phiếu học tập 1 (đáp án C). Nhấn mạnh lỗi hay gặp: học sinh vẽ thêm “lực hướng tâm” bên cạnh các lực thật."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Gia tốc hướng tâm",
    "en": "Period 1 · Activity 2.2. Centripetal acceleration"
   },
   "tieu": {
    "vi": "Gia tốc hướng tâm",
    "en": "Centripetal acceleration"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Khái niệm**: trong chuyển động tròn đều, lực hướng tâm gây ra cho vật một gia tốc hướng vào tâm, gọi là **gia tốc hướng tâm**, kí hiệu **a⃗_ht**.",
          "en": "**Definition**: in uniform circular motion, the centripetal force gives the object an acceleration towards the centre. It is the **centripetal acceleration**, symbol **a⃗_ht**."
         },
         {
          "vi": "**Phương, chiều**: luôn hướng về tâm quỹ đạo, vuông góc với vận tốc. Nó chỉ làm đổi **hướng** của vận tốc, không đổi độ lớn.",
          "en": "**Direction**: always towards the centre, at right angles to the velocity. It changes only the **direction** of the velocity, not its magnitude."
         },
         {
          "vi": "**Độ lớn**: **a_ht = v² / r = ω²·r** (vì v = ω·r).",
          "en": "**Magnitude**: **a_ht = v² / r = ω²·r** (because v = ω·r)."
         },
         {
          "vi": "v: tốc độ (m/s); ω: tốc độ góc (rad/s); r: bán kính quỹ đạo (m); a_ht: m/s².",
          "en": "v: speed (m/s); ω: angular speed (rad/s); r: radius of the circle (m); a_ht: m/s²."
         }
        ],
        "so": true
       },
       {
        "hoi": {
         "cau": {
          "vi": "Giữ nguyên bán kính, tăng tốc độ v lên gấp đôi thì gia tốc hướng tâm",
          "en": "Keep the radius the same and double the speed v. The centripetal acceleration"
         },
         "chon": [
          {
           "vi": "tăng gấp đôi",
           "en": "doubles"
          },
          {
           "vi": "tăng gấp bốn",
           "en": "becomes four times bigger"
          },
          {
           "vi": "giảm một nửa",
           "en": "halves"
          }
         ],
         "dung": 1,
         "giai": {
          "vi": "a_ht = v²/r tỉ lệ với v²: (2v)² = 4v².",
          "en": "a_ht = v²/r is proportional to v²: (2v)² = 4v²."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai32/gia-toc-huong-tam.svg",
        "w": 520,
        "h": 440,
        "alt": "Vật chuyển động tròn quanh O: vận tốc v tiếp tuyến, gia tốc hướng tâm hướng vào O tại ba vị trí",
        "chu": {
         "vi": "v⃗ luôn tiếp tuyến với quỹ đạo; a⃗_ht luôn hướng vào tâm O.",
         "en": "v⃗ is always tangent to the path; a⃗_ht always points to the centre O."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In uniform circular motion, the speed is constant, but the direction of the velocity changes all the time.",
     "Trong chuyển động tròn đều, tốc độ không đổi nhưng hướng của vận tốc thay đổi liên tục."
    ],
    [
     "A change in velocity means an acceleration. This acceleration points to the centre.",
     "Vận tốc thay đổi nghĩa là có gia tốc. Gia tốc này hướng vào tâm."
    ],
    [
     "Its magnitude is v squared over r, or omega squared times r.",
     "Độ lớn của nó bằng v bình phương chia r, hoặc ômêga bình phương nhân r."
    ]
   ],
   "hoiGV": [
    [
     "The speed is constant. Why is there still an acceleration?",
     "Tốc độ không đổi, vì sao vẫn có gia tốc?",
     "The direction of the velocity changes (hướng của vận tốc thay đổi)."
    ],
    [
     "On a sharp bend (small r), is a_ht bigger or smaller?",
     "Ở khúc cua gấp (r nhỏ), a_ht lớn hơn hay nhỏ hơn?",
     "Bigger, because a_ht = v²/r (lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Say the formula aloud: a equals v squared over r.",
     "Đọc to công thức: a bằng v bình phương chia r."
    ]
   ],
   "tu": [
    [
     "centripetal acceleration",
     "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/",
     "gia tốc hướng tâm"
    ],
    [
     "angular speed",
     "/ˈæŋɡjələ spiːd/",
     "tốc độ góc"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “II. Gia tốc hướng tâm là gì?” và Phiếu học tập số 2 (khái niệm, phương, chiều, độ lớn). Công thức trong PowerPoint bị mất khi đọc → viết lại theo SGK: a_ht = v²/r = ω²r. Nhắc lại liên hệ v = ωr, ω = 2π/T của Bài 31."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Gia tốc hướng tâm",
    "en": "Period 1 · Activity 2.2. Centripetal acceleration"
   },
   "tieu": {
    "vi": "Ví dụ 1: Gia tốc hướng tâm của vệ tinh",
    "en": "Example 1: The centripetal acceleration of a satellite"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tính gia tốc hướng tâm của một vệ tinh nhân tạo chuyển động tròn đều quanh Trái Đất với bán kính quỹ đạo 7 000 km và tốc độ 7,57 km/s.",
      "en": "Find the centripetal acceleration of a satellite in uniform circular motion round the Earth. The radius of its orbit is 7 000 km and its speed is 7.57 km/s."
     }
    },
    {
     "p": {
      "vi": "**Lời giải**",
      "en": "**Solution**"
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi đơn vị: r = 7 000 km = 7·10⁶ m; v = 7,57 km/s = 7 570 m/s.",
       "en": "Change the units: r = 7 000 km = 7 × 10⁶ m; v = 7.57 km/s = 7 570 m/s."
      },
      {
       "vi": "a_ht = v² / r = 7 570² / (7·10⁶) = 57 304 900 / 7 000 000 ≈ **8,19 m/s²**.",
       "en": "a_ht = v² / r = 7 570² ÷ (7 × 10⁶) = 57 304 900 ÷ 7 000 000 ≈ **8.19 m/s²**."
      },
      {
       "vi": "Nhận xét: gần bằng gia tốc rơi tự do ở độ cao đó – lực hấp dẫn đóng vai trò lực hướng tâm.",
       "en": "Comment: this is close to the free-fall acceleration at that height – gravity does the job of the centripetal force."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi hay gặp nhất khi làm bài này là gì?",
       "en": "What is the most common mistake in this problem?"
      },
      "chon": [
       {
        "vi": "Quên đổi km ra m",
        "en": "Forgetting to change km into m"
       },
       {
        "vi": "Dùng công thức a = v·r",
        "en": "Using a = v·r"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nếu để r và v theo km, km/s thì a có đơn vị km/s² – phải đổi về đơn vị SI trước.",
       "en": "With r in km and v in km/s, you get km/s². Change to SI units first."
      }
     }
    }
   ],
   "giang": [
    [
     "First, change the units to metres and metres per second.",
     "Trước hết, đổi đơn vị ra mét và mét trên giây."
    ],
    [
     "Then use a equals v squared over r.",
     "Sau đó dùng a bằng v bình phương chia r."
    ],
    [
     "The answer is about eight point one nine metres per second squared.",
     "Kết quả khoảng 8,19 mét trên giây bình phương."
    ]
   ],
   "hoiGV": [
    [
     "Which force gives the satellite this acceleration?",
     "Lực nào gây ra gia tốc này cho vệ tinh?",
     "The Earth's gravitational force (lực hấp dẫn của Trái Đất)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Use your calculators.",
     "Làm theo cặp. Dùng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "orbit",
     "/ˈɔːbɪt/",
     "quỹ đạo"
    ],
    [
     "unit",
     "/ˈjuːnɪt/",
     "đơn vị"
    ],
    [
     "squared",
     "/skweəd/",
     "bình phương"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 2, bài 2 (vệ tinh r = 7 000 km, v = 7,57 km/s, đáp số ≈ 8,19 m/s²). Đã tính lại: 7570² = 57 304 900; chia 7·10⁶ = 8,186… ≈ 8,19 m/s²."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Gia tốc hướng tâm",
    "en": "Period 1 · Activity 2.2. Centripetal acceleration"
   },
   "tieu": {
    "vi": "Ví dụ 2 và 3: Mặt Trăng và kim phút đồng hồ",
    "en": "Examples 2 and 3: The Moon and the minute hand of a clock"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Tính gia tốc hướng tâm của Mặt Trăng khi quay quanh Trái Đất (coi là tròn đều). Khoảng cách từ Mặt Trăng đến tâm Trái Đất là 3,84·10⁸ m, chu kì quay là 27,2 ngày.",
         "en": "**Example 2.** Find the centripetal acceleration of the Moon round the Earth (take it as uniform circular motion). The Moon is 3.84 × 10⁸ m from the centre of the Earth. Its period is 27.2 days."
        }
       },
       {
        "ds": [
         {
          "vi": "T = 27,2 ngày = 27,2 · 86 400 s = 2 350 080 s.",
          "en": "T = 27.2 days = 27.2 × 86 400 s = 2 350 080 s."
         },
         {
          "vi": "ω = 2π / T ≈ 2,674·10⁻⁶ rad/s.",
          "en": "ω = 2π / T ≈ 2.674 × 10⁻⁶ rad/s."
         },
         {
          "vi": "a_ht = ω²·r = (2π/T)²·3,84·10⁸ ≈ **2,74·10⁻³ m/s²**.",
          "en": "a_ht = ω²·r = (2π/T)² × 3.84 × 10⁸ ≈ **2.74 × 10⁻³ m/s²**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 3.** Kim phút của một chiếc đồng hồ dài 8 cm. Tính gia tốc hướng tâm của đầu kim.",
         "en": "**Example 3.** The minute hand of a clock is 8 cm long. Find the centripetal acceleration of its tip."
        }
       },
       {
        "ds": [
         {
          "vi": "Kim phút quay hết 1 vòng trong 1 giờ: T = 3 600 s; r = 8 cm = 0,08 m.",
          "en": "The minute hand makes one turn in 1 hour: T = 3 600 s; r = 8 cm = 0.08 m."
         },
         {
          "vi": "ω = 2π / 3 600 ≈ 1,745·10⁻³ rad/s.",
          "en": "ω = 2π / 3 600 ≈ 1.745 × 10⁻³ rad/s."
         },
         {
          "vi": "a_ht = ω²·r ≈ (1,745·10⁻³)²·0,08 ≈ **2,44·10⁻⁷ m/s²**.",
          "en": "a_ht = ω²·r ≈ (1.745 × 10⁻³)² × 0.08 ≈ **2.44 × 10⁻⁷ m/s²**."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Vì sao gia tốc hướng tâm của đầu kim phút rất nhỏ?",
          "en": "Why is the centripetal acceleration of the tip of the minute hand so small?"
         },
         "chon": [
          {
           "vi": "Vì kim quay rất chậm (ω nhỏ) và r nhỏ",
           "en": "Because it turns very slowly (small ω) and r is small"
          },
          {
           "vi": "Vì kim phút không chuyển động tròn",
           "en": "Because the minute hand does not move in a circle"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "a_ht = ω²r với ω ≈ 1,7·10⁻³ rad/s và r = 0,08 m đều nhỏ.",
          "en": "a_ht = ω²r, and both ω ≈ 1.7 × 10⁻³ rad/s and r = 0.08 m are small."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Here we know the period, not the speed. So we find omega first: omega equals two pi over T.",
     "Ở đây ta biết chu kì, không biết tốc độ. Nên tìm ômêga trước: ômêga bằng hai pi chia T."
    ],
    [
     "Then a equals omega squared times r.",
     "Sau đó a bằng ômêga bình phương nhân r."
    ],
    [
     "Remember: change days and hours into seconds.",
     "Nhớ đổi ngày, giờ ra giây."
    ]
   ],
   "hoiGV": [
    [
     "How many seconds are there in one day?",
     "Một ngày có bao nhiêu giây?",
     "24 × 3 600 = 86 400 s."
    ],
    [
     "What is the period of the minute hand? And of the hour hand?",
     "Chu kì của kim phút là bao nhiêu? Của kim giờ?",
     "1 h = 3 600 s; 12 h = 43 200 s."
    ]
   ],
   "lenh": [
    [
     "Group A: the Moon. Group B: the clock. Then swap answers.",
     "Nhóm A làm bài Mặt Trăng, nhóm B làm bài đồng hồ, rồi đổi chéo kết quả."
    ]
   ],
   "tu": [
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "minute hand",
     "/ˈmɪnɪt hænd/",
     "kim phút"
    ],
    [
     "tip",
     "/tɪp/",
     "đầu (mũi)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 2, bài 3 (Mặt Trăng, đáp số 2,74·10⁻³ m/s²) và bài 4 (kim phút 8 cm, đáp số 2,44·10⁻⁷ m/s²). Đã tính lại bằng máy: T = 2 350 080 s; a = 2,7449·10⁻³ m/s²; kim phút a = 2,4369·10⁻⁷ m/s². Nếu thiếu giờ, ví dụ 3 giao về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Phiếu học tập 3: Công thức lực hướng tâm",
    "en": "Worksheet 3: The formula for centripetal force"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu 1: Từ định luật II Newton (F = m·a) và biểu thức gia tốc hướng tâm, viết biểu thức lực hướng tâm.",
      "en": "Question 1: Use Newton's second law (F = m·a) and the formula for centripetal acceleration. Write the formula for centripetal force."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**F_ht = m·a_ht = m·v² / r = m·ω²·r**",
       "en": "**F_ht = m·a_ht = m·v² / r = m·ω²·r**"
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Kí hiệu",
        "en": "Symbol"
       },
       {
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Đơn vị",
        "en": "Unit"
       }
      ],
      "hang": [
       [
        {
         "vi": "F_ht",
         "en": "F_ht"
        },
        {
         "vi": "lực hướng tâm",
         "en": "centripetal force"
        },
        {
         "vi": "N",
         "en": "N"
        }
       ],
       [
        {
         "vi": "a_ht",
         "en": "a_ht"
        },
        {
         "vi": "gia tốc hướng tâm",
         "en": "centripetal acceleration"
        },
        {
         "vi": "m/s²",
         "en": "m/s²"
        }
       ],
       [
        {
         "vi": "m",
         "en": "m"
        },
        {
         "vi": "khối lượng của vật",
         "en": "mass of the object"
        },
        {
         "vi": "kg",
         "en": "kg"
        }
       ],
       [
        {
         "vi": "r",
         "en": "r"
        },
        {
         "vi": "bán kính quỹ đạo tròn",
         "en": "radius of the circle"
        },
        {
         "vi": "m",
         "en": "m"
        }
       ],
       [
        {
         "vi": "v",
         "en": "v"
        },
        {
         "vi": "tốc độ (tốc độ dài)",
         "en": "speed (linear speed)"
        },
        {
         "vi": "m/s",
         "en": "m/s"
        }
       ],
       [
        {
         "vi": "ω",
         "en": "ω"
        },
        {
         "vi": "tốc độ góc",
         "en": "angular speed"
        },
        {
         "vi": "rad/s",
         "en": "rad/s"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật 0,5 kg chuyển động tròn đều, r = 0,5 m, ω = 4 rad/s. Lực hướng tâm bằng",
       "en": "A 0.5 kg object moves in uniform circular motion with r = 0.5 m and ω = 4 rad/s. The centripetal force is"
      },
      "chon": [
       {
        "vi": "1 N",
        "en": "1 N"
       },
       {
        "vi": "4 N",
        "en": "4 N"
       },
       {
        "vi": "8 N",
        "en": "8 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F_ht = m·ω²·r = 0,5 · 16 · 0,5 = 4 N.",
       "en": "F_ht = m·ω²·r = 0.5 × 16 × 0.5 = 4 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Newton's second law says F equals m a. Put in the centripetal acceleration.",
     "Định luật II Newton: F bằng m nhân a. Thay gia tốc hướng tâm vào."
    ],
    [
     "So the centripetal force equals m v squared over r, or m omega squared r.",
     "Vậy lực hướng tâm bằng m v bình phương chia r, hay m ômêga bình phương r."
    ],
    [
     "A heavier object or a faster object needs a bigger centripetal force.",
     "Vật nặng hơn hay nhanh hơn cần lực hướng tâm lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "If the mass doubles, what happens to F_ht?",
     "Nếu khối lượng tăng gấp đôi thì F_ht thế nào?",
     "It doubles (tăng gấp đôi)."
    ],
    [
     "If the radius doubles at the same speed v?",
     "Nếu bán kính tăng gấp đôi, giữ nguyên v?",
     "F_ht halves (giảm một nửa)."
    ]
   ],
   "lenh": [
    [
     "Write the formula and the units in your notebook.",
     "Ghi công thức và đơn vị vào vở."
    ]
   ],
   "tu": [
    [
     "Newton's second law",
     "/ˈnjuːtnz ˈsekənd lɔː/",
     "định luật II Newton"
    ],
    [
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "linear speed",
     "/ˈlɪniə spiːd/",
     "tốc độ dài"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “Phiếu học tập 3, câu 1” và “III. Công thức độ lớn lực hướng tâm” (bảng giải thích F_ht, a_ht, m, r, v, ω). Công thức dựng lại theo SGK. Hết tiết 1 ở slide này; giao: đọc trước các ví dụ lực hướng tâm trong SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Phiếu học tập 3, câu 2: Hợp lực đóng vai trò lực hướng tâm",
    "en": "Worksheet 3, Question 2: A resultant force as the centripetal force"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Một vật nhỏ treo vào sợi dây, quay tròn đều trong mặt phẳng ngang (con lắc nón, SGK Hình 32.4). Vẽ hợp lực của lực căng dây T⃗ và trọng lực P⃗, từ đó xác định lực hướng tâm.",
         "en": "A small object hangs on a string and moves in a horizontal circle (a conical pendulum, textbook Figure 32.4). Draw the resultant of the tension T⃗ and the weight P⃗. Then find the centripetal force."
        }
       },
       {
        "ds": [
         {
          "vi": "Vật chỉ chịu 2 lực thật: **P⃗** (thẳng đứng, hướng xuống) và **T⃗** (dọc theo dây).",
          "en": "Only two real forces act: **P⃗** (vertical, downwards) and **T⃗** (along the string)."
         },
         {
          "vi": "Dựng hình bình hành: hợp lực **F⃗_ht = P⃗ + T⃗** nằm ngang, hướng vào tâm O.",
          "en": "Draw a parallelogram: the resultant **F⃗_ht = P⃗ + T⃗** is horizontal and points to the centre O."
         },
         {
          "vi": "Từ hình: **F_ht = P·tan α = m·g·tan α**. Ví dụ m = 0,2 kg, α = 30°, g = 9,8 m/s² → F_ht ≈ 1,13 N.",
          "en": "From the diagram: **F_ht = P·tan α = m·g·tan α**. Example: m = 0.2 kg, α = 30°, g = 9.8 m/s² → F_ht ≈ 1.13 N."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai32/con-lac-non.svg",
        "w": 560,
        "h": 470,
        "alt": "Con lắc nón: dây lệch góc alpha so với phương thẳng đứng; trọng lực P, lực căng T, hợp lực F_ht nằm ngang hướng vào tâm O",
        "chu": {
         "vi": "Hợp lực của P⃗ và T⃗ đóng vai trò lực hướng tâm.",
         "en": "The resultant of P⃗ and T⃗ does the job of the centripetal force."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Here the object feels two forces: its weight and the tension.",
     "Ở đây vật chịu hai lực: trọng lực và lực căng."
    ],
    [
     "Neither force points to the centre. But their resultant does.",
     "Không lực nào hướng vào tâm. Nhưng hợp lực của chúng thì có."
    ],
    [
     "So the resultant force is the centripetal force.",
     "Vậy hợp lực chính là lực hướng tâm."
    ]
   ],
   "hoiGV": [
    [
     "Why do we not draw a third arrow called the centripetal force?",
     "Vì sao không vẽ mũi tên thứ ba tên là lực hướng tâm?",
     "It is the resultant of P and T, not a new force (nó là hợp lực của P và T)."
    ],
    [
     "If the object spins faster, does the angle α get bigger or smaller?",
     "Nếu vật quay nhanh hơn thì góc α lớn hơn hay nhỏ hơn?",
     "Bigger – it needs a bigger F_ht (lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Draw the parallelogram with a ruler.",
     "Dùng thước vẽ hình bình hành."
    ]
   ],
   "tu": [
    [
     "conical pendulum",
     "/ˈkɒnɪkl ˈpendjələm/",
     "con lắc nón"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lực"
    ],
    [
     "parallelogram",
     "/ˌpærəˈleləɡræm/",
     "hình bình hành"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 3, câu 2: Vẽ hợp lực của lực căng dây và trọng lực, từ đó xác định lực hướng tâm trong Hình 32.4”. Hình vẽ lại dạng con lắc nón (thầy/cô đối chiếu Hình 32.4 SGK). Ví dụ số do giáo viên thêm: 0,2·9,8·tan 30° = 1,1316 N ≈ 1,13 N."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Lực hướng tâm là hợp lực: mô phỏng đu quay và video thật",
    "en": "Centripetal force is a resultant force: a carousel simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mô hình đu quay dây văng – lực hướng tâm (Walter Fendt)",
          "en": "Model of a carousel – centripetal force (Walter Fendt)"
         },
         "url": "https://www.walter-fendt.de/html5/phen/carousel_en.htm",
         "nguon": "walter-fendt.de – Walter Fendt, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề “Model of a Carousel (Centripetal Force)”; hiển thị trọng lực, lực căng dây và hợp lực (lực hướng tâm)",
         "ds": [
          {
           "vi": "Chọn hiển thị lực (force vectors), bấm Pause: trọng lực màu đen, lực căng dây màu xanh, hợp lực màu đỏ.",
           "en": "Choose to show the force vectors and press Pause: the weight is black, the string force is blue, the net force is red."
          },
          {
           "vi": "Dự đoán: hợp lực hướng về đâu? → nằm ngang, hướng vào trục quay (giống con lắc nón slide 12).",
           "en": "Predict: where does the net force point? → Horizontally, towards the axis (like the conical pendulum on slide 12)."
          },
          {
           "vi": "Đổi chu kì quay nhỏ hơn (quay nhanh hơn), nhấn Enter: dây lệch nhiều hơn, mũi tên hợp lực dài hơn.",
           "en": "Make the period smaller (faster turning) and press Enter: the strings lean out more and the net force arrow gets longer."
          },
          {
           "vi": "Kết luận: lực hướng tâm không phải lực mới, đó là hợp lực của trọng lực và lực căng; F_ht = m·ω²·r tăng khi quay nhanh.",
           "en": "Conclude: the centripetal force is not a new force; it is the resultant of the weight and the tension; F_ht = m·ω²·r grows when it turns faster."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Quay nút cao su bằng sợi dây (thomaspalmerphysics)",
          "en": "A stopper whirled on a string (thomaspalmerphysics)"
         },
         "yt": "amVeCB7sJQI",
         "nguon": "YouTube – kênh thomaspalmerphysics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Demonstration of Centripetal Force - Stopper on a String - Algebra Based Physics”, tác giả thomaspalmerphysics",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: lực nào giữ nút cao su chuyển động tròn? (lực căng dây, hướng vào tâm).",
           "en": "Ask before watching: which force keeps the stopper moving in a circle? (the tension, towards the centre)."
          },
          {
           "vi": "Quan sát: muốn nút quay nhanh hơn trên cùng bán kính thì dây phải kéo mạnh hơn (F_ht = m·v²/r).",
           "en": "Observe: to turn the stopper faster on the same radius, the string must pull harder (F_ht = m·v²/r)."
          },
          {
           "vi": "So sánh với Phiếu học tập 1 (quay cục tẩy) và trả lời: buông dây thì nút bay theo hướng nào?",
           "en": "Compare with Worksheet 1 (the eraser) and answer: if you let go, which way does the stopper fly?"
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our ideas with a simulation and a real video.",
     "Hãy kiểm chứng điều đã học bằng một mô phỏng và một video thật."
    ],
    [
     "In the carousel, each seat feels two forces: its weight and the tension in the string.",
     "Trên đu quay, mỗi ghế chịu hai lực: trọng lực và lực căng dây."
    ],
    [
     "The red arrow is their resultant. It is horizontal and points to the axis. This is the centripetal force.",
     "Mũi tên đỏ là hợp lực của chúng. Nó nằm ngang, hướng vào trục quay. Đó là lực hướng tâm."
    ],
    [
     "In the video, the string pulls the stopper towards the centre. Faster turning needs a bigger pull.",
     "Trong video, dây kéo nút cao su về phía tâm. Quay nhanh hơn cần lực kéo lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "What colour is the net force, and where does it point?",
     "Hợp lực có màu gì, hướng về đâu?",
     "Red; horizontal, towards the axis (màu đỏ; nằm ngang, hướng vào trục quay)."
    ],
    [
     "What happens to the strings when the carousel turns faster? Why?",
     "Khi đu quay quay nhanh hơn, dây thay đổi thế nào? Vì sao?",
     "They lean out more; a bigger centripetal force is needed, F_ht = mg·tan α (dây lệch nhiều hơn vì cần lực hướng tâm lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Look at the red arrow. Tell your partner where it points.",
     "Nhìn mũi tên đỏ. Nói với bạn bên cạnh nó hướng về đâu."
    ]
   ],
   "tu": [
    [
     "carousel",
     "/ˌkærəˈsel/",
     "đu quay"
    ],
    [
     "net force",
     "/net fɔːs/",
     "hợp lực"
    ],
    [
     "stopper",
     "/ˈstɒpə(r)/",
     "nút cao su"
    ],
    [
     "axis",
     "/ˈæksɪs/",
     "trục quay"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng lực hướng tâm là hợp lực (Phụ lục I: định nghĩa, đặc điểm lực hướng tâm; nhận diện lực hướng tâm khi vật quay tròn; tác phong khoa học khi xử lí số liệu mô phỏng). Mô hình đu quay Walter Fendt chỉ mở tab mới; nhập số vào ô rồi nhấn Enter. Video mở ngay trên slide. Không có mạng: dùng hình con lắc nón slide 12 và hoạt động quay cục tẩy slide 6. Nếu thiếu giờ, chỉ chạy mô phỏng 3 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Lực nào đóng vai trò lực hướng tâm?",
    "en": "Which force does the job of the centripetal force?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Lực đóng vai trò lực hướng tâm",
        "en": "Force that does the job"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quay vật bằng dây trên mặt bàn ngang nhẵn",
         "en": "Whirling an object on a string on a smooth, flat table"
        },
        {
         "vi": "Lực căng dây: T = m·v²/r",
         "en": "Tension: T = m·v²/r"
        }
       ],
       [
        {
         "vi": "Vệ tinh, Mặt Trăng quay quanh Trái Đất",
         "en": "A satellite or the Moon round the Earth"
        },
        {
         "vi": "Lực hấp dẫn của Trái Đất",
         "en": "The Earth's gravitational force"
        }
       ],
       [
        {
         "vi": "Ô tô vào khúc cua trên đường nằm ngang",
         "en": "A car on a bend on a flat road"
        },
        {
         "vi": "Lực ma sát nghỉ giữa lốp và mặt đường",
         "en": "Static friction between the tyres and the road"
        }
       ],
       [
        {
         "vi": "Xe vào khúc cua có mặt đường nghiêng",
         "en": "A car on a banked bend"
        },
        {
         "vi": "Hợp lực của trọng lực và phản lực",
         "en": "The resultant of the weight and the normal force"
        }
       ],
       [
        {
         "vi": "Ô tô ở đỉnh cầu vồng lên",
         "en": "A car at the top of a humpback bridge"
        },
        {
         "vi": "Hợp lực P − N (hướng xuống, về tâm cầu)",
         "en": "The resultant P − N (downwards, towards the centre)"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chiếc xe máy chạy vòng tròn trên sân phẳng nằm ngang. Lực nào đóng vai trò lực hướng tâm?",
       "en": "A motorbike rides in a circle on a flat yard. Which force does the job of the centripetal force?"
      },
      "chon": [
       {
        "vi": "Trọng lực",
        "en": "The weight"
       },
       {
        "vi": "Lực ma sát nghỉ của mặt sân lên bánh xe",
        "en": "Static friction from the ground on the tyres"
       },
       {
        "vi": "Lực kéo của động cơ",
        "en": "The engine's driving force"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Trên mặt phẳng ngang, chỉ lực ma sát nghỉ (nằm ngang, hướng vào tâm) giữ xe trên đường tròn.",
       "en": "On a flat surface, only static friction (horizontal, towards the centre) keeps the bike on the circle."
      }
     }
    }
   ],
   "giang": [
    [
     "In each situation, ask: which real force points to the centre?",
     "Trong mỗi tình huống, hãy hỏi: lực thật nào hướng vào tâm?"
    ],
    [
     "Sometimes it is one force. Sometimes it is the resultant of two forces.",
     "Có khi là một lực. Có khi là hợp lực của hai lực."
    ]
   ],
   "hoiGV": [
    [
     "On an icy road, why is it hard to turn a car?",
     "Trên đường đóng băng, vì sao khó lái xe vào cua?",
     "Friction is too small to be the centripetal force (ma sát quá nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Cover the right column and guess the force.",
     "Che cột bên phải và đoán lực."
    ]
   ],
   "tu": [
    [
     "static friction",
     "/ˈstætɪk ˈfrɪkʃn/",
     "lực ma sát nghỉ"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực (vuông góc)"
    ],
    [
     "humpback bridge",
     "/ˈhʌmpbæk brɪdʒ/",
     "cầu vồng lên"
    ]
   ],
   "meo": "Tổng hợp theo SGK và trang bài học vl10-b32 (quay vật bằng dây, xe vào cua, vệ tinh, cầu vồng lên, đường nghiêng). Phụ lục I yêu cầu “nhận diện được lực hướng tâm trong các ví dụ thực tế” – cho học sinh tự điền cột phải trước khi hiện đáp án."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Phiếu học tập 4: Ô tô vào khúc cua trên đường nằm ngang",
    "en": "Worksheet 4: A car on a bend on a flat road"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Quan sát xe chuyển động theo đường vòng cung trên mặt đường nằm ngang.",
         "en": "Look at a car going round a curve on a flat road."
        }
       },
       {
        "ds": [
         {
          "vi": "**a) Các lực tác dụng:** trọng lực P⃗ (Trái Đất tác dụng), phản lực N⃗ (mặt đường tác dụng), lực ma sát nghỉ F⃗_msn giữa bánh xe và mặt đường.",
          "en": "**a) The forces:** the weight P⃗ (from the Earth), the normal force N⃗ (from the road), and static friction F⃗_msn between the tyres and the road."
         },
         {
          "vi": "**b)** P⃗ và N⃗ cân bằng nhau → **lực ma sát nghỉ** đóng vai trò lực hướng tâm: F_msn = m·v²/r.",
          "en": "**b)** P⃗ and N⃗ balance → **static friction** does the job of the centripetal force: F_msn = m·v²/r."
         },
         {
          "vi": "Ma sát nghỉ có giới hạn: F_msn ≤ μ·m·g → xe không trượt khi **v ≤ √(μ·g·r)**.",
          "en": "Static friction has a limit: F_msn ≤ μ·m·g → the car does not skid if **v ≤ √(μ·g·r)**."
         },
         {
          "vi": "**c)** Tài xế cần **giảm tốc độ** trước khi vào cua; đường trơn (μ nhỏ), cua gấp (r nhỏ) càng phải đi chậm.",
          "en": "**c)** The driver must **slow down** before the bend – even more on a slippery road (small μ) or a sharp bend (small r)."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai32/xe-vao-cua.svg",
        "w": 800,
        "h": 420,
        "alt": "Nhìn từ phía sau xe: a) đường ngang, trọng lực P, phản lực N, ma sát nghỉ hướng vào tâm cua; b) đường nghiêng góc alpha, hợp lực P và N nằm ngang hướng vào tâm",
        "chu": {
         "vi": "a) Đường ngang: ma sát nghỉ là lực hướng tâm. b) Đường nghiêng: hợp lực P⃗ + N⃗ hướng vào tâm.",
         "en": "a) Flat road: static friction is the centripetal force. b) Banked road: P⃗ + N⃗ points to the centre."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "On a flat road, the weight and the normal force cancel out.",
     "Trên đường ngang, trọng lực và phản lực triệt tiêu nhau."
    ],
    [
     "Only static friction points to the centre of the bend.",
     "Chỉ có lực ma sát nghỉ hướng vào tâm khúc cua."
    ],
    [
     "Friction has a limit. If the car is too fast, the friction is not enough and the car skids off the road.",
     "Ma sát có giới hạn. Xe quá nhanh thì ma sát không đủ và xe trượt ra khỏi đường."
    ]
   ],
   "hoiGV": [
    [
     "Why is a wet road more dangerous on a bend?",
     "Vì sao đường ướt nguy hiểm hơn ở khúc cua?",
     "μ is smaller, so the safe speed √(μgr) is lower (μ nhỏ, tốc độ an toàn thấp hơn)."
    ],
    [
     "Does the safe speed depend on the mass of the car?",
     "Tốc độ an toàn có phụ thuộc khối lượng xe không?",
     "No – m cancels out (không, m bị triệt tiêu)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Fill in Worksheet 4.",
     "Làm nhóm bốn bạn. Hoàn thành phiếu học tập 4."
    ]
   ],
   "tu": [
    [
     "skid",
     "/skɪd/",
     "trượt bánh"
    ],
    [
     "slippery",
     "/ˈslɪpəri/",
     "trơn trượt"
    ],
    [
     "slow down",
     "/sləʊ daʊn/",
     "giảm tốc độ"
    ],
    [
     "tyre",
     "/ˈtaɪə(r)/",
     "lốp xe"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 4” (a. phân tích lực; b. lực ma sát nghỉ đóng vai trò lực hướng tâm; c. tài xế cần giảm tốc độ) và slide “Hình ảnh tai nạn khi xe đi với tốc độ cao ở những đoạn đường vòng” (không đưa ảnh tai nạn lên trang; thầy/cô có thể kể một tin thời sự địa phương). Điều kiện v ≤ √(μgr) theo trang bài học vl10-b32."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Ví dụ 4: Tốc độ an toàn ở khúc cua",
    "en": "Example 4: The safe speed on a bend"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ô tô khối lượng 1 000 kg vào khúc cua bán kính 50 m trên đường nằm ngang. Hệ số ma sát nghỉ giữa lốp và mặt đường là 0,5; lấy g = 10 m/s². a) Xe chạy 36 km/h: lực ma sát nghỉ bằng bao nhiêu? b) Tốc độ lớn nhất để xe không trượt?",
      "en": "A 1 000 kg car goes round a bend of radius 50 m on a flat road. The coefficient of static friction is 0.5; take g = 10 m/s². a) At 36 km/h, what is the static friction? b) What is the highest speed without skidding?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) v = 36 km/h = 10 m/s. F_msn = m·v²/r = 1 000 · 10² / 50 = **2 000 N** < μ·m·g = 0,5 · 1 000 · 10 = 5 000 N → xe không trượt.",
       "en": "a) v = 36 km/h = 10 m/s. F_msn = m·v²/r = 1 000 × 10² ÷ 50 = **2 000 N** < μ·m·g = 0.5 × 1 000 × 10 = 5 000 N → no skidding."
      },
      {
       "vi": "b) m·v²/r ≤ μ·m·g → v_max = √(μ·g·r) = √(0,5 · 10 · 50) = √250 ≈ **15,8 m/s ≈ 56,9 km/h**.",
       "en": "b) m·v²/r ≤ μ·m·g → v_max = √(μ·g·r) = √(0.5 × 10 × 50) = √250 ≈ **15.8 m/s ≈ 56.9 km/h**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trời mưa, hệ số ma sát giảm còn 0,25. Tốc độ lớn nhất ở khúc cua trên là khoảng",
       "en": "It rains and the coefficient of friction falls to 0.25. The highest safe speed on the same bend is about"
      },
      "chon": [
       {
        "vi": "11,2 m/s (≈ 40 km/h)",
        "en": "11.2 m/s (≈ 40 km/h)"
       },
       {
        "vi": "7,9 m/s (≈ 28 km/h)",
        "en": "7.9 m/s (≈ 28 km/h)"
       },
       {
        "vi": "15,8 m/s (≈ 57 km/h)",
        "en": "15.8 m/s (≈ 57 km/h)"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v_max = √(0,25 · 10 · 50) = √125 ≈ 11,2 m/s ≈ 40,2 km/h.",
       "en": "v_max = √(0.25 × 10 × 50) = √125 ≈ 11.2 m/s ≈ 40.2 km/h."
      }
     }
    }
   ],
   "giang": [
    [
     "First, change thirty-six kilometres per hour into ten metres per second.",
     "Trước hết, đổi 36 km/h thành 10 m/s."
    ],
    [
     "The friction needed is two thousand newtons. The road can give up to five thousand newtons. So the car is safe.",
     "Ma sát cần là 2 000 N. Mặt đường cho tối đa 5 000 N. Vậy xe an toàn."
    ],
    [
     "The highest safe speed is about fifty-seven kilometres per hour.",
     "Tốc độ an toàn lớn nhất khoảng 57 km/h."
    ]
   ],
   "hoiGV": [
    [
     "If μ falls to half, does the safe speed fall to half?",
     "Nếu μ giảm một nửa thì tốc độ an toàn có giảm một nửa không?",
     "No – it falls by √2 ≈ 1.41 times (giảm √2 lần)."
    ]
   ],
   "lenh": [
    [
     "Check your answer with your partner.",
     "Kiểm tra đáp án với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "coefficient of friction",
     "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/",
     "hệ số ma sát"
    ],
    [
     "maximum speed",
     "/ˈmæksɪməm spiːd/",
     "tốc độ lớn nhất"
    ]
   ],
   "meo": "Ví dụ lấy từ trang bài học vl10-b32 (Ví dụ 2), phục vụ yêu cầu “phân tích bài toán thực tế nâng cao như xe vào cua” của Phụ lục I. Đã tính lại: √250 = 15,811 m/s = 56,92 km/h; √125 = 11,180 m/s = 40,25 km/h."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Vì sao tay đua nghiêng xe? Vì sao mặt đường ở khúc cua làm nghiêng?",
    "en": "Why do racers lean? Why are bends banked?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tay đua nghiêng xe về phía tâm khúc cua**: lực ma sát nghỉ của mặt đường hướng vào tâm, đóng vai trò lực hướng tâm; nghiêng xe giúp xe giữ thăng bằng, qua cua an toàn, không bị lật ra ngoài.",
       "en": "**Racers lean towards the centre of the bend**: static friction from the road points to the centre and does the job of the centripetal force; leaning keeps the bike balanced, so it goes round safely without tipping outwards."
      },
      {
       "vi": "**Người và xe đều nghiêng vào trong** lòng khúc cua vì cùng cần lực hướng tâm hướng vào trong.",
       "en": "**The rider and the bike both lean inwards**, because both need a centripetal force towards the inside of the bend."
      },
      {
       "vi": "**Mặt đường nghiêng về phía tâm** (đường đua, đường cao tốc, đường sắt): hợp lực P⃗ + N⃗ nằm ngang, hướng vào tâm. Không cần ma sát khi **tan α = v² / (g·r)**.",
       "en": "**Banked roads** (race tracks, motorways, railways): P⃗ + N⃗ is horizontal and points to the centre. No friction is needed when **tan α = v² / (g·r)**."
      },
      {
       "vi": "Ví dụ: cua r = 200 m, thiết kế cho v = 72 km/h = 20 m/s, g = 9,8 m/s² → tan α = 400 / 1 960 ≈ 0,204 → α ≈ 11,5°.",
       "en": "Example: a bend with r = 200 m, designed for v = 72 km/h = 20 m/s, g = 9.8 m/s² → tan α = 400 ÷ 1 960 ≈ 0.204 → α ≈ 11.5°."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tay đua mô tô vào cua phải nghiêng xe về phía nào?",
       "en": "Which way must a motorbike racer lean on a bend?"
      },
      "chon": [
       {
        "vi": "Về phía tâm khúc cua (vào trong)",
        "en": "Towards the centre of the bend (inwards)"
       },
       {
        "vi": "Ra phía ngoài khúc cua",
        "en": "Away from the centre (outwards)"
       },
       {
        "vi": "Không cần nghiêng",
        "en": "No need to lean"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nghiêng vào trong để hợp lực hướng vào tâm, đóng vai trò lực hướng tâm.",
       "en": "Lean inwards so that the resultant force points to the centre and does the job of the centripetal force."
      }
     }
    }
   ],
   "giang": [
    [
     "Racers always lean into the bend, towards the centre.",
     "Tay đua luôn nghiêng vào trong khúc cua, về phía tâm."
    ],
    [
     "Engineers also tilt the road on a bend. Then the normal force helps to push the car towards the centre.",
     "Kĩ sư cũng làm nghiêng mặt đường ở khúc cua. Khi đó phản lực giúp đẩy xe về phía tâm."
    ]
   ],
   "hoiGV": [
    [
     "On a banked bend, which side of the road is higher: the inside or the outside?",
     "Ở khúc cua nghiêng, phía nào của mặt đường cao hơn: phía trong hay phía ngoài?",
     "The outside is higher (phía ngoài cao hơn)."
    ]
   ],
   "lenh": [
    [
     "Show me with your hand how the road is tilted.",
     "Dùng bàn tay minh hoạ mặt đường nghiêng."
    ]
   ],
   "tu": [
    [
     "lean",
     "/liːn/",
     "nghiêng (người, xe)"
    ],
    [
     "banked bend",
     "/bæŋkt bend/",
     "khúc cua có mặt đường nghiêng"
    ],
    [
     "tilt",
     "/tɪlt/",
     "làm nghiêng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Vì sao các tay đua xe khi đi qua đoạn đường vòng cung luôn nghiêng xe và nghiêng về phía nào?” (đáp án: nghiêng về phía tâm cong) và “Tại sao khi vào khúc cua cả xe và người đều phải nghiêng về phía trong lòng khúc cua?”. Công thức tan α = v²/(gr) theo trang bài học vl10-b32; ví dụ số do giáo viên thêm, đã tính lại: arctan(0,2041) = 11,53°."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức độ lớn lực hướng tâm",
    "en": "Period 2 · Activity 2.3. The formula for centripetal force"
   },
   "tieu": {
    "vi": "Vì sao nhiều cây cầu được làm cong vồng lên ở giữa?",
    "en": "Why do many bridges curve upwards in the middle?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b32-xe-qua-cau.svg",
        "w": 520,
        "h": 400,
        "alt": "Ô tô ở đỉnh cầu vồng lên: trọng lực P hướng xuống, phản lực N hướng lên, gia tốc hướng tâm hướng xuống về tâm cầu",
        "chu": {
         "vi": "Ở đỉnh cầu: P − N = m·v²/r.",
         "en": "At the top of the bridge: P − N = m·v²/r."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Ví dụ 5: ô tô 1 200 kg qua đỉnh cầu vồng lên bán kính 50 m với v = 36 km/h = 10 m/s; g = 10 m/s².",
          "en": "Example 5: a 1 200 kg car crosses the top of a humpback bridge of radius 50 m at v = 36 km/h = 10 m/s; g = 10 m/s²."
         },
         {
          "vi": "N = m·(g − v²/r) = 1 200 · (10 − 100/50) = **9 600 N** < P = 12 000 N.",
          "en": "N = m·(g − v²/r) = 1 200 × (10 − 100 ÷ 50) = **9 600 N** < P = 12 000 N."
         },
         {
          "vi": "→ Áp lực của xe lên cầu cong vồng **nhỏ hơn** trọng lượng xe, cầu chịu lực ít hơn. (Cầu võng xuống thì ngược lại: N = m·(g + v²/r) > P.)",
          "en": "→ The car presses on a humpback bridge **less** than its weight, so the bridge carries a smaller load. (On a dipped bridge it is the opposite: N = m·(g + v²/r) > P.)"
         },
         {
          "vi": "Chú ý: N = 0 khi v = √(g·r) = √500 ≈ 22,4 m/s ≈ 80,5 km/h – xe có thể bị nảy khỏi mặt cầu. Không chạy nhanh qua cầu!",
          "en": "Warning: N = 0 when v = √(g·r) = √500 ≈ 22.4 m/s ≈ 80.5 km/h – the car can lift off the bridge. Never cross a bridge fast!"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "At the top of the bridge, the centre of the circle is below the car.",
     "Ở đỉnh cầu, tâm đường tròn nằm phía dưới xe."
    ],
    [
     "So the resultant force, P minus N, points down. The normal force is smaller than the weight.",
     "Nên hợp lực P trừ N hướng xuống. Phản lực nhỏ hơn trọng lượng."
    ],
    [
     "The car presses less on the bridge.",
     "Xe đè lên cầu ít hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why do you feel lighter when a bus goes fast over a hump?",
     "Vì sao em thấy người nhẹ đi khi xe buýt chạy nhanh qua chỗ gồ lên?",
     "N becomes smaller than mg (phản lực nhỏ hơn trọng lượng)."
    ]
   ],
   "lenh": [
    [
     "Find N yourself before you look at the answer.",
     "Tự tính N trước khi xem đáp án."
    ]
   ],
   "tu": [
    [
     "humpback bridge",
     "/ˈhʌmpbæk brɪdʒ/",
     "cầu vồng lên"
    ],
    [
     "load",
     "/ləʊd/",
     "tải trọng"
    ],
    [
     "press",
     "/pres/",
     "đè, ép"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, câu hỏi “Tại sao nhiều cây cầu được thiết kế cong dần lên ở điểm giữa cầu?”. Ví dụ số và hình lấy từ trang bài học vl10-b32 (Ví dụ 3), đã tính lại: N = 1200·(10 − 2) = 9 600 N; √500 = 22,36 m/s = 80,5 km/h. Có thể nói thêm: cầu vồng còn giúp thoát nước và cho tàu thuyền qua lại."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Bảng tính lực hướng tâm theo tốc độ và bán kính",
    "en": "Activity: A spreadsheet of centripetal force against speed and radius"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Mở bảng tính: cột A tốc độ v (m/s), cột B bán kính r (m), cột C lực hướng tâm cần có của xe 1 000 kg: `=1000*A2^2/B2`. **[1.3.NC1b]**",
          "en": "Open a spreadsheet: column A speed v (m/s), column B radius r (m), column C the centripetal force a 1 000 kg car needs: `=1000*A2^2/B2`. **[1.3.NC1b]**"
         },
         {
          "vi": "Cột D so sánh với lực ma sát nghỉ lớn nhất μmg = 0,5 · 1 000 · 10 = 5 000 N: `=IF(C2<=5000,\"An toàn\",\"Trượt\")`.",
          "en": "Column D compares it with the maximum static friction μmg = 0.5 × 1 000 × 10 = 5 000 N: `=IF(C2<=5000,\"Safe\",\"Skid\")`."
         },
         {
          "vi": "Vẽ biểu đồ F_ht theo v (giữ r) và F_ht theo r (giữ v); hoặc kiểm chứng bằng một phần mềm mô phỏng chuyển động tròn. Nhận xét: F_ht tỉ lệ với v², tỉ lệ nghịch với r. **[5.2.NC1b]**",
          "en": "Draw charts of F_ht against v (fixed r) and F_ht against r (fixed v), or check with a circular-motion simulation. Conclusion: F_ht is proportional to v² and inversely proportional to r. **[5.2.NC1b]**"
         },
         {
          "vi": "Làm infographic “Qua cua an toàn” (công thức, bảng, 3 lời khuyên), đăng lên nhóm lớp trên nền tảng số. **[2.2.NC1a]**",
          "en": "Make an infographic “Safe on bends” (the formula, the table, three tips) and post it on the class's online group. **[2.2.NC1a]**"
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
           "vi": "v (m/s)",
           "en": "v (m/s)"
          },
          {
           "vi": "r (m)",
           "en": "r (m)"
          },
          {
           "vi": "F_ht (N)",
           "en": "F_ht (N)"
          },
          {
           "vi": "Kết luận",
           "en": "Result"
          }
         ],
         "hang": [
          [
           {
            "vi": "10",
            "en": "10"
           },
           {
            "vi": "50",
            "en": "50"
           },
           {
            "vi": "2 000",
            "en": "2 000"
           },
           {
            "vi": "an toàn",
            "en": "safe"
           }
          ],
          [
           {
            "vi": "15",
            "en": "15"
           },
           {
            "vi": "50",
            "en": "50"
           },
           {
            "vi": "4 500",
            "en": "4 500"
           },
           {
            "vi": "an toàn",
            "en": "safe"
           }
          ],
          [
           {
            "vi": "20",
            "en": "20"
           },
           {
            "vi": "50",
            "en": "50"
           },
           {
            "vi": "8 000",
            "en": "8 000"
           },
           {
            "vi": "trượt",
            "en": "skid"
           }
          ],
          [
           {
            "vi": "15",
            "en": "15"
           },
           {
            "vi": "25",
            "en": "25"
           },
           {
            "vi": "9 000",
            "en": "9 000"
           },
           {
            "vi": "trượt",
            "en": "skid"
           }
          ],
          [
           {
            "vi": "15",
            "en": "15"
           },
           {
            "vi": "100",
            "en": "100"
           },
           {
            "vi": "2 250",
            "en": "2 250"
           },
           {
            "vi": "an toàn",
            "en": "safe"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ (xe 1 000 kg, μ = 0,5, g = 10 m/s²).",
         "en": "Sample data (a 1 000 kg car, μ = 0.5, g = 10 m/s²)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's use a spreadsheet to see how the centripetal force changes.",
     "Cùng dùng bảng tính để xem lực hướng tâm thay đổi thế nào."
    ],
    [
     "When the speed doubles from ten to twenty, the force becomes four times bigger.",
     "Khi tốc độ tăng gấp đôi từ 10 lên 20, lực tăng gấp bốn."
    ],
    [
     "When the radius halves, the force doubles.",
     "Khi bán kính giảm một nửa, lực tăng gấp đôi."
    ]
   ],
   "hoiGV": [
    [
     "Compare rows one and three. What happens to F_ht?",
     "So sánh hàng 1 và hàng 3. F_ht thay đổi thế nào?",
     "v × 2 → F_ht × 4 (2 000 → 8 000 N)."
    ],
    [
     "Which is more dangerous: going faster or a sharper bend?",
     "Điều gì nguy hiểm hơn: đi nhanh hơn hay cua gấp hơn?",
     "Going faster – F_ht depends on v² (đi nhanh, vì F tỉ lệ v²)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Save your file with your group's name.",
     "Làm theo nhóm. Lưu tệp bằng tên nhóm."
    ],
    [
     "Post your infographic on the class group before Friday.",
     "Đăng infographic lên nhóm lớp trước thứ Sáu."
    ]
   ],
   "tu": [
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "inversely proportional",
     "/ɪnˌvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ],
    [
     "chart",
     "/tʃɑːt/",
     "biểu đồ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp. — Hoạt động theo năng lực số của Phụ lục I/III (1.3.NC1b: sắp xếp dữ liệu lực hướng tâm theo tốc độ và bán kính; 5.2.NC1b: công cụ số phân tích xe vào cua; 2.2.NC1a: chia sẻ infographic về an toàn ở đường cong). Không có máy tính: học sinh tính 5 hàng bằng máy tính cầm tay, vẽ đồ thị trên giấy. Trên lớp làm mẫu 4 phút; infographic giao nhóm làm ở nhà. Máy cài tiếng Việt dùng dấu ; trong công thức bảng tính. Đã tính lại: 1000·v²/r cho 5 hàng."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI điều khiển tốc độ xe tự hành ở khúc cua",
    "en": "AI controls the speed of a self-driving car on a bend"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Cảm biến (đầu vào):** bản đồ, camera → bán kính cua r; cảm biến mưa, độ bám đường → hệ số ma sát μ; tốc kế → v.",
          "en": "**Sensors (input):** maps and cameras → radius r; rain and grip sensors → coefficient of friction μ; speedometer → v."
         },
         {
          "vi": "**Xử lí:** tính v_max = √(μ·g·r), nhân hệ số an toàn (ví dụ 0,8), so với v, phân tích rủi ro.",
          "en": "**Processing:** find v_max = √(μ·g·r), multiply by a safety factor (for example 0.8), compare with v, and judge the risk."
         },
         {
          "vi": "**Hành động (đầu ra):** giảm tốc trước khúc cua, cảnh báo người lái.",
          "en": "**Action (output):** slow down before the bend and warn the driver."
         }
        ],
        "so": true
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "Kiểm thử (r = 50 m)",
           "en": "Test (r = 50 m)"
          },
          {
           "vi": "v_max",
           "en": "v_max"
          },
          {
           "vi": "× 0,8",
           "en": "× 0.8"
          }
         ],
         "hang": [
          [
           {
            "vi": "Đường khô, μ = 0,5",
            "en": "Dry road, μ = 0.5"
           },
           {
            "vi": "15,8 m/s ≈ 57 km/h",
            "en": "15.8 m/s ≈ 57 km/h"
           },
           {
            "vi": "≈ 45 km/h",
            "en": "≈ 45 km/h"
           }
          ],
          [
           {
            "vi": "Đường ướt, μ = 0,25",
            "en": "Wet road, μ = 0.25"
           },
           {
            "vi": "11,2 m/s ≈ 40 km/h",
            "en": "11.2 m/s ≈ 40 km/h"
           },
           {
            "vi": "≈ 32 km/h",
            "en": "≈ 32 km/h"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Một trợ lí AI trả lời (mẫu do giáo viên soạn): “Bán kính cua tăng gấp đôi thì tốc độ an toàn cũng tăng gấp đôi.” **[NLd]**",
         "en": "An AI assistant says (a sample written by the teacher): “If the radius of the bend doubles, the safe speed also doubles.” **[NLd]**"
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Câu trả lời của AI đúng không?",
          "en": "Is the AI right?"
         },
         "chon": [
          {
           "vi": "Sai: v_max tỉ lệ với √r, chỉ tăng √2 ≈ 1,41 lần",
           "en": "No: v_max is proportional to √r, so it rises only √2 ≈ 1.41 times"
          },
          {
           "vi": "Đúng: v_max tỉ lệ với r",
           "en": "Yes: v_max is proportional to r"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "v_max = √(μgr): r × 2 → v_max × √2. Ví dụ r = 50 m → 15,8 m/s; r = 100 m → 22,4 m/s.",
          "en": "v_max = √(μgr): r × 2 → v_max × √2. Example: r = 50 m → 15.8 m/s; r = 100 m → 22.4 m/s."
         }
        }
       },
       {
        "p": {
         "vi": "**Thảo luận [NLb]:** người lái luôn sẵn sàng giành lại quyền điều khiển; khi cảm biến không chắc chắn thì AI phải chọn đi chậm; nhà thiết kế và người vận hành chịu trách nhiệm, hệ thống phải lưu lại quyết định để kiểm tra.",
         "en": "**Discuss [NLb]:** the driver must always be ready to take control; when the sensors are not sure, the AI must choose to go slower; designers and operators are responsible, and the system must record its decisions for checking."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A self-driving car uses sensors to find the radius of the bend and the grip of the road.",
     "Xe tự hành dùng cảm biến để biết bán kính cua và độ bám của mặt đường."
    ],
    [
     "Then it uses physics: v max equals the square root of mu g r.",
     "Sau đó nó dùng vật lí: v max bằng căn của μ g r."
    ],
    [
     "AI can make mistakes. People must check it and stay responsible.",
     "AI có thể sai. Con người phải kiểm tra và chịu trách nhiệm."
    ]
   ],
   "hoiGV": [
    [
     "Why do engineers use a safety factor of 0.8 and not 1?",
     "Vì sao kĩ sư dùng hệ số an toàn 0,8 mà không dùng 1?",
     "Sensors have errors; roads change; we keep a safety margin (cảm biến có sai số, để dư an toàn)."
    ],
    [
     "Write one safety rule for people who design self-driving cars.",
     "Viết một quy tắc an toàn cho người thiết kế xe tự hành.",
     "Free answer, e.g. test the system in rain before use (học sinh tự đề xuất)."
    ]
   ],
   "lenh": [
    [
     "Find the mistake in the AI answer.",
     "Tìm lỗi sai trong câu trả lời của AI."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "safety factor",
     "/ˈseɪfti ˈfæktə(r)/",
     "hệ số an toàn"
    ],
    [
     "responsible",
     "/rɪˈspɒnsəbl/",
     "có trách nhiệm"
    ],
    [
     "take control",
     "/teɪk kənˈtrəʊl/",
     "giành quyền điều khiển"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (AI phân tích rủi ro, điều khiển lực hướng tâm cho phương tiện thông minh ở khúc cua) và khung 3439: NLd (kiểm thử, điều chỉnh tham số v, r trong hệ thống mô phỏng – bảng kiểm thử), NLb (quy tắc an toàn, trách nhiệm của con người). Câu trả lời “AI” là mẫu do giáo viên soạn có cài lỗi – không cần mạng. Hệ số an toàn 0,8 là giả thiết minh hoạ. Đã tính lại: 0,8·15,81 = 12,65 m/s = 45,5 km/h; 0,8·11,18 = 8,94 m/s = 32,2 km/h; √(0,5·10·100) = 22,36 m/s."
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
         "vi": "Vật chuyển động tròn đều, r = 2 m, v = 4 m/s. Gia tốc hướng tâm là",
         "en": "An object moves in a circle with r = 2 m and v = 4 m/s. Its centripetal acceleration is"
        },
        "chon": [
         "8 m/s²",
         "2 m/s²",
         "32 m/s²",
         "0,5 m/s² / 0.5 m/s²"
        ],
        "dung": 0,
        "dap": {
         "vi": "a_ht = v²/r = 16/2 = 8 m/s².",
         "en": "a_ht = v²/r = 16 ÷ 2 = 8 m/s²."
        }
       },
       {
        "cau": {
         "vi": "Giữ nguyên r, tăng tốc độ lên gấp đôi thì lực hướng tâm",
         "en": "Keep r the same and double the speed. The centripetal force"
        },
        "chon": [
         "tăng 2 lần / × 2",
         "tăng 4 lần / × 4",
         "giảm 2 lần / ÷ 2",
         "không đổi / unchanged"
        ],
        "dung": 1,
        "dap": {
         "vi": "F_ht = mv²/r tỉ lệ với v².",
         "en": "F_ht = mv²/r is proportional to v²."
        }
       },
       {
        "cau": {
         "vi": "Ô tô vào cua trên đường nằm ngang. Lực nào đóng vai trò lực hướng tâm?",
         "en": "A car goes round a bend on a flat road. Which force is the centripetal force?"
        },
        "chon": [
         "trọng lực / weight",
         "phản lực / normal force",
         "ma sát nghỉ / static friction",
         "lực kéo / driving force"
        ],
        "dung": 2,
        "dap": {
         "vi": "Lực ma sát nghỉ giữa lốp và mặt đường, hướng vào tâm cua.",
         "en": "Static friction between the tyres and the road, towards the centre of the bend."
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
         "vi": "Vật 0,2 kg buộc vào dây dài 0,5 m, quay tròn đều trên mặt bàn ngang nhẵn với tần số 2 vòng/s. Tính lực căng dây.",
         "en": "A 0.2 kg object on a 0.5 m string moves in a circle on a smooth, flat table at 2 turns per second. Find the tension."
        },
        "dap": {
         "vi": "ω = 2πf = 4π ≈ 12,57 rad/s; a_ht = ω²r = 8π² ≈ 79 m/s²; T = m·a_ht ≈ 15,8 N.",
         "en": "ω = 2πf = 4π ≈ 12.57 rad/s; a_ht = ω²r = 8π² ≈ 79 m/s²; T = m·a_ht ≈ 15.8 N."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: F_ht = m·v²/r",
         "en": "Read aloud in English: F_ht = m·v²/r"
        },
        "dap": {
         "vi": "“The centripetal force equals m v squared over r.”",
         "en": "“The centripetal force equals m v squared over r.”"
        }
       },
       {
        "cau": {
         "vi": "Khúc cua r = 100 m, μ = 0,4, g = 10 m/s². Tốc độ lớn nhất để xe không trượt là",
         "en": "A bend has r = 100 m, μ = 0.4, g = 10 m/s². The highest speed without skidding is"
        },
        "chon": [
         "20 m/s",
         "40 m/s",
         "10 m/s",
         "400 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v_max = √(μgr) = √400 = 20 m/s = 72 km/h.",
         "en": "v_max = √(μgr) = √400 = 20 m/s = 72 km/h."
        }
       },
       {
        "cau": {
         "vi": "Đang quay cục tẩy bằng dây thì dây đứt. Cục tẩy bay theo hướng nào?",
         "en": "You are whirling an eraser and the string breaks. Which way does the eraser fly?"
        },
        "dap": {
         "vi": "Theo phương tiếp tuyến với quỹ đạo, theo hướng vận tốc lúc dây đứt.",
         "en": "Along the tangent to the circle, in the direction of its velocity when the string breaks."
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
    ],
    [
     "One box is a lucky box. Good luck!",
     "Có một hộp may mắn. Chúc các em may mắn!"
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
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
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
   "meo": "Hộp 1, 2 và hộp 5 lấy từ câu tự kiểm tra và ví dụ của trang bài học vl10-b32; hộp 8 theo Phiếu học tập 1 của PowerPoint. Đã tính lại mọi đáp số: a = (4π)²·0,5 = 78,96 m/s², T = 0,2·78,96 = 15,79 N; √(0,4·10·100) = 20 m/s. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”. Rà soát 13/12/2026: còn 4 phút – mở khoảng 6 hộp, ưu tiên hộp 1, 3, 5, 6."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: an toàn khi vào cua",
    "en": "Period 2 · Activity 4. Application: safety on bends"
   },
   "tieu": {
    "vi": "Vận dụng: Hiện tượng li tâm và an toàn ở khúc cua",
    "en": "Real life: The centrifugal effect and safety on bends"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Máy giặt khi vắt:** lồng quay rất nhanh; lực bám giữa nước và vải không đủ làm lực hướng tâm → nước văng ra theo phương tiếp tuyến qua lỗ lồng. Ví dụ lồng r = 0,25 m quay 1 200 vòng/phút: a_ht = ω²r ≈ 3 950 m/s² (khoảng 400 lần g) – số liệu minh hoạ.",
       "en": "**A washing machine on spin:** the drum spins very fast; the grip between water and cloth is not enough to be the centripetal force → the water flies off along the tangent through the holes. Example: r = 0.25 m at 1 200 turns per minute: a_ht = ω²r ≈ 3 950 m/s² (about 400 times g) – sample data."
      },
      {
       "vi": "**Máy li tâm** trong phòng thí nghiệm, y tế: tách các chất có khối lượng riêng khác nhau (tách huyết tương khỏi tế bào máu).",
       "en": "**Centrifuges** in labs and hospitals separate substances with different densities (plasma from blood cells)."
      },
      {
       "vi": "**An toàn giao thông ở khúc cua:** giảm tốc độ trước khi vào cua, không vượt xe ở khúc cua, đi chậm hơn khi đường ướt, chú ý biển báo chỗ ngoặt nguy hiểm, đi đúng làn.",
       "en": "**Road safety on bends:** slow down before the bend, never overtake on a bend, go slower on wet roads, watch for dangerous-bend signs, stay in your lane."
      },
      {
       "vi": "**Người trên xe buýt vào cua** thấy như bị “ném” ra ngoài: thật ra do quán tính, người có xu hướng đi thẳng, trong khi xe rẽ vào trong.",
       "en": "**Passengers on a bus going round a bend** feel “thrown” outwards: in fact, because of inertia they tend to go straight on while the bus turns inwards."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đi xe máy vào khúc cua lúc trời mưa, việc nào an toàn nhất?",
       "en": "You ride a motorbike into a bend in the rain. What is the safest thing to do?"
      },
      "chon": [
       {
        "vi": "Giảm tốc độ trước khi vào cua",
        "en": "Slow down before the bend"
       },
       {
        "vi": "Tăng tốc để qua cua nhanh",
        "en": "Speed up to get through quickly"
       },
       {
        "vi": "Phanh gấp giữa khúc cua",
        "en": "Brake hard in the middle of the bend"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đường ướt, μ nhỏ nên v_max = √(μgr) nhỏ; phải giảm tốc trước khi vào cua, tránh phanh gấp trong cua.",
       "en": "A wet road has a small μ, so v_max = √(μgr) is low. Slow down before the bend; do not brake hard in it."
      }
     }
    }
   ],
   "giang": [
    [
     "In a washing machine, the water cannot stay on the clothes, so it flies off along the tangent.",
     "Trong máy giặt, nước không bám được vào vải nên văng ra theo phương tiếp tuyến."
    ],
    [
     "On the road, always slow down before a bend, especially in the rain.",
     "Trên đường, luôn giảm tốc độ trước khúc cua, nhất là khi trời mưa."
    ]
   ],
   "hoiGV": [
    [
     "Name a dangerous bend near our school. What rule would you put there?",
     "Kể một khúc cua nguy hiểm gần trường. Em sẽ đặt quy định gì ở đó?",
     "Free answer – speed limit sign, convex mirror… (biển hạn chế tốc độ, gương cầu lồi…)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs: three safety tips for bends.",
     "Thảo luận theo cặp: ba lời khuyên an toàn ở khúc cua."
    ]
   ],
   "tu": [
    [
     "centrifugal effect",
     "/ˌsentrɪˈfjuːɡl ɪˈfekt/",
     "hiện tượng li tâm"
    ],
    [
     "centrifuge",
     "/ˈsentrɪfjuːdʒ/",
     "máy li tâm"
    ],
    [
     "overtake",
     "/ˌəʊvəˈteɪk/",
     "vượt xe"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Theo Phụ lục I: “phân tích bài toán thực tế nâng cao như xe vào cua, hiện tượng li tâm” và “thảo luận, đề xuất giải pháp an toàn cho phương tiện tại các đoạn đường cong”; phẩm chất trách nhiệm khi tham gia giao thông. Máy giặt theo trang bài học vl10-b32; số liệu 1 200 vòng/phút là minh hoạ, đã tính lại: ω = 125,66 rad/s; a = 3 948 m/s² ≈ 403g."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: an toàn khi vào cua",
    "en": "Period 2 · Activity 4. Application: safety on bends"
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
        "centripetal force",
        "lực hướng tâm"
       ],
       [
        "centripetal acceleration",
        "gia tốc hướng tâm"
       ],
       [
        "uniform circular motion",
        "chuyển động tròn đều"
       ],
       [
        "angular speed",
        "tốc độ góc"
       ],
       [
        "tension",
        "lực căng"
       ],
       [
        "static friction",
        "lực ma sát nghỉ"
       ],
       [
        "tangent",
        "tiếp tuyến"
       ],
       [
        "banked curve",
        "khúc cua nghiêng"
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
     "What does “centripetal” mean?",
     "“Centripetal” nghĩa là gì?",
     "Towards the centre (hướng vào tâm)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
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
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: an toàn khi vào cua",
    "en": "Period 2 · Activity 4. Application: safety on bends"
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
        "vi": "Lực hướng tâm là một loại lực mới, khác trọng lực, lực căng, lực ma sát.",
        "en": "Centripetal force is a new kind of force, different from weight, tension and friction.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đó là vai trò của một lực có thật hoặc của hợp lực.",
         "en": "False. It is the job of a real force or of the resultant force."
        }
       },
       {
        "vi": "Gia tốc hướng tâm luôn vuông góc với vận tốc.",
        "en": "Centripetal acceleration is always at right angles to the velocity.",
        "dung": true,
        "giai": {
         "vi": "Đúng: vận tốc tiếp tuyến, gia tốc hướng vào tâm.",
         "en": "True: the velocity is tangent, the acceleration points to the centre."
        }
       },
       {
        "vi": "Trong chuyển động tròn đều, vật không có gia tốc vì tốc độ không đổi.",
        "en": "In uniform circular motion, there is no acceleration because the speed is constant.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hướng vận tốc thay đổi nên có gia tốc hướng tâm.",
         "en": "False. The direction of the velocity changes, so there is a centripetal acceleration."
        }
       },
       {
        "vi": "a_ht = v²/r = ω²r.",
        "en": "a_ht = v²/r = ω²r.",
        "dung": true,
        "giai": {
         "vi": "Đúng (vì v = ωr).",
         "en": "True (because v = ωr)."
        }
       },
       {
        "vi": "Ô tô vào cua trên đường nằm ngang, trọng lực đóng vai trò lực hướng tâm.",
        "en": "For a car on a bend on a flat road, the weight is the centripetal force.",
        "dung": false,
        "giai": {
         "vi": "Sai. Lực ma sát nghỉ đóng vai trò lực hướng tâm.",
         "en": "False. Static friction is the centripetal force."
        }
       },
       {
        "vi": "Tốc độ an toàn tối đa ở khúc cua không phụ thuộc khối lượng xe.",
        "en": "The highest safe speed on a bend does not depend on the mass of the car.",
        "dung": true,
        "giai": {
         "vi": "Đúng: v_max = √(μgr).",
         "en": "True: v_max = √(μgr)."
        }
       },
       {
        "vi": "Dây đứt khi đang quay, vật văng ra theo phương bán kính, ra xa tâm.",
        "en": "If the string breaks, the object flies straight out along the radius, away from the centre.",
        "dung": false,
        "giai": {
         "vi": "Sai. Vật đi theo phương tiếp tuyến.",
         "en": "False. It moves along the tangent."
        }
       },
       {
        "vi": "Ở đỉnh cầu vồng lên, áp lực của xe lên mặt cầu nhỏ hơn trọng lượng của xe.",
        "en": "At the top of a humpback bridge, the car presses on the bridge with a force smaller than its weight.",
        "dung": true,
        "giai": {
         "vi": "Đúng: N = m(g − v²/r) < mg.",
         "en": "True: N = m(g − v²/r) < mg."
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
    ],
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
    ],
    [
     "statement",
     "/ˈsteɪtmənt/",
     "câu phát biểu"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: an toàn khi vào cua",
    "en": "Period 2 · Activity 4. Application: safety on bends"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực hướng tâm: lực (hợp lực) tác dụng lên vật chuyển động tròn đều, hướng vào tâm; **F_ht = m·v²/r = m·ω²·r**. Không phải loại lực mới.",
       "en": "Centripetal force: the force (resultant force) on an object in uniform circular motion, towards the centre; **F_ht = m·v²/r = m·ω²·r**. It is not a new kind of force."
      },
      {
       "vi": "Gia tốc hướng tâm: hướng vào tâm, vuông góc với vận tốc; **a_ht = v²/r = ω²·r**.",
       "en": "Centripetal acceleration: towards the centre, at right angles to the velocity; **a_ht = v²/r = ω²·r**."
      },
      {
       "vi": "Vai trò lực hướng tâm: lực căng (quay vật), lực hấp dẫn (vệ tinh), ma sát nghỉ (xe vào cua ngang), hợp lực P⃗ + N⃗ (đường nghiêng), P − N (đỉnh cầu vồng).",
       "en": "Centripetal force can be: tension (whirling), gravity (satellites), static friction (flat bends), P⃗ + N⃗ (banked bends), P − N (top of a humpback bridge)."
      },
      {
       "vi": "Xe vào cua an toàn khi **v ≤ √(μ·g·r)**: giảm tốc trước khúc cua, nhất là khi đường trơn.",
       "en": "A car is safe on a bend if **v ≤ √(μ·g·r)**: slow down before bends, especially on slippery roads."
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
       "vi": "Hoàn thành bảng tính và infographic “Qua cua an toàn”, đăng lên nhóm lớp (slide 19).",
       "en": "Finish your spreadsheet and the infographic “Safe on bends”, and post it on the class group (slide 19)."
      },
      {
       "vi": "Vật 0,5 kg chuyển động tròn đều trên quỹ đạo bán kính 0,8 m với tốc độ 2 m/s. Tính gia tốc hướng tâm và lực hướng tâm. (Đáp số: 5 m/s²; 2,5 N)",
       "en": "A 0.5 kg object moves in a circle of radius 0.8 m at 2 m/s. Find the centripetal acceleration and force. (Answers: 5 m/s²; 2.5 N)"
      },
      {
       "vi": "Tính gia tốc hướng tâm của đầu kim giờ dài 6 cm. (Đáp số: ≈ 1,27·10⁻⁹ m/s²)",
       "en": "Find the centripetal acceleration of the tip of a 6 cm hour hand. (Answer: ≈ 1.27 × 10⁻⁹ m/s²)"
      },
      {
       "vi": "Đọc trước Bài 33. Biến dạng của vật rắn.",
       "en": "Read Lesson 33. Deformation of solids."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Centripetal force and centripetal acceleration both point to the centre.",
     "Cùng tổng kết. Lực hướng tâm và gia tốc hướng tâm đều hướng vào tâm."
    ],
    [
     "F equals m v squared over r. Always slow down before a bend.",
     "F bằng m v bình phương chia r. Luôn giảm tốc trước khúc cua."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "Which force keeps a car on a flat bend?",
     "Lực nào giữ ô tô trên khúc cua đường ngang?",
     "Static friction (lực ma sát nghỉ)."
    ],
    [
     "What happens to F_ht if v doubles?",
     "F_ht thay đổi thế nào nếu v tăng gấp đôi?",
     "It becomes four times bigger (tăng 4 lần)."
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
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Bài tập về nhà đã tính lại: a = 2²/0,8 = 5 m/s², F = 0,5·5 = 2,5 N; kim giờ T = 43 200 s, a = (2π/43 200)²·0,06 = 1,269·10⁻⁹ m/s². Trang bai/vl10-b32-luc-huong-tam có câu tự kiểm tra để giao thêm. Tên tiếng Anh Bài 33 theo trang bài học vl10-b33."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 33. Biến dạng của vật rắn.",
      "en": "See you in Lesson 33. Deformation of solids."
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
