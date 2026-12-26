/* Bài giảng song ngữ – Vật lí 10 – Bài 1. Làm quen với Vật lí
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: tệp ghi trong danh sách là "Bai 1 lam quen voi vat li.pptx" (Google Drive,
     khoảng 84 MB) – công cụ đọc trả về rỗng, CHƯA đọc được. Đã đọc thay bằng tệp cùng bài của thầy trong Drive:
     "Bai 1- Lam quen voi vat li.pptx" (bản 2025, thư mục khác) – đã đọc phần chữ: khởi động 3 nhà vật lí,
     thảo luận lĩnh vực đã học ở THCS, I. Đối tượng và mục tiêu, III. Vai trò (CMCN 1.0–4.0, tắc kè, chim di trú,
     thảo luận giao thông – thông tin – năng lượng – du hành vũ trụ), IV. Phương pháp thực nghiệm (Aristotle, Galilei,
     5 bước) và phương pháp mô hình (3 loại, 4 bước). Mục II (quá trình phát triển) trong PowerPoint là hình, không còn
     chữ → soạn theo SGK và trang bài học. Công thức trong PowerPoint bị mất → dựng lại theo SGK.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 1;
     năng lực số 1.1.NC1a, 1.2.NC1a, 3.1.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - Trang bài học bai/vl10-b01-lam-quen-vat-li.json (tên tiếng Anh của bài, thuật ngữ, mốc thời gian).
   Hình: dùng lại ../bai/hinh/vl10-b01-lich-su.svg, ../bai/hinh/vl10-b01-thuc-nghiem.svg (chữ tiếng Việt);
   hình mới tự vẽ trong thư mục vl10-bai01/ (cmcn.svg, mo-hinh.svg – sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học.
   Thầy/cô nên kiểm tra lại:
   - Tệp PowerPoint 84 MB trong danh sách chưa đọc được; nếu bản này khác bản 2025 (thêm hoạt động, câu hỏi), bổ sung.
   - Slide 19 "Tiến trình tìm hiểu thế giới tự nhiên": trình bày theo 5 bước của phương pháp thực nghiệm (Phụ lục I ghi
     "tiến trình 5 bước"); nếu SGK in tên bước khác, sửa theo SGK.
   - Mốc giai đoạn tiền vật lí ghi "khoảng 350 TCN – thế kỉ XVI" theo trang bài học; James Watt: PowerPoint ghi
     "sáng chế năm 1765", ở đây viết "cải tiến máy hơi nước (1765)" cho chính xác hơn.
   - Ví dụ mô hình toán học: phương trình x = x₀ + v·t (PowerPoint mất công thức).
   Rà soát 13/12/2026: đối chiếu lại nội dung với SGK và Phụ lục I/III – không phát hiện sai kiến thức, năm,
     IPA (giữ nguyên); thêm 2 hình tự vẽ: vl10-bai01/tu-vi-mo-den-vi-mo.svg (slide 7, trục kích thước theo cỡ độ lớn)
     và vl10-bai01/roi-tu-do.svg (slide 15, rơi trong không khí – trong chân không); thêm slide 20 (them) "Thí nghiệm":
     mô phỏng PhET Projectile Motion (tắt/bật sức cản không khí) + video BBC "Brian Cox visits the world's biggest vacuum"
     (YouTube E43-CfukEgs, đã kiểm tra oEmbed); các slide sau lùi 1 số (sửa tham chiếu ở meo slide 1, 3); thêm khbd
     (9 hoạt động theo CV 5512). Thầy cần xem lại: đoạn thả trong chân không của video BBC (tua đúng đoạn trước giờ dạy);
     tên các bước "tiến trình tìm hiểu thế giới tự nhiên" (slide 19) so với SGK.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (7'), HĐ2.1. (16'), HĐ2.2. (22'), HĐ2.3. (18'), HĐ2.4. (10'), HĐ3. (8'), HĐ4. (9'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai01",
 "tomTat": "../#/bai/bai-1-lam-quen-voi-vat-li",
 "tieuDe": {
  "vi": "Bài 1. Làm quen với Vật lí",
  "en": "Lesson 1. Getting to know Physics"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video BBC.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the BBC video."
    },
    {
     "vi": "Ảnh chân dung Galilei, Newton, Einstein (từ PowerPoint của thầy); 5 thẻ “việc làm” in sẵn cho slide 19; 3 phiếu “nguồn tin” in sẵn (đoạn SGK, bài báo khoa học phổ thông, bài đăng mạng xã hội không tác giả) dùng khi không có mạng.",
     "en": "Portraits of Galileo, Newton and Einstein; 5 printed action cards for slide 19; 3 printed source cards for a class without Internet."
    },
    {
     "vi": "Dụng cụ thí nghiệm nhanh: 2 tờ giấy A4 giống nhau, 1 hòn bi (hoặc viên phấn).",
     "en": "Quick experiment: two identical A4 sheets and a marble (or a piece of chalk)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi; thẻ ✔/✘ cho trò chơi đúng/sai.",
     "en": "Physics 10 textbook, notebook; TRUE/FALSE cards."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có mạng (nếu được phép) để tìm kiếm và làm báo cáo số trên tệp trình chiếu dùng chung.",
     "en": "One phone or computer per group (if allowed) for searching and for the shared digital report."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, ô chữ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – các nhóm trình bày báo cáo số về nghề nghiệp bằng tiếng Anh (chương Mở đầu không có dự án cuối chương trong tài liệu). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the crossword and a few English questions. Stronger classes: Level 3 – groups present their digital report on jobs in English (the guide has no end-of-chapter project for the Introduction chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "physics",
     "am": "/ˈfɪzɪks/",
     "nghia": "vật lí",
     "cau": "Physics is the study of the forms of motion of matter and energy."
    },
    {
     "tu": "matter",
     "am": "/ˈmætə(r)/",
     "nghia": "vật chất",
     "cau": "Matter exists as substances, such as water and iron, and as fields, such as a magnetic field."
    },
    {
     "tu": "energy",
     "am": "/ˈenədʒi/",
     "nghia": "năng lượng",
     "cau": "Einstein's formula E = mc² links energy and mass."
    },
    {
     "tu": "field",
     "am": "/fiːld/",
     "nghia": "trường",
     "cau": "A magnetic field is a form of matter, although we cannot see it."
    },
    {
     "tu": "microscopic / macroscopic",
     "am": "/ˌmaɪkrəˈskɒpɪk/ · /ˌmækrəʊˈskɒpɪk/",
     "nghia": "vi mô / vĩ mô",
     "cau": "Physics studies microscopic objects such as electrons and macroscopic objects such as stars and galaxies."
    },
    {
     "tu": "classical physics",
     "am": "/ˈklæsɪkl ˈfɪzɪks/",
     "nghia": "vật lí cổ điển",
     "cau": "Classical physics began in the 17th century, when Galileo used experiments to test ideas."
    },
    {
     "tu": "modern physics",
     "am": "/ˈmɒdn ˈfɪzɪks/",
     "nghia": "vật lí hiện đại",
     "cau": "Modern physics began with quantum theory and the theory of relativity."
    },
    {
     "tu": "industrial revolution",
     "am": "/ɪnˈdʌstriəl ˌrevəˈluːʃn/",
     "nghia": "cách mạng công nghiệp",
     "cau": "Faraday's discovery of electromagnetic induction led to the Second Industrial Revolution."
    },
    {
     "tu": "experimental method",
     "am": "/ɪkˌsperɪˈmentl ˈmeθəd/",
     "nghia": "phương pháp thực nghiệm",
     "cau": "Galileo used the experimental method to show that a heavy object does not fall faster than a light one."
    },
    {
     "tu": "prediction",
     "am": "/prɪˈdɪkʃn/",
     "nghia": "dự đoán",
     "cau": "Scientists test a prediction with an experiment before they draw a conclusion."
    },
    {
     "tu": "model method",
     "am": "/ˈmɒdl ˈmeθəd/",
     "nghia": "phương pháp mô hình",
     "cau": "The model method uses models to study and explain the properties of real objects."
    },
    {
     "tu": "point particle",
     "am": "/pɔɪnt ˈpɑːtɪkl/",
     "nghia": "chất điểm",
     "cau": "A car travelling from Ha Noi to Ho Chi Minh City can be treated as a point particle."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu đối tượng, định nghĩa",
       "en": "Stating and defining"
      },
      "mau": [
       "Physics studies the forms of motion of matter and energy.",
       "Matter includes substances and fields."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại, nêu ví dụ",
       "en": "Classifying and giving examples"
      },
      "mau": [
       "A globe is an example of a physical model.",
       "An electron is a microscopic object, whereas a galaxy is a macroscopic object."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày các bước theo thứ tự",
       "en": "Sequencing the steps"
      },
      "mau": [
       "First, we identify the problem. Next, we observe and collect information.",
       "Then, we make a prediction and test it with an experiment. Finally, we draw a conclusion."
      ]
     },
     {
      "chucNang": {
       "vi": "Đánh giá nguồn tin, nêu ý kiến",
       "en": "Evaluating a source and giving an opinion"
      },
      "mau": [
       "I think this source is reliable because it has an author and references.",
       "We should check the AI answer because AI can make mistakes."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi trình bày một giai đoạn phát triển trong nhóm mảnh ghép, báo cáo kết quả tìm kiếm – kiểm chứng nguồn, trình bày “Physics helps … by …”, sửa câu sai trong trò chơi Đúng hay sai và viết phiếu ra lớp.",
     "en": "Ss produce English when they describe one stage in the jigsaw groups, report their search-and-check results, present “Physics helps … by …”, correct the false statements in the true-or-false game and write the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Đối tượng nghiên cứu của Vật lí (vật chất gồm chất và trường, năng lượng); ba giai đoạn phát triển; vai trò đối với khoa học, công nghệ, đời sống; phương pháp thực nghiệm (5 bước) và phương pháp mô hình (3 loại, 4 bước).",
     "en": "What physics studies (matter – substances and fields – and energy); the three stages of its development; its role in science, technology and life; the experimental method (5 steps) and the model method (3 kinds, 4 steps)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, phân loại, trình bày các bước theo thứ tự và đánh giá nguồn tin.",
     "en": "Use the key words and the sentence frames in b) to define, classify, put steps in order and judge sources."
    },
    "cognition": {
     "vi": "Phân loại đối tượng vi mô – vĩ mô và các loại mô hình; sắp xếp tiến trình 5 bước; đánh giá độ tin cậy của nguồn tin và câu trả lời của AI; xét khi nào một mô hình dùng được.",
     "en": "Classify microscopic and macroscopic objects and kinds of model; order the 5 steps; judge how reliable sources and AI answers are; decide when a model can be used."
    },
    "culture": {
     "vi": "Vật lí trong đời sống Việt Nam (nam châm gom đinh trên đường, nghề nghiệp, CMCN 4.0); trung thực, khách quan như nhà khoa học; AI là công cụ, con người chịu trách nhiệm.",
     "en": "Physics in Vietnamese life (magnets that collect nails on roads, jobs, Industry 4.0); being honest and objective like a scientist; AI is a tool and people are responsible."
    }
   },
   "phieu": {
    "tomTat": [
     "Physics studies the forms of motion of matter (substances and fields) and energy, from the microscopic to the macroscopic world.",
     "Physics has developed in three stages: pre-physics (observation and reasoning), classical physics (17th – late 19th century, the experimental method) and modern physics (from the late 19th century, quantum theory and relativity).",
     "Physics is the basis of the natural sciences and of technology (four industrial revolutions). AI is a modern tool; people check its results and are responsible.",
     "The experimental method has 5 steps: identify the problem, observe and collect information, make a prediction, test it with an experiment, conclude.",
     "The model method uses physical, theoretical and mathematical models. Every model works only within certain limits."
    ],
    "viDu": {
     "de": "The Earth's radius is about 6 400 km and the distance from the Earth to the Sun is about 150 million km. Show that the Earth can be treated as a point particle when we study its motion around the Sun.",
     "buoc": [
      "Step 1 – Identify the known values: radius R = 6 400 km = 6.4 × 10³ km; Earth–Sun distance d = 150 million km = 1.5 × 10⁸ km.",
      "Step 2 – Compare the size of the object with the distance it moves: R/d.",
      "Step 3 – Substitute and conclude: R/d = 6.4 × 10³ / 1.5 × 10⁸ ≈ 4.3 × 10⁻⁵ (no unit). The Earth's size is tiny compared with the distance, so the Earth can be treated as a point particle in this motion."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What does physics study?",
      "chon": [
       "The forms of motion of matter and energy.",
       "Chemical reactions between substances.",
       "The life of living things.",
       "The history of human society."
      ],
      "dung": 0,
      "dap": "A. Physics studies the forms of motion of matter (substances and fields) and energy."
     },
     {
      "loai": "ghep",
      "de": "Match each method or kind of model with an example.",
      "cap": [
       [
        "experimental method",
        "Galileo drops two balls from a tower and watches them land."
       ],
       [
        "physical model",
        "a globe"
       ],
       [
        "theoretical model",
        "a light ray showing the path of light"
       ],
       [
        "mathematical model",
        "the equation x = x₀ + v·t"
       ]
      ],
      "dap": "1 – Galileo drops two balls; 2 – a globe; 3 – a light ray; 4 – x = x₀ + v·t."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with the steps of the experimental method: identify the problem → observe and collect ______ → make a ______ → test it with an ______ → draw a ______.",
      "dap": "information; prediction; experiment; conclusion."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A magnetic field is a form of matter.",
        "dung": true
       },
       {
        "en": "In the pre-physics stage, scientists tested their ideas with experiments.",
        "dung": false
       },
       {
        "en": "Modern physics began with quantum theory and the theory of relativity.",
        "dung": true
       },
       {
        "en": "A model that works in one situation works in every situation.",
        "dung": false
       }
      ],
      "dap": "a True: matter includes substances and fields. b False: they mainly observed and reasoned. c True. d False: every model works only within certain limits."
     },
     {
      "loai": "chon",
      "de": "In which case can a car be treated as a point particle?",
      "chon": [
       "The car travels about 1 700 km from Ha Noi to Ho Chi Minh City.",
       "The car reverses into a parking space.",
       "The car passes through a narrow gate.",
       "A mechanic checks the car's tyres."
      ],
      "dung": 0,
      "dap": "A. The car's length is tiny compared with the distance travelled; in the other cases its size matters."
     },
     {
      "loai": "tinh",
      "de": "Einstein's formula is E = mc², with c = 3.0 × 10⁸ m/s. Calculate the energy equivalent to a mass of 1.0 g.",
      "dap": "m = 1.0 g = 1.0 × 10⁻³ kg. E = mc² = 1.0 × 10⁻³ × (3.0 × 10⁸)² = 1.0 × 10⁻³ × 9.0 × 10¹⁶ = 9.0 × 10¹³ J."
     },
     {
      "loai": "tinh",
      "de": "A car 4.5 m long travels about 1 700 km from Ha Noi to Ho Chi Minh City. Calculate the ratio of its length to the distance travelled. Can the car be treated as a point particle on this journey?",
      "dap": "1 700 km = 1.7 × 10⁶ m. Ratio = 4.5 / 1.7 × 10⁶ ≈ 2.6 × 10⁻⁶. The car's length is tiny compared with the distance, so yes, it can be treated as a point particle."
     },
     {
      "loai": "giaiThich",
      "de": "You drop a flat sheet of paper and a crumpled sheet of the same paper from the same height at the same time. Which one lands first? Does this result support Aristotle's idea that heavy objects fall faster? Explain.",
      "dap": "The crumpled sheet lands first. Both sheets have the same mass, so mass cannot explain the difference; the flat sheet has a larger area and feels a larger air resistance. So the result does not support Aristotle's idea: without air resistance (in a vacuum) all objects fall equally fast."
     }
    ],
    "nguon": "Phiếu do tổ biên soạn theo mẫu Worksheet (Summary – Worked example – Questions) trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng); số liệu theo SGK và bài giảng (bán kính Trái Đất khoảng 6 400 km, khoảng cách Trái Đất – Mặt Trời khoảng 150 triệu km, c = 3,0 × 10⁸ m/s); đã tự kiểm tra mọi đáp số."
   },
   "docCongThuc": [
    [
     "E = mc²",
     "E equals m c squared",
     "Energy equals mass times the speed of light squared (Einstein, 1905)."
    ],
    [
     "x = x₀ + v·t",
     "x equals x nought plus v t",
     "A mathematical model: the position equals the initial position plus the velocity times the time."
    ],
    [
     "c = 3.0 × 10⁸ m/s",
     "c equals three point oh times ten to the eight metres per second",
     "The speed of light in a vacuum."
    ],
    [
     "10⁻¹⁰ m",
     "ten to the minus ten metres",
     "The order of magnitude of the size of an atom (microscopic)."
    ],
    [
     "10²¹ m",
     "ten to the twenty-one metres",
     "The order of magnitude of the size of a galaxy (macroscopic)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng đối tượng nghiên cứu của Vật lí (vật chất gồm chất và trường, năng lượng) và ba giai đoạn phát triển.",
      "en": "States correctly what physics studies (matter – substances and fields – and energy) and the three stages of its development."
     },
     {
      "vi": "Sắp xếp đúng 5 bước của phương pháp thực nghiệm; phân biệt ba loại mô hình và nêu được ví dụ.",
      "en": "Puts the 5 steps of the experimental method in order; tells the three kinds of model apart and gives examples."
     },
     {
      "vi": "Biết khi nào coi một vật là chất điểm; đánh giá được độ tin cậy của nguồn tin và câu trả lời của AI.",
      "en": "Knows when an object can be treated as a point particle; judges how reliable a source or an AI answer is."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: matter, energy, experimental method, model method, prediction, point particle.",
      "en": "Uses the key words correctly: matter, energy, experimental method, model method, prediction, point particle."
     },
     {
      "vi": "Nói được các bước theo thứ tự với First, Next, Then, Finally; nói câu “Physics helps … by …”.",
      "en": "Says the steps in order with First, Next, Then, Finally, and uses the frame “Physics helps … by …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nêu đối tượng nghiên cứu của Vật lí, có dùng từ “matter” và “energy”.",
      "en": "Write one English sentence about what physics studies, using the words “matter” and “energy”."
     },
     {
      "vi": "Viết theo thứ tự 5 bước của phương pháp thực nghiệm (tiếng Anh hoặc tiếng Việt).",
      "en": "Write the 5 steps of the experimental method in order (in English or Vietnamese)."
     },
     {
      "vi": "Nêu một ví dụ cho mỗi loại mô hình: vật chất, lí thuyết, toán học.",
      "en": "Give one example of each kind of model: physical, theoretical, mathematical."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Em biết gì về Galilei, Newton, Einstein? (7 phút)",
     "en": "Activity 1. Warm-up: what do you know about Galileo, Newton and Einstein? (7 min)"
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
     "vi": "Tạo hứng thú; nhận biết ba nhà vật lí tiêu biểu; nhớ lại các lĩnh vực vật lí đã học ở THCS và thuật ngữ tiếng Anh.",
     "en": "Get interested; recognise three great physicists; recall the branches of physics learnt before and their English names."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu, năng lực số và AI; ghép nhà vật lí – thành tựu (Galilei, Newton, Einstein); ô chữ 7 hàng, từ khoá PHYSICS.",
     "en": "Objectives, digital skills and AI; match the physicists with their achievements; a 7-row crossword with the keyword PHYSICS."
    },
    "sanPham": {
     "vi": "Bảng ghép đúng; câu trả lời “Galileo”; các hàng ô chữ và từ khoá PHYSICS.",
     "en": "The correct matches; the answer “Galileo”; the crossword answers and the keyword PHYSICS."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chiếu ảnh 3 nhà vật lí, giao học sinh ghép theo cặp (slide 5); chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 6).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows the portraits of three physicists and asks Ss to match them in pairs (slide 5); T divides the class into 4 teams and explains the crossword rules: an answer in English scores 2 points, in Vietnamese 1 point (slide 6).",
      "noi": [
       [
        "Good morning, class. Welcome to Physics 10. Today we start Lesson 1: Getting to know Physics.",
        "Chào cả lớp. Chào mừng các em đến với Vật lí 10. Hôm nay chúng ta học Bài 1: Làm quen với Vật lí."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Work in pairs and match each physicist with his achievement.",
        "Làm theo cặp, ghép mỗi nhà vật lí với thành tựu của ông."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; ghép cặp trong 2 phút, bấm chọn đáp án câu hỏi nhanh; các đội chọn hàng ô chữ, thảo luận 10–15 giây, giơ tay và đánh vần từ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they match the cards in pairs in 2 minutes and choose the answer to the quick question; the teams choose a crossword row, discuss for 10–15 seconds, put up their hands and spell the word in English.",
      "noi": [
       [
        "Listen and repeat: microscopic, macroscopic, experimental method.",
        "Nghe và nhắc lại: microscopic, macroscopic, experimental method."
       ],
       [
        "Choose a row. Spell the word, please.",
        "Chọn một hàng. Em đánh vần từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp đọc kết quả ghép (“Newton – the law of universal gravitation”); đội trả lời đúng được mở hàng, cộng điểm; đội đoán được từ khoá PHYSICS được thưởng.",
      "en": "A pair reads out their matches (“Newton – the law of universal gravitation”); a team with a correct answer opens the row and gets points; the team that guesses the keyword PHYSICS gets a bonus.",
      "noi": [
       [
        "Who discovered the law of universal gravitation?",
        "Ai tìm ra định luật vạn vật hấp dẫn?"
       ],
       [
        "Well done! Two points for your team.",
        "Giỏi lắm! Đội em được hai điểm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ba nhà vật lí tiêu biểu cho các giai đoạn phát triển; từ khoá PHYSICS; nêu câu hỏi “Vật lí nghiên cứu gì?” để vào bài.",
      "en": "T concludes: the three physicists represent different stages of development; the keyword is PHYSICS; T asks “What does physics study?” to lead into the lesson.",
      "noi": [
       [
        "The keyword is PHYSICS. But what does physics study? Let's find out.",
        "Từ khoá là PHYSICS. Nhưng vật lí nghiên cứu gì? Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Đối tượng, mục tiêu và quá trình phát triển của Vật lí (16 phút)",
     "en": "Activity 2.1. What physics studies, its aims and its history (16 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được đối tượng nghiên cứu của Vật lí (các dạng vận động của vật chất và năng lượng) và mục tiêu của môn Vật lí. Nắm được sơ lược ba giai đoạn phát triển của Vật lí; tìm kiếm, đánh giá độ tin cậy của nguồn tin số về lịch sử Vật lí (1.1.NC1a, 1.2.NC1a).",
     "en": "State what physics studies (forms of motion of matter and energy) and the aims of the Physics subject. Outline the three stages of physics; search for and judge digital sources about its history (1.1.NC1a, 1.2.NC1a)."
    },
    "noiDung": {
     "vi": "Vật chất (chất, trường), năng lượng; các lĩnh vực; từ vi mô đến vĩ mô (hình trục kích thước); ba biểu hiện của năng lực vật lí; ví dụ đòn bẩy, nam châm gom đinh, chọn nghề. Tiền vật lí – vật lí cổ điển – vật lí hiện đại (mốc thời gian, đặc điểm, nhà khoa học); quy trình tìm kiếm 4 bước; phát hiện lỗi trong câu trả lời mẫu của chatbot.",
     "en": "Matter (substances, fields) and energy; branches; micro to macro (size scale); three aims; examples: a lever, a magnet picking up nails, choosing a job. Pre-physics, classical and modern physics; a 4-step search routine; spotting the mistake in a sample chatbot answer."
    },
    "sanPham": {
     "vi": "Câu ghi nhớ về đối tượng nghiên cứu trong vở; đáp án câu hỏi nhanh; ví dụ nghề nghiệp có dùng kiến thức vật lí. Bảng tóm tắt ba giai đoạn của nhóm; bảng dùng chung (nguồn, năm tìm được, mức tin cậy); câu trả lời “Newton, không phải Galilei”.",
     "en": "The key sentence in notebooks; the quick-question answer; examples of jobs that use physics. Each group's summary of the three stages; the shared table of sources; the answer “Newton, not Galileo”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Vật lí nghiên cứu gì?”, chiếu slide 7 và hình trục kích thước, yêu cầu học sinh nêu một vật vi mô, một vật vĩ mô; chiếu slide 8, giao thảo luận cặp 1 phút: kể một nghề dùng kiến thức vật lí. GV chia nhóm theo kĩ thuật mảnh ghép: 3 nhóm chuyên gia, mỗi nhóm đọc một giai đoạn (slide 9, 5 phút); sau đó giao nhiệm vụ tìm kiếm – kiểm chứng (slide 10): tìm năm Newton công bố các định luật chuyển động, năm Faraday phát hiện cảm ứng điện từ; tìm lỗi trong câu trả lời của chatbot.",
      "en": "T asks “What does physics study?”, shows slide 7 and the size scale, and asks Ss to name one microscopic and one macroscopic object; T shows slide 8 and asks Ss to discuss in pairs for 1 minute: name a job that uses physics. T organises a jigsaw: 3 expert groups, each reads about one stage (slide 9, 5 minutes); then T gives the search-and-check task (slide 10): find the year Newton published the laws of motion and the year Faraday discovered electromagnetic induction; find the mistake in the chatbot's answer.",
      "noi": [
       [
        "What does physics study? Look at the size scale.",
        "Vật lí nghiên cứu gì? Hãy nhìn trục kích thước."
       ],
       [
        "Give me one microscopic object and one macroscopic object.",
        "Nêu một đối tượng vi mô và một đối tượng vĩ mô."
       ],
       [
        "Work in groups of four. Each group reads about one stage.",
        "Nhóm bốn bạn. Mỗi nhóm đọc về một giai đoạn."
       ],
       [
        "Use one phone per group. Open at least three sources and write down their names.",
        "Mỗi nhóm dùng một điện thoại. Mở ít nhất ba nguồn và ghi tên nguồn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK mục I, quan sát hình, trả lời câu hỏi nhanh; thảo luận cặp về đòn bẩy, nam châm, nghề nghiệp. Nhóm chuyên gia đọc SGK, ghi đặc điểm; ghép nhóm trình bày cho nhau; mỗi nhóm dùng một thiết bị tìm ít nhất 3 nguồn, ghi tên nguồn và đánh giá độ tin cậy. Không có mạng: xếp 3 phiếu nguồn in sẵn theo mức tin cậy.",
      "en": "Ss read Part I of the textbook, look at the picture and answer the quick question; they discuss levers, magnets and jobs in pairs. Expert groups read the textbook and note the main features; then mixed groups explain the stages to each other; each group uses one device to find at least 3 sources, writes down the sources and judges how reliable they are. Without Internet: Ss rank the 3 printed source cards by reliability.",
      "noi": [
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn bên cạnh trong một phút."
       ],
       [
        "Is this source reliable? Who wrote it?",
        "Nguồn này có đáng tin không? Ai viết?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời bằng tiếng Anh ngắn (“An electron – the Sun”, “an electrician”); lớp bấm chọn đáp án câu hỏi trên slide 7. Mỗi nhóm nói một giai đoạn bằng 1–2 câu tiếng Anh; đại diện nhóm đọc kết quả tìm kiếm, nêu nguồn đáng tin nhất; lớp chọn đáp án câu hỏi về lỗi của chatbot.",
      "en": "Some Ss answer in short English phrases (“An electron – the Sun”, “an electrician”); the class chooses the answer to the question on slide 7. Each group describes one stage in 1–2 English sentences; a group representative reads out the search results and names the most reliable source; the class chooses the answer about the chatbot's mistake.",
      "noi": [
       [
        "Can you name a job that uses physics?",
        "Em kể được một nghề có dùng kiến thức vật lí không?"
       ],
       [
        "Tell us about your stage in one or two sentences.",
        "Hãy nói về giai đoạn của nhóm em trong một hai câu."
       ],
       [
        "What is wrong in the chatbot's answer?",
        "Câu trả lời của chatbot sai ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa đối tượng nghiên cứu (vật chất gồm chất và trường) và ba mục tiêu của môn Vật lí; học sinh chép câu ghi nhớ. GV chốt ba giai đoạn (dấu mốc: phương pháp thực nghiệm của Galilei mở đầu vật lí cổ điển; thuyết lượng tử, thuyết tương đối mở đầu vật lí hiện đại); nhấn mạnh: luôn đối chiếu nhiều nguồn và SGK, kể cả câu trả lời của AI. Thiếu giờ: giao phần tìm kiếm về nhà.",
      "en": "T finalises what physics studies (matter includes substances and fields) and the three aims of the Physics subject; Ss copy the key sentence. T sums up the three stages (Galileo's experimental method started classical physics; quantum theory and relativity started modern physics) and stresses: always compare several sources and the textbook, including AI answers. If time is short, the search task becomes homework.",
      "noi": [
       [
        "Physics studies the forms of motion of matter and energy. Copy this sentence into your notebook.",
        "Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng. Chép câu này vào vở."
       ],
       [
        "Always compare at least three sources, even when the answer comes from AI.",
        "Luôn so sánh ít nhất ba nguồn, kể cả khi câu trả lời đến từ AI."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Vai trò của Vật lí (22 phút)",
     "en": "Activity 2.2. The role of physics (22 min)"
    },
    "slide": [
     11,
     14
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân tích được vai trò của Vật lí đối với các ngành khoa học tự nhiên qua ví dụ. Phân tích được ảnh hưởng của Vật lí đối với đời sống, công nghệ, kĩ thuật; nêu ví dụ nghề nghiệp dùng kiến thức vật lí; nhận thức vai trò của AI trong nghiên cứu và ảnh hưởng đến nghề nghiệp (NLa).",
     "en": "Analyse the role of physics in the natural sciences through examples. Analyse how physics affects life and technology; give examples of jobs; see the role of AI in research and its effect on jobs (NLa)."
    },
    "noiDung": {
     "vi": "Các lĩnh vực liên môn (vật lí sinh học, vật lí thiên văn, hoá lí…); ví dụ tắc kè bám tường (lực Van der Waals), chim di trú định hướng nhờ từ trường Trái Đất. Bốn cuộc cách mạng công nghiệp (trục thời gian); ảnh hưởng đến giao thông, thông tin liên lạc, năng lượng, y tế, du hành vũ trụ; mặt trái khi dùng sai mục đích; AI hỗ trợ nhà vật lí, con người chịu trách nhiệm.",
     "en": "Interdisciplinary fields; the gecko (van der Waals forces); migratory birds and the Earth's magnetic field. Four industrial revolutions; effects on transport, communication, energy, medicine, space travel; misuse; AI helps physicists, people are responsible."
    },
    "sanPham": {
     "vi": "Câu trả lời thảo luận về chim di trú; tên một lĩnh vực liên môn. Phần trình bày 1 phút của mỗi nhóm về một lĩnh vực; bảng nghề – AI thay đổi gì; đáp án tình huống “hành tinh mới”.",
     "en": "Answers about migratory birds; the name of an interdisciplinary field. Each group's one-minute talk; the jobs–AI table; the answer to the “new planet” situation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu ví dụ tắc kè, nêu câu hỏi thảo luận cặp 1 phút về chim di trú (slide 11). GV chiếu trục thời gian CMCN (slide 12), hỏi phát hiện nào của vật lí đứng sau mỗi cuộc cách mạng; chia 4 nhóm, mỗi nhóm một lĩnh vực (slide 13); giao suy nghĩ – cặp đôi – chia sẻ về AI và nghề nghiệp (slide 14).",
      "en": "T shows the gecko example and asks Ss to discuss the question about migratory birds in pairs for 1 minute (slide 11). T shows the timeline of the industrial revolutions (slide 12) and asks which discovery in physics is behind each revolution; T divides the class into 4 groups, one field each (slide 13); T runs a think–pair–share on AI and jobs (slide 14).",
      "noi": [
       [
        "How can a gecko walk on the ceiling?",
        "Vì sao tắc kè đi được trên trần nhà?"
       ],
       [
        "Discuss in pairs: how do migratory birds find their way?",
        "Thảo luận cặp: chim di trú tìm đường bằng cách nào?"
       ],
       [
        "Look at the timeline. Which discovery started the age of electricity?",
        "Nhìn trục thời gian. Phát hiện nào mở đầu kỉ nguyên điện năng?"
       ],
       [
        "Each group chooses one field and presents for one minute.",
        "Mỗi nhóm chọn một lĩnh vực và trình bày trong một phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, bấm chọn đáp án. Học sinh đọc trục thời gian, trả lời nhanh; nhóm thảo luận 2 phút rồi trình bày 1 phút; cá nhân chọn một nghề và nêu AI thay đổi nghề đó thế nào.",
      "en": "Ss discuss in pairs and choose an answer. Ss read the timeline and answer quickly; groups discuss for 2 minutes, then present for 1 minute; each S chooses a job and says how AI changes it.",
      "noi": [
       [
        "You have one minute. Please start now.",
        "Các em có một phút. Bắt đầu nào."
       ],
       [
        "Think on your own first, then share with your partner.",
        "Suy nghĩ cá nhân trước, rồi chia sẻ với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp giải thích; học sinh khác bổ sung. Đại diện nhóm trình bày (khuyến khích câu tiếng Anh mẫu “Physics helps … by …”); lớp chọn đáp án tình huống AI.",
      "en": "One pair explains; other Ss add ideas. Group representatives present (using the frame “Physics helps … by …” is encouraged); the class chooses the answer to the AI situation.",
      "noi": [
       [
        "Do you agree with them? Can you add anything?",
        "Em có đồng ý với bạn không? Em bổ sung được gì không?"
       ],
       [
        "Use this sentence: “Physics helps … by …”.",
        "Dùng mẫu câu: “Vật lí giúp … bằng cách …”."
       ],
       [
        "An AI reports a new planet. What should scientists do next?",
        "AI báo có một hành tinh mới. Các nhà khoa học nên làm gì tiếp theo?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: khái niệm, định luật vật lí được dùng trong mọi ngành khoa học tự nhiên. Giao đọc trước mục III.2–3 cho tiết 2. GV chốt: không có thành tựu vật lí thì không có công nghệ; ứng dụng sai mục đích gây hại môi trường; AI là công cụ, con người đặt câu hỏi, kiểm chứng và chịu trách nhiệm.",
      "en": "T concludes: the concepts and laws of physics are used in all natural sciences. Ss read Parts III.2–3 before period 2. T concludes: without the achievements of physics there would be no technology; misuse harms the environment; AI is a tool – people ask the questions, check the results and take responsibility.",
      "noi": [
       [
        "Physics is the basis of the natural sciences.",
        "Vật lí là cơ sở của các ngành khoa học tự nhiên."
       ],
       [
        "AI is a tool. People must check the results and make the final decisions.",
        "AI là công cụ. Con người phải kiểm chứng kết quả và quyết định cuối cùng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Phương pháp thực nghiệm (18 phút)",
     "en": "Activity 2.3. The experimental method (18 min)"
    },
    "slide": [
     15,
     16
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu ví dụ về phương pháp thực nghiệm và phương pháp mô hình; mô tả các bước của tiến trình tìm hiểu thế giới tự nhiên dưới góc độ vật lí (5 bước); các bước xây dựng mô hình.",
     "en": "Give examples of the experimental and model methods; describe the 5 steps of investigating nature; the steps for building a model."
    },
    "noiDung": {
     "vi": "Aristotle – Galilei (thí nghiệm nhanh tờ giấy – hòn bi); 5 bước phương pháp thực nghiệm; 3 loại mô hình, 4 bước xây dựng mô hình, phạm vi đúng của mô hình; xếp thẻ tiến trình 5 bước; mô phỏng PhET và video buồng chân không của BBC.",
     "en": "Aristotle and Galileo (paper and marble demo); the 5 steps; three kinds of model, 4 steps, limits of a model; ordering the action cards; the PhET simulation and the BBC vacuum-chamber video."
    },
    "sanPham": {
     "vi": "Kết quả thí nghiệm nhanh; sơ đồ 5 bước trong vở; ví dụ mỗi loại mô hình; bảng thẻ xếp đúng thứ tự; dự đoán được mô phỏng và video xác nhận (khi không có không khí, mọi vật rơi nhanh như nhau).",
     "en": "Demo results; the 5-step diagram; examples of each model; the cards in order; a prediction confirmed by the simulation and the video."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV kể quan niệm của Aristotle, làm thí nghiệm nhanh: thả tờ giấy phẳng và hòn bi, rồi vo tròn tờ giấy (slide 15); giới thiệu 5 bước (slide 16); giao nhóm nêu ví dụ cho 3 loại mô hình (slide 17–18); phát 5 thẻ việc làm xáo trộn cho nhóm xếp (slide 19); slide 23: yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video.",
      "en": "T tells Aristotle's idea and does a quick demo: drop a flat sheet of paper and a marble, then crumple the paper (slide 15); T introduces the 5 steps (slide 16); groups give examples of the 3 kinds of model (slides 17–18); T hands out 5 shuffled action cards for groups to put in order (slide 19); slide 23: Ss write a prediction before T runs the simulation and plays the video.",
      "noi": [
       [
        "Let's make a prediction before we do the experiment. Which one will land first?",
        "Hãy dự đoán trước khi làm thí nghiệm. Vật nào chạm đất trước?"
       ],
       [
        "Put the cards in the right order.",
        "Xếp các thẻ theo đúng thứ tự."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, dự đoán, giải thích vai trò sức cản không khí; đọc 5 bước theo GV; nhóm thảo luận ví dụ mô hình, xếp thẻ trong 2 phút; ghi dự đoán, quan sát mô phỏng (tắt/bật sức cản) và video.",
      "en": "Ss observe, predict and explain the role of air resistance; they say the 5 steps after T; groups discuss examples of models and order the cards in 2 minutes; Ss write a prediction and watch the simulation (air resistance off and on) and the video.",
      "noi": [
       [
        "Say the five steps with me: identify, observe, predict, test, conclude.",
        "Đọc năm bước cùng thầy/cô: xác định, quan sát, dự đoán, kiểm tra, kết luận."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời câu hỏi nhanh trên các slide; nhóm giơ bảng thẻ đã xếp; cả lớp so sánh dự đoán với kết quả mô phỏng, video.",
      "en": "Ss answer the quick questions on the slides; groups hold up their ordered cards; the class compares their predictions with the simulation and the video.",
      "noi": [
       [
        "Which kind of model is a globe?",
        "Quả địa cầu là loại mô hình nào?"
       ],
       [
        "Was your prediction right? How do you know?",
        "Dự đoán của em có đúng không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phương pháp thực nghiệm (5 bước) và phương pháp mô hình (3 loại, 4 bước) hỗ trợ nhau; mỗi mô hình chỉ đúng trong phạm vi nhất định; thí nghiệm là tiêu chuẩn kiểm tra dự đoán.",
      "en": "T concludes: the experimental method (5 steps) and the model method (3 kinds, 4 steps) support each other; every model works only within certain limits; experiments are the test of a prediction.",
      "noi": [
       [
        "Models help us predict, and experiments test the predictions.",
        "Mô hình giúp ta dự đoán, thí nghiệm kiểm tra dự đoán đó."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Phương pháp mô hình (10 phút)",
     "en": "Activity 2.4. The modelling method (10 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị). Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs). Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu ví dụ về phương pháp thực nghiệm và phương pháp mô hình; mô tả các bước của tiến trình tìm hiểu thế giới tự nhiên dưới góc độ vật lí (5 bước); các bước xây dựng mô hình.",
     "en": "Give examples of the experimental and model methods; describe the 5 steps of investigating nature; the steps for building a model."
    },
    "noiDung": {
     "vi": "Aristotle – Galilei (thí nghiệm nhanh tờ giấy – hòn bi); 5 bước phương pháp thực nghiệm; 3 loại mô hình, 4 bước xây dựng mô hình, phạm vi đúng của mô hình; xếp thẻ tiến trình 5 bước; mô phỏng PhET và video buồng chân không của BBC.",
     "en": "Aristotle and Galileo (paper and marble demo); the 5 steps; three kinds of model, 4 steps, limits of a model; ordering the action cards; the PhET simulation and the BBC vacuum-chamber video."
    },
    "sanPham": {
     "vi": "Kết quả thí nghiệm nhanh; sơ đồ 5 bước trong vở; ví dụ mỗi loại mô hình; bảng thẻ xếp đúng thứ tự; dự đoán được mô phỏng và video xác nhận (khi không có không khí, mọi vật rơi nhanh như nhau).",
     "en": "Demo results; the 5-step diagram; examples of each model; the cards in order; a prediction confirmed by the simulation and the video."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV kể quan niệm của Aristotle, làm thí nghiệm nhanh: thả tờ giấy phẳng và hòn bi, rồi vo tròn tờ giấy (slide 15); giới thiệu 5 bước (slide 16); giao nhóm nêu ví dụ cho 3 loại mô hình (slide 17–18); phát 5 thẻ việc làm xáo trộn cho nhóm xếp (slide 19); slide 23: yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video.",
      "en": "T tells Aristotle's idea and does a quick demo: drop a flat sheet of paper and a marble, then crumple the paper (slide 15); T introduces the 5 steps (slide 16); groups give examples of the 3 kinds of model (slides 17–18); T hands out 5 shuffled action cards for groups to put in order (slide 19); slide 23: Ss write a prediction before T runs the simulation and plays the video.",
      "noi": [
       [
        "Let's make a prediction before we do the experiment. Which one will land first?",
        "Hãy dự đoán trước khi làm thí nghiệm. Vật nào chạm đất trước?"
       ],
       [
        "Put the cards in the right order.",
        "Xếp các thẻ theo đúng thứ tự."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, dự đoán, giải thích vai trò sức cản không khí; đọc 5 bước theo GV; nhóm thảo luận ví dụ mô hình, xếp thẻ trong 2 phút; ghi dự đoán, quan sát mô phỏng (tắt/bật sức cản) và video.",
      "en": "Ss observe, predict and explain the role of air resistance; they say the 5 steps after T; groups discuss examples of models and order the cards in 2 minutes; Ss write a prediction and watch the simulation (air resistance off and on) and the video.",
      "noi": [
       [
        "Say the five steps with me: identify, observe, predict, test, conclude.",
        "Đọc năm bước cùng thầy/cô: xác định, quan sát, dự đoán, kiểm tra, kết luận."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời câu hỏi nhanh trên các slide; nhóm giơ bảng thẻ đã xếp; cả lớp so sánh dự đoán với kết quả mô phỏng, video.",
      "en": "Ss answer the quick questions on the slides; groups hold up their ordered cards; the class compares their predictions with the simulation and the video.",
      "noi": [
       [
        "Which kind of model is a globe?",
        "Quả địa cầu là loại mô hình nào?"
       ],
       [
        "Was your prediction right? How do you know?",
        "Dự đoán của em có đúng không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phương pháp thực nghiệm (5 bước) và phương pháp mô hình (3 loại, 4 bước) hỗ trợ nhau; mỗi mô hình chỉ đúng trong phạm vi nhất định; thí nghiệm là tiêu chuẩn kiểm tra dự đoán.",
      "en": "T concludes: the experimental method (5 steps) and the model method (3 kinds, 4 steps) support each other; every model works only within certain limits; experiments are the test of a prediction.",
      "noi": [
       [
        "Models help us predict, and experiments test the predictions.",
        "Mô hình giúp ta dự đoán, thí nghiệm kiểm tra dự đoán đó."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (8 phút)",
     "en": "Activity 3. Practice (8 min)"
    },
    "slide": [
     20,
     22
    ],
    "tiet": 2,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: thẻ A, B, C, D (trả lời nhanh).",
     "en": "Methods: practice. Techniques: A–B–C–D answer cards (quick response)."
    },
    "mucTieu": {
     "vi": "Củng cố kiến thức 4 mục và phần AI; luyện nói thuật ngữ tiếng Anh. Hệ thống thuật ngữ; kiểm tra nhanh mức độ hiểu bài.",
     "en": "Practise the four parts and the AI part; practise the English terms. Review the vocabulary; quick check of understanding."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà bí mật 8 hộp. Trò chơi ghép thẻ Anh – Việt (8 cặp); trò chơi đúng/sai (6 câu, phần thêm).",
     "en": "The 8-box mystery game. Matching cards (8 pairs); true or false (6 statements, optional)."
    },
    "sanPham": {
     "vi": "Câu trả lời của các đội, bảng điểm. Kết quả ghép thẻ, đáp án đúng/sai và câu sửa lại bằng tiếng Anh.",
     "en": "Team answers and scores. Matching results, true/false answers and corrected statements."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò chơi hộp quà theo 4 đội, mỗi hộp 20 giây suy nghĩ; trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 20). GV mời mỗi đội cử một bạn lên ghép thẻ để kiểm tra nhanh từ vựng (slide 21); nếu còn giờ, đọc từng câu đúng/sai (slide 22).",
      "en": "T runs the mystery-box game for 4 teams, with 20 seconds to think for each box; an answer in English scores 2 points, in Vietnamese 1 point (slide 20). T invites each team to send one S to match the cards as a quick vocabulary check (slide 21); if there is time, T reads the true-or-false statements (slide 22).",
      "noi": [
       [
        "Now it's time for the mystery boxes! Each team chooses a box.",
        "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội lần lượt chọn hộp, thảo luận và trả lời. Học sinh đọc to từ tiếng Anh trước khi ghép; cả lớp giơ thẻ ✔/✘ trong 15 giây.",
      "en": "The teams take turns to choose a box, discuss and answer. Ss read the English word aloud before matching it; the class holds up ✔/✘ cards within 15 seconds.",
      "noi": [
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có 20 giây để bàn với đội."
       ],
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
      "vi": "Đội trả lời; GV bấm đáp án trên slide; đội khác bổ sung nếu sai. Học sinh giải thích câu sai và sửa lại bằng tiếng Anh.",
      "en": "A team answers; T shows the answer on the slide; another team corrects a wrong answer. Ss explain the false statements and correct them in English.",
      "noi": [
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại cho đúng được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa các nhầm lẫn thường gặp (Galilei – Newton, mô hình vật chất – lí thuyết). GV khen đội làm tốt, nhấn mạnh các ý: vật chất gồm chất và trường; mô hình có giới hạn; kết quả AI phải được kiểm chứng.",
      "en": "T corrects common confusions (Galileo and Newton; physical and theoretical models). T praises the best team and stresses: matter includes substances and fields; models have limits; AI results must be checked.",
      "noi": [
       [
        "Be careful: Newton, not Galileo, gave the law of universal gravitation.",
        "Cẩn thận: định luật vạn vật hấp dẫn là của Newton, không phải Galilei."
       ],
       [
        "Excellent! Remember: every model has its limits.",
        "Rất tốt! Nhớ rằng: mô hình nào cũng có giới hạn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: kiểm tra dự đoán về sự bay hơi (9 phút)",
     "en": "Activity 4. Application: testing a prediction about evaporation (9 min)"
    },
    "slide": [
     23,
     25
    ],
    "tiet": 2,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Nêu ví dụ về phương pháp thực nghiệm và phương pháp mô hình; mô tả các bước của tiến trình tìm hiểu thế giới tự nhiên dưới góc độ vật lí (5 bước); các bước xây dựng mô hình. Hệ thống kiến thức; vận dụng hiểu biết về Vật lí và AI để tìm hiểu một nghề, tạo báo cáo số theo nhóm (3.1.NC1a, 2.4.NC1a, NLc); nhận ra ngành nghề phù hợp với bản thân.",
     "en": "Give examples of the experimental and model methods; describe the 5 steps of investigating nature; the steps for building a model. Sum up; research a job and make a group digital report (3.1.NC1a, 2.4.NC1a, NLc); find jobs that suit you."
    },
    "noiDung": {
     "vi": "Aristotle – Galilei (thí nghiệm nhanh tờ giấy – hòn bi); 5 bước phương pháp thực nghiệm; 3 loại mô hình, 4 bước xây dựng mô hình, phạm vi đúng của mô hình; xếp thẻ tiến trình 5 bước; mô phỏng PhET và video buồng chân không của BBC. Phần Ghi nhớ; nhiệm vụ: báo cáo số 4–6 slide “Một nghề liên quan đến Vật lí và AI thay đổi nghề đó thế nào”, ghi nguồn và phần AI hỗ trợ; đọc trước Bài 2.",
     "en": "Aristotle and Galileo (paper and marble demo); the 5 steps; three kinds of model, 4 steps, limits of a model; ordering the action cards; the PhET simulation and the BBC vacuum-chamber video. The summary; homework: a 4–6 slide report on a physics-related job and AI, with sources and notes on AI help; read Lesson 2."
    },
    "sanPham": {
     "vi": "Kết quả thí nghiệm nhanh; sơ đồ 5 bước trong vở; ví dụ mỗi loại mô hình; bảng thẻ xếp đúng thứ tự; dự đoán được mô phỏng và video xác nhận (khi không có không khí, mọi vật rơi nhanh như nhau). Báo cáo số của nhóm trên tệp trình chiếu dùng chung (nộp buổi sau) theo tiêu chí chấm trên slide 24.",
     "en": "Demo results; the 5-step diagram; examples of each model; the cards in order; a prediction confirmed by the simulation and the video. Each group's shared digital report (due next lesson), marked with the criteria on slide 24."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV kể quan niệm của Aristotle, làm thí nghiệm nhanh: thả tờ giấy phẳng và hòn bi, rồi vo tròn tờ giấy (slide 15); giới thiệu 5 bước (slide 16); giao nhóm nêu ví dụ cho 3 loại mô hình (slide 17–18); phát 5 thẻ việc làm xáo trộn cho nhóm xếp (slide 19); slide 23: yêu cầu ghi dự đoán trước khi chạy mô phỏng và xem video. GV chiếu phần tổng kết và phiếu ra lớp, giao sản phẩm nhóm và tiêu chí chấm (slide 24): nội dung đúng 4 điểm, nguồn tin cậy 2, ghi rõ phần AI hỗ trợ và cách kiểm chứng 2, trình bày song ngữ 2.",
      "en": "T tells Aristotle's idea and does a quick demo: drop a flat sheet of paper and a marble, then crumple the paper (slide 15); T introduces the 5 steps (slide 16); groups give examples of the 3 kinds of model (slides 17–18); T hands out 5 shuffled action cards for groups to put in order (slide 19); slide 23: Ss write a prediction before T runs the simulation and plays the video. T shows the summary and the exit ticket and gives the group task and the marking criteria (slide 24): correct content 4 points, reliable sources 2, a clear note on AI help and how it was checked 2, bilingual presentation 2.",
      "noi": [
       [
        "Let's make a prediction before we do the experiment. Which one will land first?",
        "Hãy dự đoán trước khi làm thí nghiệm. Vật nào chạm đất trước?"
       ],
       [
        "Put the cards in the right order.",
        "Xếp các thẻ theo đúng thứ tự."
       ],
       [
        "To sum up, physics studies matter and energy, and physicists use experiments and models.",
        "Tóm lại, vật lí nghiên cứu vật chất và năng lượng; nhà vật lí dùng thí nghiệm và mô hình."
       ],
       [
        "For homework, make a group report about a job related to physics.",
        "Về nhà, các nhóm làm báo cáo về một nghề liên quan đến vật lí."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, dự đoán, giải thích vai trò sức cản không khí; đọc 5 bước theo GV; nhóm thảo luận ví dụ mô hình, xếp thẻ trong 2 phút; ghi dự đoán, quan sát mô phỏng (tắt/bật sức cản) và video. Học sinh viết phiếu ra lớp, ghi nhiệm vụ; nhóm phân công ngay trên lớp (người tìm nguồn, người viết, người kiểm chứng, người trình bày). Ở nhà làm trên Google Trang trình bày/PowerPoint trực tuyến hoặc áp phích A3.",
      "en": "Ss observe, predict and explain the role of air resistance; they say the 5 steps after T; groups discuss examples of models and order the cards in 2 minutes; Ss write a prediction and watch the simulation (air resistance off and on) and the video. Ss write the exit ticket and note the task; groups share the roles in class (source finder, writer, checker, presenter). At home they work on Google Slides / PowerPoint online or an A3 poster.",
      "noi": [
       [
        "Say the five steps with me: identify, observe, predict, test, conclude.",
        "Đọc năm bước cùng thầy/cô: xác định, quan sát, dự đoán, kiểm tra, kết luận."
       ],
       [
        "Decide who finds the sources, who writes, who checks and who presents.",
        "Phân công ai tìm nguồn, ai viết, ai kiểm chứng và ai trình bày."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời câu hỏi nhanh trên các slide; nhóm giơ bảng thẻ đã xếp; cả lớp so sánh dự đoán với kết quả mô phỏng, video. Học sinh nộp phiếu ra lớp; nhóm nộp đường liên kết tệp hoặc áp phích ở buổi sau; trình bày 2 phút đầu Bài 2 (nếu có thời gian).",
      "en": "Ss answer the quick questions on the slides; groups hold up their ordered cards; the class compares their predictions with the simulation and the video. Ss hand in the exit ticket; groups submit the file link or the poster next lesson and present for 2 minutes at the start of Lesson 2 (if there is time).",
      "noi": [
       [
        "Which kind of model is a globe?",
        "Quả địa cầu là loại mô hình nào?"
       ],
       [
        "Was your prediction right? How do you know?",
        "Dự đoán của em có đúng không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phương pháp thực nghiệm (5 bước) và phương pháp mô hình (3 loại, 4 bước) hỗ trợ nhau; mỗi mô hình chỉ đúng trong phạm vi nhất định; thí nghiệm là tiêu chuẩn kiểm tra dự đoán. GV tổng kết bài, nhắc đọc trước Bài 2 (quy tắc an toàn), chào lớp (slide 25).",
      "en": "T concludes: the experimental method (5 steps) and the model method (3 kinds, 4 steps) support each other; every model works only within certain limits; experiments are the test of a prediction. T sums up the lesson, asks Ss to read Lesson 2 (safety rules) and says goodbye (slide 25).",
      "noi": [
       [
        "Models help us predict, and experiments test the predictions.",
        "Mô hình giúp ta dự đoán, thí nghiệm kiểm tra dự đoán đó."
       ],
       [
        "Please read Lesson 2 before the next lesson. See you next time!",
        "Các em đọc trước Bài 2. Hẹn gặp lại!"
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
    "vi": "Chương I. Mở đầu",
    "en": "Chapter 1. Introduction"
   },
   "tieu": {
    "vi": "Bài 1. Làm quen với Vật lí",
    "en": "Lesson 1. Getting to know Physics"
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
      "vi": "Thời lượng: 2 tiết · Tuần 1 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 1 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Welcome to Physics 10.",
     "Chào cả lớp. Chào mừng các em đến với Vật lí 10."
    ],
    [
     "Today we start Lesson 1: Getting to know Physics.",
     "Hôm nay chúng ta học Bài 1: Làm quen với Vật lí."
    ],
    [
     "We will learn what physics studies, how it has developed, and how physicists work.",
     "Chúng ta sẽ tìm hiểu vật lí nghiên cứu gì, đã phát triển ra sao và các nhà vật lí làm việc thế nào."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 1, please.",
     "Các em mở sách đến Bài 1."
    ],
    [
     "Take out your notebooks.",
     "Các em lấy vở ra."
    ]
   ],
   "tu": [
    [
     "physics",
     "/ˈfɪzɪks/",
     "vật lí"
    ],
    [
     "physicist",
     "/ˈfɪzɪsɪst/",
     "nhà vật lí"
    ],
    [
     "introduction",
     "/ˌɪntrəˈdʌkʃn/",
     "mở đầu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 1). Tiết 1: từ vựng (slide 4), khởi động (3 nhà vật lí, ô chữ các lĩnh vực), I. Đối tượng nghiên cứu và mục tiêu của môn Vật lí, II. Quá trình phát triển, hoạt động năng lực số tìm kiếm – đánh giá nguồn, III.1 Vật lí là cơ sở của KHTN (slide 1–11). Tiết 2: III.2–3 Vai trò đối với công nghệ, đời sống; AI và nghề nghiệp, IV. Phương pháp nghiên cứu (thực nghiệm, mô hình), tiến trình tìm hiểu tự nhiên, thí nghiệm kiểm chứng (mô phỏng + video), luyện tập, củng cố (slide 12–24). Nếu thiếu giờ: slide 10 giao nhóm làm ở nhà; slide 23 (thí nghiệm) chỉ chiếu đoạn video thả trong chân không; slide 22 (đúng/sai) bỏ qua. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nêu được đối tượng nghiên cứu của Vật lí (các dạng vận động của vật chất và năng lượng) và mục tiêu của môn Vật lí.",
       "en": "State what physics studies (the forms of motion of matter and energy) and the aims of the Physics subject."
      },
      {
       "vi": "Nắm được sơ lược các giai đoạn phát triển của Vật lí từ cổ điển đến hiện đại.",
       "en": "Outline the main stages in the development of physics, from classical to modern."
      },
      {
       "vi": "Phân tích được ảnh hưởng của Vật lí đối với đời sống, khoa học, công nghệ, kĩ thuật; nêu ví dụ về nghề nghiệp dùng kiến thức vật lí.",
       "en": "Analyse how physics affects everyday life, science, technology and engineering; give examples of jobs that use physics."
      },
      {
       "vi": "Nêu ví dụ về phương pháp thực nghiệm và phương pháp mô hình; mô tả các bước tìm hiểu thế giới tự nhiên dưới góc độ vật lí.",
       "en": "Give examples of the experimental method and the model method; describe the steps for investigating nature in physics."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: nêu được đối tượng, mục tiêu, phương pháp của môn học; trình bày tiến trình 5 bước khám phá tự nhiên; giải thích một số vấn đề thực tiễn và nhận ra ngành nghề phù hợp với bản thân.",
      "en": "**Skills**: state the objects, aims and methods of physics; present the 5-step process for exploring nature; explain some real-life problems and find jobs that suit you."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú tìm hiểu hiện tượng vật lí; khách quan, trung thực, nghiêm túc, có trách nhiệm như nhà khoa học.",
      "en": "**Attitudes**: be curious about physical phenomena; be objective, honest, serious and responsible like a scientist."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for this lesson.",
     "Đây là mục tiêu của bài học."
    ],
    [
     "We will answer four questions: What does physics study? How did it develop? Why is it important? How do physicists work?",
     "Chúng ta sẽ trả lời bốn câu hỏi: Vật lí nghiên cứu gì? Vật lí phát triển thế nào? Vì sao vật lí quan trọng? Các nhà vật lí làm việc ra sao?"
    ]
   ],
   "hoiGV": [
    [
     "Which question are you most interested in?",
     "Em quan tâm nhất câu hỏi nào?",
     "Free answer (học sinh tự trả lời)."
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
     "matter",
     "/ˈmætə(r)/",
     "vật chất"
    ],
    [
     "energy",
     "/ˈenədʒi/",
     "năng lượng"
    ],
    [
     "method",
     "/ˈmeθəd/",
     "phương pháp"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Đọc lướt; cuối bài quay lại kiểm tra."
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
         "vi": "1.1.NC1a",
         "en": "1.1.NC1a"
        },
        {
         "vi": "Xác định nhu cầu thông tin về các giai đoạn phát triển của Vật lí; tìm kiếm, khai thác kết quả tìm kiếm trên mạng.",
         "en": "Decide what information you need about the history of physics; search for it and use the results."
        }
       ],
       [
        {
         "vi": "1.2.NC1a",
         "en": "1.2.NC1a"
        },
        {
         "vi": "Đánh giá độ tin cậy, tính xác thực của nguồn tài liệu số về lịch sử Vật lí và các thành tựu khoa học.",
         "en": "Judge how reliable and true digital sources about the history of physics and its achievements are."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo, chỉnh sửa nội dung số (slide, báo cáo số) về các lĩnh vực nghiên cứu của Vật lí.",
         "en": "Create and edit digital content (slides, a digital report) about the fields of physics."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Dùng công cụ số để cùng làm việc nhóm về các ngành nghề liên quan đến Vật lí.",
         "en": "Use digital tools to work together in groups on jobs related to physics."
        }
       ],
       [
        {
         "vi": "AI · NLa",
         "en": "AI · NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của AI đến việc làm trong các lĩnh vực liên quan đến vật lí và đến quyết định của con người trong nghiên cứu.",
         "en": "Analyse how AI affects jobs related to physics and the decisions people make in research."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Dùng ứng dụng tìm kiếm thông minh / công cụ AI cơ bản để tạo sản phẩm (báo cáo số) về thành tựu vật lí.",
         "en": "Use smart search apps or basic AI tools to make a product (a digital report) about achievements in physics."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use digital tools: a search engine, an AI chatbot and shared slides.",
     "Trong bài này, chúng ta còn dùng công cụ số: công cụ tìm kiếm, trợ lí AI và slide dùng chung."
    ],
    [
     "Not everything on the internet is true. We will learn how to check a source.",
     "Không phải mọi thứ trên mạng đều đúng. Chúng ta sẽ học cách kiểm tra một nguồn tin."
    ]
   ],
   "hoiGV": [
    [
     "Where do you usually look for information about science?",
     "Em thường tìm thông tin khoa học ở đâu?",
     "Textbooks, websites, videos, AI chatbots… (sách, trang web, video, AI…)."
    ]
   ],
   "tu": [
    [
     "search engine",
     "/ˈsɜːtʃ ˌendʒɪn/",
     "công cụ tìm kiếm"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn (tin)"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "artificial intelligence (AI)",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLa, NLc). Thực hiện ở slide 10 (tìm kiếm, đánh giá nguồn), slide 14 (AI và nghề nghiệp) và sản phẩm nhóm ở nhà (slide 24: báo cáo số trên slide dùng chung)."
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
        "physics",
        "vật lí",
        "Physics is the study of the forms of motion of matter and energy."
       ],
       [
        "matter",
        "vật chất",
        "Matter exists as substances, such as water and iron, and as fields, such as a magnetic field."
       ],
       [
        "energy",
        "năng lượng",
        "Einstein's formula E = mc² links energy and mass."
       ],
       [
        "field",
        "trường",
        "A magnetic field is a form of matter, although we cannot see it."
       ],
       [
        "microscopic / macroscopic",
        "vi mô / vĩ mô",
        "Physics studies microscopic objects such as electrons and macroscopic objects such as stars and galaxies."
       ],
       [
        "classical physics",
        "vật lí cổ điển",
        "Classical physics began in the 17th century, when Galileo used experiments to test ideas."
       ],
       [
        "modern physics",
        "vật lí hiện đại",
        "Modern physics began with quantum theory and the theory of relativity."
       ],
       [
        "industrial revolution",
        "cách mạng công nghiệp",
        "Faraday's discovery of electromagnetic induction led to the Second Industrial Revolution."
       ],
       [
        "experimental method",
        "phương pháp thực nghiệm",
        "Galileo used the experimental method to show that a heavy object does not fall faster than a light one."
       ],
       [
        "prediction",
        "dự đoán",
        "Scientists test a prediction with an experiment before they draw a conclusion."
       ],
       [
        "model method",
        "phương pháp mô hình",
        "The model method uses models to study and explain the properties of real objects."
       ],
       [
        "point particle",
        "chất điểm",
        "A car travelling from Ha Noi to Ho Chi Minh City can be treated as a point particle."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng.”",
       "en": "Useful language: “Physics studies the forms of motion of matter and energy.”"
      },
      {
       "vi": "Mẫu câu: “Quả địa cầu là một ví dụ về mô hình vật chất.”",
       "en": "Useful language: “A globe is an example of a physical model.”"
      },
      {
       "vi": "Mẫu câu: “Đầu tiên, ta xác định vấn đề. Sau đó, ta đưa ra dự đoán. Cuối cùng, ta kiểm tra bằng thí nghiệm.”",
       "en": "Useful language: “First, we identify the problem. Then, we make a prediction. Finally, we test it with an experiment.”"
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
     "Listen and repeat: microscopic, macroscopic, experimental method, industrial revolution.",
     "Nghe và nhắc lại: microscopic, macroscopic, experimental method, industrial revolution."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “vật chất”?",
     "Từ nào có nghĩa là “vật chất”?",
     "Matter."
    ],
    [
     "Is an atom microscopic or macroscopic?",
     "Nguyên tử là vi mô hay vĩ mô?",
     "Microscopic (vi mô)."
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
     "microscopic",
     "/ˌmaɪkrəˈskɒpɪk/",
     "vi mô"
    ],
    [
     "macroscopic",
     "/ˌmækrəʊˈskɒpɪk/",
     "vĩ mô"
    ],
    [
     "experimental method",
     "/ɪkˌsperɪˈmentl ˈmeθəd/",
     "phương pháp thực nghiệm"
    ],
    [
     "industrial revolution",
     "/ɪnˈdʌstriəl ˌrevəˈluːʃn/",
     "cách mạng công nghiệp"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (microscopic, macroscopic, industrial revolution); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt bài (cả tiết 2); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: matter, energy, experimental method, model method, prediction, point particle…). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài tương ứng (Bài 1 thuộc chương Mở đầu) nên tổ tự soạn bảng từ theo đúng mẫu, dùng thuật ngữ SGK Vật lí 10."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Em biết gì về Galilei, Newton, Einstein?",
    "en": "Period 1 · Activity 1. Warm-up: what do you know about Galileo, Newton and Einstein?"
   },
   "tieu": {
    "vi": "Em đã biết gì về các nhà khoa học này?",
    "en": "What do you know about these scientists?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Galilei, Newton và Einstein là các nhà vật lí tiêu biểu cho các giai đoạn phát triển khoa học và công nghệ của nhân loại. Ghép mỗi người với thành tựu của họ.",
      "en": "Galileo, Newton and Einstein are famous physicists of different stages in the history of science and technology. Match each person with his achievement."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nhà vật lí",
        "en": "Physicist"
       },
       {
        "vi": "Thành tựu (gợi ý)",
        "en": "Achievement (hint)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Galilei (1564 – 1642)",
         "en": "Galileo Galilei (1564 – 1642)"
        },
        {
         "vi": "“Cha đẻ” của phương pháp thực nghiệm",
         "en": "The “father” of the experimental method"
        }
       ],
       [
        {
         "vi": "Newton (1642 – 1727)",
         "en": "Isaac Newton (1642 – 1727)"
        },
        {
         "vi": "Tìm ra định luật vạn vật hấp dẫn",
         "en": "Discovered the law of universal gravitation"
        }
       ],
       [
        {
         "vi": "Einstein (1879 – 1955)",
         "en": "Albert Einstein (1879 – 1955)"
        },
        {
         "vi": "Thuyết tương đối và công thức **E = mc²**",
         "en": "The theory of relativity and the formula **E = mc²**"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ai được coi là người đặt nền móng cho phương pháp thực nghiệm?",
       "en": "Who is regarded as the founder of the experimental method?"
      },
      "chon": [
       {
        "vi": "Galilei",
        "en": "Galileo"
       },
       {
        "vi": "Newton",
        "en": "Newton"
       },
       {
        "vi": "Einstein",
        "en": "Einstein"
       },
       {
        "vi": "Aristotle",
        "en": "Aristotle"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Galilei dùng thí nghiệm để kiểm tra dự đoán thay vì chỉ suy luận.",
       "en": "Galileo used experiments to test ideas instead of only reasoning."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at these three names. They are three great physicists.",
     "Nhìn ba cái tên này. Đó là ba nhà vật lí vĩ đại."
    ],
    [
     "Galileo used experiments. Newton found the law of gravitation. Einstein gave us E equals m c squared.",
     "Galilei dùng thí nghiệm. Newton tìm ra định luật hấp dẫn. Einstein cho chúng ta công thức E = mc²."
    ],
    [
     "Today you will see how their work changed our world.",
     "Hôm nay các em sẽ thấy công trình của họ đã thay đổi thế giới thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Have you heard of any of these physicists? What do you know?",
     "Em đã nghe về nhà vật lí nào chưa? Em biết gì?",
     "Newton and the apple, Einstein and E = mc²… (Newton và quả táo, Einstein và E = mc²…)."
    ],
    [
     "How do you read “E = mc²” in English?",
     "Đọc “E = mc²” bằng tiếng Anh thế nào?",
     "E equals m c squared."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and match the cards.",
     "Làm theo cặp và ghép các ý."
    ],
    [
     "Put up your hand to answer.",
     "Giơ tay để trả lời."
    ]
   ],
   "tu": [
    [
     "experimental method",
     "/ɪkˌsperɪˈmentl ˈmeθəd/",
     "phương pháp thực nghiệm"
    ],
    [
     "universal gravitation",
     "/ˌjuːnɪˈvɜːsl ˌɡrævɪˈteɪʃn/",
     "vạn vật hấp dẫn"
    ],
    [
     "theory of relativity",
     "/ˈθɪəri əv ˌreləˈtɪvəti/",
     "thuyết tương đối"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Khởi động” (hình 3 nhà vật lí và gợi ý: cha đẻ của phương pháp thực nghiệm; người tìm ra định luật vạn vật hấp dẫn; người tìm ra thuyết tương đối và E = mc²). Năm sinh – mất lấy theo PowerPoint. Chiếu ảnh chân dung (nếu có) từ PowerPoint của thầy."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Em biết gì về Galilei, Newton, Einstein?",
    "en": "Period 1 · Activity 1. Warm-up: what do you know about Galileo, Newton and Einstein?"
   },
   "tieu": {
    "vi": "Ô chữ: các lĩnh vực vật lí em đã học",
    "en": "Crossword: branches of physics you have learnt"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "PHYSICS",
      "hang": [
       {
        "dap": "OPTICS",
        "vt": 1,
        "goiY": {
         "vi": "Lĩnh vực nghiên cứu ánh sáng: quang học (6 chữ cái).",
         "en": "The branch that studies light (6 letters)."
        }
       },
       {
        "dap": "HEAT",
        "vt": 0,
        "goiY": {
         "vi": "Nhiệt (4 chữ cái): truyền từ vật nóng sang vật lạnh.",
         "en": "It flows from a hot object to a cold one (4 letters)."
        }
       },
       {
        "dap": "ENERGY",
        "vt": 5,
        "goiY": {
         "vi": "Vật lí nghiên cứu các dạng vận động của vật chất và … (năng lượng).",
         "en": "Physics studies the forms of motion of matter and … (6 letters)."
        }
       },
       {
        "dap": "MECHANICS",
        "vt": 8,
        "goiY": {
         "vi": "Cơ học: nghiên cứu chuyển động và lực (9 chữ cái).",
         "en": "The branch that studies motion and forces (9 letters)."
        }
       },
       {
        "dap": "GALILEI",
        "vt": 3,
        "goiY": {
         "vi": "Nhà vật lí người Ý, “cha đẻ” của phương pháp thực nghiệm.",
         "en": "The Italian physicist who is the “father” of the experimental method."
        }
       },
       {
        "dap": "ELECTRICITY",
        "vt": 3,
        "goiY": {
         "vi": "Điện học: nghiên cứu dòng điện, điện tích (11 chữ cái).",
         "en": "The branch that studies electric charge and current (11 letters)."
        }
       },
       {
        "dap": "SOUND",
        "vt": 0,
        "goiY": {
         "vi": "Âm học nghiên cứu … (âm thanh, 5 chữ cái).",
         "en": "Acoustics studies … (5 letters)."
        }
       }
      ],
      "loiKet": {
       "vi": "PHYSICS – Vật lí! Ở THCS em đã học cơ học, nhiệt học, điện – từ, quang học, âm học.",
       "en": "PHYSICS! At lower secondary school you learnt mechanics, heat, electricity and magnetism, optics and sound."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are seven rows and one keyword.",
     "Chúng ta chơi ô chữ. Có bảy hàng ngang và một từ khoá."
    ],
    [
     "The words are branches of physics you learnt at lower secondary school.",
     "Các từ là những lĩnh vực vật lí em đã học ở THCS."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which branch of physics do you like best? Why?",
     "Em thích nhất lĩnh vực nào của Vật lí? Vì sao?",
     "Free answer (học sinh tự trả lời)."
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "PHYSICS (vật lí)."
    ]
   ],
   "lenh": [
    [
     "Let's divide the class into four teams.",
     "Cả lớp chia thành bốn đội."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "mechanics",
     "/məˈkænɪks/",
     "cơ học"
    ],
    [
     "optics",
     "/ˈɒptɪks/",
     "quang học"
    ],
    [
     "electricity",
     "/ɪˌlekˈtrɪsəti/",
     "điện học"
    ],
    [
     "acoustics",
     "/əˈkuːstɪks/",
     "âm học"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Thảo luận”: kể tên các lĩnh vực vật lí đã học ở THCS (cơ học, nhiệt, điện – từ, quang học); em thích lĩnh vực nào, vì sao. Ô chữ tiếng Anh do người soạn thêm để học sinh làm quen thuật ngữ; nếu thiếu giờ, chỉ hỏi miệng câu thảo luận. Rà soát theo tài liệu tập huấn (13/12/2026): giảm ô chữ từ 5 còn 4 phút để dành 4 phút cho slide từ vựng (slide 4) – mỗi hàng chỉ cho 10 giây suy nghĩ, hết giờ GV mở luôn hàng còn lại; tiết 1 vẫn đủ 45 phút."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đối tượng, mục tiêu và quá trình phát triển của Vật lí",
    "en": "Period 1 · Activity 2.1. What physics studies, its aims and its history"
   },
   "tieu": {
    "vi": "1. Đối tượng nghiên cứu của Vật lí",
    "en": "1. What does physics study?"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Đối tượng nghiên cứu của Vật lí: **các dạng vận động của vật chất (chất, trường) và năng lượng**.",
       "en": "Physics studies **the forms of motion of matter (substances and fields) and energy**."
      },
      {
       "vi": "Từ “vật lí” (physics) có gốc từ tiếng Hy Lạp, nghĩa là “kiến thức về tự nhiên”.",
       "en": "The word “physics” comes from Greek and means “knowledge of nature”."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Các lĩnh vực:** cơ học, nhiệt học, điện học, điện từ học, quang học, âm học, nhiệt động lực học, vật lí nguyên tử và hạt nhân, vật lí lượng tử, thuyết tương đối…",
         "en": "**Branches:** mechanics, heat, electricity, electromagnetism, optics, acoustics, thermodynamics, atomic and nuclear physics, quantum physics, relativity…"
        }
       },
       {
        "p": {
         "vi": "Năm 1905, Einstein đưa ra hệ thức liên hệ năng lượng và khối lượng: **E = mc²**.",
         "en": "In 1905, Einstein gave the relation between energy and mass: **E = mc²**."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai01/tu-vi-mo-den-vi-mo.svg",
        "w": 800,
        "h": 320,
        "alt": "Trục kích thước từ hạt nhân 10⁻¹⁵ m, nguyên tử 10⁻¹⁰ m, tế bào, con người, Trái Đất, khoảng cách Trái Đất – Mặt Trời đến thiên hà 10²¹ m",
        "chu": {
         "vi": "**Từ vi mô đến vĩ mô:** từ các hạt bên trong nguyên tử đến hành tinh, ngôi sao, thiên hà và cả vũ trụ (kích thước ghi theo cỡ độ lớn).",
         "en": "**From micro to macro:** from particles inside atoms to planets, stars, galaxies and the whole universe (sizes as orders of magnitude)."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đối tượng nghiên cứu của Vật lí là gì?",
       "en": "What does physics study?"
      },
      "chon": [
       {
        "vi": "Các dạng vận động của vật chất và năng lượng",
        "en": "The forms of motion of matter and energy"
       },
       {
        "vi": "Các phản ứng hoá học giữa các chất",
        "en": "Chemical reactions between substances"
       },
       {
        "vi": "Sự sống của sinh vật",
        "en": "The life of living things"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vật lí nghiên cứu các dạng vận động của vật chất (chất, trường) và năng lượng.",
       "en": "Physics studies the forms of motion of matter (substances and fields) and energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Physics studies the forms of motion of matter and energy.",
     "Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng."
    ],
    [
     "Matter includes substances, like water and iron, and fields, like a magnetic field.",
     "Vật chất gồm các chất, như nước và sắt, và trường, như từ trường."
    ],
    [
     "Physics studies very small things, like atoms, and very big things, like stars.",
     "Vật lí nghiên cứu những thứ rất nhỏ như nguyên tử và rất lớn như các ngôi sao."
    ]
   ],
   "hoiGV": [
    [
     "Is a magnetic field matter?",
     "Từ trường có phải là vật chất không?",
     "Yes – a field is a form of matter (có, trường là một dạng vật chất)."
    ],
    [
     "Give an example of a microscopic object and a macroscopic object.",
     "Nêu ví dụ một đối tượng vi mô và một đối tượng vĩ mô.",
     "An electron; the Sun (electron; Mặt Trời)."
    ]
   ],
   "lenh": [
    [
     "Copy the key sentence into your notebook.",
     "Chép câu ghi nhớ vào vở."
    ]
   ],
   "tu": [
    [
     "matter",
     "/ˈmætə(r)/",
     "vật chất"
    ],
    [
     "field",
     "/fiːld/",
     "trường"
    ],
    [
     "microscopic",
     "/ˌmaɪkrəˈskɒpɪk/",
     "vi mô"
    ],
    [
     "macroscopic",
     "/ˌmækrəʊˈskɒpɪk/",
     "vĩ mô"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “I. Đối tượng nghiên cứu và mục tiêu của môn vật lí” (vật chất: chất, trường; năng lượng; nguồn gốc từ “vật lí”; E = mc², 1905; các lĩnh vực; vi mô đến vĩ mô). Công thức E = mc² viết lại vì PowerPoint chỉ còn “E = mc2”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đối tượng, mục tiêu và quá trình phát triển của Vật lí",
    "en": "Period 1 · Activity 2.1. What physics studies, its aims and its history"
   },
   "tieu": {
    "vi": "2. Mục tiêu của môn Vật lí",
    "en": "2. The aims of the Physics subject"
   },
   "khoi": [
    {
     "p": {
      "vi": "Học tập môn Vật lí giúp em hình thành, phát triển **năng lực vật lí**:",
      "en": "Learning Physics helps you build **physics competence**:"
     }
    },
    {
     "ds": [
      {
       "vi": "Có được những kiến thức, kĩ năng cơ bản về vật lí.",
       "en": "Gain basic physics knowledge and skills."
      },
      {
       "vi": "Vận dụng kiến thức, kĩ năng đã học để khám phá, giải quyết vấn đề trong học tập và đời sống.",
       "en": "Use what you learn to explore and solve problems in study and in everyday life."
      },
      {
       "vi": "Nhận biết năng lực, sở trường của bản thân, định hướng nghề nghiệp.",
       "en": "Know your own abilities and strengths, and choose a career path."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ (theo PowerPoint)",
        "en": "Example (from the slides)"
       },
       {
        "vi": "Kiến thức vật lí",
        "en": "Physics behind it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Dùng đòn bẩy nâng vật nặng",
         "en": "Lifting a heavy object with a lever"
        },
        {
         "vi": "Cơ học: đòn bẩy",
         "en": "Mechanics: levers"
        }
       ],
       [
        {
         "vi": "Dùng nam châm gom đinh rải trên đường (“đinh tặc”)",
         "en": "Using a magnet to pick up nails thrown on the road"
        },
        {
         "vi": "Từ học: nam châm hút sắt",
         "en": "Magnetism: magnets attract iron"
        }
       ],
       [
        {
         "vi": "Chọn nghề phù hợp sở trường: kĩ sư điện, kĩ thuật viên y tế, phi công…",
         "en": "Choosing a job that suits you: electrical engineer, medical technician, pilot…"
        },
        {
         "vi": "Nhiều lĩnh vực vật lí",
         "en": "Many branches of physics"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Why do we learn physics? There are three main aims.",
     "Vì sao chúng ta học vật lí? Có ba mục tiêu chính."
    ],
    [
     "Physics helps you solve real problems, like lifting heavy things with a lever.",
     "Vật lí giúp em giải quyết vấn đề thực tế, như nâng vật nặng bằng đòn bẩy."
    ],
    [
     "Physics also helps you choose a future job.",
     "Vật lí còn giúp em chọn nghề nghiệp tương lai."
    ]
   ],
   "hoiGV": [
    [
     "Name a job that uses physics.",
     "Kể tên một nghề có dùng kiến thức vật lí.",
     "Electrician, engineer, doctor using X-rays, pilot… (thợ điện, kĩ sư, bác sĩ chẩn đoán hình ảnh, phi công…)."
    ],
    [
     "How does a magnet help to clean nails from the road?",
     "Nam châm giúp gom đinh trên đường thế nào?",
     "It attracts iron nails (nam châm hút đinh sắt)."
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
     "competence",
     "/ˈkɒmpɪtəns/",
     "năng lực"
    ],
    [
     "lever",
     "/ˈliːvə(r)/",
     "đòn bẩy"
    ],
    [
     "magnet",
     "/ˈmæɡnət/",
     "nam châm"
    ],
    [
     "career",
     "/kəˈrɪə(r)/",
     "nghề nghiệp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide về năng lực vật lí (3 biểu hiện) và các hình: đòn bẩy, nam châm giải quyết nạn đinh tặc, chọn nghề phù hợp sở trường. Đoạn văn dài trong PowerPoint (mô hình hệ vật lí, năng lượng và sóng, lực và trường, phát triển bền vững) có thể đọc cho học sinh nghe."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Đối tượng, mục tiêu và quá trình phát triển của Vật lí",
    "en": "Period 1 · Activity 2.1. What physics studies, its aims and its history"
   },
   "tieu": {
    "vi": "Ba giai đoạn phát triển của Vật lí",
    "en": "Three stages in the development of physics"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b01-lich-su.svg",
        "w": 520,
        "h": 640,
        "alt": "Ba giai đoạn phát triển của Vật lí: tiền vật lí, vật lí cổ điển, vật lí hiện đại",
        "chu": {
         "vi": "Ba giai đoạn phát triển của Vật lí.",
         "en": "Three stages in the development of physics."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Giai đoạn",
           "en": "Stage"
          },
          {
           "vi": "Đặc điểm",
           "en": "Main features"
          }
         ],
         "hang": [
          [
           {
            "vi": "**Tiền vật lí** (khoảng 350 TCN – thế kỉ XVI)",
            "en": "**Pre-physics** (about 350 BC – 16th century)"
           },
           {
            "vi": "Quan sát, suy luận chủ quan; chưa dùng thí nghiệm kiểm tra.",
            "en": "Observation and reasoning; no experiments to test ideas."
           }
          ],
          [
           {
            "vi": "**Vật lí cổ điển** (thế kỉ XVII – cuối thế kỉ XIX)",
            "en": "**Classical physics** (17th – late 19th century)"
           },
           {
            "vi": "Phương pháp thực nghiệm (Galilei); cơ học Newton (1687); nhiệt học; điện từ (Faraday 1831, Maxwell).",
            "en": "The experimental method (Galileo); Newton's mechanics (1687); heat; electromagnetism (Faraday 1831, Maxwell)."
           }
          ],
          [
           {
            "vi": "**Vật lí hiện đại** (cuối thế kỉ XIX – nay)",
            "en": "**Modern physics** (late 19th century – today)"
           },
           {
            "vi": "Thuyết lượng tử (Planck, 1900), thuyết tương đối (Einstein, 1905); nghiên cứu thế giới vi mô bằng mô hình lí thuyết và kiểm chứng bằng thí nghiệm.",
            "en": "Quantum theory (Planck, 1900), relativity (Einstein, 1905); theoretical models of the micro world, tested by experiments."
           }
          ]
         ]
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Giai đoạn nào bắt đầu dùng thí nghiệm để kiểm tra dự đoán?",
          "en": "In which stage did scientists start to test ideas with experiments?"
         },
         "chon": [
          {
           "vi": "Tiền vật lí",
           "en": "Pre-physics"
          },
          {
           "vi": "Vật lí cổ điển",
           "en": "Classical physics"
          },
          {
           "vi": "Vật lí hiện đại",
           "en": "Modern physics"
          }
         ],
         "dung": 1,
         "giai": {
          "vi": "Từ thế kỉ XVII, Galilei đưa phương pháp thực nghiệm vào nghiên cứu – mở đầu vật lí cổ điển.",
          "en": "From the 17th century, Galileo brought the experimental method into research – the start of classical physics."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The history of physics has three stages.",
     "Lịch sử vật lí có ba giai đoạn."
    ],
    [
     "In the first stage, people only observed and reasoned. They did not do experiments.",
     "Ở giai đoạn đầu, con người chỉ quan sát và suy luận. Họ chưa làm thí nghiệm."
    ],
    [
     "Classical physics began with Galileo's experiments. Modern physics began with quantum theory and relativity.",
     "Vật lí cổ điển bắt đầu với các thí nghiệm của Galilei. Vật lí hiện đại bắt đầu với thuyết lượng tử và thuyết tương đối."
    ]
   ],
   "hoiGV": [
    [
     "Which stage are we living in now?",
     "Chúng ta đang sống ở giai đoạn nào?",
     "Modern physics (vật lí hiện đại)."
    ],
    [
     "What is the main difference between pre-physics and classical physics?",
     "Điểm khác nhau chính giữa tiền vật lí và vật lí cổ điển là gì?",
     "Classical physics uses experiments to test ideas (vật lí cổ điển dùng thí nghiệm kiểm tra)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Each group reads about one stage.",
     "Nhóm bốn bạn. Mỗi nhóm đọc về một giai đoạn."
    ]
   ],
   "tu": [
    [
     "stage",
     "/steɪdʒ/",
     "giai đoạn"
    ],
    [
     "classical physics",
     "/ˈklæsɪkl ˈfɪzɪks/",
     "vật lí cổ điển"
    ],
    [
     "modern physics",
     "/ˈmɒdn ˈfɪzɪks/",
     "vật lí hiện đại"
    ],
    [
     "quantum theory",
     "/ˈkwɒntəm ˈθɪəri/",
     "thuyết lượng tử"
    ]
   ],
   "meo": "Mục II trong PowerPoint của thầy là hình (không còn chữ khi đọc) → soạn theo SGK và trang bài học (hình lịch sử dùng lại). Kĩ thuật mảnh ghép: 3 nhóm chuyên gia, mỗi nhóm một giai đoạn, rồi ghép nhóm trình bày. Mốc “350 TCN – thế kỉ XVI” theo trang bài học; thầy/cô đối chiếu SGK."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm kiếm và kiểm chứng thông tin lịch sử Vật lí",
    "en": "Activity: Search for and check facts about the history of physics"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Xác định câu hỏi cần tìm: “Newton công bố các định luật chuyển động năm nào? Faraday phát hiện cảm ứng điện từ năm nào?” **[1.1.NC1a]**",
          "en": "Decide what you need: “When did Newton publish the laws of motion? When did Faraday discover electromagnetic induction?” **[1.1.NC1a]**"
         },
         {
          "vi": "Dùng từ khoá ngắn, cụ thể (ví dụ: `Faraday electromagnetic induction year`); mở ít nhất 3 nguồn khác nhau.",
          "en": "Use short, exact keywords (for example `Faraday electromagnetic induction year`). Open at least 3 different sources."
         },
         {
          "vi": "Đánh giá nguồn: ai viết? có ngày đăng, trích dẫn không? trang của trường, viện, bảo tàng, SGK? Các nguồn có khớp nhau không? **[1.2.NC1a]**",
          "en": "Check each source: Who wrote it? Does it have a date and references? Is it from a university, a museum or a textbook? Do the sources agree? **[1.2.NC1a]**"
         },
         {
          "vi": "Ghi kết quả vào bảng dùng chung của lớp (tên nguồn, năm tìm được, mức tin cậy).",
          "en": "Write the results in the class shared table (source, year found, how reliable)."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "Một câu trả lời mẫu của chatbot (giáo viên soạn để luyện tập):",
         "en": "A sample chatbot answer (written by the teacher for practice):"
        }
       },
       {
        "p": {
         "vi": "“Galilei tìm ra định luật vạn vật hấp dẫn năm 1687; Faraday phát hiện cảm ứng điện từ năm 1831.”",
         "en": "“Galileo discovered the law of universal gravitation in 1687; Faraday discovered electromagnetic induction in 1831.”"
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Câu trả lời trên sai ở đâu?",
          "en": "What is wrong in this answer?"
         },
         "chon": [
          {
           "vi": "Định luật vạn vật hấp dẫn là của Newton, không phải Galilei",
           "en": "Newton, not Galileo, gave the law of universal gravitation"
          },
          {
           "vi": "Năm 1831 phải là 1931",
           "en": "1831 should be 1931"
          },
          {
           "vi": "Không có lỗi nào",
           "en": "There is no mistake"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Newton công bố định luật vạn vật hấp dẫn (1687). Năm 1831 của Faraday là đúng. Luôn đối chiếu câu trả lời của AI với SGK và nguồn tin cậy.",
          "en": "Newton published the law of universal gravitation (1687). Faraday's 1831 is correct. Always check AI answers against the textbook and reliable sources."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Search engines and chatbots are fast, but they can make mistakes.",
     "Công cụ tìm kiếm và chatbot rất nhanh nhưng có thể sai."
    ],
    [
     "Always compare at least three sources.",
     "Luôn so sánh ít nhất ba nguồn."
    ],
    [
     "Here the chatbot mixes up Galileo and Newton.",
     "Ở đây chatbot nhầm lẫn Galilei với Newton."
    ]
   ],
   "hoiGV": [
    [
     "Which source is more reliable: a university website or an anonymous post?",
     "Nguồn nào đáng tin hơn: trang web của trường đại học hay một bài đăng không rõ tác giả?",
     "A university website – it has an author and references (trang trường đại học)."
    ],
    [
     "What should you do if two sources give different years?",
     "Nếu hai nguồn cho hai năm khác nhau, em làm gì?",
     "Check more sources, the textbook, or ask the teacher (tìm thêm nguồn, xem SGK, hỏi giáo viên)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Use one phone or computer per group.",
     "Làm việc nhóm. Mỗi nhóm dùng một điện thoại hoặc máy tính."
    ],
    [
     "Write down the name of each source.",
     "Ghi lại tên từng nguồn."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "reference",
     "/ˈrefrəns/",
     "trích dẫn, tài liệu tham khảo"
    ],
    [
     "check",
     "/tʃek/",
     "kiểm tra, kiểm chứng"
    ],
    [
     "chatbot",
     "/ˈtʃætbɒt/",
     "chatbot, trợ lí trò chuyện"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 1.1.NC1a, 1.2.NC1a và mục tiêu AI (Phụ lục I/III). Câu trả lời “chatbot” là mẫu do giáo viên soạn, cài một lỗi (gán định luật hấp dẫn cho Galilei) – không cần mạng. Không có mạng: phát 3 phiếu “nguồn” in sẵn (đoạn SGK, đoạn bài báo khoa học phổ thông, một bài đăng mạng xã hội không tác giả) để học sinh xếp theo mức tin cậy. Nếu thiếu giờ: giao nhóm làm ở nhà, nộp bảng dùng chung."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vai trò của Vật lí",
    "en": "Period 1 · Activity 2.2. The role of physics"
   },
   "tieu": {
    "vi": "1. Vật lí là cơ sở của khoa học tự nhiên",
    "en": "1. Physics is the basis of natural sciences"
   },
   "khoi": [
    {
     "p": {
      "vi": "Các khái niệm, định luật, nguyên lí của Vật lí được dùng rộng rãi trong mọi lĩnh vực của khoa học tự nhiên: giải thích cơ chế của các hiện tượng sinh học, phản ứng hoá học đến các hiện tượng trong vũ trụ.",
      "en": "The concepts, laws and principles of physics are used in all natural sciences: they explain biological processes, chemical reactions and events in the universe."
     }
    },
    {
     "p": {
      "vi": "Nhiều lĩnh vực liên môn: **vật lí sinh học, vật lí địa lí, vật lí thiên văn, hoá lí, sinh học lượng tử, hoá học lượng tử**…",
      "en": "Many interdisciplinary fields: **biophysics, geophysics, astrophysics, physical chemistry, quantum biology, quantum chemistry**…"
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ:** Ngón chân tắc kè có hàng triệu sợi lông li ti, tạo rất nhiều điểm tiếp xúc làm tăng lực tương tác phân tử (lực Van der Waals) → tắc kè bám được trên tường, trần nhà.",
         "en": "**Example:** A gecko's toes have millions of tiny hairs. They make a huge number of contact points and increase the forces between molecules (van der Waals forces), so a gecko can stick to walls and ceilings."
        }
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Thảo luận: Kiến thức về từ trường Trái Đất giải thích đặc điểm nào của chim di trú?",
          "en": "Discuss: Knowledge of the Earth's magnetic field explains which feature of migratory birds?"
         },
         "chon": [
          {
           "vi": "Khả năng định hướng khi bay đường dài",
           "en": "Their ability to find direction on long flights"
          },
          {
           "vi": "Màu sắc của lông",
           "en": "The colour of their feathers"
          },
          {
           "vi": "Tiếng hót",
           "en": "Their songs"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Chim di trú cảm nhận được từ trường Trái Đất để định hướng, như dùng la bàn.",
          "en": "Migratory birds can sense the Earth's magnetic field and use it to find direction, like a compass."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Physics is the basis of other natural sciences.",
     "Vật lí là cơ sở của các ngành khoa học tự nhiên khác."
    ],
    [
     "For example, physics explains how a gecko can walk on the ceiling.",
     "Ví dụ, vật lí giải thích vì sao tắc kè đi được trên trần nhà."
    ],
    [
     "Birds use the Earth's magnetic field to find their way.",
     "Chim dùng từ trường Trái Đất để tìm đường."
    ]
   ],
   "hoiGV": [
    [
     "Can you name a field that mixes physics and biology?",
     "Em kể được một lĩnh vực kết hợp vật lí và sinh học không?",
     "Biophysics (vật lí sinh học)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs for one minute.",
     "Thảo luận theo cặp trong một phút."
    ]
   ],
   "tu": [
    [
     "natural science",
     "/ˈnætʃrəl ˈsaɪəns/",
     "khoa học tự nhiên"
    ],
    [
     "interdisciplinary",
     "/ˌɪntəˈdɪsəplɪnəri/",
     "liên môn"
    ],
    [
     "migratory bird",
     "/ˈmaɪɡrətri bɜːd/",
     "chim di trú"
    ],
    [
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “III. Vai trò của vật lí đối với khoa học, kĩ thuật và công nghệ” (vật lí là cơ sở của KHTN, các lĩnh vực liên môn, tắc kè, thảo luận chim di trú)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vai trò của Vật lí",
    "en": "Period 1 · Activity 2.2. The role of physics"
   },
   "tieu": {
    "vi": "2. Vật lí là cơ sở của công nghệ: bốn cuộc cách mạng công nghiệp",
    "en": "2. Physics is the basis of technology: four industrial revolutions"
   },
   "khoi": [
    {
     "hinh": "vl10-bai01/cmcn.svg",
     "w": 800,
     "h": 380,
     "alt": "Bốn cuộc cách mạng công nghiệp: máy hơi nước, điện năng, tự động hoá, trí tuệ nhân tạo",
     "chu": {
      "vi": "Không có các thành tựu nghiên cứu của Vật lí thì không có công nghệ.",
      "en": "Without the achievements of physics, there would be no technology."
     }
    },
    {
     "ds": [
      {
       "vi": "**CMCN 1.0** (cuối thế kỉ XVIII): máy hơi nước (James Watt cải tiến, 1765), dựa trên nghiên cứu về nhiệt → thay sức cơ bắp bằng máy móc.",
       "en": "**1.0** (late 18th century): the steam engine (improved by James Watt, 1765), based on the study of heat → machines replace muscle power."
      },
      {
       "vi": "**CMCN 2.0** (cuối thế kỉ XIX): Faraday phát hiện cảm ứng điện từ → máy phát điện, động cơ điện, kỉ nguyên điện năng.",
       "en": "**2.0** (late 19th century): Faraday discovered electromagnetic induction → generators, electric motors, the age of electricity."
      },
      {
       "vi": "**CMCN 3.0** (những năm 70 của thế kỉ XX): điện tử, chất bán dẫn, vi mạch → tự động hoá sản xuất.",
       "en": "**3.0** (the 1970s): electronics, semiconductors and microchips → automated production."
      },
      {
       "vi": "**CMCN 4.0** (đầu thế kỉ XXI): trí tuệ nhân tạo, robot, internet toàn cầu, công nghệ nano; thiết bị, nhà ở, nhà máy thông minh.",
       "en": "**4.0** (early 21st century): artificial intelligence, robots, the global internet, nanotechnology; smart devices, smart homes and smart factories."
      }
     ]
    }
   ],
   "giang": [
    [
     "Physics is behind every industrial revolution.",
     "Vật lí đứng sau mọi cuộc cách mạng công nghiệp."
    ],
    [
     "The steam engine came from the study of heat. Electricity came from electromagnetic induction.",
     "Máy hơi nước ra đời từ nghiên cứu về nhiệt. Điện năng ra đời từ hiện tượng cảm ứng điện từ."
    ],
    [
     "Today, the fourth revolution uses artificial intelligence and robots.",
     "Ngày nay, cuộc cách mạng lần thứ tư dùng trí tuệ nhân tạo và robot."
    ]
   ],
   "hoiGV": [
    [
     "Which revolution are we living in now?",
     "Chúng ta đang sống trong cuộc cách mạng công nghiệp nào?",
     "The fourth one – 4.0 (lần thứ tư)."
    ],
    [
     "Which discovery of Faraday started the age of electricity?",
     "Phát hiện nào của Faraday mở đầu kỉ nguyên điện năng?",
     "Electromagnetic induction (cảm ứng điện từ)."
    ]
   ],
   "lenh": [
    [
     "Look at the timeline.",
     "Nhìn trục thời gian."
    ]
   ],
   "tu": [
    [
     "industrial revolution",
     "/ɪnˈdʌstriəl ˌrevəˈluːʃn/",
     "cách mạng công nghiệp"
    ],
    [
     "steam engine",
     "/stiːm ˈendʒɪn/",
     "máy hơi nước"
    ],
    [
     "electromagnetic induction",
     "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "cảm ứng điện từ"
    ],
    [
     "semiconductor",
     "/ˌsemikənˈdʌktə(r)/",
     "chất bán dẫn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, 4 slide “Vật lí là cơ sở của công nghệ” (CMCN 1–4). PowerPoint ghi “máy hơi nước do James Watt sáng chế năm 1765”; ở đây viết “cải tiến” vì Watt cải tiến máy hơi nước có sẵn (bộ ngưng tụ riêng, 1765) – thầy/cô có thể giữ cách nói của SGK. Hình trục thời gian tự vẽ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vai trò của Vật lí",
    "en": "Period 1 · Activity 2.2. The role of physics"
   },
   "tieu": {
    "vi": "3. Ảnh hưởng của Vật lí đến đời sống",
    "en": "3. How physics affects our lives"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Thảo luận nhóm:** Nói về ảnh hưởng của Vật lí đối với: giao thông vận tải; thông tin liên lạc; năng lượng; du hành vũ trụ.",
      "en": "**Group discussion:** Talk about how physics affects: transport; communication; energy; space travel."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lĩnh vực",
        "en": "Field"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thông tin liên lạc",
         "en": "Communication"
        },
        {
         "vi": "Tin tức, tiếng nói, hình ảnh truyền đi nhanh chóng khắp thế giới → thế giới “phẳng” hơn.",
         "en": "News, voices and pictures travel quickly around the world → the world becomes “flatter”."
        }
       ],
       [
        {
         "vi": "Năng lượng – giao thông",
         "en": "Energy – transport"
        },
        {
         "vi": "Vật lí lượng tử, vật lí bán dẫn → pin, ắc quy thế hệ mới → thúc đẩy ô tô điện.",
         "en": "Quantum and semiconductor physics → new batteries → more electric cars."
        }
       ],
       [
        {
         "vi": "Y tế",
         "en": "Medicine"
        },
        {
         "vi": "Chụp X-quang, CT, MRI, siêu âm, xạ trị.",
         "en": "X-rays, CT scans, MRI, ultrasound, radiotherapy."
        }
       ],
       [
        {
         "vi": "Du hành vũ trụ",
         "en": "Space travel"
        },
        {
         "vi": "Tên lửa, vệ tinh, định vị GPS.",
         "en": "Rockets, satellites, GPS navigation."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Lưu ý:** Ứng dụng thành tựu vật lí sai phương pháp, sai mục đích có thể gây ô nhiễm môi trường, huỷ hoại hệ sinh thái.",
      "en": "**Note:** If we use physics in the wrong way or for the wrong purpose, it can pollute the environment and damage ecosystems."
     }
    }
   ],
   "giang": [
    [
     "Physics changes how we travel, talk and use energy.",
     "Vật lí thay đổi cách chúng ta đi lại, liên lạc và dùng năng lượng."
    ],
    [
     "But physics can also cause harm if we use it in the wrong way.",
     "Nhưng vật lí cũng có thể gây hại nếu dùng sai cách."
    ]
   ],
   "hoiGV": [
    [
     "How does physics help doctors?",
     "Vật lí giúp bác sĩ thế nào?",
     "X-rays, ultrasound, MRI help doctors see inside the body (X-quang, siêu âm, MRI)."
    ],
    [
     "Give an example of a bad effect of technology on the environment.",
     "Nêu ví dụ tác hại của công nghệ đối với môi trường.",
     "Air pollution from factories, electronic waste… (ô nhiễm không khí, rác thải điện tử…)."
    ]
   ],
   "lenh": [
    [
     "Each group chooses one field and presents for one minute.",
     "Mỗi nhóm chọn một lĩnh vực và trình bày trong một phút."
    ]
   ],
   "tu": [
    [
     "transport",
     "/ˈtrænspɔːt/",
     "giao thông vận tải"
    ],
    [
     "communication",
     "/kəˌmjuːnɪˈkeɪʃn/",
     "thông tin liên lạc"
    ],
    [
     "space travel",
     "/speɪs ˈtrævl/",
     "du hành vũ trụ"
    ],
    [
     "environment",
     "/ɪnˈvaɪrənmənt/",
     "môi trường"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Thảo luận: ảnh hưởng của Vật lí đối với giao thông vận tải; thông tin liên lạc; năng lượng; du hành vũ trụ”, ví dụ thông tin liên lạc (thế giới “phẳng” hơn), pin – ô tô điện, và ý “ô nhiễm môi trường nếu dùng sai mục đích”. Dòng Y tế, Du hành vũ trụ do người soạn thêm theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vai trò của Vật lí",
    "en": "Period 1 · Activity 2.2. The role of physics"
   },
   "tieu": {
    "vi": "AI trong nghiên cứu vật lí và ảnh hưởng đến nghề nghiệp",
    "en": "AI in physics research and its effect on jobs"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**AI giúp nhà vật lí:**",
         "en": "**AI helps physicists:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Xử lí lượng dữ liệu rất lớn từ kính thiên văn, máy gia tốc hạt, cảm biến.",
          "en": "Process huge amounts of data from telescopes, particle accelerators and sensors."
         },
         {
          "vi": "Mô phỏng, dự đoán (thời tiết, vật liệu mới); điều khiển robot, thiết bị tự động.",
          "en": "Run simulations and make predictions (weather, new materials); control robots and automatic machines."
         },
         {
          "vi": "Nhưng: **con người** đặt câu hỏi nghiên cứu, kiểm chứng kết quả và chịu trách nhiệm về quyết định. **[NLa]**",
          "en": "But **people** ask the research questions, check the results and are responsible for the decisions. **[NLa]**"
         }
        ]
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Nghề",
           "en": "Job"
          },
          {
           "vi": "AI thay đổi gì?",
           "en": "What does AI change?"
          }
         ],
         "hang": [
          [
           {
            "vi": "Kĩ sư điện, điện tử",
            "en": "Electrical engineer"
           },
           {
            "vi": "Thiết kế mạch nhanh hơn; cần biết kiểm tra thiết kế của AI.",
            "en": "Designs circuits faster; must check designs made by AI."
           }
          ],
          [
           {
            "vi": "Kĩ thuật viên y tế (X-quang, MRI)",
            "en": "Medical imaging technician"
           },
           {
            "vi": "AI gợi ý chỗ bất thường trên ảnh; bác sĩ quyết định.",
            "en": "AI marks unusual areas on images; the doctor decides."
           }
          ],
          [
           {
            "vi": "Nhà khoa học dữ liệu, kĩ sư AI",
            "en": "Data scientist, AI engineer"
           },
           {
            "vi": "Nghề mới, cần nền tảng toán – vật lí – tin.",
            "en": "New jobs that need maths, physics and computing."
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "AI phân tích ảnh kính thiên văn và báo “có một hành tinh mới”. Việc tiếp theo đúng nhất là gì?",
       "en": "An AI studies telescope images and reports “a new planet”. What is the best next step?"
      },
      "chon": [
       {
        "vi": "Nhà khoa học kiểm tra lại bằng quan sát, số liệu khác trước khi công bố",
        "en": "Scientists check it with more observations and data before announcing it"
       },
       {
        "vi": "Công bố ngay vì AI không bao giờ sai",
        "en": "Announce it at once because AI is never wrong"
       },
       {
        "vi": "Bỏ qua vì AI luôn sai",
        "en": "Ignore it because AI is always wrong"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "AI là công cụ hỗ trợ; kết quả phải được con người kiểm chứng bằng thực nghiệm và chịu trách nhiệm.",
       "en": "AI is a tool. People must test its results with experiments and take responsibility."
      }
     }
    }
   ],
   "giang": [
    [
     "AI is a modern tool for physicists. It can study huge amounts of data.",
     "AI là công cụ hiện đại của nhà vật lí. Nó có thể phân tích lượng dữ liệu khổng lồ."
    ],
    [
     "AI changes many jobs, and it also creates new jobs.",
     "AI làm thay đổi nhiều nghề và cũng tạo ra nghề mới."
    ],
    [
     "But people must check the results and make the final decisions.",
     "Nhưng con người phải kiểm chứng kết quả và đưa ra quyết định cuối cùng."
    ]
   ],
   "hoiGV": [
    [
     "Which job would you like? How might AI change it?",
     "Em thích nghề nào? AI có thể thay đổi nghề đó ra sao?",
     "Free answer (học sinh tự trả lời)."
    ],
    [
     "Why can't AI make the final decision in research?",
     "Vì sao AI không thể đưa ra quyết định cuối cùng trong nghiên cứu?",
     "AI can be wrong; people are responsible (AI có thể sai; con người chịu trách nhiệm)."
    ]
   ],
   "lenh": [
    [
     "Think, pair, share.",
     "Suy nghĩ cá nhân, trao đổi cặp, chia sẻ trước lớp."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "particle accelerator",
     "/ˈpɑːtɪkl əkˈseləreɪtə(r)/",
     "máy gia tốc hạt"
    ],
    [
     "responsibility",
     "/rɪˌspɒnsəˈbɪləti/",
     "trách nhiệm"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (vai trò của AI như công cụ hiện đại trong nghiên cứu vật lí và ảnh hưởng đến các ngành nghề) và khung 3439 NLa (Phụ lục I/III). Ví dụ nghề nghiệp ở mức khái quát, không nêu số liệu thị trường lao động. Gắn với yêu cầu “nêu ví dụ sử dụng kiến thức vật lí trong một số lĩnh vực nghề nghiệp” của Phụ lục I."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Phương pháp thực nghiệm",
    "en": "Period 2 · Activity 2.3. The experimental method"
   },
   "tieu": {
    "vi": "1. Phương pháp thực nghiệm: Aristotle và Galilei",
    "en": "1. The experimental method: Aristotle and Galileo"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Aristotle** (Hy Lạp, khoảng thế kỉ IV TCN) – dựa trên quan sát, suy luận:",
         "en": "**Aristotle** (Greece, about the 4th century BC) – based on observation and reasoning:"
        }
       },
       {
        "p": {
         "vi": "“Vật nặng rơi nhanh hơn vật nhẹ, vật càng nặng rơi càng nhanh.” Ông lập luận: bốn hòn đá buộc lại rơi nhanh gấp 4 lần một hòn đá, giống như xe bốn ngựa kéo chạy nhanh gấp 4 lần xe một ngựa kéo.",
         "en": "“Heavy objects fall faster than light ones; the heavier, the faster.” He argued: four stones tied together fall four times faster than one stone, like a cart pulled by four horses goes four times faster than a cart pulled by one horse."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Galilei** (1564 – 1642) – dùng thí nghiệm:",
         "en": "**Galileo** (1564 – 1642) – used experiments:"
        }
       },
       {
        "p": {
         "vi": "Tại tháp nghiêng Pisa (theo câu chuyện thường kể), ông thả hai vật cùng hình dạng, khối lượng khác nhau: hai vật chạm đất **cùng lúc** → bác bỏ quan niệm của Aristotle.",
         "en": "At the Leaning Tower of Pisa (as the story is usually told), he dropped two objects with the same shape but different masses. They hit the ground **at the same time** → Aristotle's idea was wrong."
        }
       }
      ]
     ]
    },
    {
     "hinh": "vl10-bai01/roi-tu-do.svg",
     "w": 800,
     "h": 420,
     "alt": "Trái: trong không khí, tờ giấy phẳng chịu lực cản lớn, hòn bi chạm đất trước. Phải: trong ống chân không, hòn bi và lông chim rơi ngang nhau",
     "chu": {
      "vi": "Trong không khí, lực cản làm tờ giấy rơi chậm; trong chân không, mọi vật rơi nhanh như nhau.",
      "en": "In air, air resistance slows the paper down; in a vacuum, all objects fall equally fast."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Phương pháp thực nghiệm dùng **thí nghiệm** để phát hiện kết quả mới, kiểm chứng, hoàn thiện, bổ sung hay bác bỏ giả thuyết. Đây là phương pháp quan trọng của Vật lí.",
       "en": "The experimental method uses **experiments** to discover new results and to confirm, improve, extend or reject a hypothesis. It is a key method of physics."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thả một tờ giấy phẳng và một hòn bi cùng lúc, hòn bi chạm đất trước. Nguyên nhân chính là gì?",
       "en": "You drop a flat sheet of paper and a marble at the same time. The marble lands first. What is the main reason?"
      },
      "chon": [
       {
        "vi": "Sức cản của không khí tác dụng lên tờ giấy lớn",
        "en": "Air resistance on the paper is large"
       },
       {
        "vi": "Vật nặng luôn rơi nhanh hơn vật nhẹ",
        "en": "Heavy objects always fall faster"
       },
       {
        "vi": "Tờ giấy không chịu tác dụng của trọng lực",
        "en": "There is no gravity on the paper"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nếu bỏ qua sức cản không khí (ví dụ vo tròn tờ giấy, hoặc thả trong ống chân không), hai vật rơi nhanh như nhau.",
       "en": "Without air resistance (crumple the paper, or drop them in a vacuum tube), both objects fall equally fast."
      }
     }
    }
   ],
   "giang": [
    [
     "Aristotle only observed and reasoned. He thought heavy things fall faster.",
     "Aristotle chỉ quan sát và suy luận. Ông nghĩ vật nặng rơi nhanh hơn."
    ],
    [
     "Galileo did an experiment. The two objects hit the ground at the same time.",
     "Galilei làm thí nghiệm. Hai vật chạm đất cùng lúc."
    ],
    [
     "An experiment can prove that an idea is wrong.",
     "Một thí nghiệm có thể chứng minh một ý tưởng là sai."
    ]
   ],
   "hoiGV": [
    [
     "Crumple the paper into a ball and drop it again with the marble. What happens?",
     "Vo tròn tờ giấy và thả lại cùng hòn bi. Điều gì xảy ra?",
     "They land at almost the same time (gần như chạm đất cùng lúc)."
    ]
   ],
   "lenh": [
    [
     "Let's do a quick experiment. Watch carefully.",
     "Cùng làm một thí nghiệm nhanh. Quan sát kĩ nhé."
    ]
   ],
   "tu": [
    [
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thí nghiệm"
    ],
    [
     "hypothesis",
     "/haɪˈpɒθəsɪs/",
     "giả thuyết"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "sức cản không khí"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, 2 slide “IV. Phương pháp thực nghiệm” (Aristotle: vật nặng rơi nhanh hơn, lập luận bốn hòn đá – bốn con ngựa; Galilei ở tháp nghiêng Pisa). PowerPoint ghi Aristotle “sống vào những năm 300 TCN”; ở đây ghi “khoảng thế kỉ IV TCN”. Làm thí nghiệm nhanh: tờ giấy phẳng – hòn bi, rồi vo tròn tờ giấy. Hình roi-tu-do.svg (vẽ thêm khi rà soát 13/12/2026) tóm tắt hai trường hợp; kiểm chứng bằng mô phỏng và video ở slide 23."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Phương pháp thực nghiệm",
    "en": "Period 2 · Activity 2.3. The experimental method"
   },
   "tieu": {
    "vi": "Các bước của phương pháp thực nghiệm",
    "en": "The steps of the experimental method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b01-thuc-nghiem.svg",
        "w": 520,
        "h": 620,
        "alt": "Sơ đồ 5 bước của phương pháp thực nghiệm",
        "chu": {
         "vi": "Sơ đồ các bước của phương pháp thực nghiệm.",
         "en": "The steps of the experimental method."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Xác định vấn đề** cần nghiên cứu.",
          "en": "**Identify the problem** to study."
         },
         {
          "vi": "**Quan sát, thu thập thông tin.**",
          "en": "**Observe and collect information.**"
         },
         {
          "vi": "**Đưa ra dự đoán.**",
          "en": "**Make a prediction.**"
         },
         {
          "vi": "**Thí nghiệm kiểm tra dự đoán.**",
          "en": "**Test the prediction with an experiment.**"
         },
         {
          "vi": "**Kết luận.** Dự đoán sai → đưa ra dự đoán mới (hoặc xác định lại vấn đề) và kiểm tra lại.",
          "en": "**Conclude.** If the prediction is wrong → make a new prediction (or redefine the problem) and test again."
         }
        ],
        "so": true
       },
       {
        "hoi": {
         "cau": {
          "vi": "Galilei thả hai vật từ tháp Pisa thuộc bước nào?",
          "en": "Galileo dropping two objects from the tower is which step?"
         },
         "chon": [
          {
           "vi": "Bước 2",
           "en": "Step 2"
          },
          {
           "vi": "Bước 3",
           "en": "Step 3"
          },
          {
           "vi": "Bước 4",
           "en": "Step 4"
          },
          {
           "vi": "Bước 5",
           "en": "Step 5"
          }
         ],
         "dung": 2,
         "giai": {
          "vi": "Đó là thí nghiệm kiểm tra dự đoán (bước 4).",
          "en": "It is an experiment to test the prediction (step 4)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The experimental method has five steps.",
     "Phương pháp thực nghiệm có năm bước."
    ],
    [
     "Identify the problem, observe, predict, test, and conclude.",
     "Xác định vấn đề, quan sát, dự đoán, kiểm tra và kết luận."
    ],
    [
     "If the prediction is wrong, we make a new one and test again.",
     "Nếu dự đoán sai, ta đưa ra dự đoán mới và kiểm tra lại."
    ]
   ],
   "hoiGV": [
    [
     "What do we do if the experiment shows that the prediction is wrong?",
     "Nếu thí nghiệm cho thấy dự đoán sai, ta làm gì?",
     "Make a new prediction or redefine the problem, then test again (dự đoán mới, kiểm tra lại)."
    ]
   ],
   "lenh": [
    [
     "Say the five steps with me.",
     "Đọc năm bước cùng thầy/cô."
    ]
   ],
   "tu": [
    [
     "identify",
     "/aɪˈdentɪfaɪ/",
     "xác định"
    ],
    [
     "observe",
     "/əbˈzɜːv/",
     "quan sát"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "conclusion",
     "/kənˈkluːʒn/",
     "kết luận"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide 5 bước: 1. Xác định vấn đề cần nghiên cứu; 2. Quan sát, thu thập thông tin; 3. Đưa ra dự đoán; 4. Thí nghiệm kiểm tra dự đoán; 5. Kết luận. Hình sơ đồ dùng lại từ trang bài học."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Phương pháp mô hình",
    "en": "Period 2 · Activity 2.4. The modelling method"
   },
   "tieu": {
    "vi": "2. Phương pháp mô hình: ba loại mô hình",
    "en": "2. The model method: three kinds of model"
   },
   "khoi": [
    {
     "p": {
      "vi": "Phương pháp mô hình dùng các mô hình để nghiên cứu, giải thích tính chất của vật thật, tìm ra cơ chế hoạt động của nó.",
      "en": "The model method uses models to study and explain the properties of real objects and find out how they work."
     }
    },
    {
     "hinh": "vl10-bai01/mo-hinh.svg",
     "w": 800,
     "h": 360,
     "alt": "Ba loại mô hình: vật chất (quả địa cầu), lí thuyết (chất điểm, tia sáng), toán học (x = x₀ + v·t)",
     "chu": {
      "vi": "Mô hình vật chất – mô hình lí thuyết – mô hình toán học.",
      "en": "Physical model – theoretical model – mathematical model."
     }
    },
    {
     "ds": [
      {
       "vi": "**Mô hình vật chất:** vật thu nhỏ hoặc phóng to, có một số đặc điểm giống vật thật. Ví dụ: quả địa cầu (Trái Đất thu nhỏ); hệ Mặt Trời là mô hình phóng to của mẫu nguyên tử Rutherford.",
       "en": "**Physical model:** a smaller or bigger copy with some features of the real object. Examples: a globe (a small Earth); the Solar System as a big model of Rutherford's atom."
      },
      {
       "vi": "**Mô hình lí thuyết:** hình ảnh tưởng tượng thay cho vật thật. Ví dụ: coi ô tô chạy đường dài là **chất điểm**; dùng **tia sáng** biểu diễn đường truyền ánh sáng.",
       "en": "**Theoretical model:** an imagined picture of a real object. Examples: a car on a long journey as a **point particle**; a **light ray** for the path of light."
      },
      {
       "vi": "**Mô hình toán học:** công thức, phương trình, đồ thị, kí hiệu, vectơ. Ví dụ: phương trình **x = x₀ + v·t** của chuyển động thẳng đều; vectơ biểu diễn lực, độ dịch chuyển.",
       "en": "**Mathematical model:** formulas, equations, graphs, symbols, vectors. Examples: the equation **x = x₀ + v·t** for uniform straight-line motion; vectors for force and displacement."
      }
     ]
    }
   ],
   "giang": [
    [
     "Physicists often use models. A model is a simple picture of a real thing.",
     "Nhà vật lí thường dùng mô hình. Mô hình là hình ảnh đơn giản của vật thật."
    ],
    [
     "A globe is a physical model. A point particle is a theoretical model. A formula is a mathematical model.",
     "Quả địa cầu là mô hình vật chất. Chất điểm là mô hình lí thuyết. Công thức là mô hình toán học."
    ]
   ],
   "hoiGV": [
    [
     "Is a map of Viet Nam a model? Which kind?",
     "Bản đồ Việt Nam có phải là mô hình không? Loại nào?",
     "Yes, a physical (scaled-down) model (có, mô hình vật chất thu nhỏ)."
    ],
    [
     "Which kind of model is a graph?",
     "Đồ thị là loại mô hình nào?",
     "A mathematical model (mô hình toán học)."
    ]
   ],
   "lenh": [
    [
     "Give one more example for each kind of model.",
     "Nêu thêm một ví dụ cho mỗi loại mô hình."
    ]
   ],
   "tu": [
    [
     "physical model",
     "/ˈfɪzɪkl ˈmɒdl/",
     "mô hình vật chất"
    ],
    [
     "theoretical model",
     "/ˌθɪəˈretɪkl ˈmɒdl/",
     "mô hình lí thuyết"
    ],
    [
     "mathematical model",
     "/ˌmæθəˈmætɪkl ˈmɒdl/",
     "mô hình toán học"
    ],
    [
     "point particle",
     "/pɔɪnt ˈpɑːtɪkl/",
     "chất điểm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị) · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, các slide “Phương pháp mô hình” (mô hình vật chất: quả địa cầu, hệ Mặt Trời – nguyên tử Rutherford; mô hình lí thuyết: chất điểm, tia sáng; mô hình toán học: phương trình chuyển động thẳng đều, vectơ). Phương trình trong PowerPoint bị mất → viết x = x₀ + v·t."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Phương pháp mô hình",
    "en": "Period 2 · Activity 2.4. The modelling method"
   },
   "tieu": {
    "vi": "Các bước xây dựng mô hình",
    "en": "The steps for building a model"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Xác định đối tượng** cần mô hình hoá.",
       "en": "**Identify the object** to be modelled."
      },
      {
       "vi": "**Xây dựng mô hình** (giả thuyết).",
       "en": "**Build the model** (a hypothesis)."
      },
      {
       "vi": "**Kiểm tra sự phù hợp** của mô hình; điều chỉnh mô hình nếu cần.",
       "en": "**Check how well the model fits**; adjust it if necessary."
      },
      {
       "vi": "**Kết luận.**",
       "en": "**Conclude.**"
      }
     ],
     "so": true
    },
    {
     "ghiNho": [
      {
       "vi": "Mỗi mô hình chỉ đúng trong một phạm vi nhất định. Ô tô đi từ Hà Nội vào TP. Hồ Chí Minh có thể coi là chất điểm; ô tô lùi vào chỗ đỗ thì không.",
       "en": "Every model works only within certain limits. A car going from Ha Noi to Ho Chi Minh City can be a point particle; a car reversing into a parking space cannot."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào có thể coi Trái Đất là chất điểm?",
       "en": "In which case can the Earth be treated as a point particle?"
      },
      "chon": [
       {
        "vi": "Trái Đất chuyển động quanh Mặt Trời",
        "en": "The Earth moving around the Sun"
       },
       {
        "vi": "Trái Đất tự quay quanh trục",
        "en": "The Earth spinning on its axis"
       },
       {
        "vi": "Tính thời gian mặt trời mọc ở Hà Nội và Cà Mau",
        "en": "Comparing sunrise times in Ha Noi and Ca Mau"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bán kính Trái Đất (khoảng 6 400 km) rất nhỏ so với khoảng cách Trái Đất – Mặt Trời (khoảng 150 triệu km).",
       "en": "The Earth's radius (about 6 400 km) is very small compared with the Earth–Sun distance (about 150 million km)."
      }
     }
    }
   ],
   "giang": [
    [
     "To build a model, we follow four steps.",
     "Để xây dựng mô hình, ta làm theo bốn bước."
    ],
    [
     "A model is useful, but it only works in some situations.",
     "Mô hình hữu ích, nhưng chỉ đúng trong một số trường hợp."
    ]
   ],
   "hoiGV": [
    [
     "Can a car be a point particle when we study how it parks? Why?",
     "Có thể coi ô tô là chất điểm khi xét việc đỗ xe không? Vì sao?",
     "No – its size matters in a small space (không, kích thước ô tô đáng kể so với chỗ đỗ)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner.",
     "Thảo luận với bạn bên cạnh."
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
     "limit",
     "/ˈlɪmɪt/",
     "giới hạn, phạm vi"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Các bước cần thiết cho việc xây dựng mọi loại mô hình” (4 bước, điều chỉnh mô hình nếu cần). Ví dụ Trái Đất là chất điểm lấy theo trang bài học (số liệu 6 400 km, 150 triệu km là giá trị gần đúng thông dụng)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Phương pháp mô hình",
    "en": "Period 2 · Activity 2.4. The modelling method"
   },
   "tieu": {
    "vi": "Tiến trình tìm hiểu thế giới tự nhiên dưới góc độ vật lí – áp dụng",
    "en": "Investigating nature in physics – an example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vấn đề: **Thời gian rơi của vật có phụ thuộc vào khối lượng không?** Sắp xếp các việc làm sau theo đúng tiến trình 5 bước.",
      "en": "Problem: **Does the falling time of an object depend on its mass?** Put the actions in the right order of the 5 steps."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Việc làm",
        "en": "Action"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Xác định vấn đề",
         "en": "1. Identify the problem"
        },
        {
         "vi": "Vật nặng có luôn rơi nhanh hơn vật nhẹ không?",
         "en": "Does a heavy object always fall faster than a light one?"
        }
       ],
       [
        {
         "vi": "2. Quan sát, thu thập thông tin",
         "en": "2. Observe, collect information"
        },
        {
         "vi": "Hòn đá rơi nhanh hơn chiếc lá; tờ giấy vo tròn rơi nhanh hơn tờ giấy phẳng.",
         "en": "A stone falls faster than a leaf; crumpled paper falls faster than a flat sheet."
        }
       ],
       [
        {
         "vi": "3. Đưa ra dự đoán",
         "en": "3. Make a prediction"
        },
        {
         "vi": "Nếu bỏ qua sức cản không khí, mọi vật rơi nhanh như nhau.",
         "en": "Without air resistance, all objects fall equally fast."
        }
       ],
       [
        {
         "vi": "4. Thí nghiệm kiểm tra",
         "en": "4. Test with an experiment"
        },
        {
         "vi": "Thả cùng lúc hai viên bi thép khác khối lượng; hoặc thả bi và lông chim trong ống đã hút hết không khí.",
         "en": "Drop two steel balls of different masses together, or drop a ball and a feather in a tube with no air."
        }
       ],
       [
        {
         "vi": "5. Kết luận",
         "en": "5. Conclude"
        },
        {
         "vi": "Hai vật chạm đáy cùng lúc → dự đoán đúng.",
         "en": "Both reach the bottom together → the prediction is right."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Phương pháp thực nghiệm và phương pháp mô hình **hỗ trợ nhau**: mô hình giúp đưa ra dự đoán, thí nghiệm kiểm tra dự đoán đó.",
      "en": "The experimental method and the model method **support each other**: models help us predict, and experiments test the predictions."
     }
    }
   ],
   "giang": [
    [
     "Let's use the five steps to study a real question.",
     "Hãy dùng năm bước để tìm hiểu một câu hỏi thực tế."
    ],
    [
     "Does a heavy ball fall faster than a light ball? Let's predict and test.",
     "Quả bóng nặng có rơi nhanh hơn quả bóng nhẹ không? Hãy dự đoán và kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "Why do we remove the air in step 4?",
     "Vì sao ở bước 4 ta hút hết không khí?",
     "To remove air resistance (để loại bỏ sức cản không khí)."
    ]
   ],
   "lenh": [
    [
     "Put the cards in the right order.",
     "Xếp các thẻ theo đúng thứ tự."
    ]
   ],
   "tu": [
    [
     "investigate",
     "/ɪnˈvestɪɡeɪt/",
     "tìm hiểu, khảo sát"
    ],
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "feather",
     "/ˈfeðə(r)/",
     "lông chim"
    ]
   ],
   "meo": "Theo Phụ lục I (“Mô tả được các bước trong tiến trình tìm hiểu thế giới tự nhiên dưới góc độ vật lí”; “Trình bày được tiến trình 5 bước để khám phá các hiện tượng tự nhiên”). Ví dụ lấy theo trang bài học. Cách dạy: in 5 thẻ “việc làm” xáo trộn, nhóm xếp lại đúng thứ tự rồi mới chiếu bảng. Thầy/cô đối chiếu tên bước với SGK."
  },
  {
   "phut": 5,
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
         "vi": "Đối tượng nghiên cứu của Vật lí là",
         "en": "Physics studies"
        },
        "chon": [
         "các dạng vận động của vật chất và năng lượng / the forms of motion of matter and energy",
         "sự sống / living things",
         "phản ứng hoá học / chemical reactions",
         "xã hội loài người / human society"
        ],
        "dung": 0,
        "dap": {
         "vi": "Các dạng vận động của vật chất (chất, trường) và năng lượng.",
         "en": "The forms of motion of matter (substances and fields) and energy."
        }
       },
       {
        "cau": {
         "vi": "Kể tên ba giai đoạn phát triển của Vật lí.",
         "en": "Name the three stages in the development of physics."
        },
        "dap": {
         "vi": "Tiền vật lí – vật lí cổ điển – vật lí hiện đại.",
         "en": "Pre-physics – classical physics – modern physics."
        }
       },
       {
        "cau": {
         "vi": "Phát hiện nào là cơ sở của CMCN lần thứ hai?",
         "en": "Which discovery was the basis of the Second Industrial Revolution?"
        },
        "chon": [
         "Cảm ứng điện từ / electromagnetic induction",
         "Thuyết tương đối / relativity",
         "Chất bán dẫn / semiconductors",
         "Máy hơi nước / the steam engine"
        ],
        "dung": 0,
        "dap": {
         "vi": "Faraday phát hiện cảm ứng điện từ → máy phát điện, kỉ nguyên điện năng.",
         "en": "Faraday's electromagnetic induction → generators and the age of electricity."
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
         "vi": "Quả địa cầu là loại mô hình nào?",
         "en": "What kind of model is a globe?"
        },
        "chon": [
         "mô hình vật chất / physical model",
         "mô hình lí thuyết / theoretical model",
         "mô hình toán học / mathematical model"
        ],
        "dung": 0,
        "dap": {
         "vi": "Mô hình vật chất thu nhỏ của Trái Đất.",
         "en": "A scaled-down physical model of the Earth."
        }
       },
       {
        "cau": {
         "vi": "Nói đúng thứ tự 5 bước của phương pháp thực nghiệm bằng tiếng Anh.",
         "en": "Say the 5 steps of the experimental method in English, in order."
        },
        "dap": {
         "vi": "Identify the problem – observe and collect information – make a prediction – test it with an experiment – conclude.",
         "en": "Identify the problem – observe and collect information – make a prediction – test it with an experiment – conclude."
        }
       },
       {
        "cau": {
         "vi": "“Vật nặng rơi nhanh hơn vật nhẹ” là quan niệm của ai, và ai đã bác bỏ bằng thí nghiệm?",
         "en": "Who said “heavy objects fall faster”, and who disproved it with an experiment?"
        },
        "dap": {
         "vi": "Aristotle nêu quan niệm; Galilei bác bỏ bằng thí nghiệm.",
         "en": "Aristotle said it; Galileo disproved it with an experiment."
        }
       },
       {
        "cau": {
         "vi": "Nêu một việc AI làm tốt và một việc con người phải làm trong nghiên cứu vật lí.",
         "en": "Name one thing AI does well and one thing people must do in physics research."
        },
        "dap": {
         "vi": "AI: xử lí lượng dữ liệu lớn, mô phỏng. Con người: đặt câu hỏi, kiểm chứng kết quả, chịu trách nhiệm quyết định.",
         "en": "AI: processes big data, runs simulations. People: ask questions, check results, take responsibility for decisions."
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
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: thẻ A, B, C, D (trả lời nhanh). — Các hộp ôn đủ 4 mục I–IV và phần AI. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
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
        "matter",
        "vật chất"
       ],
       [
        "energy",
        "năng lượng"
       ],
       [
        "experimental method",
        "phương pháp thực nghiệm"
       ],
       [
        "model method",
        "phương pháp mô hình"
       ],
       [
        "prediction",
        "dự đoán"
       ],
       [
        "point particle",
        "chất điểm"
       ],
       [
        "light ray",
        "tia sáng"
       ],
       [
        "industrial revolution",
        "cách mạng công nghiệp"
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
     "What is the difference between a prediction and a conclusion?",
     "Dự đoán và kết luận khác nhau thế nào?",
     "A prediction comes before the experiment; a conclusion comes after it (dự đoán trước thí nghiệm, kết luận sau thí nghiệm)."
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
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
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
        "vi": "Trường (ví dụ từ trường) cũng là một dạng vật chất.",
        "en": "A field (for example a magnetic field) is also a form of matter.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Vật chất gồm chất và trường.",
         "en": "True. Matter includes substances and fields."
        }
       },
       {
        "vi": "Ở giai đoạn tiền vật lí, các nhà khoa học đã dùng thí nghiệm để kiểm tra dự đoán.",
        "en": "In the pre-physics stage, scientists used experiments to test their ideas.",
        "dung": false,
        "giai": {
         "vi": "Sai. Giai đoạn này chủ yếu quan sát, suy luận.",
         "en": "False. They mainly observed and reasoned."
        }
       },
       {
        "vi": "Mỗi mô hình đúng trong mọi trường hợp.",
        "en": "Every model is correct in all situations.",
        "dung": false,
        "giai": {
         "vi": "Sai. Mỗi mô hình chỉ đúng trong một phạm vi nhất định.",
         "en": "False. Every model works only within certain limits."
        }
       },
       {
        "vi": "Công thức, đồ thị là mô hình toán học.",
        "en": "Formulas and graphs are mathematical models.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Kết quả do AI đưa ra luôn đúng nên không cần kiểm chứng.",
        "en": "Results from AI are always correct, so we do not need to check them.",
        "dung": false,
        "giai": {
         "vi": "Sai. Con người phải kiểm chứng và chịu trách nhiệm.",
         "en": "False. People must check them and take responsibility."
        }
       },
       {
        "vi": "Ứng dụng vật lí sai mục đích có thể gây ô nhiễm môi trường.",
        "en": "Using physics for the wrong purpose can pollute the environment.",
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
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: kiểm tra dự đoán về sự bay hơi",
    "en": "Period 2 · Activity 4. Application: testing a prediction about evaporation"
   },
   "tieu": {
    "vi": "Kiểm tra dự đoán của Galilei: mô phỏng và video thật",
    "en": "Test Galileo's prediction: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động ném (PhET): bật/tắt sức cản không khí",
          "en": "Projectile Motion (PhET): air resistance on and off"
         },
         "url": "https://phet.colorado.edu/sims/html/projectile-motion/latest/projectile-motion_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Projectile Motion”",
         "ds": [
          {
           "vi": "Mở màn hình **Lab**, tắt **Air Resistance**. Đặt nòng nằm ngang (0°) ở cùng độ cao, cùng tốc độ.",
           "en": "Open the **Lab** screen and turn **Air Resistance** off. Point the cannon horizontally (0°); keep the same height and speed."
          },
          {
           "vi": "Dự đoán: bắn vật khối lượng lớn rồi vật khối lượng nhỏ – vật nào chạm đất trước?",
           "en": "Predict: fire a heavy object, then a light one. Which one lands first?"
          },
          {
           "vi": "Dùng công cụ đo (dấu ngắm) đọc thời gian bay: hai vật như nhau → khối lượng không ảnh hưởng.",
           "en": "Read the flight time with the measuring tool: it is the same → mass does not matter."
          },
          {
           "vi": "Bật **Air Resistance**, bắn lại: thời gian bay và tầm xa thay đổi – do sức cản không khí.",
           "en": "Turn **Air Resistance** on and fire again: the flight time and range change because of air resistance."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bóng bowling và lông chim rơi trong buồng chân không (BBC, Brian Cox)",
          "en": "A bowling ball and feathers in a vacuum chamber (BBC, Brian Cox)"
         },
         "yt": "E43-CfukEgs",
         "nguon": "YouTube – kênh BBC (Human Universe), miễn phí",
         "dai": "~5 phút",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Brian Cox visits the world's biggest vacuum | Human Universe - BBC”, tác giả BBC",
         "ds": [
          {
           "vi": "Lần 1 (có không khí): dự đoán vật nào chạm đất trước; quan sát lông chim bay chậm.",
           "en": "Drop 1 (with air): predict which lands first; watch the feathers float down slowly."
          },
          {
           "vi": "Lần 2 (hút hết không khí): quả bóng và lông chim rơi **cùng lúc** → dự đoán ở slide 19 đúng.",
           "en": "Drop 2 (no air): the ball and the feathers fall **together** → the prediction on slide 19 is right."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh, có thể bật phụ đề; nếu thiếu giờ chỉ chiếu đoạn thả lần 2 trong chân không.",
          "en": "The video is in English; turn on subtitles. If time is short, show only the second drop in the vacuum."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Bóng bowling và lông chim rơi trong buồng chân không (BBC, Brian Cox)",
          "en": "Góc Lý Tin Real experiments: A bowling ball and feathers in a vacuum chamber (BBC, Brian Cox)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/E43-CfukEgs",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video E43-CfukEgs có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's test Galileo's prediction with a simulation and a real video.",
     "Bây giờ chúng ta kiểm tra dự đoán của Galilei bằng một mô phỏng và một video thật."
    ],
    [
     "First, we turn air resistance off. Then we fire a heavy object and a light object.",
     "Trước hết, ta tắt sức cản không khí. Sau đó bắn một vật nặng và một vật nhẹ."
    ],
    [
     "Look at the flight time. Is it the same?",
     "Nhìn thời gian bay. Có bằng nhau không?"
    ],
    [
     "In the video, scientists remove all the air from a huge room. Watch the feathers.",
     "Trong video, các nhà khoa học hút hết không khí khỏi một căn phòng rất lớn. Hãy quan sát lông chim."
    ]
   ],
   "hoiGV": [
    [
     "Without air resistance, does a heavy object fall faster than a light one?",
     "Khi không có sức cản không khí, vật nặng có rơi nhanh hơn vật nhẹ không?",
     "No. They fall equally fast (không, chúng rơi nhanh như nhau)."
    ],
    [
     "Why do the feathers fall slowly in the first drop?",
     "Vì sao ở lần thả thứ nhất lông chim rơi chậm?",
     "Because air resistance on the feathers is large compared with their weight (vì lực cản không khí lớn so với trọng lượng của lông chim)."
    ],
    [
     "Which step of the experimental method is this video?",
     "Video này ứng với bước nào của phương pháp thực nghiệm?",
     "Step 4: test the prediction with an experiment (bước 4: thí nghiệm kiểm tra dự đoán)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. Don't talk during the video.",
     "Quan sát kĩ. Không nói chuyện trong khi xem video."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "vacuum chamber",
     "/ˈvækjuːm ˌtʃeɪmbə(r)/",
     "buồng chân không"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "sức cản không khí"
    ],
    [
     "flight time",
     "/flaɪt taɪm/",
     "thời gian bay"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Slide thêm (rà soát 13/12/2026) – minh hoạ bước 4 “Thí nghiệm kiểm tra dự đoán” của slide 19 và thí nghiệm Galilei (slide 15). Cần mạng: video bấm “▶ Mở ngay trên slide”; mô phỏng PhET mở trên slide hoặc tab mới. Không có mạng: làm thí nghiệm tờ giấy phẳng – tờ giấy vo tròn – hòn bi ngay tại lớp. Trong video BBC, lần thả có không khí ở đầu, lần thả trong chân không ở nửa sau – thầy/cô xem trước để tua đúng đoạn.",
   "them": true
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: kiểm tra dự đoán về sự bay hơi",
    "en": "Period 2 · Activity 4. Application: testing a prediction about evaporation"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Vật lí nghiên cứu các dạng vận động của vật chất và năng lượng, từ vi mô đến vĩ mô.",
       "en": "Physics studies the forms of motion of matter and energy, from the micro to the macro world."
      },
      {
       "vi": "Ba giai đoạn: tiền vật lí – vật lí cổ điển – vật lí hiện đại.",
       "en": "Three stages: pre-physics – classical physics – modern physics."
      },
      {
       "vi": "Vật lí là cơ sở của khoa học tự nhiên và công nghệ (bốn cuộc CMCN); AI là công cụ, con người chịu trách nhiệm.",
       "en": "Physics is the basis of natural sciences and technology (four industrial revolutions); AI is a tool, people are responsible."
      },
      {
       "vi": "Phương pháp thực nghiệm (5 bước) và phương pháp mô hình (vật chất, lí thuyết, toán học; 4 bước).",
       "en": "The experimental method (5 steps) and the model method (physical, theoretical, mathematical; 4 steps)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Về nhà (sản phẩm nhóm):**",
      "en": "**Homework (group product):**"
     }
    },
    {
     "ds": [
      {
       "vi": "Làm báo cáo số 4–6 slide trên một tệp trình chiếu dùng chung (Google Trang trình bày hoặc PowerPoint trực tuyến): “Một nghề liên quan đến Vật lí và AI thay đổi nghề đó thế nào”. **[3.1.NC1a, 2.4.NC1a]**",
       "en": "Make a 4–6 slide digital report in one shared file (Google Slides or PowerPoint online): “A job related to physics and how AI changes it”. **[3.1.NC1a, 2.4.NC1a]**"
      },
      {
       "vi": "Được dùng công cụ tìm kiếm thông minh / AI để tìm ý, nhưng phải ghi rõ nguồn và ghi chú phần nào AI hỗ trợ, đã kiểm chứng thế nào. **[NLc]**",
       "en": "You may use smart search or AI for ideas, but list your sources and note which parts AI helped with and how you checked them. **[NLc]**"
      },
      {
       "vi": "Đọc trước Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí.",
       "en": "Read Lesson 2. Safety rules in the physics laboratory."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Physics studies matter and energy.",
     "Cùng tổng kết. Vật lí nghiên cứu vật chất và năng lượng."
    ],
    [
     "Physicists use experiments and models.",
     "Các nhà vật lí dùng thí nghiệm và mô hình."
    ],
    [
     "For homework, make a group report about a job related to physics. Thank you, class!",
     "Về nhà, các nhóm làm báo cáo về một nghề liên quan đến vật lí. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What are the two research methods of physics?",
     "Hai phương pháp nghiên cứu vật lí là gì?",
     "The experimental method and the model method (thực nghiệm và mô hình)."
    ],
    [
     "What does physics study?",
     "Vật lí nghiên cứu gì?",
     "The forms of motion of matter and energy."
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
     "digital report",
     "/ˈdɪdʒɪtl rɪˈpɔːt/",
     "báo cáo số"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Sản phẩm nhóm thực hiện năng lực số 3.1.NC1a, 2.4.NC1a và khung 3439 NLc (Phụ lục I/III); gắn với yêu cầu “nhận ra các ngành nghề phù hợp với bản thân”. Tiêu chí chấm gợi ý: nội dung đúng (4 điểm), có nguồn tin cậy (2), ghi rõ phần AI hỗ trợ và cách kiểm chứng (2), trình bày song ngữ (2). Không có máy tính ở nhà: làm áp phích giấy A3."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí.",
      "en": "See you in Lesson 2. Safety rules in the physics laboratory."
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
