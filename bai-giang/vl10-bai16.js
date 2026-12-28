/* Bài giảng song ngữ – Vật lí 10 – Bài 16. Định luật 3 Newton
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 16 Dinh luat III Niuton.ppt" (định dạng .ppt cũ, Google Drive). Công cụ đọc chữ
     của Drive không đọc được .ppt; đã tải tệp về, chuyển sang .pptx/PDF bằng LibreOffice để đọc chữ và xem ảnh các slide.
     Nội dung PowerPoint: khởi động “Sự tương tác” (ảnh va chạm ô tô, đá bóng, bi-a…); tình huống “Bình – An” trên ghế băng
     (hoạt hình, không có chữ); 1. Nhận xét (A tác dụng lên B, B tác dụng lên A); 2. Định luật – phiếu học tập (thời điểm
     xuất hiện, điểm đặt, phương, chiều, độ lớn); 3. Lực và phản lực (xuất hiện và mất đi đồng thời, hai lực trực đối,
     không cân bằng nhau; hình vật trên mặt bàn với N, P, P′); Vận dụng: Câu 1 bàn đạp xuất phát, Câu 2 chèo thuyền;
     ôn tập chủ đề ba định luật: BT1–BT3, Câu 1–7.
     Hình và công thức trong PowerPoint chỉ xem được qua ảnh; công thức F⃗_BA = −F⃗_AB viết lại theo SGK.
   - Phụ lục I và Phụ lục III: 1 tiết, tuần 14; năng lực số 1.2.NC1b, 2.4.NC1a, 3.1.NC1a; mục tiêu tích hợp AI;
     khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b16-dinh-luat-3-newton.json (tên tiếng Anh của bài, ví dụ quả táo – Trái Đất, hai bạn trượt ván).
   Hình (đều trong thư mục vl10-bai16/): luc-phan-luc.svg, nguoi-buoc-di.svg (bản song ngữ sao từ ../bai/hinh/vl10-b16-*.svg),
   sach-tren-ban.svg, truot-van.svg (sơ đồ minh hoạ tự vẽ).
   Rà soát 13/12/2026: kiểm lại kiến thức, công thức, mọi phép tính (đúng); sửa nghĩa tiếng Anh một phương án ở slide 10
   (“the boat has little inertia…” cho khớp tiếng Việt); hình sach-tren-ban: thay kí tự mũi tên vectơ (dễ lỗi phông) bằng
   mũi tên vẽ; hai hình dùng chung chuyển thành bản song ngữ trong vl10-bai16/ (sửa phụ đề công thức bị lệch, chữ tràn);
   hình mới truot-van.svg cho ví dụ hai bạn trên ván trượt (slide 11); thêm slide 12 thí nghiệm (phần thêm): mô phỏng PhET
   “Gravity Force Lab: Basics” và video NASA Johnson “STEMonstrations: Newton's Third Law of Motion” (YouTube dCF--YOjiOw);
   đánh số lại slide 13–21; thêm khbd (7 hoạt động, 1 tiết). Thầy xem lại: biểu thức vectơ SGK có thể in dạng
   F⃗_AB = −F⃗_BA (tương đương); tên ô “Force Values” trong mô phỏng PhET có thể khác tuỳ phiên bản.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình vật trên mặt bàn: PowerPoint kí hiệu lực vật ép lên bàn là P′; bài giảng dùng N⃗′ (áp lực của sách lên bàn) để
     nhấn mạnh đây là phản lực của N⃗, không phải trọng lực. Nếu thầy muốn giữ P′, sửa ở slide 9 và hình sach-tren-ban.svg.
   - Tình huống “Bình – An” trên ghế băng trong PowerPoint là hoạt hình không có chữ → chưa đưa vào bài giảng.
   - Ví dụ hai bạn trượt ván (50 kg, 40 kg, 100 N, 0,5 s) và quả táo 0,1 kg là số liệu minh hoạ (đã tính lại).
   - Các bài ôn định luật 1, 2 trong PowerPoint (BT1, BT2, Câu 1, 3, 5, 6, 7) đặt ở slide phần thêm và trò chơi; BT3
     (mặt phẳng nghiêng) đã dùng ở Bài 15.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (11'), HĐ3. (8'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai16",
 "tomTat": "../#/bai/bai-16-dinh-luat-3-newton",
 "tieuDe": {
  "vi": "Bài 16. Định luật 3 Newton",
  "en": "Lesson 16. Newton's third law"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 14 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video NASA.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the NASA video."
    },
    {
     "vi": "Hai lực kế lò xo (0–5 N) móc vào nhau; hai xe lăn hoặc hai ván trượt nhỏ để minh hoạ hai vật đẩy nhau.",
     "en": "Two spring balances (0–5 N) hooked together; two trolleys or small skateboards to show two objects pushing apart."
    },
    {
     "vi": "Phiếu học tập so sánh F⃗_AB và F⃗_BA (bảng 5 dòng ở slide 7); bảng phụ vẽ quyển sách trên bàn.",
     "en": "A worksheet comparing F⃗_AB and F⃗_BA (the 5-row table on slide 7); a board with the book-on-a-table diagram."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn định luật 1, định luật 2 Newton (Bài 14, 15); mỗi nhóm một điện thoại để đăng bài lên Padlet (làm ở nhà nếu lớp không có mạng).",
     "en": "Review Newton's first and second laws (Lessons 14, 15); one phone per group to post on Padlet (at home if there is no Internet in class)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Chương III. Động lực học), bài đăng Padlet giải thích súng giật/đi bộ viết bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Chapter 3. Dynamics) and write the Padlet post on recoil or walking in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Newton's third law",
     "am": "/ˈnjuːtənz θɜːd lɔː/",
     "nghia": "Định luật 3 Newton",
     "cau": "Newton's third law describes the action and reaction forces that a pair of interacting objects exert on each other."
    },
    {
     "tu": "exert",
     "am": "/ɪɡˈzɜːt/",
     "nghia": "tác dụng lực",
     "cau": "A footballer exerts a force on the ball when kicking it."
    },
    {
     "tu": "reaction force",
     "am": "/riˈækʃn fɔːs/",
     "nghia": "phản lực",
     "cau": "Object B exerts an equal and opposite reaction force on object A."
    },
    {
     "tu": "action–reaction pair",
     "am": "/ˈækʃn riˈækʃn peə(r)/",
     "nghia": "cặp lực và phản lực",
     "cau": "The force of your foot on the ground and the force of the ground on your foot form an action–reaction pair."
    },
    {
     "tu": "equal in magnitude",
     "am": "/ˈiːkwəl ɪn ˈmæɡnɪtjuːd/",
     "nghia": "bằng nhau về độ lớn",
     "cau": "The two forces in an action–reaction pair are always equal in magnitude."
    },
    {
     "tu": "opposite in direction",
     "am": "/ˈɒpəzɪt ɪn dəˈrekʃn/",
     "nghia": "ngược chiều",
     "cau": "The two forces act in opposite directions."
    },
    {
     "tu": "simultaneously",
     "am": "/ˌsɪmlˈteɪniəsli/",
     "nghia": "đồng thời",
     "cau": "The forces in an action–reaction pair always act simultaneously."
    },
    {
     "tu": "distinct objects",
     "am": "/dɪˈstɪŋkt ˈɒbdʒɪkts/",
     "nghia": "hai vật khác nhau",
     "cau": "An action–reaction pair always acts on two distinct objects."
    },
    {
     "tu": "normal force",
     "am": "/ˈnɔːml fɔːs/",
     "nghia": "lực pháp tuyến",
     "cau": "The table exerts an upward normal force on the book resting on it."
    },
    {
     "tu": "interact",
     "am": "/ˌɪntərˈækt/",
     "nghia": "tương tác",
     "cau": "When two objects interact, they exert forces on each other."
    },
    {
     "tu": "interaction",
     "am": "/ˌɪntərˈækʃn/",
     "nghia": "sự tương tác",
     "cau": "Forces are produced by the interaction between two objects."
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
       "Newton's third law states that when object A exerts a force on object B, object B simultaneously exerts a force on A that is equal in magnitude and opposite in direction."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định cặp lực và phản lực",
       "en": "Identifying an action–reaction pair"
      },
      "mau": [
       "The action is the force of … on …; the reaction is the force of … on ….",
       "The reaction to the force of my foot on the ground is the force of the ground on my foot."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân biệt với hai lực cân bằng",
       "en": "Contrasting with balanced forces"
      },
      "mau": [
       "These forces are not balanced because they act on two distinct objects.",
       "The weight and the normal force are balanced forces because they both act on the book."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng",
       "en": "Explaining everyday events"
      },
      "mau": [
       "The swimmer pushes the water backwards, so the water pushes the swimmer forwards."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi kể cảm nhận lúc đẩy tay bạn, đọc công thức “F B A equals minus F A B”, trình bày lời giải thích đi bộ/súng giật theo nhóm, trả lời trò chơi hộp quà và phiếu ra lớp.",
     "en": "Ss produce English when they describe the palm push, read the formula “F B A equals minus F A B”, present their group explanations of walking or recoil, answer the mystery-box questions and the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Định luật 3 Newton: F⃗_BA = −F⃗_AB; lực và phản lực xuất hiện, mất đi đồng thời, cùng giá, cùng độ lớn, ngược chiều, cùng loại, đặt vào hai vật khác nhau nên không cân bằng; kết hợp định luật 2: gia tốc tỉ lệ nghịch với khối lượng.",
     "en": "Newton's third law: F⃗_BA = −F⃗_AB; an action and its reaction appear and disappear simultaneously, act along the same line, are equal in magnitude, opposite in direction, of the same type and act on two distinct objects, so they do not balance; with the second law, the accelerations are inversely proportional to the masses."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, gọi tên cặp lực – phản lực, phân biệt với hai lực cân bằng và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to state the law, name action–reaction pairs, contrast them with balanced forces and explain everyday events."
    },
    "cognition": {
     "vi": "Phân tích lực tác dụng lên từng vật; phân loại cặp lực – phản lực và hai lực cân bằng; lập luận kết hợp định luật 2 và 3; đánh giá kết quả của công cụ AI bằng định luật vật lí.",
     "en": "Analyse the forces on each object; classify action–reaction pairs and balanced forces; reason with the second and third laws together; judge an AI tool's result with the laws of physics."
    },
    "culture": {
     "vi": "Đi bộ, chèo thuyền, bơi, bàn đạp xuất phát; an toàn: súng giật, va chạm xe tải – xe máy; công nghệ: tàu phản lực, tên lửa, crash test.",
     "en": "Walking, rowing, swimming, starting blocks; safety: gun recoil, lorry–motorbike crashes; technology: jet engines, rockets, crash tests."
    }
   },
   "phieu": {
    "tomTat": [
     "Newton's third law: whenever object A exerts a force on object B, object B simultaneously exerts an equal force in the opposite direction on object A. These two forces form an action–reaction pair.",
     "The two forces in an action–reaction pair are equal in magnitude, opposite in direction and act along the same line: F⃗_BA = −F⃗_AB.",
     "Action–reaction pairs always act on two distinct objects. They never act on the same object, so they are not balanced forces."
    ],
    "viDu": {
     "de": "A swimmer pushes backwards against the water with her hands and feet. Explain how she moves forwards, using Newton's third law.",
     "buoc": [
      "Step 1 – Identify the interacting objects and the action: the swimmer and the water; the swimmer exerts a backward force on the water.",
      "Step 2 – Apply Newton's third law: the water simultaneously exerts a force on the swimmer that is equal in magnitude and opposite in direction, so it points forwards (the reaction force). It acts on the swimmer, a distinct object.",
      "Step 3 – Conclude: the forward reaction force from the water pushes the swimmer forwards through the water; the harder she pushes the water backwards, the larger the forward force on her."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "reaction force",
        "phản lực"
       ],
       [
        "simultaneously",
        "đồng thời"
       ],
       [
        "distinct objects",
        "hai vật khác nhau"
       ],
       [
        "normal force",
        "lực pháp tuyến"
       ]
      ],
      "dap": "1 – phản lực; 2 – đồng thời; 3 – hai vật khác nhau; 4 – lực pháp tuyến."
     },
     {
      "loai": "chon",
      "de": "A book rests on a table. The table pushes up on the book with a normal force N. What is the reaction force to N, according to Newton's third law?",
      "chon": [
       "The weight of the book.",
       "The downward force exerted by the book on the table.",
       "The downward force exerted by the table on the floor.",
       "The upward force exerted by the floor on the table."
      ],
      "dung": 1,
      "dap": "B. N is the force of the table on the book, so its reaction is the force of the book on the table. The weight (A) also acts on the book, so it balances N but is not its reaction."
     },
     {
      "loai": "dungSai",
      "de": "A cannon fires a cannonball. The cannon exerts a large forward force on the cannonball, launching it out of the barrel. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "By Newton's third law, the cannonball exerts an equal and opposite force on the cannon at the same instant.",
        "dung": true
       },
       {
        "en": "This force causes the cannon to move backwards after firing.",
        "dung": true
       },
       {
        "en": "The force on the cannonball and the force on the cannon are a pair of balanced forces because they are equal and opposite.",
        "dung": false
       },
       {
        "en": "The cannon exerts a greater force on the cannonball than the cannonball exerts on the cannon because the cannonball moves much faster.",
        "dung": false
       }
      ],
      "dap": "a True: the forces act simultaneously. b True: this is recoil. c False: they act on two distinct objects, so they cannot balance. d False: the forces are equal in magnitude; the cannonball moves faster because its mass is much smaller (a = F/m)."
     },
     {
      "loai": "tinh",
      "de": "Two students on skateboards, A (60 kg) and B (45 kg), stand still and push each other. A exerts a force of 90 N on B for 0.4 s. Ignore friction. (a) What force does B exert on A? (b) Calculate the acceleration of each student. (c) Calculate the speed of each student when they stop pushing.",
      "dap": "(a) 90 N, opposite in direction (Newton's third law). (b) a_A = 90/60 = 1.5 m/s²; a_B = 90/45 = 2 m/s², in opposite directions. (c) v_A = 1.5 × 0.4 = 0.6 m/s; v_B = 2 × 0.4 = 0.8 m/s, moving apart."
     },
     {
      "loai": "giaiThich",
      "de": "A person jumps up from the ground. Identify the action–reaction pair of forces involved and explain how these forces allow the person to leave the ground.",
      "dap": "Action: the person's feet push down on the ground. Reaction: the ground pushes up on the person's feet (the normal force), equal in magnitude and opposite in direction. When the person pushes down hard, the upward force from the ground is greater than the person's weight, so the resultant force on the person is upwards and the person accelerates upwards and leaves the ground. (The weight and the ground's push are not an action–reaction pair: the reaction to the weight is the person's pull on the Earth.)"
     },
     {
      "loai": "giaiThich",
      "de": "Explain, using Newton's third law, how a helicopter stays in the air by pushing air downwards with its rotor blades.",
      "dap": "The rotor blades exert a downward force on the air. By Newton's third law, the air exerts an equal and opposite upward force on the blades, and so on the helicopter. When this upward force equals the helicopter's weight, the forces on the helicopter are balanced and it hovers; if the upward force is larger, it rises."
     },
     {
      "loai": "giaiThich",
      "de": "A horse pulls a cart forwards. Explain why the cart moves forwards even though the cart pulls back on the horse with an equal and opposite force. (Hint: consider Newton's second law and the force exerted by the ground on the horse.)",
      "dap": "The horse's pull acts on the cart and the cart's pull acts on the horse – two distinct objects, so the forces do not cancel. The cart speeds up if the horse's pull on it is greater than the friction on the cart (second law). The horse pushes the ground backwards with its hooves, so the ground pushes the horse forwards; if this forward force is greater than the cart's backward pull, the resultant force on the horse is forwards and the horse and cart move forwards together."
     },
     {
      "loai": "giaiThich",
      "de": "An astronaut is floating freely in space with no walls nearby. Suggest a way the astronaut could move towards a spacecraft and explain your answer using Newton's third law.",
      "dap": "The astronaut can throw an object (for example, a tool) in the direction away from the spacecraft. The astronaut exerts a force on the tool; the tool simultaneously exerts an equal and opposite force on the astronaut, pushing the astronaut towards the spacecraft. With no other forces, the astronaut then keeps moving at constant velocity (first law) until reaching the spacecraft."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); giữ ví dụ mẫu và câu 1–6 của tài liệu; thêm câu nối cột và câu tính hai bạn trên ván trượt (60 kg, 45 kg, 90 N, 0,4 s – tự soạn, đã kiểm tra); đáp án câu nhảy lên nói rõ trọng lực và phản lực của đất không phải cặp lực – phản lực."
   },
   "docCongThuc": [
    [
     "F⃗_BA = −F⃗_AB",
     "vector F B A equals minus vector F A B",
     "The force of B on A is equal in magnitude and opposite in direction to the force of A on B."
    ],
    [
     "F_AB = F_BA",
     "F A B equals F B A",
     "The two forces in an action–reaction pair are equal in magnitude."
    ],
    [
     "m_A·a_A = m_B·a_B",
     "m A a A equals m B a B",
     "The two objects feel equal forces, so mass times acceleration is the same for both."
    ],
    [
     "a_A/a_B = m_B/m_A",
     "a A over a B equals m B over m A",
     "The accelerations are inversely proportional to the masses: the lighter object accelerates more."
    ],
    [
     "N and N′",
     "N and N prime",
     "The normal force of the table on the book and the force of the book on the table form an action–reaction pair."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định luật 3 Newton, viết đúng F⃗_BA = −F⃗_AB và nêu đủ đặc điểm của lực và phản lực.",
      "en": "States Newton's third law, writes F⃗_BA = −F⃗_AB correctly and gives all the features of an action and its reaction."
     },
     {
      "vi": "Chỉ đúng điểm đặt; phân biệt cặp lực – phản lực với hai lực cân bằng (quyển sách trên bàn).",
      "en": "Shows the points of action correctly and tells an action–reaction pair from balanced forces (the book on a table)."
     },
     {
      "vi": "Giải thích hiện tượng (đi bộ, súng giật, chèo thuyền) và kết hợp định luật 2 tính gia tốc hai vật tương tác.",
      "en": "Explains everyday events (walking, recoil, rowing) and uses the second law to find the accelerations of two interacting objects."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: exert, reaction force, action–reaction pair, simultaneously, distinct objects.",
      "en": "Uses the key words correctly: exert, reaction force, action–reaction pair, simultaneously, distinct objects."
     },
     {
      "vi": "Đọc đúng công thức “F B A equals minus F A B”; nói được câu “The reaction to … is …”.",
      "en": "Reads the formula “F B A equals minus F A B” correctly and says “The reaction to … is …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức định luật 3 Newton và đọc bằng tiếng Anh.",
      "en": "Write Newton's third law as an equation and say it in English."
     },
     {
      "vi": "Khi em đi bộ, phản lực của lực chân đẩy mặt đất là lực nào? Lực đó hướng về phía nào?",
      "en": "When you walk, what is the reaction to the force of your foot on the ground? Which way does it point?"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng cụm “action–reaction pair” hoặc “simultaneously”.",
      "en": "Write one English sentence with “action–reaction pair” or “simultaneously”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Hai lực kế chỉ thế nào? (6 phút)",
     "en": "Activity 1. Warm-up: what do the two spring balances read? (6 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Tạo tình huống: khi A tác dụng lên B thì B có tác dụng lại A không; làm quen với các từ action, reaction, interaction.",
     "en": "Ask whether B acts back on A when A acts on B; meet the words action, reaction, interaction."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; bảng từ vựng Lesson 11 (slide 4); ví dụ va chạm ô tô, đá bóng, bi-a; hoạt động đẩy lòng bàn tay với bạn; câu hỏi nhanh.",
     "en": "Objectives, digital skills and AI; the Lesson 11 vocabulary list (slide 4); car crash, football and billiards; pushing palms with a partner; a quick question."
    },
    "sanPham": {
     "vi": "Học sinh trả lời “Có, luôn luôn”, nêu được cảm nhận khi đẩy tay bạn (bạn cũng đẩy lại mình).",
     "en": "Students answer “Yes, always” and describe the palm push (the partner pushes back)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài và mục tiêu (slide 1–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). Slide 5 (2 phút): chiếu các tình huống va chạm, yêu cầu từng cặp áp lòng bàn tay vào nhau và đẩy nhẹ: “Push your palm against your partner's palm.”",
      "en": "T greets the class and introduces the lesson and the objectives (slides 1–3, 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). Slide 5 (2 minutes): T shows the collisions and asks each pair to push their palms gently against each other.",
      "noi": [
       [
        "Good morning, class. Today we learn Newton's third law.",
        "Chào cả lớp. Hôm nay chúng ta học định luật 3 Newton."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Push your palm against your partner's palm. What do you feel?",
        "Áp lòng bàn tay vào tay bạn và đẩy nhẹ. Em cảm thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; làm theo cặp 30 giây, nói cảm nhận; chọn đáp án câu hỏi nhanh trên slide.",
      "en": "Ss read the vocabulary list and repeat the words after T; they work in pairs for 30 seconds and say what they feel; they choose the answer to the quick question on the slide.",
      "noi": [
       [
        "Listen and repeat: exert, simultaneously, equal in magnitude.",
        "Nghe và nhắc lại: exert, simultaneously, equal in magnitude."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 học sinh trả lời bằng câu tiếng Anh ngắn (“My partner pushes me back.”); lớp giơ tay chọn đáp án.",
      "en": "2–3 Ss answer in short English sentences (“My partner pushes me back.”); the class raises hands to choose the answer.",
      "noi": [
       [
        "Does your partner push you back?",
        "Bạn có đẩy lại em không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: tác dụng giữa các vật luôn là tác dụng hai chiều; dẫn vào câu hỏi “hai lực đó có đặc điểm gì?”.",
      "en": "T concludes: objects always act on each other in both directions – they interact; T leads in to the question “What are the features of these two forces?”.",
      "noi": [
       [
        "When two objects interact, they exert forces on each other. What are these forces like?",
        "Khi hai vật tương tác, chúng tác dụng lực lên nhau. Hai lực đó có đặc điểm gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Định luật 3 Newton (14 phút)",
     "en": "Activity 2.1. Newton's third law (14 min)"
    },
    "slide": [
     6,
     7
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu được định luật 3 Newton; viết được biểu thức vectơ F⃗_BA = −F⃗_AB.",
     "en": "State Newton's third law; write the vector form F⃗_BA = −F⃗_AB."
    },
    "noiDung": {
     "vi": "Các ví dụ tương tác (đá vật cứng, hai bạn trên ván trượt, nam châm – sắt); phát biểu định luật; phiếu học tập so sánh hai lực (thời điểm, điểm đặt, phương, chiều, độ lớn).",
     "en": "Examples of interactions; the statement of the law; a worksheet comparing the two forces (time, point of action, line, direction, size)."
    },
    "sanPham": {
     "vi": "Phiếu học tập đã điền: xuất hiện đồng thời; điểm đặt tại B / tại A; cùng giá; ngược chiều; bằng nhau. Định luật và công thức trong vở.",
     "en": "The completed worksheet; the law and the formula in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu ví dụ (slide 6), hỏi câu trắc nghiệm hai bạn trên ván trượt. Slide 7: phát phiếu học tập trống, giao: “Fill in the worksheet in pairs. You have three minutes.” Nếu có lực kế, cho hai học sinh móc hai lực kế vào nhau rồi kéo, cả lớp đọc số chỉ.",
      "en": "T gives the examples (slide 6) and asks the multiple-choice question about the two skaters. Slide 7: T hands out the blank worksheet: “Fill in the worksheet in pairs. You have three minutes.” If spring balances are available, two Ss hook them together and pull while the class reads both scales.",
      "noi": [
       [
        "Fill in the worksheet in pairs. You have three minutes.",
        "Điền phiếu học tập theo cặp. Các em có ba phút."
       ],
       [
        "Read the two spring balances. What do you notice?",
        "Đọc số chỉ hai lực kế. Các em nhận thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát hình hai vật A, B và số chỉ hai lực kế, thảo luận cặp, điền phiếu.",
      "en": "Ss look at the picture of objects A and B and the readings of the two spring balances, discuss in pairs and fill in the worksheet."
     },
     "baoCao": {
      "vi": "Đại diện 2 cặp đọc kết quả từng dòng; học sinh đọc công thức bằng tiếng Anh “F B A equals minus F A B”.",
      "en": "Two pairs read out their results row by row; Ss read the formula aloud in English: “F B A equals minus F A B”.",
      "noi": [
       [
        "Read the formula aloud: F B A equals minus F A B.",
        "Đọc to công thức: F B A bằng trừ F A B."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV hiện bảng đáp án, chốt định luật 3 và biểu thức vectơ; nhấn mạnh hai lực đặt vào hai vật khác nhau.",
      "en": "T shows the answer table and finalises the third law and its vector form; T stresses that the two forces act on two distinct objects.",
      "noi": [
       [
        "When A exerts a force on B, B simultaneously exerts a force on A that is equal in magnitude and opposite in direction.",
        "Khi A tác dụng lực lên B thì B đồng thời tác dụng lên A một lực bằng nhau về độ lớn và ngược chiều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Đặc điểm của lực và phản lực (11 phút)",
     "en": "Activity 2.2. Features of action and reaction forces (11 min)"
    },
    "slide": [
     8,
     13
    ],
    "tiet": 1,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu đặc điểm của lực và phản lực; chỉ ra điểm đặt; phân biệt cặp lực – phản lực với cặp lực cân bằng; giải thích đi bộ, bước từ thuyền lên bờ, súng giật, tàu phản lực; kết hợp định luật 3 và 2 giải bài toán hai vật tương tác. Đánh giá video/mô phỏng va chạm; hợp tác trên Padlet; vẽ sơ đồ lực bằng công cụ số; đánh giá kết quả của công cụ AI theo dõi chuyển động và AI trong crash test (NLc, NLb).",
     "en": "Give the features of action and reaction; show the points of action; tell them from balanced forces; explain walking, stepping out of a boat, recoil and jet engines; use the third and second laws together. Judge collision videos and simulations; work together on Padlet; draw force diagrams digitally; judge AI tracking results and AI in crash tests."
    },
    "noiDung": {
     "vi": "Bốn đặc điểm của lực và phản lực; quyển sách trên bàn (N⃗, N⃗′, P⃗) và bảng so sánh; giải thích hiện tượng theo nhóm; ví dụ hai bạn trên ván trượt, Trái Đất – quả táo, xe tải – xe máy; mô phỏng PhET và video NASA (phần thêm). Bốn nhiệm vụ trên slide 13; câu hỏi đánh giá kết quả AI “50 N và 30 N”.",
     "en": "Four features; the book on a table (N⃗, N⃗′, P⃗) and the comparison table; group explanations; skaters, the Earth and an apple, a lorry and a motorbike; the PhET simulation and the NASA video (extra). The four tasks on slide 13; the question on the AI result “50 N and 30 N”."
    },
    "sanPham": {
     "vi": "Đáp án câu hỏi nhanh (D; F₁ = F₂); chỉ đúng hai lực đặt vào quyển sách; lời giải thích của các nhóm; lời giải a_A = 2 m/s², a_B = 2,5 m/s², v_A = 1 m/s, v_B = 1,25 m/s. Câu trả lời: kết quả AI không đáng tin vì trái định luật 3; bài đăng Padlet của nhóm (làm ở nhà).",
     "en": "Quick-question answers (D; F₁ = F₂); the two forces on the book; group explanations; a_A = 2 m/s², a_B = 2.5 m/s², v_A = 1 m/s, v_B = 1.25 m/s. The answer: the AI result breaks the third law, so it is not reliable; each group's Padlet post (homework)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao học sinh đọc và nói lại bốn đặc điểm (slide 8); chiếu hình quyển sách trên bàn, hỏi “Is the weight P the reaction to N?” (slide 9); chia 4 nhóm giải thích hiện tượng (slide 10): nhóm 1, 2 đi bộ, nhóm 3, 4 súng giật; giao ví dụ ván trượt và câu xe tải – xe máy (slide 11). Slide 12 (nếu còn thời gian): yêu cầu dự đoán trước khi chạy mô phỏng hoặc xem đoạn video hai phi hành gia đẩy nhau. GV giới thiệu nhanh bốn nhiệm vụ (slide 13, 3 phút), nêu câu hỏi đánh giá kết quả của phần mềm AI.",
      "en": "T asks Ss to read and repeat the four features (slide 8); T shows the book on a table and asks “Is the weight P the reaction to N?” (slide 9); T divides the class into 4 groups to explain everyday events (slide 10): groups 1 and 2 – walking, groups 3 and 4 – gun recoil; T gives the skateboard example and the lorry–motorbike question (slide 11). Slide 12 (if there is time): Ss predict before T runs the simulation or plays the clip of two astronauts pushing each other. T briefly introduces the four tasks (slide 13, 3 minutes) and asks the question about judging the AI software's result.",
      "noi": [
       [
        "Is the weight P the reaction to the normal force N? Why or why not?",
        "Trọng lực P có phải phản lực của N không? Vì sao?"
       ],
       [
        "Groups 1 and 2, explain walking. Groups 3 and 4, explain gun recoil.",
        "Nhóm 1 và 2 giải thích việc đi bộ. Nhóm 3 và 4 giải thích súng giật."
       ],
       [
        "The AI says the forces are 50 N and 30 N. Can we trust this result?",
        "AI cho kết quả hai lực 50 N và 30 N. Có tin được kết quả này không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp/nhóm 2 phút, vẽ sơ đồ lực vào vở, tính gia tốc bằng máy tính; ghi dự đoán rồi quan sát mô phỏng/video. Học sinh suy nghĩ cá nhân 30 giây, chọn đáp án và nêu lí do có thể gây sai (hình mờ, vật bị che, sai khối lượng).",
      "en": "Ss discuss in pairs or groups for 2 minutes, draw force diagrams in their notebooks and calculate the accelerations; they write a prediction and then watch the simulation or video. Ss think alone for 30 seconds, choose an answer and suggest what could cause the error (a blurred image, a hidden object, a wrong mass).",
      "noi": [
       [
        "Draw the two forces. Which object does each force act on?",
        "Vẽ hai lực. Mỗi lực đặt vào vật nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng chỉ điểm đặt các lực trên hình; đại diện nhóm trình bày bằng tiếng Anh ngắn (“The ground pushes my foot forwards.”); một học sinh giải ví dụ ván trượt. 2 học sinh giải thích lựa chọn; lớp bổ sung nguyên nhân sai.",
      "en": "Ss come to the board and show the points of action of the forces; group representatives present in short English sentences (“The ground pushes my foot forwards.”); one S solves the skateboard example. Two Ss explain their choice; the class adds other possible causes of error.",
      "noi": [
       [
        "Use this sentence: “The reaction to … is …”.",
        "Dùng mẫu câu: “Phản lực của … là …”."
       ],
       [
        "Why is the result wrong? Which law does it break?",
        "Vì sao kết quả sai? Nó trái với định luật nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lực và phản lực trực đối, cùng loại, đặt vào hai vật khác nhau nên không cân bằng; lực bằng nhau nhưng gia tốc tỉ lệ nghịch với khối lượng. Thiếu giờ thì bỏ slide 12, giao xem video ở nhà. GV nhấn mạnh: luôn kiểm chứng kết quả của AI bằng định luật vật lí; giao nhiệm vụ Padlet và phân tích video (Tracker) về nhà theo nhóm.",
      "en": "T concludes: an action and its reaction are equal and opposite, of the same type and act on two distinct objects, so they do not balance; the forces are equal, but the accelerations are inversely proportional to the masses. If time is short, skip slide 12 and give the video as homework. T stresses: always check an AI's result against the laws of physics; T gives the Padlet task and the video analysis (Tracker) as group homework.",
      "noi": [
       [
        "An action–reaction pair always acts on two distinct objects, so the forces never balance.",
        "Cặp lực và phản lực luôn đặt vào hai vật khác nhau nên không bao giờ cân bằng."
       ],
       [
        "Always check AI results with the laws of physics.",
        "Luôn kiểm chứng kết quả của AI bằng định luật vật lí."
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
     14,
     18
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố định luật 3 và ôn định luật 1, 2 qua bài tập, câu hỏi; luyện từ vựng tiếng Anh. Hệ thống từ vựng và kiến thức; hệ thống hoá ba định luật Newton làm khung sơ đồ tư duy; giao nhiệm vụ về nhà.",
     "en": "Practise the third law and review the first and second laws; practise English words. Sum up words and ideas; put the three laws together as a mind-map frame; give homework."
    },
    "noiDung": {
     "vi": "BT1, BT2 và câu trắc nghiệm ôn tập (phần thêm, slide 14); trò chơi hộp quà 7 hộp (slide 15). Ghép thẻ Anh – Việt; đúng/sai (phần thêm); bảng ba định luật; Ghi nhớ; nhiệm vụ về nhà.",
     "en": "Problems 1, 2 and a review question (extra, slide 14); the 7-box game (slide 15). Match the cards; true or false (extra); the three-laws table; Remember box; homework."
    },
    "sanPham": {
     "vi": "Lời giải 10 m/s; −400 N; điểm của các đội. Kết quả trò chơi; bảng ba định luật trong vở; nhiệm vụ về nhà ghi lại.",
     "en": "Answers 10 m/s and −400 N; team scores. Game results; the three-laws table in notebooks; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò chơi hộp quà theo 4 đội (slide 15, 3 phút, khoảng 4–5 hộp): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. Slide 14 giao về nhà nếu thiếu giờ. GV mời mỗi đội một bạn lên ghép thẻ để kiểm tra nhanh từ vựng (slide 16, 2 phút); chiếu bảng ba định luật (slide 18, 1 phút) và tổng kết, phiếu ra lớp (slide 20); slide 17 dùng khi còn giờ.",
      "en": "T runs the mystery-box game for 4 teams (slide 15, 3 minutes, about 4–5 boxes): an answer in English scores 2 points, in Vietnamese 1 point. Slide 14 is homework if time is short. T invites one S from each team to match the cards as a quick vocabulary check (slide 16, 2 minutes); T shows the three-laws table (slide 18, 1 minute) and the summary and exit ticket (slide 20); slide 17 is used if there is time.",
      "noi": [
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
      "vi": "Các đội chọn hộp, bàn 20 giây rồi trả lời; tính gia tốc bằng máy tính. Học sinh ghép thẻ, đọc to thuật ngữ tiếng Anh; xem bảng ba định luật (chép ở nhà); viết phiếu ra lớp.",
      "en": "The teams choose a box, discuss for 20 seconds and answer; they calculate accelerations with a calculator. Ss match the cards and read the English terms aloud; they look at the three-laws table (to copy at home); they write the exit ticket.",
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
      "vi": "Đội trả lời; GV mở đáp án, cộng điểm. Đội ghép nhanh, đúng được khen; 1 học sinh phát biểu định luật 3 bằng một câu tiếng Anh; nộp phiếu ra lớp.",
      "en": "A team answers; T shows the answer and gives points. The fastest correct team is praised; one S states the third law in one English sentence; Ss hand in the exit ticket.",
      "noi": [
       [
        "Is that right? Can the other teams add anything?",
        "Đúng chưa? Các đội khác có bổ sung gì không?"
       ],
       [
        "Can you state the third law in one sentence?",
        "Em phát biểu định luật 3 trong một câu được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nghĩ lực của vật nặng lớn hơn; cộng lực và phản lực như hai lực cân bằng. GV giao: vẽ sơ đồ tư duy ba định luật; đăng Padlet giải thích súng giật/đi bộ kèm sơ đồ lực; làm bài slide 14; đọc trước Bài 17. Chào lớp (slide 21).",
      "en": "T corrects common mistakes: thinking that the heavier object exerts the bigger force, and adding an action and its reaction as if they were balanced forces. T gives homework: draw a mind map of the three laws; post on Padlet an explanation of gun recoil or walking with a force diagram; do the problems on slide 14; read Lesson 17. T says goodbye (slide 21).",
      "noi": [
       [
        "Remember: the two forces are always equal in magnitude, even if the masses are different.",
        "Nhớ: hai lực luôn bằng nhau về độ lớn, dù khối lượng khác nhau."
       ],
       [
        "Forces always come in pairs. See you next lesson!",
        "Lực luôn xuất hiện theo cặp. Hẹn gặp lại buổi sau!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: ô tô chạy được nhờ lực nào? (6 phút)",
     "en": "Activity 4. Application: what force makes a car move? (6 min)"
    },
    "slide": [
     19,
     21
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Vận dụng định luật 3 giải thích tác dụng của bàn đạp xuất phát và cách chèo thuyền tiến, lùi. Hệ thống từ vựng và kiến thức; hệ thống hoá ba định luật Newton làm khung sơ đồ tư duy; giao nhiệm vụ về nhà.",
     "en": "Use the third law to explain starting blocks and how to row forwards or backwards. Sum up words and ideas; put the three laws together as a mind-map frame; give homework."
    },
    "noiDung": {
     "vi": "Câu 1, Câu 2 (theo PowerPoint của thầy); câu hỏi nhanh về hướng gạt nước. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); bảng ba định luật; Ghi nhớ; nhiệm vụ về nhà.",
     "en": "Questions 1 and 2 (from the teacher's PowerPoint); a quick question about the paddle. Match the cards; true or false (extra); the three-laws table; Remember box; homework."
    },
    "sanPham": {
     "vi": "Lời giải thích của học sinh; đáp án “gạt nước về phía sau”. Kết quả trò chơi; bảng ba định luật trong vở; nhiệm vụ về nhà ghi lại.",
     "en": "Students' explanations; the answer “push the water backwards”. Game results; the three-laws table in notebooks; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu hai câu hỏi (slide 19), yêu cầu học sinh diễn tả động tác chèo bằng tay: “Show the paddle movement with your arms.” GV mời mỗi đội một bạn lên ghép thẻ để kiểm tra nhanh từ vựng (slide 16, 2 phút); chiếu bảng ba định luật (slide 18, 1 phút) và tổng kết, phiếu ra lớp (slide 20); slide 17 dùng khi còn giờ.",
      "en": "T asks the two questions (slide 19) and asks Ss to show the paddle movement with their arms. T invites one S from each team to match the cards as a quick vocabulary check (slide 16, 2 minutes); T shows the three-laws table (slide 18, 1 minute) and the summary and exit ticket (slide 20); slide 17 is used if there is time.",
      "noi": [
       [
        "Show the paddle movement with your arms.",
        "Dùng tay diễn tả động tác chèo."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút. Học sinh ghép thẻ, đọc to thuật ngữ tiếng Anh; xem bảng ba định luật (chép ở nhà); viết phiếu ra lớp.",
      "en": "Ss discuss in pairs for 1 minute. Ss match the cards and read the English terms aloud; they look at the three-laws table (to copy at home); they write the exit ticket.",
      "noi": [
       [
        "You have one minute. Discuss with your partner.",
        "Các em có một phút. Thảo luận với bạn."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; lớp chọn đáp án câu hỏi nhanh. Đội ghép nhanh, đúng được khen; 1 học sinh phát biểu định luật 3 bằng một câu tiếng Anh; nộp phiếu ra lớp.",
      "en": "Some Ss answer; the class chooses the answer to the quick question. The fastest correct team is praised; one S states the third law in one English sentence; Ss hand in the exit ticket.",
      "noi": [
       [
        "To move the boat forwards, which way do you push the water?",
        "Muốn thuyền tiến lên, em gạt nước về phía nào?"
       ],
       [
        "Can you state the third law in one sentence?",
        "Em phát biểu định luật 3 trong một câu được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: muốn tiến về phía trước phải đẩy vật khác (đất, bàn đạp, nước) về phía sau. GV giao: vẽ sơ đồ tư duy ba định luật; đăng Padlet giải thích súng giật/đi bộ kèm sơ đồ lực; làm bài slide 14; đọc trước Bài 17. Chào lớp (slide 21).",
      "en": "T concludes: to move forwards, we must push something else (the ground, the starting block, the water) backwards. T gives homework: draw a mind map of the three laws; post on Padlet an explanation of gun recoil or walking with a force diagram; do the problems on slide 14; read Lesson 17. T says goodbye (slide 21).",
      "noi": [
       [
        "To move forwards, push something else backwards.",
        "Muốn tiến lên, hãy đẩy vật khác về phía sau."
       ],
       [
        "Forces always come in pairs. See you next lesson!",
        "Lực luôn xuất hiện theo cặp. Hẹn gặp lại buổi sau!"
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
    "vi": "Bài 16. Định luật 3 Newton",
    "en": "Lesson 16. Newton's third law"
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
      "vi": "Thời lượng: 1 tiết · Tuần 14 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 14 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we learn Newton's third law, the last of Newton's three laws of motion.",
     "Hôm nay chúng ta học định luật 3 Newton, định luật cuối cùng trong ba định luật chuyển động của Newton."
    ],
    [
     "When you push something, does it push you back?",
     "Khi em đẩy một vật, vật có đẩy lại em không?"
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 16, please.",
     "Các em mở sách đến Bài 16."
    ]
   ],
   "tu": [
    [
     "third law",
     "/θɜːd lɔː/",
     "định luật thứ ba"
    ],
    [
     "interaction",
     "/ˌɪntərˈækʃn/",
     "sự tương tác"
    ],
    [
     "laws of motion",
     "/lɔːz əv ˈməʊʃn/",
     "các định luật chuyển động"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 1 tiết (Phụ lục III: tuần 14). Tiến trình: từ vựng (slide 4, bảng từ Lesson 11 của tài liệu Bộ GD&ĐT), khởi động “Sự tương tác” (5), I. Nhận xét (6), II. Định luật 3 – phiếu học tập (7), III. Lực và phản lực, phân biệt với lực cân bằng (8–9), giải thích hiện tượng, kết hợp định luật 2 (10–11), năng lực số/AI (13), vận dụng (14), trò chơi, củng cố, hệ thống hoá ba định luật, tổng kết (16–17, 19–20). Slide 12 (thí nghiệm: mô phỏng PhET và video NASA), 15 và 18 là phần thêm (ôn tập ba định luật – theo phần ôn tập trong PowerPoint của thầy). PowerPoint .ppt cũ đã đọc được sau khi chuyển định dạng."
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
       "vi": "Phát biểu được định luật 3 Newton; viết được biểu thức vectơ F⃗_BA = −F⃗_AB.",
       "en": "State Newton's third law; write the vector form F⃗_BA = −F⃗_AB."
      },
      {
       "vi": "Chỉ ra điểm đặt của lực và phản lực; phân biệt cặp lực – phản lực với cặp lực cân bằng.",
       "en": "Show where an action and its reaction act; tell an action–reaction pair from a pair of balanced forces."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải thích hiện tượng (bước từ thuyền lên bờ, súng giật, tàu phản lực, đi bộ); kết hợp định luật 3 và định luật 2 giải bài toán hệ vật tương tác.",
      "en": "**Skills**: explain everyday events (stepping out of a boat, gun recoil, jet engines, walking); use the third and second laws together for interacting objects."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: trung thực khi quan sát, ghi chép thí nghiệm; chăm chỉ hệ thống hoá ba định luật bằng sơ đồ tư duy; tỉ mỉ khi vẽ sơ đồ lực.",
      "en": "**Attitudes**: be honest when you observe and record; work hard to summarise the three laws in a mind map; be careful when you draw force diagrams."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn that forces always come in pairs.",
     "Chúng ta sẽ học rằng lực luôn xuất hiện theo từng cặp."
    ]
   ],
   "hoiGV": [
    [
     "Can a force act alone, with no other force?",
     "Một lực có thể xuất hiện một mình, không có lực nào đi kèm không?",
     "No – we will see that forces come in pairs (không, lực luôn xuất hiện theo cặp)."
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
     "pair",
     "/peə(r)/",
     "cặp"
    ],
    [
     "action",
     "/ˈækʃn/",
     "lực tác dụng"
    ],
    [
     "reaction",
     "/riˈækʃn/",
     "phản lực"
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
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ dữ liệu, thông tin và nội dung số thông qua nhiều công cụ số phù hợp. Cụ thể trong bài: HS chia sẻ hình ảnh hoặc clip về cặp lực – phản lực qua kênh học tập số của lớp, chỉ rõ hai vật tương tác, ghi nguồn (Hoạt động 4, làm tại nhà). Minh chứng: bài chia sẻ kèm giải thích và ít nhất 1 góp ý cho bạn.",
         "en": "Share data, information and digital content through a range of suitable digital tools."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Dùng công cụ phân tích video có thuật toán theo dõi tự động (tracking) để xác định cặp lực – phản lực trong va chạm.",
         "en": "Use video analysis tools with automatic tracking to find action–reaction pairs in collisions."
        }
       ],
       [
        {
         "vi": "NLb",
         "en": "NLb"
        },
        {
         "vi": "Đánh giá độ chính xác, độ tin cậy của AI dùng trong thử nghiệm va chạm ô tô (crash test).",
         "en": "Judge how accurate and reliable AI is in car crash tests."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "We will look at slow-motion videos and use AI tracking tools.",
     "Chúng ta sẽ xem video quay chậm và dùng công cụ theo dõi tự động bằng AI."
    ],
    [
     "We must always check if the results make sense.",
     "Chúng ta phải luôn kiểm tra kết quả có hợp lí không."
    ]
   ],
   "hoiGV": [
    [
     "What is a crash test?",
     "Thử nghiệm va chạm là gì?",
     "Crashing a car on purpose with dummies to test safety (cho xe va chạm có chủ đích để kiểm tra an toàn)."
    ]
   ],
   "tu": [
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "quay chậm"
    ],
    [
     "tracking",
     "/ˈtrækɪŋ/",
     "theo dõi tự động"
    ],
    [
     "crash test",
     "/kræʃ test/",
     "thử nghiệm va chạm"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 2.2.NC1a (bảng chỉ ghi mã này). Thực hiện ở slide 13 (thí nghiệm kiểm chứng ở slide 12); sơ đồ lực vẽ bằng công cụ số giao về nhà."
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
        "Newton's third law",
        "Định luật 3 Newton",
        "Newton's third law describes the action and reaction forces that a pair of interacting objects exert on each other."
       ],
       [
        "exert",
        "tác dụng lực",
        "A footballer exerts a force on the ball when kicking it."
       ],
       [
        "reaction force",
        "phản lực",
        "Object B exerts an equal and opposite reaction force on object A."
       ],
       [
        "action–reaction pair",
        "cặp lực và phản lực",
        "The force of your foot on the ground and the force of the ground on your foot form an action–reaction pair."
       ],
       [
        "equal in magnitude",
        "bằng nhau về độ lớn",
        "The two forces in an action–reaction pair are always equal in magnitude."
       ],
       [
        "opposite in direction",
        "ngược chiều",
        "The two forces act in opposite directions."
       ],
       [
        "simultaneously",
        "đồng thời",
        "The forces in an action–reaction pair always act simultaneously."
       ],
       [
        "distinct objects",
        "hai vật khác nhau",
        "An action–reaction pair always acts on two distinct objects."
       ],
       [
        "normal force",
        "lực pháp tuyến",
        "The table exerts an upward normal force on the book resting on it."
       ],
       [
        "interact",
        "tương tác",
        "When two objects interact, they exert forces on each other."
       ],
       [
        "interaction",
        "sự tương tác",
        "Forces are produced by the interaction between two objects."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Khi A tác dụng lực lên B thì B đồng thời tác dụng lên A một lực bằng nhau về độ lớn và ngược chiều.”",
       "en": "Useful language: “When A exerts a force on B, B simultaneously exerts a force on A that is equal in magnitude and opposite in direction.”"
      },
      {
       "vi": "Mẫu câu: “Lực và phản lực không cân bằng nhau vì chúng đặt vào hai vật khác nhau.”",
       "en": "Useful language: “An action and its reaction do not balance because they act on two distinct objects.”"
      },
      {
       "vi": "Mẫu câu: “Phản lực của lực chân đẩy đất là lực đất đẩy chân.”",
       "en": "Useful language: “The reaction to the force of my foot on the ground is the force of the ground on my foot.”"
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
     "Listen and repeat: exert, simultaneously, equal in magnitude.",
     "Nghe và nhắc lại: exert, simultaneously, equal in magnitude."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “đồng thời”?",
     "Từ nào có nghĩa là “đồng thời”?",
     "Simultaneously."
    ],
    [
     "A footballer kicks a ball. Who exerts a force on whom?",
     "Cầu thủ đá quả bóng. Ai tác dụng lực lên ai?",
     "The footballer exerts a force on the ball, and the ball exerts a force on the footballer's foot."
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
     "simultaneously",
     "/ˌsɪmlˈteɪniəsli/",
     "đồng thời"
    ],
    [
     "exert",
     "/ɪɡˈzɜːt/",
     "tác dụng (lực)"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "distinct",
     "/dɪˈstɪŋkt/",
     "khác nhau, riêng biệt"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (exert, simultaneously, magnitude); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 5 từ (reaction force, action–reaction pair, interaction, simultaneously, normal force) bằng trò chơi ghép thẻ (slide 16). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Bảng có 11 dòng như tài liệu; lớp yếu có thể chỉ đọc mẫu 6 dòng đầu. Tài liệu gọi N là “normal force” (lực pháp tuyến); bài giảng gọi là phản lực của bàn – cùng một lực. Từ khoá lấy đúng bảng từ vựng Lesson 11 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Hai lực kế chỉ thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: what do the two spring balances read?"
   },
   "tieu": {
    "vi": "Sự tương tác",
    "en": "Interactions"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hai ô tô va chạm: **cả hai** xe đều bị móp.",
       "en": "Two cars crash: **both** cars are damaged."
      },
      {
       "vi": "Chân đá vào quả bóng: bóng bay đi, chân cũng cảm thấy lực của bóng.",
       "en": "A foot kicks a ball: the ball flies away, and the foot also feels a force from the ball."
      },
      {
       "vi": "Bi-a: bi cái đập vào bi khác, bi cái cũng bị chậm lại hoặc bật lại.",
       "en": "Billiards: the cue ball hits another ball, and the cue ball also slows down or bounces back."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi vật A tác dụng lực lên vật B, vật B có tác dụng lực lại vật A không?",
       "en": "When object A pushes on object B, does B push back on A?"
      },
      "chon": [
       {
        "vi": "Có, luôn luôn",
        "en": "Yes, always"
       },
       {
        "vi": "Chỉ khi B nặng hơn A",
        "en": "Only if B is heavier than A"
       },
       {
        "vi": "Không bao giờ",
        "en": "Never"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tác dụng giữa các vật luôn là tác dụng hai chiều (tương tác). Hôm nay ta tìm hiểu quy luật của nó.",
       "en": "Objects always act on each other in both directions (they interact). Today we learn the rule."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at these pictures: a car crash, a football, billiard balls.",
     "Nhìn các tình huống: va chạm ô tô, quả bóng, bi-a."
    ],
    [
     "In each case, two objects act on each other.",
     "Trong mỗi trường hợp, hai vật tác dụng lên nhau."
    ],
    [
     "We call this an interaction.",
     "Ta gọi đó là sự tương tác."
    ]
   ],
   "hoiGV": [
    [
     "Push the wall with your hand. What do you feel?",
     "Lấy tay đẩy vào tường. Em cảm thấy gì?",
     "The wall pushes my hand back (tường đẩy lại tay)."
    ]
   ],
   "lenh": [
    [
     "Push your palm against your partner's palm.",
     "Áp lòng bàn tay vào tay bạn và đẩy nhẹ."
    ]
   ],
   "tu": [
    [
     "crash",
     "/kræʃ/",
     "va chạm"
    ],
    [
     "billiards",
     "/ˈbɪliədz/",
     "bi-a"
    ],
    [
     "interact",
     "/ˌɪntərˈækt/",
     "tương tác"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide bìa “Inelastic Collisions” và slide “Sự tương tác” (ảnh ô tô va chạm, đá bóng, bi-a, đi bộ…). Cho học sinh làm ngay hoạt động đẩy tay với bạn. Tình huống “Bình – An” trên ghế băng trong PowerPoint là hoạt hình – thầy/cô có thể chiếu thêm từ PowerPoint gốc. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút); để tiết học vẫn 45 phút, khởi động giảm 3 → 2 phút (chỉ đẩy tay với bạn 30 giây và câu hỏi nhanh, từ interact/interaction đã gặp ở slide từ vựng), trò chơi hộp quà (slide 15) 4 → 3 phút, bảng hệ thống hoá ba định luật (slide 18) 2 → 1 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Định luật 3 Newton",
    "en": "Period 1 · Activity 2.1. Newton's third law"
   },
   "tieu": {
    "vi": "1. Nhận xét",
    "en": "1. Observations"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khi vật A tác dụng lên vật B thì vật B cũng tác dụng lại vật A. Tác dụng giữa các vật bao giờ cũng là **tác dụng hai chiều** – ta nói hai vật **tương tác** với nhau.",
       "en": "When object A acts on object B, B also acts on A. Objects always act on each other **both ways** – we say the two objects **interact**."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Đá mạnh vào vật cứng thì đau chân.",
       "en": "Kick a hard object and your foot hurts."
      },
      {
       "vi": "Hai bạn đứng trên ván trượt, một bạn đẩy bạn kia: **cả hai** cùng lùi ra xa nhau.",
       "en": "Two friends stand on skateboards. One pushes the other: **both** move apart."
      },
      {
       "vi": "Nam châm hút miếng sắt, miếng sắt cũng hút lại nam châm.",
       "en": "A magnet pulls a piece of iron, and the iron also pulls the magnet."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bạn An đứng trên ván trượt đẩy bạn Bình (cũng đứng trên ván trượt). Điều gì xảy ra?",
       "en": "An stands on a skateboard and pushes Binh (also on a skateboard). What happens?"
      },
      "chon": [
       {
        "vi": "Cả hai cùng chuyển động ra xa nhau",
        "en": "Both move away from each other"
       },
       {
        "vi": "Chỉ Bình chuyển động",
        "en": "Only Binh moves"
       },
       {
        "vi": "Chỉ An chuyển động",
        "en": "Only An moves"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "An đẩy Bình thì Bình cũng đẩy lại An, nên cả hai cùng lùi ra.",
       "en": "An pushes Binh, so Binh pushes An back; both move away."
      }
     }
    }
   ],
   "giang": [
    [
     "Forces never come alone. If A pushes B, B pushes A.",
     "Lực không bao giờ xuất hiện đơn lẻ. A đẩy B thì B đẩy A."
    ],
    [
     "Even if only one friend pushes, both friends move.",
     "Dù chỉ một bạn đẩy, cả hai bạn đều chuyển động."
    ]
   ],
   "hoiGV": [
    [
     "Give another example of an interaction.",
     "Nêu thêm một ví dụ về tương tác.",
     "A hammer hits a nail; the nail pushes the hammer back (búa đóng đinh, đinh tác dụng lại búa)."
    ]
   ],
   "lenh": [
    [
     "Give one example with your partner.",
     "Cùng bạn nêu một ví dụ."
    ]
   ],
   "tu": [
    [
     "magnet",
     "/ˈmæɡnət/",
     "nam châm"
    ],
    [
     "skateboard",
     "/ˈskeɪtbɔːd/",
     "ván trượt"
    ],
    [
     "both ways",
     "/bəʊθ weɪz/",
     "hai chiều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “1. Nhận xét” (Ví dụ?; sơ đồ “A tác dụng lên B – B tác dụng lên A”). Các ví dụ lấy từ trang bài học vl10-b16. Có thể dùng tên Bình – An như tình huống trong PowerPoint."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Định luật 3 Newton",
    "en": "Period 1 · Activity 2.1. Newton's third law"
   },
   "tieu": {
    "vi": "2. Định luật 3 Newton",
    "en": "2. Newton's third law"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai16/luc-phan-luc.svg",
        "w": 560,
        "h": 440,
        "alt": "Hai vật A và B đẩy nhau: lực do B tác dụng lên A và lực do A tác dụng lên B cùng giá, cùng độ lớn, ngược chiều",
        "chu": {
         "vi": "F⃗_AB đặt vào B, F⃗_BA đặt vào A.",
         "en": "F⃗_AB acts on B; F⃗_BA acts on A."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Định luật 3 Newton:** Trong mọi trường hợp, khi vật A tác dụng lên vật B một lực thì vật B cũng tác dụng lại vật A một lực. Hai lực này có cùng giá, cùng độ lớn nhưng ngược chiều.",
          "en": "**Newton's third law:** Whenever object A exerts a force on object B, object B exerts a force on object A. The two forces have the same line of action and the same size but opposite directions."
         },
         {
          "vi": "**F⃗_BA = −F⃗_AB**",
          "en": "**F⃗_BA = −F⃗_AB**"
         }
        ]
       },
       {
        "p": {
         "vi": "F⃗_AB: lực do A tác dụng lên B; F⃗_BA: lực do B tác dụng lên A.",
         "en": "F⃗_AB: the force of A on B; F⃗_BA: the force of B on A."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Phiếu học tập** – so sánh hai lực:",
      "en": "**Worksheet** – compare the two forces:"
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
        "vi": "F⃗_AB",
        "en": "F⃗_AB"
       },
       {
        "vi": "F⃗_BA",
        "en": "F⃗_BA"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thời điểm xuất hiện (mất đi)",
         "en": "When they appear (disappear)"
        },
        {
         "vi": "đồng thời",
         "en": "at the same time"
        },
        {
         "vi": "đồng thời",
         "en": "at the same time"
        }
       ],
       [
        {
         "vi": "Điểm đặt",
         "en": "Point of action"
        },
        {
         "vi": "tại B",
         "en": "on B"
        },
        {
         "vi": "tại A",
         "en": "on A"
        }
       ],
       [
        {
         "vi": "Phương",
         "en": "Line of action"
        },
        {
         "vi": "cùng phương (cùng giá)",
         "en": "the same line"
        },
        {
         "vi": "cùng phương (cùng giá)",
         "en": "the same line"
        }
       ],
       [
        {
         "vi": "Chiều",
         "en": "Direction"
        },
        {
         "vi": "ngược chiều",
         "en": "opposite"
        },
        {
         "vi": "ngược chiều",
         "en": "opposite"
        }
       ],
       [
        {
         "vi": "Độ lớn",
         "en": "Size"
        },
        {
         "vi": "bằng nhau",
         "en": "equal"
        },
        {
         "vi": "bằng nhau",
         "en": "equal"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Newton's third law: for every action there is an equal and opposite reaction.",
     "Định luật 3 Newton: mỗi lực tác dụng đều có một phản lực bằng và ngược chiều."
    ],
    [
     "The two forces are on the same line, equal in size, and opposite in direction.",
     "Hai lực cùng giá, cùng độ lớn và ngược chiều."
    ],
    [
     "Be careful: they act on two different objects.",
     "Chú ý: chúng đặt vào hai vật khác nhau."
    ]
   ],
   "hoiGV": [
    [
     "Where does F_AB act: on A or on B?",
     "F_AB đặt vào vật nào: A hay B?",
     "On B (vào B)."
    ],
    [
     "Read the formula in English.",
     "Đọc công thức bằng tiếng Anh.",
     "F B A equals minus F A B."
    ]
   ],
   "lenh": [
    [
     "Fill in the worksheet in pairs. You have three minutes.",
     "Điền phiếu học tập theo cặp trong ba phút."
    ]
   ],
   "tu": [
    [
     "line of action",
     "/laɪn əv ˈækʃn/",
     "giá của lực"
    ],
    [
     "point of action",
     "/pɔɪnt əv ˈækʃn/",
     "điểm đặt"
    ],
    [
     "opposite direction",
     "/ˈɒpəzɪt dəˈrekʃn/",
     "ngược chiều"
    ],
    [
     "exert",
     "/ɪɡˈzɜːt/",
     "tác dụng (lực)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “2. Định luật” và “Phiếu học tập” (thời điểm xuất hiện (mất đi): xuất hiện và mất đi đồng thời; điểm đặt: tại B / tại A; phương: cùng phương (cùng giá); chiều: ngược chiều; độ lớn: bằng nhau). Phụ lục I để trống biểu thức vectơ – viết theo SGK: F⃗_BA = −F⃗_AB. Phát phiếu trống, học sinh điền rồi mới hiện bảng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm của lực và phản lực",
    "en": "Period 1 · Activity 2.2. Features of action and reaction forces"
   },
   "tieu": {
    "vi": "3. Đặc điểm của lực và phản lực",
    "en": "3. Features of action and reaction"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một trong hai lực gọi là **lực tác dụng**, lực kia là **phản lực**; gọi lực nào là lực tác dụng cũng được.",
      "en": "One force is called the **action**, the other the **reaction**; either one can be called the action."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Luôn **xuất hiện và mất đi đồng thời**.",
       "en": "They always **appear and disappear together**."
      },
      {
       "vi": "Là hai lực **trực đối**: cùng giá, cùng độ lớn, ngược chiều.",
       "en": "They are **equal and opposite**: same line, same size, opposite directions."
      },
      {
       "vi": "Là hai lực **cùng loại** (cùng là lực đàn hồi, lực hấp dẫn, lực ma sát…).",
       "en": "They are **the same type** of force (both elastic, both gravitational, both friction…)."
      },
      {
       "vi": "Đặt vào **hai vật khác nhau** nên **không cân bằng nhau**.",
       "en": "They act on **two different objects**, so they **do not balance**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo định luật 3 Newton thì lực và phản lực",
       "en": "According to Newton's third law, an action and its reaction"
      },
      "chon": [
       {
        "vi": "là cặp lực cân bằng",
        "en": "are balanced forces"
       },
       {
        "vi": "là cặp lực có cùng điểm đặt",
        "en": "act at the same point"
       },
       {
        "vi": "là cặp lực cùng phương, cùng chiều và cùng độ lớn",
        "en": "are on the same line, in the same direction, with the same size"
       },
       {
        "vi": "là cặp lực xuất hiện và mất đi đồng thời",
        "en": "appear and disappear together"
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Lực và phản lực xuất hiện, mất đi đồng thời; chúng ngược chiều, đặt vào hai vật khác nhau nên không cân bằng.",
       "en": "They appear and disappear together; they are opposite and act on different objects, so they do not balance."
      }
     }
    }
   ],
   "giang": [
    [
     "Action and reaction appear at the same moment and disappear at the same moment.",
     "Lực và phản lực xuất hiện cùng lúc và mất đi cùng lúc."
    ],
    [
     "They are equal and opposite, but they do not cancel out.",
     "Chúng bằng nhau và ngược chiều, nhưng không triệt tiêu nhau."
    ],
    [
     "Why? Because they act on different objects.",
     "Vì sao? Vì chúng đặt vào hai vật khác nhau."
    ]
   ],
   "hoiGV": [
    [
     "The Earth pulls an apple. What is the reaction force?",
     "Trái Đất hút quả táo. Phản lực là lực nào?",
     "The apple pulls the Earth with an equal gravitational force (quả táo hút Trái Đất bằng lực hấp dẫn bằng thế)."
    ]
   ],
   "lenh": [
    [
     "Say the four features with your partner.",
     "Cùng bạn nói lại bốn đặc điểm."
    ]
   ],
   "tu": [
    [
     "equal and opposite",
     "/ˈiːkwəl ənd ˈɒpəzɪt/",
     "trực đối"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ],
    [
     "at the same time",
     "/ət ðə seɪm taɪm/",
     "đồng thời"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “3. Lực và phản lực” (xuất hiện và mất đi đồng thời; hai lực trực đối; không cân bằng nhau). Câu trắc nghiệm là “Câu 4” trong phần ôn tập của PowerPoint (đáp án D). Ý “cùng loại” theo SGK và trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm của lực và phản lực",
    "en": "Period 1 · Activity 2.2. Features of action and reaction forces"
   },
   "tieu": {
    "vi": "Lực – phản lực hay hai lực cân bằng?",
    "en": "Action–reaction pair or balanced forces?"
   },
   "khoi": [
    {
     "hinh": "vl10-bai16/sach-tren-ban.svg",
     "w": 800,
     "h": 400,
     "alt": "Quyển sách trên bàn: N do bàn tác dụng lên sách, P trọng lực của sách, N phẩy do sách ép lên bàn",
     "chu": {
      "vi": "N⃗ và N⃗′: lực – phản lực. N⃗ và P⃗: hai lực cân bằng.",
      "en": "N⃗ and N⃗′: action–reaction. N⃗ and P⃗: balanced forces."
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
        "vi": "Lực và phản lực",
        "en": "Action–reaction pair"
       },
       {
        "vi": "Hai lực cân bằng",
        "en": "Balanced forces"
       }
      ],
      "hang": [
       [
        {
         "vi": "Giá, độ lớn, chiều",
         "en": "Line, size, direction"
        },
        {
         "vi": "cùng giá, bằng nhau, ngược chiều",
         "en": "same line, equal, opposite"
        },
        {
         "vi": "cùng giá, bằng nhau, ngược chiều",
         "en": "same line, equal, opposite"
        }
       ],
       [
        {
         "vi": "Điểm đặt",
         "en": "Acts on"
        },
        {
         "vi": "**hai vật khác nhau**",
         "en": "**two different objects**"
        },
        {
         "vi": "**cùng một vật**",
         "en": "**the same object**"
        }
       ],
       [
        {
         "vi": "Tổng hợp được?",
         "en": "Can we add them?"
        },
        {
         "vi": "không (không triệt tiêu)",
         "en": "no (they do not cancel)"
        },
        {
         "vi": "có, hợp lực = 0",
         "en": "yes, net force = 0"
        }
       ],
       [
        {
         "vi": "Loại lực",
         "en": "Type"
        },
        {
         "vi": "luôn cùng loại",
         "en": "always the same type"
        },
        {
         "vi": "có thể khác loại",
         "en": "can be different types"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at the book on the table. Three forces are drawn.",
     "Nhìn quyển sách trên bàn. Có ba lực được vẽ."
    ],
    [
     "N and P act on the book. They balance, so the book is at rest.",
     "N và P đặt vào quyển sách. Chúng cân bằng nên sách đứng yên."
    ],
    [
     "N and N prime act on two different objects. They are an action–reaction pair.",
     "N và N′ đặt vào hai vật khác nhau. Chúng là cặp lực – phản lực."
    ]
   ],
   "hoiGV": [
    [
     "Is the weight P the reaction to N? Why not?",
     "Trọng lực P có phải phản lực của N không? Vì sao?",
     "No – both act on the book and they are different types; the reaction to N is N′ (không, cả hai cùng đặt vào sách)."
    ],
    [
     "What is the reaction to the weight P of the book?",
     "Phản lực của trọng lực P của sách là lực nào?",
     "The book pulls the Earth upwards (sách hút Trái Đất)."
    ]
   ],
   "lenh": [
    [
     "Point to the two forces that act on the book.",
     "Chỉ ra hai lực đặt vào quyển sách."
    ]
   ],
   "tu": [
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực vuông góc"
    ],
    [
     "force diagram",
     "/fɔːs ˈdaɪəɡræm/",
     "sơ đồ lực"
    ],
    [
     "the same object",
     "/ðə seɪm ˈɒbdʒɪkt/",
     "cùng một vật"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “3. Lực và phản lực” có hình vật trên mặt bàn với N, P, P′ (PowerPoint kí hiệu P′ cho lực vật ép lên bàn; ở đây viết N⃗′ để tránh nhầm với trọng lực – xem ghi chú đầu tệp). Đúng yêu cầu Phụ lục I: phân biệt cặp lực – phản lực với cặp lực cân bằng; chỉ ra điểm đặt."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm của lực và phản lực",
    "en": "Period 1 · Activity 2.2. Features of action and reaction forces"
   },
   "tieu": {
    "vi": "Giải thích hiện tượng thực tế",
    "en": "Explaining everyday events"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai16/nguoi-buoc-di.svg",
        "w": 560,
        "h": 460,
        "alt": "Người bước đi: chân đạp đất về phía sau, đất đẩy người về phía trước; tên lửa đẩy khí xuống, khí đẩy tên lửa lên",
        "chu": {
         "vi": "Người bước đi và tên lửa bay lên.",
         "en": "Walking and a rocket taking off."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Đi bộ:** chân đẩy mặt đất về phía sau, mặt đất đẩy chân về phía trước (lực ma sát nghỉ) → người tiến lên.",
          "en": "**Walking:** your foot pushes the ground backwards; the ground pushes your foot forwards (static friction) → you move forwards."
         },
         {
          "vi": "**Bước từ thuyền lên bờ:** chân đẩy thuyền về phía sau, thuyền đẩy người về phía trước → thuyền bị đẩy lùi ra xa bờ.",
          "en": "**Stepping out of a boat:** your foot pushes the boat backwards; the boat pushes you forwards → the boat moves away from the bank."
         },
         {
          "vi": "**Súng giật:** súng đẩy viên đạn về phía trước, đạn đẩy súng về phía sau → súng giật lùi.",
          "en": "**Gun recoil:** the gun pushes the bullet forwards; the bullet pushes the gun backwards → the gun recoils."
         },
         {
          "vi": "**Tên lửa, động cơ phản lực:** động cơ đẩy khí phụt ra phía sau, khí đẩy tên lửa (máy bay) về phía trước.",
          "en": "**Rockets and jet engines:** the engine pushes hot gas backwards; the gas pushes the rocket (plane) forwards."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Khi bước từ thuyền nhỏ lên bờ, vì sao thuyền bị đẩy lùi ra xa bờ?",
          "en": "When you step from a small boat onto the bank, why does the boat move away?"
         },
         "chon": [
          {
           "vi": "Vì chân người đẩy thuyền về phía sau (phản lực của lực thuyền đẩy người)",
           "en": "Because your foot pushes the boat backwards (the reaction to the boat pushing you)"
          },
          {
           "vi": "Vì nước đẩy thuyền",
           "en": "Because the water pushes the boat"
          },
          {
           "vi": "Vì thuyền có quán tính nhỏ nên tự lùi",
           "en": "Because the boat has little inertia, so it moves back by itself"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Người đẩy thuyền về sau; thuyền đẩy người về trước. Thuyền nhẹ nên có gia tốc đáng kể và lùi ra.",
          "en": "You push the boat back; the boat pushes you forwards. The boat is light, so it accelerates backwards."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "When you walk, you push the ground back. The ground pushes you forward.",
     "Khi đi, em đẩy mặt đất về phía sau. Mặt đất đẩy em về phía trước."
    ],
    [
     "A gun pushes the bullet forward. The bullet pushes the gun back.",
     "Súng đẩy viên đạn về phía trước. Viên đạn đẩy súng về phía sau."
    ],
    [
     "A rocket pushes gas down. The gas pushes the rocket up.",
     "Tên lửa đẩy khí xuống. Khí đẩy tên lửa lên."
    ]
   ],
   "hoiGV": [
    [
     "Why is it hard to walk on ice?",
     "Vì sao đi trên băng rất khó?",
     "Very little friction: we cannot push the ground backwards well (ma sát rất nhỏ, khó đẩy mặt đất)."
    ]
   ],
   "lenh": [
    [
     "Groups 1 and 2: explain walking. Groups 3 and 4: explain gun recoil.",
     "Nhóm 1, 2 giải thích việc đi bộ; nhóm 3, 4 giải thích súng giật."
    ]
   ],
   "tu": [
    [
     "recoil",
     "/rɪˈkɔɪl/",
     "giật lùi"
    ],
    [
     "jet engine",
     "/dʒet ˈendʒɪn/",
     "động cơ phản lực"
    ],
    [
     "bank",
     "/bæŋk/",
     "bờ sông"
    ],
    [
     "static friction",
     "/ˈstætɪk ˈfrɪkʃn/",
     "ma sát nghỉ"
    ]
   ],
   "meo": "Theo Phụ lục I (giải thích: bước từ thuyền lên bờ, súng giật, tàu phản lực, đi bộ). Hình: bản song ngữ (sao từ hình của trang bài học, thêm nhãn tiếng Anh). Hoạt động nhóm này là đầu vào cho bài đăng Padlet ở slide 13."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm của lực và phản lực",
    "en": "Period 1 · Activity 2.2. Features of action and reaction forces"
   },
   "tieu": {
    "vi": "Kết hợp định luật 3 và định luật 2",
    "en": "Using the third and second laws together"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai16/truot-van.svg",
        "w": 640,
        "h": 400,
        "alt": "Hai bạn A 50 kg và B 40 kg trên ván trượt đẩy nhau: hai lực 100 N ngược chiều, gia tốc 2 m/s² và 2,5 m/s²",
        "chu": {
         "vi": "Hai lực bằng nhau, ngược chiều; bạn nhẹ hơn có gia tốc lớn hơn.",
         "en": "Equal and opposite forces; the lighter skater gets the bigger acceleration."
        }
       },
       {
        "p": {
         "vi": "**Ví dụ (số liệu minh hoạ).** Bạn A (50 kg) và bạn B (40 kg) đứng yên trên hai ván trượt. A đẩy B một lực 100 N trong 0,5 s. Bỏ qua ma sát, khối lượng ván. Tính gia tốc và vận tốc của mỗi bạn sau khi đẩy.",
         "en": "**Example (illustrative data).** A (50 kg) and B (40 kg) stand still on skateboards. A pushes B with 100 N for 0.5 s. Ignore friction and the skateboards' mass. Find each person's acceleration and velocity after the push."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Định luật 3: B đẩy lại A một lực **100 N** ngược chiều.",
          "en": "Third law: B pushes A back with **100 N** in the opposite direction."
         },
         {
          "vi": "Định luật 2: a_A = 100 / 50 = **2 m/s²**; a_B = 100 / 40 = **2,5 m/s²**.",
          "en": "Second law: a_A = 100 / 50 = **2 m/s²**; a_B = 100 / 40 = **2.5 m/s²**."
         },
         {
          "vi": "v = at: v_A = 2 · 0,5 = **1 m/s**; v_B = 2,5 · 0,5 = **1,25 m/s**, ngược chiều nhau.",
          "en": "v = at: v_A = 2 × 0.5 = **1 m/s**; v_B = 2.5 × 0.5 = **1.25 m/s**, in opposite directions."
         }
        ]
       },
       {
        "p": {
         "vi": "**Trái Đất và quả táo:** quả táo 0,1 kg bị Trái Đất hút với lực P = 0,1 · 9,8 = 0,98 N; quả táo cũng hút Trái Đất 0,98 N. Khối lượng Trái Đất ≈ 6 · 10²⁴ kg ⇒ gia tốc của Trái Đất ≈ 0,98 / (6 · 10²⁴) ≈ 1,6 · 10⁻²⁵ m/s² – quá nhỏ để nhận ra.",
         "en": "**The Earth and an apple:** the Earth pulls a 0.1 kg apple with P = 0.1 × 9.8 = 0.98 N; the apple also pulls the Earth with 0.98 N. The Earth's mass ≈ 6 × 10²⁴ kg ⇒ the Earth's acceleration ≈ 0.98 / (6 × 10²⁴) ≈ 1.6 × 10⁻²⁵ m/s² – far too small to notice."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Xe tải va chạm với xe máy. So sánh lực xe tải tác dụng lên xe máy (F₁) và lực xe máy tác dụng lên xe tải (F₂).",
          "en": "A lorry hits a motorbike. Compare the force of the lorry on the motorbike (F₁) with the force of the motorbike on the lorry (F₂)."
         },
         "chon": [
          {
           "vi": "F₁ = F₂",
           "en": "F₁ = F₂"
          },
          {
           "vi": "F₁ > F₂",
           "en": "F₁ > F₂"
          },
          {
           "vi": "F₁ < F₂",
           "en": "F₁ < F₂"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Lực và phản lực có độ lớn bằng nhau. Xe máy khối lượng nhỏ nên gia tốc lớn → hư hại nặng hơn.",
          "en": "Action and reaction are equal. The motorbike has a small mass, so a large acceleration → more damage."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The forces are equal, but the accelerations are not.",
     "Hai lực bằng nhau, nhưng hai gia tốc không bằng nhau."
    ],
    [
     "The lighter person gets the bigger acceleration.",
     "Bạn nhẹ hơn có gia tốc lớn hơn."
    ],
    [
     "The Earth has a huge mass, so we cannot see it move.",
     "Trái Đất có khối lượng rất lớn nên ta không thấy nó chuyển động."
    ]
   ],
   "hoiGV": [
    [
     "Why do we see the apple fall but not the Earth rise?",
     "Vì sao ta thấy quả táo rơi mà không thấy Trái Đất đi lên?",
     "Same force, but the Earth's mass is huge, so its acceleration is tiny (cùng lực, khối lượng Trái Đất rất lớn)."
    ]
   ],
   "lenh": [
    [
     "Calculate the two accelerations first.",
     "Tính hai gia tốc trước."
    ]
   ],
   "tu": [
    [
     "huge",
     "/hjuːdʒ/",
     "rất lớn"
    ],
    [
     "tiny",
     "/ˈtaɪni/",
     "rất nhỏ"
    ],
    [
     "system of objects",
     "/ˈsɪstəm əv ˈɒbdʒɪkts/",
     "hệ vật"
    ]
   ],
   "meo": "Theo Phụ lục I (vận dụng định luật 3 kết hợp định luật 2 giải bài toán hệ vật tương tác). Số liệu minh hoạ, đã tính lại: 100/50 = 2; 100/40 = 2,5; 1 m/s; 1,25 m/s; 0,98/(6 · 10²⁴) ≈ 1,63 · 10⁻²⁵ m/s². Ví dụ quả táo theo trang bài học."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm của lực và phản lực",
    "en": "Period 1 · Activity 2.2. Features of action and reaction forces"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật 3: mô phỏng và video thật",
    "en": "Check the third law: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lực hấp dẫn giữa hai vật (PhET)",
          "en": "Gravity Force Lab: Basics (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/gravity-force-lab-basics/latest/gravity-force-lab-basics_all.html?locale=en",
         "nguon": "PhET – Đại học Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Gravity Force Lab: Basics”",
         "ds": [
          {
           "vi": "Bật hiển thị giá trị lực (Force Values). Đặt khối lượng hai vật khác nhau (ví dụ vật này gấp 4 lần vật kia).",
           "en": "Turn on Force Values. Make the two masses different (for example, one is four times the other)."
          },
          {
           "vi": "Dự đoán: vật nặng hơn hút vật nhẹ mạnh hơn hay hai lực bằng nhau?",
           "en": "Predict: does the heavier mass pull harder, or are the two forces equal?"
          },
          {
           "vi": "Quan sát hai mũi tên lực: luôn cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau – kể cả khi đổi khối lượng hoặc khoảng cách.",
           "en": "Watch the two force arrows: always the same size, opposite directions, on two different objects – even when you change the masses or the distance."
          },
          {
           "vi": "Kết luận: lực hấp dẫn giữa hai vật là một cặp lực – phản lực (F⃗_BA = −F⃗_AB).",
           "en": "Conclude: the gravitational forces between two objects are an action–reaction pair (F⃗_BA = −F⃗_AB)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Hai xe đẩy nhau qua lò xo – hai cảm biến lực (mô phỏng của Góc Lý Tin)",
          "en": "Two carts pushed apart by a spring – two force sensors (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-dinh-luat-3.html",
         "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
         "kiem": "28/12/2026: mở thử trên trang; lực lớn nhất 20 N ở cả hai cảm biến, m₁v₁ = m₂v₂",
         "ds": [
          {
           "vi": "Chọn hai xe 0,50 kg và 1,00 kg. Dự đoán: lực nào lớn hơn?",
           "en": "Choose carts of 0.50 kg and 1.00 kg. Predict: which force is larger?"
          },
          {
           "vi": "Bấm Tháo chốt, xem hai mũi tên lực và đồ thị của hai cảm biến.",
           "en": "Press Release and watch the two force arrows and both sensor graphs."
          },
          {
           "vi": "Kết luận: F₁₂ = −F₂₁ ở mọi lúc; xe nhẹ hơn chạy nhanh hơn vì a = F/m.",
           "en": "Conclude: F₁₂ = −F₂₁ at every instant; the lighter cart moves faster because a = F/m."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Định luật 3 Newton trên Trạm Vũ trụ Quốc tế (NASA)",
          "en": "STEMonstrations: Newton's third law of motion (NASA)"
         },
         "yt": "dCF--YOjiOw",
         "nguon": "YouTube – kênh NASA Johnson, miễn phí",
         "dai": "~4 phút",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “STEMonstrations: Newton's Third Law of Motion”, tác giả NASA Johnson",
         "ds": [
          {
           "vi": "Trước khi xem: hai phi hành gia lơ lửng đẩy tay vào nhau. Ai bị đẩy đi? Ai đi nhanh hơn?",
           "en": "Before watching: two floating astronauts push on each other. Who moves? Who moves faster?"
          },
          {
           "vi": "Quan sát: cả hai cùng chuyển động ra xa nhau, theo hai chiều ngược nhau.",
           "en": "Observe: both astronauts move apart, in opposite directions."
          },
          {
           "vi": "Kết luận: hai lực bằng nhau; người có khối lượng nhỏ hơn có gia tốc lớn hơn (a = F/m) – giống ví dụ ván trượt ở slide 11.",
           "en": "Conclude: the two forces are equal; the person with the smaller mass gets the bigger acceleration (a = F/m) – like the skateboard example on slide 11."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh, có phụ đề; có thể bật tốc độ 0,75.",
          "en": "The video is in English with captions; you can play it at 0.75 speed."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Định luật 3 Newton trên Trạm Vũ trụ Quốc tế (NASA)",
          "en": "Góc Lý Tin Real experiments: STEMonstrations: Newton's third law of motion (NASA)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/dCF--YOjiOw",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video dCF--YOjiOw có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check Newton's third law with a simulation and a real video.",
     "Chúng ta kiểm chứng định luật 3 Newton bằng một mô phỏng và một video thật."
    ],
    [
     "In the simulation, the two masses are different. Look at the two force arrows.",
     "Trong mô phỏng, hai vật có khối lượng khác nhau. Hãy nhìn hai mũi tên lực."
    ],
    [
     "The arrows always have the same length. The forces are equal and opposite.",
     "Hai mũi tên luôn dài bằng nhau. Hai lực bằng nhau và ngược chiều."
    ],
    [
     "In space, two astronauts push on each other. Both of them move apart.",
     "Trong không gian, hai phi hành gia đẩy nhau. Cả hai cùng chuyển động ra xa nhau."
    ]
   ],
   "hoiGV": [
    [
     "One mass is four times the other. Which force is bigger?",
     "Vật này nặng gấp 4 lần vật kia. Lực nào lớn hơn?",
     "Neither – the two forces are equal (hai lực bằng nhau)."
    ],
    [
     "Which astronaut moves faster after the push?",
     "Sau khi đẩy, phi hành gia nào chuyển động nhanh hơn?",
     "The lighter one, because a = F/m and the forces are equal (người nhẹ hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. I will play it again.",
     "Quan sát kĩ. Thầy/cô sẽ chiếu lại."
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
     "astronaut",
     "/ˈæstrənɔːt/",
     "phi hành gia"
    ],
    [
     "float",
     "/fləʊt/",
     "lơ lửng"
    ]
   ],
   "meo": "Slide thêm để kiểm chứng định luật 3 (Phụ lục I: năng lực số 2.2.NC1a – đánh giá video, mô phỏng số về tương tác). Cần mạng: bấm “↗ Mở tab mới” hoặc mở ngay trên slide (mô phỏng PhET) và “▶ Mở ngay trên slide” (video). Bài 1 tiết nên chỉ chọn một: chiếu đoạn hai phi hành gia đẩy nhau (khoảng 1 phút) hoặc chạy mô phỏng 2 phút; phần còn lại giao về nhà. Không có mạng: cho hai học sinh móc hai lực kế vào nhau rồi kéo – hai lực kế luôn chỉ cùng số.",
   "them": true
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "Video quay chậm, theo dõi tự động và crash test",
    "en": "Slow motion, auto-tracking and crash tests"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Đánh giá video:** xem video quay chậm hai xe đẩy va chạm (hoặc mô phỏng va chạm). Hai xe có bắt đầu biến dạng / đổi vận tốc **cùng lúc** không? Video từ nguồn nào, có bị chỉnh sửa không? ****",
       "en": "**Judge a video:** watch a slow-motion collision of two carts (or a simulation). Do both carts start to change shape / velocity **at the same moment**? Who made the video, and was it edited? ****"
      },
      {
       "vi": "**Theo dõi tự động:** phần mềm phân tích video (ví dụ Tracker, chế độ autotracker) tự bám vị trí hai xe theo từng khung hình → đồ thị vận tốc → gia tốc; với khối lượng đã biết, F = ma của hai xe có bằng nhau, ngược chiều không? **[NLc]**",
       "en": "**Auto-tracking:** video analysis software (for example Tracker, autotracker mode) follows both carts frame by frame → velocity graphs → accelerations; with known masses, are the two F = ma values equal and opposite? **[NLc]**"
      },
      {
       "vi": "**Crash test:** hãng xe dùng AI xử lí dữ liệu cảm biến trên hình nộm. Kết quả AI chỉ đáng tin khi được so với số đo thật; AI theo dõi có thể mất dấu khi hình mờ, bị che. **[NLb]**",
       "en": "**Crash tests:** carmakers use AI to process sensor data from dummies. AI results are reliable only when checked against real measurements; tracking can fail with blurry or hidden objects. **[NLb]**"
      },
      {
       "vi": "**Padlet nhóm:** đăng lời giải thích súng giật / đi bộ kèm sơ đồ lực vẽ bằng công cụ số (đúng điểm đặt, chiều). ****",
       "en": "**Group Padlet:** post your explanation of gun recoil / walking with a force diagram drawn with a digital tool (correct points of action and directions). ****"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phần mềm AI phân tích video va chạm báo: “xe A tác dụng lên xe B lực 50 N, xe B tác dụng lên xe A lực 30 N”. Em đánh giá thế nào?",
       "en": "An AI video tool reports: “cart A pushes cart B with 50 N; cart B pushes cart A with 30 N”. What do you think?"
      },
      "chon": [
       {
        "vi": "Kết quả không đáng tin, vì trái định luật 3 – cần kiểm tra lại dữ liệu",
        "en": "Not reliable – it breaks the third law; check the data"
       },
       {
        "vi": "Tin được vì AI luôn chính xác",
        "en": "Reliable, because AI is always accurate"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực và phản lực luôn bằng nhau. Sai lệch có thể do theo dõi sai vị trí, nhập sai khối lượng, video mờ.",
       "en": "Action and reaction are always equal. The error may come from bad tracking, wrong masses or a blurry video."
      }
     }
    }
   ],
   "giang": [
    [
     "Slow-motion videos help us see that both objects change at the same moment.",
     "Video quay chậm giúp ta thấy cả hai vật thay đổi cùng lúc."
    ],
    [
     "AI tracking tools are fast, but we must check them with physics.",
     "Công cụ theo dõi bằng AI rất nhanh, nhưng ta phải kiểm tra bằng vật lí."
    ]
   ],
   "hoiGV": [
    [
     "How can a tracking tool make mistakes?",
     "Công cụ theo dõi tự động có thể sai như thế nào?",
     "Blurry frames, objects hidden, wrong scale or mass (hình mờ, vật bị che, sai thang đo hoặc khối lượng)."
    ]
   ],
   "lenh": [
    [
     "Post your group's explanation on Padlet tonight.",
     "Tối nay đăng lời giải thích của nhóm lên Padlet."
    ]
   ],
   "tu": [
    [
     "autotracker",
     "/ˈɔːtəʊˌtrækə(r)/",
     "chế độ theo dõi tự động"
    ],
    [
     "dummy",
     "/ˈdʌmi/",
     "hình nộm"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 2.2.NC1a (bảng chỉ ghi mã này). Theo năng lực số, mục tiêu AI và khung 3439 NLc, NLb của Phụ lục I/III. Bài 1 tiết nên trên lớp chỉ giới thiệu (3 phút) và làm câu đánh giá AI; phân tích video và Padlet giao về nhà. Không có mạng: giáo viên chiếu video tải sẵn, học sinh vẽ sơ đồ lực trên giấy. Câu trả lời “AI” trong câu hỏi là ví dụ do giáo viên soạn."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Ôn tập chủ đề ba định luật Newton",
    "en": "Review: Newton's three laws"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**BT1.** Quả bóng 0,50 kg nằm yên trên mặt đất. Cầu thủ đá bóng với lực 250 N; thời gian chân tác dụng vào bóng 0,020 s. Bóng bay đi với tốc độ bao nhiêu?",
         "en": "**Problem 1.** A 0.50 kg ball is at rest. A player kicks it with 250 N for 0.020 s. How fast does it fly off?"
        }
       },
       {
        "p": {
         "vi": "a = F/m = 250 / 0,5 = 500 m/s²; v = at = 500 · 0,02 = **10 m/s**.",
         "en": "a = F/m = 250 / 0.5 = 500 m/s²; v = at = 500 × 0.02 = **10 m/s**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**BT2.** Ô tô 1 tấn đang chạy 72 km/h thì hãm phanh, đi thêm 500 m rồi dừng. Chọn chiều dương là chiều chuyển động. Tính lực hãm.",
         "en": "**Problem 2.** A 1-tonne car moving at 72 km/h brakes and stops after 500 m. Take the direction of motion as positive. Find the braking force."
        }
       },
       {
        "p": {
         "vi": "v₀ = 20 m/s; v² − v₀² = 2as ⇒ a = (0 − 400) / 1 000 = −0,4 m/s²; F = ma = 1 000 · (−0,4) = **−400 N** (ngược chiều chuyển động).",
         "en": "v₀ = 20 m/s; v² − v₀² = 2as ⇒ a = (0 − 400) / 1 000 = −0.4 m/s²; F = ma = 1 000 × (−0.4) = **−400 N** (against the motion)."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chọn câu phát biểu đúng.",
       "en": "Choose the correct statement."
      },
      "chon": [
       {
        "vi": "Nếu không có lực tác dụng vào vật thì vật không chuyển động được.",
        "en": "With no force on it, an object cannot move."
       },
       {
        "vi": "Lực tác dụng luôn cùng hướng với hướng biến dạng.",
        "en": "A force is always in the direction of the deformation."
       },
       {
        "vi": "Vật luôn chuyển động theo hướng của lực tác dụng.",
        "en": "An object always moves in the direction of the force."
       },
       {
        "vi": "Nếu có hợp lực khác 0 tác dụng lên vật thì vận tốc của vật bị thay đổi.",
        "en": "If a non-zero net force acts on an object, its velocity changes."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Hợp lực khác 0 ⇒ có gia tốc ⇒ vận tốc thay đổi (định luật 2). A sai theo định luật 1; C sai vì gia tốc, không phải vận tốc, cùng hướng lực.",
       "en": "Non-zero net force ⇒ acceleration ⇒ the velocity changes (second law). A is wrong by the first law; C is wrong because the acceleration, not the velocity, is in the direction of the force."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's review all three of Newton's laws.",
     "Cùng ôn lại cả ba định luật Newton."
    ],
    [
     "Remember to change kilometres per hour to metres per second first.",
     "Nhớ đổi km/h ra m/s trước."
    ]
   ],
   "hoiGV": [
    [
     "What does the minus sign of the braking force mean?",
     "Dấu trừ của lực hãm có ý nghĩa gì?",
     "The force is opposite to the motion (lực ngược chiều chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Do these at home if we run out of time.",
     "Nếu hết giờ, làm các bài này ở nhà."
    ]
   ],
   "tu": [
    [
     "braking force",
     "/ˈbreɪkɪŋ fɔːs/",
     "lực hãm"
    ],
    [
     "review",
     "/rɪˈvjuː/",
     "ôn tập"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Phần thêm – theo phần ôn tập chủ đề “Ba định luật Niu-tơn” trong PowerPoint của thầy (BT1, BT2 có lời giải; “Câu 6” – PowerPoint ghi phương án D “Nếu có lực tác dụng lên vật thì vận tốc của vật bị thay đổi”; ở đây sửa thành “hợp lực khác 0” cho chặt chẽ vì vật chịu các lực cân bằng thì vận tốc không đổi). Đã tính lại: 500 m/s², 10 m/s; −0,4 m/s², −400 N."
  },
  {
   "phut": 3,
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
         "vi": "Lực và phản lực có đặc điểm nào sau đây?",
         "en": "Which is true of an action and its reaction?"
        },
        "chon": [
         "cùng điểm đặt / act at the same point",
         "cân bằng nhau / balance each other",
         "xuất hiện và mất đi đồng thời / appear and disappear together",
         "cùng chiều / same direction"
        ],
        "dung": 2,
        "dap": {
         "vi": "Lực và phản lực xuất hiện và mất đi đồng thời.",
         "en": "They appear and disappear together."
        }
       },
       {
        "cau": {
         "vi": "Viết biểu thức vectơ của định luật 3 Newton.",
         "en": "Write Newton's third law as a vector equation."
        },
        "dap": {
         "vi": "F⃗_BA = −F⃗_AB.",
         "en": "F⃗_BA = −F⃗_AB."
        }
       },
       {
        "cau": {
         "vi": "Người bước đi về phía trước nhờ lực nào?",
         "en": "Which force moves a walking person forwards?"
        },
        "chon": [
         "lực chân đẩy đất / the foot's push on the ground",
         "lực mặt đất đẩy chân / the ground's push on the foot",
         "trọng lực / weight"
        ],
        "dung": 1,
        "dap": {
         "vi": "Lực của mặt đất tác dụng lên chân (phản lực), hướng về phía trước.",
         "en": "The ground's force on the foot (the reaction), forwards."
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
         "vi": "Vì sao lực và phản lực không triệt tiêu nhau?",
         "en": "Why don't an action and its reaction cancel out?"
        },
        "dap": {
         "vi": "Vì chúng đặt vào hai vật khác nhau.",
         "en": "Because they act on two different objects."
        }
       },
       {
        "cau": {
         "vi": "Hai bạn trên ván trượt đẩy nhau với lực 60 N. Bạn A 60 kg, bạn B 30 kg. Gia tốc mỗi bạn?",
         "en": "Two friends on skateboards push each other with 60 N. A is 60 kg, B is 30 kg. Find each acceleration."
        },
        "dap": {
         "vi": "a_A = 60/60 = 1 m/s²; a_B = 60/30 = 2 m/s², ngược chiều nhau.",
         "en": "a_A = 60/60 = 1 m/s²; a_B = 60/30 = 2 m/s², in opposite directions."
        }
       },
       {
        "cau": {
         "vi": "Đại lượng đặc trưng cho mức quán tính của vật là",
         "en": "The quantity that measures an object's inertia is"
        },
        "chon": [
         "trọng lượng / weight",
         "khối lượng / mass",
         "vận tốc / velocity",
         "lực / force"
        ],
        "dung": 1,
        "dap": {
         "vi": "Khối lượng.",
         "en": "Mass."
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
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Hộp cuối là “Câu 7” trong phần ôn tập PowerPoint của thầy. Đã tính lại: 60/60 = 1; 60/30 = 2. Nếu còn ít thời gian, chỉ chơi 4 hộp. Rà soát theo tài liệu tập huấn (13/12/2026): giảm 4 → 3 phút để dành thời gian cho slide Từ vựng – thường chơi 4–5 hộp."
  },
  {
   "phut": 2,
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
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "reaction force",
        "phản lực"
       ],
       [
        "action–reaction pair",
        "cặp lực và phản lực"
       ],
       [
        "interaction",
        "sự tương tác"
       ],
       [
        "simultaneously",
        "đồng thời"
       ],
       [
        "normal force",
        "lực pháp tuyến"
       ],
       [
        "point of action",
        "điểm đặt của lực"
       ],
       [
        "equal and opposite",
        "trực đối"
       ],
       [
        "balanced forces",
        "các lực cân bằng"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match the English words with their Vietnamese meanings.",
     "Ghép từ tiếng Anh với nghĩa tiếng Việt."
    ]
   ],
   "hoiGV": [
    [
     "Use “reaction” in a sentence.",
     "Đặt một câu có từ “reaction”.",
     "The reaction to my push on the wall is the wall's push on my hand."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Rà soát theo tài liệu tập huấn (13/12/2026): 5 cặp đầu (reaction force, action–reaction pair, interaction, simultaneously, normal force) là từ khoá của bảng từ vựng slide 4 – đây là bước kiểm tra nhanh từ vựng cuối bài; bỏ các thẻ action, line of action, recoil."
  },
  {
   "them": true,
   "phut": 3,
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
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Lực và phản lực luôn cùng loại.",
        "en": "An action and its reaction are always the same type of force.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Lực và phản lực cân bằng nhau.",
        "en": "An action and its reaction balance each other.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chúng đặt vào hai vật khác nhau nên không cân bằng.",
         "en": "False. They act on different objects, so they do not balance."
        }
       },
       {
        "vi": "Xe tải va chạm xe máy: lực xe tải tác dụng lên xe máy lớn hơn lực xe máy tác dụng lên xe tải.",
        "en": "In a lorry–motorbike crash, the lorry's force on the motorbike is bigger than the motorbike's force on the lorry.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hai lực bằng nhau; xe máy có gia tốc lớn hơn vì khối lượng nhỏ hơn.",
         "en": "False. The forces are equal; the motorbike accelerates more because its mass is smaller."
        }
       },
       {
        "vi": "Trọng lực và phản lực của bàn lên quyển sách là cặp lực – phản lực.",
        "en": "The weight of a book and the table's push on it are an action–reaction pair.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đó là hai lực cân bằng (cùng đặt vào quyển sách).",
         "en": "False. They are balanced forces (both act on the book)."
        }
       },
       {
        "vi": "Muốn chèo thuyền tiến lên, phải gạt nước về phía sau.",
        "en": "To row forwards, you push the water backwards.",
        "dung": true,
        "giai": {
         "vi": "Đúng (định luật 3).",
         "en": "True (third law)."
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
     "Vì sao sai? Em sửa lại cho đúng được không?",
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
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hệ thống hoá: Ba định luật Newton",
    "en": "Putting it together: Newton's three laws"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Định luật",
        "en": "Law"
       },
       {
        "vi": "Nội dung chính",
        "en": "Main idea"
       },
       {
        "vi": "Công thức",
        "en": "Formula"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       }
      ],
      "hang": [
       [
        {
         "vi": "1 – quán tính",
         "en": "1 – inertia"
        },
        {
         "vi": "Không có lực hoặc hợp lực bằng 0: vật đứng yên tiếp tục đứng yên, đang chuyển động thì chuyển động thẳng đều.",
         "en": "No force or zero net force: an object at rest stays at rest; a moving object keeps moving in a straight line at constant speed."
        },
        {
         "vi": "F⃗_hl = 0 ⇒ v⃗ không đổi",
         "en": "F⃗_net = 0 ⇒ v⃗ constant"
        },
        {
         "vi": "Hành khách ngả người khi xe phanh gấp.",
         "en": "Passengers lean forwards when a bus brakes hard."
        }
       ],
       [
        {
         "vi": "2 – gia tốc",
         "en": "2 – acceleration"
        },
        {
         "vi": "Gia tốc cùng hướng với lực, tỉ lệ thuận với độ lớn lực, tỉ lệ nghịch với khối lượng.",
         "en": "Acceleration is in the direction of the force, proportional to the force and inversely proportional to the mass."
        },
        {
         "vi": "a⃗ = F⃗ / m",
         "en": "a⃗ = F⃗ / m"
        },
        {
         "vi": "Xe chở nặng khó tăng tốc hơn.",
         "en": "A loaded truck speeds up more slowly."
        }
       ],
       [
        {
         "vi": "3 – tương tác",
         "en": "3 – interaction"
        },
        {
         "vi": "Lực và phản lực cùng giá, cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau.",
         "en": "Action and reaction: same line, same size, opposite directions, on two different objects."
        },
        {
         "vi": "F⃗_BA = −F⃗_AB",
         "en": "F⃗_BA = −F⃗_AB"
        },
        {
         "vi": "Súng giật, tên lửa, đi bộ.",
         "en": "Gun recoil, rockets, walking."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Đây là khung cho sơ đồ tư duy em vẽ ở nhà: mỗi nhánh một định luật, thêm ứng dụng và lưu ý khi giải bài.",
      "en": "This is the frame for your mind map at home: one branch for each law, then add uses and tips for solving problems."
     }
    }
   ],
   "giang": [
    [
     "Let's put the three laws together.",
     "Cùng hệ thống hoá ba định luật."
    ],
    [
     "The first law is about inertia, the second about acceleration, the third about interaction.",
     "Định luật 1 nói về quán tính, định luật 2 về gia tốc, định luật 3 về tương tác."
    ]
   ],
   "hoiGV": [
    [
     "Which law explains why a rocket can move in space?",
     "Định luật nào giải thích vì sao tên lửa chuyển động được trong không gian?",
     "The third law: the rocket pushes gas out, the gas pushes the rocket (định luật 3)."
    ]
   ],
   "lenh": [
    [
     "Copy this table into your notebook.",
     "Chép bảng này vào vở."
    ]
   ],
   "tu": [
    [
     "inversely proportional",
     "/ɪnˈvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ],
    [
     "branch",
     "/brɑːntʃ/",
     "nhánh (sơ đồ tư duy)"
    ]
   ],
   "meo": "Bài 16 là bài cuối của nhóm ba định luật Newton (PowerPoint của thầy có phần ôn tập chủ đề “Ba định luật Niu-tơn”). Bảng là khung cho sơ đồ tư duy về nhà theo phẩm chất “chăm chỉ” của Phụ lục I. Rà soát theo tài liệu tập huấn (13/12/2026): còn 1 phút – chỉ chiếu bảng, đọc ba dòng “Nội dung chính”, học sinh chép bảng ở nhà khi vẽ sơ đồ tư duy."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: ô tô chạy được nhờ lực nào?",
    "en": "Period 1 · Activity 4. Application: what force makes a car move?"
   },
   "tieu": {
    "vi": "Vận dụng: bàn đạp xuất phát và chèo thuyền",
    "en": "Starting blocks and rowing"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Tìm hiểu tác dụng của bàn đạp mà vận động viên chạy cự li ngắn dùng khi xuất phát.",
         "en": "**Question 1.** What do the starting blocks used by sprinters do?"
        }
       },
       {
        "p": {
         "vi": "→ Chân đạp mạnh vào bàn đạp về phía sau; bàn đạp (gắn chặt với mặt đất) đẩy lại vận động viên một lực lớn về phía trước, giúp xuất phát nhanh, không bị trượt chân.",
         "en": "→ The feet push hard backwards on the blocks; the blocks (fixed to the ground) push the sprinter forwards with a large force, so the start is fast and the feet do not slip."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 2.** Khi chèo thuyền, muốn thuyền tiến hoặc lùi phải làm thế nào?",
         "en": "**Question 2.** When rowing, how do you make the boat go forwards or backwards?"
        }
       },
       {
        "p": {
         "vi": "→ Muốn tiến: đẩy mái chèo gạt nước **về phía sau**, nước đẩy mái chèo (và thuyền) về phía trước. Muốn lùi: gạt nước **về phía trước**.",
         "en": "→ To go forwards, push the water **backwards** with the paddle; the water pushes the paddle (and the boat) forwards. To go backwards, push the water **forwards**."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn thuyền tiến về phía trước, mái chèo phải gạt nước theo hướng nào?",
       "en": "To move the boat forwards, which way must the paddle push the water?"
      },
      "chon": [
       {
        "vi": "Về phía sau",
        "en": "Backwards"
       },
       {
        "vi": "Về phía trước",
        "en": "Forwards"
       },
       {
        "vi": "Thẳng xuống",
        "en": "Straight down"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mái chèo đẩy nước về sau thì nước đẩy mái chèo về trước (định luật 3).",
       "en": "The paddle pushes the water backwards, so the water pushes the paddle forwards (third law)."
      }
     }
    }
   ],
   "giang": [
    [
     "Sprinters push back on the starting blocks. The blocks push them forward.",
     "Vận động viên đạp ra sau vào bàn đạp. Bàn đạp đẩy họ về phía trước."
    ],
    [
     "To row forwards, push the water backwards.",
     "Muốn chèo thuyền tiến lên, hãy gạt nước về phía sau."
    ]
   ],
   "hoiGV": [
    [
     "How does a swimmer move forwards?",
     "Người bơi tiến lên bằng cách nào?",
     "Hands and feet push the water backwards; the water pushes the swimmer forwards (đẩy nước về sau, nước đẩy người về trước)."
    ]
   ],
   "lenh": [
    [
     "Show the paddle movement with your arms.",
     "Diễn tả động tác chèo bằng tay."
    ]
   ],
   "tu": [
    [
     "starting blocks",
     "/ˈstɑːtɪŋ blɒks/",
     "bàn đạp xuất phát"
    ],
    [
     "sprinter",
     "/ˈsprɪntə(r)/",
     "vận động viên chạy ngắn"
    ],
    [
     "paddle",
     "/ˈpædl/",
     "mái chèo"
    ],
    [
     "row",
     "/rəʊ/",
     "chèo thuyền"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, slide “VẬN DỤNG” Câu 1 (bàn đạp xuất phát) và Câu 2 (chèo thuyền tiến, lùi). PowerPoint không có đáp án – lời giải soạn theo định luật 3."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: ô tô chạy được nhờ lực nào?",
    "en": "Period 1 · Activity 4. Application: what force makes a car move?"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Định luật 3 Newton:** F⃗_BA = −F⃗_AB – cùng giá, cùng độ lớn, ngược chiều.",
       "en": "**Newton's third law:** F⃗_BA = −F⃗_AB – same line, same size, opposite directions."
      },
      {
       "vi": "Lực và phản lực: xuất hiện, mất đi đồng thời; cùng loại; đặt vào hai vật khác nhau nên không cân bằng.",
       "en": "Action and reaction: appear and disappear together; same type; act on different objects, so they do not balance."
      },
      {
       "vi": "Ba định luật Newton: (1) F⃗_hl = 0 ⇒ v⃗ không đổi; (2) F⃗ = m·a⃗; (3) F⃗_BA = −F⃗_AB.",
       "en": "Newton's three laws: (1) net force 0 ⇒ v⃗ constant; (2) F⃗ = m·a⃗; (3) F⃗_BA = −F⃗_AB."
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
       "vi": "Vẽ sơ đồ tư duy “Ba định luật Newton” (phát biểu, công thức, ví dụ, ứng dụng).",
       "en": "Draw a mind map “Newton's three laws” (statements, formulas, examples, uses)."
      },
      {
       "vi": "Đăng lên Padlet của nhóm: giải thích súng giật hoặc cơ chế đi bộ, kèm sơ đồ lực vẽ bằng công cụ số.",
       "en": "Post on your group's Padlet: explain gun recoil or walking, with a force diagram drawn with a digital tool."
      },
      {
       "vi": "Làm các bài ôn tập ở slide 15 nếu chưa làm; đọc trước Bài 17. Trọng lực và lực căng.",
       "en": "Do the review problems on slide 15 if not done; read Lesson 17. Weight and tension."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Forces always come in pairs.",
     "Cùng tổng kết. Lực luôn xuất hiện theo cặp."
    ],
    [
     "Now you know all three of Newton's laws. Well done!",
     "Giờ các em đã biết cả ba định luật Newton. Tốt lắm!"
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "State the third law in one sentence.",
     "Phát biểu định luật 3 trong một câu.",
     "When A exerts a force on B, B exerts an equal and opposite force on A."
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
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Sơ đồ tư duy ba định luật theo phẩm chất “chăm chỉ” của Phụ lục I; sơ đồ lực vẽ bằng công cụ số theo năng lực 2.2.NC1a. Tên Bài 17 theo SGK: “Trọng lực và lực căng” (trùng tên tệp PowerPoint Bài 17 của thầy)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 17. Trọng lực và lực căng.",
      "en": "See you in Lesson 17. Weight and tension."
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
