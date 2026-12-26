/* Bài giảng song ngữ – Vật lí 10 – Bài 13. Tổng hợp và phân tích lực. Cân bằng lực
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 13 TONG HOP va PHAN TICH LUC - CAN BANG LUC.pptx" (Google Drive) – đã đọc phần chữ:
     I. Tổng hợp lực – hợp lực (điền khuyết, PHT2, hai lực cùng phương, quy tắc hình bình hành B1–B3, PHT3 “10² = 6² + 8²”);
     II. Các lực cân bằng và không cân bằng (điền khuyết, PHT4: quyển sách, bút chì, quả bóng); III. Phân tích lực
     (khái niệm, quy tắc, chú ý, lực kéo xiên, vật trên mặt phẳng nghiêng có lò xo); tóm tắt 4 ý; trò chơi “Tảng băng trôi”
     (3 câu: hai lực vuông góc, hai lực hợp góc, con nhện treo trong gió); dặn dò.
     Công thức, số liệu (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10; đáp số đã tính lại.
   - Phụ lục I và Phụ lục III: 1 tiết, tuần 12, lớp học; năng lực số 3.1.NC1a, 5.2.NC1b, 2.2.NC1a; mục tiêu tích hợp AI
     (robot, gimbal); khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b13-tong-hop-phan-tich-luc.json (tên tiếng Anh, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b13-quy-tac-hinh-binh-hanh.svg, ../bai/hinh/vl10-b13-mat-phang-nghieng.svg (nhãn tiếng Việt);
   hình mới vl10-bai13/: den-treo.svg, keo-xien.svg, xe-sa-lay.svg, hai-luc-cung-phuong.svg, sach-can-bang.svg (sơ đồ minh hoạ tự vẽ).
   Quy ước: slide `them: true` = phần thêm (có thể bỏ qua); `phut` = phút dự kiến (tổng các slide chính ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Trò chơi “Tảng băng trôi”: số liệu đề bị mất khi đọc. Câu 1 dựng lại với F = 20 N, F₁ = 12 N (khớp đáp số PowerPoint F₂ = 16 N);
     câu 2 dùng F₁ = 6 N, F₂ = 8 N, góc 60° (khớp hình trang bài học); câu 3 lấy P = 0,1 N, góc 30° (khớp đáp số 0,058 N).
   - PHT3 trong PowerPoint (“Ta thấy 10² = 6² + 8²”; hai dây cáp, hợp lực lệch 15°, góc 90°): đề bị mất – slide 8 dùng câu
     “hai lực 6 N và 8 N có hợp lực 10 N”; phần hai dây cáp diễn đạt tổng quát (hai lực bằng nhau, góc 30° và 90°), không có số liệu SGK.
   - PHT2 (“2N” – tỉ xích) dựng lại: 1 ô ứng với 2 N.
   - Ví dụ đèn treo, kéo xe sa lầy là ví dụ minh hoạ theo yêu cầu Phụ lục I, số liệu tự chọn.
   Rà soát 13/12/2026: 20 → 21 slide. Mục tiêu bổ sung ý năng lực còn thiếu so với Phụ lục I (“nhận biết, nêu được đặc điểm
     của lực, quy tắc hình bình hành, điều kiện cân bằng”). Slide 8: ví dụ hai tàu kéo thay bằng số liệu SGK tr.57
     (8 000 N, 30° → ≈ 15 455 N; 90° → ≈ 11 314 N; nguồn: lời giải SGK loigiaihay.com/vietjack.com). Hình mới:
     hai-luc-cung-phuong.svg (slide 7, kèm ví dụ ô tô 400 N – 300 N của SGK tr.58), sach-can-bang.svg (slide 9, Hình 13.5 vẽ lại);
     sửa den-treo.svg (mũi tên T₁, T₂ vẽ đúng tỉ lệ với P ở θ = 60°). Thêm slide 11 thí nghiệm (them): PhET Vector Addition
     + video “Forces in Equilibrium Lab” (YouTube xWc0kd-MLac). Slide 10 thêm hoiGV, lenh. Thêm khbd (8 hoạt động).
     Thầy xem lại: video “Forces in Equilibrium Lab” chỉ kiểm tra được tiêu đề, là thí nghiệm tiếng Anh, không phải thí nghiệm SGK; PHT 2, 3, 4 vẫn dựng lại theo SGK.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (23'), HĐ2.2. (16'), HĐ2.3. (18'), HĐ3. (16'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai13",
 "tomTat": "../#/bai/bai-13-tong-hop-va-phan-tich-luc-can-bang-luc",
 "tieuDe": {
  "vi": "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực",
  "en": "Lesson 13. Adding and resolving forces. Balanced forces"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 12 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 11, 14).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slides 11, 14)."
    },
    {
     "vi": "Phiếu học tập số 2, 3, 4; thước kẻ bảng, thước đo góc; bảng phụ có lưới ô vuông để vẽ lực theo tỉ xích.",
     "en": "Worksheets 2, 3 and 4; a board ruler and protractor; a grid board for drawing forces to scale."
    },
    {
     "vi": "Nếu trường có: hai lực kế, một vòng nhỏ, dây chỉ và quả nặng để làm nhanh thí nghiệm ba lực cân bằng.",
     "en": "If available: two spring balances, a small ring, string and a hanging mass for a quick three-force equilibrium demo."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, thước kẻ, thước đo góc, bút chì, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, ruler, protractor, pencil, calculator."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính bảng có GeoGebra hoặc trình duyệt (mô phỏng), tham gia nhóm lớp (Zalo/Google Classroom/Padlet).",
     "en": "One phone or tablet per group with GeoGebra or a web browser, in the class group (Zalo/Google Classroom/Padlet)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm phần vận dụng xe sa lầy (slide 17) trình bày bằng tiếng Anh, hoặc dự án cuối chương của tài liệu (Project 1 “Master of Motion – The Physics of Road Safety”, có dùng hợp lực và phân tích lực). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – present the car-in-the-mud task (slide 17) in English, or do the end-of-chapter project of the guide (Project 1 “Master of Motion – The Physics of Road Safety”, which uses resultant forces and resolution of forces). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "force (n)",
     "am": "/fɔːs/",
     "nghia": "lực",
     "cau": "A force is a push or pull that can change the motion or shape of an object."
    },
    {
     "tu": "resultant force (n)",
     "am": "/rɪˈzʌltənt fɔːs/",
     "nghia": "hợp lực",
     "cau": "Two people push a box in the same direction. The resultant force is the sum of the two pushing forces."
    },
    {
     "tu": "resolution of forces (n)",
     "am": "/ˌrezəˈluːʃn əv ˈfɔːsɪz/",
     "nghia": "phân tích lực",
     "cau": "Resolution of a force is the process of replacing a force with two component forces that together have the same effect as the original force."
    },
    {
     "tu": "component force (n)",
     "am": "/kəmˈpəʊnənt fɔːs/",
     "nghia": "lực thành phần",
     "cau": "A component force is one of the forces obtained when a single force is resolved into two perpendicular directions."
    },
    {
     "tu": "concurrent forces (n)",
     "am": "/kənˈkʌrənt ˈfɔːsɪz/",
     "nghia": "các lực đồng quy",
     "cau": "Concurrent forces are two or more forces whose lines of action pass through the same point."
    },
    {
     "tu": "parallelogram rule (n)",
     "am": "/ˌpærəˈleləɡræm ruːl/",
     "nghia": "quy tắc hình bình hành",
     "cau": "The parallelogram rule is used to determine the resultant of two forces."
    },
    {
     "tu": "equilibrium (n)",
     "am": "/ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng",
     "cau": "An object is in equilibrium when the resultant force acting on it is zero."
    },
    {
     "tu": "balanced forces (n)",
     "am": "/ˈbælənst ˈfɔːsɪz/",
     "nghia": "các lực cân bằng",
     "cau": "Balanced forces have a zero resultant, so they produce no change in an object's motion."
    },
    {
     "tu": "unbalanced forces (n)",
     "am": "/ʌnˈbælənst ˈfɔːsɪz/",
     "nghia": "các lực không cân bằng",
     "cau": "Unbalanced forces have a non-zero resultant force."
    },
    {
     "tu": "line of action (n)",
     "am": "/laɪn əv ˈækʃn/",
     "nghia": "giá của lực",
     "cau": "The line of action of a force is the straight line along which the force acts."
    },
    {
     "tu": "perpendicular components (n)",
     "am": "/ˌpɜːpənˈdɪkjələ kəmˈpəʊnənts/",
     "nghia": "các thành phần vuông góc",
     "cau": "Resolving a force into perpendicular components makes it easier to solve problems involving forces in different directions."
    },
    {
     "tu": "angle between forces (n)",
     "am": "/ˈæŋɡl bɪˈtwiːn ˈfɔːsɪz/",
     "nghia": "góc giữa hai lực",
     "cau": "The magnitude of the resultant force depends on both the magnitudes of the forces and the angle between forces."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả một lực (độ lớn, hướng)",
       "en": "Describing a force (magnitude and direction)"
      },
      "mau": [
       "The force is … newtons, acting to the right.",
       "The resultant force acts 53° north of east."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu cách tổng hợp, phân tích lực",
       "en": "Describing how to combine and resolve forces"
      },
      "mau": [
       "We use the parallelogram rule to find the resultant of two concurrent forces.",
       "We resolve the weight into a component parallel to the slope and a component perpendicular to it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích điều kiện cân bằng",
       "en": "Explaining the equilibrium condition"
      },
      "mau": [
       "The object is in equilibrium because the resultant force acting on it is zero.",
       "The vertical components of the tensions balance the weight."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, nêu sự phụ thuộc",
       "en": "Comparing and explaining what a quantity depends on"
      },
      "mau": [
       "The bigger the angle between forces, the smaller the resultant.",
       "The flatter the wire, the larger the tension."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi nêu dự đoán ở tình huống kéo thùng, báo cáo kết quả PHT 3, PHT 4, giải thích vì sao dây treo đèn không đứt, giải thích câu 3 của trò chơi và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they give their guesses about the box, report Worksheets 3 and 4, explain why the lamp wires do not break, explain question 3 of the game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Lực là vectơ; tổng hợp lực, hợp lực; hai lực cùng phương F = F₁ + F₂ hoặc F = |F₁ − F₂|; quy tắc hình bình hành F² = F₁² + F₂² + 2F₁F₂cos α; điều kiện cân bằng ΣF⃗ = 0⃗; phân tích lực Fₓ = F cos α, F_y = F sin α; trên mặt nghiêng P sin α, P cos α.",
     "en": "Force is a vector; combining forces and the resultant; along one line F = F₁ + F₂ or F = |F₁ − F₂|; the parallelogram rule F² = F₁² + F₂² + 2F₁F₂ cos α; the equilibrium condition ΣF⃗ = 0⃗; resolution Fₓ = F cos α, F_y = F sin α; on a slope P sin α and P cos α."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả lực bằng độ lớn và hướng, nêu cách tìm hợp lực, giải thích vì sao vật cân bằng.",
     "en": "Use the key words and the sentence frames in b) to describe forces by magnitude and direction, explain how to find the resultant and explain why an object is in equilibrium."
    },
    "cognition": {
     "vi": "Biểu diễn lực theo tỉ xích, vẽ sơ đồ lực, chọn hệ trục để phân tích lực, lập phương trình cân bằng, kiểm chứng bằng mô phỏng.",
     "en": "Draw forces to scale and draw force diagrams, choose axes to resolve forces, write balance equations and check with a simulation."
    },
    "culture": {
     "vi": "Kéo co, treo đèn trang trí, đi trên dây, kéo xe sa lầy; robot và gimbal giữ thăng bằng.",
     "en": "Tug of war, hanging decorative lamps, tightrope walking, pulling a car out of the mud; robots and gimbals that keep their balance."
    }
   },
   "phieu": {
    "tomTat": [
     "The resultant force is the single force that has the same effect as all the forces acting on an object combined. Combination of forces replaces two or more forces with this resultant; it is found by vector addition.",
     "Two concurrent forces are combined with the parallelogram rule: draw both forces from the same point, complete the parallelogram, and the diagonal from the common point is the resultant.",
     "Resolution of forces is the reverse of combination: one force is replaced by two component forces (usually perpendicular) that together have the same effect. An object is in equilibrium when the resultant force acting on it is zero."
    ],
    "viDu": {
     "de": "A box on a horizontal table is pulled by two concurrent horizontal forces: F₁ = 30 N pointing East and F₂ = 40 N pointing North. Find the magnitude and direction of the resultant force.",
     "buoc": [
      "Step 1 – Identify the known quantities: F₁ = 30 N East, F₂ = 40 N North; the angle between forces is 90°. Draw a force diagram and complete the parallelogram (here a rectangle).",
      "Step 2 – Calculate the magnitude with Pythagoras' theorem: F = √(30² + 40²) = √2500 = 50 N.",
      "Step 3 – Calculate the direction: tan θ = 40/30 ≈ 1.33, so θ ≈ 53°. The resultant force is 50 N, acting 53° north of east."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two concurrent forces of 6 N and 8 N act on an object. Which value CANNOT be the magnitude of their resultant force?",
      "chon": [
       "2 N",
       "10 N",
       "14 N",
       "16 N"
      ],
      "dung": 3,
      "dap": "D. The resultant always lies between |F₁ − F₂| = 2 N and F₁ + F₂ = 14 N, so it cannot be 16 N (10 N is the case of perpendicular forces)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "concurrent forces",
        "các lực đồng quy"
       ],
       [
        "line of action",
        "giá của lực"
       ],
       [
        "component force",
        "lực thành phần"
       ],
       [
        "equilibrium",
        "trạng thái cân bằng"
       ]
      ],
      "dap": "1 – các lực đồng quy; 2 – giá của lực; 3 – lực thành phần; 4 – trạng thái cân bằng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: An object is in ______ when the resultant force acting on it is zero. Resolution of a force is the ______ of combination of forces.",
      "dap": "equilibrium; reverse."
     },
     {
      "loai": "dungSai",
      "de": "An object hangs in equilibrium from two strings that make different angles with the horizontal ceiling. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Because the object is in equilibrium, the resultant force acting on it is zero.",
        "dung": true
       },
       {
        "en": "The tensions in the two strings are concurrent forces, and the weight is the resultant force.",
        "dung": false
       },
       {
        "en": "The tensions in the two strings must always be equal for the object to be in equilibrium.",
        "dung": false
       },
       {
        "en": "The horizontal components of the two tensions act in opposite directions.",
        "dung": true
       }
      ],
      "dap": "a True: ΣF⃗ = 0⃗. b False: the tensions are concurrent forces, but the weight is not their resultant; the weight balances the resultant of the two tensions (equal size, opposite direction). c False: with different angles the two tensions are usually different. d True: they cancel each other, so there is no horizontal resultant."
     },
     {
      "loai": "tinh",
      "de": "A box is pushed to the right with a force of 50 N while friction acts to the left with a force of 18 N. Calculate the resultant force and state its direction.",
      "dap": "The forces are along one line in opposite directions: F = 50 − 18 = 32 N, to the right (in the direction of the larger force)."
     },
     {
      "loai": "tinh",
      "de": "A block of mass 2.0 kg rests on a rough slope inclined at 25°. Take g = 9.8 m/s². Resolve its weight into components parallel and perpendicular to the slope.",
      "dap": "W = mg = 2.0 × 9.8 = 19.6 N. Parallel to the slope: W sin 25° = 19.6 × 0.423 ≈ 8.3 N (down the slope). Perpendicular to the slope: W cos 25° = 19.6 × 0.906 ≈ 17.8 N (into the slope)."
     },
     {
      "loai": "tinh",
      "de": "A lamp of weight 120 N hangs from two identical cables. Each cable makes an angle of 35° with the ceiling. Calculate the tension in each cable.",
      "dap": "The lamp is in equilibrium. The horizontal components cancel; the vertical components balance the weight: 2T sin 35° = 120 N, so T = 60/sin 35° = 60/0.574 ≈ 105 N."
     },
     {
      "loai": "giaiThich",
      "de": "A tightrope walker's cable sags slightly when the walker stands on it. Explain why the cable cannot remain perfectly horizontal.",
      "dap": "The walker's point on the cable is in equilibrium, so the tensions of the two halves of the cable must balance the walker's weight. Only the vertical components of the tensions can do this. If the cable were horizontal, the tensions would have no vertical components, so they could not balance the weight (it would need an infinite tension: T = W/(2 sin θ) with θ = 0). So the cable must sag a little; the smaller the sag, the larger the tension."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); tài liệu không có đáp án – đáp án ở đây do tổ tính và kiểm tra (8,28 N; 17,76 N; 104,6 N). Ý cuối của phần Summary trong tài liệu bị lặp và một câu bị cụt – đã gộp lại. Câu 1b là câu “bẫy”: trọng lực không phải hợp lực của hai lực căng mà cân bằng với hợp lực đó. Câu 4 hiểu là hai dây đối xứng (mỗi dây hợp với trần 35°). Thêm câu chọn đáp án, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "F = F₁ + F₂",
     "F equals F one plus F two",
     "The resultant of two forces in the same direction."
    ],
    [
     "F = |F₁ − F₂|",
     "F equals the magnitude of F one minus F two",
     "The resultant of two forces in opposite directions; it acts in the direction of the larger force."
    ],
    [
     "F² = F₁² + F₂² + 2F₁F₂cos α",
     "F squared equals F one squared plus F two squared plus two F one F two cos alpha",
     "The parallelogram rule for two forces with an angle alpha between them."
    ],
    [
     "F = √(F₁² + F₂²)",
     "F equals the square root of F one squared plus F two squared",
     "The resultant of two perpendicular forces."
    ],
    [
     "Fₓ = F cos α; F_y = F sin α",
     "F x equals F cos alpha; F y equals F sine alpha",
     "The perpendicular components of a force at an angle alpha to the x-axis."
    ],
    [
     "ΣF⃗ = 0⃗",
     "the vector sum of the forces equals zero",
     "The condition for a particle to be in equilibrium."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Biểu diễn đúng lực bằng mũi tên theo tỉ xích; vẽ đúng hình bình hành lực.",
      "en": "Draws forces correctly as arrows to scale and draws the parallelogram of forces correctly."
     },
     {
      "vi": "Tính đúng hợp lực (cùng phương, vuông góc, góc bất kì) và các thành phần vuông góc, có đơn vị.",
      "en": "Calculates resultant forces (along one line, perpendicular, any angle) and perpendicular components correctly, with units."
     },
     {
      "vi": "Viết đúng phương trình cân bằng, giải thích được vì sao dây treo không thể nằm ngang.",
      "en": "Writes the balance equation correctly and explains why a hanging wire cannot be horizontal."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: resultant force, parallelogram rule, equilibrium, balanced forces, component force.",
      "en": "Uses the key words correctly: resultant force, parallelogram rule, equilibrium, balanced forces, component force."
     },
     {
      "vi": "Đọc đúng công thức (“F squared equals F one squared plus F two squared plus two F one F two cos alpha”), mô tả lực bằng độ lớn và hướng theo mẫu.",
      "en": "Reads the formulas correctly (“F squared equals F one squared plus F two squared plus two F one F two cos alpha”) and describes forces by magnitude and direction using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hai lực 3 N và 4 N vuông góc. Tính hợp lực và nói kết quả bằng một câu tiếng Anh.",
      "en": "Two perpendicular forces are 3 N and 4 N. Find the resultant and say the answer in one English sentence."
     },
     {
      "vi": "Khi nào một vật ở trạng thái cân bằng? Trả lời bằng tiếng Anh.",
      "en": "When is an object in equilibrium? Answer in English."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: resultant force, concurrent forces, component force.",
      "en": "Write the Vietnamese meaning of three words: resultant force, concurrent forces, component force."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Tàu chở hàng đi theo hướng nào? (6 phút)",
     "en": "Activity 1. Warm-up: which way does the cargo ship move? (6 min)"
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
     "vi": "Giới thiệu chương Động lực học, mục tiêu bài; làm quen 12 từ khoá của bài; tạo tình huống: hai lực 100 N có luôn cho tổng 200 N không?",
     "en": "Introduce dynamics and the objectives; meet the 12 key words; pose the question: do two 100 N pulls always give 200 N?"
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI (slide 2–3); bảng từ vựng của bài (slide 4); tình huống hai bạn kéo thùng hàng (slide 5).",
     "en": "Objectives, digital skills and AI (slides 2–3); the vocabulary list (slide 4); two students pulling one box (slide 5)."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh; ý kiến “lực phải cộng theo hướng”.",
     "en": "Students' guesses; the idea that forces add by direction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương III và bài 13, mục tiêu, năng lực số (slide 1–3, khoảng 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chiếu tình huống hai bạn kéo thùng hàng (slide 5, 1 phút), hỏi: “Is the total pull always 200 N?”.",
      "en": "T greets the class and introduces Chapter 3, Lesson 13, the objectives and digital skills (slides 1–3, about 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T shows two students pulling one box (slide 5, 1 minute) and asks: “Is the total pull always 200 N?”.",
      "noi": [
       [
        "Good morning, class. Today we start a new chapter: dynamics.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu chương mới: động lực học."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Two forces of one hundred newtons. Is the total always two hundred newtons?",
        "Hai lực 100 N. Tổng có luôn là 200 N không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp 30 giây về tình huống kéo thùng, bấm chọn đáp án trên slide.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss the box question in pairs for 30 seconds and choose an answer on the slide.",
      "noi": [
       [
        "Listen and repeat: resultant, parallelogram, equilibrium.",
        "Nghe và nhắc lại: resultant, parallelogram, equilibrium."
       ],
       [
        "Discuss with your partner for thirty seconds.",
        "Thảo luận với bạn bên cạnh ba mươi giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một, hai học sinh nêu dự đoán bằng câu tiếng Anh ngắn; lớp xem đáp án trên slide.",
      "en": "One or two Ss give their guesses in short English sentences; the class looks at the answer on the slide.",
      "noi": [
       [
        "I think it is 200 N only when they pull in the same direction.",
        "Em nghĩ chỉ bằng 200 N khi hai bạn kéo cùng hướng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lực có hướng nên không cộng như số; dẫn vào mục I – lực là đại lượng vectơ.",
      "en": "T concludes: forces have directions, so we cannot add them like numbers; this leads to Part I – force is a vector.",
      "noi": [
       [
        "Forces are vectors. Direction matters.",
        "Lực là vectơ. Hướng rất quan trọng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tổng hợp lực (23 phút)",
     "en": "Activity 2.1. Adding forces (23 min)"
    },
    "slide": [
     6,
     8
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu định nghĩa lực, lực là vectơ; định nghĩa tổng hợp lực, hợp lực; quy tắc tổng hợp hai lực cùng phương; quy tắc hình bình hành.",
     "en": "Define force as a vector; define adding forces and the resultant; add forces along one line; use the parallelogram rule."
    },
    "noiDung": {
     "vi": "Biểu diễn lực theo tỉ xích (PHT 2); điền khuyết khái niệm tổng hợp lực; bảng hai lực cùng phương, ví dụ ô tô SGK; B1–B3 quy tắc hình bình hành, công thức F² = F₁² + F₂² + 2F₁F₂cos α; PHT 3, ví dụ hai tàu kéo SGK.",
     "en": "Drawing forces to scale (Worksheet 2); the definition of adding forces; forces along one line, the textbook car; the parallelogram rule and F² = F₁² + F₂² + 2F₁F₂ cos α; Worksheet 3, the textbook tugboats."
    },
    "sanPham": {
     "vi": "Mũi tên 3 ô (6 N); câu điền khuyết; đáp án kéo co 50 N sang trái, ô tô 100 N về trước; PHT 3: α = 90°; hai tàu kéo ≈ 15 455 N.",
     "en": "A 3-square arrow (6 N); the completed definition; tug of war 50 N left, car 100 N forward; Worksheet 3: α = 90°; tugboats ≈ 15 455 N."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao PHT 2 cá nhân (slide 6, 3 phút); chiếu câu điền khuyết và bảng hai lực cùng phương (slide 7, 3 phút); hướng dẫn B1–B3 và giao PHT 3 theo cặp (slide 8, 5 phút).",
      "en": "T gives Worksheet 2 to individual Ss (slide 6, 3 minutes); T shows the fill-in-the-blank definition and the table for two forces along one line (slide 7, 3 minutes); T explains Steps 1–3 and gives Worksheet 3 to pairs (slide 8, 5 minutes).",
      "noi": [
       [
        "Draw a six-newton force to the right. One square is two newtons.",
        "Vẽ lực 6 N hướng sang phải. Một ô ứng với 2 N."
       ],
       [
        "Complete the sentence: adding forces is replacing … with … .",
        "Hoàn thành câu: tổng hợp lực là phép thay thế … bằng … ."
       ],
       [
        "Work in pairs. Draw the parallelogram and find the resultant.",
        "Làm theo cặp. Vẽ hình bình hành và tìm hợp lực."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ mũi tên bằng thước vào vở; điền khuyết; trả lời câu hỏi kéo co; vẽ hình bình hành, dùng máy tính tính hợp lực.",
      "en": "Ss draw the arrow with a ruler in their notebooks; complete the definition; answer the tug-of-war question; draw the parallelogram and calculate the resultant with a calculator.",
      "noi": [
       [
        "The arrow is three squares long.",
        "Mũi tên dài ba ô."
       ],
       [
        "The resultant is the diagonal from the common point.",
        "Hợp lực là đường chéo xuất phát từ điểm chung."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh vẽ trên bảng phụ; đại diện cặp đọc kết quả PHT 3.",
      "en": "One student draws on the grid board; a pair reads out the answer to Worksheet 3.",
      "noi": [
       [
        "Ten squared equals six squared plus eight squared, so the angle is ninety degrees.",
        "10² = 6² + 8², nên góc bằng 90°."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm tổng hợp lực, hai quy tắc (cùng phương, hình bình hành) và |F₁ − F₂| ≤ F ≤ F₁ + F₂; học sinh ghi phần Ghi nhớ.",
      "en": "T sums up adding forces, the two rules (along one line, the parallelogram rule) and |F₁ − F₂| ≤ F ≤ F₁ + F₂; Ss copy the Remember box.",
      "noi": [
       [
        "The resultant force depends on the angle between forces.",
        "Hợp lực phụ thuộc góc giữa hai lực."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Các lực cân bằng và không cân bằng (16 phút)",
     "en": "Activity 2.2. Balanced and unbalanced forces (16 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân biệt lực cân bằng và không cân bằng; phát biểu điều kiện cân bằng của chất điểm ΣF⃗ = 0⃗; giải thích vì sao dây treo đèn không bị đứt; kiểm chứng bằng mô phỏng, video (5.2.NC1b, NLc).",
     "en": "Tell balanced from unbalanced forces; state ΣF⃗ = 0⃗; explain the lamp wires; check with a simulation and a video."
    },
    "noiDung": {
     "vi": "PHT 4 (quyển sách, bút chì, quả bóng – Hình 13.5, 13.7 SGK); điều kiện cân bằng; ví dụ đèn treo T = P/(2cos θ); slide thêm: mô phỏng PhET Vector Addition và video thí nghiệm các lực cân bằng.",
     "en": "Worksheet 4 (book, pencil, ball); the equilibrium condition; the lamp T = P/(2 cos θ); extra: PhET Vector Addition and an equilibrium lab video."
    },
    "sanPham": {
     "vi": "Lời giải PHT 4 (P⃗ + N⃗ = 0⃗); T ≈ 11,5 N và 57,6 N; dự đoán 12,2 được mô phỏng xác nhận.",
     "en": "Answers to Worksheet 4 (P⃗ + N⃗ = 0⃗); T ≈ 11.5 N and 57.6 N; the 12.2 prediction confirmed by the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao PHT 4 theo cặp (slide 9, 4 phút); nêu câu hỏi “Why don't the lamp wires break?” (slide 10, 4 phút); nếu có thời gian và mạng, yêu cầu dự đoán rồi chạy mô phỏng, chiếu video (slide 11, phần thêm, 6 phút).",
      "en": "T gives Worksheet 4 to pairs (slide 9, 4 minutes); T asks “Why don't the lamp wires break?” (slide 10, 4 minutes); if there is time and Internet, Ss make a prediction, then T runs the simulation and shows the video (slide 11, extra, 6 minutes).",
      "noi": [
       [
        "Work in pairs and complete Worksheet 4.",
        "Làm theo cặp, hoàn thành Phiếu học tập số 4."
       ],
       [
        "Why don't the lamp wires break?",
        "Vì sao dây treo đèn không bị đứt?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ các lực lên quyển sách; viết phương trình cân bằng của đèn, tính T với θ = 30° và 80°; ghi dự đoán độ dài vectơ tổng trước khi xem mô phỏng.",
      "en": "Ss draw the forces on the book; write the balance equation for the lamp and find T for θ = 30° and 80°; write down a prediction for the length of the sum before the simulation.",
      "noi": [
       [
        "Write the balance equation first, then calculate.",
        "Viết phương trình cân bằng trước, rồi mới tính."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trả lời PHT 4; một học sinh lên bảng giải bài đèn treo; lớp so sánh dự đoán với kết quả mô phỏng.",
      "en": "A pair answers Worksheet 4; one student solves the lamp problem on the board; the class compares the predictions with the simulation.",
      "noi": [
       [
        "The book is in equilibrium because the resultant force on it is zero.",
        "Quyển sách cân bằng vì hợp lực tác dụng lên nó bằng 0."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hợp lực bằng 0 → vật cân bằng; khác 0 → vận tốc thay đổi; dây treo càng gần nằm ngang lực căng càng lớn. Thiếu giờ thì bỏ slide 11, chiếu video ở tiết bài tập.",
      "en": "T concludes: zero resultant → equilibrium; non-zero resultant → the velocity changes; the flatter the wires, the larger the tension. If time is short, skip slide 11 and show the video in the exercise lesson.",
      "noi": [
       [
        "Balanced forces: zero resultant. Unbalanced forces: the velocity changes.",
        "Các lực cân bằng: hợp lực bằng 0. Các lực không cân bằng: vận tốc thay đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Phân tích lực (18 phút)",
     "en": "Activity 2.3. Resolving forces (18 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nêu khái niệm phân tích lực; dùng hình vẽ phân tích một lực theo hai phương vuông góc; phân tích trọng lực trên mặt phẳng nghiêng.",
     "en": "Define resolving a force; resolve a force into two perpendicular components; resolve weight on a slope."
    },
    "noiDung": {
     "vi": "Khái niệm, quy tắc, chú ý; lực kéo xiên Fₓ = F cos α, F_y = F sin α; vật trên mặt phẳng nghiêng có lò xo giữ (Hình 13.9 SGK): P sin α, P cos α.",
     "en": "Definition, rule, note; a slanted pull Fₓ = F cos α, F_y = F sin α; an object on a slope held by a spring: P sin α, P cos α."
    },
    "sanPham": {
     "vi": "Fₓ ≈ 43,3 N, F_y = 25 N; lực lò xo 5 N, N ≈ 8,7 N; hình vẽ phân tích lực trong vở.",
     "en": "Fₓ ≈ 43.3 N, F_y = 25 N; spring force 5 N, N ≈ 8.7 N; force diagrams in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Why do we need to resolve a force?” (slide 12, 4 phút), giao câu hỏi lực kéo 50 N; giao bài mặt phẳng nghiêng theo cặp (slide 13, 3 phút).",
      "en": "T asks “Why do we need to resolve a force?” (slide 12, 4 minutes) and gives the 50 N pull question; T gives the slope problem to pairs (slide 13, 3 minutes).",
      "noi": [
       [
        "Why do we need to resolve a force?",
        "Vì sao cần phân tích lực?"
       ],
       [
        "Resolve the weight along the slope and perpendicular to it.",
        "Phân tích trọng lực theo phương song song và vuông góc với mặt nghiêng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ hình chữ nhật thành phần, tính bằng máy tính cầm tay; xác định thành phần kéo vật xuống dốc và thành phần ép vào mặt nghiêng.",
      "en": "Ss draw the rectangle of components and calculate with a calculator; they find the component that pulls the object down the slope and the one that presses it on the slope.",
      "noi": [
       [
        "The horizontal component is F cos alpha.",
        "Thành phần nằm ngang là F cos α."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh bấm chọn đáp án; một cặp trình bày hình phân tích trọng lực trên bảng.",
      "en": "Ss choose the answers on the slide; one pair presents the resolution of the weight on the board.",
      "noi": [
       [
        "P sine alpha pulls the object down the slope.",
        "P sin α kéo vật xuống dốc."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phân tích lực là phép ngược của tổng hợp lực, cũng theo quy tắc hình bình hành; chỉ phân tích theo phương mà lực có tác dụng.",
      "en": "T concludes: resolution of forces is the reverse of adding forces and also uses the parallelogram rule; resolve only along directions in which the force has an effect.",
      "noi": [
       [
        "Resolution is the reverse of combination.",
        "Phân tích lực là phép ngược của tổng hợp lực."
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
     14,
     19
    ],
    "tiet": 2,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vẽ sơ đồ lực, cộng vectơ bằng phần mềm (3.1.NC1a); kiểm chứng điều kiện cân bằng bằng mô phỏng (5.2.NC1b, NLc); chia sẻ sơ đồ (2.2.NC1a); tìm hiểu AI giữ thăng bằng robot, gimbal, đề xuất hệ thống cảnh báo mất cân bằng (NLd). Vận dụng quy tắc hình bình hành, phân tích lực và điều kiện cân bằng giải bài tập trắc nghiệm. Hệ thống kiến thức và từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Draw force diagrams and add vectors with software; check equilibrium with a simulation; share diagrams; learn how AI balances robots and gimbals, design a fall-warning system. Use the parallelogram rule, resolving and equilibrium in multiple-choice problems. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Bảng thành phần x, y của F₁ = 6 N, F₂ = 8 N (60°) → F ≈ 12,2 N; gimbal, robot: cảm biến → bộ điều khiển → động cơ; sơ đồ khối hệ thống cảnh báo ngã. 3 câu theo PowerPoint của thầy: hai lực vuông góc (F₂ = 16 N), hai lực hợp góc 60° (≈ 12,2 N), con nhện trong gió (≈ 0,058 N). Trò chơi hộp quà, đúng/sai, ghép thẻ (phần thêm, slide 17–19); phần Ghi nhớ; nhiệm vụ về nhà; lời chào.",
     "en": "The x, y table for 6 N and 8 N (60°) → 12.2 N; gimbals and robots: sensors → controller → motors; a block diagram of a fall-warning system. Three questions: perpendicular forces (16 N), forces at 60° (12.2 N), the spider in the wind (0.058 N). Mystery boxes, true or false, matching cards (extra); Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Ảnh chụp sơ đồ lực chia sẻ vào nhóm lớp; bảng thành phần; sơ đồ khối đầu vào → xử lí → đầu ra. Đáp án B, B, B và lời giải câu 3 (phương trình cân bằng). Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Screenshots shared in the class group; the component table; an input → processing → output diagram. Answers and the solution to question 3 (the balance equation). Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn nhanh thao tác GeoGebra/mô phỏng (slide 14, 3 phút) và nêu nhiệm vụ thiết kế hệ thống AI (slide 15, 2 phút). GV phổ biến luật trò chơi “Tảng băng trôi” (slide 16, 4 phút): trả lời đúng làm tan băng; mỗi câu khoảng 1 phút, giơ thẻ A/B/C/D. GV chiếu phần tổng kết (slide 21, 3 phút); kiểm tra nhanh 3–5 từ khoá bằng trò chơi ghép thẻ (slide 19) nếu còn giờ, hoặc bằng câu hỏi từ khoá trong phiếu ra lớp; trò chơi hộp quà, đúng/sai (slide 17–18) dùng ở tiết bài tập.",
      "en": "T quickly shows how to use GeoGebra or the simulation (slide 14, 3 minutes) and sets the AI design task (slide 15, 2 minutes). T explains the rules of “The floating iceberg” (slide 16, 4 minutes): correct answers melt the ice; about 1 minute per question; Ss show A/B/C/D cards. T shows the summary (slide 21, 3 minutes); T quickly checks 3–5 key words with the matching game (slide 19) if there is time, or with the key-word question on the exit ticket; the mystery boxes and true-or-false games (slides 17–18) are for the exercise lesson.",
      "noi": [
       [
        "Add all x parts, add all y parts, then use Pythagoras.",
        "Cộng các thành phần x, cộng các thành phần y, rồi dùng Pi-ta-go."
       ],
       [
        "In groups, draw a block diagram: input, processing, output.",
        "Theo nhóm, vẽ sơ đồ khối: đầu vào, xử lí, đầu ra."
       ],
       [
        "Answer correctly to melt the ice!",
        "Trả lời đúng để làm tan băng!"
       ],
       [
        "Show your answer card: A, B, C or D.",
        "Giơ thẻ đáp án: A, B, C hoặc D."
       ],
       [
        "Let's sum up the lesson.",
        "Cùng tổng kết bài học."
       ],
       [
        "Match the key words with their meanings.",
        "Ghép từ khoá với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm vẽ sơ đồ trên điện thoại hoặc hoàn thành bảng thành phần bằng tay; thảo luận dữ liệu cần cho hệ thống cảnh báo ngã. Học sinh giải nhanh vào nháp theo cặp. Học sinh đọc to các ý chính và từ khoá tiếng Anh; ghép thẻ hoặc làm phiếu ra lớp; ghi nhiệm vụ về nhà.",
      "en": "Groups draw the diagram on a phone or complete the component table by hand; they discuss what data a fall-warning system needs. Ss solve the questions quickly on scrap paper in pairs. Ss read the main points and the English key words aloud; they match the cards or do the exit ticket; they write down the homework.",
      "noi": [
       [
        "The sensors give the input data.",
        "Cảm biến cung cấp dữ liệu đầu vào."
       ],
       [
        "For question three, write the balance equation first.",
        "Với câu ba, viết phương trình cân bằng trước."
       ],
       [
        "Read the main points aloud.",
        "Đọc to các ý chính."
       ],
       [
        "Write down your homework.",
        "Ghi bài tập về nhà."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm chiếu hoặc giơ sơ đồ; lớp trả lời câu hỏi vai trò của cảm biến. Cả lớp giơ thẻ; GV gọi một học sinh giải thích câu 3 bằng phương trình cân bằng. Học sinh trả lời câu hỏi “What is the condition for equilibrium?”.",
      "en": "One group shows its diagram; the class answers the question about the role of the sensors. The whole class shows their cards; T asks one student to explain question 3 with the balance equation. Ss answer the question “What is the condition for equilibrium?”.",
      "noi": [
       [
        "Our system needs acceleration and tilt data.",
        "Hệ thống của chúng em cần dữ liệu gia tốc và độ nghiêng."
       ],
       [
        "The weight, the wind force and the tension are balanced.",
        "Trọng lực, lực gió và lực căng cân bằng nhau."
       ],
       [
        "An object is in equilibrium when the resultant force acting on it is zero.",
        "Vật cân bằng khi hợp lực tác dụng lên nó bằng 0."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: máy tính cộng vectơ theo từng thành phần; AI chỉ hỗ trợ điều khiển, mục tiêu vật lí vẫn là giữ hợp lực bằng 0. Phần chia sẻ ảnh và sơ đồ khối giao về nhà. GV sửa lỗi thường gặp: cộng độ lớn khi hai lực không cùng phương; nhầm sin, cos. GV giao bài tập sách bài tập, phiếu bài tập tiếng Anh (Phụ lục 3 của KHBD), tìm ví dụ lực cân bằng/không cân bằng trong thực tế, chia sẻ sơ đồ lực; dặn xem trước Bài 14; chào lớp (slide 22).",
      "en": "T concludes: computers add vectors component by component; AI only helps with control, the physics goal is still a zero resultant force. Sharing screenshots and the block diagram is homework. T corrects common mistakes: adding magnitudes when the forces are not along one line; mixing up sine and cosine. T sets the workbook exercises and the English worksheet (Appendix 3 of the lesson plan), asks Ss to find real examples of balanced and unbalanced forces and share force diagrams, and to read Lesson 14; T says goodbye (slide 22).",
      "noi": [
       [
        "Share your screenshot in the class group before the next lesson.",
        "Chia sẻ ảnh chụp màn hình vào nhóm lớp trước buổi sau."
       ],
       [
        "Do not add the magnitudes when the forces are at an angle.",
        "Không cộng độ lớn khi hai lực hợp với nhau một góc."
       ],
       [
        "Read Lesson 14: Newton's first law. Goodbye, class!",
        "Xem trước Bài 14: Định luật 1 Newton. Chào cả lớp!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: vì sao dây phơi bị võng? (11 phút)",
     "en": "Activity 4. Application: why does a washing line sag? (11 min)"
    },
    "slide": [
     20,
     22
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Giải thích ứng dụng thực tế dựa trên tổng hợp và phân tích lực (Phụ lục I: cách đẩy xe sa lầy). Hệ thống kiến thức và từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Explain a real use of adding and resolving forces. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Điểm giữa dây cân bằng: T = F/(2 sin θ); ví dụ F = 400 N, θ = 5° → T ≈ 2 300 N. Trò chơi hộp quà, đúng/sai, ghép thẻ (phần thêm, slide 17–19); phần Ghi nhớ; nhiệm vụ về nhà; lời chào.",
     "en": "The middle of the rope is in equilibrium: T = F/(2 sin θ); 400 N at 5° → about 2 300 N. Mystery boxes, true or false, matching cards (extra); Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Lời giải thích bằng 1–2 câu tiếng Anh; sơ đồ lực chia sẻ vào nhóm lớp. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "A 1–2 sentence explanation in English; a force diagram shared in the class group. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình (slide 20, phần thêm, 3 phút), hỏi “Why does the trick work better when the rope is tight?”; nếu hết giờ giao về nhà. GV chiếu phần tổng kết (slide 21, 3 phút); kiểm tra nhanh 3–5 từ khoá bằng trò chơi ghép thẻ (slide 19) nếu còn giờ, hoặc bằng câu hỏi từ khoá trong phiếu ra lớp; trò chơi hộp quà, đúng/sai (slide 17–18) dùng ở tiết bài tập.",
      "en": "T shows the picture (slide 20, extra, 3 minutes) and asks “Why does the trick work better when the rope is tight?”; if there is no time, it becomes homework. T shows the summary (slide 21, 3 minutes); T quickly checks 3–5 key words with the matching game (slide 19) if there is time, or with the key-word question on the exit ticket; the mystery boxes and true-or-false games (slides 17–18) are for the exercise lesson.",
      "noi": [
       [
        "Why does the trick work better when the rope is tight?",
        "Vì sao cách này hiệu quả hơn khi dây căng?"
       ],
       [
        "Let's sum up the lesson.",
        "Cùng tổng kết bài học."
       ],
       [
        "Match the key words with their meanings.",
        "Ghép từ khoá với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, viết phương trình cân bằng cho điểm giữa dây. Học sinh đọc to các ý chính và từ khoá tiếng Anh; ghép thẻ hoặc làm phiếu ra lớp; ghi nhiệm vụ về nhà.",
      "en": "Ss discuss in pairs for 1 minute and write the balance equation for the middle of the rope. Ss read the main points and the English key words aloud; they match the cards or do the exit ticket; they write down the homework.",
      "noi": [
       [
        "The middle of the rope is in equilibrium.",
        "Điểm giữa dây ở trạng thái cân bằng."
       ],
       [
        "Read the main points aloud.",
        "Đọc to các ý chính."
       ],
       [
        "Write down your homework.",
        "Ghi bài tập về nhà."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; nhóm chia sẻ sơ đồ lên nhóm lớp (2.2.NC1a). Học sinh trả lời câu hỏi “What is the condition for equilibrium?”.",
      "en": "Some Ss answer; groups share their force diagrams in the class group (2.2.NC1a). Ss answer the question “What is the condition for equilibrium?”.",
      "noi": [
       [
        "The angle is small, so the tension is large.",
        "Góc nhỏ nên lực căng lớn."
       ],
       [
        "An object is in equilibrium when the resultant force acting on it is zero.",
        "Vật cân bằng khi hợp lực tác dụng lên nó bằng 0."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: góc θ càng nhỏ thì lực căng càng lớn – cùng ý tưởng với dây treo đèn. GV giao bài tập sách bài tập, phiếu bài tập tiếng Anh (Phụ lục 3 của KHBD), tìm ví dụ lực cân bằng/không cân bằng trong thực tế, chia sẻ sơ đồ lực; dặn xem trước Bài 14; chào lớp (slide 22).",
      "en": "T concludes: the smaller the angle θ, the larger the tension – the same idea as the lamp wires. T sets the workbook exercises and the English worksheet (Appendix 3 of the lesson plan), asks Ss to find real examples of balanced and unbalanced forces and share force diagrams, and to read Lesson 14; T says goodbye (slide 22).",
      "noi": [
       [
        "A small sideways pull can make a very large tension.",
        "Một lực kéo ngang nhỏ có thể tạo lực căng rất lớn."
       ],
       [
        "Read Lesson 14: Newton's first law. Goodbye, class!",
        "Xem trước Bài 14: Định luật 1 Newton. Chào cả lớp!"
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
    "vi": "Chương III. Động lực học",
    "en": "Chapter 3. Dynamics"
   },
   "tieu": {
    "vi": "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực",
    "en": "Lesson 13. Adding and resolving forces. Balanced forces"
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
      "vi": "Thời lượng: 2 tiết · Tuần 12 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 12 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start a new chapter: dynamics.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu chương mới: động lực học."
    ],
    [
     "Kinematics describes motion. Dynamics explains why things move: because of forces.",
     "Động học mô tả chuyển động. Động lực học giải thích vì sao vật chuyển động: do lực."
    ],
    [
     "Lesson 13: adding and resolving forces, and balanced forces.",
     "Bài 13: Tổng hợp và phân tích lực. Cân bằng lực."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 13, please.",
     "Các em mở sách đến Bài 13."
    ],
    [
     "Take out a ruler and a pencil.",
     "Lấy thước kẻ và bút chì ra."
    ]
   ],
   "tu": [
    [
     "dynamics",
     "/daɪˈnæmɪks/",
     "động lực học"
    ],
    [
     "force",
     "/fɔːs/",
     "lực"
    ],
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết (Phụ lục III: tuần 12). Phân bố 45 phút: mục tiêu, từ vựng, khởi động, lực là vectơ (slide 2–6, 10 phút, trong đó 4 phút cho bảng từ vựng ở slide 4); I. Tổng hợp lực (slide 7–8, 8 phút); II. Cân bằng lực, điều kiện cân bằng (slide 9–10, 8 phút); III. Phân tích lực (slide 12–13, 7 phút); năng lực số, AI (slide 14–15, 5 phút); trò chơi Tảng băng trôi (slide 16, 4 phút); tổng kết (slide 21, 3 phút). Slide 11 (thí nghiệm: mô phỏng PhET + video, 6 phút) và slide 20–19 là phần thêm (vận dụng xe sa lầy, hộp quà, đúng sai, ghép thẻ); nếu dùng slide 11 thì rút gọn phần mô phỏng ở slide 14 – dùng ở tiết bài tập hoặc giao về nhà. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Phát biểu định nghĩa lực; nêu được lực là đại lượng vectơ (điểm đặt, phương, chiều, độ lớn).",
       "en": "Define force; state that force is a vector (point of application, line of action, direction, magnitude)."
      },
      {
       "vi": "Phát biểu và vận dụng quy tắc hình bình hành để tổng hợp các lực đồng quy trong một mặt phẳng.",
       "en": "State and use the parallelogram rule to add concurrent forces in a plane."
      },
      {
       "vi": "Dùng hình vẽ phân tích một lực thành các lực thành phần theo các phương xác định (thường vuông góc).",
       "en": "Use a drawing to resolve a force into components along given directions (usually at right angles)."
      },
      {
       "vi": "Phát biểu điều kiện cân bằng của chất điểm: **ΣF⃗ = 0⃗**.",
       "en": "State the condition for a particle to be in equilibrium: **ΣF⃗ = 0⃗**."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: nhận biết, nêu được đặc điểm của lực, quy tắc hình bình hành và điều kiện cân bằng; giải thích ứng dụng thực tế (dây treo đèn, đẩy xe sa lầy); vẽ sơ đồ lực, giải bài tập hợp lực và cân bằng đơn giản; phân tích tình huống thực tế về tương tác và cân bằng lực.",
      "en": "**Skills**: recognise and state the features of a force, the parallelogram rule and the equilibrium condition; explain real uses (lamp wires, freeing a car from mud); draw force diagrams and solve simple problems on resultant forces and equilibrium; analyse real situations with forces."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú; khách quan, trung thực khi quan sát và vẽ sơ đồ lực; tỉ mỉ khi biểu diễn vectơ và tính toán.",
      "en": "**Attitudes**: be curious; be objective and honest when you observe and draw force diagrams; be careful with vectors and calculations."
     }
    }
   ],
   "giang": [
    [
     "Here are today's objectives.",
     "Đây là mục tiêu hôm nay."
    ],
    [
     "Forces are vectors. We add them with a parallelogram.",
     "Lực là vectơ. Ta cộng chúng bằng hình bình hành."
    ]
   ],
   "hoiGV": [
    [
     "What are the four features of a force arrow?",
     "Bốn yếu tố của mũi tên lực là gì?",
     "Point of application, line of action, direction, magnitude (điểm đặt, phương, chiều, độ lớn)."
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
     "concurrent forces",
     "/kənˈkʌrənt ˈfɔːsɪz/",
     "lực đồng quy"
    ],
    [
     "parallelogram",
     "/ˌpærəˈleləɡræm/",
     "hình bình hành"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I; PowerPoint của thầy có slide “Bài học hôm nay” với 4 ý: khái niệm lực tổng hợp; quy tắc hình bình hành; lực cân bằng và không cân bằng; phân tích lực thành các lực thành phần vuông góc."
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Vẽ sơ đồ lực, biểu diễn vectơ theo quy tắc hình bình hành bằng phần mềm vẽ hình hoặc mô phỏng.",
         "en": "Draw force diagrams and add vectors with the parallelogram rule in drawing or simulation software."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng kiểm chứng điều kiện cân bằng của chất điểm chịu nhiều lực.",
         "en": "Use simulation software to check the equilibrium condition of a particle acted on by several forces."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ sơ đồ phân tích lực và lời giải thích (ví dụ cách đẩy xe sa lầy) cho nhóm qua nền tảng số.",
         "en": "Share your force diagrams and explanations (for example, freeing a car from mud) with your group on a digital platform."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Dùng mô phỏng kiểm chứng ΣF⃗ = 0⃗; hiểu cách mô hình số xử lí đại lượng vectơ (theo các thành phần x, y).",
         "en": "Use simulations to check ΣF⃗ = 0⃗; understand how digital models handle vectors (as x and y components)."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Đề xuất thiết kế đơn giản cho hệ thống AI nhận biết mất cân bằng từ cảm biến lực, gia tốc.",
         "en": "Suggest a simple design for an AI system that detects loss of balance from force and acceleration sensors."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Robots and camera gimbals keep their balance with sensors and smart control.",
     "Robot và gimbal máy ảnh giữ thăng bằng nhờ cảm biến và điều khiển thông minh."
    ],
    [
     "Today you will see the physics behind them: balanced forces.",
     "Hôm nay các em sẽ thấy vật lí đằng sau chúng: cân bằng lực."
    ]
   ],
   "hoiGV": [
    [
     "Have you seen a self-balancing scooter or a phone gimbal?",
     "Em đã thấy xe tự cân bằng hay gimbal điện thoại chưa?",
     "Yes/No – they use sensors to stay balanced (dùng cảm biến để giữ thăng bằng)."
    ]
   ],
   "tu": [
    [
     "gimbal",
     "/ˈdʒɪmbl/",
     "thiết bị chống rung (gimbal)"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "component",
     "/kəmˈpəʊnənt/",
     "thành phần"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu AI về robot và gimbal, khung 3439 NLc, NLd). Thực hiện ở slide 14 (vẽ sơ đồ, mô phỏng, chia sẻ) và slide 15 (AI giữ thăng bằng)."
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
        "force (n)",
        "lực",
        "A force is a push or pull that can change the motion or shape of an object."
       ],
       [
        "resultant force (n)",
        "hợp lực",
        "Two people push a box in the same direction. The resultant force is the sum of the two pushing forces."
       ],
       [
        "resolution of forces (n)",
        "phân tích lực",
        "Resolution of a force is the process of replacing a force with two component forces that together have the same effect as the original force."
       ],
       [
        "component force (n)",
        "lực thành phần",
        "A component force is one of the forces obtained when a single force is resolved into two perpendicular directions."
       ],
       [
        "concurrent forces (n)",
        "các lực đồng quy",
        "Concurrent forces are two or more forces whose lines of action pass through the same point."
       ],
       [
        "parallelogram rule (n)",
        "quy tắc hình bình hành",
        "The parallelogram rule is used to determine the resultant of two forces."
       ],
       [
        "equilibrium (n)",
        "trạng thái cân bằng",
        "An object is in equilibrium when the resultant force acting on it is zero."
       ],
       [
        "balanced forces (n)",
        "các lực cân bằng",
        "Balanced forces have a zero resultant, so they produce no change in an object's motion."
       ],
       [
        "unbalanced forces (n)",
        "các lực không cân bằng",
        "Unbalanced forces have a non-zero resultant force."
       ],
       [
        "line of action (n)",
        "giá của lực",
        "The line of action of a force is the straight line along which the force acts."
       ],
       [
        "perpendicular components (n)",
        "các thành phần vuông góc",
        "Resolving a force into perpendicular components makes it easier to solve problems involving forces in different directions."
       ],
       [
        "angle between forces (n)",
        "góc giữa hai lực",
        "The magnitude of the resultant force depends on both the magnitudes of the forces and the angle between forces."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Hợp lực có độ lớn … niutơn và hướng về phía …”",
       "en": "Useful language: “The resultant force is … newtons, acting towards the …”"
      },
      {
       "vi": "Mẫu câu: “Vật cân bằng vì hợp lực tác dụng lên nó bằng 0.”",
       "en": "Useful language: “The object is in equilibrium because the resultant force acting on it is zero.”"
      },
      {
       "vi": "Mẫu câu: “Ta phân tích lực thành hai thành phần vuông góc: … và …”",
       "en": "Useful language: “We resolve the force into two perpendicular components: … and …”"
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
     "Listen and repeat: resultant, parallelogram, equilibrium, perpendicular.",
     "Nghe và nhắc lại: resultant, parallelogram, equilibrium, perpendicular."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hợp lực”?",
     "Từ nào có nghĩa là “hợp lực”?",
     "Resultant force."
    ],
    [
     "A book lies still on a desk. Are the forces on it balanced or unbalanced?",
     "Quyển sách nằm yên trên bàn. Các lực lên nó cân bằng hay không cân bằng?",
     "Balanced forces – the book is in equilibrium (các lực cân bằng)."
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
     "resultant",
     "/rɪˈzʌltənt/",
     "hợp (lực)"
    ],
    [
     "parallelogram",
     "/ˌpærəˈleləɡræm/",
     "hình bình hành"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (parallelogram, equilibrium, perpendicular); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 19, nếu còn giờ) hoặc câu hỏi từ khoá trong phiếu ra lớp (mục Đánh giá của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 8 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất; “giá của lực” (line of action) đã gặp ở slide 6, “lực đồng quy” ở slide 6 và 8."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Tàu chở hàng đi theo hướng nào?",
    "en": "Period 1 · Activity 1. Warm-up: which way does the cargo ship move?"
   },
   "tieu": {
    "vi": "Hai bạn cùng kéo một thùng hàng",
    "en": "Two students pull one box"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bạn buộc hai sợi dây vào một thùng hàng, mỗi bạn kéo với lực 100 N. Thùng có luôn chịu lực kéo tổng cộng 200 N không?",
      "en": "Two students tie two ropes to a box. Each pulls with a force of 100 N. Is the total pull on the box always 200 N?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em dự đoán thế nào?",
       "en": "What is your guess?"
      },
      "chon": [
       {
        "vi": "Chỉ bằng 200 N khi hai dây kéo cùng hướng; kéo theo hai hướng khác nhau thì nhỏ hơn",
        "en": "It is 200 N only when both ropes pull in the same direction; at an angle it is smaller"
       },
       {
        "vi": "Luôn bằng 200 N",
        "en": "It is always 200 N"
       },
       {
        "vi": "Luôn bằng 100 N",
        "en": "It is always 100 N"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực là vectơ nên phải cộng theo hướng: cùng hướng 200 N; hợp góc 60° ≈ 173 N; hợp góc 120° = 100 N (sẽ tính ở slide 8).",
       "en": "Forces are vectors, so direction matters: same direction 200 N; at 60° ≈ 173 N; at 120° = 100 N (we will calculate this on slide 8)."
      }
     }
    }
   ],
   "giang": [
    [
     "Two forces of one hundred newtons. Is the total always two hundred newtons?",
     "Hai lực 100 N. Tổng có luôn là 200 N không?"
    ],
    [
     "Think about the directions of the ropes.",
     "Hãy nghĩ về hướng của các sợi dây."
    ]
   ],
   "hoiGV": [
    [
     "What happens if they pull in opposite directions?",
     "Nếu hai bạn kéo ngược hướng nhau thì sao?",
     "The forces cancel: the resultant is 0 (hợp lực bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for thirty seconds.",
     "Thảo luận với bạn bên cạnh ba mươi giây."
    ]
   ],
   "tu": [
    [
     "rope",
     "/rəʊp/",
     "sợi dây"
    ],
    [
     "pull",
     "/pʊl/",
     "kéo"
    ],
    [
     "newton",
     "/ˈnjuːtn/",
     "niutơn (N)"
    ]
   ],
   "meo": "PowerPoint của thầy vào bài bằng mục lục (I, II, III) và điền khuyết; tình huống hai bạn kéo thùng thêm vào để gây hứng thú, dẫn tới “lực là vectơ” và quy tắc hình bình hành. Kết quả 173 N = 2·100·cos 30°. Rà soát theo tài liệu tập huấn (13/12/2026): khởi động rút còn 1 phút (chỉ chiếu tình huống, học sinh bấm chọn, GV chốt một câu) để dành 4 phút cho bảng từ vựng ở slide 4; cùng với đó slide 7 rút còn 3 phút, slide 15 (AI) còn 2 phút (sơ đồ khối giao về nhà), trò chơi Tảng băng trôi (slide 16) còn 4 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tổng hợp lực",
    "en": "Period 1 · Activity 2.1. Adding forces"
   },
   "tieu": {
    "vi": "Lực là một đại lượng vectơ",
    "en": "Force is a vector"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Lực** là đại lượng đặc trưng cho tác dụng của vật này lên vật khác, làm vật biến dạng hoặc thay đổi vận tốc. Đơn vị: newton (N).",
      "en": "**Force** describes the action of one object on another; it can change an object's shape or velocity. Unit: the newton (N)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Điểm đặt**: gốc mũi tên – nơi lực tác dụng lên vật.",
       "en": "**Point of application**: the tail of the arrow – where the force acts on the object."
      },
      {
       "vi": "**Phương, chiều**: phương và chiều của mũi tên (đường thẳng mang vectơ lực gọi là **giá** của lực).",
       "en": "**Line of action and direction**: the line and direction of the arrow."
      },
      {
       "vi": "**Độ lớn**: độ dài mũi tên theo tỉ xích chọn trước.",
       "en": "**Magnitude**: the length of the arrow, using a chosen scale."
      }
     ]
    },
    {
     "p": {
      "vi": "**PHT 2 (tỉ xích 1 ô ứng với 2 N):** biểu diễn lực kéo 6 N nằm ngang, hướng sang phải → mũi tên dài **3 ô**. Các lực có giá cắt nhau tại một điểm gọi là **lực đồng quy**.",
      "en": "**Worksheet 2 (scale: 1 square = 2 N):** draw a 6 N horizontal pull to the right → an arrow **3 squares** long. Forces whose lines of action meet at one point are **concurrent forces**."
     }
    }
   ],
   "giang": [
    [
     "A force has a size and a direction, so it is a vector.",
     "Lực có độ lớn và hướng, nên lực là vectơ."
    ],
    [
     "We draw a force as an arrow. The tail is the point of application.",
     "Ta vẽ lực bằng một mũi tên. Gốc mũi tên là điểm đặt."
    ],
    [
     "Choose a scale: here one square is two newtons.",
     "Chọn tỉ xích: ở đây một ô ứng với hai niutơn."
    ]
   ],
   "hoiGV": [
    [
     "With the same scale, how long is the arrow for 10 N?",
     "Cùng tỉ xích, lực 10 N dài mấy ô?",
     "5 squares (5 ô)."
    ]
   ],
   "lenh": [
    [
     "Draw the arrow in your notebook with a ruler.",
     "Vẽ mũi tên vào vở bằng thước."
    ]
   ],
   "tu": [
    [
     "point of application",
     "/pɔɪnt əv ˌæplɪˈkeɪʃn/",
     "điểm đặt"
    ],
    [
     "line of action",
     "/laɪn əv ˈækʃn/",
     "giá của lực"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "scale",
     "/skeɪl/",
     "tỉ xích"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo Phụ lục I: “phát biểu định nghĩa lực, nêu lực là đại lượng vectơ”. PowerPoint có “Hoàn thành PHT2 – 2N” (đề bị mất khi đọc), ở đây dựng lại bài biểu diễn lực với tỉ xích 1 ô = 2 N; thầy/cô thay bằng PHT2 gốc nếu khác."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tổng hợp lực",
    "en": "Period 1 · Activity 2.1. Adding forces"
   },
   "tieu": {
    "vi": "Tổng hợp lực – hợp lực. Hai lực cùng phương",
    "en": "Adding forces – the resultant. Two forces along one line"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Tổng hợp lực** là phép thay thế **các lực** tác dụng đồng thời vào cùng một vật bằng **một lực** có tác dụng giống hệt như các lực ấy. Lực thay thế gọi là **hợp lực**: F⃗ = F⃗₁ + F⃗₂ + …",
       "en": "**Adding forces** means replacing **several forces** acting on one object at the same time with **one force** that has exactly the same effect. That force is the **resultant**: F⃗ = F⃗₁ + F⃗₂ + …"
      }
     ]
    },
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Hai lực cùng phương",
           "en": "Two forces along one line"
          },
          {
           "vi": "Phương, chiều của hợp lực",
           "en": "Line and direction of the resultant"
          },
          {
           "vi": "Độ lớn",
           "en": "Magnitude"
          }
         ],
         "hang": [
          [
           {
            "vi": "Cùng chiều (F⃗₁ ↑↑ F⃗₂)",
            "en": "Same direction (F⃗₁ ↑↑ F⃗₂)"
           },
           {
            "vi": "Cùng phương, cùng chiều với hai lực",
            "en": "Same line, same direction as both forces"
           },
           {
            "vi": "**F = F₁ + F₂**",
            "en": "**F = F₁ + F₂**"
           }
          ],
          [
           {
            "vi": "Ngược chiều (F⃗₁ ↑↓ F⃗₂)",
            "en": "Opposite directions (F⃗₁ ↑↓ F⃗₂)"
           },
           {
            "vi": "Cùng phương, cùng chiều với lực có độ lớn lớn hơn",
            "en": "Same line, in the direction of the bigger force"
           },
           {
            "vi": "**F = |F₁ − F₂|**",
            "en": "**F = |F₁ − F₂|**"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai13/hai-luc-cung-phuong.svg",
        "w": 800,
        "h": 330,
        "alt": "Hợp lực của hai lực cùng phương: cùng chiều và ngược chiều (ô tô 400 N, 300 N)",
        "chu": {
         "vi": "SGK: ô tô chịu 400 N hướng về trước, 300 N hướng về sau → hợp lực 100 N hướng về phía trước.",
         "en": "Textbook: a car with 400 N forward and 300 N backward → resultant 100 N forward."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai đội kéo co: đội A kéo 500 N sang trái, đội B kéo 450 N sang phải. Hợp lực tác dụng lên dây là",
       "en": "Tug of war: team A pulls 500 N to the left, team B pulls 450 N to the right. The resultant force on the rope is"
      },
      "chon": [
       {
        "vi": "950 N sang trái",
        "en": "950 N to the left"
       },
       {
        "vi": "50 N sang trái",
        "en": "50 N to the left"
       },
       {
        "vi": "50 N sang phải",
        "en": "50 N to the right"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Ngược chiều: F = 500 − 450 = 50 N, cùng chiều lực lớn hơn (sang trái).",
       "en": "Opposite directions: F = 500 − 450 = 50 N, in the direction of the bigger force (to the left)."
      }
     }
    }
   ],
   "giang": [
    [
     "The resultant force does the same job as all the forces together.",
     "Hợp lực có tác dụng giống hệt tất cả các lực cộng lại."
    ],
    [
     "Same direction: add. Opposite directions: subtract.",
     "Cùng chiều: cộng. Ngược chiều: trừ."
    ],
    [
     "Look at the car: four hundred newtons forward, three hundred newtons backward. The resultant is one hundred newtons forward.",
     "Nhìn chiếc ô tô: 400 N về phía trước, 300 N về phía sau. Hợp lực là 100 N hướng về phía trước."
    ]
   ],
   "hoiGV": [
    [
     "Fill in the blanks: Adding forces is replacing … with … . This force is called the … .",
     "Điền khuyết: Tổng hợp lực là phép thay thế … bằng … . Lực thay thế gọi là … .",
     "the forces acting at the same time on one object / one force with the same effect / resultant (các lực / một lực / hợp lực)."
    ]
   ],
   "lenh": [
    [
     "Complete the sentence in your notebook.",
     "Hoàn thành câu vào vở."
    ]
   ],
   "tu": [
    [
     "resultant",
     "/rɪˈzʌltənt/",
     "hợp lực"
    ],
    [
     "tug of war",
     "/ˌtʌɡ əv ˈwɔː(r)/",
     "kéo co"
    ],
    [
     "opposite",
     "/ˈɒpəzɪt/",
     "ngược chiều"
    ],
    [
     "forward",
     "/ˈfɔːwəd/",
     "về phía trước"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: slide điền khuyết “Tổng hợp lực là phép thay thế ……” rồi slide đáp án; “Lực tổng hợp của hai lực cùng phương” (cùng chiều F = F₁ + F₂; ngược chiều F = |F₁ − F₂|, cùng chiều với lực lớn hơn). Hình mới: ví dụ ô tô lấy đúng SGK (Câu hỏi trang 58: F₁ = 400 N về trước, F₂ = 300 N về sau → 100 N về trước; nguồn: lời giải SGK trên loigiaihay.com). Ví dụ kéo co thêm vào."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tổng hợp lực",
    "en": "Period 1 · Activity 2.1. Adding forces"
   },
   "tieu": {
    "vi": "Tổng hợp hai lực đồng quy: quy tắc hình bình hành",
    "en": "Adding two concurrent forces: the parallelogram rule"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b13-quy-tac-hinh-binh-hanh.svg",
        "w": 520,
        "h": 440,
        "alt": "Quy tắc hình bình hành với F1 = 6 N, F2 = 8 N, góc 60 độ",
        "chu": {
         "vi": "F₁ = 6 N, F₂ = 8 N, α = 60° → F ≈ 12,2 N.",
         "en": "F₁ = 6 N, F₂ = 8 N, α = 60° → F ≈ 12.2 N."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**B1:** Vẽ hai vectơ F⃗₁, F⃗₂ đồng quy tại O.",
          "en": "**Step 1:** Draw F⃗₁ and F⃗₂ from the same point O."
         },
         {
          "vi": "**B2:** Vẽ hình bình hành có hai cạnh liền kề là F⃗₁, F⃗₂.",
          "en": "**Step 2:** Draw a parallelogram with F⃗₁ and F⃗₂ as two adjacent sides."
         },
         {
          "vi": "**B3:** Vẽ đường chéo từ O: đó là hợp lực F⃗.",
          "en": "**Step 3:** Draw the diagonal from O: it is the resultant F⃗."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "**F² = F₁² + F₂² + 2F₁F₂·cos α** (α: góc giữa F⃗₁ và F⃗₂)",
          "en": "**F² = F₁² + F₂² + 2F₁F₂ cos α** (α: the angle between F⃗₁ and F⃗₂)"
         },
         {
          "vi": "α = 90°: **F = √(F₁² + F₂²)**; luôn có |F₁ − F₂| ≤ F ≤ F₁ + F₂",
          "en": "α = 90°: **F = √(F₁² + F₂²)**; always |F₁ − F₂| ≤ F ≤ F₁ + F₂"
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**PHT 3:** Hai lực đồng quy 6 N và 8 N có hợp lực 10 N. Góc giữa hai lực? → Ta thấy 10² = 6² + 8² nên cos α = 0 → **α = 90°**. Hai lực bằng nhau (F₁ = F₂ = F) hợp góc α: hợp lực nằm trên phân giác, **F_hl = 2F·cos(α/2)** – ví dụ SGK: hai tàu kéo, mỗi dây cáp 8 000 N, hợp góc 30° → F_hl = 2 · 8 000 · cos 15° ≈ 15 455 N, hướng về phía trước, lệch 15° so với mỗi dây; nếu góc 90°: F_hl = 8 000√2 ≈ 11 314 N. Khởi động: 2 · 100 · cos 30° ≈ 173 N.",
      "en": "**Worksheet 3:** Two concurrent forces of 6 N and 8 N have a resultant of 10 N. What is the angle between them? → 10² = 6² + 8², so cos α = 0 → **α = 90°**. Two equal forces F at an angle α: the resultant is on the bisector, **F_net = 2F cos(α/2)** – textbook example: two tugboats, 8 000 N in each cable, cables at 30° → F_net = 2 × 8 000 × cos 15° ≈ 15 455 N, forward, 15° from each cable; at 90°: F_net = 8 000√2 ≈ 11 314 N. Warm-up: 2 × 100 × cos 30° ≈ 173 N."
     }
    }
   ],
   "giang": [
    [
     "Put the two forces tail to tail. Complete the parallelogram.",
     "Đặt hai lực chung gốc. Vẽ hoàn chỉnh hình bình hành."
    ],
    [
     "The diagonal from the common point is the resultant.",
     "Đường chéo xuất phát từ điểm chung là hợp lực."
    ],
    [
     "When the angle gets bigger, the resultant gets smaller.",
     "Góc càng lớn thì hợp lực càng nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Six, eight, ten. Which famous triangle is this?",
     "6, 8, 10. Đây là tam giác đặc biệt nào?",
     "A right-angled triangle (tam giác vuông – Pi-ta-go)."
    ],
    [
     "Two 100 N forces at 120 degrees. What is the resultant?",
     "Hai lực 100 N hợp góc 120°. Hợp lực bằng bao nhiêu?",
     "2 × 100 × cos 60° = 100 N."
    ]
   ],
   "lenh": [
    [
     "Draw the parallelogram with a ruler. Measure the diagonal.",
     "Vẽ hình bình hành bằng thước. Đo đường chéo."
    ]
   ],
   "tu": [
    [
     "parallelogram rule",
     "/ˌpærəˈleləɡræm ruːl/",
     "quy tắc hình bình hành"
    ],
    [
     "diagonal",
     "/daɪˈæɡənl/",
     "đường chéo"
    ],
    [
     "adjacent",
     "/əˈdʒeɪsnt/",
     "kề nhau"
    ],
    [
     "bisector",
     "/baɪˈsektə(r)/",
     "đường phân giác"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “Tổng hợp hai lực đồng quy tuân theo quy tắc hình bình hành” B1–B3; “Hoàn thành PHT3 – Ta thấy 10² = 6² + 8²”; phần hai dây cáp: số liệu lấy theo SGK trang 57 (mỗi tàu kéo 8 000 N, góc 30°; đáp số SGK ≈ 15 455 N, lệch 15°; góc 90° đã tính ≈ 11 314 N – nguồn: lời giải SGK trên loigiaihay.com, vietjack.com). Công thức định lí côsin theo SGK, hình dùng lại từ trang bài học (√148 ≈ 12,17 N)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các lực cân bằng và không cân bằng",
    "en": "Period 1 · Activity 2.2. Balanced and unbalanced forces"
   },
   "tieu": {
    "vi": "Các lực cân bằng và không cân bằng",
    "en": "Balanced and unbalanced forces"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Vật đứng yên dưới tác dụng của nhiều lực: hợp lực **bằng 0** → các lực là **các lực cân bằng**, vật ở **trạng thái cân bằng**.",
       "en": "An object at rest under several forces: the resultant is **zero** → the forces are **balanced**, and the object is **in equilibrium**."
      },
      {
       "vi": "Hợp lực **khác 0** → các lực **không cân bằng**; hợp lực này có thể làm **thay đổi vận tốc** của vật.",
       "en": "The resultant is **not zero** → the forces are **unbalanced**; this resultant can **change the velocity** of the object."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai13/sach-can-bang.svg",
        "w": 520,
        "h": 380,
        "alt": "Quyển sách nằm yên trên bàn: trọng lực P hướng xuống, phản lực N hướng lên, bằng nhau",
        "chu": {
         "vi": "Hình 13.5 (vẽ lại): N⃗ + P⃗ = 0⃗.",
         "en": "Figure 13.5 (redrawn): N⃗ + P⃗ = 0⃗."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**PHT 4:** a) Quyển sách nằm yên trên bàn chịu những lực nào? b) Các lực đó có cân bằng không? c) Dùng tay đẩy bút chì chuyển động nhanh dần; quả bóng vừa rơi khỏi mép bàn: vận tốc thay đổi thế nào?",
         "en": "**Worksheet 4:** a) What forces act on a book lying still on a desk? b) Are they balanced? c) A pencil pushed so that it speeds up; a ball that has just rolled off the desk: how does the velocity change?"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Trọng lực P⃗ (hướng xuống) và phản lực N⃗ của bàn (hướng lên). b) Cân bằng, vì sách nằm yên: P⃗ + N⃗ = 0⃗.",
          "en": "a) Weight P⃗ (down) and the normal force N⃗ of the desk (up). b) Balanced, because the book is at rest: P⃗ + N⃗ = 0⃗."
         },
         {
          "vi": "c) Bút chì: độ lớn vận tốc tăng dần, hướng về phía trước (lực đẩy không cân bằng). Quả bóng: vận tốc tăng dần, thành phần thẳng đứng hướng xuống (trọng lực không cân bằng).",
          "en": "c) Pencil: its speed increases, moving forward (the push is unbalanced). Ball: its speed increases, the vertical velocity points down (gravity is unbalanced)."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "If the resultant force is zero, the forces are balanced.",
     "Nếu hợp lực bằng không, các lực cân bằng."
    ],
    [
     "If the resultant is not zero, the velocity changes.",
     "Nếu hợp lực khác không, vận tốc thay đổi."
    ]
   ],
   "hoiGV": [
    [
     "Two balanced forces: what are their features?",
     "Hai lực cân bằng có đặc điểm gì?",
     "On the same object, same line, same size, opposite directions (cùng tác dụng lên một vật, cùng giá, cùng độ lớn, ngược chiều)."
    ],
    [
     "A car moves at a constant velocity. Are the forces on it balanced?",
     "Ô tô chạy với vận tốc không đổi. Các lực lên xe có cân bằng không?",
     "Yes (có) – we study this in Lesson 14."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and complete Worksheet 4.",
     "Làm theo cặp, hoàn thành Phiếu học tập số 4."
    ]
   ],
   "tu": [
    [
     "balanced forces",
     "/ˈbælənst ˈfɔːsɪz/",
     "các lực cân bằng"
    ],
    [
     "unbalanced",
     "/ʌnˈbælənst/",
     "không cân bằng"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực (vuông góc)"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lực, trọng lượng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy: câu hỏi dẫn “vật có thể đứng yên hoặc chuyển động, lúc này lực tác dụng vào vật như thế nào?”; slide điền khuyết “1. Các lực cân bằng / 2. Các lực không cân bằng” và đáp án; PHT4 (quyển sách: trọng lực, phản lực, cân bằng; bút chì; quả bóng rơi khỏi mép bàn). Đặc điểm hai lực cân bằng lấy theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các lực cân bằng và không cân bằng",
    "en": "Period 1 · Activity 2.2. Balanced and unbalanced forces"
   },
   "tieu": {
    "vi": "Điều kiện cân bằng của chất điểm. Vì sao dây treo đèn không bị đứt?",
    "en": "The equilibrium condition. Why don't the lamp wires break?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai13/den-treo.svg",
        "w": 800,
        "h": 440,
        "alt": "Đèn treo bằng hai dây đối xứng, các lực T1, T2, P",
        "chu": {
         "vi": "Ba lực cân bằng: T⃗₁ + T⃗₂ + P⃗ = 0⃗.",
         "en": "Three balanced forces: T⃗₁ + T⃗₂ + P⃗ = 0⃗."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Chất điểm cân bằng khi **ΣF⃗ = F⃗₁ + F⃗₂ + … = 0⃗**.",
          "en": "A particle is in equilibrium when **ΣF⃗ = F⃗₁ + F⃗₂ + … = 0⃗**."
         },
         {
          "vi": "Ba lực cân bằng: hợp lực của hai lực bất kì cân bằng với lực thứ ba.",
          "en": "Three balanced forces: the resultant of any two balances the third."
         }
        ]
       },
       {
        "p": {
         "vi": "Đèn P = 20 N treo bằng hai dây đối xứng, mỗi dây hợp với phương thẳng đứng góc θ: 2T·cos θ = P → **T = P / (2cos θ)**. θ = 30°: T ≈ 11,5 N; θ = 80°: T ≈ 57,6 N. Dây càng căng ngang thì lực căng càng lớn → dễ đứt; treo dây chùng vừa phải để dây không bị đứt.",
         "en": "A 20 N lamp hangs from two equal wires, each at θ to the vertical: 2T cos θ = P → **T = P / (2 cos θ)**. θ = 30°: T ≈ 11.5 N; θ = 80°: T ≈ 57.6 N. The flatter the wires, the larger the tension → they break more easily; let the wires sag a little so they do not break."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The lamp is at rest, so the three forces add up to zero.",
     "Đèn đứng yên, nên ba lực cộng lại bằng không."
    ],
    [
     "The upward parts of the two tensions hold up the weight.",
     "Thành phần hướng lên của hai lực căng giữ trọng lượng đèn."
    ],
    [
     "Flat wires need a very large tension. That is dangerous.",
     "Dây căng gần nằm ngang cần lực căng rất lớn. Điều đó nguy hiểm."
    ]
   ],
   "hoiGV": [
    [
     "Can a wire holding a lamp ever be perfectly horizontal?",
     "Dây treo đèn có thể nằm ngang hoàn toàn không?",
     "No – cos 90° = 0, the tension would have to be infinite (không, lực căng phải vô cùng lớn)."
    ],
    [
     "θ = 60 degrees. How big is each tension compared with the weight?",
     "θ = 60°. Mỗi lực căng lớn bằng bao nhiêu so với trọng lượng?",
     "T = P / (2 cos 60°) = P: each wire pulls with 20 N (bằng trọng lượng, 20 N)."
    ]
   ],
   "lenh": [
    [
     "Write the balance equation first, then calculate.",
     "Viết phương trình cân bằng trước, rồi mới tính."
    ]
   ],
   "tu": [
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "particle",
     "/ˈpɑːtɪkl/",
     "chất điểm"
    ],
    [
     "sag",
     "/sæɡ/",
     "chùng xuống"
    ]
   ],
   "meo": "Theo Phụ lục I: “điều kiện cân bằng của chất điểm ∑F = 0” và ví dụ “tại sao dây treo đèn không bị đứt”. Ví dụ số tự chọn, đã tính: 20/(2·cos 30°) ≈ 11,55 N; 20/(2·cos 80°) ≈ 57,6 N. Hình tự vẽ (θ = 60°, các mũi tên theo tỉ lệ: T₁ = T₂ = P)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Các lực cân bằng và không cân bằng",
    "en": "Period 1 · Activity 2.2. Balanced and unbalanced forces"
   },
   "tieu": {
    "vi": "Kiểm chứng quy tắc hình bình hành và điều kiện cân bằng: mô phỏng và thí nghiệm thật",
    "en": "Check the parallelogram rule and the equilibrium condition: a simulation and a real experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Tổng hợp lực (mô phỏng của Góc Lý Tin)",
          "en": "Adding forces (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-tong-hop-luc.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; F₁ = 3 N, F₂ = 4 N, α = 90° cho hợp lực 5 N",
         "ds": [
          {
           "vi": "Đặt F₁ = 3 N, F₂ = 4 N. Đổi α = 0°, 60°, 90°, 120°, 180°, ghi số chỉ lực kế F₃ cân bằng.",
           "en": "Set F₁ = 3 N, F₂ = 4 N. Try α = 0°, 60°, 90°, 120°, 180°; record the balancing reading F₃."
          },
          {
           "vi": "Bật vẽ hình bình hành: hợp lực nằm ở đâu?",
           "en": "Turn on the parallelogram: where is the resultant?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm thật: các lực cân bằng (Forces in Equilibrium Lab)",
          "en": "Real experiment: forces in equilibrium (lab video)"
         },
         "yt": "xWc0kd-MLac",
         "nguon": "YouTube – kênh Mr Bdubs Math and Physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Forces in Equilibrium Lab”, tác giả “Mr Bdubs Math and Physics”",
         "ds": [
          {
           "vi": "Quan sát: nhiều dây cùng kéo một điểm (vòng nhỏ hoặc nút dây); khi điểm đó nằm yên thì các lực cân bằng.",
           "en": "Watch: several strings pull on one point (a small ring or a knot); when it stays still, the forces are balanced."
          },
          {
           "vi": "Kết luận: hợp lực của hai lực có độ lớn bằng lực thứ ba và ngược chiều với nó (ΣF⃗ = 0⃗).",
           "en": "Conclude: the resultant of two forces is equal in size and opposite in direction to the third force (ΣF⃗ = 0⃗)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm thật: các lực cân bằng (Forces in Equilibrium Lab)",
          "en": "Góc Lý Tin Real experiments: Real experiment: forces in equilibrium (lab video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/xWc0kd-MLac",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video xWc0kd-MLac có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's test the parallelogram rule with a simulation.",
     "Bây giờ chúng ta kiểm tra quy tắc hình bình hành bằng một mô phỏng."
    ],
    [
     "Six and eight at sixty degrees. Predict the sum before I turn it on.",
     "Sáu và tám hợp góc sáu mươi độ. Hãy dự đoán vectơ tổng trước khi thầy/cô bật lên."
    ],
    [
     "Then we watch a real lab. The point stays still, so the forces are balanced.",
     "Sau đó ta xem một thí nghiệm thật. Điểm đó nằm yên, nên các lực cân bằng."
    ]
   ],
   "hoiGV": [
    [
     "What length does the simulation show for the sum?",
     "Mô phỏng cho độ dài vectơ tổng bằng bao nhiêu?",
     "About 12.2, the same as the formula (khoảng 12,2 – khớp công thức)."
    ],
    [
     "In the video, how do we know the forces are balanced?",
     "Trong video, làm sao biết các lực cân bằng?",
     "The point where the strings meet stays still (điểm nối các dây nằm yên)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully and tell me what you see.",
     "Quan sát kĩ và nói cho thầy/cô biết em thấy gì."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ],
    [
     "string",
     "/strɪŋ/",
     "sợi dây"
    ]
   ],
   "meo": "Slide thêm (năng lực số 5.2.NC1b, khung 3439 NLc: dùng mô phỏng kiểm chứng ΣF⃗ = 0⃗). Cần mạng: bấm “▶ Mở ngay trên slide”. Mô phỏng PhET dùng đơn vị ô lưới (không phải N) – coi 1 ô ứng với 1 N. Video tiếng Anh, không phải thí nghiệm SGK; thầy/cô xem trước video để chọn đoạn chiếu (chưa xem được nội dung, chỉ kiểm tra tiêu đề). Có thể dùng thay cho phần mô phỏng ở slide 14. Không có mạng: bỏ qua, làm bảng thành phần x, y ở slide 14 bằng tay. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Phân tích lực",
    "en": "Period 2 · Activity 2.3. Resolving forces"
   },
   "tieu": {
    "vi": "Phân tích lực theo hai phương vuông góc",
    "en": "Resolving a force into two perpendicular components"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Phân tích lực** là phép thay thế một lực bằng hai lực thành phần có tác dụng giống hệt lực đó (làm ngược lại tổng hợp lực).",
          "en": "**Resolving a force** means replacing one force with two component forces that have exactly the same effect (the reverse of adding forces)."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "**Quy tắc:** thường phân tích thành hai lực **vuông góc**, để thành phần này không có tác dụng theo phương của thành phần kia.",
          "en": "**Rule:** we usually resolve into two **perpendicular** forces, so one component has no effect along the other."
         },
         {
          "vi": "**Chú ý:** chỉ phân tích theo hai phương vuông góc khi biết lực có tác dụng theo hai phương đó.",
          "en": "**Note:** only resolve along two perpendicular directions when you know the force acts along those directions."
         },
         {
          "vi": "F⃗ hợp với Ox góc α: **Fₓ = F·cos α; F_y = F·sin α**.",
          "en": "F⃗ at α to Ox: **Fₓ = F cos α; F_y = F sin α**."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai13/keo-xien.svg",
        "w": 800,
        "h": 420,
        "alt": "Lực kéo xiên phân tích thành Fx nằm ngang và Fy thẳng đứng",
        "chu": {
         "vi": "Kéo thùng bằng dây xiên: Fₓ kéo thùng đi, F_y làm thùng ép ít hơn xuống sàn → muốn tính lực ma sát phải biết phản lực, nên phải phân tích lực kéo.",
         "en": "Pulling a box with a slanted rope: Fₓ moves it forward, F_y makes it press less on the floor → to find friction we need the normal force, so we must resolve the pull."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lực kéo 50 N hợp với phương ngang góc 30°. Thành phần nằm ngang là",
       "en": "A 50 N pull is at 30° to the horizontal. Its horizontal component is"
      },
      "chon": [
       {
        "vi": "25 N",
        "en": "25 N"
       },
       {
        "vi": "43,3 N",
        "en": "43.3 N"
       },
       {
        "vi": "50 N",
        "en": "50 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Fₓ = 50·cos 30° ≈ 43,3 N; F_y = 50·sin 30° = 25 N.",
       "en": "Fₓ = 50 cos 30° ≈ 43.3 N; F_y = 50 sin 30° = 25 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Resolving is the opposite of adding.",
     "Phân tích lực là làm ngược lại với tổng hợp lực."
    ],
    [
     "We split one force into a horizontal part and a vertical part.",
     "Ta tách một lực thành phần nằm ngang và phần thẳng đứng."
    ],
    [
     "Only the horizontal part pulls the box forward.",
     "Chỉ phần nằm ngang kéo thùng đi về phía trước."
    ]
   ],
   "hoiGV": [
    [
     "Why do we usually choose two perpendicular directions?",
     "Vì sao thường chọn hai phương vuông góc?",
     "One component has no effect along the other (thành phần này không ảnh hưởng theo phương kia)."
    ]
   ],
   "tu": [
    [
     "resolve",
     "/rɪˈzɒlv/",
     "phân tích (lực)"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint của thầy, mục III: dẫn dắt “cần phân tích một lực thành hai thành phần vuông góc”; khái niệm; 1. Quy tắc; 2. Chú ý; ví dụ “để xác định Fms phải xác định phản lực → phân tích lực kéo thành những thành phần vuông góc”. Hình tự vẽ (PowerPoint mất hình)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Phân tích lực",
    "en": "Period 2 · Activity 2.3. Resolving forces"
   },
   "tieu": {
    "vi": "Phân tích trọng lực của vật trên mặt phẳng nghiêng",
    "en": "Resolving weight on a slope"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b13-mat-phang-nghieng.svg",
        "w": 520,
        "h": 450,
        "alt": "Trọng lực của vật trên mặt phẳng nghiêng phân tích thành P sin alpha và P cos alpha",
        "chu": {
         "vi": "α = 30°: P sin α kéo vật xuống dốc, P cos α ép vật vào mặt nghiêng.",
         "en": "α = 30°: P sin α pulls the object down the slope, P cos α presses it on the slope."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Vật trên mặt phẳng nghiêng góc α, được giữ bởi một lò xo song song với mặt nghiêng. Các lực: **trọng lực P⃗, phản lực N⃗, lực đàn hồi của lò xo**.",
         "en": "An object on a slope at angle α is held by a spring parallel to the slope. The forces: **weight P⃗, normal force N⃗, spring force**."
        }
       },
       {
        "ds": [
         {
          "vi": "**Pₓ = P·sin α**: song song mặt nghiêng, kéo vật xuống dốc (lò xo giữ lại).",
          "en": "**Pₓ = P sin α**: along the slope, pulls the object down (the spring holds it back)."
         },
         {
          "vi": "**P_y = P·cos α**: vuông góc mặt nghiêng, ép vật vào mặt nghiêng; cân bằng với N⃗ → N = P·cos α.",
          "en": "**P_y = P cos α**: perpendicular to the slope, presses the object on it; balanced by N⃗ → N = P cos α."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Vật nặng P = 10 N trên mặt nghiêng 30°. Lực lò xo giữ vật đứng yên (không ma sát) là",
          "en": "A 10 N object on a 30° slope. The spring force that holds it still (no friction) is"
         },
         "chon": [
          {
           "vi": "5 N",
           "en": "5 N"
          },
          {
           "vi": "8,7 N",
           "en": "8.7 N"
          },
          {
           "vi": "10 N",
           "en": "10 N"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "F_lx = P·sin 30° = 10 · 0,5 = 5 N; N = 10·cos 30° ≈ 8,7 N.",
          "en": "F_spring = P sin 30° = 10 × 0.5 = 5 N; N = 10 cos 30° ≈ 8.7 N."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "On a slope, we resolve the weight along the slope and perpendicular to it.",
     "Trên mặt nghiêng, ta phân tích trọng lực theo phương song song và vuông góc với mặt nghiêng."
    ],
    [
     "P sine alpha pulls it down the slope. P cosine alpha presses it on the slope.",
     "P sin α kéo vật xuống dốc. P cos α ép vật vào mặt nghiêng."
    ]
   ],
   "hoiGV": [
    [
     "When the slope gets steeper, which component gets bigger?",
     "Mặt nghiêng càng dốc thì thành phần nào lớn hơn?",
     "P sin α (down the slope) gets bigger; P cos α gets smaller."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "mặt phẳng nghiêng, con dốc"
    ],
    [
     "spring",
     "/sprɪŋ/",
     "lò xo"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: bài vật trên mặt phẳng nghiêng (a. các lực: trọng lực, phản lực, lực kéo đàn hồi của lò xo; b. thành phần kéo vật xuống, thành phần “giữ vật trên mặt phẳng nghiêng” – ở đây diễn đạt chính xác hơn là “ép vật vào mặt nghiêng”). Hình dùng lại từ trang bài học. Kí hiệu Pₓ, P_y theo hệ trục gắn với mặt nghiêng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Vẽ sơ đồ lực và kiểm chứng ΣF⃗ = 0⃗ bằng mô phỏng",
    "en": "Draw force diagrams and check ΣF⃗ = 0⃗ with a simulation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**3.1.NC1a:** mở phần mềm vẽ hình (ví dụ GeoGebra) hoặc mô phỏng cộng vectơ; vẽ F⃗₁ = 6 N, F⃗₂ = 8 N hợp góc 60° theo tỉ xích; dùng công cụ cộng vectơ để vẽ hợp lực, đọc độ lớn (≈ 12,2 N).",
       "en": "**3.1.NC1a:** open drawing software (for example GeoGebra) or a vector addition simulation; draw F⃗₁ = 6 N and F⃗₂ = 8 N at 60° to scale; use the vector tool to draw the resultant and read its size (≈ 12.2 N)."
      },
      {
       "vi": "**5.2.NC1b, NLc:** thêm lực F⃗₃ = −(F⃗₁ + F⃗₂) và kiểm tra tổng ba lực bằng 0⃗. Quan sát: phần mềm lưu mỗi vectơ bằng hai thành phần (x, y) và cộng từng thành phần.",
       "en": "**5.2.NC1b, NLc:** add F⃗₃ = −(F⃗₁ + F⃗₂) and check that the sum of the three forces is 0⃗. Notice: the software stores each vector as two components (x, y) and adds them component by component."
      },
      {
       "vi": "**2.2.NC1a:** chụp màn hình sơ đồ, viết 2–3 câu giải thích (ví dụ cách kéo xe sa lầy, slide 17) và chia sẻ vào nhóm lớp (Zalo, Google Classroom, Padlet…).",
       "en": "**2.2.NC1a:** take a screenshot of your diagram, write 2–3 sentences of explanation (for example, freeing a car from mud, slide 17) and share it with your class group (Zalo, Google Classroom, Padlet…)."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lực",
        "en": "Force"
       },
       {
        "vi": "Fₓ (N)",
        "en": "Fₓ (N)"
       },
       {
        "vi": "F_y (N)",
        "en": "F_y (N)"
       }
      ],
      "hang": [
       [
        {
         "vi": "F₁ = 6 N, 0°",
         "en": "F₁ = 6 N, 0°"
        },
        {
         "vi": "6,00",
         "en": "6.00"
        },
        {
         "vi": "0,00",
         "en": "0.00"
        }
       ],
       [
        {
         "vi": "F₂ = 8 N, 60°",
         "en": "F₂ = 8 N, 60°"
        },
        {
         "vi": "4,00",
         "en": "4.00"
        },
        {
         "vi": "6,93",
         "en": "6.93"
        }
       ],
       [
        {
         "vi": "Hợp lực F",
         "en": "Resultant F"
        },
        {
         "vi": "10,00",
         "en": "10.00"
        },
        {
         "vi": "6,93",
         "en": "6.93"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "F = √(10,00² + 6,93²) ≈ 12,2 N – khớp với quy tắc hình bình hành.",
      "en": "F = √(10.00² + 6.93²) ≈ 12.2 N – the same as the parallelogram rule."
     }
    }
   ],
   "giang": [
    [
     "A computer adds vectors with their x and y components.",
     "Máy tính cộng vectơ bằng các thành phần x và y."
    ],
    [
     "Add all x parts, add all y parts, then use Pythagoras.",
     "Cộng các thành phần x, cộng các thành phần y, rồi dùng Pi-ta-go."
    ]
   ],
   "hoiGV": [
    [
     "If three forces are balanced, what are the sums of the x parts and the y parts?",
     "Nếu ba lực cân bằng thì tổng các thành phần x và tổng các thành phần y bằng bao nhiêu?",
     "Both are zero (đều bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Share your screenshot in the class group before the next lesson.",
     "Chia sẻ ảnh chụp màn hình vào nhóm lớp trước buổi sau."
    ]
   ],
   "tu": [
    [
     "screenshot",
     "/ˈskriːnʃɒt/",
     "ảnh chụp màn hình"
    ],
    [
     "share",
     "/ʃeə(r)/",
     "chia sẻ"
    ],
    [
     "x-component",
     "/ˈeks kəmˌpəʊnənt/",
     "thành phần x"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Năng lực số 3.1.NC1a, 5.2.NC1b, 2.2.NC1a và khung 3439 NLc (Phụ lục I/III). Đã tính: 8·cos 60° = 4,00; 8·sin 60° ≈ 6,93; √(100 + 48) = √148 ≈ 12,17 N. Không có máy tính: giáo viên trình chiếu mô phỏng, học sinh làm bảng thành phần bằng tay; phần chia sẻ giao về nhà."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI giữ thăng bằng cho robot và gimbal",
    "en": "How AI keeps robots and gimbals balanced"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Gimbal** (thiết bị chống rung máy ảnh): cảm biến gia tốc, con quay đo độ nghiêng → bộ điều khiển tính toán → động cơ tạo lực, mô-men ngược lại để giữ máy ảnh cân bằng.",
       "en": "**Gimbal** (camera stabiliser): acceleration and gyro sensors measure the tilt → a controller calculates → motors push back to keep the camera balanced."
      },
      {
       "vi": "**Robot hai chân, xe tự cân bằng:** liên tục đo lực, gia tốc; khi lệch khỏi cân bằng, hệ thống điều chỉnh để hợp lực (và tác dụng quay) trở về 0.",
       "en": "**Two-legged robots, self-balancing scooters:** measure forces and accelerations all the time; when they start to lose balance, the system corrects itself so that the net force (and turning effect) goes back to zero."
      },
      {
       "vi": "**NLd – em thiết kế:** hệ thống AI cảnh báo mất cân bằng (ví dụ cho người già): đầu vào: cảm biến gia tốc (a_x, a_y, a_z), cảm biến lực ở đế giày; xử lí: so sánh với mẫu “đi lại bình thường” đã học từ dữ liệu; đầu ra: rung, báo động khi phát hiện sắp ngã.",
       "en": "**NLd – your design:** an AI system that warns about loss of balance (for example, for elderly people): input: acceleration sensors (a_x, a_y, a_z) and force sensors in the shoes; processing: compare with “normal walking” patterns learnt from data; output: vibrate or sound an alarm when a fall is likely."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong gimbal, cảm biến đóng vai trò gì?",
       "en": "What is the role of the sensors in a gimbal?"
      },
      "chon": [
       {
        "vi": "Cung cấp dữ liệu đầu vào về độ nghiêng, gia tốc",
        "en": "They give input data about tilt and acceleration"
       },
       {
        "vi": "Tạo ra lực giữ máy ảnh",
        "en": "They produce the force that holds the camera"
       },
       {
        "vi": "Hiển thị hình ảnh",
        "en": "They display the picture"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cảm biến là đầu vào; động cơ mới tạo lực (đầu ra).",
       "en": "Sensors are the input; the motors produce the force (output)."
      }
     }
    }
   ],
   "giang": [
    [
     "Sensors measure. The controller decides. The motors act.",
     "Cảm biến đo. Bộ điều khiển quyết định. Động cơ thực hiện."
    ],
    [
     "The goal is simple physics: keep the net force at zero.",
     "Mục tiêu là vật lí đơn giản: giữ hợp lực bằng không."
    ]
   ],
   "hoiGV": [
    [
     "What data would your fall-warning system need?",
     "Hệ thống cảnh báo ngã của em cần dữ liệu gì?",
     "Acceleration, tilt, force on the feet (gia tốc, độ nghiêng, lực ở bàn chân)."
    ]
   ],
   "lenh": [
    [
     "In groups, draw a block diagram: input → processing → output.",
     "Theo nhóm, vẽ sơ đồ khối: đầu vào → xử lí → đầu ra."
    ]
   ],
   "tu": [
    [
     "stabiliser",
     "/ˈsteɪbəlaɪzə(r)/",
     "bộ ổn định"
    ],
    [
     "controller",
     "/kənˈtrəʊlə(r)/",
     "bộ điều khiển"
    ],
    [
     "tilt",
     "/tɪlt/",
     "độ nghiêng"
    ]
   ],
   "meo": "Mục tiêu tích hợp AI (Phụ lục I/III): cách hệ thống AI điều khiển cân bằng lực trong robot, gimbal; khung 3439 NLd: đề xuất hệ thống AI nhận biết mất cân bằng từ cảm biến lực, gia tốc. Ở lớp 10 chỉ nêu ý tưởng hệ thống, không đi sâu điều khiển. Có thể giao sơ đồ khối về nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi “Tảng băng trôi”",
    "en": "Game: “The floating iceberg”"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Câu 1. Một chất điểm chịu tác dụng của một lực có độ lớn 20 N. Hai lực thành phần của lực đó vuông góc với nhau, có độ lớn 12 N và F₂. F₂ bằng",
       "en": "Question 1. A particle is acted on by a 20 N force. Its two perpendicular components are 12 N and F₂. F₂ is"
      },
      "chon": [
       {
        "vi": "8 N",
        "en": "8 N"
       },
       {
        "vi": "16 N",
        "en": "16 N"
       },
       {
        "vi": "18 N",
        "en": "18 N"
       },
       {
        "vi": "32 N",
        "en": "32 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F² = F₁² + F₂² → F₂ = √(400 − 144) = √256 = 16 N.",
       "en": "F² = F₁² + F₂² → F₂ = √(400 − 144) = √256 = 16 N."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu 2. Hai lực F₁ = 6 N, F₂ = 8 N hợp với nhau góc 60°. Hợp lực có độ lớn",
       "en": "Question 2. Two forces F₁ = 6 N and F₂ = 8 N are at 60° to each other. The resultant is"
      },
      "chon": [
       {
        "vi": "14 N",
        "en": "14 N"
       },
       {
        "vi": "12,2 N",
        "en": "12.2 N"
       },
       {
        "vi": "10 N",
        "en": "10 N"
       },
       {
        "vi": "2 N",
        "en": "2 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F² = 36 + 64 + 2·6·8·cos 60° = 148 → F ≈ 12,2 N.",
       "en": "F² = 36 + 64 + 2 × 6 × 8 × cos 60° = 148 → F ≈ 12.2 N."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu 3. Con nhện (trọng lượng 0,1 N) treo dưới sợi tơ; gió thổi theo phương ngang làm sợi tơ lệch 30° so với phương thẳng đứng. Lực gió tác dụng lên nhện khi cân bằng là",
       "en": "Question 3. A spider (weight 0.1 N) hangs on a thread; a horizontal wind pushes the thread to 30° from the vertical. The wind force on the spider in equilibrium is"
      },
      "chon": [
       {
        "vi": "0,05 N",
        "en": "0.05 N"
       },
       {
        "vi": "0,058 N",
        "en": "0.058 N"
       },
       {
        "vi": "0,087 N",
        "en": "0.087 N"
       },
       {
        "vi": "0,2 N",
        "en": "0.2 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "P⃗ + F⃗_gió + T⃗ = 0⃗ → F_gió = P·tan 30° = 0,1 · 0,577 ≈ 0,058 N.",
       "en": "P⃗ + F⃗_wind + T⃗ = 0⃗ → F_wind = P tan 30° = 0.1 × 0.577 ≈ 0.058 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play “The floating iceberg”. Answer correctly to melt the ice!",
     "Chơi “Tảng băng trôi”. Trả lời đúng để làm tan băng!"
    ],
    [
     "For question three, write the balance equation first.",
     "Với câu ba, viết phương trình cân bằng lực trước."
    ]
   ],
   "hoiGV": [
    [
     "In question 3, which three forces act on the spider?",
     "Ở câu 3, ba lực nào tác dụng lên con nhện?",
     "Weight, wind force, tension of the thread (trọng lực, lực gió, lực căng sợi tơ)."
    ]
   ],
   "lenh": [
    [
     "Show your answer card: A, B, C or D.",
     "Giơ thẻ đáp án: A, B, C hoặc D."
    ]
   ],
   "tu": [
    [
     "iceberg",
     "/ˈaɪsbɜːɡ/",
     "tảng băng trôi"
    ],
    [
     "spider",
     "/ˈspaɪdə(r)/",
     "con nhện"
    ],
    [
     "thread",
     "/θred/",
     "sợi tơ, sợi chỉ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò chơi “Tảng băng trôi” 3 câu (đáp án PowerPoint: câu 1 – B, F₂ = 16 N; câu 2 – B; câu 3 – F = P·tan 30° ≈ 0,058 N, có “hướng dẫn thêm câu 3”: viết phương trình cân bằng, tổng hợp lực theo quy tắc hình bình hành). Số liệu đề bị mất khi đọc, đã dựng lại cho khớp đáp số (xem chú thích đầu tệp)."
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
         "vi": "Hai lực 3 N và 4 N vuông góc. Hợp lực bằng",
         "en": "Forces of 3 N and 4 N at right angles. The resultant is"
        },
        "chon": [
         "7 N",
         "1 N",
         "5 N",
         "12 N"
        ],
        "dung": 2,
        "dap": {
         "vi": "√(9 + 16) = 5 N.",
         "en": "√(9 + 16) = 5 N."
        }
       },
       {
        "cau": {
         "vi": "Hai lực 5 N và 12 N. Hợp lực KHÔNG thể bằng",
         "en": "Forces of 5 N and 12 N. The resultant CANNOT be"
        },
        "chon": [
         "7 N",
         "13 N",
         "17 N",
         "18 N"
        ],
        "dung": 3,
        "dap": {
         "vi": "7 N ≤ F ≤ 17 N nên không thể bằng 18 N.",
         "en": "7 N ≤ F ≤ 17 N, so it cannot be 18 N."
        }
       },
       {
        "cau": {
         "vi": "Nêu bốn yếu tố của một vectơ lực.",
         "en": "Name the four features of a force vector."
        },
        "dap": {
         "vi": "Điểm đặt, phương, chiều, độ lớn.",
         "en": "Point of application, line of action, direction, magnitude."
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
         "vi": "Hai lực 10 N bằng nhau hợp góc 120°. Hợp lực bằng",
         "en": "Two equal 10 N forces at 120°. The resultant is"
        },
        "chon": [
         "20 N",
         "10 N",
         "17,3 N / 17.3 N",
         "0 N"
        ],
        "dung": 1,
        "dap": {
         "vi": "F = 2 · 10 · cos 60° = 10 N.",
         "en": "F = 2 × 10 × cos 60° = 10 N."
        }
       },
       {
        "cau": {
         "vi": "Lực 20 N hợp với phương ngang góc 60°. Tính Fₓ và F_y.",
         "en": "A 20 N force is at 60° to the horizontal. Find Fₓ and F_y."
        },
        "dap": {
         "vi": "Fₓ = 20·cos 60° = 10 N; F_y = 20·sin 60° ≈ 17,3 N.",
         "en": "Fₓ = 20 cos 60° = 10 N; F_y = 20 sin 60° ≈ 17.3 N."
        }
       },
       {
        "cau": {
         "vi": "Điều kiện cân bằng của chất điểm là gì?",
         "en": "What is the equilibrium condition of a particle?"
        },
        "dap": {
         "vi": "Hợp lực các lực tác dụng lên vật bằng 0: ΣF⃗ = 0⃗.",
         "en": "The resultant of all the forces is zero: ΣF⃗ = 0⃗."
        }
       },
       {
        "cau": {
         "vi": "Kể ba bộ phận của hệ thống giữ thăng bằng trong gimbal.",
         "en": "Name three parts of the balancing system in a gimbal."
        },
        "dap": {
         "vi": "Cảm biến (đầu vào) – bộ điều khiển (xử lí) – động cơ (đầu ra).",
         "en": "Sensors (input) – controller (processing) – motors (output)."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Mystery boxes! Each team chooses a box.",
     "Hộp quà bí mật! Mỗi đội chọn một hộp."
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
     "You have thirty seconds.",
     "Các em có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Phần thêm (tiết bài tập). Đáp số đã tính lại: 2·10·cos 60° = 10 N; 20·sin 60° ≈ 17,32 N."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Lực là đại lượng vectơ.",
        "en": "Force is a vector.",
        "dung": true,
        "giai": {
         "vi": "Đúng: có điểm đặt, phương, chiều, độ lớn.",
         "en": "True: it has a point of application, a line, a direction and a size."
        }
       },
       {
        "vi": "Hợp lực của hai lực luôn lớn hơn mỗi lực thành phần.",
        "en": "The resultant of two forces is always bigger than each force.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ví dụ hai lực ngược chiều 5 N và 3 N có hợp lực 2 N.",
         "en": "False. For example, 5 N and 3 N in opposite directions give 2 N."
        }
       },
       {
        "vi": "Hai lực cân bằng phải cùng tác dụng lên một vật.",
        "en": "Two balanced forces must act on the same object.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khi các lực tác dụng lên vật không cân bằng, vận tốc của vật thay đổi.",
        "en": "When the forces on an object are unbalanced, its velocity changes.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Phân tích lực là phép làm ngược lại với tổng hợp lực.",
        "en": "Resolving a force is the reverse of adding forces.",
        "dung": true,
        "giai": {
         "vi": "Đúng, cũng theo quy tắc hình bình hành.",
         "en": "True, it also uses the parallelogram rule."
        }
       },
       {
        "vi": "Trên mặt phẳng nghiêng, thành phần P·cos α kéo vật xuống dốc.",
        "en": "On a slope, the component P cos α pulls the object down the slope.",
        "dung": false,
        "giai": {
         "vi": "Sai. P·sin α kéo vật xuống dốc; P·cos α ép vật vào mặt nghiêng.",
         "en": "False. P sin α pulls it down the slope; P cos α presses it on the slope."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Is it true or false? Show me your card.",
     "Đúng hay sai? Giơ thẻ lên."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Correct it in English.",
     "Vì sao sai? Sửa lại bằng tiếng Anh.",
     "Students say the correct statement (học sinh nói câu đúng)."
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
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Ghép thuật ngữ Anh – Việt",
    "en": "Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "resultant force",
        "hợp lực"
       ],
       [
        "concurrent forces",
        "các lực đồng quy"
       ],
       [
        "parallelogram rule",
        "quy tắc hình bình hành"
       ],
       [
        "balanced forces",
        "các lực cân bằng"
       ],
       [
        "resolution of forces",
        "phân tích lực"
       ],
       [
        "component force",
        "lực thành phần"
       ],
       [
        "equilibrium",
        "trạng thái cân bằng"
       ],
       [
        "tension",
        "lực căng"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Come to the board and match the cards. Read each word aloud.",
     "Lên bảng ghép thẻ. Đọc to từng từ."
    ]
   ],
   "hoiGV": [
    [
     "What is the opposite of “adding forces”?",
     "Ngược lại với “tổng hợp lực” là gì?",
     "Resolution of forces – resolving a force (phân tích lực)."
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
   "meo": "Phần thêm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): 7 trong 8 cặp thẻ là từ khoá của bảng từ vựng slide 4 (viết đúng như bảng Lesson 8), dùng làm bước kiểm tra nhanh từ vựng cuối bài; thiếu giờ thì chỉ ghép 3–5 cặp, hoặc dùng câu hỏi từ khoá trong phiếu ra lớp."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: vì sao dây phơi bị võng?",
    "en": "Period 2 · Activity 4. Application: why does a washing line sag?"
   },
   "tieu": {
    "vi": "Kéo xe bị sa lầy bằng một sợi dây",
    "en": "Pulling a car out of the mud with a rope"
   },
   "khoi": [
    {
     "hinh": "vl10-bai13/xe-sa-lay.svg",
     "w": 800,
     "h": 400,
     "alt": "Nhìn từ trên: dây căng giữa xe và gốc cây, kéo ngang ở giữa dây",
     "chu": {
      "vi": "Buộc dây thật căng từ xe đến gốc cây rồi kéo ngang ở giữa dây.",
      "en": "Tie a rope tightly from the car to a tree, then pull the middle of the rope sideways."
     }
    },
    {
     "p": {
      "vi": "Điểm giữa dây cân bằng: 2T·sin θ = F → **T = F / (2sin θ)**. Ví dụ: kéo ngang F = 400 N, dây lệch θ = 5°: T = 400 / (2 · 0,0872) ≈ **2 300 N** – gần gấp 6 lần lực kéo! Lực căng lớn này kéo xe ra khỏi chỗ lầy.",
      "en": "The middle of the rope is in equilibrium: 2T sin θ = F → **T = F / (2 sin θ)**. Example: a 400 N sideways pull, θ = 5°: T = 400 / (2 × 0.0872) ≈ **2 300 N** – almost 6 times the pull! This large tension pulls the car out of the mud."
     }
    }
   ],
   "giang": [
    [
     "A small sideways pull can make a very large tension in the rope.",
     "Một lực kéo ngang nhỏ có thể tạo lực căng rất lớn trong dây."
    ],
    [
     "This is the same idea as the lamp wires, used in a smart way.",
     "Đây là cùng ý tưởng với dây treo đèn, được dùng một cách thông minh."
    ]
   ],
   "hoiGV": [
    [
     "Why does the trick work better when the rope is tight?",
     "Vì sao cách này hiệu quả hơn khi dây căng?",
     "θ is small, so sin θ is small and T is large (θ nhỏ → T lớn)."
    ]
   ],
   "tu": [
    [
     "mud",
     "/mʌd/",
     "bùn"
    ],
    [
     "stuck",
     "/stʌk/",
     "bị mắc kẹt"
    ],
    [
     "sideways",
     "/ˈsaɪdweɪz/",
     "sang ngang"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Phần thêm theo Phụ lục I (“giải thích ứng dụng thực tế dựa trên quy tắc tổng hợp và phân tích lực, ví dụ cách đẩy xe sa lầy”); ví dụ số tự chọn, đã tính: 400/(2·sin 5°) ≈ 2 295 N. Có thể giao về nhà kèm nhiệm vụ chia sẻ sơ đồ (2.2.NC1a, slide 14)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: vì sao dây phơi bị võng?",
    "en": "Period 2 · Activity 4. Application: why does a washing line sag?"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực là vectơ. **Tổng hợp lực**: thay nhiều lực bằng một hợp lực; hai lực đồng quy theo **quy tắc hình bình hành**: F² = F₁² + F₂² + 2F₁F₂cos α.",
       "en": "Force is a vector. **Adding forces**: replace several forces with one resultant; two concurrent forces follow the **parallelogram rule**: F² = F₁² + F₂² + 2F₁F₂ cos α."
      },
      {
       "vi": "**Cân bằng lực**: ΣF⃗ = 0⃗ → vật cân bằng; hợp lực khác 0 → vận tốc thay đổi.",
       "en": "**Balanced forces**: ΣF⃗ = 0⃗ → equilibrium; a non-zero resultant → the velocity changes."
      },
      {
       "vi": "**Phân tích lực**: thường theo hai phương vuông góc: Fₓ = F·cos α, F_y = F·sin α; trên mặt nghiêng: P·sin α, P·cos α.",
       "en": "**Resolving forces**: usually along two perpendicular directions: Fₓ = F cos α, F_y = F sin α; on a slope: P sin α, P cos α."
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
       "vi": "Ôn lại nội dung chính của bài, làm bài tập trong sách bài tập.",
       "en": "Review the main points and do the workbook exercises."
      },
      {
       "vi": "Tìm hiểu thêm một số cặp lực cân bằng và không cân bằng trong thực tế; chia sẻ sơ đồ lực vào nhóm lớp (slide 14).",
       "en": "Find more examples of balanced and unbalanced forces in real life; share your force diagrams in the class group (slide 14)."
      },
      {
       "vi": "Xem trước Bài 14: Định luật 1 Newton.",
       "en": "Read Lesson 14: Newton's first law."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up: add forces with a parallelogram, resolve them into components.",
     "Cùng tổng kết: tổng hợp lực bằng hình bình hành, phân tích lực thành các thành phần."
    ],
    [
     "Balanced forces mean zero resultant force. Thank you, class!",
     "Các lực cân bằng nghĩa là hợp lực bằng không. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What is the condition for equilibrium?",
     "Điều kiện cân bằng là gì?",
     "The resultant force is zero (hợp lực bằng 0)."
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
     "Newton's first law",
     "/ˈnjuːtnz fɜːst lɔː/",
     "định luật 1 Newton"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phần “Vận dụng”: ôn lại nội dung chính, làm bài tập sách bài tập; tìm hiểu thêm một số cặp lực cân bằng và không cân bằng trong thực tế; xem trước Bài 14: Định luật I Newton."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 14. Định luật 1 Newton.",
      "en": "See you in Lesson 14. Newton's first law."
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
