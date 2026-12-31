/* Bài giảng song ngữ – Vật lí 10 – Bài 14. Định luật 1 Newton
   Nguồn:
   - PowerPoint ghi trong danh sách: "Bài 14 Định luật I Newton.pptx" (Google Drive, ~83 MB) – CHƯA ĐỌC ĐƯỢC:
     công cụ đọc trả về rỗng và tệp vượt giới hạn tải 10 MB → chưa đối chiếu được với tệp này.
   - Thay vào đó đã đọc phần chữ của tệp cùng bài trong Drive của thầy: "Bai 14 - Dinh luat I Newton.pptx"
     (khởi động tàu Voyager; I. Lực và chuyển động – Aristotle, thí nghiệm Galilei; II. Định luật I Newton, ý nghĩa
     (quả cầu treo, người trượt ván); III. Quán tính – thí nghiệm xe lăn trên mặt phẳng nghiêng, hành khách trên ô tô,
     thắt dây an toàn, tra đầu búa, tai nạn do quán tính – cuộn thép). Tiến trình bài giảng bám theo tệp này và SGK.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 12, 13;
     năng lực số 1.1.NC1b, 2.4.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLb.
   - Trang bài học bai/vl10-b14-dinh-luat-1-newton.json (tên tiếng Anh của bài, ví dụ ô tô 2 000 N, quả cầu 0,5 kg).
   Hình: dùng lại ../bai/hinh/vl10-b14-thi-nghiem-galilei.svg, ../bai/hinh/vl10-b14-quan-tinh-xe-buyt.svg;
   hình mới tự vẽ trong thư mục vl10-bai14/: luc-can-bang.svg, xe-lan-vat-chan.svg, phanh-tu-dong.svg, o-to-thang-deu.svg (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Đối chiếu với PowerPoint 83 MB của thầy (chưa đọc được), nhất là phần khởi động và các câu hỏi luyện tập.
   - Slide AI (phanh khẩn cấp tự động): thời gian phản ứng 1 s / 0,2 s và gia tốc phanh 5 m/s² là SỐ LIỆU GIẢ ĐỊNH để minh hoạ.
   - Khởi động Voyager: chỉ giữ các ý chắc chắn (phóng năm 1977 từ Florida, Mỹ; đã bay ra khỏi vùng gió Mặt Trời).
   Rà soát 13/12/2026: 23 → 24 slide. Nội dung vật lí, đáp số đã soát lại (2 000 N, 500 N, 5 N, 40 m, 60 m, 44 m, 60 N): đúng;
     định luật 1, định nghĩa quán tính khớp SGK. Sửa tiếng Anh: định nghĩa quán tính (slide 12), câu người trượt ván (slide 10).
     Hình: luc-can-bang.svg bỏ kí tự mũi tên vectơ ghép (hiện thành ô vuông); hình mới o-to-thang-deu.svg (slide 11, ví dụ 1).
     Thêm slide 8 thí nghiệm (them): PhET Forces and Motion: Basics (màn hình Friction) + video “Galileo Ramp and Inertia”
     (YouTube 0xheym1tmeM). Thêm khbd (8 hoạt động). Thầy xem lại: video chỉ kiểm tra được tiêu đề; PowerPoint 83 MB vẫn chưa đối chiếu.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (12'), HĐ3. (7'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai14",
 "tomTat": "../#/bai/bai-14-dinh-luat-1-newton",
 "tieuDe": {
  "vi": "Bài 14. Định luật 1 Newton",
  "en": "Lesson 14. Newton's first law"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 12, 13 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 8).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 8)."
    },
    {
     "vi": "Bộ thí nghiệm minh hoạ quán tính (SGK): tấm ván dài khoảng 1 m làm mặt phẳng nghiêng, xe lăn, vật nhỏ, vật chắn (quyển sách dày) – mỗi nhóm một bộ nếu có.",
     "en": "The textbook inertia set: a board about 1 m long as a ramp, a cart, a small object, a stopper (a thick book) – one set per group if possible."
    },
    {
     "vi": "Cốc nhựa ít nước và tờ giấy (thí nghiệm kéo nhanh tờ giấy); Padlet hoặc Google Docs chung của lớp cho dự án nhóm.",
     "en": "A plastic cup with a little water and a sheet of paper (the quick-pull demo); a shared class Padlet or Google Doc for the group project."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay; ôn Bài 13 (hợp lực, lực cân bằng).",
     "en": "Physics 10 textbook, notebook, calculator; review Lesson 13 (resultant force, balanced forces)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại có mạng để tìm video, đăng Padlet và làm infographic (Canva/PowerPoint) ở nhà.",
     "en": "One phone with Internet per group to find videos, post on Padlet and make an infographic (Canva/PowerPoint) at home."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Chương III. Động lực học) và trình bày dự án infographic bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Chapter 3. Dynamics) and present the infographic project in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Newton's first law",
     "am": "/ˈnjuːtənz fɜːst lɔː/",
     "nghia": "Định luật 1 Newton",
     "cau": "According to Newton's first law, an object remains at rest or continues to move with constant velocity unless acted upon by a resultant force."
    },
    {
     "tu": "inertia",
     "am": "/ɪˈnɜːʃə/",
     "nghia": "quán tính",
     "cau": "Because of inertia, the passengers move forwards when the bus stops suddenly."
    },
    {
     "tu": "state of rest",
     "am": "/steɪt əv rest/",
     "nghia": "trạng thái đứng yên",
     "cau": "A book on a table remains in a state of rest because the resultant force acting on it is zero."
    },
    {
     "tu": "tendency",
     "am": "/ˈtendənsi/",
     "nghia": "xu hướng",
     "cau": "The natural tendency of objects to resist a change in their state of rest or of uniform motion is called inertia."
    },
    {
     "tu": "law of inertia",
     "am": "/lɔː əv ɪˈnɜːʃə/",
     "nghia": "định luật quán tính",
     "cau": "Newton's first law is often called the law of inertia because it describes an object's resistance to changes in its motion."
    },
    {
     "tu": "resist",
     "am": "/rɪˈzɪst/",
     "nghia": "chống lại",
     "cau": "An object with a larger mass resists changes in its motion more strongly than an object with a smaller mass."
    },
    {
     "tu": "to maintain motion",
     "am": "/meɪnˈteɪn ˈməʊʃn/",
     "nghia": "duy trì chuyển động",
     "cau": "No force is needed to maintain motion at constant velocity; a force is only needed to change the velocity of an object."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phát biểu định luật",
       "en": "Stating a law"
      },
      "mau": [
       "Newton's first law states that if the resultant force on an object is zero, it remains at rest or moves in a straight line at constant velocity.",
       "Newton's first law is also called the law of inertia."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng bằng quán tính",
       "en": "Explaining with inertia"
      },
      "mau": [
       "Because of inertia, the passenger tends to keep moving forwards when the bus brakes.",
       "The coin falls into the glass because it tends to remain in its state of rest."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thí nghiệm theo trình tự",
       "en": "Describing an experiment in sequence"
      },
      "mau": [
       "First, the ball rolls down the first ramp. Then, … Finally, …"
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh mức quán tính",
       "en": "Comparing inertia"
      },
      "mau": [
       "A loaded lorry has more inertia than an empty car because its mass is larger.",
       "An object with a larger mass resists changes in its motion more strongly."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi mô tả thí nghiệm Galilei, nói lại định luật cho bạn, giải thích các tình huống hành khách bằng mẫu “Because of inertia, …”, đọc quy tắc an toàn của nhóm và trả lời phiếu ra lớp.",
     "en": "Ss produce English when they describe Galileo's experiment, say the law to a partner, explain the passenger situations with “Because of inertia, …”, read out their group's safety rules and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Định luật 1 Newton: hợp lực bằng 0 thì vật đứng yên tiếp tục đứng yên, vật chuyển động tiếp tục chuyển động thẳng đều; lực là nguyên nhân làm thay đổi vận tốc, không phải nguyên nhân duy trì chuyển động; quán tính, khối lượng càng lớn quán tính càng lớn.",
     "en": "Newton's first law: if the resultant force is zero, an object at rest stays at rest and a moving object keeps moving in a straight line at constant velocity; a force changes velocity, it does not maintain motion; inertia, and more mass means more inertia."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, mô tả thí nghiệm theo trình tự, giải thích hiện tượng bằng quán tính.",
     "en": "Use the key words and the sentence frames in b) to state the law, describe an experiment in sequence and explain everyday situations with inertia."
    },
    "cognition": {
     "vi": "Phản biện quan niệm của Aristotle bằng thí nghiệm lí tưởng; suy luận hợp lực từ trạng thái chuyển động (thẳng đều ⇒ lực cân bằng); dự đoán và giải thích hiện tượng quán tính.",
     "en": "Challenge Aristotle's idea with an ideal experiment; infer the resultant force from the motion (constant velocity ⇒ balanced forces); predict and explain inertia effects."
    },
    "culture": {
     "vi": "Lịch sử khoa học (Aristotle – Galilei – Newton); an toàn giao thông: thắt dây an toàn, tựa đầu, giữ khoảng cách; AI phanh tự động và trách nhiệm của con người.",
     "en": "History of science (Aristotle – Galileo – Newton); road safety: seat belts, headrests, safe distance; AI braking and human responsibility."
    }
   },
   "phieu": {
    "tomTat": [
     "Newton's first law: if the resultant force acting on an object is zero (the forces acting on it are balanced), an object at rest remains at rest, and an object in motion continues to move in a straight line at constant velocity.",
     "No force is needed to maintain motion; a force is needed to change the velocity of an object.",
     "Inertia is the tendency of an object to resist changes in its state of rest or motion. The larger the mass, the greater the inertia."
    ],
    "viDu": {
     "de": "A passenger is standing on a bus that is moving at constant velocity. Explain what happens to the passenger when the driver suddenly applies the brakes.",
     "buoc": [
      "Step 1 – Identify the situation: before braking, the bus and the passenger move forwards at the same constant velocity. When the brakes are applied, a resultant force acts on the bus through the wheels, so the bus slows down.",
      "Step 2 – Apply Newton's first law: at first no horizontal resultant force acts on the passenger, so because of inertia the passenger tends to keep moving forwards at the original velocity.",
      "Step 3 – Conclude: the bus slows down but the passenger does not, so the passenger lurches forwards relative to the bus, unless a force from a handrail or a seat belt acts on the passenger."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "inertia",
        "quán tính"
       ],
       [
        "state of rest",
        "trạng thái đứng yên"
       ],
       [
        "tendency",
        "xu hướng"
       ],
       [
        "to maintain motion",
        "duy trì chuyển động"
       ]
      ],
      "dap": "1 – quán tính; 2 – trạng thái đứng yên; 3 – xu hướng; 4 – duy trì chuyển động."
     },
     {
      "loai": "chon",
      "de": "A bus is moving at constant velocity along a straight road. Which statement is correct?",
      "chon": [
       "A forward force is needed to keep the bus moving.",
       "The resultant force acting on the bus is zero.",
       "The bus has no forces acting on it.",
       "The weight of the bus is greater than the upward force from the road."
      ],
      "dung": 1,
      "dap": "B. Constant velocity means the forces are balanced, so the resultant force is zero (A is Aristotle's idea; C is wrong – weight, normal force, driving force and resistance all act; D would make the bus accelerate downwards)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: (1) Newton's first law is often called the law of ______. (2) A ball is thrown through the air. Ignoring air resistance, no horizontal force acts on it, so its horizontal velocity ______.",
      "dap": "(1) inertia; (2) stays constant (does not change)."
     },
     {
      "loai": "dungSai",
      "de": "A magician quickly pulls a tablecloth out from under dishes placed on a table. The dishes barely move. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The dishes tend to remain at rest because of inertia.",
        "dung": true
       },
       {
        "en": "The dishes move with the cloth because inertia pulls them along.",
        "dung": false
       },
       {
        "en": "The dishes remain in place because the tablecloth exerts a large forward force on them.",
        "dung": false
       },
       {
        "en": "Pulling the cloth quickly reduces the time during which the dishes experience a horizontal force.",
        "dung": true
       }
      ],
      "dap": "a True: the dishes tend to keep their state of rest. b False: inertia is not a force and does not pull anything. c False: the cloth exerts only a small friction force on the dishes. d True: the friction force acts for a very short time, so the dishes hardly change their velocity."
     },
     {
      "loai": "tinh",
      "de": "A car moves at a constant velocity of 20 m/s on a straight horizontal road. The driving force from the engine is 600 N. (a) What is the resultant force on the car? (b) What is the total resistive force (friction and air resistance)? (c) The driver reduces the driving force to 400 N while the resistive force stays the same. Describe the motion of the car.",
      "dap": "(a) Constant velocity, so by Newton's first law the resultant force is 0 N. (b) The forces are balanced: total resistive force = 600 N, opposite to the motion. (c) Resultant force = 600 − 400 = 200 N, backwards (opposite to the velocity), so the car slows down."
     },
     {
      "loai": "giaiThich",
      "de": "A hockey puck slides across very smooth ice after being struck. Explain why it continues moving for a long distance before eventually coming to rest.",
      "dap": "On very smooth ice the friction force is very small, so the resultant force on the puck is almost zero. By Newton's first law (inertia) the puck keeps moving at almost constant velocity. The small friction and air resistance slowly reduce its velocity until it stops."
     },
     {
      "loai": "giaiThich",
      "de": "A coin is placed on a piece of thick paper resting on top of a glass tumbler. The paper is pushed quickly sideways. (a) State what happens to the coin. (b) Explain why. (c) What would happen if the paper were pulled slowly instead? Explain.",
      "dap": "(a) The coin drops straight into the glass. (b) The friction force from the paper acts for a very short time, so because of inertia the coin stays almost in its state of rest; when the paper is gone, nothing supports it and its weight makes it fall into the glass. (c) Pulled slowly, the friction force acts for a long time, so the coin moves sideways with the paper and does not fall into the glass."
     },
     {
      "loai": "giaiThich",
      "de": "Every car seat is fitted with a headrest. Using Newton's first law, explain why a headrest helps reduce the risk of whiplash injuries during a rear-end collision.",
      "dap": "In a rear-end collision the car and the seat are suddenly pushed forwards, and the seat back pushes the body forwards. Without a headrest, no force acts on the head at first, so because of inertia it tends to stay where it was: relative to the body it snaps backwards and the neck is strained. The headrest pushes the head forwards together with the body, so the head and the body change velocity together."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); giữ ví dụ mẫu và câu 1, 2, 4, 5, 6 của tài liệu (câu đồng xu viết lại bằng lời vì không có hình), câu 3 (quả bóng ném) chuyển thành câu điền khuyết; thêm câu nối cột và câu tính hợp lực ô tô 600 N (tự soạn, đã kiểm tra)."
   },
   "docCongThuc": [
    [
     "F_net = 0",
     "F net equals zero",
     "The resultant force on the object is zero: the forces acting on it are balanced."
    ],
    [
     "F_net = 0 ⇒ v = constant",
     "F net equals zero implies v is constant",
     "If the resultant force is zero, the velocity does not change: the object stays at rest or moves in a straight line at constant speed."
    ],
    [
     "F₁ = F₂",
     "F one equals F two",
     "Two balanced forces have equal magnitudes and opposite directions, e.g. driving force equals resistive force."
    ],
    [
     "1 N = 1 kg·m/s²",
     "one newton equals one kilogram metre per second squared",
     "The SI unit of force is the newton."
    ],
    [
     "v₀ = 0 ⇒ v = 0",
     "v nought equals zero implies v equals zero",
     "With zero resultant force, an object at rest remains in a state of rest."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định luật 1 Newton; nêu được lực làm thay đổi vận tốc, không phải duy trì chuyển động.",
      "en": "States Newton's first law correctly and says that a force changes velocity rather than maintains motion."
     },
     {
      "vi": "Suy ra hợp lực bằng 0 và tìm lực cân bằng khi vật đứng yên hoặc chuyển động thẳng đều.",
      "en": "Infers a zero resultant force and finds the balancing force when an object is at rest or moves at constant velocity."
     },
     {
      "vi": "Giải thích đúng các hiện tượng quán tính (hành khách, đồng xu, tựa đầu) và liên hệ khối lượng – mức quán tính.",
      "en": "Explains inertia effects correctly (passengers, the coin, the headrest) and links mass with inertia."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: inertia, state of rest, tendency, resist, law of inertia.",
      "en": "Uses the key words correctly: inertia, state of rest, tendency, resist, law of inertia."
     },
     {
      "vi": "Nói được câu giải thích theo mẫu “Because of inertia, …” và mô tả thí nghiệm bằng First – Then – Finally.",
      "en": "Gives explanations with “Because of inertia, …” and describes an experiment with First – Then – Finally."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật 1 Newton bằng tiếng Anh (có thể nhìn bảng từ).",
      "en": "State Newton's first law in English (you may look at the vocabulary list)."
     },
     {
      "vi": "Ô tô chạy thẳng đều, lực kéo của động cơ 1 500 N. Lực cản tổng cộng bằng bao nhiêu? Vì sao?",
      "en": "A car moves at constant velocity with a driving force of 1 500 N. What is the total resistive force? Why?"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “inertia” hoặc “tendency”.",
      "en": "Write one English sentence with the word “inertia” or “tendency”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Có cần lực để duy trì chuyển động không? (6 phút)",
     "en": "Activity 1. Warm-up: do we need a force to keep something moving? (6 min)"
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
     "vi": "Tạo tình huống có vấn đề: vật có cần lực để duy trì chuyển động không? Giới thiệu mục tiêu, năng lực số và AI. Nêu quan niệm của Aristotle và chỉ ra chỗ sai; mô tả thí nghiệm lí tưởng của Galilei, rút ra: không cần lực để duy trì chuyển động, ma sát làm vật dừng lại.",
     "en": "Pose the problem: does an object need a force to keep moving? Introduce the objectives, digital skills and AI. Describe Aristotle's idea and its mistake; describe Galileo's ideal experiment; conclude that no force is needed to keep motion."
    },
    "noiDung": {
     "vi": "Mục tiêu (slide 2), năng lực số và AI (slide 3); bảng từ vựng Lesson 9 (slide 4); câu chuyện tàu Voyager và câu hỏi trắc nghiệm (slide 5). Đẩy bút trên bàn; quan niệm Aristotle; thí nghiệm hai máng nghiêng; slide thêm: mô phỏng PhET (ma sát None) và video máng nghiêng thật.",
     "en": "Objectives (slide 2), digital skills and AI (slide 3); the Lesson 9 vocabulary list (slide 4); the Voyager story and question (slide 5). Pushing a pen; Aristotle's idea; the two-ramp experiment; extra: PhET with no friction and a real ramp video."
    },
    "sanPham": {
     "vi": "Các ý kiến của học sinh ghi trên góc bảng; dự đoán về chuyển động của tàu Voyager. Câu trả lời “ma sát làm sách dừng”; mô tả 3 bước thí nghiệm Galilei; dự đoán được mô phỏng xác nhận.",
     "en": "Students' ideas on the board; their guesses about Voyager's motion. “Friction stops the book”; the three steps of Galileo's experiment; a prediction checked by the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, đọc mục tiêu, năng lực số và AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); kể chuyện tàu Voyager (slide 5), hỏi: “What keeps it moving?”. GV yêu cầu học sinh đẩy bút trên bàn (“Push your pen across the desk”), đặt vào vai Aristotle (slide 6, 4 phút); chiếu hình máng Galilei, yêu cầu mô tả theo 3 bước (slide 7, 7 phút); nếu có mạng: dự đoán rồi chạy mô phỏng và chiếu video (slide 8, 6 phút, phần thêm).",
      "en": "T greets the class and reads the objectives, digital skills and AI (slides 1–3, 4 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T tells the story of the Voyager probes (slide 5) and asks: “What keeps it moving?”. T asks Ss to push their pens across the desk and imagine they are Aristotle (slide 6, 4 minutes); T shows Galileo's two ramps and asks Ss to describe the experiment in 3 steps (slide 7, 7 minutes); with Internet, Ss make a prediction, then T runs the simulation and plays the video (slide 8, 6 minutes, extra).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 14: Newton's first law.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 14: Định luật 1 Newton."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Voyager's engines do not push it all the time. What keeps it moving?",
        "Động cơ tàu Voyager không đẩy liên tục. Điều gì giữ cho tàu chuyển động?"
       ],
       [
        "Push your pen across the desk and watch it. Why does it stop?",
        "Đẩy chiếc bút trượt trên bàn và quan sát. Vì sao nó dừng lại?"
       ],
       [
        "Imagine you are Aristotle. Do we need a force to keep it moving?",
        "Hãy tưởng tượng em là Aristotle. Có cần lực để giữ cho nó chuyển động không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp 1 phút (“Discuss with your partner for one minute”), bấm chọn đáp án. Học sinh làm thí nghiệm nhanh, trả lời câu hỏi trên slide; thảo luận nhóm đôi về máng 2 nằm ngang; ghi dự đoán trước khi xem mô phỏng.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss in pairs for 1 minute and choose an answer. Ss do the quick experiment and answer the question on the slide; they discuss in pairs what happens when the second ramp is horizontal; they write a prediction before watching the simulation.",
      "noi": [
       [
        "Listen and repeat: inertia, tendency, resist.",
        "Nghe và nhắc lại: inertia, tendency, resist."
       ],
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn bên cạnh trong một phút."
       ],
       [
        "What happens if the second ramp is horizontal and there is no friction?",
        "Điều gì xảy ra nếu máng 2 nằm ngang và không có ma sát?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh nêu ý kiến; GV ghi lên góc bảng, chưa kết luận. Học sinh mô tả thí nghiệm Galilei bằng câu tiếng Anh ngắn; lớp so sánh dự đoán với mô phỏng.",
      "en": "Some Ss share their ideas; T writes them in a corner of the board without concluding yet. Ss describe Galileo's experiment in short English sentences; the class compares their predictions with the simulation.",
      "noi": [
       [
        "What do you think? Any other ideas?",
        "Các em nghĩ sao? Còn ý kiến nào khác không?"
       ],
       [
        "Can you describe the experiment in three steps? First, … Then, … Finally, …",
        "Em mô tả thí nghiệm theo ba bước nhé: Đầu tiên… Sau đó… Cuối cùng…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV: “Cuối tiết 1 chúng ta sẽ quay lại câu hỏi này” – dẫn vào mục I. Lực và chuyển động. GV chốt: không cần lực để duy trì chuyển động; ma sát làm vật chuyển động chậm dần rồi dừng. Thiếu giờ thì bỏ slide 8.",
      "en": "T says: “We will come back to this question at the end of period 1” – and leads in to Part I. Force and motion. T concludes: no force is needed to maintain motion; friction makes an object slow down and stop. If time is short, skip slide 8.",
      "noi": [
       [
        "We will come back to this question at the end of the period.",
        "Cuối tiết chúng ta sẽ quay lại câu hỏi này."
       ],
       [
        "No force is needed to maintain motion. Friction makes things stop.",
        "Không cần lực để duy trì chuyển động. Ma sát làm vật dừng lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thí nghiệm của Galilei. Định luật 1 Newton (14 phút)",
     "en": "Activity 2.1. Galileo's experiment. Newton's first law (14 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: experimental method, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu quan niệm của Aristotle và chỉ ra chỗ sai; mô tả thí nghiệm lí tưởng của Galilei, rút ra: không cần lực để duy trì chuyển động, ma sát làm vật dừng lại. Phát biểu định luật 1 Newton; nêu ý nghĩa: lực là nguyên nhân làm thay đổi vận tốc; giải thích vì sao vật chịu lực cân bằng thì đứng yên hoặc chuyển động thẳng đều.",
     "en": "Describe Aristotle's idea and its mistake; describe Galileo's ideal experiment; conclude that no force is needed to keep motion. State Newton's first law; explain that a force changes velocity; explain why an object under balanced forces stays at rest or moves at constant velocity."
    },
    "noiDung": {
     "vi": "Đẩy bút trên bàn; quan niệm Aristotle; thí nghiệm hai máng nghiêng; slide thêm: mô phỏng PhET (ma sát None) và video máng nghiêng thật. Phát biểu định luật (SGK); quả cầu treo, vật trượt trên băng; ví dụ ô tô 2 000 N, quả cầu 0,5 kg; máy bay bay thẳng đều.",
     "en": "Pushing a pen; Aristotle's idea; the two-ramp experiment; extra: PhET with no friction and a real ramp video. The law (textbook wording); a hanging ball, a puck on ice; the 2 000 N car and the 0.5 kg ball; a plane at constant velocity."
    },
    "sanPham": {
     "vi": "Câu trả lời “ma sát làm sách dừng”; mô tả 3 bước thí nghiệm Galilei; dự đoán được mô phỏng xác nhận. Định luật chép trong vở; F_c = 2 000 N; hợp lực 500 N; T = 5 N; trả lời được câu hỏi tàu Voyager.",
     "en": "“Friction stops the book”; the three steps of Galileo's experiment; a prediction checked by the simulation. The law in notebooks; resistance 2 000 N; net force 500 N; T = 5 N; an answer to the Voyager question."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh đẩy bút trên bàn (“Push your pen across the desk”), đặt vào vai Aristotle (slide 6, 4 phút); chiếu hình máng Galilei, yêu cầu mô tả theo 3 bước (slide 7, 7 phút); nếu có mạng: dự đoán rồi chạy mô phỏng và chiếu video (slide 8, 6 phút, phần thêm). GV giới thiệu Newton và cuốn Principia, yêu cầu chép, đọc to định luật (slide 9, 6 phút); giao vẽ lực lên quả cầu treo (slide 10, 6 phút); giao ví dụ theo cặp: “One does Example 1, the other does Example 2” (slide 11, 7 phút).",
      "en": "T asks Ss to push their pens across the desk and imagine they are Aristotle (slide 6, 4 minutes); T shows Galileo's two ramps and asks Ss to describe the experiment in 3 steps (slide 7, 7 minutes); with Internet, Ss make a prediction, then T runs the simulation and plays the video (slide 8, 6 minutes, extra). T introduces Newton and the Principia and asks Ss to copy the law and read it aloud (slide 9, 6 minutes); T asks Ss to draw the forces on a hanging ball (slide 10, 6 minutes); T gives the examples to pairs: one does Example 1, the other does Example 2 (slide 11, 7 minutes).",
      "noi": [
       [
        "Push your pen across the desk and watch it. Why does it stop?",
        "Đẩy chiếc bút trượt trên bàn và quan sát. Vì sao nó dừng lại?"
       ],
       [
        "Imagine you are Aristotle. Do we need a force to keep it moving?",
        "Hãy tưởng tượng em là Aristotle. Có cần lực để giữ cho nó chuyển động không?"
       ],
       [
        "Copy the law into your notebook and read it aloud.",
        "Chép định luật vào vở và đọc to."
       ],
       [
        "Work in pairs. One does Example 1, the other does Example 2.",
        "Làm theo cặp. Một bạn làm Ví dụ 1, bạn kia làm Ví dụ 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm thí nghiệm nhanh, trả lời câu hỏi trên slide; thảo luận nhóm đôi về máng 2 nằm ngang; ghi dự đoán trước khi xem mô phỏng. Học sinh nói lại định luật bằng tiếng Anh với bạn; vẽ lực; giải ví dụ bằng máy tính cầm tay.",
      "en": "Ss do the quick experiment and answer the question on the slide; they discuss in pairs what happens when the second ramp is horizontal; they write a prediction before watching the simulation. Ss say the law in English to their partner; they draw the forces; they solve the examples with a calculator.",
      "noi": [
       [
        "What happens if the second ramp is horizontal and there is no friction?",
        "Điều gì xảy ra nếu máng 2 nằm ngang và không có ma sát?"
       ],
       [
        "Say Newton's first law to your partner in English.",
        "Nói định luật 1 Newton cho bạn nghe bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh mô tả thí nghiệm Galilei bằng câu tiếng Anh ngắn; lớp so sánh dự đoán với mô phỏng. Hai học sinh lên bảng trình bày ví dụ 1, 2; lớp bấm chọn đáp án câu máy bay.",
      "en": "Ss describe Galileo's experiment in short English sentences; the class compares their predictions with the simulation. Two Ss present Examples 1 and 2 on the board; the class chooses the answer to the plane question.",
      "noi": [
       [
        "Can you describe the experiment in three steps? First, … Then, … Finally, …",
        "Em mô tả thí nghiệm theo ba bước nhé: Đầu tiên… Sau đó… Cuối cùng…"
       ],
       [
        "Come to the board and show your solution, please.",
        "Em lên bảng trình bày lời giải nhé."
       ],
       [
        "Do you agree? Why or why not?",
        "Các em có đồng ý không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: không cần lực để duy trì chuyển động; ma sát làm vật chuyển động chậm dần rồi dừng. Thiếu giờ thì bỏ slide 8. GV chốt: hợp lực bằng 0 ⇔ vận tốc không đổi; lực không phải nguyên nhân duy trì chuyển động. Quay lại câu hỏi Voyager. Giao học thuộc định luật, đọc trước mục III.",
      "en": "T concludes: no force is needed to maintain motion; friction makes an object slow down and stop. If time is short, skip slide 8. T concludes: zero resultant force ⇔ constant velocity; a force is not needed to maintain motion. T comes back to the Voyager question. Homework: learn the law by heart and read Part III.",
      "noi": [
       [
        "No force is needed to maintain motion. Friction makes things stop.",
        "Không cần lực để duy trì chuyển động. Ma sát làm vật dừng lại."
       ],
       [
        "If the resultant force is zero, the velocity does not change.",
        "Nếu hợp lực bằng 0 thì vận tốc không thay đổi."
       ],
       [
        "So what keeps Voyager moving? Nothing – it just keeps its velocity.",
        "Vậy điều gì giữ cho tàu Voyager chuyển động? Không gì cả – tàu chỉ giữ nguyên vận tốc."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Quán tính (12 phút)",
     "en": "Activity 2.2. Inertia (12 min)"
    },
    "slide": [
     12,
     15
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu khái niệm quán tính; làm thí nghiệm minh hoạ quán tính; giải thích hiện tượng hành khách trên xe; dùng mối liên hệ khối lượng – mức quán tính giải thích hiện tượng.",
     "en": "Define inertia; do the inertia experiment; explain what happens to passengers; use the link between mass and inertia."
    },
    "noiDung": {
     "vi": "Khái niệm quán tính, định luật quán tính; thí nghiệm kéo tờ giấy dưới cốc; thí nghiệm xe lăn – vật chắn (SGK); hành khách khi xe tăng tốc, phanh, rẽ; xe đẩy rỗng – đầy, xe tải chở cuộn thép.",
     "en": "Inertia and the law of inertia; the paper-and-cup demo; the cart-and-stopper experiment; passengers when a car speeds up, brakes or turns; trolleys, lorries and steel coils."
    },
    "sanPham": {
     "vi": "Kết quả thí nghiệm nhóm (vật nhỏ văng về phía trước, cách giữ vật); bảng hành khách a–b–c; câu trả lời “xe tải khó dừng hơn”.",
     "en": "Group results (the object flies forwards; how to keep it on); the passenger table; “the lorry is harder to stop”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm kéo tờ giấy (slide 12, 5 phút); chia nhóm 4, phát bộ thí nghiệm xe lăn: “Work in groups of four. Do the experiment twice” (slide 13, 6 phút); chiếu tình huống hành khách (slide 14, 5 phút) và khối lượng – quán tính (slide 15, 4 phút).",
      "en": "T does the quick paper-pull demo (slide 12, 5 minutes); T divides Ss into groups of four and hands out the cart sets: “Work in groups of four. Do the experiment twice” (slide 13, 6 minutes); T shows the passenger situations (slide 14, 5 minutes) and mass and inertia (slide 15, 4 minutes).",
      "noi": [
       [
        "Watch carefully. What happens to the cup when I pull the paper quickly?",
        "Quan sát kĩ. Cái cốc thế nào khi thầy/cô kéo nhanh tờ giấy?"
       ],
       [
        "Work in groups of four. Do the experiment twice.",
        "Làm việc nhóm bốn. Làm thí nghiệm hai lần."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm thí nghiệm, thảo luận vì sao vật văng và cách giữ vật; học sinh “diễn” bằng cơ thể theo lệnh “The bus brakes!”; nêu thêm ví dụ.",
      "en": "Groups do the experiment and discuss why the small object flies off and how to keep it on the cart; Ss act out the situations with their bodies when T says “The bus brakes!”; they give more examples.",
      "noi": [
       [
        "The bus brakes! Which way do you move?",
        "Xe buýt phanh! Các em ngả về phía nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm báo cáo kết quả thí nghiệm; học sinh giải thích từng tình huống bằng một câu tiếng Anh.",
      "en": "Group representatives report their results; Ss explain each situation in one English sentence.",
      "noi": [
       [
        "Use this sentence: “Because of inertia, …”.",
        "Dùng mẫu câu: “Do quán tính, …”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa quán tính, định luật 1 = định luật quán tính; khối lượng càng lớn, mức quán tính càng lớn (Bài 15 sẽ học chính xác).",
      "en": "T finalises the definition of inertia; Newton's first law is the law of inertia; the larger the mass, the greater the inertia (Lesson 15 makes this precise).",
      "noi": [
       [
        "Inertia is the tendency of an object to resist changes in its motion.",
        "Quán tính là xu hướng của vật chống lại sự thay đổi chuyển động."
       ],
       [
        "An object with a larger mass has more inertia.",
        "Vật có khối lượng lớn hơn thì có quán tính lớn hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (7 phút)",
     "en": "Activity 3. Practice (7 min)"
    },
    "slide": [
     16,
     21
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: thẻ A, B, C, D (trả lời nhanh).",
     "en": "Methods: practice. Techniques: A–B–C–D answer cards (quick response)."
    },
    "mucTieu": {
     "vi": "Tìm kiếm, lọc video tin cậy (1.1.NC1b); cộng tác trên Padlet/Google Docs; thiết kế infographic/video tuyên truyền; phân tích vai trò và giới hạn của AI trong phanh tự động, trách nhiệm của con người (NLa, NLb). Vận dụng định luật 1 Newton và khái niệm quán tính giải câu hỏi, bài tập. Hệ thống kiến thức và từ vựng; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Search and filter trusted videos; collaborate on Padlet/Google Docs; design an infographic or video; analyse the role and limits of AI braking and human responsibility. Use Newton's first law and inertia in questions and problems. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Giao dự án nhóm và tiêu chí đánh giá; sơ đồ cảm biến → AI → phanh; tính quãng đường dừng 60 m và 44 m (số liệu giả định). Chọn câu đúng, bài xe trượt 60 N (phần thêm); trò chơi hộp quà bí mật 8 ô. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); phần Ghi nhớ; nhiệm vụ về nhà; lời chào.",
     "en": "The group project and checklist; sensors → AI → brakes; stopping distances 60 m and 44 m (assumed data). Choose the correct statement, the 60 N sledge (extra); the 8-box mystery game. Matching cards; true or false (extra); Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Bài đăng Padlet và infographic/video của nhóm (nộp sau 1 tuần); lời giải 20 m, 4 m, 40 m; ý kiến về trách nhiệm của người lái. Đáp án C và lời giải bài xe trượt; điểm các đội trong trò chơi. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Each group's Padlet post and infographic/video (due in one week); answers 20 m, 4 m, 40 m; views on the driver's responsibility. Answer C and the sledge solution; team scores. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ dự án và tiêu chí (slide 16, 4 phút); chiếu sơ đồ phanh khẩn cấp tự động, giao tính quãng đường: “Speed times reaction time” (slide 17, 5 phút). GV giao câu chọn đúng, làm cá nhân 2 phút (slide 18, nếu còn giờ); tổ chức trò chơi hộp quà 4 đội (slide 19, 5 phút). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 20, 3 phút); đúng/sai nếu còn giờ (slide 21); chiếu tổng kết và phiếu ra lớp (slide 24, 2 phút).",
      "en": "T gives the project task and the checklist (slide 16, 4 minutes); T shows the diagram of automatic emergency braking and asks Ss to calculate the distances: “Speed times reaction time” (slide 17, 5 minutes). T gives the multiple-choice question for individual work, 2 minutes (slide 18, if there is time); T runs the mystery-box game for 4 teams (slide 19, 5 minutes). T runs the card-matching game as a quick vocabulary check (slide 20, 3 minutes); the true-or-false game if there is time (slide 21); T shows the summary and the exit ticket (slide 24, 2 minutes).",
      "noi": [
       [
        "Your group will make an infographic about inertia and road safety.",
        "Nhóm em sẽ làm một infographic về quán tính và an toàn giao thông."
       ],
       [
        "Reaction distance equals speed times reaction time.",
        "Quãng đường phản ứng bằng tốc độ nhân thời gian phản ứng."
       ],
       [
        "Work alone for two minutes, then check with your partner.",
        "Làm cá nhân hai phút rồi đối chiếu với bạn."
       ],
       [
        "Each team chooses a box. Answer in English to get two points.",
        "Mỗi đội chọn một hộp. Trả lời bằng tiếng Anh được hai điểm."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công tìm video, đăng Padlet; học sinh tính quãng đường phản ứng và tổng quãng đường dừng. Học sinh làm cá nhân rồi đối chiếu với bạn; các đội chọn hộp, bàn 20 giây và trả lời. Mỗi đội cử một bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ đúng/sai; học sinh viết phiếu ra lớp.",
      "en": "Groups share out the tasks of finding videos and posting on Padlet; Ss calculate the reaction distance and the total stopping distance. Ss work alone and then check with a partner; the teams choose a box, discuss for 20 seconds and answer. Each team sends one S to match the cards and read the English words aloud; the class holds up true/false cards; Ss write the exit ticket.",
      "noi": [
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có hai mươi giây để bàn với đội."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh đọc kết quả; lớp chọn đáp án câu hỏi dùng điện thoại khi lái. Đội trả lời bằng tiếng Anh được 2 điểm, tiếng Việt 1 điểm. Học sinh trả lời câu hỏi “What is inertia?”; nộp phiếu ra lớp.",
      "en": "Ss read out their results; the class chooses the answer to the question about using a phone while driving. An answer in English scores 2 points, in Vietnamese 1 point. Ss answer the question “What is inertia?” and hand in the exit ticket.",
      "noi": [
       [
        "What is the stopping distance with AI? And without AI?",
        "Quãng đường dừng khi có AI là bao nhiêu? Khi không có AI?"
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ],
       [
        "What is inertia? Use the word “tendency”.",
        "Quán tính là gì? Dùng từ “tendency”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI giúp phanh sớm hơn nhưng không xoá được quán tính; con người giữ quyền kiểm soát và chịu trách nhiệm. Dự án làm ở nhà. GV sửa các hiểu lầm: “vật chuyển động được là nhờ có lực”; “không có lực thì vật dừng ngay”. GV giao hoàn thành dự án infographic, giải thích hiện tượng giũ bụi, xe tải đi chậm; đọc trước Bài 15; chào lớp (slide 25).",
      "en": "T concludes: AI helps a car brake earlier but cannot remove its inertia; people stay in control and remain responsible. The project is done at home. T corrects the common misconceptions: “an object moves only because a force acts on it” and “with no force, an object stops at once”. T asks Ss to finish the infographic project and to explain why dust flies off when we shake clothes and why heavy lorries drive slowly; Ss read Lesson 15 before the next lesson; T says goodbye (slide 25).",
      "noi": [
       [
        "AI can help, but it cannot remove inertia. People are still responsible.",
        "AI có thể giúp, nhưng không xoá được quán tính. Con người vẫn phải chịu trách nhiệm."
       ],
       [
        "Be careful: an object does not need a force to keep moving.",
        "Cẩn thận: vật không cần lực để tiếp tục chuyển động."
       ],
       [
        "Finish your infographic and read Lesson 15. Goodbye, class!",
        "Hoàn thành infographic và đọc trước Bài 15. Chào cả lớp!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: quán tính và an toàn giao thông (6 phút)",
     "en": "Activity 4. Application: inertia and road safety (6 min)"
    },
    "slide": [
     22,
     25
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Giải thích các ứng dụng của quán tính; đề xuất biện pháp phòng tránh tai nạn giao thông do quán tính (thắt dây an toàn, giữ khoảng cách). Hệ thống kiến thức và từ vựng; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Explain uses of inertia; suggest ways to prevent road accidents caused by inertia. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Tra đầu búa, giũ bụi, chạy lấy đà; dây an toàn, khoảng cách an toàn, chằng buộc hàng, mũ bảo hiểm, tay vịn. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); phần Ghi nhớ; nhiệm vụ về nhà; lời chào.",
     "en": "Fixing a hammer head, shaking dust off, a run-up; seat belts, safe distance, tying down loads, helmets, handrails. Matching cards; true or false (extra); Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Lựa chọn “đập cán búa” có giải thích; danh sách 3 quy tắc an toàn của nhóm. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "“Hit the handle” with a reason; each group's list of three safety rules. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu câu hỏi tra đầu búa (slide 22, 3 phút): “Choose a or b and explain”; giao nhóm lập danh sách quy tắc an toàn (slide 23, 3 phút). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 20, 3 phút); đúng/sai nếu còn giờ (slide 21); chiếu tổng kết và phiếu ra lớp (slide 24, 2 phút).",
      "en": "T asks the hammer-head question (slide 22, 3 minutes): “Choose a or b and explain”; T asks groups to write a list of safety rules (slide 23, 3 minutes). T runs the card-matching game as a quick vocabulary check (slide 20, 3 minutes); the true-or-false game if there is time (slide 21); T shows the summary and the exit ticket (slide 24, 2 minutes).",
      "noi": [
       [
        "Choose a or b and explain your choice.",
        "Chọn a hoặc b và giải thích."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, chọn đáp án; nhóm viết 3 quy tắc vào giấy nháp. Mỗi đội cử một bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ đúng/sai; học sinh viết phiếu ra lớp.",
      "en": "Ss discuss in pairs and choose an answer; groups write 3 rules on scrap paper. Each team sends one S to match the cards and read the English words aloud; the class holds up true/false cards; Ss write the exit ticket.",
      "noi": [
       [
        "Write three safety rules. You have three minutes.",
        "Viết ba quy tắc an toàn. Các em có ba phút."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích bằng quán tính; một nhóm đọc danh sách quy tắc. Học sinh trả lời câu hỏi “What is inertia?”; nộp phiếu ra lớp.",
      "en": "Ss explain using inertia; one group reads out its list of rules. Ss answer the question “What is inertia?” and hand in the exit ticket.",
      "noi": [
       [
        "Can you read your rules to the class?",
        "Nhóm em đọc các quy tắc cho cả lớp nghe nhé?"
       ],
       [
        "What is inertia? Use the word “tendency”.",
        "Quán tính là gì? Dùng từ “tendency”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhấn mạnh giáo dục an toàn giao thông: luôn thắt dây an toàn, giữ khoảng cách, không phóng nhanh, không phanh gấp. GV giao hoàn thành dự án infographic, giải thích hiện tượng giũ bụi, xe tải đi chậm; đọc trước Bài 15; chào lớp (slide 25).",
      "en": "T stresses road safety: always wear a seat belt, keep a safe distance, do not speed and do not brake suddenly. T asks Ss to finish the infographic project and to explain why dust flies off when we shake clothes and why heavy lorries drive slowly; Ss read Lesson 15 before the next lesson; T says goodbye (slide 25).",
      "noi": [
       [
        "Always wear your seat belt and keep a safe distance.",
        "Luôn thắt dây an toàn và giữ khoảng cách an toàn."
       ],
       [
        "Finish your infographic and read Lesson 15. Goodbye, class!",
        "Hoàn thành infographic và đọc trước Bài 15. Chào cả lớp!"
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
    "vi": "Bài 14. Định luật 1 Newton",
    "en": "Lesson 14. Newton's first law"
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
      "vi": "Thời lượng: 1 tiết · Tuần 12, 13 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Weeks 12 and 13 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 14: Newton's first law.",
     "Hôm nay chúng ta học Bài 14: Định luật 1 Newton."
    ],
    [
     "Do we need a force to keep something moving? Let's find out.",
     "Có cần lực để giữ cho một vật tiếp tục chuyển động không? Cùng tìm hiểu nhé."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 14, please.",
     "Các em mở sách đến Bài 14."
    ],
    [
     "Take out your notebooks.",
     "Các em lấy vở ra."
    ]
   ],
   "tu": [
    [
     "dynamics",
     "/daɪˈnæmɪks/",
     "động lực học"
    ],
    [
     "law",
     "/lɔː/",
     "định luật"
    ],
    [
     "force",
     "/fɔːs/",
     "lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết theo KHBD của tổ; tiết và hoạt động của từng slide ghi ở dòng đầu slide (Tiết k · HĐ…). PowerPoint 83 MB trong danh sách chưa đọc được; tiến trình theo tệp “Bai 14 - Dinh luat I Newton.pptx” của thầy và SGK."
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
       "vi": "Phát biểu được định luật 1 Newton (định luật quán tính).",
       "en": "State Newton's first law (the law of inertia)."
      },
      {
       "vi": "Nêu được ý nghĩa của định luật: vật luôn có xu hướng duy trì trạng thái đứng yên hoặc chuyển động ban đầu.",
       "en": "Explain what the law means: an object always tends to keep its state of rest or motion."
      },
      {
       "vi": "Hiểu khái niệm quán tính; lấy được ví dụ về quán tính trong đời sống.",
       "en": "Understand inertia and give everyday examples of it."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải thích vì sao vật chịu các lực cân bằng thì đứng yên hoặc chuyển động thẳng đều; dùng mối liên hệ khối lượng – mức quán tính để giải thích hiện tượng (vật nặng khó thay đổi vận tốc hơn); đề xuất biện pháp phòng tránh tai nạn giao thông do quán tính (thắt dây an toàn, giữ khoảng cách).",
      "en": "**Skills**: explain why an object under balanced forces stays at rest or moves at constant velocity; use the link between mass and inertia (a heavy object is harder to speed up or slow down); suggest ways to prevent road accidents caused by inertia (seat belts, safe distance)."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú tìm hiểu quy luật chuyển động quanh mình; tư duy logic, liên hệ lí thuyết với kĩ thuật và đời sống.",
      "en": "**Attitudes**: be curious about how things move; think logically and link theory to technology and daily life."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn Newton's first law and a new idea: inertia.",
     "Chúng ta học định luật 1 Newton và một khái niệm mới: quán tính."
    ],
    [
     "We will also learn how inertia is linked to road safety.",
     "Chúng ta cũng tìm hiểu quán tính liên quan thế nào đến an toàn giao thông."
    ]
   ],
   "hoiGV": [
    [
     "Why do we wear seat belts in a car? Make a guess.",
     "Vì sao phải thắt dây an toàn khi ngồi ô tô? Em thử đoán.",
     "To stop us from moving forward when the car stops suddenly – we will explain it with inertia (quán tính)."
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
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ],
    [
     "state of rest",
     "/steɪt əv rest/",
     "trạng thái đứng yên"
    ],
    [
     "road safety",
     "/rəʊd ˈseɪfti/",
     "an toàn giao thông"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Áp dụng được kỹ thuật tìm kiếm để lấy được dữ liệu, thông tin và nội dung trong môi trường số. Cụ thể trong bài: HS chọn từ khoá, tìm 2 nguồn minh hoạ quán tính trong giao thông, thể thao (Hoạt động 4, làm tại nhà). Minh chứng: đoạn giải thích có ghi từ khoá, nguồn.",
         "en": "Apply search techniques to get data, information and content in digital environments."
        }
       ],
       [
        {
         "vi": "AI · NLa",
         "en": "AI · NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống phanh tự động (tích hợp AI) đến an toàn; AI ra quyết định dựa trên dữ liệu cảm biến chuyển động.",
         "en": "Analyse how automatic braking systems (with AI) affect safety; the AI decides using data from motion sensors."
        }
       ],
       [
        {
         "vi": "NLb",
         "en": "NLb"
        },
        {
         "vi": "Trách nhiệm của con người khi vận hành, thiết kế hệ thống tự hành; không phó mặc hoàn toàn cho công nghệ.",
         "en": "People stay responsible when they drive or design self-driving systems; never leave everything to technology."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use digital tools and learn about AI in cars.",
     "Trong bài này, chúng ta còn dùng công cụ số và tìm hiểu AI trên ô tô."
    ],
    [
     "AI can help a car brake earlier. But people must stay in control.",
     "AI có thể giúp xe phanh sớm hơn. Nhưng con người phải luôn giữ quyền kiểm soát."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever used Padlet or Google Docs to work in a group?",
     "Em đã từng dùng Padlet hoặc Google Docs để làm việc nhóm chưa?",
     "Yes/No – free answer (học sinh tự trả lời)."
    ]
   ],
   "tu": [
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "responsibility",
     "/rɪˌspɒnsəˈbɪləti/",
     "trách nhiệm"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 1.1.NC1b (bảng chỉ ghi mã này). Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLa, NLb). Các năng lực này được thực hiện ở slide 16 (dự án nhóm: tìm video, Padlet/Google Docs, infographic) và slide 17 (phanh khẩn cấp tự động, trách nhiệm của con người)."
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
        "Newton's first law",
        "Định luật 1 Newton",
        "According to Newton's first law, an object remains at rest or continues to move with constant velocity unless acted upon by a resultant force."
       ],
       [
        "inertia",
        "quán tính",
        "Because of inertia, the passengers move forwards when the bus stops suddenly."
       ],
       [
        "state of rest",
        "trạng thái đứng yên",
        "A book on a table remains in a state of rest because the resultant force acting on it is zero."
       ],
       [
        "tendency",
        "xu hướng",
        "The natural tendency of objects to resist a change in their state of rest or of uniform motion is called inertia."
       ],
       [
        "law of inertia",
        "định luật quán tính",
        "Newton's first law is often called the law of inertia because it describes an object's resistance to changes in its motion."
       ],
       [
        "resist",
        "chống lại",
        "An object with a larger mass resists changes in its motion more strongly than an object with a smaller mass."
       ],
       [
        "to maintain motion",
        "duy trì chuyển động",
        "No force is needed to maintain motion at constant velocity; a force is only needed to change the velocity of an object."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Do quán tính, hành khách có xu hướng tiếp tục chuyển động về phía trước.”",
       "en": "Useful language: “Because of inertia, the passenger tends to keep moving forwards.”"
      },
      {
       "vi": "Mẫu câu: “Nếu hợp lực tác dụng lên vật bằng 0 thì vật tiếp tục đứng yên hoặc chuyển động thẳng đều.”",
       "en": "Useful language: “If the resultant force on an object is zero, it remains at rest or moves at constant velocity.”"
      },
      {
       "vi": "Mẫu câu: “Vật có khối lượng lớn hơn chống lại sự thay đổi chuyển động mạnh hơn.”",
       "en": "Useful language: “An object with a larger mass resists changes in its motion more strongly.”"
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
     "Listen and repeat: inertia, tendency, resist.",
     "Nghe và nhắc lại: inertia, tendency, resist."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “quán tính”?",
     "Từ nào có nghĩa là “quán tính”?",
     "Inertia."
    ],
    [
     "A book is lying on a table. Is it in a state of rest or in motion?",
     "Quyển sách nằm trên bàn đang ở trạng thái đứng yên hay chuyển động?",
     "It is in a state of rest (trạng thái đứng yên)."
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
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ],
    [
     "tendency",
     "/ˈtendənsi/",
     "xu hướng"
    ],
    [
     "resist",
     "/rɪˈzɪst/",
     "chống lại"
    ],
    [
     "maintain",
     "/meɪnˈteɪn/",
     "duy trì"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (inertia, tendency, resist); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết (cả tiết 2); cuối bài kiểm tra nhanh 5 từ (inertia, state of rest, law of inertia, tendency, resist) bằng trò chơi ghép thẻ (slide 20). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu dùng “resultant force”, bài giảng dùng “net force” – cùng nghĩa là hợp lực, nên nói cho học sinh biết. Từ khoá lấy đúng bảng từ vựng Lesson 9 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Có cần lực để duy trì chuyển động không?",
    "en": "Period 1 · Activity 1. Warm-up: do we need a force to keep something moving?"
   },
   "tieu": {
    "vi": "Tàu Voyager bay mãi nhờ đâu?",
    "en": "What keeps Voyager moving?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai tàu thăm dò Voyager được phóng lên năm 1977 từ Florida (Mỹ) để thăm dò các hành tinh ở xa Trái Đất. Ngày nay cả hai đã bay ra khỏi vùng chịu ảnh hưởng của gió Mặt Trời và vẫn tiếp tục bay ra xa, dù động cơ không đẩy tàu liên tục.",
      "en": "The two Voyager space probes were launched in 1977 from Florida (USA) to explore distant planets. Today both have left the region of the solar wind and they keep flying away, although their engines do not push them all the time."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo em, vì sao tàu vẫn tiếp tục chuyển động mà không cần động cơ đẩy liên tục?",
       "en": "Why does the probe keep moving without a constant push from its engines?"
      },
      "chon": [
       {
        "vi": "Trong vũ trụ gần như không có lực cản, tàu tự giữ chuyển động của nó",
        "en": "There is almost no drag in space, so the probe keeps its motion by itself"
       },
       {
        "vi": "Vì có một lực đẩy bí ẩn trong vũ trụ",
        "en": "A mysterious force in space pushes it"
       },
       {
        "vi": "Vì vật chuyển động luôn cần lực để duy trì chuyển động",
        "en": "Because a moving object always needs a force to keep moving"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không cần lực để duy trì chuyển động. Hôm nay ta sẽ học vì sao: định luật 1 Newton và quán tính.",
       "en": "No force is needed to keep an object moving. Today we learn why: Newton's first law and inertia."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at this story. Voyager was launched in 1977.",
     "Hãy xem câu chuyện này. Tàu Voyager được phóng năm 1977."
    ],
    [
     "Its engines do not push it all the time, but it is still flying away from the Sun.",
     "Động cơ không đẩy tàu liên tục, nhưng tàu vẫn đang bay ra xa Mặt Trời."
    ],
    [
     "What keeps it moving? Discuss with your partner.",
     "Điều gì giữ cho tàu chuyển động? Thảo luận với bạn bên cạnh."
    ]
   ],
   "hoiGV": [
    [
     "On Earth, a ball rolling on the floor stops. Why?",
     "Trên Trái Đất, quả bóng lăn trên sàn sẽ dừng lại. Vì sao?",
     "Because of friction and air resistance (vì ma sát và lực cản không khí)."
    ],
    [
     "Is there friction in space?",
     "Trong vũ trụ có ma sát không?",
     "Almost none (gần như không)."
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
     "space probe",
     "/speɪs prəʊb/",
     "tàu thăm dò vũ trụ"
    ],
    [
     "launch",
     "/lɔːntʃ/",
     "phóng (tàu)"
    ],
    [
     "drag",
     "/dræɡ/",
     "lực cản"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (tệp “Bai 14 - Dinh luat I Newton.pptx”), slide “Khởi động” về tàu Voyager. Không cần đáp án đúng ngay; ghi các ý kiến lên bảng, cuối tiết 1 quay lại giải thích bằng định luật 1 Newton. Lưu ý: ở xa, lực hút của Mặt Trời rất nhỏ nhưng vẫn có; câu hỏi chỉ nhằm gợi ý “không cần lực để duy trì chuyển động”. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút) ngay trước khởi động; tiết 1 từ 38 lên 42 phút (vẫn ≤ 45) nên không phải rút phút slide nào."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Có cần lực để duy trì chuyển động không?",
    "en": "Period 1 · Activity 1. Warm-up: do we need a force to keep something moving?"
   },
   "tieu": {
    "vi": "Có cần lực để duy trì chuyển động không?",
    "en": "Do we need a force to keep something moving?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một quyển sách nằm yên trên mặt bàn. Ta phải đẩy thì nó mới dịch chuyển; ngừng đẩy thì nó dừng lại.",
      "en": "A book is at rest on a table. We must push it to make it move; when we stop pushing, it stops."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Quan niệm của Aristotle** (384 – 322 TCN): muốn duy trì chuyển động của một vật thì phải có lực tác dụng lên nó; hết lực, vật dừng lại.",
       "en": "**Aristotle's idea** (384 – 322 BC): to keep an object moving, a force must act on it; with no force, it stops."
      },
      {
       "vi": "Quan niệm này có vẻ đúng với kinh nghiệm hằng ngày vì khi đó người ta chưa biết đến **ma sát**.",
       "en": "This idea seems right in daily life because people did not know about **friction** then."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đẩy quyển sách rồi buông tay, sách trượt chậm dần rồi dừng. Nguyên nhân làm sách dừng lại là gì?",
       "en": "You push a book and let go. It slows down and stops. What makes it stop?"
      },
      "chon": [
       {
        "vi": "Lực ma sát của mặt bàn",
        "en": "Friction from the table"
       },
       {
        "vi": "Không còn lực đẩy của tay",
        "en": "There is no push from the hand"
       },
       {
        "vi": "Trọng lực của sách",
        "en": "The weight of the book"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ma sát cản trở chuyển động và làm sách chậm dần. Nếu không có ma sát, sách sẽ không tự dừng.",
       "en": "Friction acts against the motion and slows the book down. Without friction, the book would not stop by itself."
      }
     }
    }
   ],
   "giang": [
    [
     "Imagine you live in the time of Aristotle. Nobody knows about friction.",
     "Hãy tưởng tượng em sống ở thời Aristotle. Chưa ai biết đến ma sát."
    ],
    [
     "You push a book, it moves. You stop pushing, it stops.",
     "Em đẩy quyển sách, nó chuyển động. Em ngừng đẩy, nó dừng lại."
    ],
    [
     "So Aristotle said: no force, no motion. Was he right?",
     "Vì vậy Aristotle cho rằng: không có lực thì không có chuyển động. Ông ấy đúng không?"
    ]
   ],
   "hoiGV": [
    [
     "If you were Aristotle, how would you answer the question on the slide?",
     "Nếu em là Aristotle, em sẽ trả lời câu hỏi trên slide thế nào?",
     "A force is needed to keep the motion (cần lực để duy trì chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Push your pen across the desk and watch it.",
     "Đẩy chiếc bút trượt trên bàn và quan sát."
    ]
   ],
   "tu": [
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "philosopher",
     "/fəˈlɒsəfə(r)/",
     "nhà triết học"
    ],
    [
     "keep moving",
     "/kiːp ˈmuːvɪŋ/",
     "tiếp tục chuyển động"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “I. Lực và chuyển động” (quyển sách trên bàn; đặt mình vào thời Aristotle 384–322 TCN). Cho học sinh làm ngay: đẩy bút trên bàn → trực giác giống Aristotle; câu hỏi trắc nghiệm dẫn tới vai trò của ma sát."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm của Galilei. Định luật 1 Newton",
    "en": "Period 1 · Activity 2.1. Galileo's experiment. Newton's first law"
   },
   "tieu": {
    "vi": "Thí nghiệm của Galilei",
    "en": "Galileo's experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b14-thi-nghiem-galilei.svg",
        "w": 520,
        "h": 400,
        "alt": "Thí nghiệm hai máng nghiêng của Galilei",
        "chu": {
         "vi": "Thí nghiệm lí tưởng của Galilei với hai máng nghiêng.",
         "en": "Galileo's ideal experiment with two ramps."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Thả bi lăn xuống máng 1 → bi lăn lên máng 2 đến độ cao **thấp hơn một chút** so với ban đầu (do ma sát).",
          "en": "Release a ball on ramp 1 → it rolls up ramp 2 to a height **a little lower** than the start (because of friction)."
         },
         {
          "vi": "Giảm độ nghiêng của máng 2 → bi lăn được **xa hơn** trên máng 2.",
          "en": "Make ramp 2 less steep → the ball rolls **further** along ramp 2."
         },
         {
          "vi": "Galilei tiên đoán: không có ma sát và máng 2 **nằm ngang** → bi lăn **mãi mãi với vận tốc không đổi**.",
          "en": "Galileo predicted: with no friction and ramp 2 **horizontal**, the ball rolls **for ever at constant velocity**."
         }
        ],
        "so": true
       },
       {
        "ghiNho": [
         {
          "vi": "Không cần lực để duy trì chuyển động. Ma sát làm vật chậm dần rồi dừng.",
          "en": "No force is needed to keep an object moving. Friction slows it down and stops it."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao bi không lên được đúng độ cao ban đầu trên máng 2?",
       "en": "Why does the ball not reach exactly its starting height on ramp 2?"
      },
      "chon": [
       {
        "vi": "Vì có ma sát",
        "en": "Because of friction"
       },
       {
        "vi": "Vì máng 2 quá dốc",
        "en": "Because ramp 2 is too steep"
       },
       {
        "vi": "Vì bi quá nặng",
        "en": "Because the ball is too heavy"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Galilei cho rằng ma sát làm bi mất một phần chuyển động, nên bi lên thấp hơn độ cao ban đầu.",
       "en": "Galileo said friction takes away part of the motion, so the ball rises a little lower."
      }
     }
    }
   ],
   "giang": [
    [
     "Galileo used two smooth ramps and a ball.",
     "Galilei dùng hai máng nghiêng trơn và một hòn bi."
    ],
    [
     "The less steep the second ramp, the further the ball rolls.",
     "Máng thứ hai càng thoải, bi lăn càng xa."
    ],
    [
     "If the second ramp is flat and there is no friction, the ball never stops.",
     "Nếu máng thứ hai nằm ngang và không có ma sát, bi không bao giờ dừng."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the ball when ramp 2 becomes flat?",
     "Bi sẽ thế nào khi máng 2 nằm ngang?",
     "It rolls for ever at constant velocity (lăn mãi với vận tốc không đổi)."
    ],
    [
     "Can we remove friction completely in real life?",
     "Trong thực tế có loại bỏ hoàn toàn ma sát được không?",
     "No – that is why it is an ideal experiment (không, nên gọi là thí nghiệm lí tưởng)."
    ]
   ],
   "lenh": [
    [
     "Look at the picture and describe it in three steps.",
     "Nhìn hình và mô tả theo ba bước."
    ]
   ],
   "tu": [
    [
     "ramp",
     "/ræmp/",
     "máng nghiêng"
    ],
    [
     "ideal experiment",
     "/aɪˈdiːəl ɪkˈsperɪmənt/",
     "thí nghiệm lí tưởng"
    ],
    [
     "constant velocity",
     "/ˈkɒnstənt vəˈlɒsəti/",
     "vận tốc không đổi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Galilei bố trí thí nghiệm như Hình” (Galilei 1564–1642; bi lên máng 2 thấp hơn độ cao ban đầu vì ma sát; máng 2 nằm ngang → lăn mãi). Hình dùng lại từ trang bài học (vẽ trường hợp lí tưởng không ma sát: bi lên đúng độ cao h) – nói rõ cho học sinh sự khác nhau giữa thực tế và lí tưởng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm của Galilei. Định luật 1 Newton",
    "en": "Period 1 · Activity 2.1. Galileo's experiment. Newton's first law"
   },
   "tieu": {
    "vi": "Kiểm chứng ý tưởng của Galilei: mô phỏng và thí nghiệm thật",
    "en": "Test Galileo's idea: a simulation and a real experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Hai máng nghiêng của Galilei (Góc Lý Tin)",
          "en": "Galileo's two ramps (Góc Lý Tin)"
         },
         "url": "../mo-phong/vl10-galileo.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "31/12/2026: tệp mo-phong/vl10-galileo.html có trong kho, có trong mục Mô phỏng; thầy chọn gắn vào slide này",
         "ds": [
          {
           "vi": "Thả bi trên mặt cát, khăn vải rồi mặt nhẵn: bi lên máng phải gần độ cao h hơn khi ma sát giảm.",
           "en": "Release the ball on sand, cloth, then a smooth surface: with less friction it rises closer to height h."
          },
          {
           "vi": "Giảm góc α về 0° (máng nằm ngang): bi lăn xa mãi, không cần lực để duy trì chuyển động.",
           "en": "Lower α to 0° (a flat ramp): the ball keeps rolling, no force is needed to keep it moving."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lực và chuyển động: 8 tình huống ΣF = ma (Góc Lý Tin)",
          "en": "Forces and motion: 8 situations with ΣF = ma (Góc Lý Tin)"
         },
         "url": "../mo-phong/vl10-luc-chuyen-dong.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "26/12/2026: tệp mo-phong/vl10-luc-chuyen-dong.html có trong kho, đã có trong mục Mô phỏng",
         "ds": [
          {
           "vi": "GV bấm ▶ Mở ngay trên slide, cho HS dự đoán trước khi thay đổi từng đại lượng.",
           "en": "T opens the simulation on the slide; Ss predict before each change."
          },
          {
           "vi": "HS nêu nhận xét và đối chiếu với kiến thức vừa học.",
           "en": "Ss describe what they see and compare it with what they have just learnt."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm thật: máng nghiêng Galilei và quán tính",
          "en": "Real experiment: Galileo's ramp and inertia"
         },
         "yt": "0xheym1tmeM",
         "nguon": "YouTube – kênh Bill McLay, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Galileo Ramp and Inertia”, tác giả “Bill McLay”",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: máng thứ hai càng thoải thì bi lăn được xa hơn hay gần hơn?",
           "en": "Ask before watching: the less steep the second ramp, does the ball roll further or less far?"
          },
          {
           "vi": "Kết luận: nếu không có ma sát và máng nằm ngang, bi sẽ lăn mãi – không cần lực để duy trì chuyển động.",
           "en": "Conclude: with no friction and a flat ramp, the ball would roll for ever – no force is needed to keep it moving."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm thật: máng nghiêng Galilei và quán tính",
          "en": "Góc Lý Tin Real experiments: Real experiment: Galileo's ramp and inertia"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/0xheym1tmeM",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video 0xheym1tmeM có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's test Galileo's idea. Release the ball, then make the surface smoother.",
     "Cùng kiểm chứng ý tưởng của Galilei. Thả bi, rồi làm mặt máng nhẵn dần."
    ],
    [
     "Now make the right ramp flat. Where does the ball stop?",
     "Bây giờ đặt máng phải nằm ngang. Bi dừng ở đâu?"
    ],
    [
     "First, I set the friction to none. I push the crate, then I stop pushing.",
     "Trước tiên, thầy/cô đặt ma sát bằng không. Thầy/cô đẩy thùng hàng, rồi ngừng đẩy."
    ],
    [
     "Open the simulation on the slide. Predict first, then change one quantity at a time.",
     "Mở mô phỏng ngay trên slide. Dự đoán trước, rồi thay đổi từng đại lượng một."
    ],
    [
     "Look at the speed. It does not change. No force is needed to keep it moving.",
     "Nhìn tốc độ. Nó không thay đổi. Không cần lực để duy trì chuyển động."
    ],
    [
     "Now watch a real ramp. Compare it with Galileo's picture.",
     "Bây giờ xem một máng nghiêng thật. So sánh với hình của Galilei."
    ]
   ],
   "hoiGV": [
    [
     "With no friction, what happens when we stop pushing?",
     "Không có ma sát, khi ngừng đẩy thì thùng thế nào?",
     "It keeps moving at the same speed (tiếp tục chuyển động với tốc độ không đổi)."
    ],
    [
     "With friction, why does the crate stop?",
     "Có ma sát, vì sao thùng dừng lại?",
     "Friction is the only horizontal force, so the net force is not zero (ma sát là lực duy nhất theo phương ngang, hợp lực khác 0)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the speedometer in the simulation.",
     "Quan sát đồng hồ tốc độ trong mô phỏng."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "crate",
     "/kreɪt/",
     "thùng hàng"
    ],
    [
     "applied force",
     "/əˈplaɪd fɔːs/",
     "lực tác dụng (lực đẩy)"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ]
   ],
   "meo": "Slide thêm: kiểm chứng thí nghiệm lí tưởng của Galilei (slide 7) trước khi phát biểu định luật 1. Cần mạng: bấm “▶ Mở ngay trên slide”. Mô phỏng Góc Lý Tin nhúng được; video tiếng Anh, không phải video SGK – thầy/cô xem trước để chọn đoạn (chỉ kiểm tra được tiêu đề). Không có mạng: bỏ qua, làm thí nghiệm đẩy bút trên mặt bàn và mặt kính. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm của Galilei. Định luật 1 Newton",
    "en": "Period 1 · Activity 2.1. Galileo's experiment. Newton's first law"
   },
   "tieu": {
    "vi": "Phát biểu định luật 1 Newton",
    "en": "Newton's first law"
   },
   "khoi": [
    {
     "p": {
      "vi": "Năm 1687, Isaac Newton (1642 – 1727) khái quát kết quả nghiên cứu của mình và phát triển ý tưởng của Galilei thành định luật 1 Newton (trong cuốn “Các nguyên lí toán học của triết học tự nhiên”).",
      "en": "In 1687, Isaac Newton (1642 – 1727) developed Galileo's ideas into his first law (in the book “Mathematical Principles of Natural Philosophy”)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Định luật 1 Newton:** Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ tiếp tục đứng yên, đang chuyển động sẽ tiếp tục chuyển động thẳng đều.",
       "en": "**Newton's first law:** If no force acts on an object, or the net force on it is zero, an object at rest stays at rest, and a moving object keeps moving in a straight line at constant speed."
      },
      {
       "vi": "Viết gọn: **F⃗_hl = 0⃗ ⇔ v⃗ không đổi** (cả độ lớn và hướng).",
       "en": "In short: **net force F⃗ = 0⃗ ⇔ v⃗ is constant** (both size and direction)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một vật đang chuyển động với vận tốc 3 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì",
       "en": "An object is moving at 3 m/s. If all the forces on it suddenly disappear, then"
      },
      "chon": [
       {
        "vi": "vật dừng lại ngay",
        "en": "it stops at once"
       },
       {
        "vi": "vật đổi hướng chuyển động",
        "en": "it changes direction"
       },
       {
        "vi": "vật chuyển động chậm dần rồi mới dừng lại",
        "en": "it slows down and then stops"
       },
       {
        "vi": "vật tiếp tục chuyển động theo hướng cũ với vận tốc 3 m/s",
        "en": "it keeps moving in the same direction at 3 m/s"
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Hợp lực bằng 0 → vật giữ nguyên vận tốc: chuyển động thẳng đều với 3 m/s.",
       "en": "Net force is zero → the velocity does not change: it keeps moving in a straight line at 3 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Newton's first law has two parts.",
     "Định luật 1 Newton có hai phần."
    ],
    [
     "If the net force is zero, an object at rest stays at rest.",
     "Nếu hợp lực bằng không, vật đang đứng yên tiếp tục đứng yên."
    ],
    [
     "And a moving object keeps moving in a straight line at constant speed.",
     "Và vật đang chuyển động tiếp tục chuyển động thẳng đều."
    ]
   ],
   "hoiGV": [
    [
     "What does “net force” mean?",
     "“Hợp lực” nghĩa là gì?",
     "The sum of all the forces on the object (tổng các lực tác dụng lên vật – Bài 13)."
    ],
    [
     "Say the law in English with your partner.",
     "Cùng bạn nói lại định luật bằng tiếng Anh.",
     "If the net force is zero, an object at rest stays at rest and a moving object moves at constant velocity."
    ]
   ],
   "lenh": [
    [
     "Copy the law into your notebook.",
     "Chép định luật vào vở."
    ],
    [
     "Read it aloud together.",
     "Cả lớp đọc to cùng nhau."
    ]
   ],
   "tu": [
    [
     "net force",
     "/net fɔːs/",
     "hợp lực"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ],
    [
     "uniform motion in a straight line",
     "/ˈjuːnɪfɔːm ˈməʊʃn ɪn ə streɪt laɪn/",
     "chuyển động thẳng đều"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “II. Định luật I Newton” (1687, Newton 1642–1727, cuốn Principia). Câu trắc nghiệm lấy từ PowerPoint Bài 16 của thầy (phần ôn tập “Câu 1”). Lưu ý cách viết “thẳng đều” = straight line at constant speed = constant velocity."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm của Galilei. Định luật 1 Newton",
    "en": "Period 1 · Activity 2.1. Galileo's experiment. Newton's first law"
   },
   "tieu": {
    "vi": "Ý nghĩa của định luật 1 Newton",
    "en": "What the first law means"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai14/luc-can-bang.svg",
        "w": 800,
        "h": 380,
        "alt": "Quả cầu treo chịu lực căng và trọng lực cân bằng; vật trượt trên mặt băng nhẵn chịu phản lực và trọng lực cân bằng",
        "chu": {
         "vi": "Hợp lực bằng 0: vật đứng yên hoặc chuyển động thẳng đều.",
         "en": "Net force zero: the object stays at rest or moves at constant velocity."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Lực **không phải** là nguyên nhân gây ra (duy trì) chuyển động, mà là nguyên nhân làm **thay đổi vận tốc** của vật.",
          "en": "A force is **not** the cause of motion; it is the cause of a **change in velocity**."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "a) Quả cầu treo đứng yên: lực căng T⃗ cân bằng trọng lực P⃗.",
          "en": "a) The hanging ball stays at rest: the tension T⃗ balances the weight P⃗."
         },
         {
          "vi": "b) Người trượt ván (vật trượt trên băng) giữ nguyên vận tốc: trọng lực cân bằng phản lực, ma sát gần như bằng 0.",
          "en": "b) A skateboarder (or a puck sliding on ice) keeps the same velocity: the weight balances the normal force, and friction is almost zero."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một vật đang nằm yên trên mặt bàn nằm ngang. Vì sao có thể khẳng định bàn đã tác dụng một lực lên vật?",
       "en": "A book lies at rest on a horizontal table. Why can we say that the table pushes on it?"
      },
      "chon": [
       {
        "vi": "Vì vật chịu trọng lực mà vẫn đứng yên, phải có lực của bàn cân bằng với trọng lực",
        "en": "The book has weight but stays at rest, so a force from the table must balance its weight"
       },
       {
        "vi": "Vì bàn cứng hơn vật",
        "en": "Because the table is harder than the book"
       },
       {
        "vi": "Vì vật không có trọng lượng khi nằm trên bàn",
        "en": "Because the book has no weight on the table"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Theo định luật 1: vật đứng yên ⇒ hợp lực bằng 0 ⇒ phản lực N⃗ của bàn cân bằng trọng lực P⃗.",
       "en": "By the first law: at rest ⇒ net force zero ⇒ the normal force N⃗ from the table balances the weight P⃗."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the hanging ball. Two forces act on it, and they balance.",
     "Nhìn quả cầu treo. Có hai lực tác dụng lên nó và chúng cân bằng nhau."
    ],
    [
     "The net force is zero, so the ball stays at rest.",
     "Hợp lực bằng không nên quả cầu đứng yên."
    ],
    [
     "Remember: a force changes velocity. It does not keep motion going.",
     "Hãy nhớ: lực làm thay đổi vận tốc. Lực không phải để duy trì chuyển động."
    ]
   ],
   "hoiGV": [
    [
     "What do we need to start, speed up, slow down or turn an object?",
     "Cần gì để làm một vật bắt đầu chuyển động, nhanh lên, chậm lại hay đổi hướng?",
     "A net force that is not zero (hợp lực khác 0)."
    ],
    [
     "Why can a skateboarder keep the same velocity?",
     "Vì sao người trượt ván có thể giữ nguyên vận tốc?",
     "The forces on the skateboarder are balanced and friction is very small (các lực cân bằng, ma sát rất nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Draw the forces on the ball in your notebook.",
     "Vẽ các lực tác dụng lên quả cầu vào vở."
    ]
   ],
   "tu": [
    [
     "balanced forces",
     "/ˈbælənst ˈfɔːsɪz/",
     "các lực cân bằng"
    ],
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lượng, trọng lực"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực (vuông góc)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “Ý nghĩa của định luật I Newton” (quả cầu treo, người trượt ván; “lực không phải là nguyên nhân gây ra chuyển động…”) và câu hỏi “vật nằm yên trên mặt bàn…”. Đây là năng lực của Phụ lục I: giải thích vật chịu lực cân bằng thì đứng yên hoặc chuyển động thẳng đều. Hình b vẽ vật trượt trên băng thay cho người trượt ván để dễ biểu diễn lực."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm của Galilei. Định luật 1 Newton",
    "en": "Period 1 · Activity 2.1. Galileo's experiment. Newton's first law"
   },
   "tieu": {
    "vi": "Ví dụ: Vận dụng định luật 1 Newton",
    "en": "Examples: using the first law"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai14/o-to-thang-deu.svg",
        "w": 640,
        "h": 300,
        "alt": "Ô tô chạy thẳng đều: lực kéo 2 000 N cân bằng lực cản 2 000 N, phản lực cân bằng trọng lực",
        "chu": {
         "vi": "Ví dụ 1: F_k = F_c, N = P → hợp lực bằng 0.",
         "en": "Example 1: F_k = F_c, N = P → net force = 0."
        }
       },
       {
        "p": {
         "vi": "**Ví dụ 1.** Một ô tô chạy thẳng đều trên đường nằm ngang. Lực kéo của động cơ là 2 000 N. a) Tính tổng lực cản tác dụng lên xe. b) Nếu lực kéo tăng lên 2 500 N, lực cản không đổi, xe còn chuyển động thẳng đều không?",
         "en": "**Example 1.** A car moves at constant velocity on a flat road. The driving force is 2 000 N. a) Find the total resistive force. b) If the driving force rises to 2 500 N and the resistance stays the same, does the car still move at constant velocity?"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Thẳng đều ⇒ hợp lực = 0 ⇒ **F_c = F_k = 2 000 N**, ngược chiều chuyển động.",
          "en": "a) Constant velocity ⇒ net force = 0 ⇒ **resistance = 2 000 N**, opposite to the motion."
         },
         {
          "vi": "b) Hợp lực = 2 500 − 2 000 = **500 N** ≠ 0, hướng về phía trước ⇒ xe **chạy nhanh dần**, không còn thẳng đều.",
          "en": "b) Net force = 2 500 − 2 000 = **500 N** ≠ 0, forwards ⇒ the car **speeds up**; it no longer moves at constant velocity."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Quả cầu khối lượng 0,5 kg treo vào sợi dây, đứng yên. Lấy g = 10 m/s². a) Tính lực căng của dây. b) Dây đột ngột đứt, quả cầu chuyển động thế nào?",
         "en": "**Example 2.** A 0.5 kg ball hangs at rest on a string. Take g = 10 m/s². a) Find the tension in the string. b) The string suddenly breaks. How does the ball move?"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Đứng yên ⇒ **T = P = mg = 0,5 · 10 = 5 N**, hướng lên.",
          "en": "a) At rest ⇒ **T = P = mg = 0.5 × 10 = 5 N**, upwards."
         },
         {
          "vi": "b) Chỉ còn trọng lực (hợp lực ≠ 0) ⇒ quả cầu **rơi tự do** xuống.",
          "en": "b) Only the weight acts (net force ≠ 0) ⇒ the ball **falls freely**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một máy bay bay thẳng đều ở độ cao không đổi. Hợp lực tác dụng lên máy bay",
       "en": "A plane flies in a straight line at constant speed and height. The net force on the plane is"
      },
      "chon": [
       {
        "vi": "bằng 0",
        "en": "zero"
       },
       {
        "vi": "hướng về phía trước",
        "en": "forwards"
       },
       {
        "vi": "hướng xuống dưới",
        "en": "downwards"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vận tốc không đổi ⇒ theo định luật 1, hợp lực bằng 0 (lực đẩy cân bằng lực cản, lực nâng cân bằng trọng lực).",
       "en": "Constant velocity ⇒ by the first law, the net force is zero (thrust balances drag, lift balances weight)."
      }
     }
    }
   ],
   "giang": [
    [
     "The car moves at constant velocity, so the forces are balanced.",
     "Ô tô chuyển động thẳng đều nên các lực cân bằng."
    ],
    [
     "The resistance is two thousand newtons, the same as the driving force.",
     "Lực cản bằng 2 000 N, bằng lực kéo."
    ],
    [
     "If the driving force is bigger, the net force is not zero, so the car speeds up.",
     "Nếu lực kéo lớn hơn, hợp lực khác 0 nên xe chạy nhanh dần."
    ]
   ],
   "hoiGV": [
    [
     "When the string breaks, why does the ball fall?",
     "Khi dây đứt, vì sao quả cầu rơi?",
     "The tension disappears; the weight is not balanced any more (lực căng mất, trọng lực không còn bị cân bằng)."
    ],
    [
     "Now, can you answer the Voyager question?",
     "Bây giờ em trả lời được câu hỏi về tàu Voyager chưa?",
     "It keeps moving because almost no force acts against it (gần như không có lực cản nên tàu giữ nguyên chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one does Example 1, the other does Example 2.",
     "Làm theo cặp: một bạn làm ví dụ 1, một bạn làm ví dụ 2."
    ]
   ],
   "tu": [
    [
     "driving force",
     "/ˈdraɪvɪŋ fɔːs/",
     "lực kéo (động cơ)"
    ],
    [
     "resistive force",
     "/rɪˈzɪstɪv fɔːs/",
     "lực cản"
    ],
    [
     "string",
     "/strɪŋ/",
     "sợi dây"
    ]
   ],
   "meo": "Ví dụ 1, 2 lấy từ trang bài học vl10-b14 (đã tính lại: 2 500 − 2 000 = 500 N; 0,5 · 10 = 5 N). Kết thúc tiết 1: quay lại câu hỏi khởi động về tàu Voyager. Giao về nhà: học thuộc định luật, đọc trước mục III. Quán tính."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Quán tính",
    "en": "Period 1 · Activity 2.2. Inertia"
   },
   "tieu": {
    "vi": "1. Quán tính là gì?",
    "en": "1. What is inertia?"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Quán tính** là tính chất của mọi vật có xu hướng **bảo toàn vận tốc** cả về hướng và độ lớn (bảo toàn trạng thái đứng yên hay chuyển động).",
       "en": "**Inertia** is the tendency of every object to **keep its velocity**, both in size and in direction (to stay at rest or to keep moving)."
      },
      {
       "vi": "Do có quán tính, vận tốc của vật không thể thay đổi tức thời. Định luật 1 Newton còn gọi là **định luật quán tính**; chuyển động thẳng đều gọi là **chuyển động theo quán tính**.",
       "en": "Because of inertia, an object's velocity cannot change instantly. Newton's first law is also called **the law of inertia**; uniform straight-line motion is **motion by inertia**."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Xu hướng **giữ trạng thái đứng yên**: kéo nhanh tờ giấy dưới cốc nước, cốc gần như vẫn đứng yên.",
       "en": "Tendency to **stay at rest**: pull a sheet of paper quickly from under a glass of water – the glass almost stays where it is."
      },
      {
       "vi": "Xu hướng **giữ trạng thái chuyển động**: khi va chạm, tay đua mô tô do có quán tính nên tiếp tục lao về phía trước.",
       "en": "Tendency to **keep moving**: in a crash, a motorbike racer keeps flying forwards because of inertia."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Định luật 1 Newton còn được gọi là",
       "en": "Newton's first law is also called"
      },
      "chon": [
       {
        "vi": "định luật quán tính",
        "en": "the law of inertia"
       },
       {
        "vi": "định luật hấp dẫn",
        "en": "the law of gravity"
       },
       {
        "vi": "định luật về lực ma sát",
        "en": "the law of friction"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Định luật 1 nói về xu hướng giữ nguyên vận tốc của vật – tức là quán tính.",
       "en": "The first law is about an object keeping its velocity – that is inertia."
      }
     }
    }
   ],
   "giang": [
    [
     "Every object tries to keep its velocity. We call this inertia.",
     "Mọi vật đều có xu hướng giữ nguyên vận tốc. Ta gọi đó là quán tính."
    ],
    [
     "An object at rest wants to stay at rest. A moving object wants to keep moving.",
     "Vật đứng yên muốn tiếp tục đứng yên. Vật đang chuyển động muốn tiếp tục chuyển động."
    ],
    [
     "So the first law is also called the law of inertia.",
     "Vì vậy định luật 1 còn gọi là định luật quán tính."
    ]
   ],
   "hoiGV": [
    [
     "Pull the paper slowly, then quickly. What is the difference?",
     "Kéo tờ giấy từ từ, rồi thật nhanh. Khác nhau thế nào?",
     "Slowly: the glass moves with the paper; quickly: the glass stays (kéo chậm cốc đi theo; kéo nhanh cốc đứng yên)."
    ],
    [
     "How do you say “quán tính” in English?",
     "“Quán tính” nói bằng tiếng Anh thế nào?",
     "Inertia /ɪˈnɜːʃə/."
    ]
   ],
   "lenh": [
    [
     "Watch my demonstration carefully.",
     "Quan sát kĩ thí nghiệm của thầy/cô."
    ]
   ],
   "tu": [
    [
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ],
    [
     "law of inertia",
     "/lɔː əv ɪˈnɜːʃə/",
     "định luật quán tính"
    ],
    [
     "tendency",
     "/ˈtendənsi/",
     "xu hướng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, mục “III. Quán tính – 1. Quán tính” (tính chất bảo toàn trạng thái đứng yên hay chuyển động; xu hướng bảo toàn vận tốc cả hướng và độ lớn; ví dụ tay đua va chạm). Làm nhanh thí nghiệm tờ giấy dưới cốc (dùng cốc nhựa, ít nước) thay video."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Quán tính",
    "en": "Period 1 · Activity 2.2. Inertia"
   },
   "tieu": {
    "vi": "Thí nghiệm minh hoạ quán tính",
    "en": "An experiment on inertia"
   },
   "khoi": [
    {
     "hinh": "vl10-bai14/xe-lan-vat-chan.svg",
     "w": 800,
     "h": 360,
     "alt": "Xe lăn chở vật nhỏ trượt xuống ván nghiêng, bị vật chắn giữ lại, vật nhỏ văng về phía trước",
     "chu": {
      "vi": "Xe bị chặn lại ở cuối dốc, vật nhỏ văng về phía trước.",
      "en": "The cart is stopped at the bottom; the small object flies forwards."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Chuẩn bị:** tấm ván dài khoảng 1 m làm mặt phẳng nghiêng, xe lăn, vật nhỏ đặt trên xe, vật chắn (quyển sách dày).",
          "en": "**You need:** a board about 1 m long as a ramp, a cart, a small object on the cart, a stopper (a thick book)."
         },
         {
          "vi": "**Tiến hành:** giữ xe và vật đứng yên ở đỉnh dốc (A); thả cho xe trượt xuống; quan sát khi xe bị chặn ở cuối dốc (B).",
          "en": "**Steps:** hold the cart and the object at the top (A); let the cart go down; watch when it hits the stopper at the bottom (B)."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Giải thích:** xe bị vật chắn giữ lại đột ngột, còn vật nhỏ do quán tính vẫn giữ vận tốc cũ nên văng về phía trước. **Cách giữ vật:** buộc (chằng) vật vào xe hoặc đặt vật chắn trên xe.",
         "en": "**Why:** the stopper stops the cart suddenly, but the small object keeps its velocity because of inertia, so it flies forwards. **To keep it on:** tie the object to the cart or put a stop on the cart."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's do an experiment. Put a small object on the cart.",
     "Chúng ta làm thí nghiệm. Đặt một vật nhỏ lên xe lăn."
    ],
    [
     "Let the cart go down the ramp. A book stops it at the bottom.",
     "Thả xe trượt xuống dốc. Quyển sách chặn xe ở cuối dốc."
    ],
    [
     "The cart stops, but the object keeps moving. That is inertia.",
     "Xe dừng lại nhưng vật nhỏ tiếp tục chuyển động. Đó là quán tính."
    ]
   ],
   "hoiGV": [
    [
     "Why does the small object fly forwards?",
     "Vì sao vật nhỏ văng về phía trước?",
     "Because of inertia it keeps its velocity when the cart stops (do quán tính, vật giữ vận tốc khi xe dừng)."
    ],
    [
     "How can we keep the object on the cart?",
     "Làm thế nào để vật không bị văng?",
     "Tie it to the cart, like a seat belt (buộc vật vào xe, giống dây an toàn)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Do the experiment twice.",
     "Làm việc nhóm bốn bạn. Làm thí nghiệm hai lần."
    ],
    [
     "Be careful: do not let the cart fall off the desk.",
     "Cẩn thận: không để xe rơi khỏi bàn."
    ]
   ],
   "tu": [
    [
     "cart",
     "/kɑːt/",
     "xe lăn"
    ],
    [
     "stopper",
     "/ˈstɒpə(r)/",
     "vật chắn"
    ],
    [
     "fly forwards",
     "/flaɪ ˈfɔːwədz/",
     "văng về phía trước"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Hoạt động – Thí nghiệm minh hoạ quán tính” (ván 1 m, xe lăn, vật nhỏ, vật chắn; thảo luận: vì sao vật văng, làm thế nào để vật không văng). Hình tự vẽ minh hoạ. Liên hệ ngay: vật nhỏ ~ hành khách, dây buộc ~ dây an toàn."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Quán tính",
    "en": "Period 1 · Activity 2.2. Inertia"
   },
   "tieu": {
    "vi": "Hành khách ngồi trên ô tô",
    "en": "A passenger in a car"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b14-quan-tinh-xe-buyt.svg",
        "w": 520,
        "h": 420,
        "alt": "Hành khách ngả về phía trước khi xe phanh gấp và ngả về phía sau khi xe đột ngột chạy",
        "chu": {
         "vi": "Phanh gấp: ngả về phía trước; đột ngột tăng tốc: ngả về phía sau.",
         "en": "Sudden braking: lean forwards; sudden speeding up: lean backwards."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Tình huống",
           "en": "Situation"
          },
          {
           "vi": "Hành khách",
           "en": "Passenger"
          }
         ],
         "hang": [
          [
           {
            "vi": "a) Xe đột ngột tăng tốc",
            "en": "a) The car suddenly speeds up"
           },
           {
            "vi": "ngả người về phía sau",
            "en": "leans backwards"
           }
          ],
          [
           {
            "vi": "b) Xe phanh gấp",
            "en": "b) The car brakes suddenly"
           },
           {
            "vi": "lao người về phía trước",
            "en": "is thrown forwards"
           }
          ],
          [
           {
            "vi": "c) Xe rẽ nhanh sang trái",
            "en": "c) The car turns left quickly"
           },
           {
            "vi": "nghiêng người sang phải",
            "en": "leans to the right"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Do quán tính, thân người giữ nguyên vận tốc cũ (cả độ lớn và hướng), trong khi xe đã thay đổi vận tốc.",
         "en": "Because of inertia, the body keeps its old velocity (size and direction) while the car changes its velocity."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Xe buýt đang chạy thì rẽ đột ngột sang phải. Hành khách bị nghiêng về phía nào?",
          "en": "A bus suddenly turns right. Which way do the passengers lean?"
         },
         "chon": [
          {
           "vi": "Sang trái",
           "en": "To the left"
          },
          {
           "vi": "Sang phải",
           "en": "To the right"
          },
          {
           "vi": "Về phía trước",
           "en": "Forwards"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Người giữ hướng chuyển động cũ trong khi xe rẽ phải, nên người nghiêng sang trái so với xe.",
          "en": "The body keeps going straight while the bus turns right, so it leans to the left relative to the bus."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "When the car brakes suddenly, your body keeps moving forwards.",
     "Khi xe phanh gấp, cơ thể em vẫn tiếp tục lao về phía trước."
    ],
    [
     "When the car speeds up suddenly, your body stays behind, so you lean back.",
     "Khi xe đột ngột tăng tốc, người em có xu hướng ở lại phía sau nên ngả ra sau."
    ],
    [
     "When the car turns left, you lean to the right.",
     "Khi xe rẽ trái, em nghiêng sang phải."
    ]
   ],
   "hoiGV": [
    [
     "Describe what happens to you on a bus when it brakes suddenly.",
     "Mô tả điều xảy ra với em trên xe buýt khi xe phanh gấp.",
     "I am thrown forwards because of inertia (em bị lao về phía trước do quán tính)."
    ]
   ],
   "lenh": [
    [
     "Stand up and show me with your body: the bus brakes!",
     "Đứng lên và diễn tả bằng cơ thể: xe buýt phanh gấp!"
    ]
   ],
   "tu": [
    [
     "passenger",
     "/ˈpæsɪndʒə(r)/",
     "hành khách"
    ],
    [
     "brake suddenly",
     "/breɪk ˈsʌdənli/",
     "phanh gấp"
    ],
    [
     "speed up",
     "/spiːd ʌp/",
     "tăng tốc"
    ],
    [
     "lean",
     "/liːn/",
     "nghiêng, ngả"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Mô tả và giải thích điều gì xảy ra đối với một hành khách ngồi trong ô tô” (a tăng tốc, b phanh gấp, c rẽ nhanh sang trái). Cho học sinh “diễn” bằng cơ thể theo lệnh tiếng Anh để nhớ lâu. Hình dùng lại từ trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Quán tính",
    "en": "Period 1 · Activity 2.2. Inertia"
   },
   "tieu": {
    "vi": "Vật nặng có quán tính lớn hơn",
    "en": "Heavier objects have more inertia"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Vật có **khối lượng càng lớn** thì **mức quán tính càng lớn**: càng khó làm thay đổi vận tốc của nó (khó cho chạy, khó dừng lại, khó đổi hướng).",
       "en": "The **greater the mass**, the **greater the inertia**: it is harder to change its velocity (to start it, stop it or turn it)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Đẩy xe đẩy rỗng dễ hơn nhiều so với xe đẩy chở đầy hàng.",
       "en": "It is much easier to push an empty trolley than a full one."
      },
      {
       "vi": "Xe tải chở nặng cần quãng đường phanh dài hơn xe máy ở cùng tốc độ.",
       "en": "A loaded lorry needs a longer braking distance than a motorbike at the same speed."
      },
      {
       "vi": "Cuộn thép lớn trên xe tải có quán tính lớn: khi phanh gấp, cuộn thép tiếp tục lao về phía trước, dồn vào cabin, gây tai nạn.",
       "en": "A big steel coil on a lorry has a lot of inertia: when the lorry brakes hard, the coil keeps moving and crashes into the cab."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một ô tô con và một xe tải chở hàng chạy cùng tốc độ. Xe nào khó dừng lại hơn?",
       "en": "A small car and a loaded lorry move at the same speed. Which is harder to stop?"
      },
      "chon": [
       {
        "vi": "Xe tải chở hàng",
        "en": "The loaded lorry"
       },
       {
        "vi": "Ô tô con",
        "en": "The small car"
       },
       {
        "vi": "Như nhau",
        "en": "Both the same"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xe tải có khối lượng lớn hơn nên mức quán tính lớn hơn, khó thay đổi vận tốc hơn.",
       "en": "The lorry has a bigger mass, so more inertia; its velocity is harder to change."
      }
     }
    }
   ],
   "giang": [
    [
     "A heavy object has more inertia than a light object.",
     "Vật nặng có quán tính lớn hơn vật nhẹ."
    ],
    [
     "It is hard to start it, and it is hard to stop it.",
     "Khó làm nó chuyển động, và cũng khó làm nó dừng lại."
    ],
    [
     "That is why heavy lorries must drive slowly and keep a long distance.",
     "Vì vậy xe tải nặng phải chạy chậm và giữ khoảng cách xa."
    ]
   ],
   "hoiGV": [
    [
     "Why must goods on a lorry be tied down tightly?",
     "Vì sao hàng trên xe tải phải được chằng buộc chắc chắn?",
     "When the lorry brakes, the goods keep moving because of inertia (khi phanh, hàng vẫn chuyển động do quán tính)."
    ]
   ],
   "lenh": [
    [
     "Give one more example with your partner.",
     "Cùng bạn nêu thêm một ví dụ."
    ]
   ],
   "tu": [
    [
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "lorry",
     "/ˈlɒri/",
     "xe tải"
    ],
    [
     "steel coil",
     "/stiːl kɔɪl/",
     "cuộn thép"
    ],
    [
     "cab",
     "/kæb/",
     "cabin xe"
    ]
   ],
   "meo": "Theo Phụ lục I (sử dụng mối liên hệ khối lượng – mức quán tính, vật nặng khó thay đổi vận tốc hơn) và ví dụ “cuộn thép dồn về phía cabin” trong PowerPoint của thầy. Bài 15 sẽ nêu chính xác: khối lượng là đại lượng đặc trưng cho mức quán tính."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Dự án nhóm: Infographic “Quán tính và an toàn giao thông”",
    "en": "Group project: an infographic on inertia and road safety"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tìm kiếm:** dùng từ khoá tiếng Anh chính xác, ví dụ \"crash test seat belt\", \"inertia car crash simulation\"; thêm tên tổ chức uy tín hoặc site:.edu, site:.gov; chọn video của trường học, cơ quan an toàn giao thông; ghi lại nguồn. **[1.1.NC1b]**",
       "en": "**Search:** use exact English keywords, for example \"crash test seat belt\", \"inertia car crash simulation\"; add a trusted organisation or site:.edu, site:.gov; choose videos from schools or road safety agencies; write down the sources. **[1.1.NC1b]**"
      },
      {
       "vi": "**Cộng tác:** giáo viên tạo một Padlet (hoặc Google Docs) chung; mỗi nhóm đăng 1 tình huống nguy hiểm + giải thích bằng quán tính + biện pháp phòng tránh; nhận xét bài của nhóm khác. ****",
       "en": "**Collaborate:** the teacher makes one shared Padlet (or Google Doc); each group posts one dangerous situation + an explanation with inertia + a way to prevent it; comment on other groups' posts. ****"
      },
      {
       "vi": "**Sáng tạo:** thiết kế một infographic (Canva, PowerPoint) hoặc video ngắn ≤ 60 s: “Thắt dây an toàn – giữ khoảng cách”, có câu giải thích bằng định luật 1 Newton. ****",
       "en": "**Create:** design an infographic (Canva, PowerPoint) or a short video (60 s or less): “Wear your seat belt – keep a safe distance”, with one sentence that uses Newton's first law. ****"
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí đánh giá sản phẩm",
        "en": "Checklist for your product"
       },
       {
        "vi": "Điểm",
        "en": "Points"
       }
      ],
      "hang": [
       [
        {
         "vi": "Giải thích đúng bằng quán tính / định luật 1 Newton",
         "en": "Correct explanation with inertia / Newton's first law"
        },
        {
         "vi": "4",
         "en": "4"
        }
       ],
       [
        {
         "vi": "Biện pháp an toàn cụ thể, khả thi",
         "en": "Clear, practical safety measures"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ],
       [
        {
         "vi": "Ghi nguồn tin cậy; không dùng hình ảnh người khác khi chưa được phép",
         "en": "Trusted sources are listed; no photos of people without permission"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Your group will make an infographic about inertia and road safety.",
     "Nhóm em sẽ làm một infographic về quán tính và an toàn giao thông."
    ],
    [
     "Search with good English keywords and choose trusted sources.",
     "Tìm kiếm bằng từ khoá tiếng Anh phù hợp và chọn nguồn tin cậy."
    ],
    [
     "Share your ideas on our class Padlet.",
     "Chia sẻ ý tưởng lên Padlet của lớp."
    ]
   ],
   "hoiGV": [
    [
     "How do you know a video is trustworthy?",
     "Làm sao biết một video đáng tin cậy?",
     "Check who made it, the date, and compare with the textbook (xem ai làm, khi nào, đối chiếu với SGK)."
    ]
   ],
   "lenh": [
    [
     "Post your group's idea on Padlet before next lesson.",
     "Đăng ý tưởng của nhóm lên Padlet trước buổi học sau."
    ],
    [
     "Write down the link of every source.",
     "Ghi lại đường dẫn của mọi nguồn."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "trusted source",
     "/ˈtrʌstɪd sɔːs/",
     "nguồn tin cậy"
    ],
    [
     "collaborate",
     "/kəˈlæbəreɪt/",
     "cộng tác"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 1.1.NC1b (bảng chỉ ghi mã này). Trên lớp chỉ giao nhiệm vụ và tiêu chí (4 phút); nhóm làm ở nhà, nộp trong 1 tuần. Lớp không có mạng: vẽ infographic trên giấy A3, chụp ảnh nộp sau. Nhắc học sinh: không đăng ảnh bạn bè khi chưa được đồng ý."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI trong phanh khẩn cấp tự động",
    "en": "AI in automatic emergency braking"
   },
   "khoi": [
    {
     "hinh": "vl10-bai14/phanh-tu-dong.svg",
     "w": 800,
     "h": 360,
     "alt": "Sơ đồ: cảm biến, thuật toán AI, phanh; người lái giám sát và có thể can thiệp",
     "chu": {
      "vi": "Cảm biến → thuật toán AI → phanh; người lái luôn giám sát. **[NLa]**",
      "en": "Sensors → AI algorithm → brakes; the driver always watches. **[NLa]**"
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ (số liệu giả định):** xe chạy 72 km/h = 20 m/s, gia tốc phanh 5 m/s². Quãng đường phanh: s = v² / (2a) = 20² / (2 · 5) = **40 m**.",
         "en": "**Example (assumed data):** a car moves at 72 km/h = 20 m/s and brakes at 5 m/s². Braking distance: s = v² / (2a) = 20² / (2 × 5) = **40 m**."
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "",
           "en": ""
          },
          {
           "vi": "Người lái",
           "en": "Driver"
          },
          {
           "vi": "Hệ thống AI",
           "en": "AI system"
          }
         ],
         "hang": [
          [
           {
            "vi": "Thời gian phản ứng",
            "en": "Reaction time"
           },
           {
            "vi": "1 s",
            "en": "1 s"
           },
           {
            "vi": "0,2 s",
            "en": "0.2 s"
           }
          ],
          [
           {
            "vi": "Đi thêm khi phản ứng",
            "en": "Distance while reacting"
           },
           {
            "vi": "20 m",
            "en": "20 m"
           },
           {
            "vi": "4 m",
            "en": "4 m"
           }
          ],
          [
           {
            "vi": "Tổng quãng đường dừng",
            "en": "Total stopping distance"
           },
           {
            "vi": "60 m",
            "en": "60 m"
           },
           {
            "vi": "44 m",
            "en": "44 m"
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
          "vi": "AI **không xoá được quán tính**: xe vẫn cần 40 m để phanh; AI chỉ giúp **bắt đầu phanh sớm hơn**.",
          "en": "AI **cannot remove inertia**: the car still needs 40 m to brake; AI only helps it **start braking earlier**."
         },
         {
          "vi": "Cảm biến có thể sai (mưa, sương mù, camera bẩn) → AI có thể phanh nhầm hoặc không phanh.",
          "en": "Sensors can be wrong (rain, fog, a dirty camera) → the AI may brake by mistake or not brake at all."
         },
         {
          "vi": "**Trách nhiệm** vẫn thuộc về con người: người lái giữ quyền kiểm soát; người thiết kế phải kiểm thử kĩ. **[NLb]**",
          "en": "**People stay responsible**: the driver keeps control; designers must test the system carefully. **[NLb]**"
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Xe có hệ thống phanh tự động. Người lái có thể dùng điện thoại khi lái không?",
          "en": "A car has automatic braking. Can the driver use a phone while driving?"
         },
         "chon": [
          {
           "vi": "Không, người lái vẫn phải tập trung và chịu trách nhiệm",
           "en": "No, the driver must still pay attention and is responsible"
          },
          {
           "vi": "Có, vì AI sẽ lo hết",
           "en": "Yes, the AI does everything"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "AI chỉ hỗ trợ; nó có thể sai và không thắng được quán tính. Con người giữ quyền kiểm soát tối cao.",
          "en": "AI only helps; it can be wrong and it cannot beat inertia. People keep the final control."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Some new cars have automatic emergency braking.",
     "Một số ô tô mới có hệ thống phanh khẩn cấp tự động."
    ],
    [
     "Sensors measure distance and speed. The AI decides when to brake.",
     "Cảm biến đo khoảng cách và tốc độ. AI quyết định khi nào phanh."
    ],
    [
     "AI reacts faster, but it cannot remove inertia. The driver is still responsible.",
     "AI phản ứng nhanh hơn nhưng không thể xoá quán tính. Người lái vẫn chịu trách nhiệm."
    ]
   ],
   "hoiGV": [
    [
     "Why is the stopping distance shorter with the AI system?",
     "Vì sao quãng đường dừng ngắn hơn khi có hệ thống AI?",
     "It reacts in 0.2 s instead of 1 s, so the car travels 4 m instead of 20 m before braking."
    ],
    [
     "When can the AI make a mistake?",
     "Khi nào AI có thể sai?",
     "Bad weather, dirty sensors, unusual obstacles (thời tiết xấu, cảm biến bẩn, vật cản lạ)."
    ]
   ],
   "lenh": [
    [
     "Calculate the distance while reacting: speed times reaction time.",
     "Tính quãng đường đi được khi phản ứng: tốc độ nhân thời gian phản ứng."
    ]
   ],
   "tu": [
    [
     "automatic emergency braking",
     "/ˌɔːtəˈmætɪk ɪˈmɜːdʒənsi ˈbreɪkɪŋ/",
     "phanh khẩn cấp tự động"
    ],
    [
     "reaction time",
     "/riˈækʃn taɪm/",
     "thời gian phản ứng"
    ],
    [
     "stopping distance",
     "/ˈstɒpɪŋ ˈdɪstəns/",
     "quãng đường dừng xe"
    ],
    [
     "accountable",
     "/əˈkaʊntəbl/",
     "chịu trách nhiệm"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (vai trò của AI giám sát, can thiệp khắc phục hậu quả do quán tính) và khung 3439 NLa, NLb của Phụ lục I/III. Số liệu GIẢ ĐỊNH để minh hoạ (thời gian phản ứng 1 s và 0,2 s; gia tốc phanh 5 m/s²) – đã tính lại: 20 · 1 = 20 m; 20 · 0,2 = 4 m; 400 / 10 = 40 m; 20 + 40 = 60 m; 4 + 40 = 44 m. Công thức v² − v₀² = 2as học sinh đã học ở Bài 8. Có thể giao thêm: hỏi một trợ lí AI “phanh tự động hoạt động thế nào?”, gạch chân chỗ AI nói quá (ví dụ “xe dừng ngay lập tức”)."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Chọn câu đúng",
    "en": "Practice: Choose the correct statement"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Chọn câu đúng.",
       "en": "Choose the correct statement."
      },
      "chon": [
       {
        "vi": "Nếu không chịu lực nào tác dụng thì mọi vật phải đứng yên.",
        "en": "If no force acts on it, every object must be at rest."
       },
       {
        "vi": "Khi không còn lực nào tác dụng lên vật nữa thì vật đang chuyển động sẽ lập tức dừng lại.",
        "en": "When no force acts on it any more, a moving object stops at once."
       },
       {
        "vi": "Khi thấy vận tốc của vật thay đổi thì chắc chắn đã có lực tác dụng lên vật.",
        "en": "If the velocity of an object changes, a force must be acting on it."
       },
       {
        "vi": "Vật chuyển động được là nhờ có lực tác dụng lên nó.",
        "en": "An object can move only because a force acts on it."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Lực là nguyên nhân làm thay đổi vận tốc; không có lực, vật đứng yên hoặc chuyển động thẳng đều.",
       "en": "A force causes a change in velocity; with no force, an object stays at rest or moves at constant velocity."
      }
     }
    },
    {
     "p": {
      "vi": "**Bài tập.** Một xe trượt khối lượng 20 kg chuyển động thẳng đều trên mặt đường nằm ngang khi được kéo bằng lực 60 N theo phương ngang. Lực ma sát tác dụng lên xe bằng bao nhiêu? Nếu bỏ lực kéo, xe chuyển động thế nào?",
      "en": "**Problem.** A 20 kg sledge moves at constant velocity on flat ground when it is pulled with a horizontal force of 60 N. What is the friction force? If we stop pulling, how does the sledge move?"
     }
    },
    {
     "ds": [
      {
       "vi": "Thẳng đều ⇒ hợp lực = 0 ⇒ **F_ms = 60 N**, ngược chiều chuyển động.",
       "en": "Constant velocity ⇒ net force = 0 ⇒ **friction = 60 N**, opposite to the motion."
      },
      {
       "vi": "Bỏ lực kéo: chỉ còn ma sát (hợp lực ≠ 0, ngược chiều chuyển động) ⇒ xe **chậm dần rồi dừng**.",
       "en": "Stop pulling: only friction is left (net force ≠ 0, backwards) ⇒ the sledge **slows down and stops**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Read the four statements carefully. Only one is correct.",
     "Đọc kĩ bốn câu. Chỉ có một câu đúng."
    ],
    [
     "Remember: a force changes velocity.",
     "Nhớ rằng: lực làm thay đổi vận tốc."
    ]
   ],
   "hoiGV": [
    [
     "Why is statement A wrong?",
     "Vì sao câu A sai?",
     "With no force, an object can also move at constant velocity (không có lực, vật vẫn có thể chuyển động thẳng đều)."
    ]
   ],
   "lenh": [
    [
     "Work alone for two minutes, then check with your partner.",
     "Làm cá nhân hai phút rồi đối chiếu với bạn."
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "câu phát biểu"
    ],
    [
     "sledge",
     "/sledʒ/",
     "xe trượt"
    ]
   ],
   "meo": "Phần thêm. Câu trắc nghiệm lấy từ PowerPoint Bài 16 của thầy (phần ôn tập “Câu 3”, đáp án c). Bài xe trượt là bài tự soạn để luyện định luật 1 (60 N = 60 N). Có thể giao về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
         "vi": "Phát biểu định luật 1 Newton bằng tiếng Anh.",
         "en": "State Newton's first law in English."
        },
        "dap": {
         "vi": "Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang đứng yên tiếp tục đứng yên, đang chuyển động tiếp tục chuyển động thẳng đều.",
         "en": "If the net force on an object is zero, an object at rest stays at rest and a moving object keeps moving in a straight line at constant speed."
        }
       },
       {
        "cau": {
         "vi": "Theo Galilei, nếu không có ma sát và máng 2 nằm ngang thì hòn bi sẽ",
         "en": "According to Galileo, with no friction and a horizontal second ramp, the ball will"
        },
        "chon": [
         "dừng lại / stop",
         "lăn mãi với vận tốc không đổi / roll for ever at constant velocity",
         "lăn chậm dần / slow down",
         "lăn ngược lại / roll back"
        ],
        "dung": 1,
        "dap": {
         "vi": "Lăn mãi mãi với vận tốc không đổi.",
         "en": "It rolls for ever at constant velocity."
        }
       },
       {
        "cau": {
         "vi": "Ô tô chạy thẳng đều, lực kéo của động cơ 1 500 N. Tổng lực cản bằng bao nhiêu?",
         "en": "A car moves at constant velocity. The driving force is 1 500 N. What is the total resistance?"
        },
        "chon": [
         "0 N",
         "750 N",
         "1 500 N",
         "3 000 N"
        ],
        "dung": 2,
        "dap": {
         "vi": "Hợp lực bằng 0 nên lực cản = lực kéo = 1 500 N.",
         "en": "Net force is zero, so resistance = driving force = 1 500 N."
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
         "vi": "Xe đang chạy rẽ nhanh sang trái. Hành khách nghiêng về phía nào?",
         "en": "A car turns left quickly. Which way does the passenger lean?"
        },
        "chon": [
         "trái / left",
         "phải / right",
         "trước / forwards",
         "sau / backwards"
        ],
        "dung": 1,
        "dap": {
         "vi": "Sang phải, do quán tính người giữ hướng chuyển động cũ.",
         "en": "To the right; by inertia the body keeps its old direction."
        }
       },
       {
        "cau": {
         "vi": "Vật nào có mức quán tính lớn hơn: quả bóng bàn hay quả tạ 5 kg?",
         "en": "Which has more inertia: a table-tennis ball or a 5 kg shot?"
        },
        "dap": {
         "vi": "Quả tạ 5 kg, vì khối lượng lớn hơn.",
         "en": "The 5 kg shot, because its mass is bigger."
        }
       },
       {
        "cau": {
         "vi": "Giải thích vì sao phải giữ khoảng cách an toàn với xe phía trước.",
         "en": "Explain why we keep a safe distance from the vehicle in front."
        },
        "dap": {
         "vi": "Do quán tính, xe không dừng ngay khi phanh mà còn đi thêm một đoạn; khoảng cách đủ lớn giúp không đâm vào xe trước.",
         "en": "Because of inertia, a vehicle does not stop at once when it brakes; a large enough distance stops us hitting the vehicle in front."
        }
       },
       {
        "cau": {
         "vi": "Hệ thống phanh tự động dùng AI có làm mất quán tính của xe không?",
         "en": "Does an AI braking system remove the car's inertia?"
        },
        "chon": [
         "Có / Yes",
         "Không / No"
        ],
        "dung": 1,
        "dap": {
         "vi": "Không. AI chỉ giúp phanh sớm hơn; xe vẫn cần quãng đường phanh.",
         "en": "No. AI only helps the car brake earlier; it still needs a braking distance."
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
   "meo": "Ôn các ý chính của bài: định luật, thí nghiệm Galilei, lực cân bằng, quán tính khi xe rẽ, khối lượng – mức quán tính, an toàn giao thông, AI. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
        "inertia",
        "quán tính"
       ],
       [
        "state of rest",
        "trạng thái đứng yên"
       ],
       [
        "law of inertia",
        "định luật quán tính"
       ],
       [
        "tendency",
        "xu hướng"
       ],
       [
        "resist",
        "chống lại"
       ],
       [
        "net force",
        "hợp lực"
       ],
       [
        "friction",
        "ma sát"
       ],
       [
        "seat belt",
        "dây an toàn"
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
     "Use “inertia” in a sentence.",
     "Đặt một câu có từ “inertia”.",
     "Because of inertia, passengers lean forwards when the bus brakes."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): 5 cặp đầu (inertia, state of rest, law of inertia, tendency, resist) là từ khoá của bảng từ vựng slide 4 – đây là bước kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
        "vi": "Muốn duy trì chuyển động của một vật thì phải có lực tác dụng lên nó.",
        "en": "To keep an object moving, a force must act on it.",
        "dung": false,
        "giai": {
         "vi": "Sai. Không cần lực để duy trì chuyển động; lực làm thay đổi vận tốc.",
         "en": "False. No force is needed to keep motion; a force changes velocity."
        }
       },
       {
        "vi": "Vật chịu các lực cân bằng có thể đang chuyển động thẳng đều.",
        "en": "An object under balanced forces can be moving at constant velocity.",
        "dung": true,
        "giai": {
         "vi": "Đúng (định luật 1 Newton).",
         "en": "True (Newton's first law)."
        }
       },
       {
        "vi": "Định luật 1 Newton còn gọi là định luật quán tính.",
        "en": "Newton's first law is also called the law of inertia.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Vật có khối lượng càng lớn thì càng dễ thay đổi vận tốc.",
        "en": "The bigger the mass, the easier it is to change the velocity.",
        "dung": false,
        "giai": {
         "vi": "Sai. Khối lượng càng lớn, quán tính càng lớn, càng khó thay đổi vận tốc.",
         "en": "False. More mass means more inertia, so the velocity is harder to change."
        }
       },
       {
        "vi": "Khi xe phanh gấp, hành khách bị ngả về phía sau.",
        "en": "When a car brakes suddenly, passengers lean backwards.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hành khách bị lao về phía trước.",
         "en": "False. They are thrown forwards."
        }
       },
       {
        "vi": "Có hệ thống phanh tự động thì xe dừng ngay lập tức.",
        "en": "With automatic braking, a car stops instantly.",
        "dung": false,
        "giai": {
         "vi": "Sai. Do quán tính, xe vẫn cần quãng đường phanh.",
         "en": "False. Because of inertia, the car still needs a braking distance."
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
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: quán tính và an toàn giao thông",
    "en": "Period 1 · Activity 4. Application: inertia and road safety"
   },
   "tieu": {
    "vi": "2. Ứng dụng quán tính trong đời sống",
    "en": "2. Using inertia in daily life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tra đầu búa vào cán:** đập mạnh đầu cán xuống nền cứng; cán dừng đột ngột, đầu búa do quán tính tiếp tục đi xuống, ngập chặt vào cán.",
       "en": "**Fixing a hammer head:** hit the end of the handle hard on the floor; the handle stops suddenly, the head keeps moving down because of inertia and fits tightly."
      },
      {
       "vi": "**Giũ bụi, rũ nước:** tấm vải dừng đột ngột, hạt bụi (giọt nước) tiếp tục chuyển động nên văng ra.",
       "en": "**Shaking dust or water off clothes:** the cloth stops suddenly; the dust (water) keeps moving and flies off."
      },
      {
       "vi": "**Chạy lấy đà:** vận động viên nhảy xa chạy lấy đà để khi bật nhảy cơ thể đã có vận tốc lớn.",
       "en": "**A run-up:** a long jumper runs fast before jumping, so the body already has a large velocity."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Để tra đầu búa vào cán, nên chọn cách nào?",
       "en": "To fix a hammer head onto its handle, which way is better?"
      },
      "chon": [
       {
        "vi": "Đập mạnh cán búa xuống đất",
        "en": "Hit the handle hard on the ground"
       },
       {
        "vi": "Đập mạnh đầu búa xuống đất",
        "en": "Hit the hammer head hard on the ground"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cán dừng lại khi chạm đất, đầu búa do quán tính tiếp tục đi xuống và ngập vào cán.",
       "en": "The handle stops at the ground; the head keeps moving down by inertia and goes onto the handle."
      }
     }
    }
   ],
   "giang": [
    [
     "We can use inertia in daily life.",
     "Chúng ta có thể ứng dụng quán tính trong đời sống."
    ],
    [
     "To fix a hammer, hit the handle on the floor, not the head.",
     "Để tra búa, đập cán xuống sàn, không đập đầu búa."
    ]
   ],
   "hoiGV": [
    [
     "Why do long jumpers run before they jump?",
     "Vì sao vận động viên nhảy xa phải chạy lấy đà?",
     "To have a large velocity; by inertia they keep it in the air (để có vận tốc lớn và giữ nó khi bay)."
    ]
   ],
   "lenh": [
    [
     "Choose a or b and explain.",
     "Chọn a hoặc b và giải thích."
    ]
   ],
   "tu": [
    [
     "hammer",
     "/ˈhæmə(r)/",
     "búa"
    ],
    [
     "handle",
     "/ˈhændl/",
     "cán"
    ],
    [
     "run-up",
     "/ˈrʌn ʌp/",
     "chạy lấy đà"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, slide “2. Ứng dụng quán tính trong đời sống” (câu hỏi tra đầu búa: a) đập cán búa, b) đập đầu búa → chọn a). Các ví dụ giũ bụi, chạy lấy đà lấy từ trang bài học."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: quán tính và an toàn giao thông",
    "en": "Period 1 · Activity 4. Application: inertia and road safety"
   },
   "tieu": {
    "vi": "Quán tính và an toàn giao thông",
    "en": "Inertia and road safety"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Thắt dây an toàn** trên ô tô, tàu lượn cao tốc, máy bay: khi xe dừng đột ngột hoặc va chạm, người tiếp tục lao về phía trước; dây an toàn giữ người lại.",
       "en": "**Wear a seat belt** in a car, a roller coaster or a plane: when it stops suddenly or crashes, your body keeps moving forwards; the belt holds you back."
      },
      {
       "vi": "**Giữ khoảng cách an toàn**, không phóng nhanh, không phanh gấp: xe không dừng ngay mà còn chạy thêm một đoạn.",
       "en": "**Keep a safe distance**, do not speed, do not brake suddenly: a vehicle does not stop at once, it travels some more distance."
      },
      {
       "vi": "**Chằng buộc hàng hoá** chắc chắn; xe chở nặng phải đi chậm.",
       "en": "**Tie down loads** tightly; heavy vehicles must drive slowly."
      },
      {
       "vi": "Ngồi xe máy: đội mũ bảo hiểm, bám chắc; đứng trên xe buýt: bám tay vịn.",
       "en": "On a motorbike: wear a helmet and hold on; standing on a bus: hold the handrail."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao hành khách trên ô tô phải thắt dây an toàn?",
       "en": "Why must car passengers wear seat belts?"
      },
      "chon": [
       {
        "vi": "Để giữ người lại khi xe dừng đột ngột, vì người có quán tính",
        "en": "To hold the body back when the car stops suddenly, because the body has inertia"
       },
       {
        "vi": "Để xe chạy nhanh hơn",
        "en": "To make the car go faster"
       },
       {
        "vi": "Để giảm khối lượng của người",
        "en": "To reduce the passenger's mass"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khi phanh gấp/va chạm, người tiếp tục lao về phía trước do quán tính; dây an toàn tác dụng lực giữ người lại.",
       "en": "In sudden braking or a crash the body keeps moving forwards; the seat belt pulls it back."
      }
     }
    }
   ],
   "giang": [
    [
     "Many road accidents happen because of inertia.",
     "Nhiều tai nạn giao thông xảy ra do quán tính."
    ],
    [
     "Always wear a seat belt and keep a safe distance.",
     "Luôn thắt dây an toàn và giữ khoảng cách an toàn."
    ]
   ],
   "hoiGV": [
    [
     "Give one example of an accident caused by inertia and how to prevent it.",
     "Nêu một ví dụ tai nạn do quán tính và cách phòng tránh.",
     "A car brakes suddenly and the car behind hits it – keep a safe distance (xe phanh gấp, xe sau đâm vào – giữ khoảng cách)."
    ]
   ],
   "lenh": [
    [
     "Make a list of three safety rules with your group.",
     "Cùng nhóm lập danh sách ba quy tắc an toàn."
    ]
   ],
   "tu": [
    [
     "seat belt",
     "/ˈsiːt belt/",
     "dây an toàn"
    ],
    [
     "safe distance",
     "/seɪf ˈdɪstəns/",
     "khoảng cách an toàn"
    ],
    [
     "helmet",
     "/ˈhelmɪt/",
     "mũ bảo hiểm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, câu hỏi “thắt dây an toàn” và câu hỏi 5 “Giải thích nguyên nhân của nhiều vụ tai nạn giao thông liên quan đến quán tính…”; đúng yêu cầu Phụ lục I: đề xuất biện pháp phòng chống tai nạn (thắt dây an toàn, giữ khoảng cách khi phanh gấp). Danh sách quy tắc của nhóm là đầu vào cho dự án năng lực số ở slide sau."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: quán tính và an toàn giao thông",
    "en": "Period 1 · Activity 4. Application: inertia and road safety"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thí nghiệm Galilei: không cần lực để duy trì chuyển động; ma sát làm vật dừng lại.",
       "en": "Galileo's experiment: no force is needed to keep motion; friction makes objects stop."
      },
      {
       "vi": "**Định luật 1 Newton:** hợp lực bằng 0 ⇒ vật đứng yên tiếp tục đứng yên, vật chuyển động tiếp tục chuyển động thẳng đều.",
       "en": "**Newton's first law:** net force zero ⇒ an object at rest stays at rest; a moving object keeps moving at constant velocity."
      },
      {
       "vi": "Lực là nguyên nhân làm **thay đổi vận tốc**, không phải nguyên nhân duy trì chuyển động.",
       "en": "A force **changes velocity**; it does not keep motion going."
      },
      {
       "vi": "**Quán tính:** xu hướng bảo toàn vận tốc; khối lượng càng lớn, quán tính càng lớn. Luôn thắt dây an toàn, giữ khoảng cách an toàn.",
       "en": "**Inertia:** the tendency to keep velocity; more mass means more inertia. Always wear a seat belt and keep a safe distance."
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
       "vi": "Hoàn thành dự án nhóm: bài đăng Padlet và infographic/video “Quán tính và an toàn giao thông” (slide 18).",
       "en": "Finish the group project: your Padlet post and infographic/video “Inertia and road safety” (slide 18)."
      },
      {
       "vi": "Giải thích bằng quán tính: vì sao khi giũ quần áo, bụi bay ra? Vì sao xe tải chở nặng phải đi chậm?",
       "en": "Explain with inertia: why does dust fly off when we shake clothes? Why must heavy lorries drive slowly?"
      },
      {
       "vi": "Đọc trước Bài 15. Định luật 2 Newton.",
       "en": "Read Lesson 15. Newton's second law."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. If the net force is zero, the velocity does not change.",
     "Cùng tổng kết. Nếu hợp lực bằng 0, vận tốc không thay đổi."
    ],
    [
     "Inertia is everywhere. Stay safe on the road!",
     "Quán tính có ở khắp nơi. Hãy an toàn khi tham gia giao thông!"
    ],
    [
     "Next lesson: Newton's second law. Thank you, class. See you next time!",
     "Bài sau: định luật 2 Newton. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is inertia?",
     "Quán tính là gì?",
     "The tendency of an object to keep its velocity (xu hướng giữ nguyên vận tốc)."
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
   "meo": "Tóm tắt theo PowerPoint của thầy và trang bài học. Trang bai/vl10-b14-dinh-luat-1-newton có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 15. Định luật 2 Newton.",
      "en": "See you in Lesson 15. Newton's second law."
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
