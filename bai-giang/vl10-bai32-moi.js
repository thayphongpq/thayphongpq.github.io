/* Bài giảng song ngữ – Bài 32. Lực hướng tâm và gia tốc hướng tâm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai32.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ω = 2π/T; a_ht = v²/r = ω²r; F_ht = m·a_ht. m = 0,1 kg, r = 0,40 m, T = 3 s: ω ≈ 2,09 rad/s, v ≈ 0,84 m/s, a ≈ 1,75 m/s², F ≈ 0,175 N; T = 1,5 s → a ≈ 7,02 m/s², F ≈ 0,70 N (gấp 4); r = 0,20 m, T = 3 s → a ≈ 0,88 m/s²; m = 0,2 kg → F ≈ 0,35 N. AI sai: lực hướng tâm hướng ra ngoài.
   Bài cũ vl10-bai32 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai32-moi",
 "tomTat": "../#/bai/bai-32-luc-huong-tam-va-gia-toc-huong-tam",
 "tieuDe": {
  "vi": "Bài 32. Lực hướng tâm và gia tốc hướng tâm (khung Góc Lý Tin)",
  "en": "Lesson 32. Centripetal force and centripetal acceleration (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 32 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Nút cao su hoặc cục tẩy buộc vào dây dài khoảng 0,5 m luồn qua ống bút bi, vài vòng đệm làm vật nặng treo phía dưới.",
     "en": "A rubber stopper or eraser tied to a 0.5 m string threaded through a pen tube, with a few washers hanging below as weights."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về lực giữ vật quay tròn; dự đoán.",
     "en": "Spark curiosity about the force that keeps things circling; predict."
    },
    "noiDung": {
     "vi": "Video quay nút cao su; câu dự đoán.",
     "en": "Stopper video; prediction question."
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
     "vi": "Đo a_ht, F_ht khi đổi T, r, m.",
     "en": "Measure a and F while changing T, r, m."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-tron-deu; bảng số liệu.",
     "en": "Simulation vl10-tron-deu; data table."
    },
    "sanPham": {
     "vi": "Bảng số liệu.",
     "en": "A data table."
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
     "vi": "Vẽ F theo ω², kiểm tra hệ số góc bằng mr.",
     "en": "Plot F against ω² and check the slope equals mr."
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
     "vi": "Kiến thức: lực hướng tâm và gia tốc hướng tâm",
     "en": "Explain: centripetal force and acceleration"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu gia tốc, lực hướng tâm song ngữ; giải ví dụ.",
     "en": "State centripetal acceleration and force in both languages; solve an example."
    },
    "noiDung": {
     "vi": "a_ht = v²/r = ω²r, hướng vào tâm; F_ht = ma_ht = mω²r.",
     "en": "a = v²/r = ω²r towards the centre; F = ma = mω²r."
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
     "vi": "Phản biện lời giải AI nói lực hướng tâm hướng ra ngoài.",
     "en": "Question an AI claim that centripetal force points outwards."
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
     "vi": "Luyện tập, vận dụng vào khúc cua, vệ tinh; củng cố từ vựng.",
     "en": "Practise and apply to bends and satellites; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thực tế, ghép thẻ, phiếu ra lớp.",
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Quay nút cao su bằng sợi dây → đo gia tốc, lực hướng tâm khi đổi r, T, m trên mô phỏng → tự rút ra a = ω²r, F = mω²r → kiểm chứng, phản biện cùng AI",
      "en": "Whirl a stopper on a string → measure centripetal acceleration and force while changing r, T, m on the simulation → find a = ω²r and F = mω²r yourself → check and question it with AI"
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
     "Good morning, class. When a car takes a sharp bend, what stops it sliding straight on?",
     "Chào cả lớp. Khi ô tô vào khúc cua gấp, cái gì giữ cho xe không trượt thẳng ra ngoài?"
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
     "centripetal acceleration",
     "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/",
     "gia tốc hướng tâm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-tron-deu (r 0,10–0,55 m, T 0,5–6 s, m 0,05–0,5 kg; hiện ω, v, a_ht, F_ht và vectơ). Bài này dùng cả vectơ gia tốc. Bài cũ (vl10-bai32) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** gia tốc hướng tâm, lực hướng tâm và hướng của chúng.",
       "en": "**Recognise** centripetal acceleration and force and their direction."
      },
      {
       "vi": "**Đo gia tốc và lực hướng tâm trên mô phỏng** khi đổi r, T, m, xử lí bằng bảng tính.",
       "en": "**Measure centripetal acceleration and force on the simulation** while changing r, T, m and analyse them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức a_ht = v²/r = ω²r, F_ht = mω²r.",
       "en": "**State a = v²/r = ω²r and F = mω²r in Vietnamese and in English**."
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
         "vi": "Xem quay nút cao su; dự đoán",
         "en": "Watch a whirled stopper; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo a, F trên mô phỏng",
         "en": "Measure a and F on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: F theo ω²",
         "en": "Spreadsheet: F against ω²"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Lực hướng tâm song ngữ",
         "en": "Centripetal force in two languages"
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
         "vi": "Đề có lời giải trên trang, khúc cua, vệ tinh",
         "en": "Practice test with solutions on the site, bends, satellites"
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
         "vi": "centripetal acceleration",
         "en": "centripetal acceleration"
        },
        {
         "vi": "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/",
         "en": "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/"
        },
        {
         "vi": "gia tốc hướng tâm",
         "en": "gia tốc hướng tâm"
        }
       ],
       [
        {
         "vi": "centripetal force",
         "en": "centripetal force"
        },
        {
         "vi": "/ˌsentrɪˈpiːtl fɔːs/",
         "en": "/ˌsentrɪˈpiːtl fɔːs/"
        },
        {
         "vi": "lực hướng tâm",
         "en": "lực hướng tâm"
        }
       ],
       [
        {
         "vi": "change direction (of velocity)",
         "en": "change direction (of velocity)"
        },
        {
         "vi": "/tʃeɪndʒ dəˈrekʃn/",
         "en": "/tʃeɪndʒ dəˈrekʃn/"
        },
        {
         "vi": "thay đổi hướng (của vận tốc)",
         "en": "thay đổi hướng (của vận tốc)"
        }
       ],
       [
        {
         "vi": "banked curve / banked road",
         "en": "banked curve / banked road"
        },
        {
         "vi": "/bæŋkt kɜːv/ · /bæŋkt rəʊd/",
         "en": "/bæŋkt kɜːv/ · /bæŋkt rəʊd/"
        },
        {
         "vi": "khúc cua nghiêng (mặt đường được làm nghiêng)",
         "en": "khúc cua nghiêng (mặt đường được làm nghiêng)"
        }
       ],
       [
        {
         "vi": "normal (reaction) force",
         "en": "normal (reaction) force"
        },
        {
         "vi": "/ˈnɔːml riˈækʃn fɔːs/",
         "en": "/ˈnɔːml riˈækʃn fɔːs/"
        },
        {
         "vi": "phản lực (pháp tuyến)",
         "en": "phản lực (pháp tuyến)"
        }
       ],
       [
        {
         "vi": "tension (in a string)",
         "en": "tension (in a string)"
        },
        {
         "vi": "/ˈtenʃn/",
         "en": "/ˈtenʃn/"
        },
        {
         "vi": "lực căng (của dây)",
         "en": "lực căng (của dây)"
        }
       ],
       [
        {
         "vi": "loop-the-loop (vertical circular track)",
         "en": "loop-the-loop (vertical circular track)"
        },
        {
         "vi": "/ˈluːp ðə luːp/",
         "en": "/ˈluːp ðə luːp/"
        },
        {
         "vi": "vòng xiếc (đường tròn thẳng đứng)",
         "en": "vòng xiếc (đường tròn thẳng đứng)"
        }
       ],
       [
        {
         "vi": "friction (providing centripetal force)",
         "en": "friction (providing centripetal force)"
        },
        {
         "vi": "/ˈfrɪkʃn/",
         "en": "/ˈfrɪkʃn/"
        },
        {
         "vi": "lực ma sát (đóng vai trò lực hướng tâm)",
         "en": "lực ma sát (đóng vai trò lực hướng tâm)"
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
     "centripetal acceleration",
     "/ˌsentrɪˈpiːtl əkˌseləˈreɪʃn/",
     "gia tốc hướng tâm"
    ],
    [
     "centripetal force",
     "/ˌsentrɪˈpiːtl fɔːs/",
     "lực hướng tâm"
    ],
    [
     "change direction (of velocity)",
     "/tʃeɪndʒ dəˈrekʃn/",
     "thay đổi hướng (của vận tốc)"
    ],
    [
     "banked curve / banked road",
     "/bæŋkt kɜːv/ · /bæŋkt rəʊd/",
     "khúc cua nghiêng (mặt đường được làm nghiêng)"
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
    "vi": "Thí nghiệm thật: quay nút cao su bằng sợi dây",
    "en": "Real experiment: a stopper whirled on a string"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Quay nút cao su bằng sợi dây",
       "en": "A stopper whirled on a string"
      },
      "yt": "amVeCB7sJQI",
      "nguon": "YouTube – kênh thomaspalmerphysics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Nút cao su quay tròn, dây luồn qua ống, đầu kia treo vật nặng.",
        "en": "A stopper whirls round; the string passes through a tube with weights hanging below."
       },
       {
        "vi": "Quay nhanh hơn thì vật nặng phía dưới thế nào?",
        "en": "What happens to the weights when it whirls faster?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lực giữ cho nút cao su chuyển động tròn là",
       "en": "The force keeping the stopper moving in a circle is"
      },
      "chon": [
       {
        "vi": "lực căng dây hướng vào tâm.",
        "en": "the string's tension, pointing to the centre."
       },
       {
        "vi": "lực hướng ra ngoài.",
        "en": "an outward force."
       },
       {
        "vi": "trọng lực của nút.",
        "en": "the stopper's weight."
       },
       {
        "vi": "không có lực nào.",
        "en": "no force at all."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nếu dây đứt, nút bay thẳng theo tiếp tuyến.",
       "en": "If the string breaks, the stopper flies off along the tangent."
      }
     }
    }
   ],
   "giang": [
    [
     "The string pulls the stopper towards the centre.",
     "Dây kéo nút về phía tâm."
    ]
   ],
   "meo": "Làm thật với ống bút bi, dây và vài vòng đệm; đứng xa bạn khác khi quay."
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
      "vi": "Giữ nguyên bán kính, quay nhanh gấp đôi (chu kì giảm một nửa) thì lực hướng tâm cần thiết",
      "en": "Same radius, twice as fast (half the period): the centripetal force needed"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. gấp bốn.",
       "en": "B. quadruples."
      },
      {
       "vi": "C. không đổi.",
       "en": "C. stays the same."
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
   "meo": "Đáp án B."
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
       "vi": "Chuyển động tròn đều – lực hướng tâm (mô phỏng của Góc Lý Tin)",
       "en": "Uniform circular motion – centripetal force (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-tron-deu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; m = 0,1 kg, r = 0,40 m, T = 3 s cho a ≈ 1,75 m/s², F ≈ 0,175 N",
      "ds": [
       {
        "vi": "Đặt m = 100 g, r = 0,40 m. Đổi T = 3; 1,5 s, ghi a_ht, F_ht.",
        "en": "Set m = 100 g, r = 0.40 m. Try T = 3 and 1.5 s; record a and F."
       },
       {
        "vi": "Giữ T = 3 s, đổi r = 0,20 m.",
        "en": "Keep T = 3 s and set r = 0.20 m."
       },
       {
        "vi": "Giữ r, T ban đầu, đổi m = 200 g.",
        "en": "Back to the first r and T, set m = 200 g."
       },
       {
        "vi": "Bật vectơ: gia tốc hướng về đâu?",
        "en": "Show the vectors: which way does the acceleration point?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The acceleration always points to the centre.",
     "Gia tốc luôn hướng vào tâm."
    ]
   ],
   "lenh": [
    [
     "How does the force change when the period halves?",
     "Lực thay đổi thế nào khi chu kì giảm một nửa?"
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
        "vi": "m (kg)",
        "en": "m (kg)"
       },
       {
        "vi": "r (m)",
        "en": "r (m)"
       },
       {
        "vi": "T (s)",
        "en": "T (s)"
       },
       {
        "vi": "a (m/s²)",
        "en": "a (m/s²)"
       },
       {
        "vi": "F (N)",
        "en": "F (N)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1,75",
         "en": "1.75"
        },
        {
         "vi": "0,175",
         "en": "0.175"
        }
       ],
       [
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "7,02",
         "en": "7.02"
        },
        {
         "vi": "0,70",
         "en": "0.70"
        }
       ],
       [
        {
         "vi": "0,1",
         "en": "0.1"
        },
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0,88",
         "en": "0.88"
        },
        {
         "vi": "0,088",
         "en": "0.088"
        }
       ],
       [
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1,75",
         "en": "1.75"
        },
        {
         "vi": "0,35",
         "en": "0.35"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Half the period, four times the force.",
     "Chu kì giảm một nửa, lực gấp bốn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Lực theo bình phương tốc độ góc bằng bảng tính",
    "en": "Force against angular velocity squared in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Giữ m = 0,1 kg, r = 0,40 m, đo F với T = 1; 1,5; 2; 3; 6 s.",
       "en": "Keep m = 0.1 kg, r = 0.40 m; measure F for T = 1, 1.5, 2, 3, 6 s."
      },
      {
       "vi": "Cột ω = 2*PI()/T, cột ω². Vẽ F theo ω², thêm đường xu hướng qua gốc.",
       "en": "Columns ω = 2*PI()/T and ω². Plot F against ω² with a trendline through the origin."
      },
      {
       "vi": "So hệ số góc với m·r = 0,04 kg·m.",
       "en": "Compare the slope with m·r = 0.04 kg·m."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: đường thẳng qua gốc, hệ số góc ≈ 0,04 = mr, nên F = mω²r.",
      "en": "Sample result: a straight line through the origin with slope ≈ 0.04 = mr, so F = mω²r."
     }
    }
   ],
   "giang": [
    [
     "The slope equals mass times radius.",
     "Hệ số góc bằng khối lượng nhân bán kính."
    ]
   ]
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Gia tốc và lực hướng tâm",
    "en": "Centripetal acceleration and force"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trong chuyển động tròn đều, vận tốc đổi hướng liên tục nên có gia tốc hướng vào tâm: a_ht = v²/r = ω²r.",
       "en": "In uniform circular motion the velocity keeps changing direction, so there is an acceleration towards the centre: a = v²/r = ω²r."
      },
      {
       "vi": "Lực hướng tâm là hợp lực gây ra gia tốc đó: F_ht = ma_ht = mv²/r = mω²r, luôn hướng vào tâm.",
       "en": "The centripetal force is the resultant force causing it: F = ma = mv²/r = mω²r, always towards the centre."
      },
      {
       "vi": "Lực hướng tâm không phải lực mới: đó có thể là lực căng dây, lực ma sát, trọng lực, lực hấp dẫn…",
       "en": "It is not a new kind of force: it can be tension, friction, gravity and so on."
      }
     ]
    }
   ],
   "giang": [
    [
     "Centripetal means towards the centre.",
     "Hướng tâm nghĩa là hướng vào tâm."
    ]
   ],
   "lenh": [
    [
     "Name the force that acts as centripetal force for a car on a bend.",
     "Gọi tên lực đóng vai trò lực hướng tâm khi ô tô vào cua."
    ]
   ],
   "tu": [
    [
     "centripetal force",
     "/senˈtrɪpɪtl fɔːs/",
     "lực hướng tâm"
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
      "vi": "Ô tô 1000 kg vào khúc cua bán kính 50 m với tốc độ 10 m/s. Tính lực hướng tâm. Lực nào đóng vai trò này?",
      "en": "A 1000 kg car takes a bend of radius 50 m at 10 m/s. Find the centripetal force. Which force provides it?"
     }
    },
    {
     "ds": [
      {
       "vi": "a = v²/r = 100/50 = 2 m/s².",
       "en": "a = v²/r = 100/50 = 2 m/s²."
      },
      {
       "vi": "F = ma = 2000 N.",
       "en": "F = ma = 2000 N."
      },
      {
       "vi": "Lực ma sát nghỉ giữa lốp và mặt đường đóng vai trò lực hướng tâm.",
       "en": "Static friction between the tyres and the road provides it."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "On a wet road there may not be enough friction.",
     "Đường ướt có thể không đủ ma sát."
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
      "vi": "Câu hỏi: khi quay nút cao su, lực hướng tâm có hướng nào? Chatbot: “Lực hướng tâm hướng ra ngoài, vì ta cảm thấy dây bị kéo ra.”",
      "en": "Question: when you whirl a stopper, which way does the centripetal force point? A chatbot: “Outwards, because you feel the string being pulled out.”"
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
        "vi": "Lực dây tác dụng lên nút hướng vào tâm; cảm giác bị kéo ra là lực nút kéo tay (cặp lực phản lực).",
        "en": "The string pulls the stopper inwards; the outward pull you feel is the stopper pulling your hand (the reaction pair)."
       },
       {
        "vi": "Lực hướng tâm theo tiếp tuyến.",
        "en": "It points along the tangent."
       },
       {
        "vi": "Không có lực.",
        "en": "There is no force."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: vectơ gia tốc luôn hướng vào tâm.",
       "en": "Simulation: the acceleration vector always points to the centre."
      }
     }
    }
   ],
   "giang": [
    [
     "Ask which object the force acts on.",
     "Hỏi xem lực tác dụng lên vật nào."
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
       "vi": "Vật 0,5 kg quay tròn đều bán kính 2 m với tốc độ 4 m/s. Lực hướng tâm là",
       "en": "A 0.5 kg object moves in a 2 m circle at 4 m/s. The centripetal force is"
      },
      "chon": [
       {
        "vi": "4 N.",
        "en": "4 N."
       },
       {
        "vi": "1 N.",
        "en": "1 N."
       },
       {
        "vi": "16 N.",
        "en": "16 N."
       },
       {
        "vi": "8 N.",
        "en": "8 N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F = mv²/r = 0,5·16/2 = 4 N.",
       "en": "F = mv²/r = 0.5 × 16/2 = 4 N."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 32 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 32 practice test with solutions on Góc Lý Tin."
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
    "vi": "Lực hướng tâm quanh ta",
    "en": "Centripetal force around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đường cao tốc làm khúc cua nghiêng vào trong để phản lực và ma sát cùng tạo lực hướng tâm.",
       "en": "Motorways bank their bends inwards so the normal force and friction together supply the centripetal force."
      },
      {
       "vi": "Vệ tinh quay quanh Trái Đất nhờ lực hấp dẫn đóng vai trò lực hướng tâm.",
       "en": "Satellites orbit Earth with gravity acting as the centripetal force."
      },
      {
       "vi": "Máy giặt vắt: quần áo bị lồng giữ lại, nước không được giữ nên văng ra qua lỗ.",
       "en": "A spin dryer: the drum holds the clothes in, but nothing holds the water, so it flies out through the holes."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao phải giảm tốc độ khi vào cua lúc trời mưa?",
      "en": "Discuss: why should you slow down on bends in the rain?"
     }
    }
   ],
   "giang": [
    [
     "Faster or tighter turns need more force.",
     "Cua nhanh hơn hoặc gấp hơn cần lực lớn hơn."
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
        "centripetal acceleration",
        "gia tốc hướng tâm"
       ],
       [
        "centripetal force",
        "lực hướng tâm"
       ],
       [
        "change direction (of velocity)",
        "thay đổi hướng (của vận tốc)"
       ],
       [
        "banked curve / banked road",
        "khúc cua nghiêng (mặt đường được làm nghiêng)"
       ],
       [
        "normal (reaction) force",
        "phản lực (pháp tuyến)"
       ],
       [
        "tension (in a string)",
        "lực căng (của dây)"
       ],
       [
        "loop-the-loop (vertical circular track)",
        "vòng xiếc (đường tròn thẳng đứng)"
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
       "vi": "Viết công thức gia tốc và lực hướng tâm, đọc bằng tiếng Anh.",
       "en": "Write the formulas for centripetal acceleration and force and read them in English."
      },
      {
       "vi": "Lực hướng tâm có hướng thế nào?",
       "en": "Which way does centripetal force point?"
      },
      {
       "vi": "ω = 2 rad/s, r = 0,5 m. Tính a_ht.",
       "en": "ω = 2 rad/s, r = 0.5 m. Find the centripetal acceleration."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: a = ω²r = 2 m/s².",
      "en": "Answer to question 3: a = ω²r = 2 m/s²."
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
      "vi": "Bài sau: biến dạng của vật rắn. Về nhà làm đề tự luyện Bài 32 trên Góc Lý Tin.",
      "en": "Next lesson: deformation of solids. At home, do the Lesson 32 practice test on Góc Lý Tin."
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
