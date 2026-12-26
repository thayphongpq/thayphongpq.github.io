/* Bài giảng song ngữ – Vật lí 10 – Bài 22. Thực hành: Tổng hợp lực
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 22. Thực hành Tổng hợp lực.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     tiến trình theo PowerPoint: trò “Đào vàng” 6 câu, I. Tổng hợp hai lực đồng quy (dụng cụ, thảo luận 3 câu, các bước,
     Bảng 22.1, nhận xét, phương án khác), II. Tổng hợp hai lực song song cùng chiều (dụng cụ, thảo luận, các bước 1–9,
     Bảng 22.2, nhận xét, phương án khác).
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 21;
     năng lực số 1.3.NC1a, 3.2.NC1a, 5.1.NC1a; mục tiêu tích hợp AI (thu thập, xử lí dữ liệu thực nghiệm như khâu “huấn luyện”);
     khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b22-thuc-hanh-tong-hop-luc.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: tự vẽ trong thư mục vl10-bai22/ (sơ đồ bố trí minh hoạ, không phải hình SGK); hai-luc-dong-quy.svg, hai-luc-song-song.svg
   là bản sao song ngữ của ../bai/hinh/vl10-b22-hai-luc-dong-quy.svg, ../bai/hinh/vl10-b22-hai-luc-song-song.svg.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: F_tn – hợp lực đo bằng thí nghiệm; F_lt – hợp lực tính theo lí thuyết (như PowerPoint: Ftn, Flt).
   Thầy/cô nên kiểm tra lại:
   - Bảng 22.1 trong PowerPoint có số liệu KHÔNG khớp công thức: với F₁ = 2 N, F₂ = 2,5 N, α = 60° thì F_lt = 3,91 N (PowerPoint ghi 3,64);
     với α = 120°, F₂ = 3,3 N thì F_lt = 2,88 N (PowerPoint ghi 3,90) và F_tn = 3,80 N là không thể (lớn hơn hợp lực cực đại ở góc này).
     Bài giảng giữ F₁, F₂, α của PowerPoint, tính lại F_lt và dùng F_tn là SỐ LIỆU MINH HOẠ (ghi rõ trên slide).
   - Bảng 22.2 (lực song song) lấy đúng số liệu PowerPoint; đã kiểm tra OA_lt = AB·F₂/(F₁ + F₂) khớp PowerPoint.
   - Bước 8 của PowerPoint (“lặp lại các bước … 2 lần nữa”) có lỗi gõ dãy số bước; slide ghi gọn “lặp lại bước 2 – 7 thêm 2 lần”.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (Bảng 22.1, 22.2, bảng tính, bài về nhà) – đúng; SGK không có bảng số liệu thật
   (Bảng 22.1, 22.2 là bảng trống cho học sinh, lời giải vietjack.com chỉ có bảng mẫu) nên giữ số liệu minh hoạ. Hình: sửa dong-quy-bo-tri.svg
   (kí tự ≡ không hiển thị; hợp lực F₁ + F₂ không cùng phương dây cao su → vẽ lại F₂ cho hợp lực thẳng đứng, thêm hình bình hành nét đứt,
   F_tn cùng độ dài hợp lực, viết chỉ số dưới), song-song-bo-tri.svg (nhãn F₁, F₂ đè mũi tên), do-tu-dong.svg (F_lt, F_tn có chỉ số dưới);
   hai hình dùng chung chuyển sang bản sao song ngữ (nhãn tiếng Anh, dấu chấm thập phân). Thêm slide 9 thí nghiệm (PhET Vector Addition +
   video YouTube H9katVGy29o “Vật Lí 10 Bài 22- Thực hành Tổng hợp lực”) → 22 slide, đã đánh số lại các chỗ nhắc slide. Tiếng Anh:
   “sizes/size” → “magnitudes/magnitude”, “What would happen if … is” → “What happens if … is”. Thêm khbd (7 hoạt động).
   Thầy cần xem lại: nội dung video (mới kiểm tra tiêu đề); các thao tác trong mô phỏng PhET (màn Explore 2D, lưới toạ độ cực).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (6'), HĐ2.1. (10'), HĐ2.2. (24'), HĐ2.3. (5'), HĐ2.4. (22'), HĐ3. (13'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai22",
 "tomTat": "../#/bai/bai-22-thuc-hanh-tong-hop-luc",
 "tieuDe": {
  "vi": "Bài 22. Thực hành: Tổng hợp lực",
  "en": "Lesson 22. Practical: Adding forces"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 21 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Mỗi nhóm một bộ dụng cụ phần I: bảng thép, hai lực kế ống 5 N có đế nam châm, thước đo góc in trên tấm nhựa trong, đế nam châm có móc, dây chỉ, dây cao su, giá đỡ đế ba chân, bút đánh dấu, dây rọi.",
     "en": "One set per group for part I: steel board, two 5 N tube force meters with magnetic bases, a clear plastic protractor, a magnetic base with a hook, thread, a rubber band, a stand on a tripod base, a marker pen, a plumb line."
    },
    {
     "vi": "Mỗi nhóm một bộ dụng cụ phần II: hai lò xo xoắn (tối đa 5 N), thanh treo 400 mm có thước và ba con trượt có móc, các quả nặng 50 g, hai đế nam châm.",
     "en": "One set per group for part II: two coil springs (5 N maximum), a 400 mm bar with a scale and three sliding hooks, 50 g masses, two magnetic bases."
    },
    {
     "vi": "Mẫu báo cáo thực hành in sẵn (Bảng 22.1, 22.2); một trang tính dùng chung của lớp (Google Trang tính) đã kẻ sẵn các cột.",
     "en": "Printed lab report sheets (Tables 22.1 and 22.2); one shared class spreadsheet with the columns ready."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay (chế độ độ), thước kẻ, giấy kẻ ô.",
     "en": "Physics 10 textbook, notebook, calculator (degree mode), ruler, squared paper."
    },
    {
     "vi": "Đọc trước Bài 22, ôn Bài 13 (tổng hợp lực) và Bài 21 (moment lực); mỗi nhóm một điện thoại để chụp ảnh và nhập số liệu vào trang tính.",
     "en": "Read Lesson 22; review Lesson 13 (adding forces) and Lesson 21 (moments); one phone per group for photos and the spreadsheet."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng, câu lệnh thực hành song ngữ; báo cáo kết quả theo mẫu câu tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, tên dụng cụ và vài câu lệnh tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 1 “Master of Motion – The Physics of Road Safety”, Bài 22 là bài cuối chương Động lực học; nhóm dùng cách đo và tính sai số của bài này cho phần đo đạc của dự án). Lớp chuyên sâu: Mức 4 – dạy và viết báo cáo thực hành toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and lab instructions; Ss report their results with English sentence frames. New classes: Level 1 – only the vocabulary list, the names of the equipment and a few English instructions. Stronger classes: Level 3 – add the end-of-chapter project (Project 1 “Master of Motion – The Physics of Road Safety”; Lesson 22 is the last lesson of the Dynamics chapter, and groups use the measuring and error methods of this practical for the measurements in the project). Advanced classes: Level 4 – teach the lesson and write the lab report entirely in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "resultant force",
     "am": "/rɪˈzʌltənt fɔːs/",
     "nghia": "hợp lực",
     "cau": "The resultant force has the same effect as the two forces acting together."
    },
    {
     "tu": "concurrent forces",
     "am": "/kənˈkʌrənt ˈfɔːsɪz/",
     "nghia": "các lực đồng quy",
     "cau": "Two concurrent forces act at the same point, here the knot where the threads meet."
    },
    {
     "tu": "parallelogram rule",
     "am": "/ˌpærəˈleləɡræm ruːl/",
     "nghia": "quy tắc hình bình hành",
     "cau": "By the parallelogram rule, the diagonal drawn from the common point represents the resultant force."
    },
    {
     "tu": "parallel forces",
     "am": "/ˈpærəlel ˈfɔːsɪz/",
     "nghia": "các lực song song",
     "cau": "The resultant of two parallel forces in the same direction equals the sum of their magnitudes."
    },
    {
     "tu": "force meter",
     "am": "/fɔːs ˈmiːtə(r)/",
     "nghia": "lực kế",
     "cau": "Set the force meter to zero and read it with your eyes level with the scale."
    },
    {
     "tu": "protractor",
     "am": "/prəˈtræktə(r)/",
     "nghia": "thước đo góc",
     "cau": "Put the centre of the protractor exactly at the knot to measure the angle between the two forces."
    },
    {
     "tu": "plumb line",
     "am": "/ˈplʌm laɪn/",
     "nghia": "dây rọi",
     "cau": "Use a plumb line to check that the strings holding the bar hang vertically."
    },
    {
     "tu": "theoretical value / experimental value",
     "am": "/ˌθɪəˈretɪkl ˈvæljuː/ · /ɪkˌsperɪˈmentl ˈvæljuː/",
     "nghia": "giá trị lí thuyết / giá trị thực nghiệm",
     "cau": "We compare the experimental value of the resultant with the theoretical value calculated from the formula."
    },
    {
     "tu": "relative error",
     "am": "/ˈrelətɪv ˈerə(r)/",
     "nghia": "sai số tỉ đối",
     "cau": "The relative error between the two values is only about 3 percent, so the rule is confirmed."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách tiến hành",
       "en": "Describing the method"
      },
      "mau": [
       "First, we set the force meters to zero. Then we pull the knot to point A₁.",
       "We measure the angle between the two threads with the protractor."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo số đo có đơn vị",
       "en": "Reporting measurements with units"
      },
      "mau": [
       "The first force is 2.0 newtons and the angle between the forces is 60 degrees.",
       "The experimental value of the resultant is … newtons."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh lí thuyết và thực nghiệm",
       "en": "Comparing theory and experiment"
      },
      "mau": [
       "The experimental value is close to the theoretical value.",
       "The relative error is about … percent, so the result agrees with the parallelogram rule."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân sai số",
       "en": "Explaining causes of error"
      },
      "mau": [
       "One cause of error is that the force meter was not set to zero.",
       "To reduce the error, we read the scale at eye level and repeat the measurement three times."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, nghe và làm theo câu lệnh thực hành, đọc số liệu lên trang tính chung, nêu nguyên nhân sai số, sửa câu Đúng hay sai và viết kết luận báo cáo thực hành.",
     "en": "Ss use English when they name the equipment, follow the lab instructions, read out their data for the shared spreadsheet, give causes of error, correct the true-or-false statements and write the conclusion of the lab report."
    }
   },
   "c4": {
    "content": {
     "vi": "Kiểm chứng quy tắc hình bình hành: F = √(F₁² + F₂² + 2F₁F₂cos α); kiểm chứng quy tắc hợp lực song song cùng chiều: F = F₁ + F₂, F₁·OA = F₂·OB; giá trị lí thuyết, giá trị thực nghiệm và sai số tỉ đối.",
     "en": "Testing the parallelogram rule: F = √(F₁² + F₂² + 2F₁F₂cos α); testing the rule for parallel forces in the same direction: F = F₁ + F₂, F₁·OA = F₂·OB; theoretical value, experimental value and relative error."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả cách làm, báo cáo số đo có đơn vị, so sánh lí thuyết – thực nghiệm và giải thích sai số; làm việc nhóm bằng câu lệnh tiếng Anh ngắn.",
     "en": "Use the key words and the sentence frames in b) to describe the method, report measurements with units, compare theory and experiment and explain errors; work in groups with short English instructions."
    },
    "cognition": {
     "vi": "Lập giả thuyết (O gần A hay B), thiết kế và tiến hành thí nghiệm, xử lí số liệu bằng bảng tính, đánh giá độ tin cậy của kết quả, đề xuất phương án khác.",
     "en": "Make a hypothesis (is O closer to A or B?), plan and carry out the experiment, process data in a spreadsheet, judge how reliable the results are and suggest another method."
    },
    "culture": {
     "vi": "Trung thực với số liệu thật (không chép số liệu mẫu); an toàn và giữ gìn dụng cụ; dữ liệu thực nghiệm như dữ liệu “huấn luyện” AI – dữ liệu sai cho kết quả sai.",
     "en": "Honesty with real data (never copy sample data); safety and care of the equipment; experimental data as AI “training” data – wrong data gives wrong results."
    }
   },
   "phieu": {
    "tomTat": [
     "The resultant of two concurrent forces F₁ and F₂ at an angle α is found with the parallelogram rule: F = √(F₁² + F₂² + 2F₁F₂cos α). The larger the angle α, the smaller the resultant; it lies between |F₁ − F₂| and F₁ + F₂.",
     "The resultant of two parallel forces in the same direction has the same direction, a magnitude F = F₁ + F₂, and acts at a point O between A and B such that F₁·OA = F₂·OB, closer to the bigger force.",
     "In a practical we compare the experimental value with the theoretical value. The relative error is δ = |F_tn − F_lt| / F_lt × 100%."
    ],
    "viDu": {
     "de": "Two concurrent forces F₁ = 3.0 N and F₂ = 4.0 N act at right angles (α = 90°). A group measures the resultant with one force meter and reads 4.8 N. Find the theoretical value of the resultant and the relative error.",
     "buoc": [
      "Step 1 – Identify the known values: F₁ = 3.0 N, F₂ = 4.0 N, α = 90°, so cos α = 0; experimental value F_tn = 4.8 N.",
      "Step 2 – Write the formula and calculate the theoretical value: F_lt = √(F₁² + F₂² + 2F₁F₂cos α) = √(9.0 + 16 + 0) = √25 = 5.0 N.",
      "Step 3 – Calculate the relative error and conclude: δ = |4.8 − 5.0| / 5.0 × 100% = 4%. The experimental value is close to the theoretical value, so the result agrees with the parallelogram rule."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two concurrent forces have magnitudes of 6 N and 8 N. Which value CANNOT be the magnitude of their resultant?",
      "chon": [
       "2 N",
       "10 N",
       "14 N",
       "16 N"
      ],
      "dung": 3,
      "dap": "D. The resultant lies between |8 − 6| = 2 N and 8 + 6 = 14 N, so 16 N is impossible."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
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
        "plumb line",
        "dây rọi"
       ],
       [
        "relative error",
        "sai số tỉ đối"
       ]
      ],
      "dap": "1 – hợp lực; 2 – các lực đồng quy; 3 – dây rọi; 4 – sai số tỉ đối."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: When the angle between two concurrent forces increases, the magnitude of their resultant ______. The resultant of two parallel forces in the same direction acts at a point ______ to the bigger force.",
      "dap": "decreases; closer."
     },
     {
      "loai": "dungSai",
      "de": "Two concurrent forces F₁ = 3 N and F₂ = 4 N act on the same point. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "When the angle between the forces is 0°, the resultant is 7 N.",
        "dung": true
       },
       {
        "en": "When the angle between the forces is 90°, the resultant is 5 N.",
        "dung": true
       },
       {
        "en": "When the angle between the forces is 180°, the resultant is 7 N.",
        "dung": false
       },
       {
        "en": "The resultant is always larger than each of the two forces.",
        "dung": false
       }
      ],
      "dap": "a True: F = 3 + 4 = 7 N. b True: F = √(9 + 16) = 5 N. c False: the forces are opposite, F = 4 − 3 = 1 N. d False: e.g. at 180° the resultant (1 N) is smaller than both forces."
     },
     {
      "loai": "tinh",
      "de": "In experiment I a group sets F₁ = 2.0 N, F₂ = 2.5 N and α = 60°. With one force meter they measure the resultant as 3.80 N. Calculate the theoretical value of the resultant and the relative error.",
      "dap": "F_lt = √(2.0² + 2.5² + 2 × 2.0 × 2.5 × cos 60°) = √(4.0 + 6.25 + 5.0) = √15.25 ≈ 3.905 N ≈ 3.91 N. δ = |3.80 − 3.905| / 3.905 × 100% ≈ 2.7% (as in Table 22.1)."
     },
     {
      "loai": "tinh",
      "de": "A light bar AB is 0.50 m long. Two parallel downward forces act on it: F₁ = 2.0 N at A and F₂ = 3.0 N at B. Find the magnitude of the resultant and the distance from A to the point O where it acts.",
      "dap": "F = F₁ + F₂ = 2.0 + 3.0 = 5.0 N, downward. F₁·OA = F₂·OB → OA = AB·F₂ / (F₁ + F₂) = 0.50 × 3.0 / 5.0 = 0.30 m from A (OB = 0.20 m, so O is closer to the bigger force at B)."
     },
     {
      "loai": "giaiThich",
      "de": "Give two causes of error in experiment I (concurrent forces) and explain how to reduce each one.",
      "dap": "Possible answers: the force meters were not set to zero – set them to zero before measuring; the scale was not read at eye level – read it at eye level; the threads were not parallel to the board, so there was friction – keep the threads parallel to the board; the centre of the protractor was not at the knot – put the centre exactly at the knot. Repeating the measurement and taking the mean also reduces random errors."
     },
     {
      "loai": "giaiThich",
      "de": "In experiment I, after removing the two force meters, we pull the knot back to the same point A₁ with only one force meter. Explain why the knot must return to the same point.",
      "dap": "The rubber band is then stretched by the same amount in the same direction, so the single force has the same effect as the two forces acting together. Only a force with the same effect is the resultant, so the reading of that force meter is the experimental value of the resultant."
     }
    ],
    "nguon": "Phiếu do tổ biên soạn theo mẫu Worksheet (Summary – Worked example – câu hỏi nhiều dạng) trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng với Bài 22); số liệu câu 5 lấy theo Bảng 22.1 của bài giảng (F_lt tính lại 3,91 N), các số liệu khác tự đặt; mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "F = √(F₁² + F₂² + 2F₁F₂cos α)",
     "F equals the square root of F one squared plus F two squared plus two F one F two cos alpha",
     "The magnitude of the resultant of two concurrent forces (parallelogram rule)."
    ],
    [
     "F = F₁ + F₂",
     "F equals F one plus F two",
     "The resultant of two parallel forces in the same direction."
    ],
    [
     "F₁·OA = F₂·OB",
     "F one times O A equals F two times O B",
     "The point of action O of the resultant divides AB in the inverse ratio of the forces."
    ],
    [
     "OA = AB·F₂ / (F₁ + F₂)",
     "O A equals A B times F two over F one plus F two",
     "The theoretical distance from A to the point of action of the resultant."
    ],
    [
     "δ = |F_tn − F_lt| / F_lt × 100%",
     "delta equals the absolute value of F experimental minus F theoretical, over F theoretical, times one hundred percent",
     "The relative error between the experimental value and the theoretical value."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lắp đúng dụng cụ, chỉnh lực kế về 0, đọc số đo đúng cách; ghi số liệu thật, trung thực.",
      "en": "Sets up the equipment correctly, sets the force meters to zero and reads them correctly; records real data honestly."
     },
     {
      "vi": "Tính đúng F_lt theo quy tắc hình bình hành và OA_lt theo quy tắc hợp lực song song; tính sai số tỉ đối.",
      "en": "Calculates the theoretical resultant with the parallelogram rule and the theoretical OA with the rule for parallel forces; calculates the relative error."
     },
     {
      "vi": "Rút ra kết luận kiểm chứng quy tắc, nêu được nguyên nhân sai số và cách khắc phục.",
      "en": "Draws a conclusion about the rule, gives causes of error and ways to reduce them."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ và dùng đúng từ khoá: resultant force, concurrent forces, parallelogram rule, relative error.",
      "en": "Names the equipment and uses the key words correctly: resultant force, concurrent forces, parallelogram rule, relative error."
     },
     {
      "vi": "Báo cáo số đo có đơn vị và so sánh theo mẫu “The experimental value is close to the theoretical value …”.",
      "en": "Reports measurements with units and compares them with the frame “The experimental value is close to the theoretical value …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức hợp lực của hai lực đồng quy và đọc bằng tiếng Anh.",
      "en": "Write the formula for the resultant of two concurrent forces and say it in English."
     },
     {
      "vi": "Hai lực 6 N và 8 N vuông góc với nhau. Tính hợp lực. (Đáp số: 10 N)",
      "en": "Two forces of 6 N and 8 N act at right angles. Calculate the resultant. (Answer: 10 N)"
     },
     {
      "vi": "Viết nghĩa của các từ: force meter, protractor, plumb line, relative error.",
      "en": "Write the meanings of: force meter, protractor, plumb line, relative error."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Làm thế nào đo được hợp lực của hai lực? (6 phút)",
     "en": "Activity 1. Warm-up: how can we measure the resultant of two forces? (6 min)"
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
     "vi": "Nắm mục tiêu bài thực hành; ôn quy tắc hình bình hành, moment lực, quy tắc moment; nêu được vấn đề: xác định hợp lực bằng dụng cụ thí nghiệm.",
     "en": "Know the aims of the practical; review the parallelogram rule, moments and the principle of moments; raise the question of finding a resultant with lab equipment."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu, năng lực số 1.3.NC1a, 3.2.NC1a, 5.1.NC1a và AI (NLc, NLd); trò chơi “Đào vàng” 6 câu + 1 ô may mắn.",
     "en": "Objectives, digital skills and AI; the Gold digging game with 6 questions and a lucky box."
    },
    "sanPham": {
     "vi": "Câu trả lời các ô; câu hỏi cuối dẫn vào bài: thay hai lực kế bằng một lực kế sao cho dây cao su dãn như cũ.",
     "en": "The answers; the last answer leads in: replace two force meters by one so the rubber band stretches the same."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, cho các nhóm về vị trí thực hành (slide 1), giới thiệu mục tiêu và năng lực số – AI (slide 2–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); phổ biến luật “Đào vàng” (slide 5): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm; nhắc không động vào dụng cụ khi chưa cho phép.",
      "en": "T greets the class, sends the lab groups to their places (slide 1) and introduces the objectives and the digital-skills and AI tasks (slides 2–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T explains the Gold digging rules (slide 5): an answer in English scores 2 points, in Vietnamese 1 point; T reminds Ss not to touch the equipment until told to.",
      "noi": [
       [
        "Good morning, class. Today is a practical lesson: adding forces. Please go to your lab groups.",
        "Chào cả lớp. Hôm nay là bài thực hành: tổng hợp lực. Các em về nhóm thực hành."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Do not touch the equipment until I say so.",
        "Không động vào dụng cụ khi thầy/cô chưa cho phép."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các nhóm lần lượt chọn ô, thảo luận 15 giây, giơ tay trả lời; GV đọc câu hỏi tiếng Anh, gợi ý từ khoá (parallelogram, moment, resultant).",
      "en": "Ss read the vocabulary list and repeat the words after T; groups take turns to choose a box, discuss for 15 seconds and raise their hands to answer; T reads the questions in English and gives key-word hints (parallelogram, moment, resultant).",
      "noi": [
       [
        "Listen and repeat: concurrent forces, parallelogram, protractor.",
        "Nghe và nhắc lại: concurrent forces, parallelogram, protractor."
       ],
       [
        "Let's dig for gold! Each team chooses a spot.",
        "Cùng đào vàng! Mỗi đội chọn một vị trí."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời; nhóm khác bổ sung; GV mở ô, cộng điểm.",
      "en": "A group representative answers; other groups add to the answer; T opens the box and gives points.",
      "noi": [
       [
        "Can another group add anything?",
        "Nhóm khác có bổ sung gì không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy tắc hình bình hành và quy tắc moment; từ câu 6 nêu nhiệm vụ: kiểm chứng bằng thí nghiệm hai quy tắc tổng hợp lực (khoảng 10 phút, gồm cả slide từ vựng).",
      "en": "T finalises the parallelogram rule and the principle of moments; from question 6, T sets today's task: test the two rules for adding forces by experiment (about 10 minutes, including the vocabulary slide).",
      "noi": [
       [
        "Today we will check two rules by experiment: the parallelogram rule and the rule for parallel forces.",
        "Hôm nay chúng ta kiểm chứng bằng thí nghiệm hai quy tắc: quy tắc hình bình hành và quy tắc hợp lực song song."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Phương án tổng hợp hai lực đồng quy (10 phút)",
     "en": "Activity 2.1. Planning how to add two concurrent forces (10 min)"
    },
    "slide": [
     6,
     8
    ],
    "tiet": 1,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Viết được công thức hợp lực hai lực đồng quy, phân tích lực thành hai thành phần vuông góc, quy tắc hợp lực song song; nêu được dụng cụ và các bước đo F_tn; dự đoán F_lt.",
     "en": "Write the formulas for adding concurrent and parallel forces and resolving a force; name the equipment and the steps to measure F_tn; predict F_lt."
    },
    "noiDung": {
     "vi": "F = √(F₁² + F₂² + 2F₁F₂·cos α); F_x = F·cos θ, F_y = F·sin θ; F₁·OA = F₂·OB; dụng cụ phần I; thảo luận 3 câu; 7 bước tiến hành; mô phỏng PhET và video thí nghiệm thật (slide thêm).",
     "en": "The formulas; the part I equipment; 3 discussion questions; 7 steps; the PhET simulation and a real practical video (extra slide)."
    },
    "sanPham": {
     "vi": "Công thức trong báo cáo; câu trả lời thảo luận nhóm; dự đoán 7 N; 5,83 N; 4,36 N được mô phỏng xác nhận.",
     "en": "The formulas in the report; answers to the discussion; predictions 7 N, 5.83 N, 4.36 N checked by the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu công thức (slide 6), giao câu hỏi nhanh 3 N – 4 N; giới thiệu dụng cụ và giao 3 câu thảo luận (slide 7); chiếu các bước (slide 8); nếu có mạng, giao dự đoán trước khi chạy mô phỏng và chiếu đoạn video (slide 9).",
      "en": "T shows the formulas (slide 6) and asks the quick 3 N – 4 N question; T introduces the equipment and gives 3 discussion questions (slide 7); T shows the method (slide 8); if the Internet is available, Ss make a prediction before T runs the simulation and plays the video (slide 9).",
      "noi": [
       [
        "Copy the two formulas into your report.",
        "Chép hai công thức vào báo cáo."
       ],
       [
        "Look at the equipment. Name each item in English.",
        "Quan sát dụng cụ. Gọi tên từng dụng cụ bằng tiếng Anh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chép công thức, trả lời câu hỏi nhanh; nhóm gọi tên dụng cụ bằng tiếng Anh, thảo luận 2 phút; ghi dự đoán F rồi quan sát mô phỏng, video.",
      "en": "Ss copy the formulas and answer the quick question; groups name the equipment in English and discuss for 2 minutes; Ss write down a prediction of F, then watch the simulation and the video.",
      "noi": [
       [
        "Discuss the three questions in your group. You have two minutes.",
        "Thảo luận ba câu hỏi trong nhóm. Các em có hai phút."
       ],
       [
        "Make a prediction first. Write it down.",
        "Dự đoán trước. Ghi lại dự đoán."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời 3 câu thảo luận; học sinh đọc kết quả mô phỏng và nêu bước “đưa nút dây về A₁”.",
      "en": "A group representative answers the 3 discussion questions; Ss read out the simulation result and explain the step of bringing the knot back to point A₁.",
      "noi": [
       [
        "How do we replace the two forces by one force?",
        "Làm thế nào thay hai lực bằng một lực?"
       ],
       [
        "Why must the threads be parallel to the board?",
        "Vì sao dây chỉ phải song song với mặt bảng?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: muốn xác định hợp lực bằng thí nghiệm phải thay hai lực bằng một lực có cùng tác dụng (dây cao su dãn đến cùng điểm A₁); góc α càng lớn hợp lực càng nhỏ; nhắc an toàn, chỉnh lực kế về 0.",
      "en": "T concludes: to find the resultant by experiment, we replace the two forces by one force with the same effect (the rubber band stretches to the same point A₁); the larger the angle α, the smaller the resultant; T reminds Ss about safety and setting the force meters to zero.",
      "noi": [
       [
        "One force must do the same job as the two forces: the rubber band stretches to the same point.",
        "Một lực phải có tác dụng như hai lực: dây cao su dãn đến cùng một điểm."
       ],
       [
        "Set the force meters to zero first.",
        "Chỉnh lực kế về vạch 0 trước."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tiến hành tổng hợp hai lực đồng quy (24 phút)",
     "en": "Activity 2.2. Adding two concurrent forces: measurements (24 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), problem posing and solving (theoretical reasoning), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Viết được công thức hợp lực hai lực đồng quy, phân tích lực thành hai thành phần vuông góc, quy tắc hợp lực song song; nêu được dụng cụ và các bước đo F_tn; dự đoán F_lt. Đo được F₁, F₂, α, F_tn; tính F_lt, sai số; dùng bảng tính tổ chức và so sánh số liệu (1.3.NC1a); nhận xét, chỉ ra nguyên nhân sai số và phương án khác.",
     "en": "Write the formulas for adding concurrent and parallel forces and resolving a force; name the equipment and the steps to measure F_tn; predict F_lt. Measure F₁, F₂, α and F_tn; calculate F_lt and the error; use a spreadsheet (1.3.NC1a); evaluate, find causes of error, suggest another method."
    },
    "noiDung": {
     "vi": "F = √(F₁² + F₂² + 2F₁F₂·cos α); F_x = F·cos θ, F_y = F·sin θ; F₁·OA = F₂·OB; dụng cụ phần I; thảo luận 3 câu; 7 bước tiến hành; mô phỏng PhET và video thí nghiệm thật (slide thêm). Đo với ba góc khoảng 60°, 90°, 120°; điền Bảng 22.1; công thức bảng tính =SQRT(…COS(RADIANS(…))); nhận xét; phương án ròng rọc – quả cân.",
     "en": "The formulas; the part I equipment; 3 discussion questions; 7 steps; the PhET simulation and a real practical video (extra slide). Measure at about 60°, 90°, 120°; fill in Table 22.1; spreadsheet formulas; evaluation; the pulley method."
    },
    "sanPham": {
     "vi": "Công thức trong báo cáo; câu trả lời thảo luận nhóm; dự đoán 7 N; 5,83 N; 4,36 N được mô phỏng xác nhận. Bảng 22.1 của nhóm (số liệu thật), độ lệch δ (%); số liệu trên trang tính chung; câu trả lời câu hỏi lỗi RADIANS và phương án ròng rọc.",
     "en": "The formulas in the report; answers to the discussion; predictions 7 N, 5.83 N, 4.36 N checked by the simulation. Each group's Table 22.1 with real data and δ (%); data in the shared sheet; answers about the RADIANS error and the pulley method."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu công thức (slide 6), giao câu hỏi nhanh 3 N – 4 N; giới thiệu dụng cụ và giao 3 câu thảo luận (slide 7); chiếu các bước (slide 8); nếu có mạng, giao dự đoán trước khi chạy mô phỏng và chiếu đoạn video (slide 9). GV giao nhóm làm thí nghiệm 10 phút theo các bước, ghi số liệu thật (slide 10); hướng dẫn nhập số liệu và công thức vào trang tính chung (slide 11); giao câu hỏi nhận xét (slide 12).",
      "en": "T shows the formulas (slide 6) and asks the quick 3 N – 4 N question; T introduces the equipment and gives 3 discussion questions (slide 7); T shows the method (slide 8); if the Internet is available, Ss make a prediction before T runs the simulation and plays the video (slide 9). T asks groups to do the experiment for 10 minutes following the steps and to record their real data (slide 10); T shows how to enter the data and formulas in the shared spreadsheet (slide 11); T gives the evaluation questions (slide 12).",
      "noi": [
       [
        "Copy the two formulas into your report.",
        "Chép hai công thức vào báo cáo."
       ],
       [
        "Look at the equipment. Name each item in English.",
        "Quan sát dụng cụ. Gọi tên từng dụng cụ bằng tiếng Anh."
       ],
       [
        "Get into your groups. You have ten minutes. Record what you really measure.",
        "Về nhóm. Các em có mười phút. Ghi đúng những gì đo được."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chép công thức, trả lời câu hỏi nhanh; nhóm gọi tên dụng cụ bằng tiếng Anh, thảo luận 2 phút; ghi dự đoán F rồi quan sát mô phỏng, video. Nhóm phân công: 2 bạn giữ lực kế, 1 bạn đọc góc, 1 bạn ghi số liệu; tính F_lt bằng máy tính cầm tay hoặc bảng tính; GV đi các nhóm hỗ trợ bằng câu lệnh tiếng Anh ngắn (Read at eye level. Set the meter to zero.).",
      "en": "Ss copy the formulas and answer the quick question; groups name the equipment in English and discuss for 2 minutes; Ss write down a prediction of F, then watch the simulation and the video. Groups share the roles: 2 Ss hold the force meters, 1 S reads the angle, 1 S records the data; they calculate the theoretical resultant with a calculator or the spreadsheet; T visits the groups and helps with short English instructions.",
      "noi": [
       [
        "Discuss the three questions in your group. You have two minutes.",
        "Thảo luận ba câu hỏi trong nhóm. Các em có hai phút."
       ],
       [
        "Make a prediction first. Write it down.",
        "Dự đoán trước. Ghi lại dự đoán."
       ],
       [
        "Read the scale at eye level.",
        "Đọc vạch chia với mắt nhìn ngang."
       ],
       [
        "Set the meter to zero before you measure.",
        "Chỉnh lực kế về 0 trước khi đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời 3 câu thảo luận; học sinh đọc kết quả mô phỏng và nêu bước “đưa nút dây về A₁”. Các nhóm nhập số liệu lên trang tính chung, GV chiếu cho cả lớp so sánh; mỗi nhóm nêu một nguyên nhân sai số.",
      "en": "A group representative answers the 3 discussion questions; Ss read out the simulation result and explain the step of bringing the knot back to point A₁. Groups enter their data in the shared spreadsheet and T shows it so the class can compare; each group gives one cause of error.",
      "noi": [
       [
        "How do we replace the two forces by one force?",
        "Làm thế nào thay hai lực bằng một lực?"
       ],
       [
        "Why must the threads be parallel to the board?",
        "Vì sao dây chỉ phải song song với mặt bảng?"
       ],
       [
        "What is your relative error?",
        "Sai số tỉ đối của nhóm em là bao nhiêu?"
       ],
       [
        "Give one cause of error. Use: “One cause of error is …”.",
        "Nêu một nguyên nhân sai số. Dùng mẫu: “Một nguyên nhân gây sai số là …”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: muốn xác định hợp lực bằng thí nghiệm phải thay hai lực bằng một lực có cùng tác dụng (dây cao su dãn đến cùng điểm A₁); góc α càng lớn hợp lực càng nhỏ; nhắc an toàn, chỉnh lực kế về 0. GV chốt: F_tn ≈ F_lt (lệch vài %) → quy tắc hình bình hành được kiểm chứng; nhấn mạnh trung thực, không chép số liệu mẫu. Nhóm thu dọn, nộp bảng số liệu (hết tiết 1).",
      "en": "T concludes: to find the resultant by experiment, we replace the two forces by one force with the same effect (the rubber band stretches to the same point A₁); the larger the angle α, the smaller the resultant; T reminds Ss about safety and setting the force meters to zero. T concludes: the experimental value is close to the theoretical value (a few percent apart), so the parallelogram rule is confirmed; T stresses honesty – never copy sample data. Groups tidy up and hand in their data tables (end of period 1).",
      "noi": [
       [
        "One force must do the same job as the two forces: the rubber band stretches to the same point.",
        "Một lực phải có tác dụng như hai lực: dây cao su dãn đến cùng một điểm."
       ],
       [
        "Set the force meters to zero first.",
        "Chỉnh lực kế về vạch 0 trước."
       ],
       [
        "The experimental value is close to the theoretical value, so the parallelogram rule is confirmed.",
        "Giá trị thực nghiệm gần với giá trị lí thuyết, vậy quy tắc hình bình hành được kiểm chứng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Củng cố tiết 1 (5 phút)",
     "en": "Activity 2.3. Review of period 1 (5 min)"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Đo được F₁, F₂, α, F_tn; tính F_lt, sai số; dùng bảng tính tổ chức và so sánh số liệu (1.3.NC1a); nhận xét, chỉ ra nguyên nhân sai số và phương án khác.",
     "en": "Measure F₁, F₂, α and F_tn; calculate F_lt and the error; use a spreadsheet (1.3.NC1a); evaluate, find causes of error, suggest another method."
    },
    "noiDung": {
     "vi": "Đo với ba góc khoảng 60°, 90°, 120°; điền Bảng 22.1; công thức bảng tính =SQRT(…COS(RADIANS(…))); nhận xét; phương án ròng rọc – quả cân.",
     "en": "Measure at about 60°, 90°, 120°; fill in Table 22.1; spreadsheet formulas; evaluation; the pulley method."
    },
    "sanPham": {
     "vi": "Bảng 22.1 của nhóm (số liệu thật), độ lệch δ (%); số liệu trên trang tính chung; câu trả lời câu hỏi lỗi RADIANS và phương án ròng rọc.",
     "en": "Each group's Table 22.1 with real data and δ (%); data in the shared sheet; answers about the RADIANS error and the pulley method."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm làm thí nghiệm 10 phút theo các bước, ghi số liệu thật (slide 10); hướng dẫn nhập số liệu và công thức vào trang tính chung (slide 11); giao câu hỏi nhận xét (slide 12).",
      "en": "T asks groups to do the experiment for 10 minutes following the steps and to record their real data (slide 10); T shows how to enter the data and formulas in the shared spreadsheet (slide 11); T gives the evaluation questions (slide 12).",
      "noi": [
       [
        "Get into your groups. You have ten minutes. Record what you really measure.",
        "Về nhóm. Các em có mười phút. Ghi đúng những gì đo được."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công: 2 bạn giữ lực kế, 1 bạn đọc góc, 1 bạn ghi số liệu; tính F_lt bằng máy tính cầm tay hoặc bảng tính; GV đi các nhóm hỗ trợ bằng câu lệnh tiếng Anh ngắn (Read at eye level. Set the meter to zero.).",
      "en": "Groups share the roles: 2 Ss hold the force meters, 1 S reads the angle, 1 S records the data; they calculate the theoretical resultant with a calculator or the spreadsheet; T visits the groups and helps with short English instructions.",
      "noi": [
       [
        "Read the scale at eye level.",
        "Đọc vạch chia với mắt nhìn ngang."
       ],
       [
        "Set the meter to zero before you measure.",
        "Chỉnh lực kế về 0 trước khi đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Các nhóm nhập số liệu lên trang tính chung, GV chiếu cho cả lớp so sánh; mỗi nhóm nêu một nguyên nhân sai số.",
      "en": "Groups enter their data in the shared spreadsheet and T shows it so the class can compare; each group gives one cause of error.",
      "noi": [
       [
        "What is your relative error?",
        "Sai số tỉ đối của nhóm em là bao nhiêu?"
       ],
       [
        "Give one cause of error. Use: “One cause of error is …”.",
        "Nêu một nguyên nhân sai số. Dùng mẫu: “Một nguyên nhân gây sai số là …”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: F_tn ≈ F_lt (lệch vài %) → quy tắc hình bình hành được kiểm chứng; nhấn mạnh trung thực, không chép số liệu mẫu. Nhóm thu dọn, nộp bảng số liệu (hết tiết 1).",
      "en": "T concludes: the experimental value is close to the theoretical value (a few percent apart), so the parallelogram rule is confirmed; T stresses honesty – never copy sample data. Groups tidy up and hand in their data tables (end of period 1).",
      "noi": [
       [
        "The experimental value is close to the theoretical value, so the parallelogram rule is confirmed.",
        "Giá trị thực nghiệm gần với giá trị lí thuyết, vậy quy tắc hình bình hành được kiểm chứng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Tổng hợp hai lực song song cùng chiều (22 phút)",
     "en": "Activity 2.4. Adding two parallel forces in the same direction (22 min)"
    },
    "slide": [
     13,
     17
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Nêu được dụng cụ, phương án; đo được F, OA_tn; tính OA_lt = AB·F₂/(F₁ + F₂); so sánh và kết luận về quy tắc hợp lực song song cùng chiều. Đánh giá và khắc phục sự cố khi đo (5.1.NC1a); đưa ảnh thí nghiệm vào phần mềm vẽ lại hình bình hành (3.2.NC1a); mô tả hệ đo tự động, liên hệ quy trình “huấn luyện” AI (NLc, NLd).",
     "en": "Name the equipment and method; measure F and OA_tn; calculate OA_lt; compare and conclude about the rule for parallel forces. Find and fix measuring problems; redraw the parallelogram from a photo; describe an automatic measuring system and link it to AI training."
    },
    "noiDung": {
     "vi": "Dụng cụ phần II, thảo luận 3 câu, 9 bước; Bảng 22.2; kiểm tra F₁·OA = F₂·OB; phương án khác dùng lực kế treo thước. Bảng sự cố – cách khắc phục (lệch số 0, bảng nghiêng, dây cọ bảng, lò xo dãn quá); ảnh → GeoGebra; sơ đồ đầu vào → xử lí → đầu ra; dữ liệu trung thực.",
     "en": "Part II equipment, 3 questions, 9 steps; Table 22.2; check F₁·OA = F₂·OB; another method with a force meter holding the bar. The problem–fix table; photo → GeoGebra; input → processing → output; honest data."
    },
    "sanPham": {
     "vi": "Giả thuyết “O gần lực lớn hơn”; Bảng 22.2 của nhóm; OA_tn ≈ OA_lt; câu trả lời câu hỏi về hình hai lực kế (2,45 N; 1,47 N). Lời giải câu hỏi lệch số 0 (3,8 N); ảnh hình bình hành vẽ lại (có thể làm ở nhà); câu trả lời đầu vào, đầu ra của hệ đo.",
     "en": "The hypothesis; each group's Table 22.2; OA_tn ≈ OA_lt; answers about the two-meter picture (2.45 N; 1.47 N). The zero-error answer (3.8 N); a redrawn parallelogram (may be homework); the input and output of the system."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu dụng cụ, yêu cầu nêu giả thuyết O gần A hay B (slide 13); chiếu các bước (slide 14); giao làm thí nghiệm 10 phút, điền Bảng 22.2 (slide 15); giao câu hỏi nhận xét, phương án khác (slide 16). GV chiếu bảng sự cố, yêu cầu nhóm kiểm tra vạch 0 lực kế, nêu sự cố đã gặp (slide 17); chiếu sơ đồ hệ đo tự động, giao câu hỏi thảo luận cặp 1 phút (slide 18).",
      "en": "T introduces the equipment and asks Ss for a hypothesis: is O closer to A or to B? (slide 13); T shows the method (slide 14); groups do the experiment for 10 minutes and fill in Table 22.2 (slide 15); T gives the evaluation questions and asks for another method (slide 16). T shows the problem–fix table and asks groups to check the zero of their force meters and describe any problems they had (slide 17); T shows the diagram of an automatic measuring system and gives a 1-minute pair discussion (slide 18).",
      "noi": [
       [
        "Where is the point O: closer to A or closer to B? Make a hypothesis.",
        "Điểm O gần A hay gần B? Nêu giả thuyết."
       ],
       [
        "You have ten minutes. Fill in Table 22.2.",
        "Các em có mười phút. Điền Bảng 22.2."
       ],
       [
        "Check the zero of your force meter. What problems did your group have?",
        "Kiểm tra vạch 0 của lực kế. Nhóm em đã gặp sự cố gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lắp dụng cụ, dùng dây rọi kiểm tra dây treo thẳng đứng, đánh dấu vị trí thanh, đo 3 lần, tính OA_lt; trả lời câu hỏi kiểm tra quy tắc. Nhóm đối chiếu sự cố với bảng, tính lực thật khi lực kế lệch 0,1 N; thảo luận đầu vào, đầu ra và vì sao dữ liệu sửa làm AI học sai.",
      "en": "Groups set up the equipment, use a plumb line to check that the strings hang vertically, mark the position of the bar, measure 3 times and calculate the theoretical value of OA; they answer the question that checks the rule. Groups compare their problems with the table and calculate the true force when the meter has a 0.1 N zero error; they discuss the inputs and outputs and why changed data makes an AI learn wrongly.",
      "noi": [
       [
        "Use the plumb line to check that the strings are vertical.",
        "Dùng dây rọi kiểm tra dây treo thẳng đứng."
       ],
       [
        "Discuss with your partner: what are the inputs and the outputs?",
        "Thảo luận với bạn: đầu vào và đầu ra là gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc OA_tn, OA_lt và độ lệch; lớp đối chiếu với giả thuyết ban đầu. Một số học sinh trả lời bằng câu tiếng Anh ngắn (Input: F₁, F₂, α. Output: the resultant and the error.).",
      "en": "A group representative reads out the experimental and theoretical values of OA and the difference; the class compares them with the first hypothesis. Some Ss answer in short English sentences (Input: F₁, F₂, α. Output: the resultant and the error.).",
      "noi": [
       [
        "Was your hypothesis right? Is O closer to the bigger force?",
        "Giả thuyết của nhóm có đúng không? O có gần lực lớn hơn không?"
       ],
       [
        "What are the inputs? What is the output?",
        "Đầu vào là gì? Đầu ra là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: F = F₁ + F₂, điểm đặt O chia trong AB theo F₁·OA = F₂·OB, gần lực lớn hơn; kết quả thực nghiệm khớp lí thuyết. Nhóm thu dọn dụng cụ. GV chốt: kiểm tra thiết bị trước khi đo; máy tính, cảm biến xử lí dữ liệu nhanh nhưng dữ liệu sai cho kết quả sai (garbage in, garbage out); giao phần vẽ GeoGebra kèm báo cáo.",
      "en": "T concludes: F = F₁ + F₂, and the point O divides AB so that F₁·OA = F₂·OB, closer to the bigger force; the experimental result agrees with the theory. Groups tidy up the equipment. T concludes: check the equipment before measuring; computers and sensors process data quickly, but wrong data gives wrong results (garbage in, garbage out); the GeoGebra drawing is handed in with the report.",
      "noi": [
       [
        "The resultant of two parallel forces is closer to the bigger force.",
        "Hợp lực của hai lực song song nằm gần lực lớn hơn."
       ],
       [
        "Garbage in, garbage out: wrong data gives wrong results.",
        "Dữ liệu sai thì kết quả sai."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Xử lí số liệu và luyện tập (13 phút)",
     "en": "Activity 3. Data processing and practice (13 min)"
    },
    "slide": [
     18,
     19
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Đánh giá và khắc phục sự cố khi đo (5.1.NC1a); đưa ảnh thí nghiệm vào phần mềm vẽ lại hình bình hành (3.2.NC1a); mô tả hệ đo tự động, liên hệ quy trình “huấn luyện” AI (NLc, NLd). Biết cấu trúc bản báo cáo thực hành hoàn chỉnh; củng cố thuật ngữ tiếng Anh và kiến thức về hai quy tắc tổng hợp lực.",
     "en": "Find and fix measuring problems; redraw the parallelogram from a photo; describe an automatic measuring system and link it to AI training. Know the parts of a full lab report; practise the English terms and the two rules."
    },
    "noiDung": {
     "vi": "Bảng sự cố – cách khắc phục (lệch số 0, bảng nghiêng, dây cọ bảng, lò xo dãn quá); ảnh → GeoGebra; sơ đồ đầu vào → xử lí → đầu ra; dữ liệu trung thực. Mẫu báo cáo 7 mục; trò chơi ghép thẻ Anh – Việt; trò chơi đúng/sai (phần thêm).",
     "en": "The problem–fix table; photo → GeoGebra; input → processing → output; honest data. The 7-part report template; the matching game; true or false (extra)."
    },
    "sanPham": {
     "vi": "Lời giải câu hỏi lệch số 0 (3,8 N); ảnh hình bình hành vẽ lại (có thể làm ở nhà); câu trả lời đầu vào, đầu ra của hệ đo. Khung báo cáo của nhóm (mục 1–5 điền tại lớp); kết quả trò chơi.",
     "en": "The zero-error answer (3.8 N); a redrawn parallelogram (may be homework); the input and output of the system. Each group's report outline (sections 1–5 in class); game results."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng sự cố, yêu cầu nhóm kiểm tra vạch 0 lực kế, nêu sự cố đã gặp (slide 17); chiếu sơ đồ hệ đo tự động, giao câu hỏi thảo luận cặp 1 phút (slide 18). GV chiếu mẫu báo cáo, giao nhóm điền ngay mục 1–5 (slide 19); tổ chức trò chơi ghép thẻ (slide 20 – kiểm tra nhanh 5 từ khoá của bảng từ vựng) và đúng/sai nếu còn giờ (slide 21).",
      "en": "T shows the problem–fix table and asks groups to check the zero of their force meters and describe any problems they had (slide 17); T shows the diagram of an automatic measuring system and gives a 1-minute pair discussion (slide 18). T shows the lab report template and asks groups to complete sections 1–5 at once (slide 19); T runs the card-matching game (slide 20 – a quick check of 5 key words from the vocabulary list) and, if there is time, true or false (slide 21).",
      "noi": [
       [
        "Check the zero of your force meter. What problems did your group have?",
        "Kiểm tra vạch 0 của lực kế. Nhóm em đã gặp sự cố gì?"
       ],
       [
        "Fill in sections one to five of your lab report now.",
        "Điền ngay mục 1 đến 5 của báo cáo thực hành."
       ],
       [
        "Come to the board and match the cards. Read the English word aloud.",
        "Lên bảng ghép thẻ. Đọc to từ tiếng Anh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đối chiếu sự cố với bảng, tính lực thật khi lực kế lệch 0,1 N; thảo luận đầu vào, đầu ra và vì sao dữ liệu sửa làm AI học sai. Nhóm phân công viết báo cáo; học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai trong 15 giây.",
      "en": "Groups compare their problems with the table and calculate the true force when the meter has a 0.1 N zero error; they discuss the inputs and outputs and why changed data makes an AI learn wrongly. Groups share out the writing of the report; Ss come to the board to match the cards and read the English words aloud; the class shows True/False cards within 15 seconds.",
      "noi": [
       [
        "Discuss with your partner: what are the inputs and the outputs?",
        "Thảo luận với bạn: đầu vào và đầu ra là gì?"
       ],
       [
        "Show me your card: true or false?",
        "Giơ thẻ: đúng hay sai?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời bằng câu tiếng Anh ngắn (Input: F₁, F₂, α. Output: the resultant and the error.). Nhóm nêu kết luận mục 7; học sinh sửa câu sai bằng tiếng Anh.",
      "en": "Some Ss answer in short English sentences (Input: F₁, F₂, α. Output: the resultant and the error.). Groups read out their conclusion (section 7); Ss correct the false statements in English.",
      "noi": [
       [
        "What are the inputs? What is the output?",
        "Đầu vào là gì? Đầu ra là gì?"
       ],
       [
        "What is your conclusion? Does the experiment confirm the rule?",
        "Kết luận của nhóm là gì? Thí nghiệm có kiểm chứng được quy tắc không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm tra thiết bị trước khi đo; máy tính, cảm biến xử lí dữ liệu nhanh nhưng dữ liệu sai cho kết quả sai (garbage in, garbage out); giao phần vẽ GeoGebra kèm báo cáo. GV nhận xét, nhắc báo cáo dùng số liệu thật của nhóm, nộp đúng hạn.",
      "en": "T concludes: check the equipment before measuring; computers and sensors process data quickly, but wrong data gives wrong results (garbage in, garbage out); the GeoGebra drawing is handed in with the report. T gives feedback and reminds Ss that the report must use their own real data and be handed in on time.",
      "noi": [
       [
        "Garbage in, garbage out: wrong data gives wrong results.",
        "Dữ liệu sai thì kết quả sai."
       ],
       [
        "Use your own real data in the report and hand it in on time.",
        "Dùng số liệu thật của nhóm trong báo cáo và nộp đúng hạn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: chiếc cân đòn đơn giản (10 phút)",
     "en": "Activity 4. Application: a simple steelyard (10 min)"
    },
    "slide": [
     20,
     23
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Biết cấu trúc bản báo cáo thực hành hoàn chỉnh; củng cố thuật ngữ tiếng Anh và kiến thức về hai quy tắc tổng hợp lực. Hệ thống hai quy tắc và cách kiểm chứng; vận dụng công thức vào bài tập mới; hoàn thiện báo cáo, đề xuất phương án đo khác.",
     "en": "Know the parts of a full lab report; practise the English terms and the two rules. Sum up the two rules and how we tested them; use the formula in a new problem; finish the report and suggest another method."
    },
    "noiDung": {
     "vi": "Mẫu báo cáo 7 mục; trò chơi ghép thẻ Anh – Việt; trò chơi đúng/sai (phần thêm). Phần Ghi nhớ; bài tập 3 N và 5 N hợp góc 60°; hoàn thiện báo cáo, tệp bảng tính, ảnh hình bình hành vẽ lại; đọc trước Bài 23.",
     "en": "The 7-part report template; the matching game; true or false (extra). The Remember box; the 3 N and 5 N at 60° problem; finish the report, spreadsheet and redrawn parallelogram; read Lesson 23."
    },
    "sanPham": {
     "vi": "Khung báo cáo của nhóm (mục 1–5 điền tại lớp); kết quả trò chơi. Đáp số bài tập: F = √49 = 7 N; bản báo cáo thực hành nộp buổi sau.",
     "en": "Each group's report outline (sections 1–5 in class); game results. Answer: F = √49 = 7 N; the lab report handed in next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu mẫu báo cáo, giao nhóm điền ngay mục 1–5 (slide 19); tổ chức trò chơi ghép thẻ (slide 20 – kiểm tra nhanh 5 từ khoá của bảng từ vựng) và đúng/sai nếu còn giờ (slide 21). GV chiếu phần tổng kết, giao bài tập và nhiệm vụ về nhà (slide 22); chào lớp (slide 23).",
      "en": "T shows the lab report template and asks groups to complete sections 1–5 at once (slide 19); T runs the card-matching game (slide 20 – a quick check of 5 key words from the vocabulary list) and, if there is time, true or false (slide 21). T shows the summary and gives the exercise and homework (slide 22); T says goodbye (slide 23).",
      "noi": [
       [
        "Fill in sections one to five of your lab report now.",
        "Điền ngay mục 1 đến 5 của báo cáo thực hành."
       ],
       [
        "Come to the board and match the cards. Read the English word aloud.",
        "Lên bảng ghép thẻ. Đọc to từ tiếng Anh."
       ],
       [
        "Let's sum up the two rules and how we tested them.",
        "Cùng tổng kết hai quy tắc và cách ta kiểm chứng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công viết báo cáo; học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai trong 15 giây. Học sinh ghi nhiệm vụ, giải nhanh bài tập 3 N – 5 N tại lớp nếu còn thời gian; nhóm cất dụng cụ vào hộp.",
      "en": "Groups share out the writing of the report; Ss come to the board to match the cards and read the English words aloud; the class shows True/False cards within 15 seconds. Ss write down the homework and quickly solve the 3 N – 5 N exercise in class if there is time; groups put the equipment back in the boxes.",
      "noi": [
       [
        "Show me your card: true or false?",
        "Giơ thẻ: đúng hay sai?"
       ],
       [
        "Please put the equipment back in the box.",
        "Các em cất dụng cụ vào hộp."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu kết luận mục 7; học sinh sửa câu sai bằng tiếng Anh. Một học sinh nêu đáp số 7 N và cách tính; học sinh trả lời câu hỏi “ta giữ cái gì không đổi khi thay hai lực bằng một lực?”.",
      "en": "Groups read out their conclusion (section 7); Ss correct the false statements in English. One S gives the answer 7 N and explains the calculation; Ss answer the question “What do we keep the same when we replace two forces by one?”.",
      "noi": [
       [
        "What is your conclusion? Does the experiment confirm the rule?",
        "Kết luận của nhóm là gì? Thí nghiệm có kiểm chứng được quy tắc không?"
       ],
       [
        "What do we keep the same when we replace two forces by one force?",
        "Ta giữ cái gì không đổi khi thay hai lực bằng một lực?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, nhắc báo cáo dùng số liệu thật của nhóm, nộp đúng hạn. GV tổng kết: số liệu trung thực quan trọng hơn số liệu đẹp; hạn nộp báo cáo; dặn đọc trước Bài 23. Năng lượng. Công cơ học.",
      "en": "T gives feedback and reminds Ss that the report must use their own real data and be handed in on time. T sums up: honest data matters more than nice-looking data; T gives the deadline for the report and asks Ss to read Lesson 23, Energy and mechanical work.",
      "noi": [
       [
        "Use your own real data in the report and hand it in on time.",
        "Dùng số liệu thật của nhóm trong báo cáo và nộp đúng hạn."
       ],
       [
        "Honest data is more important than nice data. See you next lesson!",
        "Số liệu trung thực quan trọng hơn số liệu đẹp. Hẹn gặp lại buổi sau!"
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
    "vi": "Bài 22. Thực hành: Tổng hợp lực",
    "en": "Lesson 22. Practical: Adding forces"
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
      "vi": "Thời lượng: 2 tiết · Tuần 21 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 21 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a practical lesson: adding forces.",
     "Chào cả lớp. Hôm nay là bài thực hành: tổng hợp lực."
    ],
    [
     "We will check two rules by experiment: the parallelogram rule and the rule for parallel forces.",
     "Chúng ta kiểm chứng bằng thí nghiệm hai quy tắc: quy tắc hình bình hành và quy tắc hợp lực song song."
    ]
   ],
   "lenh": [
    [
     "Please go to your lab groups.",
     "Các em về nhóm thực hành."
    ],
    [
     "Do not touch the equipment until I say so.",
     "Không động vào dụng cụ khi thầy/cô chưa cho phép."
    ]
   ],
   "tu": [
    [
     "practical",
     "/ˈpræktɪkl/",
     "thực hành"
    ],
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ],
    [
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thí nghiệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 21). Tiết 1: từ vựng (slide 4), khởi động “Đào vàng”, cơ sở lí thuyết, I. Tổng hợp hai lực đồng quy (dụng cụ, thảo luận, các bước, đo, xử lí, nhận xét) (slide 1–12; slide 9 là phần thêm). Tiết 2: II. Tổng hợp hai lực song song cùng chiều, sự cố kĩ thuật và năng lực số, hệ đo tự động và AI, mẫu báo cáo, củng cố (slide 13–23). Chia lớp thành 4–6 nhóm, mỗi nhóm một bộ dụng cụ; nếu thiếu dụng cụ, nhóm làm phần I và nhóm làm phần II đổi nhau giữa hai tiết. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Hiểu phương pháp, quy tắc tổng hợp lực, đặc biệt là quy tắc hình bình hành với hai lực đồng quy.",
       "en": "Understand how to add forces, especially the parallelogram rule for two concurrent forces."
      },
      {
       "vi": "Nắm cách tổng hợp các lực trên một mặt phẳng và phân tích một lực thành hai thành phần vuông góc.",
       "en": "Know how to add forces in a plane and resolve a force into two perpendicular components."
      },
      {
       "vi": "Biết cách dùng lực kế, bảng thí nghiệm, dây rọi, thước đo góc.",
       "en": "Know how to use force meters, the board, a plumb line and a protractor."
      },
      {
       "vi": "Hiểu cách bố trí thí nghiệm tổng hợp hai lực đồng quy và hai lực song song cùng chiều.",
       "en": "Understand how to set up experiments to add two concurrent forces and two parallel forces in the same direction."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: biểu diễn, tổng hợp lực bằng hình vẽ; so sánh lí thuyết với thực nghiệm; lắp đặt dụng cụ; đo lực chính xác, đọc góc, vị trí cân bằng; thu thập, phân tích số liệu, lập báo cáo đúng hạn; đề xuất phương án đo khác.",
      "en": "**Skills**: draw and add forces geometrically; compare theory with experiment; set up the equipment; measure forces, angles and positions accurately; collect and analyse data and hand in a full report on time; suggest other ways to measure."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chủ động đọc quy trình trước; trung thực, không sửa số liệu cho khớp lí thuyết; tỉ mỉ, có trách nhiệm trong nhóm, tuân thủ an toàn phòng thí nghiệm.",
      "en": "**Attitudes**: read the method before the lab; be honest and never change data to fit the theory; be careful, responsible in your group and follow lab safety rules."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for this practical.",
     "Đây là mục tiêu của bài thực hành."
    ],
    [
     "The most important rule today: record what you really measure.",
     "Nguyên tắc quan trọng nhất hôm nay: ghi đúng những gì em đo được."
    ]
   ],
   "hoiGV": [
    [
     "Why should we not change data to fit the theory?",
     "Vì sao không được sửa số liệu cho khớp lí thuyết?",
     "Experiments test the theory; changed data tell us nothing (thí nghiệm để kiểm chứng; số liệu sửa thì vô nghĩa)."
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
     "force meter",
     "/fɔːs ˈmiːtə(r)/",
     "lực kế"
    ],
    [
     "protractor",
     "/prəˈtræktə(r)/",
     "thước đo góc"
    ],
    [
     "plumb line",
     "/plʌm laɪn/",
     "dây rọi"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
         "vi": "Nhập số liệu lực kế vào bảng tính để tổ chức, lưu trữ, so sánh lí thuyết với thực nghiệm.",
         "en": "Put force-meter readings into a spreadsheet to organise, store and compare theory with experiment."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Đưa ảnh chụp thí nghiệm vào phần mềm (ví dụ GeoGebra) để vẽ lại chính xác hình bình hành lực.",
         "en": "Put a photo of the experiment into software (for example GeoGebra) to redraw the force parallelogram accurately."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra, khắc phục sự cố kĩ thuật khi đo (lực kế lệch số 0, bảng từ lệch…).",
         "en": "Find and fix technical problems when measuring (zero error of a force meter, a tilted board…)."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Hiểu quy trình như phát triển AI: thu thập dữ liệu lực → xử lí vectơ → đánh giá sai số lí thuyết – thực nghiệm; dùng công cụ tính toán số làm báo cáo.",
         "en": "See the process like building an AI: collect force data → process vectors → evaluate the error between theory and experiment; use digital tools for the report."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả hệ đo tự động: dữ liệu vào (lực thành phần) → kết quả ra (hợp lực) trên màn hình.",
         "en": "Describe an automatic measuring system: input (component forces) → output (resultant) on a screen."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today you are scientists. You collect data, process it and check the errors.",
     "Hôm nay các em là nhà khoa học. Các em thu thập, xử lí số liệu và đánh giá sai số."
    ],
    [
     "Artificial intelligence learns from data in a similar way.",
     "Trí tuệ nhân tạo cũng học từ dữ liệu theo cách tương tự."
    ]
   ],
   "hoiGV": [
    [
     "Why do we repeat each measurement three times?",
     "Vì sao mỗi phép đo lặp lại ba lần?",
     "To reduce random errors and find the mean (giảm sai số ngẫu nhiên, lấy giá trị trung bình)."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "số liệu, dữ liệu"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
    ],
    [
     "mean",
     "/miːn/",
     "giá trị trung bình"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 11 (bảng tính), slide 17 (sự cố kĩ thuật, ảnh → phần mềm), slide 18 (hệ đo tự động, AI) và slide 19 (báo cáo); mô phỏng ở slide 9."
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
        "resultant force",
        "hợp lực",
        "The resultant force has the same effect as the two forces acting together."
       ],
       [
        "concurrent forces",
        "các lực đồng quy",
        "Two concurrent forces act at the same point, here the knot where the threads meet."
       ],
       [
        "parallelogram rule",
        "quy tắc hình bình hành",
        "By the parallelogram rule, the diagonal drawn from the common point represents the resultant force."
       ],
       [
        "parallel forces",
        "các lực song song",
        "The resultant of two parallel forces in the same direction equals the sum of their magnitudes."
       ],
       [
        "force meter",
        "lực kế",
        "Set the force meter to zero and read it with your eyes level with the scale."
       ],
       [
        "protractor",
        "thước đo góc",
        "Put the centre of the protractor exactly at the knot to measure the angle between the two forces."
       ],
       [
        "plumb line",
        "dây rọi",
        "Use a plumb line to check that the strings holding the bar hang vertically."
       ],
       [
        "theoretical value / experimental value",
        "giá trị lí thuyết / giá trị thực nghiệm",
        "We compare the experimental value of the resultant with the theoretical value calculated from the formula."
       ],
       [
        "relative error",
        "sai số tỉ đối",
        "The relative error between the two values is only about 3 percent, so the rule is confirmed."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Giá trị thực nghiệm của hợp lực là … niutơn, giá trị lí thuyết là … niutơn.”",
       "en": "Useful language: “The experimental value of the resultant is … newtons and the theoretical value is … newtons.”"
      },
      {
       "vi": "Mẫu câu: “Sai số tỉ đối khoảng … phần trăm, nên kết quả phù hợp với quy tắc hình bình hành.”",
       "en": "Useful language: “The relative error is about … percent, so the result agrees with the parallelogram rule.”"
      },
      {
       "vi": "Mẫu câu: “Một nguyên nhân gây sai số là …”",
       "en": "Useful language: “One cause of error is …”"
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
     "Listen and repeat: concurrent forces, parallelogram, protractor, theoretical.",
     "Nghe và nhắc lại: concurrent forces, parallelogram, protractor, theoretical."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “thước đo góc”?",
     "Từ nào có nghĩa là “thước đo góc”?",
     "Protractor."
    ],
    [
     "Which value do we measure: the theoretical value or the experimental value?",
     "Giá trị nào ta đo được: giá trị lí thuyết hay thực nghiệm?",
     "The experimental value (giá trị thực nghiệm)."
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
     "Keep this list on your desk during the practical.",
     "Để bảng từ này trên bàn suốt buổi thực hành."
    ]
   ],
   "tu": [
    [
     "concurrent",
     "/kənˈkʌrənt/",
     "đồng quy"
    ],
    [
     "parallelogram",
     "/ˌpærəˈleləɡræm/",
     "hình bình hành"
    ],
    [
     "protractor",
     "/prəˈtræktə(r)/",
     "thước đo góc"
    ],
    [
     "theoretical",
     "/ˌθɪəˈretɪkl/",
     "lí thuyết"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (concurrent, parallelogram, theoretical); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt buổi thực hành; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 20). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài tương ứng với Bài 22 nên bảng từ do tổ soạn theo đúng mẫu, gồm cả tên dụng cụ để học sinh dùng ngay khi gọi tên dụng cụ (slide 7) và khi viết báo cáo."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Làm thế nào đo được hợp lực của hai lực?",
    "en": "Period 1 · Activity 1. Warm-up: how can we measure the resultant of two forces?"
   },
   "tieu": {
    "vi": "Trò chơi: Đào vàng",
    "en": "Game: Gold digging"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Tổng hợp lực là gì?",
         "en": "What is adding forces?"
        },
        "dap": {
         "vi": "Là thay thế các lực tác dụng đồng thời vào cùng một vật bằng một lực có tác dụng giống hệt các lực ấy (hợp lực).",
         "en": "Replacing several forces acting together on one object by one force with exactly the same effect (the resultant)."
        }
       },
       {
        "cau": {
         "vi": "Phép tổng hợp hai lực đồng quy tuân theo quy tắc nào?",
         "en": "Which rule do we use to add two concurrent forces?"
        },
        "chon": [
         "quy tắc hình bình hành / the parallelogram rule",
         "quy tắc moment / the principle of moments",
         "định luật III Newton / Newton's third law"
        ],
        "dung": 0,
        "dap": {
         "vi": "Quy tắc hình bình hành.",
         "en": "The parallelogram rule."
        }
       },
       {
        "cau": {
         "vi": "Phát biểu quy tắc hình bình hành.",
         "en": "State the parallelogram rule."
        },
        "dap": {
         "vi": "Nếu hai lực đồng quy làm thành hai cạnh của một hình bình hành thì đường chéo kẻ từ điểm đồng quy biểu diễn hợp lực của chúng.",
         "en": "If two concurrent forces form two sides of a parallelogram, the diagonal from their common point shows their resultant."
        }
       },
       {
        "qua": {
         "vi": "Cục vàng lớn! Đội em được +2 điểm.",
         "en": "A big gold nugget! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Nêu định nghĩa và viết biểu thức moment lực.",
         "en": "Define the moment of a force and write its formula."
        },
        "dap": {
         "vi": "Đại lượng đặc trưng cho tác dụng làm quay của lực: M = F·d (N·m), d là cánh tay đòn.",
         "en": "It measures the turning effect of a force: M = F·d (N·m), d is the moment arm."
        }
       },
       {
        "cau": {
         "vi": "Trình bày quy tắc moment lực.",
         "en": "State the principle of moments."
        },
        "dap": {
         "vi": "Vật có trục quay cố định cân bằng khi tổng moment làm vật quay theo chiều kim đồng hồ bằng tổng moment làm vật quay ngược chiều kim đồng hồ.",
         "en": "An object with a fixed axis balances when the clockwise moments equal the anticlockwise moments."
        }
       },
       {
        "cau": {
         "vi": "Hai lực F⃗₁, F⃗₂ tác dụng lên một vật. Làm thế nào xác định hợp lực của chúng bằng dụng cụ thí nghiệm?",
         "en": "Two forces F⃗₁ and F⃗₂ act on an object. How can we find their resultant with lab equipment?"
        },
        "dap": {
         "vi": "Dùng một lực kế thay cho hai lực kế sao cho vật (dây cao su) biến dạng đúng như cũ – đó là nội dung bài hôm nay.",
         "en": "Replace the two force meters by one so that the rubber band stretches exactly the same – that is today's practical."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's dig for gold! Each team chooses a spot.",
     "Cùng đào vàng! Mỗi đội chọn một vị trí."
    ],
    [
     "The questions review adding forces and moments.",
     "Các câu hỏi ôn tổng hợp lực và moment lực."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn ô số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "tu": [
    [
     "parallelogram",
     "/ˌpærəˈleləɡræm/",
     "hình bình hành"
    ],
    [
     "concurrent forces",
     "/kənˈkʌrənt ˈfɔːsɪz/",
     "các lực đồng quy"
    ],
    [
     "diagonal",
     "/daɪˈæɡənl/",
     "đường chéo"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Đào vàng” (6 câu: tổng hợp lực là gì; quy tắc nào; phát biểu quy tắc hình bình hành; moment lực; quy tắc moment; xác định hợp lực bằng dụng cụ – câu cuối dẫn vào bài). Thêm 1 ô may mắn. Điểm của PowerPoint (7, 8, 9 điểm) có thể dùng thay cho +1/+2. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide từ vựng 4 phút (slide 4) nên tiết 1 chỉnh: khởi động 5 → 3 phút (mở khoảng 4 ô, giữ câu cuối dẫn vào bài; câu còn lại dùng khi còn giờ), mục tiêu 2 → 1 phút (đọc lướt), dụng cụ 5 → 4 phút (tên dụng cụ đã có trong bảng từ vựng) – tiết 1 vẫn 45 phút."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phương án tổng hợp hai lực đồng quy",
    "en": "Period 1 · Activity 2.1. Planning how to add two concurrent forces"
   },
   "tieu": {
    "vi": "Cơ sở lí thuyết: tổng hợp và phân tích lực",
    "en": "Theory: adding and resolving forces"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Hai lực đồng quy** (quy tắc hình bình hành): F⃗ = F⃗₁ + F⃗₂; **F = √(F₁² + F₂² + 2F₁F₂·cos α)**, α là góc giữa F⃗₁ và F⃗₂.",
          "en": "**Two concurrent forces** (parallelogram rule): F⃗ = F⃗₁ + F⃗₂; **F = √(F₁² + F₂² + 2F₁F₂·cos α)**, α is the angle between F⃗₁ and F⃗₂."
         },
         {
          "vi": "**Phân tích lực** thành hai thành phần vuông góc: F_x = F·cos θ; F_y = F·sin θ.",
          "en": "**Resolving a force** into two perpendicular components: F_x = F·cos θ; F_y = F·sin θ."
         },
         {
          "vi": "**Hai lực song song cùng chiều**: F = F₁ + F₂; điểm đặt O chia trong AB: **F₁·OA = F₂·OB** (F₁/F₂ = OB/OA).",
          "en": "**Two parallel forces in the same direction**: F = F₁ + F₂; the point O divides AB inside: **F₁·OA = F₂·OB** (F₁/F₂ = OB/OA)."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai22/hai-luc-dong-quy.svg",
        "w": 520,
        "h": 600,
        "alt": "Hai lực kế kéo nút dây theo hai phương vuông góc F1 = 1,4 N, F2 = 2,0 N; hợp lực F = 2,44 N cân bằng với trọng lượng P = 2,45 N của các quả nặng",
        "chu": {
         "vi": "Ví dụ: F₁ ⊥ F₂ → F = √(1,4² + 2,0²) ≈ 2,44 N.",
         "en": "Example: F₁ ⊥ F₂ → F = √(1.4² + 2.0²) ≈ 2.44 N."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai lực 3 N và 4 N vuông góc với nhau. Hợp lực có độ lớn",
       "en": "Two forces of 3 N and 4 N are at right angles. The resultant is"
      },
      "chon": [
       {
        "vi": "7 N",
        "en": "7 N"
       },
       {
        "vi": "5 N",
        "en": "5 N"
       },
       {
        "vi": "1 N",
        "en": "1 N"
       },
       {
        "vi": "12 N",
        "en": "12 N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "cos 90° = 0 → F = √(9 + 16) = 5 N.",
       "en": "cos 90° = 0 → F = √(9 + 16) = 5 N."
      }
     }
    }
   ],
   "giang": [
    [
     "To add two forces at an angle, draw a parallelogram. The diagonal is the resultant.",
     "Để cộng hai lực hợp góc, vẽ hình bình hành. Đường chéo là hợp lực."
    ],
    [
     "For parallel forces in the same direction, just add the magnitudes.",
     "Với hai lực song song cùng chiều, cộng độ lớn."
    ],
    [
     "The resultant is closer to the bigger force.",
     "Hợp lực nằm gần lực lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "What is the resultant when α = 0°? When α = 180°?",
     "Hợp lực bằng bao nhiêu khi α = 0°? Khi α = 180°?",
     "F₁ + F₂ and |F₁ − F₂|."
    ],
    [
     "Resolve a 3 N force at 30° to the horizontal.",
     "Phân tích lực 3 N hợp với phương ngang góc 30°.",
     "F_x = 3 cos 30° ≈ 2.6 N; F_y = 3 sin 30° = 1.5 N."
    ]
   ],
   "lenh": [
    [
     "Copy the two formulas into your report.",
     "Chép hai công thức vào báo cáo."
    ]
   ],
   "tu": [
    [
     "resolve",
     "/rɪˈzɒlv/",
     "phân tích (lực)"
    ],
    [
     "parallel forces",
     "/ˈpærəlel ˈfɔːsɪz/",
     "các lực song song"
    ],
    [
     "component",
     "/kəmˈpəʊnənt/",
     "thành phần"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo Phụ lục I (quy tắc hình bình hành, phân tích lực thành hai thành phần vuông góc) và Bước 3 PowerPoint (“tính F_lt theo định lí hàm số cosin”). Công thức bị mất khi đọc PowerPoint, đã viết lại theo SGK. Hình dùng lại từ trang bài học (một cách bố trí khác: treo quả nặng; F = √(1,96 + 4) = 2,44 N)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phương án tổng hợp hai lực đồng quy",
    "en": "Period 1 · Activity 2.1. Planning how to add two concurrent forces"
   },
   "tieu": {
    "vi": "I. Tổng hợp hai lực đồng quy – Dụng cụ và phương án",
    "en": "I. Adding two concurrent forces – Equipment and method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ**",
         "en": "**Equipment**"
        }
       },
       {
        "ds": [
         {
          "vi": "Bảng thép (1)",
          "en": "A steel board (1)"
         },
         {
          "vi": "Hai lực kế ống 5 N, có đế nam châm (2)",
          "en": "Two 5 N tube force meters with magnetic bases (2)"
         },
         {
          "vi": "Thước đo góc ĐCNN 1°, in trên tấm mica trong suốt (3)",
          "en": "A protractor (smallest division 1°) printed on clear plastic (3)"
         },
         {
          "vi": "Đế nam châm có móc để buộc dây cao su (4)",
          "en": "A magnetic base with a hook for the rubber band (4)"
         },
         {
          "vi": "Dây chỉ bền và một dây cao su (5)",
          "en": "Strong thread and a rubber band (5)"
         },
         {
          "vi": "Giá đỡ có trục Ø 10 mm, cắm đế ba chân (6); bút đánh dấu",
          "en": "A stand with a 10 mm rod on a tripod base (6); a marker pen"
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Thảo luận nhóm**",
         "en": "**Group discussion**"
        }
       },
       {
        "ds": [
         {
          "vi": "Làm thế nào để F⃗₁, F⃗₂ đồng quy? → Dây cao su, dây chỉ song song mặt bảng; tâm O của thước đo góc trùng giao điểm các dây.",
          "en": "How do we make F⃗₁ and F⃗₂ concurrent? → Keep the rubber band and threads parallel to the board; put the centre O of the protractor at the knot."
         },
         {
          "vi": "Thay hai lực bằng một lực mà dây cao su vẫn dãn như cũ? → Đánh dấu điểm A₁; tháo một lực kế; kéo lực kế còn lại để đầu dây cao su trùng A₁.",
          "en": "How do we replace the two forces by one, with the same stretch? → Mark point A₁; remove one meter; pull the other so the end of the rubber band is at A₁ again."
         },
         {
          "vi": "Xác định hợp lực? → Đọc số chỉ lực kế lúc đó: F_tn.",
          "en": "How do we find the resultant? → Read the meter now: F_tn."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the equipment. Name each item in English.",
     "Quan sát dụng cụ. Gọi tên từng dụng cụ bằng tiếng Anh."
    ],
    [
     "The rubber band must stretch to the same point. Then one force does the same job as two forces.",
     "Dây cao su phải dãn đến cùng một điểm. Khi đó một lực có tác dụng như hai lực."
    ]
   ],
   "hoiGV": [
    [
     "Why must the threads be parallel to the board?",
     "Vì sao dây chỉ phải song song với mặt bảng?",
     "So all forces are in one plane and the protractor reads the true angle (các lực cùng nằm trong một mặt phẳng)."
    ]
   ],
   "lenh": [
    [
     "Check that your group has all the equipment.",
     "Kiểm tra nhóm đã đủ dụng cụ chưa."
    ],
    [
     "Set the force meters to zero first.",
     "Chỉnh lực kế về vạch 0 trước."
    ]
   ],
   "tu": [
    [
     "steel board",
     "/stiːl bɔːd/",
     "bảng thép"
    ],
    [
     "rubber band",
     "/ˈrʌbə bænd/",
     "dây cao su"
    ],
    [
     "thread",
     "/θred/",
     "dây chỉ"
    ],
    [
     "magnetic base",
     "/mæɡˈnetɪk beɪs/",
     "đế nam châm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nêu các dụng cụ thí nghiệm” (6 dụng cụ + bút) và “Thảo luận nhóm” 3 câu với đáp án. An toàn: không kéo lực kế quá 5 N; không để nam châm kẹp tay; cất dây cao su sau khi dùng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Phương án tổng hợp hai lực đồng quy",
    "en": "Period 1 · Activity 2.1. Planning how to add two concurrent forces"
   },
   "tieu": {
    "vi": "Các bước tiến hành",
    "en": "Method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Đặt bảng thép lên giá đỡ. Gắn đế nam châm có móc, buộc dây cao su; buộc dây chỉ vào dây cao su; móc hai lực kế vào hai đầu dây chỉ, gắn lên bảng.",
          "en": "Put the steel board on the stand. Fix the magnetic hook, tie on the rubber band, tie the threads to it, hook the two force meters to the threads and fix them on the board."
         },
         {
          "vi": "Gắn thước đo góc lên bảng bằng nam châm.",
          "en": "Fix the protractor on the board with a magnet."
         },
         {
          "vi": "Dịch hai lực kế để dây song song mặt bảng, tâm O của thước trùng giao điểm các dây.",
          "en": "Move the meters so the threads are parallel to the board and O is at the knot."
         },
         {
          "vi": "Đánh dấu điểm A₁ (đầu dây cao su) và phương của F⃗₁, F⃗₂.",
          "en": "Mark point A₁ (the end of the rubber band) and the directions of F⃗₁ and F⃗₂."
         },
         {
          "vi": "Ghi F₁, F₂ và góc α vào Bảng 22.1.",
          "en": "Write F₁, F₂ and the angle α in Table 22.1."
         },
         {
          "vi": "Tháo một lực kế; kéo lực kế còn lại để đầu dây cao su trùng A₁; ghi F_tn.",
          "en": "Remove one meter; pull the other until the end of the rubber band is at A₁; write F_tn."
         },
         {
          "vi": "Lặp lại với hai góc α khác; tính F_lt theo công thức.",
          "en": "Repeat with two other angles α; calculate F_lt with the formula."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai22/dong-quy-bo-tri.svg",
        "w": 800,
        "h": 440,
        "alt": "Hai hình: a) hai lực kế kéo nút dây theo hai phương hợp góc alpha, tâm thước đo góc ở nút, dây cao su gắn đế nam châm, điểm A1; b) một lực kế kéo nút dây về đúng điểm A1",
        "chu": {
         "vi": "Sơ đồ bố trí (vẽ lại minh hoạ).",
         "en": "Set-up (redrawn for illustration)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Follow the steps in order. Do not skip any step.",
     "Làm theo đúng thứ tự. Không bỏ bước nào."
    ],
    [
     "Read the force meter with your eyes level with the scale.",
     "Đọc lực kế với mắt nhìn ngang vạch chia."
    ],
    [
     "Use three different angles: about sixty, ninety and one hundred and twenty degrees.",
     "Dùng ba góc khác nhau: khoảng 60, 90 và 120 độ."
    ]
   ],
   "hoiGV": [
    [
     "What happens if the knot is not at A₁ when you read F_tn?",
     "Nếu nút dây không trùng A₁ khi đọc F_tn thì sao?",
     "The stretch is different, so the reading is not the resultant (độ dãn khác, số đo sai)."
    ]
   ],
   "lenh": [
    [
     "Mark point A₁ with your pen.",
     "Dùng bút đánh dấu điểm A₁."
    ],
    [
     "Read the scale carefully.",
     "Đọc vạch chia cẩn thận."
    ]
   ],
   "tu": [
    [
     "mark",
     "/mɑːk/",
     "đánh dấu"
    ],
    [
     "scale",
     "/skeɪl/",
     "thang chia độ"
    ],
    [
     "repeat",
     "/rɪˈpiːt/",
     "lặp lại"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nêu các bước tiến hành” (Bước 1 xác định F₁, F₂, α; Bước 2 xác định F_tn bằng một lực kế; Bước 3 tính F_lt theo định lí hàm số cosin). Gợi ý chọn ba góc khoảng 60°, 90°, 120° như số liệu PowerPoint."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành tổng hợp hai lực đồng quy",
    "en": "Period 1 · Activity 2.2. Adding two concurrent forces: measurements"
   },
   "tieu": {
    "vi": "Trước khi đo: dự đoán bằng mô phỏng và xem thí nghiệm thật",
    "en": "Before you measure: predict with a simulation and watch the real practical"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Cộng vectơ (PhET Vector Addition)",
          "en": "Vector Addition (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/vector-addition/latest/vector-addition_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "dai": "~3 phút",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Vector Addition”",
         "ds": [
          {
           "vi": "Mở màn Explore 2D, chọn lưới toạ độ cực (độ lớn, góc). Kéo ra vectơ a dài 3 đơn vị hướng 0° và vectơ b dài 5 đơn vị hướng 60° (coi 1 đơn vị = 1 N).",
           "en": "Open Explore 2D and choose the polar grid (magnitude, angle). Drag out vector a: 3 units at 0°, and vector b: 5 units at 60° (let 1 unit = 1 N)."
          },
          {
           "vi": "Dự đoán: F = √(3² + 5² + 2·3·5·cos 60°) = √49 = 7 N. Bật Sum (tổng) và đọc độ lớn để kiểm tra.",
           "en": "Predict: F = √(3² + 5² + 2·3·5·cos 60°) = √49 = 7 N. Tick Sum and read its magnitude to check."
          },
          {
           "vi": "Quay b đến 90° rồi 120°: dự đoán 5,83 N và 4,36 N. Kết luận: góc α càng lớn thì hợp lực càng nhỏ.",
           "en": "Turn b to 90°, then 120°: predict 5.83 N and 4.36 N. Conclusion: the bigger the angle α, the smaller the resultant."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Video: Bài 22 – Thực hành tổng hợp lực (Học liệu số online)",
          "en": "Video: Lesson 22 – Practical: adding forces (Vietnamese channel)"
         },
         "yt": "H9katVGy29o",
         "nguon": "YouTube – kênh Học liệu số online, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Vật Lí 10 Bài 22- Thực hành Tổng hợp lực”, kênh “Học liệu số online”",
         "ds": [
          {
           "vi": "Quan sát cách đặt tâm thước đo góc trùng nút dây và đánh dấu điểm A₁.",
           "en": "Watch how the centre of the protractor is put at the knot and how point A₁ is marked."
          },
          {
           "vi": "Quan sát lúc chỉ dùng một lực kế: đầu dây cao su phải về đúng A₁ rồi mới đọc F_tn.",
           "en": "Watch the one-meter step: the end of the rubber band must be back at A₁ before reading F_tn."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Việt; thầy/cô xem trước và chọn đoạn chiếu.",
          "en": "The video is in Vietnamese; preview it and choose the part to show."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Video: Bài 22 – Thực hành tổng hợp lực (Học liệu số online)",
          "en": "Góc Lý Tin Real experiments: Video: Lesson 22 – Practical: adding forces (Vietnamese channel)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/H9katVGy29o",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video H9katVGy29o có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thực hành tổng hợp, phân tích lực đồng quy (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Adding and resolving concurrent forces (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/b1OcWF2Q83g",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video b1OcWF2Q83g có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Before we measure, let's make predictions with a simulation.",
     "Trước khi đo, chúng ta dự đoán bằng một mô phỏng."
    ],
    [
     "Two forces of three newtons and five newtons are at sixty degrees. Their resultant is seven newtons.",
     "Hai lực 3 N và 5 N hợp góc 60°. Hợp lực của chúng bằng 7 N."
    ],
    [
     "When the angle gets bigger, the resultant gets smaller.",
     "Khi góc lớn hơn, hợp lực nhỏ hơn."
    ],
    [
     "In the video, watch the knot. It must go back to point A one.",
     "Trong video, hãy quan sát nút dây. Nó phải trở về điểm A₁."
    ]
   ],
   "hoiGV": [
    [
     "What is the resultant of 3 N and 5 N at 90°?",
     "Hợp lực của 3 N và 5 N vuông góc bằng bao nhiêu?",
     "√(9 + 25) = √34 ≈ 5.83 N (≈ 5,83 N)."
    ],
    [
     "What is the largest possible resultant of these two forces? The smallest?",
     "Hợp lực lớn nhất, nhỏ nhất của hai lực này bằng bao nhiêu?",
     "8 N when α = 0°; 2 N when α = 180° (8 N; 2 N)."
    ],
    [
     "In the video, why do they move the knot back to A₁?",
     "Trong video, vì sao phải đưa nút dây về A₁?",
     "Same stretch = same effect, so the one force is the resultant (cùng độ dãn, cùng tác dụng)."
    ]
   ],
   "lenh": [
    [
     "Write your prediction first.",
     "Ghi dự đoán trước."
    ],
    [
     "Watch carefully and note the steps.",
     "Quan sát kĩ và ghi lại các bước."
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
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "vector sum",
     "/ˈvektə sʌm/",
     "tổng vectơ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Slide thêm. Mô phỏng PhET kiểm chứng công thức F = √(F₁² + F₂² + 2F₁F₂·cos α) trước khi nhóm đo thật (ở màn Explore 2D, lưới toạ độ cực, vectơ khớp độ lớn nguyên và góc bước 5°, nên dùng 3 và 5 đơn vị thay cho 2,0 N và 2,5 N). Đã tính: 60° → √49 = 7; 90° → √34 ≈ 5,83; 120° → √19 ≈ 4,36. Video chỉ kiểm tra được tiêu đề (oEmbed), chưa xem nội dung: thầy/cô xem trước; video dự phòng cùng chủ đề: “Chuẩn bị dụng cụ thí nghiệm cho bài thực hành tổng hợp lực Vật lí 10 Kết nối tri thức” (kênh VẬT LÍ VÀ LẬP TRÌNH, mã vXtVqD5t89E). Không có mạng: bỏ slide, dùng Bài tập về nhà ở slide 22 (3 N, 5 N, 60°).",
   "them": true
  },
  {
   "phut": 11,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành tổng hợp hai lực đồng quy",
    "en": "Period 1 · Activity 2.2. Adding two concurrent forces: measurements"
   },
   "tieu": {
    "vi": "Bảng 22.1 – Kết quả và xử lí số liệu",
    "en": "Table 22.1 – Results and data processing"
   },
   "khoi": [
    {
     "p": {
      "vi": "Số liệu mẫu (F₁, F₂, α theo PowerPoint; F_tn là **số liệu minh hoạ**; F_lt đã tính lại):",
      "en": "Sample data (F₁, F₂, α from the slides; F_tn is **illustrative**; F_lt recalculated):"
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
        "vi": "F₁ (N)",
        "en": "F₁ (N)"
       },
       {
        "vi": "F₂ (N)",
        "en": "F₂ (N)"
       },
       {
        "vi": "α",
        "en": "α"
       },
       {
        "vi": "F_tn (N)",
        "en": "F_tn (N)"
       },
       {
        "vi": "F_lt (N)",
        "en": "F_lt (N)"
       },
       {
        "vi": "δ = |F_tn − F_lt| / F_lt",
        "en": "δ = |F_tn − F_lt| / F_lt"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "60°",
         "en": "60°"
        },
        {
         "vi": "3,80",
         "en": "3.80"
        },
        {
         "vi": "3,91",
         "en": "3.91"
        },
        {
         "vi": "2,7 %",
         "en": "2.7 %"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "3,5",
         "en": "3.5"
        },
        {
         "vi": "90°",
         "en": "90°"
        },
        {
         "vi": "4,10",
         "en": "4.10"
        },
        {
         "vi": "4,03",
         "en": "4.03"
        },
        {
         "vi": "1,7 %",
         "en": "1.7 %"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "3,3",
         "en": "3.3"
        },
        {
         "vi": "120°",
         "en": "120°"
        },
        {
         "vi": "2,80",
         "en": "2.80"
        },
        {
         "vi": "2,88",
         "en": "2.88"
        },
        {
         "vi": "2,7 %",
         "en": "2.7 %"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Ví dụ lần 1: F_lt = √(2² + 2,5² + 2·2·2,5·cos 60°) = √15,25 ≈ 3,91 N.",
       "en": "Trial 1: F_lt = √(2² + 2.5² + 2 × 2 × 2.5 × cos 60°) = √15.25 ≈ 3.91 N."
      },
      {
       "vi": "Đo F_tn 3 lần ở cùng một góc (ví dụ 3,80; 3,85; 3,75 N): giá trị trung bình 3,80 N; sai số ngẫu nhiên ≈ 0,03 N; cộng sai số dụng cụ (nửa ĐCNN, ví dụ 0,05 N) → **F_tn = 3,80 ± 0,08 N**.",
       "en": "Measure F_tn 3 times at one angle (for example 3.80, 3.85, 3.75 N): mean 3.80 N; random error ≈ 0.03 N; add the instrument error (half the smallest division, e.g. 0.05 N) → **F_tn = 3.80 ± 0.08 N**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now do the experiment and fill in Table 22.1.",
     "Bây giờ làm thí nghiệm và điền Bảng 22.1."
    ],
    [
     "Calculate the theoretical value with the cosine formula.",
     "Tính giá trị lí thuyết bằng công thức cosin."
    ],
    [
     "Then find the percentage difference.",
     "Sau đó tính độ lệch phần trăm."
    ]
   ],
   "hoiGV": [
    [
     "Is a difference of about 3 % good enough?",
     "Độ lệch khoảng 3 % có chấp nhận được không?",
     "Yes, for school force meters (with a 0.1 N division) it is acceptable (chấp nhận được với lực kế trường học)."
    ],
    [
     "Can F_tn be larger than F₁ + F₂?",
     "F_tn có thể lớn hơn F₁ + F₂ không?",
     "No – the largest resultant is F₁ + F₂ (when α = 0°)."
    ]
   ],
   "lenh": [
    [
     "Start the experiment now. You have ten minutes.",
     "Bắt đầu làm thí nghiệm. Các em có mười phút."
    ],
    [
     "Write your own data, not the sample data.",
     "Ghi số liệu của nhóm em, không chép số liệu mẫu."
    ]
   ],
   "tu": [
    [
     "theoretical value",
     "/ˌθɪəˈretɪkl ˈvæljuː/",
     "giá trị lí thuyết"
    ],
    [
     "experimental value",
     "/ɪkˌsperɪˈmentl ˈvæljuː/",
     "giá trị thực nghiệm"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Kết quả thí nghiệm – Xử lí kết quả” (Bảng 22.1). Lưu ý: số liệu F_lt trong PowerPoint (3,64; 4,00; 3,90) không khớp công thức; giá trị đúng 3,905; 4,031; 2,879 N. F_tn lần 3 của PowerPoint (3,80 N) vô lí vì ở 120° hợp lực chỉ khoảng 2,88 N. Slide dùng F_tn minh hoạ, đã tính δ: 2,69 %; 1,71 %; 2,75 %. Cách tính sai số theo Bài 3 (giá trị trung bình, sai số ngẫu nhiên + sai số dụng cụ); ĐCNN của lực kế lấy ví dụ 0,1 N – thầy/cô thay theo lực kế thực tế."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Xử lí Bảng 22.1 bằng bảng tính",
    "en": "Processing Table 22.1 with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột A: F₁; B: F₂; C: α (°); D: F_tn (số đo của nhóm). **[1.3.NC1a]**",
       "en": "Column A: F₁; B: F₂; C: α (°); D: F_tn (your group's data). **[1.3.NC1a]**"
      },
      {
       "vi": "Cột E – F_lt: `=SQRT(A2^2+B2^2+2*A2*B2*COS(RADIANS(C2)))`",
       "en": "Column E – F_lt: `=SQRT(A2^2+B2^2+2*A2*B2*COS(RADIANS(C2)))`"
      },
      {
       "vi": "Cột F – độ lệch (%): `=ABS(D2-E2)/E2*100`",
       "en": "Column F – difference (%): `=ABS(D2-E2)/E2*100`"
      },
      {
       "vi": "Gộp số liệu của cả lớp vào một trang tính chung → vẽ biểu đồ F_tn theo F_lt: các điểm càng gần đường thẳng y = x thì thí nghiệm càng tốt.",
       "en": "Put the whole class's data on one shared sheet → plot F_tn against F_lt: the closer the points are to the line y = x, the better the experiment."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một nhóm nhập α = 60 nhưng quên hàm RADIANS. Bảng tính cho F_lt ≈ 0,85 N thay vì 3,91 N. Lỗi do đâu?",
       "en": "A group types α = 60 but forgets RADIANS. The sheet gives F_lt ≈ 0.85 N instead of 3.91 N. What went wrong?"
      },
      "chon": [
       {
        "vi": "Hàm COS của bảng tính dùng radian: cos(60 rad) ≠ cos 60°",
        "en": "The spreadsheet COS uses radians: cos(60 rad) ≠ cos 60°"
       },
       {
        "vi": "Lực kế bị hỏng",
        "en": "The force meter is broken"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "cos(60 rad) ≈ −0,95 → F_lt = √(10,25 − 9,52) ≈ 0,85 N – sai. Phải đổi độ sang radian.",
       "en": "cos(60 rad) ≈ −0.95 → F_lt = √(10.25 − 9.52) ≈ 0.85 N – wrong. Change degrees to radians first."
      }
     }
    }
   ],
   "giang": [
    [
     "A spreadsheet saves time and reduces calculation mistakes.",
     "Bảng tính tiết kiệm thời gian và giảm lỗi tính toán."
    ],
    [
     "But a wrong formula gives wrong answers very quickly!",
     "Nhưng công thức sai cho kết quả sai rất nhanh!"
    ]
   ],
   "hoiGV": [
    [
     "Why do we share one sheet for the whole class?",
     "Vì sao cả lớp dùng chung một trang tính?",
     "More data – we can see which groups have larger errors (nhiều dữ liệu, so sánh các nhóm)."
    ]
   ],
   "lenh": [
    [
     "Type your data into the shared sheet.",
     "Nhập số liệu vào trang tính chung."
    ]
   ],
   "tu": [
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "radian"
    ],
    [
     "shared sheet",
     "/ʃeəd ʃiːt/",
     "trang tính dùng chung"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 1.3.NC1a (Phụ lục I/III). Đã kiểm tra: không dùng RADIANS thì cos(60) = −0,952 → F_lt = √(4 + 6,25 − 9,524) = √0,726 ≈ 0,85 N. Máy cài tiếng Việt dùng dấu ; trong công thức. Không có máy tính: tính bằng máy tính cầm tay (chế độ độ D)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Củng cố tiết 1",
    "en": "Period 1 · Activity 2.3. Review of period 1"
   },
   "tieu": {
    "vi": "Nhận xét và phương án thí nghiệm khác",
    "en": "Evaluation and another method"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**So sánh:** F_tn và F_lt gần bằng nhau (lệch vài %) → quy tắc hình bình hành được kiểm chứng.",
       "en": "**Compare:** F_tn and F_lt are nearly equal (a few % apart) → the parallelogram rule is confirmed."
      },
      {
       "vi": "**Nguyên nhân sai lệch:** đọc lực kế, đọc góc, nút dây chưa trùng đúng A₁, dây chạm bảng (ma sát), lực kế chưa chỉnh về 0.",
       "en": "**Causes of error:** reading the meters and the angle, the knot not exactly at A₁, threads rubbing on the board, meters not set to zero."
      },
      {
       "vi": "**Phương án khác:** bảng, hai ròng rọc, dây chỉ, các quả cân. Treo quả cân ở hai đầu dây vắt qua ròng rọc và ở nút giữa; khi nút cân bằng, trọng lượng hai bên là hai lực thành phần, trọng lượng ở giữa cân bằng với hợp lực.",
       "en": "**Another method:** a board, two pulleys, thread and masses. Hang masses at both ends of a thread over the pulleys and at the middle knot. When the knot is still, the two side weights are the components and the middle weight balances the resultant."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong phương án ròng rọc, nút dây đứng yên. Hợp lực của hai lực căng hai bên",
       "en": "In the pulley method the knot is still. The resultant of the two side tensions"
      },
      "chon": [
       {
        "vi": "cân bằng với trọng lượng các quả cân treo ở giữa",
        "en": "balances the weight of the masses in the middle"
       },
       {
        "vi": "bằng tổng hai trọng lượng hai bên",
        "en": "equals the sum of the two side weights"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nút đứng yên: F⃗₁ + F⃗₂ + P⃗ = 0⃗ → hợp lực F⃗₁ + F⃗₂ = −P⃗.",
       "en": "The knot is still: F⃗₁ + F⃗₂ + P⃗ = 0⃗ → F⃗₁ + F⃗₂ = −P⃗."
      }
     }
    }
   ],
   "giang": [
    [
     "Our results are close to the theory, but not exactly the same. That is normal.",
     "Kết quả gần với lí thuyết nhưng không trùng hoàn toàn. Điều đó bình thường."
    ],
    [
     "Think about where the errors come from.",
     "Hãy nghĩ xem sai số đến từ đâu."
    ]
   ],
   "hoiGV": [
    [
     "How could you make the result more accurate?",
     "Làm thế nào để kết quả chính xác hơn?",
     "Set the meters to zero, read at eye level, repeat more times, keep threads off the board."
    ]
   ],
   "lenh": [
    [
     "Each group: say one cause of error.",
     "Mỗi nhóm nêu một nguyên nhân sai số."
    ],
    [
     "Tidy up the equipment.",
     "Thu dọn dụng cụ."
    ]
   ],
   "tu": [
    [
     "cause",
     "/kɔːz/",
     "nguyên nhân"
    ],
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ],
    [
     "pulley",
     "/ˈpʊli/",
     "ròng rọc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Nhận xét và đánh giá kết quả thí nghiệm” (1. kết quả thí nghiệm và lí thuyết gần bằng nhau; 2. phương án khác dùng bảng, hai ròng rọc, dây chỉ, quả cân). Hết tiết 1: nhóm thu dọn, nộp bảng số liệu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Tổng hợp hai lực song song cùng chiều",
    "en": "Period 2 · Activity 2.4. Adding two parallel forces in the same direction"
   },
   "tieu": {
    "vi": "II. Tổng hợp hai lực song song cùng chiều – Dụng cụ và phương án",
    "en": "II. Adding two parallel forces in the same direction – Equipment and method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ**",
         "en": "**Equipment**"
        }
       },
       {
        "ds": [
         {
          "vi": "Bảng thép (1)",
          "en": "A steel board (1)"
         },
         {
          "vi": "Hai lò xo xoắn chịu lực kéo tối đa 5 N, dài khoảng 60 mm (2)",
          "en": "Two coil springs (maximum 5 N, about 60 mm long) (2)"
         },
         {
          "vi": "Thanh treo nhẹ, cứng, dài 400 mm, có thước và ba con trượt có móc treo (3)",
          "en": "A light stiff bar, 400 mm long, with a scale and three sliding hooks (3)"
         },
         {
          "vi": "Các quả nặng bằng nhau 50 g (4)",
          "en": "Equal 50 g masses (4)"
         },
         {
          "vi": "Hai đế nam châm gắn lò xo (5); giá đỡ trục Ø 10 mm, đế ba chân (6); bút",
          "en": "Two magnetic bases for the springs (5); a stand with a 10 mm rod on a tripod base (6); a pen"
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Thảo luận nhóm**",
         "en": "**Group discussion**"
        }
       },
       {
        "ds": [
         {
          "vi": "Thay F⃗₁, F⃗₂ bằng một lực mà thanh vẫn ở vị trí cũ? → Đánh dấu vị trí thanh và A, B; tháo quả nặng, treo tất cả vào một móc; dịch con trượt cho thanh trùng vị trí đánh dấu.",
          "en": "Replace F⃗₁ and F⃗₂ by one force with the bar in the same place? → Mark the bar and A, B; take off the masses, hang them all on one hook; slide the hook until the bar is back on the mark."
         },
         {
          "vi": "Để F⃗₁, F⃗₂ song song? → Thanh nằm ngang, các dây treo quả nặng thẳng đứng (kiểm tra bằng dây rọi).",
          "en": "How do we make F⃗₁ and F⃗₂ parallel? → Keep the bar horizontal and the strings vertical (check with a plumb line)."
         },
         {
          "vi": "Xác định hợp lực? → Độ lớn F = tổng trọng lượng các quả nặng; điểm đặt O là vị trí móc treo chung.",
          "en": "How do we find the resultant? → Its magnitude F = the total weight of the masses; its point O is where the shared hook is."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In part two, both forces point down. They are parallel and in the same direction.",
     "Ở phần hai, cả hai lực đều hướng xuống. Chúng song song và cùng chiều."
    ],
    [
     "We find where to hang all the masses so that the bar does not move.",
     "Ta tìm chỗ treo tất cả quả nặng sao cho thanh không dịch chuyển."
    ]
   ],
   "hoiGV": [
    [
     "Where do you think point O will be: nearer A or nearer B?",
     "Em đoán điểm O sẽ gần A hay gần B?",
     "Nearer the bigger force (gần lực lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a hypothesis before you start.",
     "Nêu giả thuyết trước khi làm."
    ]
   ],
   "tu": [
    [
     "coil spring",
     "/kɔɪl sprɪŋ/",
     "lò xo xoắn"
    ],
    [
     "sliding hook",
     "/ˈslaɪdɪŋ hʊk/",
     "con trượt có móc treo"
    ],
    [
     "slotted mass",
     "/ˈslɒtɪd mæs/",
     "quả nặng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, slide dụng cụ phần II (6 dụng cụ + bút) và “Thảo luận nhóm” 3 câu với đáp án (đánh dấu vị trí thanh và A, B; treo tất cả quả nặng vào một móc; điều chỉnh con trượt). Dây rọi theo Phụ lục I."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Tổng hợp hai lực song song cùng chiều",
    "en": "Period 2 · Activity 2.4. Adding two parallel forces in the same direction"
   },
   "tieu": {
    "vi": "Các bước tiến hành",
    "en": "Method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Gắn hai đế nam châm lên bảng thép; treo thanh vào hai đế bằng hai lò xo.",
          "en": "Fix two magnetic bases on the board; hang the bar from them with two springs."
         },
         {
          "vi": "Treo quả nặng vào hai con trượt (A và B).",
          "en": "Hang masses on two sliding hooks (A and B)."
         },
         {
          "vi": "Đánh dấu vị trí thanh và A, B lên bảng; ghi F₁, F₂ và AB vào Bảng 22.2.",
          "en": "Mark the bar and A, B on the board; write F₁, F₂ and AB in Table 22.2."
         },
         {
          "vi": "Tháo các quả nặng, móc tất cả vào một móc treo trên thanh.",
          "en": "Take off the masses and hang them all on one hook."
         },
         {
          "vi": "Dịch con trượt cho thanh trùng vị trí đã đánh dấu.",
          "en": "Slide the hook until the bar is back on the mark."
         },
         {
          "vi": "Ghi F (tổng trọng lượng) vào Bảng 22.2.",
          "en": "Write F (the total weight) in Table 22.2."
         },
         {
          "vi": "Đo, ghi OA_tn (từ điểm treo O đến A).",
          "en": "Measure and write OA_tn (from the hook O to A)."
         },
         {
          "vi": "Lặp lại bước 2 – 7 thêm 2 lần.",
          "en": "Repeat steps 2 – 7 two more times."
         },
         {
          "vi": "Tính OA_lt = AB·F₂ / (F₁ + F₂).",
          "en": "Calculate OA_lt = AB·F₂ / (F₁ + F₂)."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai22/song-song-bo-tri.svg",
        "w": 800,
        "h": 440,
        "alt": "Hai hình: a) thanh treo bởi hai lò xo, quả nặng 1,5 N ở A và 2,5 N ở B, đánh dấu vị trí thanh; b) tất cả quả nặng 4,0 N treo tại O, thanh trở về vị trí đánh dấu, đo OA",
        "chu": {
         "vi": "Sơ đồ bố trí (vẽ lại minh hoạ).",
         "en": "Set-up (redrawn for illustration)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Mark the position of the bar very carefully.",
     "Đánh dấu vị trí thanh thật cẩn thận."
    ],
    [
     "Move the hook slowly until the bar is exactly on the mark.",
     "Dịch con trượt từ từ đến khi thanh trùng đúng vạch đánh dấu."
    ]
   ],
   "hoiGV": [
    [
     "Why must the bar go back to exactly the same position?",
     "Vì sao thanh phải về đúng vị trí cũ?",
     "Then the springs pull exactly as before, so the one force has the same effect as the two forces (lò xo dãn như cũ)."
    ]
   ],
   "lenh": [
    [
     "Measure OA with the scale on the bar.",
     "Đo OA bằng thước trên thanh."
    ]
   ],
   "tu": [
    [
     "position",
     "/pəˈzɪʃn/",
     "vị trí"
    ],
    [
     "slowly",
     "/ˈsləʊli/",
     "từ từ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Hãy nêu cách tiến hành thí nghiệm” (Bước 1 – 9). PowerPoint ghi Bước 8 là “lặp lại các bước 2 3 4 5 6 7 5 2 lần nữa” (lỗi gõ) – ở đây ghi gọn “lặp lại bước 2 – 7 thêm 2 lần”. Công thức Bước 9 bị mất khi đọc, đã viết lại: từ F₁·OA = F₂·OB và OA + OB = AB → OA = AB·F₂ / (F₁ + F₂) (A là điểm đặt của F₁)."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Tổng hợp hai lực song song cùng chiều",
    "en": "Period 2 · Activity 2.4. Adding two parallel forces in the same direction"
   },
   "tieu": {
    "vi": "Bảng 22.2 – Kết quả và xử lí số liệu",
    "en": "Table 22.2 – Results and data processing"
   },
   "khoi": [
    {
     "p": {
      "vi": "Số liệu mẫu (theo PowerPoint; độ dài tính bằng m):",
      "en": "Sample data (from the slides; lengths in m):"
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
        "vi": "F₁ (N)",
        "en": "F₁ (N)"
       },
       {
        "vi": "F₂ (N)",
        "en": "F₂ (N)"
       },
       {
        "vi": "AB",
        "en": "AB"
       },
       {
        "vi": "F (N)",
        "en": "F (N)"
       },
       {
        "vi": "OA_tn",
        "en": "OA_tn"
       },
       {
        "vi": "OA_lt",
        "en": "OA_lt"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "0,298",
         "en": "0.298"
        },
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "0,189",
         "en": "0.189"
        },
        {
         "vi": "0,186",
         "en": "0.186"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "0,299",
         "en": "0.299"
        },
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "0,188",
         "en": "0.188"
        },
        {
         "vi": "0,187",
         "en": "0.187"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "0,300",
         "en": "0.300"
        },
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "0,187",
         "en": "0.187"
        },
        {
         "vi": "0,188",
         "en": "0.188"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "F = F₁ + F₂ = 1,5 + 2,5 = 4,0 N ✓",
       "en": "F = F₁ + F₂ = 1.5 + 2.5 = 4.0 N ✓"
      },
      {
       "vi": "Ví dụ lần 1: OA_lt = 0,298 · 2,5 / 4,0 ≈ 0,186 m.",
       "en": "Trial 1: OA_lt = 0.298 × 2.5 / 4.0 ≈ 0.186 m."
      },
      {
       "vi": "Trung bình: **OA_tn = 0,188 ± 0,001 m**; OA_lt ≈ 0,187 m → lệch khoảng 0,6 %.",
       "en": "Mean: **OA_tn = 0.188 ± 0.001 m**; OA_lt ≈ 0.187 m → about 0.6 % apart."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now do the experiment and fill in Table 22.2.",
     "Bây giờ làm thí nghiệm và điền Bảng 22.2."
    ],
    [
     "The resultant equals the sum of the two forces.",
     "Hợp lực bằng tổng hai lực."
    ],
    [
     "Point O is nearer B, where the bigger force acts.",
     "Điểm O gần B hơn, nơi có lực lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "Check the rule: is F₁·OA equal to F₂·OB?",
     "Kiểm tra: F₁·OA có bằng F₂·OB không?",
     "1.5 × 0.188 = 0.282; 2.5 × (0.299 − 0.188) = 0.278 – nearly equal (gần bằng)."
    ],
    [
     "How many 50 g masses make 2.5 N if g ≈ 10 m/s²?",
     "Bao nhiêu quả nặng 50 g cho 2,5 N (g ≈ 10 m/s²)?",
     "Each is 0.5 N, so 5 masses (5 quả)."
    ]
   ],
   "lenh": [
    [
     "Start the experiment now. You have ten minutes.",
     "Bắt đầu làm thí nghiệm. Các em có mười phút."
    ],
    [
     "Write your own data.",
     "Ghi số liệu của nhóm em."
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
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Kết quả thí nghiệm – Xử lí kết quả” (Bảng 22.2 và bảng sai số). Đã kiểm tra: OA_lt = 0,18625; 0,18688; 0,1875 m (trung bình 0,1869); OA_tn trung bình 0,188 m, sai số ngẫu nhiên 0,0007 ≈ 0,001 m. Với g = 9,8 m/s², 50 g ứng 0,49 N – nếu nhóm dùng g = 9,8 thì F₁, F₂ hơi khác; ghi rõ g đã dùng trong báo cáo."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Tổng hợp hai lực song song cùng chiều",
    "en": "Period 2 · Activity 2.4. Adding two parallel forces in the same direction"
   },
   "tieu": {
    "vi": "Nhận xét và phương án thí nghiệm khác",
    "en": "Evaluation and another method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**So sánh:** OA_tn ≈ OA_lt, F = F₁ + F₂ → quy tắc hợp lực song song cùng chiều được kiểm chứng.",
          "en": "**Compare:** OA_tn ≈ OA_lt and F = F₁ + F₂ → the rule for parallel forces is confirmed."
         },
         {
          "vi": "**Phương án khác:** 5 quả nặng 50 g có móc, thước ngang có 3 móc treo dịch chuyển được, một lực kế 5 N treo thước tại O. Treo hai chùm quả nặng P₁, P₂ hai bên, dịch O₁, O₂ để thước cân bằng: lực kế chỉ F = P₁ + P₂. Treo cả hai chùm vào O: thước vẫn nằm ngang, lực kế vẫn chỉ P₁ + P₂.",
          "en": "**Another method:** five 50 g masses with hooks, a ruler with 3 sliding hooks, and a 5 N force meter holding the ruler at O. Hang P₁ and P₂ on the two sides and move O₁, O₂ until the ruler balances: the meter reads F = P₁ + P₂. Hang both groups at O: the ruler stays level and the meter still reads P₁ + P₂."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai22/hai-luc-song-song.svg",
        "w": 520,
        "h": 600,
        "alt": "Thanh AB treo bởi hai lực kế; vật 3,92 N treo tại O cách A 15 cm, cách B 25 cm; F1 + F2 = P và F1·d1 = F2·d2",
        "chu": {
         "vi": "Một cách bố trí khác: hai lực kế giữ thanh, vật treo ở O.",
         "en": "Another set-up: two force meters hold the bar, a load hangs at O."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Again, experiment and theory agree well.",
     "Một lần nữa, thực nghiệm và lí thuyết khớp tốt."
    ],
    [
     "There is more than one way to test a rule. Can you design another one?",
     "Có nhiều cách kiểm chứng một quy tắc. Em thiết kế được cách khác không?"
    ]
   ],
   "hoiGV": [
    [
     "In the picture, which force meter reads more? Why?",
     "Trên hình, lực kế nào chỉ số lớn hơn? Vì sao?",
     "Force meter 1, because the load is nearer A: F₁ = 3.92 × 25 / 40 = 2.45 N, F₂ = 1.47 N."
    ]
   ],
   "lenh": [
    [
     "Tidy up the equipment.",
     "Thu dọn dụng cụ."
    ]
   ],
   "tu": [
    [
     "design",
     "/dɪˈzaɪn/",
     "thiết kế"
    ],
    [
     "level",
     "/ˈlevl/",
     "nằm ngang"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nhận xét và đánh giá kết quả thí nghiệm” phần II (kết quả gần bằng nhau; phương án khác: 5 quả nặng 50 g, thước ngang 3 móc treo, lực kế 5 N). Hình dùng lại từ trang bài học; đã tính: F₁ = 3,92 · 25/40 = 2,45 N; F₂ = 3,92 · 15/40 = 1,47 N."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Xử lí sự cố kĩ thuật và vẽ lại hình bình hành từ ảnh chụp",
    "en": "Fixing technical problems and redrawing the parallelogram from a photo"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Sự cố",
        "en": "Problem"
       },
       {
        "vi": "Cách khắc phục",
        "en": "Fix"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lực kế không chỉ 0 khi chưa kéo (lệch số 0)",
         "en": "The force meter does not read 0 with no pull (zero error)"
        },
        {
         "vi": "Chỉnh vít về vạch 0 ở đúng tư thế sử dụng; nếu không chỉnh được, ghi số lệch và trừ đi",
         "en": "Adjust it to 0 in the position you use it; if you cannot, write the zero error and subtract it"
        }
       ],
       [
        {
         "vi": "Bảng thép nghiêng, đế nam châm trượt",
         "en": "The board is tilted; a magnetic base slides"
        },
        {
         "vi": "Dùng dây rọi chỉnh bảng thẳng đứng; lau sạch mặt bảng",
         "en": "Use a plumb line to make the board vertical; clean the board"
        }
       ],
       [
        {
         "vi": "Dây chỉ cọ vào bảng hoặc thước đo góc",
         "en": "A thread rubs on the board or the protractor"
        },
        {
         "vi": "Nâng đế lực kế cho dây song song, không chạm mặt bảng",
         "en": "Raise the meters so the thread is parallel and does not touch"
        }
       ],
       [
        {
         "vi": "Lò xo dãn quá mức, không trở lại như cũ",
         "en": "A spring is overstretched"
        },
        {
         "vi": "Không treo quá 5 N; thay lò xo khác",
         "en": "Do not hang more than 5 N; change the spring"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Ảnh → phần mềm [3.2.NC1a]:** chụp ảnh bảng thí nghiệm vuông góc với mặt bảng; đưa vào GeoGebra (hoặc phần mềm vẽ); đặt điểm O, vẽ F⃗₁, F⃗₂ theo tỉ lệ (ví dụ 1 N ↔ 2 cm) dọc theo phương đã đánh dấu; dựng hình bình hành, đo đường chéo, so sánh với F_tn. **[5.1.NC1a]** ở bảng trên.",
      "en": "**Photo → software [3.2.NC1a]:** take a photo straight onto the board; put it into GeoGebra (or drawing software); place O, draw F⃗₁ and F⃗₂ to scale (for example 1 N ↔ 2 cm) along the marked lines; complete the parallelogram, measure the diagonal and compare it with F_tn. **[5.1.NC1a]** is in the table above."
     }
    }
   ],
   "giang": [
    [
     "Good scientists check their equipment first.",
     "Nhà khoa học giỏi kiểm tra dụng cụ trước tiên."
    ],
    [
     "Take the photo straight on. A photo at an angle changes the angles.",
     "Chụp ảnh thẳng góc. Ảnh chụp nghiêng làm sai các góc."
    ]
   ],
   "hoiGV": [
    [
     "Your meter reads 0.1 N before you pull. Your reading is 3.9 N. What is the real force?",
     "Lực kế chỉ 0,1 N khi chưa kéo. Số đọc là 3,9 N. Lực thật bằng bao nhiêu?",
     "3.9 − 0.1 = 3.8 N."
    ]
   ],
   "lenh": [
    [
     "Check the zero of your force meters now.",
     "Kiểm tra vạch 0 của lực kế ngay bây giờ."
    ]
   ],
   "tu": [
    [
     "zero error",
     "/ˈzɪərəʊ ˈerə(r)/",
     "sai số do lệch vạch số 0"
    ],
    [
     "to scale",
     "/tə skeɪl/",
     "theo tỉ lệ"
    ],
    [
     "overstretch",
     "/ˌəʊvəˈstretʃ/",
     "kéo dãn quá mức"
    ]
   ],
   "meo": "Theo năng lực số 5.1.NC1a (vấn đề kĩ thuật khi vận hành thiết bị đo: lỗi lực kế, sai lệch bảng từ) và 3.2.NC1a (tích hợp dữ liệu từ ảnh chụp thí nghiệm vào phần mềm để vẽ lại hình bình hành) – Phụ lục I/III. Phần vẽ GeoGebra có thể giao về nhà kèm báo cáo. Không có máy tính: vẽ hình bình hành theo tỉ lệ trên giấy kẻ ô."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Từ thí nghiệm đến hệ đo tự động và “huấn luyện” AI",
    "en": "From the experiment to automatic measurement and AI “training”"
   },
   "khoi": [
    {
     "hinh": "vl10-bai22/do-tu-dong.svg",
     "w": 800,
     "h": 330,
     "alt": "Sơ đồ khối: cảm biến lực F1, F2 và góc alpha (đầu vào) → xử lí cộng vectơ (công thức) → hiển thị Flt, Ftn và sai số (đầu ra); vòng phản hồi thêm dữ liệu, đánh giá, cải tiến",
     "chu": {
      "vi": "Hệ đo tự động: dữ liệu vào → xử lí → kết quả ra. **[NLd]**",
      "en": "An automatic measuring system: input → processing → output. **[NLd]**"
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Thu thập dữ liệu**: số đo F₁, F₂, α, F_tn của cả lớp (hàng chục lần đo).",
          "en": "**Collect data**: F₁, F₂, α and F_tn from the whole class (dozens of trials)."
         },
         {
          "vi": "**Xử lí**: tính F_lt bằng công thức (thuật toán).",
          "en": "**Process**: calculate F_lt with the formula (the algorithm)."
         },
         {
          "vi": "**Đánh giá**: sai số F_tn – F_lt; nhóm nào lệch nhiều thì tìm nguyên nhân, đo lại. **[NLc]**",
          "en": "**Evaluate**: the error between F_tn and F_lt; groups with large errors find the cause and measure again. **[NLc]**"
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "Giống khâu “huấn luyện” AI: mô hình học từ nhiều dữ liệu, so sánh dự đoán với kết quả thật, rồi tự điều chỉnh để giảm sai số. Dữ liệu sai (ghi bừa, sửa số) làm AI học sai – vì thế phải trung thực khi ghi số liệu.",
         "en": "Like AI “training”: a model learns from lots of data, compares its predictions with real results and adjusts itself to reduce the error. Bad data (made-up or changed numbers) teach the AI wrong things – so record your data honestly."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Force sensors can send data straight to a computer.",
     "Cảm biến lực có thể gửi số liệu thẳng vào máy tính."
    ],
    [
     "The computer adds the vectors and shows the error at once.",
     "Máy tính cộng vectơ và hiển thị sai số ngay lập tức."
    ],
    [
     "AI also learns from data. Garbage in, garbage out!",
     "AI cũng học từ dữ liệu. Dữ liệu rác thì kết quả rác!"
    ]
   ],
   "hoiGV": [
    [
     "In this system, what is the input and what is the output?",
     "Trong hệ này, đâu là đầu vào, đâu là đầu ra?",
     "Input: F₁, F₂, α; output: the resultant and the error (đầu vào: lực thành phần, góc; đầu ra: hợp lực, sai số)."
    ],
    [
     "Why are changed data dangerous for AI?",
     "Vì sao số liệu bị sửa nguy hiểm cho AI?",
     "The AI learns a wrong pattern and makes wrong predictions (AI học sai quy luật)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh một phút."
    ]
   ],
   "tu": [
    [
     "force sensor",
     "/fɔːs ˈsensə(r)/",
     "cảm biến lực"
    ],
    [
     "training",
     "/ˈtreɪnɪŋ/",
     "huấn luyện"
    ],
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo mục tiêu tích hợp AI của Phụ lục I/III (nhận thức quy trình thu thập, xử lí dữ liệu thực nghiệm tự động, tương tự khâu “huấn luyện” AI) và khung 3439 NLc (thu thập dữ liệu lực – xử lí vectơ số hoá – đánh giá sai số; dùng công cụ tính toán số làm báo cáo), NLd (cấu trúc hệ đo tự động: lực thành phần → hợp lực trên môi trường số). Không cần cảm biến thật: dùng trang tính chung của lớp (slide 11) như “hệ đo” đơn giản."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Xử lí số liệu và luyện tập",
    "en": "Period 2 · Activity 3. Data processing and practice"
   },
   "tieu": {
    "vi": "Mẫu báo cáo thực hành",
    "en": "Lab report template"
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
        "vi": "Nội dung",
        "en": "Content"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Thông tin",
         "en": "1. Information"
        },
        {
         "vi": "Tên bài, lớp, nhóm, họ tên các thành viên, ngày làm.",
         "en": "Title, class, group, members' names, date."
        }
       ],
       [
        {
         "vi": "2. Mục đích",
         "en": "2. Aim"
        },
        {
         "vi": "Kiểm chứng quy tắc hình bình hành và quy tắc hợp lực song song cùng chiều.",
         "en": "To test the parallelogram rule and the rule for parallel forces in the same direction."
        }
       ],
       [
        {
         "vi": "3. Cơ sở lí thuyết",
         "en": "3. Theory"
        },
        {
         "vi": "F = √(F₁² + F₂² + 2F₁F₂·cos α); F = F₁ + F₂, F₁·OA = F₂·OB.",
         "en": "F = √(F₁² + F₂² + 2F₁F₂·cos α); F = F₁ + F₂, F₁·OA = F₂·OB."
        }
       ],
       [
        {
         "vi": "4. Dụng cụ, các bước",
         "en": "4. Equipment and method"
        },
        {
         "vi": "Liệt kê ngắn gọn; sơ đồ bố trí.",
         "en": "A short list; a diagram of the set-up."
        }
       ],
       [
        {
         "vi": "5. Kết quả",
         "en": "5. Results"
        },
        {
         "vi": "Bảng 22.1, 22.2 (số liệu thật của nhóm); tệp bảng tính; ảnh hình bình hành vẽ lại.",
         "en": "Tables 22.1 and 22.2 (your real data); the spreadsheet file; a photo of the redrawn parallelogram."
        }
       ],
       [
        {
         "vi": "6. Xử lí, sai số",
         "en": "6. Processing and errors"
        },
        {
         "vi": "Giá trị trung bình, sai số, độ lệch (%) giữa thực nghiệm và lí thuyết.",
         "en": "Mean values, errors and the % difference between experiment and theory."
        }
       ],
       [
        {
         "vi": "7. Kết luận, đề xuất",
         "en": "7. Conclusion and ideas"
        },
        {
         "vi": "Quy tắc có được kiểm chứng không? Nguyên nhân sai số, sự cố gặp phải, phương án thí nghiệm khác.",
         "en": "Are the rules confirmed? Causes of error, problems you met, another method."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Every group writes one lab report.",
     "Mỗi nhóm viết một bản báo cáo thực hành."
    ],
    [
     "Use your own data. Hand it in by the next lesson.",
     "Dùng số liệu của nhóm. Nộp trước buổi học sau."
    ]
   ],
   "hoiGV": [
    [
     "Which section shows if the rule is confirmed?",
     "Mục nào cho biết quy tắc có được kiểm chứng?",
     "Section 7: Conclusion (mục 7 – kết luận)."
    ]
   ],
   "lenh": [
    [
     "Hand in your report on time.",
     "Nộp báo cáo đúng hạn."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "aim",
     "/eɪm/",
     "mục đích"
    ],
    [
     "conclusion",
     "/kənˈkluːʒn/",
     "kết luận"
    ]
   ],
   "meo": "Mẫu báo cáo theo yêu cầu “lập được bản báo cáo thực hành hoàn chỉnh đúng thời hạn” (Phụ lục I) và năng lực NLc (dùng công cụ tính toán số tạo sản phẩm báo cáo). Có thể cho nhóm làm báo cáo trên Google Docs và nộp kèm tệp bảng tính."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chiếc cân đòn đơn giản",
    "en": "Period 2 · Activity 4. Application: a simple steelyard"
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
        "parallel forces",
        "các lực song song"
       ],
       [
        "rubber band",
        "dây cao su"
       ],
       [
        "thread",
        "dây chỉ"
       ],
       [
        "relative error",
        "sai số tỉ đối"
       ],
       [
        "zero error",
        "sai số do lệch vạch số 0"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match the words. Read each English word aloud.",
     "Ghép các từ. Đọc to từng từ tiếng Anh."
    ]
   ],
   "hoiGV": [
    [
     "What does a protractor measure?",
     "Thước đo góc dùng để đo gì?",
     "Angles (góc)."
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
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Thuật ngữ lấy từ trang bài học. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp lấy đúng từ khoá và nghĩa của bảng từ vựng slide 4 (resultant force, concurrent forces, parallelogram rule, parallel forces, relative error); hai cặp “force meter”, “protractor” đổi thành “rubber band”, “thread” để giữ 5 từ khoá (lực kế, thước đo góc được hỏi lại ở phiếu ra lớp)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chiếc cân đòn đơn giản",
    "en": "Period 2 · Activity 4. Application: a simple steelyard"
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
        "vi": "Hợp lực của hai lực đồng quy luôn bằng F₁ + F₂.",
        "en": "The resultant of two concurrent forces is always F₁ + F₂.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chỉ khi α = 0°; nói chung F = √(F₁² + F₂² + 2F₁F₂·cos α).",
         "en": "False. Only when α = 0°; in general F = √(F₁² + F₂² + 2F₁F₂·cos α)."
        }
       },
       {
        "vi": "Khi đo F_tn, đầu dây cao su phải trùng đúng điểm A₁ đã đánh dấu.",
        "en": "When measuring F_tn, the end of the rubber band must be exactly at the marked point A₁.",
        "dung": true,
        "giai": {
         "vi": "Đúng: cùng độ dãn thì cùng tác dụng.",
         "en": "True: the same stretch means the same effect."
        }
       },
       {
        "vi": "Hợp lực của hai lực song song cùng chiều nằm gần lực nhỏ hơn.",
        "en": "The resultant of two parallel forces in the same direction is nearer the smaller force.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nằm gần lực lớn hơn (F₁·OA = F₂·OB).",
         "en": "False. It is nearer the bigger force (F₁·OA = F₂·OB)."
        }
       },
       {
        "vi": "Nếu kết quả lệch lí thuyết, ta nên sửa số liệu cho khớp.",
        "en": "If the result does not match the theory, we should change the data.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ghi trung thực, tìm nguyên nhân sai số.",
         "en": "False. Record honestly and look for the causes of error."
        }
       },
       {
        "vi": "Lực kế lệch vạch 0 gây ra sai số hệ thống.",
        "en": "A force meter with a zero error causes a systematic error.",
        "dung": true,
        "giai": {
         "vi": "Đúng: mọi số đọc đều lệch cùng một lượng.",
         "en": "True: every reading is off by the same amount."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Is it true or false? Show me your card.",
     "Đúng hay sai? Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Correct it in English.",
     "Vì sao sai? Sửa lại bằng tiếng Anh.",
     "Students say the correct statement."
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
     "systematic error",
     "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "sai số hệ thống"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chiếc cân đòn đơn giản",
    "en": "Period 2 · Activity 4. Application: a simple steelyard"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hai lực đồng quy: **F = √(F₁² + F₂² + 2F₁F₂·cos α)** – kiểm chứng bằng cách thay hai lực kế bằng một lực kế, dây cao su dãn đến cùng điểm A₁.",
       "en": "Two concurrent forces: **F = √(F₁² + F₂² + 2F₁F₂·cos α)** – tested by replacing two force meters with one, stretching the rubber band to the same point A₁."
      },
      {
       "vi": "Hai lực song song cùng chiều: **F = F₁ + F₂; F₁·OA = F₂·OB** – kiểm chứng bằng cách treo tất cả quả nặng tại O để thanh về đúng vị trí cũ.",
       "en": "Two parallel forces: **F = F₁ + F₂; F₁·OA = F₂·OB** – tested by hanging all the masses at O so the bar returns to the same position."
      },
      {
       "vi": "Luôn ghi số liệu trung thực, lặp lại phép đo, tính sai số và tìm nguyên nhân sai số.",
       "en": "Always record honest data, repeat measurements, calculate errors and find their causes."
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
       "vi": "Hoàn thành báo cáo thực hành theo mẫu (slide 19), nộp kèm tệp bảng tính và ảnh hình bình hành vẽ lại.",
       "en": "Finish the lab report (slide 19) with the spreadsheet file and the photo of the redrawn parallelogram."
      },
      {
       "vi": "Tính hợp lực của hai lực 3 N và 5 N hợp góc 60°. (Đáp số: √49 = 7 N)",
       "en": "Find the resultant of 3 N and 5 N at 60°. (Answer: √49 = 7 N)"
      },
      {
       "vi": "Đọc trước Bài 23. Năng lượng. Công cơ học.",
       "en": "Read Lesson 23. Energy. Mechanical work."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Today we tested two rules for adding forces.",
     "Cùng tổng kết. Hôm nay ta đã kiểm chứng hai quy tắc tổng hợp lực."
    ],
    [
     "Remember: honest data are more important than perfect data.",
     "Nhớ: số liệu trung thực quan trọng hơn số liệu đẹp."
    ],
    [
     "Thank you for your hard work, class!",
     "Cảm ơn cả lớp đã làm việc chăm chỉ!"
    ]
   ],
   "hoiGV": [
    [
     "What did we keep the same when we replaced two forces with one?",
     "Khi thay hai lực bằng một lực, ta giữ cái gì không đổi?",
     "The effect: the same stretch (point A₁) or the same bar position (cùng tác dụng)."
    ]
   ],
   "lenh": [
    [
     "Write down your homework.",
     "Ghi bài tập về nhà."
    ],
    [
     "Return the equipment to the box.",
     "Cất dụng cụ vào hộp."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "hand in",
     "/hænd ɪn/",
     "nộp"
    ]
   ],
   "meo": "Tổng kết theo hai phần thí nghiệm của PowerPoint. Bài về nhà đã tính lại: 9 + 25 + 2·3·5·0,5 = 49 → F = 7 N."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 23. Năng lượng. Công cơ học.",
      "en": "See you in Lesson 23. Energy. Mechanical work."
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
