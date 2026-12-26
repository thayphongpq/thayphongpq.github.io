/* Bài giảng song ngữ – Vật lí 12 – Chương III. Từ trường – Bài 14. Từ trường
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 19; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 3.1.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint: CHƯA ĐỐI CHIẾU ĐƯỢC. Cả hai tệp của bài đều đọc ra rỗng (công cụ Drive không trả chữ – tệp rất nặng):
     bộ KGV "VL12_KNTT_C3. Bài 14. Từ trường.pptx" (khoảng 180 MB) và bộ PPTVL 12 "Bai 14 Từ trường.pptx"
     (fileId 1A7H6KOWTwNys1BFM_lX0BlJNu6hPB_xc, khoảng 126 MB). Đã thử đọc mỗi tệp hai lần.
     → Bài giảng soạn theo SGK Vật lí 12 và Phụ lục I/III; trang bài học bai/vl12-b14-tu-truong.json
       (tên tiếng Anh, thuật ngữ, ví dụ). Thầy nên đối chiếu với PowerPoint gốc (phần khởi động, bài tập) và thay nếu cần.
   - Hình: vẽ mới trong thư mục vl12-bai14/ (từ phổ nam châm thẳng – đường sức tính theo mô hình hai cực từ; dòng điện thẳng;
     ống dây – đường sức tính theo mô hình hai hàng dòng điện; ba loại tương tác từ; hệ thống mô phỏng từ trường).
   CẦN XEM LẠI (thầy xem lại)
   - Bài 14 SGK ở tr.56–60 (đã đối chiếu 13/12/2026 qua trang lời giải SGK vietjack.com, loigiaihay.com).
   - Bài 14 chỉ nêu "hướng của từ trường" (theo kim nam châm thử); độ lớn cảm ứng từ B và đơn vị tesla để sang Bài 15 (theo Phụ lục I).
     Một số trang lí thuyết (loigiaihay) đưa vectơ cảm ứng từ vào Bài 14 – thầy đối chiếu SGK in nếu muốn giới thiệu sớm.
   - Dòng điện thẳng và ống dây có trong Thí nghiệm 2 SGK Bài 14 (quy tắc nắm tay phải) – đã xác nhận.
   - Câu hỏi luyện tập, ô chữ, hộp quà: tự soạn theo yêu cầu cần đạt (không lấy từ PowerPoint).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Rà soát 13/12/2026 (PowerPoint vẫn chưa đọc được → rà theo SGK qua trang lời giải): thêm trang SGK (slide 1, tr.56);
   bám Hoạt động tr.56 (Hình 14.1–14.3, thêm câu hỏi kim có tác dụng lực lên dòng điện không), Thí nghiệm 1 (Hình 14.4–14.5,
   thêm 2 câu hỏi SGK về từ phổ, hộp nhựa chứa dầu và mạt sắt), Thí nghiệm 2 (dòng điện thẳng, ống dây), Câu hỏi tr.60 (thêm câu 3
   ở slide 17 với hình mới kim-gan-day.svg), Em có thể (thêm tàu đệm từ ở slide 19). Bỏ "(hoặc vô hạn ở hai đầu)" ở tính chất
   đường sức (SGK: đường cong khép kín). Sửa hình: kí tự B⃗ và ⊙ không hiển thị (ô vuông) trong day-dan-thang, tu-pho-nam-cham,
   he-thong-mo-phong, ong-day → thay bằng chữ B có mũi tên vẽ, kí hiệu ⊙ vẽ bằng hình tròn. Thêm slide 14 thí nghiệm (phần thêm):
   PhET Faraday's Electromagnetic Lab và video YouTube eUdDIdnqTtE (Physics with Simon Poliakoff, mạt sắt quanh dây thẳng);
   slide 13–22 cũ → 14–23 (nay là 15–24 sau khi thêm slide Từ vựng). Thêm đáp án mẫu hoiGV hộp quà; slide 17: 3 → 4 phút; thêm khbd (8 hoạt động). Thầy xem lại: phần khởi
   động và bài tập vẫn tự soạn (chưa đối chiếu PowerPoint); tiết 1 tổng 42 phút (dư 3 phút cho thí nghiệm nhóm; nay 44 phút sau khi thêm slide Từ vựng).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (16'), HĐ2.2. (18'), HĐ2.3. (14'), HĐ3. (25'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai14",
 "tomTat": "../#/bai/bai-14-tu-truong",
 "tieuDe": {
  "vi": "Bài 14. Từ trường",
  "en": "Lesson 14. Magnetic fields"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 19 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video (slide 14).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 14)."
    },
    {
     "vi": "Mỗi nhóm: 1 nam châm thẳng, 1 nam châm chữ U, lọ mạt sắt (lọ có nắp rắc), tấm nhựa trong hoặc hộp nhựa nắp trong chứa dầu và mạt sắt (bộ thí nghiệm SGK nếu có), 3–4 la bàn nhỏ.",
     "en": "Per group: a bar magnet, a U-shaped magnet, a shaker of iron filings, a clear plastic sheet or the textbook's oil-and-filings box, 3–4 small compasses."
    },
    {
     "vi": "Cho GV: 1 la bàn, 1 pin 1,5 V và đoạn dây dẫn (thí nghiệm Oersted nhanh); thẻ ✔/✘ cho trò chơi đúng – sai; thẻ từ vựng ghép Anh – Việt.",
     "en": "For the teacher: a compass, a 1.5 V cell and a wire (quick Oersted demo); ✔/✘ cards; English–Vietnamese word cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12 tr.56–60, vở ghi; ôn kiến thức về nam châm, la bàn (KHTN 7, 9).",
     "en": "Physics 12 textbook (pages 56–60), notebook; review magnets and compasses from lower secondary science."
    },
    {
     "vi": "Mỗi nhóm một điện thoại để chụp ảnh từ phổ và tìm mô phỏng; tài khoản dùng chung tài liệu trực tuyến (nếu có) cho báo cáo nhóm.",
     "en": "One phone per group to photograph the field pattern and search for simulations; a shared online document (if possible) for the group report."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; thay bằng báo cáo nhóm ngắn bằng tiếng Anh (ảnh từ phổ, sơ đồ đường sức và 3–5 câu mô tả theo mẫu câu của bài). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic field chapter, so groups write a short English report (a photo of the field pattern, a field-line diagram and 3–5 sentences using the lesson's sentence frames). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.14, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "magnetic field",
     "am": "/mæɡˈnetɪk fiːld/",
     "nghia": "từ trường",
     "cau": "A magnetic field is an example of a field of force produced either by moving charges or by permanent magnets."
    },
    {
     "tu": "magnetic field line",
     "am": "/mæɡˈnetɪk fiːld laɪn/",
     "nghia": "đường sức từ",
     "cau": "We represent a magnetic field by drawing magnetic field lines that show its direction and strength."
    },
    {
     "tu": "permanent magnet",
     "am": "/ˈpɜːmənənt ˈmæɡnət/",
     "nghia": "nam châm vĩnh cửu",
     "cau": "A permanent magnet, such as a bar magnet, produces a magnetic field without any electric current."
    },
    {
     "tu": "electric current",
     "am": "/ɪˈlektrɪk ˈkʌrənt/",
     "nghia": "dòng điện",
     "cau": "An electric current is a flow of charge carriers that can generate a magnetic field in the surrounding space."
    },
    {
     "tu": "straight wire",
     "am": "/streɪt ˈwaɪə(r)/",
     "nghia": "dây dẫn thẳng",
     "cau": "You can sketch magnetic field patterns due to the current in a long straight wire."
    },
    {
     "tu": "circular coil",
     "am": "/ˈsɜːkjələ kɔɪl/",
     "nghia": "cuộn dây tròn",
     "cau": "A flat circular coil carrying a current produces a concentrated magnetic field pattern at its centre."
    },
    {
     "tu": "solenoid",
     "am": "/ˈsəʊlənɔɪd/",
     "nghia": "ống dây",
     "cau": "The magnetic field due to the current in a solenoid is increased by an iron core."
    },
    {
     "tu": "magnetic flux density",
     "am": "/mæɡˈnetɪk flʌks ˈdensəti/",
     "nghia": "cảm ứng từ",
     "cau": "Magnetic flux density is a vector quantity, often denoted by B, that describes the magnitude and direction of the magnetic field at a point."
    },
    {
     "tu": "right-hand grip rule",
     "am": "/ˌraɪt hænd ˈɡrɪp ruːl/",
     "nghia": "quy tắc nắm bàn tay phải",
     "cau": "The right-hand grip rule is a practical method used to determine the direction of the magnetic field around a current-carrying conductor."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, nêu nguồn gốc",
       "en": "Defining and naming sources"
      },
      "mau": [
       "A magnetic field is a field of force around a magnet or an electric current.",
       "A magnetic field is produced by permanent magnets or by electric currents."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hình dạng từ phổ, đường sức",
       "en": "Describing field patterns and field lines"
      },
      "mau": [
       "The filings are dense near the poles, so the field is strong there.",
       "Around a straight wire, the field lines are concentric circles."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định chiều bằng quy tắc",
       "en": "Finding a direction with a rule"
      },
      "mau": [
       "Point your thumb in the direction of the current; your fingers curl in the direction of the field lines.",
       "Using the right-hand grip rule, the left end of the solenoid is the north pole."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán và kiểm chứng",
       "en": "Predicting and checking"
      },
      "mau": [
       "I predict that the needle will turn because there is a magnetic field around the wire.",
       "The result agrees with / does not agree with my prediction."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đoán ô chữ, mô tả ảnh từ phổ của nhóm, giải thích đáp án luyện tập bằng quy tắc nắm bàn tay phải, sửa câu sai trong trò chơi đúng – sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they solve the crossword, describe their group's photo of the field pattern, explain practice answers with the right-hand grip rule, correct the false statements in the true–false game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Tương tác từ; khái niệm và biểu hiện của từ trường; hướng của từ trường; đường sức từ và tính chất; từ trường của dòng điện thẳng dài và ống dây; quy tắc nắm bàn tay phải.",
     "en": "Magnetic interactions; what a magnetic field is and how it shows itself; the field direction; field lines and their properties; the fields of a long straight current and a solenoid; the right-hand grip rule."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả từ phổ, nêu chiều đường sức và báo cáo kết quả thí nghiệm.",
     "en": "Use the key words and the sentence frames in b) to define, describe field patterns, state the direction of field lines and report experimental results."
    },
    "cognition": {
     "vi": "Quan sát, so sánh từ phổ; suy luận chiều đường sức từ kim nam châm thử; vận dụng quy tắc nắm bàn tay phải; kiểm chứng hình ảnh của AI bằng tính chất đường sức.",
     "en": "Observe and compare field patterns; infer the direction of field lines from a test needle; apply the right-hand grip rule; check AI-made pictures against the properties of field lines."
    },
    "culture": {
     "vi": "La bàn và từ trường Trái Đất trong đi biển của ngư dân; nam châm điện, tàu đệm từ; giữ thẻ từ, thiết bị điện tử xa nam châm mạnh.",
     "en": "The compass and the Earth's magnetic field in fishermen's navigation; electromagnets and maglev trains; keeping magnetic cards and electronic devices away from strong magnets."
    }
   },
   "phieu": {
    "tomTat": [
     "A magnetic field is a field of force produced either by moving charges (electric currents) or by permanent magnets.",
     "We represent a magnetic field by field lines. The direction of a field line at any point is the direction of the magnetic flux density vector at that point; outside a magnet, field lines point from the north pole to the south pole. Field lines never cross; they are closer together where the field is stronger.",
     "The right-hand grip rule gives the direction of the magnetic field produced by a current. It helps us sketch the field patterns of a long straight wire (concentric circles), a flat circular coil and a long solenoid (nearly uniform inside, like a bar magnet outside)."
    ],
    "viDu": {
     "de": "A long straight wire carries a direct current vertically upwards. A small compass is placed on a horizontal plane directly to the east of the wire. In which direction does the north pole of the compass needle point because of the current? (Ignore the Earth's magnetic field.)",
     "buoc": [
      "Step 1 – Identify the known values: the current flows vertically upwards; the compass is due east of the wire; we need the direction of the magnetic field at that point.",
      "Step 2 – Apply the rule: right-hand grip rule – point your right thumb upwards along the current and curl your fingers around the wire; the fingers show the circular field lines (anticlockwise when viewed from above).",
      "Step 3 – Conclude: at the point due east of the wire, the curled fingers point horizontally towards the north, so the magnetic field there is directed north and the north pole of the needle points north."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "magnetic field line",
        "đường sức từ"
       ],
       [
        "permanent magnet",
        "nam châm vĩnh cửu"
       ],
       [
        "solenoid",
        "ống dây"
       ],
       [
        "magnetic flux density",
        "cảm ứng từ"
       ],
       [
        "right-hand grip rule",
        "quy tắc nắm bàn tay phải"
       ]
      ],
      "dap": "1 – đường sức từ; 2 – nam châm vĩnh cửu; 3 – ống dây; 4 – cảm ứng từ; 5 – quy tắc nắm bàn tay phải."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A magnetic field is produced by permanent ______ or by electric ______. Outside a magnet, field lines point from the ______ pole to the ______ pole.",
      "dap": "magnets; currents; north; south."
     },
     {
      "loai": "giaiThich",
      "de": "Define a magnetic field and state two sources that can produce it.",
      "dap": "A magnetic field is a field of force (a form of matter) around magnets and electric currents; it exerts a magnetic force on a magnet or a current placed in it. Two sources: permanent magnets and electric currents (moving charges)."
     },
     {
      "loai": "chon",
      "de": "Which statement about magnetic field lines is correct?",
      "chon": [
       "Two field lines can cross near a pole.",
       "Field lines are closed curves; outside a magnet they go from the north pole to the south pole.",
       "Field lines are further apart where the field is stronger.",
       "Field lines start on positive charges at rest."
      ],
      "dung": 1,
      "dap": "B. Field lines never cross, are closer where the field is stronger and are closed curves; a charge at rest has no magnetic field."
     },
     {
      "loai": "chon",
      "de": "A long straight wire carries a current into the page. What do the magnetic field lines around it look like, seen from the front?",
      "chon": [
       "Concentric circles, clockwise",
       "Concentric circles, anticlockwise",
       "Straight lines parallel to the wire",
       "Straight lines going out from the wire"
      ],
      "dung": 0,
      "dap": "A. Point the right thumb into the page: the fingers curl clockwise, so the field lines are clockwise concentric circles."
     },
     {
      "loai": "dungSai",
      "de": "A long vertical straight wire carries a current upwards. Some small compasses are placed on a horizontal card around the wire.",
      "y": [
       {
        "en": "The magnetic field lines are concentric circles centred on the wire.",
        "dung": true
       },
       {
        "en": "Viewed from above, the field lines go clockwise.",
        "dung": false
       },
       {
        "en": "The magnetic field is stronger closer to the wire.",
        "dung": true
       },
       {
        "en": "If the current is reversed, all the compass needles turn round to point the opposite way.",
        "dung": true
       }
      ],
      "dap": "a True. b False: thumb upwards, fingers curl anticlockwise when viewed from above. c True: the field lines are closer together near the wire. d True: reversing the current reverses the field (ignoring the Earth's field)."
     },
     {
      "loai": "giaiThich",
      "de": "A current flows clockwise in a flat circular coil when viewed from above. Use the right-hand grip rule to decide whether the top face of the coil acts as a north pole or a south pole.",
      "dap": "Curl the fingers of the right hand clockwise (as seen from above) in the direction of the current: the thumb points downwards, so the field inside the coil points down and leaves through the bottom face. Field lines leave a north pole, so the bottom face is a north pole and the top face acts as a south pole."
     },
     {
      "loai": "giaiThich",
      "de": "Two bar magnets are placed in a straight line with their north poles facing each other. Describe the magnetic interaction between them and the field pattern in the region between the two poles.",
      "dap": "Like poles repel, so the magnets push each other apart. Between the poles the field lines from each north pole curve away sideways and do not cross; at the midpoint there is a neutral point where the two fields cancel and there are no field lines."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 14 (Lesson 12.14), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); ví dụ mẫu đã thêm “bỏ qua từ trường Trái Đất” (tại điểm phía Đông, từ trường của dòng điện cũng hướng Bắc như từ trường Trái Đất, nên nếu không nói rõ thì kim chỉ Bắc không chứng tỏ được gì); câu 2 và câu 4 của tài liệu (vẽ từ phổ) chuyển thành câu trắc nghiệm, đúng/sai và câu mô tả; thêm câu nối cột, điền khuyết và câu về tính chất đường sức. Đã kiểm tra lại mọi đáp án (cuộn dây dòng điện cùng chiều kim đồng hồ nhìn từ trên: mặt trên là cực Nam)."
   },
   "docCongThuc": [
    [
     "B⃗",
     "vector B / B vector",
     "The magnetic flux density: it shows the direction and strength of the magnetic field at a point (its size and unit, the tesla, come in Lesson 15)."
    ],
    [
     "N → S",
     "from north to south",
     "Outside a magnet, field lines go from the north pole to the south pole."
    ],
    [
     "S → N",
     "from south to north",
     "The direction of the field at a point is the south-to-north direction of a test compass needle at rest there."
    ],
    [
     "⊙ / ⊗",
     "a dot: current out of the page; a cross: current into the page",
     "Symbols for a current perpendicular to the page."
    ],
    [
     "I ↑ ⇒ anticlockwise",
     "current upwards, so the field lines go anticlockwise (seen from above)",
     "The right-hand grip rule for a vertical straight wire."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng khái niệm, nguồn gốc và biểu hiện của từ trường; hướng của từ trường theo kim nam châm thử.",
      "en": "States correctly what a magnetic field is, its sources and how it shows itself; gives the field direction using a test needle."
     },
     {
      "vi": "Mô tả, vẽ đúng đường sức từ của nam châm thẳng, dòng điện thẳng dài, ống dây và nêu được tính chất đường sức.",
      "en": "Describes and draws the field lines of a bar magnet, a long straight current and a solenoid correctly and gives the properties of field lines."
     },
     {
      "vi": "Dùng đúng quy tắc nắm bàn tay phải để xác định chiều đường sức và cực của ống dây, cuộn dây.",
      "en": "Uses the right-hand grip rule correctly to find the direction of field lines and the poles of a solenoid or coil."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: magnetic field, magnetic field line, solenoid, right-hand grip rule.",
      "en": "Uses the key words correctly: magnetic field, magnetic field line, solenoid, right-hand grip rule."
     },
     {
      "vi": "Mô tả được từ phổ và chiều đường sức bằng câu theo mẫu (“Outside the magnet, the field lines go from …”).",
      "en": "Describes field patterns and field-line directions with the sentence frames (“Outside the magnet, the field lines go from …”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai nguồn tạo ra từ trường (nói bằng tiếng Anh).",
      "en": "Name two sources of a magnetic field, in English."
     },
     {
      "vi": "Dây dẫn thẳng có dòng điện hướng ra khỏi mặt phẳng hình vẽ. Đường sức từ có chiều nào?",
      "en": "A straight wire carries a current out of the page. In which direction do the field lines go?"
     },
     {
      "vi": "Ghép đúng nghĩa: solenoid, magnetic field line, right-hand grip rule; viết một câu tiếng Anh dùng từ “solenoid”.",
      "en": "Give the meanings of solenoid, magnetic field line and right-hand grip rule; write one English sentence with the word “solenoid”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Kim la bàn đổi hướng khi nào? (6 phút)",
     "en": "Activity 1. Warm-up: when does a compass needle change direction? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Ôn kiến thức về nam châm, la bàn; tạo nhu cầu tìm hiểu “cái gì tác dụng lực lên kim la bàn”.",
     "en": "Review magnets and compasses; raise the question “what pushes the compass needle?”."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; ô chữ 6 hàng, từ khoá MAGNET; tình huống: nam châm và dòng điện đều làm kim la bàn quay.",
     "en": "Objectives, digital skills and AI; a 6-row crossword with the keyword MAGNET; a magnet and a current both turn a compass needle."
    },
    "sanPham": {
     "vi": "Các từ hàng ngang và từ khoá MAGNET; dự đoán của nhóm ghi trên bảng (xung quanh nam châm, dòng điện có “cái gì đó” tác dụng lực).",
     "en": "The crossword answers and MAGNET; each group's prediction on the board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương III và bài 14, mục tiêu, năng lực số/AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho HS đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia 4 đội chơi ô chữ, trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 6, 3 phút); làm nhanh thí nghiệm la bàn với nam châm và với dây dẫn nối pin (slide 5, 2 phút).",
      "en": "T greets the class and introduces Chapter III, Lesson 14, the objectives and the digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams for the crossword: an answer in English scores 2 points, in Vietnamese 1 point (slide 6, 3 minutes); T does a quick demo with a compass, a magnet and a wire connected to a cell (slide 5, 2 minutes).",
      "noi": [
       [
        "Good morning, class. Today we start a new chapter: magnetic fields.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu chương mới: từ trường."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Team one, choose a row and spell the word.",
        "Đội một chọn hàng và đánh vần từ."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS đọc thầm bảng từ, nhắc lại từ khó theo GV; các đội chọn hàng, đánh vần từ bằng tiếng Anh; quan sát kim la bàn, thảo luận nhóm 1 phút: cái gì làm kim quay?",
      "en": "Ss read the vocabulary list silently and repeat the difficult words after T; the teams choose rows and spell the words in English; Ss watch the compass needle and discuss in groups for 1 minute: what makes the needle turn?",
      "noi": [
       [
        "Listen and repeat: magnetic field, solenoid, right-hand grip rule.",
        "Nghe và nhắc lại: magnetic field, solenoid, right-hand grip rule."
       ],
       [
        "Watch the needle. What makes it turn?",
        "Quan sát kim. Cái gì làm nó quay?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đoán đúng từ khoá MAGNET được thưởng; mỗi nhóm ghi một câu dự đoán lên bảng.",
      "en": "The team that guesses the keyword MAGNET gets a bonus; each group writes one prediction on the board.",
      "noi": [
       [
        "Write your prediction on the board: “I think …”.",
        "Ghi dự đoán lên bảng: “Em nghĩ rằng …”."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV giữ các dự đoán trên bảng, nêu vấn đề: không có gì chạm vào kim mà kim vẫn quay – vào mục I.",
      "en": "T keeps the predictions on the board and raises the problem: nothing touches the needle, but it still turns → Part I.",
      "noi": [
       [
        "Nothing touches the needle, but it turns. Why? Let's find out.",
        "Không có gì chạm vào kim mà kim vẫn quay. Vì sao? Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu tương tác từ và khái niệm từ trường (16 phút)",
     "en": "Activity 2.1. Magnetic interaction and magnetic fields (16 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được ba loại tương tác từ; nêu được khái niệm từ trường (trường lực gây ra bởi dòng điện hoặc nam châm, là một dạng vật chất) và biểu hiện của từ trường (lực từ); quy ước hướng của từ trường.",
     "en": "Name the three magnetic interactions; state what a magnetic field is and how it shows itself; define the field direction."
    },
    "noiDung": {
     "vi": "Hoạt động SGK tr.56 (Hình 14.1–14.3): nam châm – nam châm, dòng điện – nam châm (Oersted), dòng điện – dòng điện; khái niệm, biểu hiện; nam châm thử; hướng Nam → Bắc của kim.",
     "en": "Textbook Activity p. 56: magnet–magnet, current–magnet (Oersted), current–current; definition; how it shows itself; the test magnet; S → N direction."
    },
    "sanPham": {
     "vi": "Câu trả lời: đổi chiều dòng điện thì kim lệch ngược lại; dòng điện cùng chiều hút, ngược chiều đẩy; khái niệm từ trường chép trong vở; đáp án câu hỏi nhanh (đẩy nhau; điện tích đứng yên).",
     "en": "Answers: reversing the current turns the needle the other way; same-direction currents attract; the definition in notebooks; quick-quiz answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình tương tác từ (slide 7, 7 phút), cho 2 HS cầm hai nam châm cảm nhận lực hút/đẩy, hỏi dự đoán khi đổi chiều dòng điện và khi hai dòng điện cùng chiều; chiếu khái niệm từ trường (slide 8, 6 phút).",
      "en": "T shows the pictures of magnetic interactions (slide 7, 7 minutes), asks 2 Ss to hold two magnets and feel the attraction and repulsion, and asks for predictions when the current is reversed and when two currents flow in the same direction; T shows the definition of a magnetic field (slide 8, 6 minutes).",
      "noi": [
       [
        "Hold the two magnets. Do they attract or repel?",
        "Cầm hai nam châm. Chúng hút hay đẩy nhau?"
       ],
       [
        "What happens if we reverse the current?",
        "Điều gì xảy ra nếu ta đổi chiều dòng điện?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS dự đoán, quan sát, trả lời câu hỏi nhanh trên slide; đọc theo GV câu định nghĩa bằng tiếng Anh.",
      "en": "Ss predict, observe and answer the quick questions on the slide; they read the definition in English after T.",
      "noi": [
       [
        "Read the definition after me.",
        "Đọc câu định nghĩa theo thầy/cô."
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời bằng câu tiếng Anh ngắn (“They repel.”, “A magnetic field.”); quay lại dự đoán ở slide 5.",
      "en": "Ss answer with short English sentences (“They repel.”, “A magnetic field.”) and go back to the predictions from slide 5.",
      "noi": [
       [
        "Was your prediction right?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm và biểu hiện của từ trường đúng như yêu cầu cần đạt; hướng của từ trường là hướng Nam → Bắc của kim nam châm thử; HS chép hai ý chính.",
      "en": "T finalises the definition of a magnetic field and how it shows itself, as in the learning outcomes; the direction of the field is the south-to-north direction of a test needle; Ss copy the two main ideas.",
      "noi": [
       [
        "A magnetic field is produced by permanent magnets or by electric currents.",
        "Từ trường được tạo ra bởi nam châm vĩnh cửu hoặc dòng điện."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thí nghiệm tạo từ phổ, vẽ đường sức từ (18 phút)",
     "en": "Activity 2.2. Experiment: field patterns and field lines (18 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thực hiện thí nghiệm tạo ra các đường sức từ bằng mạt sắt và nam châm; nêu định nghĩa và tính chất của đường sức từ; nhận biết từ trường đều.",
     "en": "Make field lines with iron filings and magnets; define field lines and give their properties; recognise a uniform field."
    },
    "noiDung": {
     "vi": "Thí nghiệm 1 SGK (Hình 14.4–14.5): nam châm thẳng, hai cực khác tên, cùng tên, nam châm chữ U; định nghĩa đường sức; bốn tính chất; từ trường đều.",
     "en": "Textbook Experiment 1: a bar magnet, unlike and like poles, a U-shaped magnet; definition of field lines; four properties; uniform field."
    },
    "sanPham": {
     "vi": "Ảnh từ phổ của mỗi nhóm; câu trả lời so sánh hai cực khác tên – cùng tên; hình vẽ 3 đường sức của nam châm thẳng trong vở; đáp án câu hỏi nhanh (hai đường sức cắt nhau là sai).",
     "en": "Each group's photo; comparison of unlike and like poles; three field lines drawn in notebooks; the quick-quiz answer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm làm thí nghiệm theo 5 bước trong 6 phút, nhắc an toàn (slide 9, 10 phút); chiếu sơ đồ đường sức (slide 10, 4 phút) và tính chất (slide 11, 5 phút).",
      "en": "T asks the groups to do the experiment in 5 steps in 6 minutes and gives safety reminders (slide 9, 10 minutes); T shows the field-line diagram (slide 10, 4 minutes) and the properties of field lines (slide 11, 5 minutes).",
      "noi": [
       [
        "Work in groups. Follow the five steps. You have six minutes.",
        "Làm theo nhóm. Làm theo năm bước. Các em có sáu phút."
       ],
       [
        "Sprinkle the iron filings gently and tap the sheet.",
        "Rắc nhẹ mạt sắt và gõ nhẹ vào tấm nhựa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm rắc mạt sắt, gõ nhẹ, đặt la bàn, chụp ảnh; lặp lại với hai nam châm và nam châm chữ U; so sánh ảnh với sơ đồ; tìm các tính chất trên ảnh của nhóm.",
      "en": "Groups sprinkle iron filings, tap gently, place the compasses and take photos; they repeat with two magnets and with the U-shaped magnet; they compare the photos with the diagram and find the properties of field lines in their photos.",
      "noi": [
       [
        "Take a photo of your field pattern.",
        "Chụp ảnh từ phổ của nhóm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm giơ ảnh, mô tả bằng câu tiếng Anh (“The filings are dense near the poles.”); trả lời hai câu hỏi SGK về từ phổ.",
      "en": "Group representatives show their photos and describe them in English (“The filings are dense near the poles.”); they answer the two textbook questions about field patterns.",
      "noi": [
       [
        "Describe your photo. Where are the filings dense?",
        "Mô tả ảnh của nhóm. Mạt sắt dày ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa, bốn tính chất của đường sức từ; từ phổ là hình ảnh thật, đường sức là hình vẽ biểu diễn. Thu dọn mạt sắt. Hết tiết 1.",
      "en": "T finalises the definition and the four properties of field lines: the field pattern is a real picture, field lines are a drawing that represents the field. Ss tidy up the filings. End of period 1.",
      "noi": [
       [
        "Field lines never cross.",
        "Đường sức từ không bao giờ cắt nhau."
       ],
       [
        "Please put the iron filings back in the jar.",
        "Các em cho mạt sắt vào lại lọ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xác định chiều đường sức từ của dòng điện (14 phút)",
     "en": "Activity 2.3. The direction of field lines around a current (14 min)"
    },
    "slide": [
     12,
     16
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Mô tả đường sức từ của dòng điện thẳng dài và ống dây; vận dụng quy tắc nắm tay phải xác định chiều đường sức, cực của ống dây. Tìm kiếm, lọc mô phỏng và hình ảnh từ phổ (1.1.NC1b); vẽ sơ đồ đường sức bằng phần mềm (3.1.NC1a); đề xuất công cụ cộng tác (2.4.NC1a); mô tả hệ thống mô phỏng từ trường, đánh giá hình ảnh do AI tạo ra (NLc, NLd).",
     "en": "Describe the field lines of a long straight current and a solenoid; use the right-hand grip rule. Search and filter simulations and pictures; draw field lines with software; choose an online tool for teamwork; describe a field-simulation system and judge AI-made pictures."
    },
    "noiDung": {
     "vi": "Thí nghiệm 2 SGK: dòng điện thẳng – đường tròn đồng tâm; ống dây – trong lòng gần đều, ngoài giống nam châm thẳng; quy tắc nắm tay phải; mô phỏng PhET Faraday's Electromagnetic Lab và video mạt sắt quanh dây. Ba bước: tìm bằng từ khoá tiếng Anh, vẽ sơ đồ có kim thử tại A, B, C, báo cáo chung; sơ đồ đầu vào → thuật toán → đầu ra → kiểm chứng; câu hỏi ảnh AI vẽ đường sức cắt nhau.",
     "en": "Textbook Experiment 2: straight current – concentric circles; solenoid – nearly uniform inside, like a bar magnet outside; the grip rule; PhET simulation and filings video. Search with English keywords, draw a diagram with test needles at A, B, C, report together; input → algorithm → output → check; the AI picture with crossing lines."
    },
    "sanPham": {
     "vi": "Động tác quy tắc nắm tay phải đúng; đáp án câu hỏi nhanh (ngược chiều kim đồng hồ; đầu phải thành cực Nam); dự đoán cực của ống dây được mô phỏng xác nhận. Danh sách nguồn đáng tin cậy của nhóm; phân công báo cáo trên tài liệu dùng chung; câu trả lời “ảnh AI sai vì đường sức không cắt nhau”.",
     "en": "Correct grip-rule gestures; quick-quiz answers; predictions checked by the simulation. Each group's list of reliable sources; the task split for the shared report; the answer that the AI picture is wrong."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình dòng điện thẳng (slide 12, 7 phút) và ống dây (slide 13, 6 phút), cả lớp làm động tác quy tắc nắm bàn tay phải; nếu có mạng, chiếu mô phỏng và video (slide 14, 6 phút, phần thêm) – yêu cầu dự đoán trước. GV hướng dẫn ba bước (slide 15, 7 phút), giao làm bước 1 ở lớp, phân công bước 3; giới thiệu sơ đồ hệ thống mô phỏng và câu hỏi về ảnh AI (slide 16, 5 phút).",
      "en": "T shows the pictures of a straight current (slide 12, 7 minutes) and a solenoid (slide 13, 6 minutes), and the whole class does the right-hand grip rule gesture; with Internet, T shows the simulation and the video (slide 14, 6 minutes, extra) and asks Ss to predict first. T explains the three steps (slide 15, 7 minutes), asks Ss to do step 1 in class and to share out step 3; T introduces the diagram of a field-simulation system and the question about the AI picture (slide 16, 5 minutes).",
      "noi": [
       [
        "Use your right hand. Point your thumb in the direction of the current.",
        "Dùng bàn tay phải. Ngón cái chỉ chiều dòng điện."
       ],
       [
        "Your fingers curl in the direction of the field lines.",
        "Các ngón tay khum lại chỉ chiều đường sức từ."
       ],
       [
        "Search with English keywords, for example “magnetic field simulation”.",
        "Tìm bằng từ khoá tiếng Anh, ví dụ “magnetic field simulation”."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm động tác, trả lời câu hỏi nhanh; dự đoán đầu cực Bắc của ống dây, quan sát la bàn trong mô phỏng; xem video mạt sắt quanh dây. Cặp đôi tìm kiếm trên điện thoại, một bạn ghi nguồn; nhóm chọn công cụ cộng tác; cá nhân trả lời câu hỏi nhanh về ảnh AI. Lớp không có mạng: GV chiếu sẵn kết quả tìm kiếm mẫu, HS vẽ trên giấy kẻ ô.",
      "en": "Ss do the gesture and answer the quick questions; they predict the north end of the solenoid, watch the compass in the simulation and watch the video of iron filings around a wire. Pairs search on a phone and one S writes down the sources; groups choose a collaboration tool; each S answers the quick question about the AI picture. Classes without Internet use the sample search results shown by T and draw on squared paper.",
      "noi": [
       [
        "Which end of the solenoid is the north pole?",
        "Đầu nào của ống dây là cực Bắc?"
       ],
       [
        "Is this source reliable? Why?",
        "Nguồn này có đáng tin cậy không? Vì sao?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS giơ tay chỉ chiều đường sức; nêu kết quả so với dự đoán bằng tiếng Anh. Nhóm nêu một nguồn đáng tin cậy và lí do; HS kể ba phần của hệ thống mô phỏng.",
      "en": "Ss show the direction of the field lines with their hands and say in English how the result compares with their prediction. Each group names one reliable source and gives a reason; Ss name the three parts of the simulation system.",
      "noi": [
       [
        "The result agrees with my prediction.",
        "Kết quả khớp với dự đoán của em."
       ],
       [
        "What is wrong with this AI picture?",
        "Ảnh do AI tạo ra này sai ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dòng điện thẳng – đường sức tròn đồng tâm; ống dây – trong lòng gần đều, bên ngoài như nam châm thẳng; chiều theo quy tắc nắm bàn tay phải; đổi chiều dòng điện thì từ trường đổi chiều. GV chốt: vẽ đường sức là thuật toán tính toán, AI dùng để nhận diện hoặc tạo hình; mọi hình ảnh (của AI hay mô phỏng) phải kiểm chứng bằng tính chất đường sức và thí nghiệm. Bước 2, 3 làm ở nhà.",
      "en": "T concludes: around a straight current the field lines are concentric circles; inside a solenoid the field is nearly uniform and outside it looks like a bar magnet; the direction follows the right-hand grip rule; reversing the current reverses the field. T concludes: drawing field lines is a calculation algorithm, while AI is used to recognise or generate pictures; every picture (from AI or a simulation) must be checked against the properties of field lines and experiments. Steps 2 and 3 are done at home.",
      "noi": [
       [
        "Reverse the current and the field reverses too.",
        "Đổi chiều dòng điện thì từ trường cũng đổi chiều."
       ],
       [
        "Always check a picture with the properties of field lines.",
        "Luôn kiểm tra hình ảnh bằng tính chất của đường sức."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (25 phút)",
     "en": "Activity 3. Practice (25 min)"
    },
    "slide": [
     17,
     18
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng quy ước hướng của từ trường, tính chất đường sức, quy tắc nắm tay phải để giải bài tập.",
     "en": "Use the field direction rule, field-line properties and the grip rule in exercises."
    },
    "noiDung": {
     "vi": "Ba câu trắc nghiệm (kim chỉ Đông ⇒ từ trường hướng Đông; kim trên chính giữa nam châm chỉ sang trái; kim cạnh dây ⇒ dòng điện hướng ra – dạng Câu hỏi SGK tr.60); trò chơi hộp quà 7 hộp.",
     "en": "Three quiz questions (east; to the left; current out of the page – like the textbook question on page 60); the 7-box game."
    },
    "sanPham": {
     "vi": "Đáp án B, A, A kèm giải thích; điểm của các đội.",
     "en": "Answers B, A, A with reasons; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu ba câu hỏi (slide 17, 4 phút), HS giơ ngón tay chọn đáp án; tổ chức trò chơi hộp quà theo 4 đội, 20 giây mỗi hộp (slide 18, 6 phút).",
      "en": "T shows three questions (slide 17, 4 minutes) and Ss show their answers with their fingers; T organises the mystery-box game for 4 teams, 20 seconds per box (slide 18, 6 minutes).",
      "noi": [
       [
        "Show me your answer with your fingers.",
        "Giơ ngón tay chọn đáp án."
       ],
       [
        "Each team chooses a box. You have twenty seconds.",
        "Mỗi đội chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân, dùng bàn tay phải để xác định chiều; các đội chọn hộp, trả lời bằng câu tiếng Anh.",
      "en": "Ss work individually and use their right hands to find directions; the teams choose boxes and answer in English sentences."
     },
     "baoCao": {
      "vi": "HS giải thích đáp án bằng quy tắc; đội trả lời tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers with the rules; a team answering in English scores 2 points.",
      "noi": [
       [
        "Explain your answer. Which rule did you use?",
        "Giải thích đáp án. Em đã dùng quy tắc nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nhầm chiều đường sức bên ngoài nam châm (N → S), dùng nhầm tay trái khi xác định chiều.",
      "en": "T corrects common mistakes: the wrong direction of field lines outside a magnet (it is N → S) and using the left hand instead of the right hand.",
      "noi": [
       [
        "Remember: use your right hand, not your left hand.",
        "Nhớ: dùng bàn tay phải, không dùng tay trái."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (6 phút)",
     "en": "Activity 4. Application (6 min)"
    },
    "slide": [
     19,
     24
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: STEM teaching (problem solving with the engineering design process). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích một số vấn đề thực tế liên quan đến từ tính (Em có thể, SGK tr.60). Hệ thống kiến thức và từ vựng; giao báo cáo nhóm (2.4.NC1a, 3.1.NC1a).",
     "en": "Explain some real-life facts about magnetism (textbook page 60). Sum up knowledge and vocabulary; set the group report."
    },
    "noiDung": {
     "vi": "La bàn và từ trường Trái Đất; cần cẩu điện từ; tàu đệm từ; giữ gìn thẻ từ, ổ cứng; vì sao không dùng la bàn gần loa, xe máy. Trò chơi đúng/sai 6 câu; ghép thẻ 10 thuật ngữ (phần thêm); phần Ghi nhớ; nhiệm vụ về nhà; chào lớp.",
     "en": "The compass and the Earth's field; crane magnets; maglev trains; protecting cards and disks; why not use a compass near a speaker. A 6-statement true–false game; matching 10 terms (extra); Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Câu trả lời của cặp đôi với hai ví dụ thực tế. Kết quả trò chơi; HS ghi nhiệm vụ: báo cáo nhóm gồm ảnh từ phổ, sơ đồ vẽ bằng phần mềm, so sánh với mô phỏng.",
     "en": "Each pair's answer with two real examples. Game results; homework written down: photo, software diagram, comparison with a simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu câu hỏi “Vì sao không nên dùng la bàn gần loa, cột điện?” (slide 19, 3 phút). GV tổ chức trò chơi đúng/sai (slide 20, 4 phút), ghép thẻ nếu còn giờ (slide 21, 3 phút) – kiểm tra nhanh 4 từ khoá của bảng từ vựng (nếu không còn giờ thì dùng câu từ khoá trong phiếu ra lớp); chiếu tổng kết (slide 22, 2 phút) và nhiệm vụ về nhà (slide 23, 1 phút).",
      "en": "T asks “Why shouldn't we use a compass near a loudspeaker or a power line?” (slide 19, 3 minutes). T organises the true–false game (slide 20, 4 minutes) and the card-matching game if there is time (slide 21, 3 minutes) as the quick check of 4 key words from the vocabulary list (if there is no time, the key-word item of the exit ticket is used); T shows the summary (slide 22, 2 minutes) and the homework (slide 23, 1 minute).",
      "noi": [
       [
        "Why shouldn't we use a compass near a loudspeaker?",
        "Vì sao không nên dùng la bàn gần loa?"
       ],
       [
        "Listen to the statement. Is it true or false? Show your card.",
        "Nghe câu phát biểu. Đúng hay sai? Giơ thẻ lên."
       ],
       [
        "Come to the board and match the words with their meanings.",
        "Lên bảng ghép từ với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS thảo luận cặp 1 phút, nêu hai ví dụ. Các nhóm giơ thẻ ✔/✘, sửa câu sai bằng tiếng Anh; cả lớp đọc to các ý Ghi nhớ.",
      "en": "Ss discuss in pairs for 1 minute and give two examples. Groups show ✔ or ✘ cards and correct the false statements in English; the whole class reads the Remember box aloud.",
      "noi": [
       [
        "Work in pairs. Give two examples.",
        "Làm theo cặp. Nêu hai ví dụ."
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai cặp trả lời bằng tiếng Anh ngắn. Nhóm đúng nhiều nhất được khen.",
      "en": "Two pairs answer in short English sentences. The group with the most correct answers is praised.",
      "noi": [
       [
        "Well done, everyone!",
        "Cả lớp làm tốt lắm!"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: từ trường của nam châm, dòng điện khác cộng thêm vào từ trường Trái Đất làm la bàn chỉ sai; nhắc giữ đồ dùng có từ tính xa nam châm. GV tổng kết bài, giao báo cáo nhóm trên tài liệu dùng chung và chuẩn bị Bài 15 (ôn quy tắc nắm bàn tay phải); chào lớp (slide 24).",
      "en": "T concludes: the fields of other magnets and currents add to the Earth's magnetic field, so the compass gives a wrong direction; keep magnetic items away from magnets. T sums up the lesson, sets the group report on a shared document and asks Ss to prepare Lesson 15 (review the right-hand grip rule); T says goodbye (slide 24).",
      "noi": [
       [
        "Other magnetic fields add to the Earth's field, so the compass is wrong.",
        "Từ trường khác cộng thêm vào từ trường Trái Đất nên la bàn chỉ sai."
       ],
       [
        "To sum up, magnets and currents produce magnetic fields, and field lines never cross.",
        "Tóm lại, nam châm và dòng điện tạo ra từ trường, đường sức từ không cắt nhau."
       ],
       [
        "Next time: Lesson 15, magnetic force. Goodbye, class.",
        "Buổi sau: Bài 15, lực từ. Chào cả lớp."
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
    "vi": "Chương III. Từ trường",
    "en": "Chapter III. Magnetic fields"
   },
   "tieu": {
    "vi": "Bài 14. Từ trường",
    "en": "Lesson 14. Magnetic fields"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 19 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 19 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Chapter Three: magnetic fields.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương III: Từ trường."
    ],
    [
     "Lesson 14 is about magnetic fields and magnetic field lines.",
     "Bài 14 tìm hiểu về từ trường và đường sức từ."
    ],
    [
     "We will make field patterns with iron filings and magnets.",
     "Chúng ta sẽ tạo từ phổ bằng mạt sắt và nam châm."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 56, please.",
     "Các em mở sách trang 56."
    ],
    [
     "Please sit in your groups of four or five.",
     "Các em ngồi theo nhóm 4–5 bạn."
    ],
    [
     "Put your phones and bank cards away from the magnets.",
     "Để điện thoại và thẻ ngân hàng xa nam châm."
    ]
   ],
   "tu": [
    [
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ],
    [
     "magnet",
     "/ˈmæɡnət/",
     "nam châm"
    ],
    [
     "chapter",
     "/ˈtʃæptə(r)/",
     "chương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 2 tiết (Phụ lục III: tuần 19, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Từ trường (tương tác từ, khái niệm), II. Đường sức từ – thí nghiệm từ phổ, định nghĩa, tính chất (slide 4–11). Tiết 2: từ trường của dòng điện thẳng và ống dây, thí nghiệm mô phỏng + video (slide 14, phần thêm), hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 12–23). SGK: Bài 14 ở tr.56–60 (Hoạt động tr.56 – Hình 14.1–14.3; Thí nghiệm 1 – mạt sắt và nam châm, Hình 14.4–14.5; Thí nghiệm 2 – dòng điện thẳng và ống dây; Câu hỏi tr.60 – Hình 14.11; Em có thể – la bàn, tàu đệm từ). Chuẩn bị cho mỗi nhóm: 1 nam châm thẳng, 1 nam châm chữ U, lọ mạt sắt, tấm nhựa trong (hoặc bìa cứng), vài la bàn nhỏ. Lưu ý: hai tệp PowerPoint của bài không đọc được bằng công cụ → bài soạn theo SGK và phụ lục."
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
     "ds": [
      {
       "vi": "**Kiến thức:** Thực hiện thí nghiệm tạo ra các đường sức từ bằng dụng cụ đơn giản (mạt sắt và nam châm).",
       "en": "**Knowledge:** Do an experiment to make magnetic field lines with simple equipment (iron filings and magnets)."
      },
      {
       "vi": "**Kiến thức:** Nêu được khái niệm từ trường: trường lực gây ra bởi dòng điện hoặc nam châm; là một dạng của vật chất tồn tại xung quanh chúng.",
       "en": "**Knowledge:** State what a magnetic field is: a force field produced by currents or magnets; a form of matter that exists around them."
      },
      {
       "vi": "**Kiến thức:** Nêu được biểu hiện của từ trường: lực từ tác dụng lên một dòng điện hay một nam châm khác đặt trong đó.",
       "en": "**Knowledge:** State how a magnetic field shows itself: a magnetic force acts on a current or another magnet placed in it."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức để giải bài tập và giải thích một số vấn đề thực tế liên quan đến từ tính.",
       "en": "**Skills:** Use this knowledge to solve exercises and explain some real-life problems about magnetism."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động tìm tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực khi ghi kết quả thí nghiệm.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work; record experiment results honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Từ trường · II. Đường sức từ (thí nghiệm từ phổ, tính chất, đường sức từ của dòng điện thẳng và ống dây)",
      "en": "Outline: I. Magnetic fields · II. Magnetic field lines (field-pattern experiment, properties, field lines of a straight current and a solenoid)"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we learn what a magnetic field is and how we can detect it.",
     "Thứ nhất, ta tìm hiểu từ trường là gì và phát hiện nó bằng cách nào."
    ],
    [
     "Second, we make field lines with iron filings. Third, we use the ideas in real life.",
     "Thứ hai, ta tạo đường sức từ bằng mạt sắt. Thứ ba, ta vận dụng vào thực tế."
    ]
   ],
   "hoiGV": [
    [
     "What objects can produce a magnetic field?",
     "Những vật nào có thể tạo ra từ trường?",
     "Magnets and electric currents (nam châm và dòng điện)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "iron filings",
     "/ˈaɪən ˈfaɪlɪŋz/",
     "mạt sắt"
    ],
    [
     "magnetic field line",
     "/mæɡˈnetɪk fiːld laɪn/",
     "đường sức từ"
    ],
    [
     "magnetism",
     "/ˈmæɡnətɪzəm/",
     "từ tính"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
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
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc mô phỏng 3D và hình ảnh từ phổ của các loại nam châm và dòng điện.",
         "en": "Search for and filter 3D simulations and pictures of the field patterns of magnets and currents."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Dùng phần mềm đồ hoạ vẽ sơ đồ đường sức từ, biểu diễn hướng của từ trường tại các điểm.",
         "en": "Use graphics software to draw field-line diagrams and show the field direction at some points."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến để nhóm cùng làm báo cáo thí nghiệm từ phổ bằng mạt sắt.",
         "en": "Suggest online tools so your group can write the iron-filing experiment report together."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI hoặc mô phỏng 3D nhận diện mẫu hình từ phổ trong ảnh thí nghiệm; so sánh hình ảnh từ trường do AI tạo ra với thực nghiệm.",
         "en": "Use AI tools or 3D simulations to recognise field patterns in experiment photos; compare AI-made pictures of fields with the experiment."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng từ trường: dữ liệu nguồn từ → thuật toán vẽ đường sức → hiển thị đồ hoạ.",
         "en": "Describe a field-simulation system: data about the sources → line-drawing algorithm → graphic display."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận diện khả năng của AI trong việc trực quan hoá những thứ vô hình (đường sức từ), giúp con người hiểu khái niệm trừu tượng nhờ xử lí dữ liệu hình ảnh.",
      "en": "AI goal: see how AI can make invisible things (field lines) visible and help people understand abstract ideas by processing image data."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will search for simulations, draw field lines on a computer and write a group report online.",
     "Các em sẽ tìm mô phỏng, vẽ đường sức từ trên máy tính và cùng làm báo cáo nhóm trực tuyến."
    ],
    [
     "We cannot see a magnetic field, but computers and AI can help us picture it.",
     "Ta không nhìn thấy từ trường, nhưng máy tính và AI giúp ta hình dung nó."
    ]
   ],
   "hoiGV": [
    [
     "Can we see a magnetic field with our eyes?",
     "Mắt ta có nhìn thấy từ trường không?",
     "No. We see its effects: forces on compasses and iron filings (không, ta chỉ thấy tác dụng của nó)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "visualise",
     "/ˈvɪʒuəlaɪz/",
     "trực quan hoá"
    ],
    [
     "invisible",
     "/ɪnˈvɪzəbl/",
     "vô hình"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Chỉ giới thiệu nhanh; hoạt động cụ thể ở slide 15–16 và nhiệm vụ về nhà (slide 23)."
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
        "magnetic field",
        "từ trường",
        "A magnetic field is an example of a field of force produced either by moving charges or by permanent magnets."
       ],
       [
        "magnetic field line",
        "đường sức từ",
        "We represent a magnetic field by drawing magnetic field lines that show its direction and strength."
       ],
       [
        "permanent magnet",
        "nam châm vĩnh cửu",
        "A permanent magnet, such as a bar magnet, produces a magnetic field without any electric current."
       ],
       [
        "electric current",
        "dòng điện",
        "An electric current is a flow of charge carriers that can generate a magnetic field in the surrounding space."
       ],
       [
        "straight wire",
        "dây dẫn thẳng",
        "You can sketch magnetic field patterns due to the current in a long straight wire."
       ],
       [
        "circular coil",
        "cuộn dây tròn",
        "A flat circular coil carrying a current produces a concentrated magnetic field pattern at its centre."
       ],
       [
        "solenoid",
        "ống dây",
        "The magnetic field due to the current in a solenoid is increased by an iron core."
       ],
       [
        "magnetic flux density",
        "cảm ứng từ",
        "Magnetic flux density is a vector quantity, often denoted by B, that describes the magnitude and direction of the magnetic field at a point."
       ],
       [
        "right-hand grip rule",
        "quy tắc nắm bàn tay phải",
        "The right-hand grip rule is a practical method used to determine the direction of the magnetic field around a current-carrying conductor."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Từ trường được tạo ra bởi nam châm vĩnh cửu hoặc dòng điện.”",
       "en": "Useful language: “A magnetic field is produced by permanent magnets or by electric currents.”"
      },
      {
       "vi": "Mẫu câu: “Bên ngoài nam châm, đường sức từ đi từ cực Bắc sang cực Nam.”",
       "en": "Useful language: “Outside the magnet, the magnetic field lines go from the north pole to the south pole.”"
      },
      {
       "vi": "Mẫu câu: “Theo quy tắc nắm bàn tay phải, đường sức từ quanh dây có chiều ngược chiều kim đồng hồ.”",
       "en": "Useful language: “Using the right-hand grip rule, the field lines around the wire go anticlockwise.”"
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
     "Listen and repeat: magnetic field, solenoid, magnetic flux density, right-hand grip rule.",
     "Nghe và nhắc lại: magnetic field, solenoid, magnetic flux density, right-hand grip rule."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “ống dây”?",
     "Từ nào có nghĩa là “ống dây”?",
     "Solenoid."
    ],
    [
     "What can produce a magnetic field?",
     "Cái gì có thể tạo ra từ trường?",
     "Permanent magnets and electric currents (moving charges)."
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
     "magnetic",
     "/mæɡˈnetɪk/",
     "(thuộc) từ"
    ],
    [
     "solenoid",
     "/ˈsəʊlənɔɪd/",
     "ống dây"
    ],
    [
     "magnetic flux density",
     "/mæɡˈnetɪk flʌks ˈdensəti/",
     "cảm ứng từ"
    ],
    [
     "right-hand grip rule",
     "/ˌraɪt hænd ˈɡrɪp ruːl/",
     "quy tắc nắm bàn tay phải"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (magnetic, solenoid, flux density); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: magnetic field, magnetic field line, solenoid, right-hand grip rule); slide 21 là phần thêm – nếu bỏ qua thì dùng câu hỏi từ khoá trong phiếu ra lớp (mục IV. Đánh giá của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.14 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: bảng từ ghi “quy tắc nắm bàn tay phải”, bài giảng có chỗ ghi “quy tắc nắm tay phải” – hai cách gọi cùng một quy tắc. “Magnetic flux density” (cảm ứng từ, B) có trong bảng từ của tài liệu; SGK giới thiệu độ lớn của B và đơn vị tesla ở Bài 15 – hôm nay chỉ cần biết hướng của B là hướng của từ trường (hướng Nam → Bắc của kim nam châm thử)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Kim la bàn đổi hướng khi nào?",
    "en": "Period 1 · Activity 1. Warm-up: when does a compass needle change direction?"
   },
   "tieu": {
    "vi": "Kim la bàn “nghe lời” ai?",
    "en": "What makes a compass needle turn?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Để la bàn trên bàn: kim luôn nằm theo hướng Bắc – Nam.",
       "en": "Put a compass on the table: the needle always lies north–south."
      },
      {
       "vi": "Đưa một nam châm lại gần: kim quay theo nam châm.",
       "en": "Bring a magnet near it: the needle turns towards the magnet."
      },
      {
       "vi": "Đặt la bàn dưới một dây điện, rồi bật dòng điện: kim cũng bị lệch!",
       "en": "Put the compass under a wire, then switch on the current: the needle also turns!"
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Không có gì chạm vào kim, vậy cái gì đã tác dụng lực lên kim la bàn?",
      "en": "**Question:** Nothing touches the needle. So what exerts a force on it?"
     }
    }
   ],
   "giang": [
    [
     "Look at this compass. Nothing touches the needle, but it turns.",
     "Nhìn chiếc la bàn này. Không có gì chạm vào kim, nhưng kim vẫn quay."
    ],
    [
     "A magnet and an electric current can both turn it.",
     "Cả nam châm và dòng điện đều làm kim quay."
    ],
    [
     "Discuss in your group: what is around the magnet and the wire?",
     "Thảo luận nhóm: xung quanh nam châm và dây điện có gì?"
    ]
   ],
   "hoiGV": [
    [
     "Why does a compass needle point north–south?",
     "Vì sao kim la bàn chỉ hướng Bắc – Nam?",
     "The Earth has a magnetic field (Trái Đất có từ trường)."
    ],
    [
     "What is around a magnet that we cannot see?",
     "Xung quanh nam châm có thứ gì ta không nhìn thấy?",
     "A magnetic field (từ trường)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm trong một phút."
    ],
    [
     "Write your answer on the board.",
     "Ghi câu trả lời lên bảng."
    ]
   ],
   "tu": [
    [
     "needle",
     "/ˈniːdl/",
     "kim"
    ],
    [
     "turn",
     "/tɜːn/",
     "quay"
    ],
    [
     "exert a force",
     "/ɪɡˈzɜːt ə fɔːs/",
     "tác dụng lực"
    ]
   ],
   "meo": "Làm thật nếu có la bàn và pin: đặt dây dẫn song song phía trên kim, chạm nhanh hai đầu dây vào pin 1,5 V (chỉ chạm 1–2 giây vì gần như đoản mạch). Ghi dự đoán của nhóm, cuối tiết 1 quay lại câu hỏi."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Kim la bàn đổi hướng khi nào?",
    "en": "Period 1 · Activity 1. Warm-up: when does a compass needle change direction?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "MAGNET",
      "hang": [
       {
        "dap": "COMPASS",
        "vt": 2,
        "goiY": {
         "vi": "Dụng cụ có kim nam châm, dùng để xác định phương hướng (7 chữ cái).",
         "en": "A tool with a magnetic needle that shows directions (7 letters)."
        }
       },
       {
        "dap": "ATTRACT",
        "vt": 0,
        "goiY": {
         "vi": "Hai cực khác tên của hai nam châm thì … nhau (hút).",
         "en": "Two unlike poles of two magnets … each other."
        }
       },
       {
        "dap": "GRAVITY",
        "vt": 0,
        "goiY": {
         "vi": "Lực hút của Trái Đất lên mọi vật (Vật lí 10).",
         "en": "The pull of the Earth on all objects (Physics 10)."
        }
       },
       {
        "dap": "NORTH",
        "vt": 0,
        "goiY": {
         "vi": "Cực của kim la bàn luôn chỉ về phía Bắc địa lí.",
         "en": "The pole of a compass needle that points to the geographic north."
        }
       },
       {
        "dap": "ELECTRON",
        "vt": 0,
        "goiY": {
         "vi": "Hạt mang điện âm chuyển động có hướng tạo thành dòng điện trong dây kim loại.",
         "en": "The negative particle whose flow makes the current in a metal wire."
        }
       },
       {
        "dap": "STEEL",
        "vt": 1,
        "goiY": {
         "vi": "Hợp kim của sắt, sau khi bị nhiễm từ thì giữ từ tính lâu – dùng làm nam châm vĩnh cửu (5 chữ cái).",
         "en": "An iron alloy that keeps its magnetism for a long time – used for permanent magnets (5 letters)."
        }
       }
      ],
      "loiKet": {
       "vi": "MAGNET – nam châm! Xung quanh nam châm có gì đặc biệt? Hôm nay ta tìm hiểu từ trường.",
       "en": "MAGNET! What is special about the space around a magnet? Today we learn about magnetic fields."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword game. There are six rows and one secret keyword.",
     "Chơi ô chữ nhé. Có sáu hàng ngang và một từ khoá bí mật."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What do you think the keyword is?",
     "Em đoán từ khoá là gì?",
     "MAGNET (nam châm)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "compass",
     "/ˈkʌmpəs/",
     "la bàn"
    ],
    [
     "attract",
     "/əˈtrækt/",
     "hút"
    ],
    [
     "steel",
     "/stiːl/",
     "thép"
    ]
   ],
   "meo": "Tự soạn (chưa đối chiếu được phần khởi động trong PowerPoint). Ôn kiến thức KHTN 7, 9 về nam châm, la bàn và Vật lí 10 (trọng lực). Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) – tiết 1 dùng 3 phút dư cũ và giảm 2 phút ở phần mở đầu: slide 3 (năng lực số & AI) 2 → 1 phút, ô chữ này 4 → 3 phút (mở khoảng 4 hàng rồi cho đoán từ khoá MAGNET); tiết 1 còn 44 phút, dư 1 phút cho thí nghiệm nhóm."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu tương tác từ và khái niệm từ trường",
    "en": "Period 1 · Activity 2.1. Magnetic interaction and magnetic fields"
   },
   "tieu": {
    "vi": "1. Tương tác từ",
    "en": "1. Magnetic interactions"
   },
   "khoi": [
    {
     "hinh": "vl12-bai14/tuong-tac-tu.svg",
     "w": 960,
     "h": 320,
     "alt": "Ba hình: hai nam châm khác tên hút nhau, cùng tên đẩy nhau; dây dẫn có dòng điện làm kim nam châm phía dưới bị lệch; hai dây dẫn song song có dòng điện cùng chiều hút nhau",
     "chu": {
      "vi": "(a) nam châm – nam châm; (b) dòng điện – nam châm (thí nghiệm Oersted, nhìn từ trên xuống, dây đặt phía trên kim); (c) dòng điện – dòng điện.",
      "en": "(a) magnet – magnet; (b) current – magnet (Oersted's experiment, top view, the wire is above the needle); (c) current – current."
     }
    },
    {
     "p": {
      "vi": "Tương tác giữa nam châm với nam châm, dòng điện với nam châm, dòng điện với dòng điện gọi là **tương tác từ**; lực tương tác gọi là **lực từ**. Hai dây song song: dòng điện cùng chiều thì **hút**, ngược chiều thì **đẩy**.",
      "en": "Interactions between magnets, between a current and a magnet, and between currents are called **magnetic interactions**; the forces are **magnetic forces**. Two parallel wires: currents in the same direction **attract**, in opposite directions **repel**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai dây dẫn thẳng song song có dòng điện chạy **ngược chiều**. Hai dây sẽ",
       "en": "Two parallel straight wires carry currents in **opposite** directions. The wires will"
      },
      "chon": [
       {
        "vi": "hút nhau.",
        "en": "attract each other."
       },
       {
        "vi": "đẩy nhau.",
        "en": "repel each other."
       },
       {
        "vi": "không tương tác.",
        "en": "not interact."
       },
       {
        "vi": "quay vuông góc với nhau.",
        "en": "turn perpendicular to each other."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Dòng điện cùng chiều thì hút nhau, ngược chiều thì đẩy nhau.",
       "en": "Currents in the same direction attract; in opposite directions they repel."
      }
     }
    }
   ],
   "giang": [
    [
     "There are three kinds of magnetic interaction.",
     "Có ba loại tương tác từ."
    ],
    [
     "Unlike poles attract and like poles repel.",
     "Hai cực khác tên hút nhau, cùng tên đẩy nhau."
    ],
    [
     "In 1820, Oersted saw that a current can turn a compass needle.",
     "Năm 1820, Oersted thấy dòng điện có thể làm kim nam châm quay."
    ],
    [
     "Two parallel currents in the same direction attract each other.",
     "Hai dòng điện song song cùng chiều thì hút nhau."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the needle if we reverse the current?",
     "Nếu đổi chiều dòng điện, kim nam châm thế nào?",
     "It turns the other way (kim lệch theo chiều ngược lại)."
    ],
    [
     "What does Oersted's experiment show?",
     "Thí nghiệm Oersted chứng tỏ điều gì?",
     "An electric current produces a magnetic field (dòng điện sinh ra từ trường)."
    ],
    [
     "Does the needle also exert a force on the current?",
     "Kim nam châm có tác dụng lực lên dòng điện không?",
     "Yes. Forces come in pairs (Newton's third law): the needle pushes back on the wire (có, theo định luật III Newton)."
    ]
   ],
   "lenh": [
    [
     "Look at picture (b). Which way does the needle turn?",
     "Nhìn hình (b). Kim quay về phía nào?"
    ]
   ],
   "tu": [
    [
     "magnetic interaction",
     "/mæɡˈnetɪk ˌɪntərˈækʃn/",
     "tương tác từ"
    ],
    [
     "magnetic force",
     "/mæɡˈnetɪk fɔːs/",
     "lực từ"
    ],
    [
     "repel",
     "/rɪˈpel/",
     "đẩy"
    ],
    [
     "pole",
     "/pəʊl/",
     "cực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo SGK và trang bài học (mục I). Thí nghiệm Oersted năm 1820 là mốc lịch sử chắc chắn. Có thể cho 2 học sinh cầm 2 nam châm thẳng để cả lớp cảm nhận lực hút/đẩy. Hình (b): kim ban đầu dọc theo dây (hướng Bắc – Nam); khi có dòng điện, kim lệch. Đối chiếu SGK tr.56 (13/12/2026, qua vietjack.com, loigiaihay.com): Hoạt động với Hình 14.1 (nam châm – kim nam châm), Hình 14.2 (dự đoán khi đổi chiều dòng điện; kim có tác dụng lực lên dòng điện không), Hình 14.3 (hai lá kim loại mỏng: dòng điện ngược chiều thì đẩy nhau – dự đoán khi cùng chiều: hút nhau). Lưu ý: loigiaihay ghi “kim không tác dụng lực lên dòng điện” là sai."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu tương tác từ và khái niệm từ trường",
    "en": "Period 1 · Activity 2.1. Magnetic interaction and magnetic fields"
   },
   "tieu": {
    "vi": "2. Khái niệm từ trường",
    "en": "2. What is a magnetic field?"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Từ trường** là trường lực gây ra bởi dòng điện hoặc nam châm; là một dạng của vật chất tồn tại xung quanh dòng điện hoặc nam châm.",
       "en": "A **magnetic field** is a force field produced by electric currents or magnets; it is a form of matter that exists around currents or magnets."
      },
      {
       "vi": "**Biểu hiện** của từ trường: sự xuất hiện của **lực từ** tác dụng lên một dòng điện hay một nam châm khác đặt trong đó.",
       "en": "A magnetic field **shows itself** by a **magnetic force** acting on a current or another magnet placed in it."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Dùng **kim nam châm nhỏ (nam châm thử)** để phát hiện từ trường: kim bị lực từ làm quay.",
       "en": "We use a **small compass needle (test magnet)** to detect a magnetic field: the magnetic force turns the needle."
      },
      {
       "vi": "**Hướng của từ trường** tại một điểm là hướng **Nam → Bắc** của kim nam châm thử nằm cân bằng tại điểm đó.",
       "en": "The **direction of the magnetic field** at a point is the **south → north** direction of a test needle in equilibrium there."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở đâu **không** có từ trường?",
       "en": "Where is there **no** magnetic field?"
      },
      "chon": [
       {
        "vi": "Xung quanh một nam châm thẳng.",
        "en": "Around a bar magnet."
       },
       {
        "vi": "Xung quanh dây dẫn có dòng điện.",
        "en": "Around a wire with a current."
       },
       {
        "vi": "Xung quanh một điện tích đứng yên.",
        "en": "Around a charge at rest."
       },
       {
        "vi": "Xung quanh Trái Đất.",
        "en": "Around the Earth."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Điện tích đứng yên chỉ tạo ra điện trường. Từ trường do nam châm hoặc dòng điện (điện tích chuyển động) gây ra; Trái Đất cũng có từ trường.",
       "en": "A charge at rest only makes an electric field. Magnetic fields come from magnets or currents (moving charges); the Earth also has one."
      }
     }
    }
   ],
   "giang": [
    [
     "A magnetic field is a force field around a magnet or a current.",
     "Từ trường là trường lực ở xung quanh nam châm hoặc dòng điện."
    ],
    [
     "We cannot see it, but it is real. It is a form of matter.",
     "Ta không nhìn thấy nó, nhưng nó có thật. Nó là một dạng vật chất."
    ],
    [
     "We detect it with a small compass needle.",
     "Ta phát hiện nó bằng một kim nam châm nhỏ."
    ],
    [
     "The field points from the south pole to the north pole of the needle.",
     "Hướng của từ trường là hướng từ cực Nam sang cực Bắc của kim."
    ]
   ],
   "hoiGV": [
    [
     "How can you find out if there is a magnetic field at a point?",
     "Làm sao biết tại một điểm có từ trường hay không?",
     "Put a small compass there; if a force turns it, there is a field (đặt kim nam châm thử)."
    ],
    [
     "Now answer the warm-up question: what turned the compass needle?",
     "Giờ trả lời câu hỏi khởi động: cái gì làm kim la bàn quay?",
     "The magnetic field of the magnet or of the current (từ trường)."
    ]
   ],
   "lenh": [
    [
     "Copy the two key points into your notebook.",
     "Chép hai ý chính vào vở."
    ]
   ],
   "tu": [
    [
     "force field",
     "/ˈfɔːs fiːld/",
     "trường lực"
    ],
    [
     "form of matter",
     "/fɔːm əv ˈmætə(r)/",
     "dạng vật chất"
    ],
    [
     "test magnet",
     "/test ˈmæɡnət/",
     "nam châm thử"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "cân bằng"
    ]
   ],
   "meo": "Khái niệm và biểu hiện ghi đúng câu chữ của Phụ lục I. Độ lớn cảm ứng từ B và đơn vị tesla học ở Bài 15 – ở đây chỉ nói “hướng của từ trường”. Gọi lại câu trả lời của các nhóm ở slide 5."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm tạo từ phổ, vẽ đường sức từ",
    "en": "Period 1 · Activity 2.2. Experiment: field patterns and field lines"
   },
   "tieu": {
    "vi": "1. Thí nghiệm tạo từ phổ bằng mạt sắt",
    "en": "1. Making field patterns with iron filings"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** nam châm thẳng, nam châm chữ U, mạt sắt, tấm nhựa trong (hoặc bìa cứng), vài la bàn nhỏ, điện thoại để chụp ảnh.",
         "en": "**Equipment:** a bar magnet, a U-shaped magnet, iron filings, a clear plastic sheet (or card), some small compasses, a phone for photos."
        }
       },
       {
        "p": {
         "vi": "**An toàn:** không để mạt sắt dính trực tiếp vào nam châm; không dụi mắt; thu gom mạt sắt sau khi làm; để nam châm xa điện thoại, thẻ từ.",
         "en": "**Safety:** do not let filings touch the magnet directly; do not rub your eyes; collect the filings afterwards; keep magnets away from phones and magnetic cards."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đặt nam châm thẳng lên bàn, đặt tấm nhựa lên trên.",
          "en": "Put the bar magnet on the table and the plastic sheet on top."
         },
         {
          "vi": "Rắc đều một lớp mạt sắt mỏng lên tấm nhựa.",
          "en": "Sprinkle a thin layer of iron filings evenly on the sheet."
         },
         {
          "vi": "Gõ nhẹ vào tấm nhựa, quan sát mạt sắt sắp xếp lại.",
          "en": "Tap the sheet gently and watch the filings line up."
         },
         {
          "vi": "Chụp ảnh; đặt vài la bàn nhỏ quanh nam châm để biết chiều.",
          "en": "Take a photo; put some small compasses around the magnet to find the direction."
         },
         {
          "vi": "Lặp lại với nam châm chữ U, và với hai nam châm đặt gần nhau.",
          "en": "Repeat with the U-shaped magnet, and with two magnets close together."
         }
        ],
        "so": true
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Kết quả:** mạt sắt bị nhiễm từ, sắp xếp thành những đường cong nối hai cực, dày ở gần các cực – gọi là **từ phổ**. Giữa hai cực nam châm chữ U, các đường gần như song song.",
      "en": "**Result:** the filings become magnetised and line up along curves joining the two poles, dense near the poles – this is a **magnetic field pattern**. Between the poles of a U-shaped magnet, the lines are almost parallel."
     }
    }
   ],
   "giang": [
    [
     "Now we do an experiment in groups.",
     "Bây giờ các nhóm làm thí nghiệm."
    ],
    [
     "Put the plastic sheet on the magnet and sprinkle iron filings on it.",
     "Đặt tấm nhựa lên nam châm và rắc mạt sắt lên trên."
    ],
    [
     "Tap the sheet gently. Each filing becomes a tiny magnet and lines up.",
     "Gõ nhẹ tấm nhựa. Mỗi hạt mạt sắt thành một nam châm nhỏ và xếp thẳng hàng."
    ],
    [
     "Take a photo of your pattern. We will use it later.",
     "Chụp ảnh từ phổ của nhóm. Lát nữa ta sẽ dùng."
    ]
   ],
   "hoiGV": [
    [
     "Where are the filings most dense?",
     "Mạt sắt dày nhất ở đâu?",
     "Near the poles, where the field is strongest (gần các cực)."
    ],
    [
     "Why do we tap the sheet?",
     "Vì sao phải gõ nhẹ tấm nhựa?",
     "To help the filings move and line up along the field (giúp mạt sắt dễ xoay theo từ trường)."
    ],
    [
     "Compare the patterns between two unlike poles and two like poles.",
     "So sánh từ phổ giữa hai cực khác tên và giữa hai cực cùng tên.",
     "Unlike poles: lines join one magnet to the other; like poles: lines push away from each other and leave a gap in the middle (khác tên: đường nối hai nam châm; cùng tên: các đường tách xa nhau)."
    ],
    [
     "What is the pattern between the poles of a U-shaped magnet?",
     "Từ phổ giữa hai cực nam châm chữ U có dạng gì?",
     "Almost parallel, equally spaced lines: a nearly uniform field (gần song song, cách đều – từ trường gần đều)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, collect the equipment.",
     "Nhóm trưởng lên nhận dụng cụ."
    ],
    [
     "You have six minutes. Then clean the table.",
     "Các em có sáu phút. Sau đó dọn bàn sạch sẽ."
    ]
   ],
   "tu": [
    [
     "magnetic field pattern",
     "/mæɡˈnetɪk fiːld ˈpætn/",
     "từ phổ"
    ],
    [
     "sprinkle",
     "/ˈsprɪŋkl/",
     "rắc"
    ],
    [
     "tap",
     "/tæp/",
     "gõ nhẹ"
    ],
    [
     "magnetised",
     "/ˈmæɡnətaɪzd/",
     "bị nhiễm từ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Thí nghiệm theo yêu cầu cần đạt của Phụ lục I và Thí nghiệm 1 SGK (Hình 14.4a–c: một nam châm thẳng, hai cực khác tên, hai cực cùng tên; Hình 14.5: nam châm chữ U). SGK dùng hộp nhựa nắp trong chứa dầu và mạt sắt – nếu trường có bộ này thì dùng thay tấm nhựa (không phải thu gom mạt sắt). Hai câu hỏi cuối trong hoiGV là câu hỏi của SGK. Thí nghiệm với dòng điện xem video ở slide 14. Mẹo: cho mạt sắt vào lọ có nắp rắc (lọ tiêu), hoặc để mạt sắt trong túi nhựa phẳng để không phải thu gom. Mỗi nhóm chụp ảnh từ phổ để dùng cho báo cáo (năng lực số 2.4.NC1a) và hoạt động AI (slide 16). Ghi kết quả trung thực, không lấy ảnh trên mạng thay ảnh của nhóm."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm tạo từ phổ, vẽ đường sức từ",
    "en": "Period 1 · Activity 2.2. Experiment: field patterns and field lines"
   },
   "tieu": {
    "vi": "2. Đường sức từ là gì?",
    "en": "2. What are magnetic field lines?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai14/tu-pho-nam-cham.svg",
     "w": 800,
     "h": 400,
     "alt": "Nam châm thẳng S màu xanh, N màu đỏ; các đường cong có mũi tên đi ra từ cực N, đi vào cực S; một kim nam châm thử phía trên có đầu đỏ chỉ sang trái theo đường sức",
     "chu": {
      "vi": "Đường sức từ của nam châm thẳng (sơ đồ).",
      "en": "Magnetic field lines of a bar magnet (diagram)."
     }
    },
    {
     "p": {
      "vi": "**Đường sức từ** là những đường vẽ trong từ trường sao cho tiếp tuyến tại mỗi điểm có phương trùng với phương của từ trường tại điểm đó; chiều của đường sức là chiều của từ trường.",
      "en": "**Magnetic field lines** are lines drawn in a field so that the tangent at each point lies along the field there; the direction of a line is the direction of the field."
     }
    }
   ],
   "giang": [
    [
     "Field lines are drawn along the iron-filing pattern.",
     "Đường sức từ được vẽ theo hình dạng từ phổ mạt sắt."
    ],
    [
     "At each point, the line shows the direction of the field.",
     "Tại mỗi điểm, đường sức chỉ hướng của từ trường."
    ],
    [
     "A compass needle lies along the field line. Its north pole points along the line.",
     "Kim nam châm nằm dọc theo đường sức, cực Bắc của kim chỉ theo chiều đường sức."
    ]
   ],
   "hoiGV": [
    [
     "Compare the diagram with your photo. Are they similar?",
     "So sánh sơ đồ với ảnh chụp của nhóm. Có giống nhau không?",
     "Yes, the filings follow the same curves (có, mạt sắt xếp theo các đường cong tương tự)."
    ]
   ],
   "lenh": [
    [
     "Draw three field lines of a bar magnet in your notebook.",
     "Vẽ ba đường sức từ của nam châm thẳng vào vở."
    ]
   ],
   "tu": [
    [
     "tangent",
     "/ˈtændʒənt/",
     "tiếp tuyến"
    ],
    [
     "bar magnet",
     "/bɑː ˈmæɡnət/",
     "nam châm thẳng"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "hướng, chiều"
    ]
   ],
   "meo": "Định nghĩa theo SGK và trang bài học. Hình vẽ tính bằng mô hình hai cực từ nên dạng đường cong gần giống thực tế. Nhấn mạnh: đường sức là hình vẽ tưởng tượng giúp biểu diễn từ trường, từ phổ là hình ảnh thật của mạt sắt."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm tạo từ phổ, vẽ đường sức từ",
    "en": "Period 1 · Activity 2.2. Experiment: field patterns and field lines"
   },
   "tieu": {
    "vi": "3. Tính chất của đường sức từ",
    "en": "3. Properties of magnetic field lines"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Qua mỗi điểm trong từ trường chỉ vẽ được **một** đường sức từ (các đường sức **không cắt nhau**).",
       "en": "Only **one** field line passes through each point (field lines **never cross**)."
      },
      {
       "vi": "Các đường sức từ là những **đường cong khép kín**. Bên ngoài nam châm: đi ra từ cực **Bắc**, đi vào cực **Nam**.",
       "en": "Field lines are **closed curves**. Outside a magnet they leave the **north** pole and enter the **south** pole."
      },
      {
       "vi": "Nơi từ trường mạnh, đường sức **mau**; nơi từ trường yếu, đường sức **thưa**.",
       "en": "Where the field is strong, the lines are **close together**; where it is weak, they are **far apart**."
      },
      {
       "vi": "**Từ trường đều**: các đường sức là những đường thẳng **song song, cách đều** (ví dụ: giữa hai cực nam châm chữ U, trong lòng ống dây dài).",
       "en": "**Uniform magnetic field**: the lines are **parallel, equally spaced** straight lines (e.g. between the poles of a U-shaped magnet, inside a long solenoid)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào về đường sức từ là **sai**?",
       "en": "Which statement about field lines is **false**?"
      },
      "chon": [
       {
        "vi": "Hai đường sức từ có thể cắt nhau.",
        "en": "Two field lines can cross."
       },
       {
        "vi": "Đường sức mau ở nơi từ trường mạnh.",
        "en": "Lines are close together where the field is strong."
       },
       {
        "vi": "Bên ngoài nam châm, đường sức đi ra từ cực Bắc.",
        "en": "Outside a magnet, lines leave the north pole."
       },
       {
        "vi": "Đường sức của từ trường đều song song, cách đều.",
        "en": "Lines of a uniform field are parallel and equally spaced."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nếu hai đường sức cắt nhau thì tại giao điểm từ trường có hai hướng – vô lí. Vậy đường sức không cắt nhau.",
       "en": "If two lines crossed, the field would have two directions at that point – impossible. So field lines never cross."
      }
     }
    }
   ],
   "giang": [
    [
     "Field lines never cross each other.",
     "Các đường sức từ không bao giờ cắt nhau."
    ],
    [
     "They are closed curves. Outside a magnet they go from north to south.",
     "Chúng là những đường cong khép kín. Bên ngoài nam châm, chúng đi từ cực Bắc sang cực Nam."
    ],
    [
     "Close lines mean a strong field. Parallel, equally spaced lines mean a uniform field.",
     "Đường sức mau nghĩa là từ trường mạnh. Đường sức song song, cách đều nghĩa là từ trường đều."
    ]
   ],
   "hoiGV": [
    [
     "Where is the field of a bar magnet strongest? How do you know?",
     "Từ trường của nam châm thẳng mạnh nhất ở đâu? Vì sao em biết?",
     "Near the poles, because the lines are closest there (gần hai cực, đường sức mau nhất)."
    ],
    [
     "Where can we find a uniform magnetic field?",
     "Ta tìm thấy từ trường đều ở đâu?",
     "Between the poles of a U-shaped magnet; inside a long solenoid (giữa hai cực nam châm chữ U, trong lòng ống dây)."
    ]
   ],
   "lenh": [
    [
     "Find these properties in your photo of the field pattern.",
     "Tìm các tính chất này trên ảnh từ phổ của nhóm."
    ]
   ],
   "tu": [
    [
     "closed curve",
     "/kləʊzd kɜːv/",
     "đường cong khép kín"
    ],
    [
     "cross",
     "/krɒs/",
     "cắt nhau"
    ],
    [
     "uniform magnetic field",
     "/ˈjuːnɪfɔːm mæɡˈnetɪk fiːld/",
     "từ trường đều"
    ],
    [
     "equally spaced",
     "/ˈiːkwəli speɪst/",
     "cách đều"
    ]
   ],
   "meo": "Theo SGK và trang bài học (mục III). Kết thúc tiết 1 ở slide này. Nếu còn thời gian, cho các nhóm chỉ trên ảnh từ phổ: chỗ mau, chỗ thưa, vùng gần như đều giữa hai cực nam châm chữ U."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xác định chiều đường sức từ của dòng điện",
    "en": "Period 1 · Activity 2.3. The direction of field lines around a current"
   },
   "tieu": {
    "vi": "4. Từ trường của dòng điện thẳng dài",
    "en": "4. The field of a long straight current"
   },
   "khoi": [
    {
     "hinh": "vl12-bai14/day-dan-thang.svg",
     "w": 820,
     "h": 400,
     "alt": "Trái: dây dẫn thẳng đứng có dòng điện I hướng lên, các đường sức là những vòng tròn nằm ngang có mũi tên. Phải: nhìn từ trên xuống, dòng điện hướng ra khỏi trang, các đường tròn đồng tâm có chiều ngược chiều kim đồng hồ, kim nam châm tiếp tuyến",
     "chu": {
      "vi": "Đường sức từ của dòng điện thẳng dài: những đường tròn đồng tâm, nằm trong mặt phẳng vuông góc với dây.",
      "en": "Field lines of a long straight current: concentric circles in planes perpendicular to the wire."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Quy tắc nắm tay phải:** Nắm bàn tay phải sao cho ngón cái choãi ra chỉ chiều dòng điện, khi đó các ngón tay kia khum lại chỉ chiều của đường sức từ.",
       "en": "**Right-hand grip rule:** Grip the wire with your right hand so that your thumb points along the current; your curled fingers show the direction of the field lines."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dây dẫn thẳng đứng có dòng điện chạy từ dưới lên. Nhìn từ trên xuống, đường sức từ quanh dây có chiều nào?",
       "en": "A vertical wire carries a current flowing upwards. Viewed from above, which way do the field lines go?"
      },
      "chon": [
       {
        "vi": "Cùng chiều kim đồng hồ.",
        "en": "Clockwise."
       },
       {
        "vi": "Ngược chiều kim đồng hồ.",
        "en": "Anticlockwise."
       },
       {
        "vi": "Thẳng đứng hướng lên.",
        "en": "Straight upwards."
       },
       {
        "vi": "Hướng ra xa dây.",
        "en": "Away from the wire."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Ngón cái hướng lên theo dòng điện (hướng về phía người nhìn), các ngón khum ngược chiều kim đồng hồ khi nhìn từ trên xuống.",
       "en": "The thumb points up along the current (towards the viewer); the fingers curl anticlockwise when viewed from above."
      }
     }
    }
   ],
   "giang": [
    [
     "Around a long straight wire, the field lines are circles.",
     "Quanh dây dẫn thẳng dài, các đường sức từ là những đường tròn."
    ],
    [
     "The circles have their centres on the wire.",
     "Các đường tròn có tâm nằm trên dây dẫn."
    ],
    [
     "Use your right hand: thumb along the current, fingers show the field.",
     "Dùng bàn tay phải: ngón cái theo chiều dòng điện, các ngón tay chỉ chiều đường sức."
    ]
   ],
   "hoiGV": [
    [
     "If we reverse the current, what happens to the field lines?",
     "Nếu đổi chiều dòng điện, đường sức từ thay đổi thế nào?",
     "They reverse direction (đường sức đổi chiều)."
    ],
    [
     "Is the field stronger near the wire or far from it?",
     "Từ trường mạnh hơn ở gần dây hay xa dây?",
     "Near the wire (gần dây)."
    ]
   ],
   "lenh": [
    [
     "Everyone, show me the right-hand grip rule.",
     "Cả lớp làm động tác quy tắc nắm tay phải."
    ],
    [
     "Thumb up! Which way do your fingers curl?",
     "Ngón cái hướng lên! Các ngón tay khum theo chiều nào?"
    ]
   ],
   "tu": [
    [
     "right-hand grip rule",
     "/ˌraɪt hænd ˈɡrɪp ruːl/",
     "quy tắc nắm tay phải"
    ],
    [
     "concentric circles",
     "/kənˈsentrɪk ˈsɜːklz/",
     "đường tròn đồng tâm"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "anticlockwise",
     "/ˌæntiˈklɒkwaɪz/",
     "ngược chiều kim đồng hồ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo SGK, Thí nghiệm 2 (từ phổ của dòng điện thẳng: những vòng tròn đồng tâm, mau ở gần dây) và quy tắc nắm tay phải; video thật ở slide 14. Làm thí nghiệm nếu có: cắm dây thẳng đứng xuyên qua tấm bìa, rắc mạt sắt, cho dòng điện lớn (khoảng vài ampe, thời gian ngắn) – từ phổ là những vòng tròn đồng tâm. Hình phải: kim nam châm nằm tiếp tuyến với đường sức."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xác định chiều đường sức từ của dòng điện",
    "en": "Period 1 · Activity 2.3. The direction of field lines around a current"
   },
   "tieu": {
    "vi": "5. Từ trường của ống dây có dòng điện",
    "en": "5. The field of a current-carrying solenoid"
   },
   "khoi": [
    {
     "hinh": "vl12-bai14/ong-day.svg",
     "w": 800,
     "h": 400,
     "alt": "Mặt cắt ống dây: hàng trên dòng điện hướng ra, hàng dưới hướng vào; bên trong các đường sức song song hướng sang phải, bên ngoài vòng lại như nam châm thẳng; đầu phải là N, đầu trái là S",
     "chu": {
      "vi": "Mặt cắt dọc ống dây: trong lòng ống, đường sức gần như song song (từ trường gần đều); bên ngoài giống nam châm thẳng.",
      "en": "Cross-section of a solenoid: inside, the lines are almost parallel (nearly uniform field); outside, it looks like a bar magnet."
     }
    },
    {
     "p": {
      "vi": "**Quy tắc nắm tay phải cho ống dây:** khum các ngón tay phải theo chiều dòng điện trong các vòng dây, ngón cái choãi ra chỉ chiều đường sức từ trong lòng ống. Đường sức đi ra ở đầu **Bắc (N)**, đi vào ở đầu **Nam (S)** của ống dây.",
      "en": "**Right-hand grip rule for a solenoid:** curl your right fingers along the current in the turns; your thumb shows the field direction inside. Field lines come out of the **north (N)** end and go into the **south (S)** end."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong hình, nếu đổi chiều dòng điện trong ống dây thì đầu bên phải của ống trở thành",
       "en": "In the diagram, if we reverse the current in the solenoid, the right end becomes"
      },
      "chon": [
       {
        "vi": "cực Bắc.",
        "en": "a north pole."
       },
       {
        "vi": "cực Nam.",
        "en": "a south pole."
       },
       {
        "vi": "không còn là cực từ.",
        "en": "not a pole any more."
       },
       {
        "vi": "cực Bắc mạnh hơn.",
        "en": "a stronger north pole."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đổi chiều dòng điện thì từ trường đổi chiều: đầu phải thành cực Nam, đầu trái thành cực Bắc.",
       "en": "Reversing the current reverses the field: the right end becomes south, the left end north."
      }
     }
    }
   ],
   "giang": [
    [
     "A solenoid is a long coil of wire.",
     "Ống dây là một cuộn dây dài."
    ],
    [
     "Inside it, the field lines are almost parallel. Outside, it is like a bar magnet.",
     "Bên trong ống, đường sức gần như song song. Bên ngoài, ống dây giống một nam châm thẳng."
    ],
    [
     "Curl your right fingers along the current. Your thumb points to the north end.",
     "Khum các ngón tay phải theo chiều dòng điện. Ngón cái chỉ đầu cực Bắc."
    ]
   ],
   "hoiGV": [
    [
     "How can we make an electromagnet stronger?",
     "Làm thế nào để nam châm điện mạnh hơn?",
     "More current, more turns, an iron core (tăng dòng điện, tăng số vòng, thêm lõi sắt)."
    ]
   ],
   "lenh": [
    [
     "Look at the dots and crosses. Which way does the current flow?",
     "Nhìn các dấu chấm và dấu nhân. Dòng điện chạy theo chiều nào?"
    ]
   ],
   "tu": [
    [
     "solenoid",
     "/ˈsəʊlənɔɪd/",
     "ống dây"
    ],
    [
     "coil",
     "/kɔɪl/",
     "cuộn dây"
    ],
    [
     "turn",
     "/tɜːn/",
     "vòng dây"
    ],
    [
     "electromagnet",
     "/ɪˌlektrəʊˈmæɡnət/",
     "nam châm điện"
    ]
   ],
   "meo": "Quy ước: ⊙ dòng điện hướng ra khỏi mặt phẳng hình, ⊗ hướng vào. Hình tính từ mô hình hai hàng dòng điện. Ống dây có trong Thí nghiệm 2 của SGK Bài 14 (trong lòng ống: mạt sắt xếp thành các đường song song; bên ngoài: giống nam châm thẳng) – đã đối chiếu qua loigiaihay.com 13/12/2026. Kiểm chứng bằng mô phỏng ở slide 14. Có thể cho học sinh nối ống dây với pin, rắc mạt sắt quanh ống."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xác định chiều đường sức từ của dòng điện",
    "en": "Period 1 · Activity 2.3. The direction of field lines around a current"
   },
   "tieu": {
    "vi": "Từ trường của nam châm và dòng điện: mô phỏng và video thật",
    "en": "Fields of magnets and currents: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Từ trường của nam châm, dòng điện thẳng và ống dây (mô phỏng của Góc Lý Tin)",
          "en": "Magnetic fields of a magnet, a straight wire and a solenoid (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-tu-truong.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "22/12/2026: chạy thử; I = 5 A, r = 2 cm cho 50 μT, kim chỉ lên trên, khớp B = 2·10⁻⁷I/r và quy tắc nắm tay phải",
         "ds": [
          {
           "vi": "Chọn Nam châm thẳng, bật Hiện kim nam châm thử. Đường sức đi ra từ cực nào, vào cực nào?",
           "en": "Choose Bar magnet and turn on the test compasses. Which pole do the lines leave, and which do they enter?"
          },
          {
           "vi": "Chọn Dòng điện thẳng, kéo kim dò đi một vòng quanh dây. Kiểm tra dự đoán ở bước 1. Đổi chiều dòng điện.",
           "en": "Choose Straight wire and drag the probe once round the wire. Check your prediction from step 1. Reverse the current."
          },
          {
           "vi": "Giữ I = 5 A, đặt kim dò ở r = 1; 2; 4; 5 cm, bấm Ghi số đo. Rồi I = 10 A ở r = 2 cm.",
           "en": "Keep I = 5 A, put the probe at r = 1, 2, 4 and 5 cm and press Record reading. Then I = 10 A at r = 2 cm."
          },
          {
           "vi": "Chọn Ống dây: đầu nào là cực Bắc? Đổi chiều dòng điện thì sao?",
           "en": "Choose Solenoid: which end is the north pole? What happens when you reverse the current?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Từ phổ của dòng điện thẳng bằng mạt sắt",
          "en": "Iron filings around a current-carrying wire"
         },
         "yt": "eUdDIdnqTtE",
         "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Clear demonstration of magnetic field around a current carrying wire”, tác giả Physics with Simon Poliakoff",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: khi có dòng điện, mạt sắt quanh dây thẳng sẽ xếp thành hình gì?",
           "en": "Ask before watching: when the current is on, what shape will the iron filings around the straight wire make?"
          },
          {
           "vi": "Quan sát: các vòng tròn đồng tâm quanh dây, mau ở gần dây (giống Thí nghiệm 2 SGK).",
           "en": "Observe: concentric circles around the wire, closer together near the wire (like Experiment 2 in the textbook)."
          },
          {
           "vi": "Kết luận: dòng điện sinh ra từ trường; chiều đường sức theo quy tắc nắm tay phải.",
           "en": "Conclude: a current produces a magnetic field; the direction of the lines follows the right-hand grip rule."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Từ phổ của dòng điện thẳng bằng mạt sắt",
          "en": "Góc Lý Tin Real experiments: Iron filings around a current-carrying wire"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/eUdDIdnqTtE",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video eUdDIdnqTtE có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see magnetic fields in a simulation and in a real experiment.",
     "Cùng xem từ trường trong một mô phỏng và trong một thí nghiệm thật."
    ],
    [
     "Move the compass around the magnet. The needle follows the field lines.",
     "Di chuyển la bàn quanh nam châm. Kim đi theo các đường sức."
    ],
    [
     "Before we switch on the coil, predict its north end with your right hand.",
     "Trước khi cho dòng điện vào ống dây, hãy dùng bàn tay phải dự đoán đầu cực Bắc."
    ],
    [
     "In the video, the filings make circles around the wire. That is the field of a straight current.",
     "Trong video, mạt sắt tạo thành các vòng tròn quanh dây. Đó là từ trường của dòng điện thẳng."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the compass when we reverse the current in the coil?",
     "Khi đổi chiều dòng điện trong ống dây, la bàn thế nào?",
     "It turns round: the field reverses and the N and S ends swap (kim quay ngược lại, hai cực của ống dây đổi chỗ)."
    ],
    [
     "Where are the circles of filings closest together?",
     "Các vòng mạt sắt mau nhất ở đâu?",
     "Near the wire, where the field is strongest (gần dây, nơi từ trường mạnh nhất)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Show me with your right hand.",
     "Dự đoán trước. Dùng bàn tay phải chỉ cho thầy/cô xem."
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
     "reverse",
     "/rɪˈvɜːs/",
     "đổi chiều"
    ],
    [
     "loop",
     "/luːp/",
     "vòng dây"
    ]
   ],
   "meo": "Slide thêm (13/12/2026) kiểm chứng mục II.4–5 (dòng điện thẳng, ống dây) và Thí nghiệm 2 SGK – thí nghiệm này cần dòng điện lớn, khó làm ở lớp nên dùng video thật. Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Thầy thử trước giao diện PhET: màn hình Bar Magnet và Electromagnet, nút hiện đường sức/la bàn, thanh điện áp pin. Không có mạng: dùng hình ở slide 12–13 và cho học sinh làm động tác quy tắc nắm tay phải. Mô phỏng cũng là ví dụ cho hoạt động tìm nguồn đáng tin cậy (slide 15) và hệ thống mô phỏng (slide 16). — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xác định chiều đường sức từ của dòng điện",
    "en": "Period 1 · Activity 2.3. The direction of field lines around a current"
   },
   "tieu": {
    "vi": "Hoạt động số: tìm, vẽ và cùng báo cáo",
    "en": "Digital task: search, draw and report together"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Tìm kiếm (1.1.NC1b):** dùng từ khoá tiếng Anh “bar magnet field lines simulation”, “solenoid magnetic field 3D”, “magnets and electromagnets simulation”. Lọc: ưu tiên trang của trường đại học, tổ chức giáo dục (ví dụ mô phỏng PhET của Đại học Colorado); so với SGK; tránh trang đòi cài ứng dụng lạ.",
       "en": "**Step 1 – Search (1.1.NC1b):** use English keywords “bar magnet field lines simulation”, “solenoid magnetic field 3D”, “magnets and electromagnets simulation”. Filter: choose university or education sites (e.g. PhET simulations from the University of Colorado); compare with the textbook; avoid sites that ask you to install strange apps."
      },
      {
       "vi": "**Bước 2 – Vẽ sơ đồ (3.1.NC1a):** dùng phần mềm đồ hoạ (hình vẽ trong phần mềm trình chiếu, GeoGebra…) vẽ đường sức từ của nam châm thẳng hoặc ống dây: có mũi tên chỉ chiều, chỗ mau – chỗ thưa; vẽ kim nam châm thử tại ba điểm A, B, C chỉ đúng hướng của từ trường.",
       "en": "**Step 2 – Draw (3.1.NC1a):** use graphics software (shapes in presentation software, GeoGebra…) to draw the field lines of a bar magnet or a solenoid: arrows for direction, close and far-apart lines; draw a test needle at three points A, B, C pointing along the field."
      },
      {
       "vi": "**Bước 3 – Cộng tác (2.4.NC1a):** nhóm đề xuất một công cụ cộng tác trực tuyến (tài liệu hoặc bài trình chiếu dùng chung, bảng ghi chú chung) để làm báo cáo thí nghiệm từ phổ: ảnh chụp mạt sắt của nhóm + sơ đồ vẽ + nhận xét. Phân công rõ, mỗi bạn ghi tên phần mình làm.",
       "en": "**Step 3 – Collaborate (2.4.NC1a):** your group suggests an online tool (a shared document or slides, a shared notice board) for the field-pattern report: your iron-filing photo + your diagram + comments. Share the work and write your name on your part."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có mạng hoặc máy tính: vẽ sơ đồ trên giấy kẻ ô, chụp ảnh và gộp báo cáo vào một tệp chung khi về nhà.",
      "en": "No internet or computers? Draw the diagram on squared paper, take a photo and put the report into one shared file at home."
     }
    }
   ],
   "giang": [
    [
     "Now we practise digital skills in three steps: search, draw and work together.",
     "Bây giờ rèn năng lực số theo ba bước: tìm kiếm, vẽ và cộng tác."
    ],
    [
     "Search with English keywords and choose reliable websites.",
     "Tìm bằng từ khoá tiếng Anh và chọn trang web đáng tin cậy."
    ],
    [
     "Draw field lines with arrows. Then build one group report online.",
     "Vẽ đường sức có mũi tên. Sau đó làm chung một báo cáo nhóm trực tuyến."
    ]
   ],
   "hoiGV": [
    [
     "How do you know a simulation is reliable?",
     "Làm sao biết một mô phỏng đáng tin cậy?",
     "It comes from a university or education group and agrees with the textbook and our experiment (nguồn rõ ràng, khớp SGK và thí nghiệm)."
    ],
    [
     "Which online tool will your group use? Why?",
     "Nhóm em dùng công cụ trực tuyến nào? Vì sao?",
     "A shared document/slides: everyone edits at the same time and we can see who wrote what (mọi người cùng sửa, xem được lịch sử)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one searches, one writes down the sources.",
     "Làm theo cặp: một bạn tìm, một bạn ghi nguồn."
    ],
    [
     "Use your own photo, not a photo from the internet.",
     "Dùng ảnh của nhóm, không lấy ảnh trên mạng."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "graphics software",
     "/ˈɡræfɪks ˈsɒftweə(r)/",
     "phần mềm đồ hoạ"
    ],
    [
     "collaborate",
     "/kəˈlæbəreɪt/",
     "cộng tác"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.1.NC1b, 3.1.NC1a, 2.4.NC1a (Phụ lục I/III). Học sinh tự tìm theo từ khoá (đây chính là kĩ năng 1.1). Ở lớp làm bước 1 và phân công bước 3 (khoảng 7 phút); bước 2 và báo cáo hoàn thành ở nhà (slide 23). Mô phỏng PhET ở slide 14 là một ví dụ nguồn đáng tin cậy để học sinh so sánh. Nhắc trung thực: ảnh từ phổ phải là ảnh nhóm tự chụp."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xác định chiều đường sức từ của dòng điện",
    "en": "Period 1 · Activity 2.3. The direction of field lines around a current"
   },
   "tieu": {
    "vi": "Máy tính và AI “vẽ” từ trường thế nào?",
    "en": "How do computers and AI “draw” a magnetic field?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai14/he-thong-mo-phong.svg",
     "w": 900,
     "h": 330,
     "alt": "Sơ đồ khối: đầu vào (nam châm, dòng điện, vị trí, độ lớn) → thuật toán (tính từ trường tại từng điểm, đi từng bước nhỏ theo hướng từ trường) → đầu ra (đường sức, mũi tên, đồ hoạ 2D/3D); mũi tên đến khối kiểm chứng: so sánh với từ phổ mạt sắt",
     "chu": {
      "vi": "Cấu trúc tổng thể của một hệ thống mô phỏng từ trường (NLd).",
      "en": "The overall structure of a magnetic-field simulation system (NLd)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Thuật toán vẽ đường sức:** bắt đầu từ một điểm gần cực N, tính hướng từ trường, đi một bước rất nhỏ theo hướng đó, lặp lại → được một đường sức (giống cách các hình trong bài này được vẽ).",
       "en": "**Line-drawing algorithm:** start at a point near the N pole, find the field direction, move a tiny step that way, repeat → one field line (this is how the diagrams in this lesson were drawn)."
      },
      {
       "vi": "**AI (NLc):** có thể nhận diện mẫu hình từ phổ trong ảnh chụp mạt sắt, hoặc tạo hình 3D. Nhưng ảnh do AI tạo ra có thể **sai** (đường sức cắt nhau, sai chiều…) → luôn so với thí nghiệm.",
       "en": "**AI (NLc):** can recognise field patterns in photos of iron filings, or make 3D pictures. But AI-made pictures can be **wrong** (crossing lines, wrong direction…) → always compare with the experiment."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một ảnh do AI tạo ra vẽ hai đường sức từ cắt nhau ở gần nam châm. Em đánh giá thế nào?",
       "en": "An AI-made picture shows two field lines crossing near a magnet. What do you think?"
      },
      "chon": [
       {
        "vi": "Đúng, vì AI vẽ rất đẹp.",
        "en": "Correct, because the picture looks nice."
       },
       {
        "vi": "Sai, vì đường sức từ không bao giờ cắt nhau.",
        "en": "Wrong, because field lines never cross."
       },
       {
        "vi": "Đúng, vì gần nam châm từ trường mạnh.",
        "en": "Correct, because the field is strong near the magnet."
       },
       {
        "vi": "Không thể kiểm tra được.",
        "en": "We cannot check it."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Qua mỗi điểm chỉ có một đường sức. Hình ảnh của AI phải được kiểm chứng bằng kiến thức vật lí và thí nghiệm từ phổ.",
       "en": "Only one field line passes through each point. AI pictures must be checked with physics and with the field-pattern experiment."
      }
     }
    }
   ],
   "giang": [
    [
     "A simulation has three parts: input, algorithm and output.",
     "Một hệ thống mô phỏng có ba phần: đầu vào, thuật toán, đầu ra."
    ],
    [
     "The algorithm finds the field direction and moves a tiny step, again and again.",
     "Thuật toán tìm hướng từ trường và đi một bước rất nhỏ, lặp đi lặp lại."
    ],
    [
     "AI can help us see invisible fields, but we must check its pictures with experiments.",
     "AI giúp ta nhìn thấy từ trường vô hình, nhưng phải kiểm tra hình của nó bằng thí nghiệm."
    ]
   ],
   "hoiGV": [
    [
     "What is the input of a field simulation?",
     "Đầu vào của mô phỏng từ trường là gì?",
     "The magnets or currents: positions and strengths (vị trí, độ lớn của nam châm, dòng điện)."
    ],
    [
     "Compare your photo with a simulation. What is different?",
     "So ảnh của nhóm với mô phỏng. Khác nhau ở điểm nào?",
     "Real filings are messy and only show a plane; the simulation is smooth and can be 3D (thực tế lộn xộn, chỉ trong một mặt phẳng)."
    ]
   ],
   "lenh": [
    [
     "Name the three parts of the system.",
     "Kể tên ba phần của hệ thống."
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
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "pattern recognition",
     "/ˈpætn ˌrekəɡˈnɪʃn/",
     "nhận diện mẫu"
    ]
   ],
   "meo": "Đáp ứng NLc, NLd (khung 3439) và mục tiêu tích hợp AI của Phụ lục I/III. Nói đúng mức: vẽ đường sức là thuật toán tính toán (không phải AI); AI (học máy) dùng để nhận diện ảnh hoặc tạo hình. Nếu có thời gian, cho học sinh dùng một công cụ AI tạo ảnh “magnetic field lines of a bar magnet” rồi soi lỗi theo các tính chất ở slide 11 (có thể giao về nhà)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: xác định hướng của từ trường",
    "en": "Practice: find the field direction"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Tại điểm M, kim nam châm thử nằm cân bằng có cực Bắc chỉ về hướng Đông. Hướng của từ trường tại M là",
       "en": "At point M, a test needle in equilibrium has its north pole pointing east. The field direction at M is"
      },
      "chon": [
       {
        "vi": "hướng Tây.",
        "en": "west."
       },
       {
        "vi": "hướng Đông.",
        "en": "east."
       },
       {
        "vi": "hướng Bắc.",
        "en": "north."
       },
       {
        "vi": "hướng Nam.",
        "en": "south."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Hướng của từ trường là hướng Nam → Bắc của kim nam châm thử, tức là hướng Đông.",
       "en": "The field points from the S pole to the N pole of the test needle, so it points east."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đặt một kim nam châm nhỏ ở ngay phía trên chính giữa một nam châm thẳng (S bên trái, N bên phải). Cực Bắc của kim chỉ về",
       "en": "A small compass is put just above the middle of a bar magnet (S on the left, N on the right). The north pole of the needle points"
      },
      "chon": [
       {
        "vi": "bên trái (về phía cực S).",
        "en": "to the left (towards S)."
       },
       {
        "vi": "bên phải (về phía cực N).",
        "en": "to the right (towards N)."
       },
       {
        "vi": "thẳng lên.",
        "en": "straight up."
       },
       {
        "vi": "thẳng xuống.",
        "en": "straight down."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bên ngoài nam châm, đường sức đi từ N sang S; phía trên chính giữa, đường sức hướng từ phải sang trái nên cực Bắc của kim chỉ sang trái (xem hình slide 10).",
       "en": "Outside the magnet, lines go from N to S; above the middle they point from right to left, so the needle's N pole points left (see the diagram on slide 10)."
      }
     }
    },
    {
     "hinh": "vl12-bai14/kim-gan-day.svg",
     "alt": "Nhìn từ trên xuống: dây dẫn vuông góc trang giấy ở giữa một đường sức tròn nét đứt; bên phải dây có kim nam châm cân bằng, cực Bắc (đỏ) chỉ lên trên",
     "w": 800,
     "h": 340,
     "chu": {
      "vi": "Bài tập kiểu Câu hỏi SGK tr.60 (Hình 14.11): xác định chiều dòng điện từ kim nam châm.",
      "en": "A problem like the textbook question on page 60: find the current from the compass needle."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong hình, kim nam châm nằm cân bằng bên phải dây dẫn, cực Bắc chỉ lên trên. Dòng điện trong dây",
       "en": "In the picture, the needle is in equilibrium on the right of the wire, with its north pole pointing up. The current in the wire"
      },
      "chon": [
       {
        "vi": "hướng ra khỏi trang giấy.",
        "en": "flows out of the page."
       },
       {
        "vi": "hướng vào trong trang giấy.",
        "en": "flows into the page."
       },
       {
        "vi": "bằng không.",
        "en": "is zero."
       },
       {
        "vi": "không xác định được.",
        "en": "cannot be found."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tại kim, từ trường hướng lên (theo cực Bắc của kim) ⇒ đường sức quay ngược chiều kim đồng hồ ⇒ theo quy tắc nắm tay phải, ngón cái hướng ra khỏi trang: dòng điện hướng ra.",
       "en": "At the needle the field points up (along its N pole) ⇒ the field lines go anticlockwise ⇒ by the right-hand grip rule the thumb points out of the page: the current flows out."
      }
     }
    }
   ],
   "giang": [
    [
     "Read the question and choose the answer. Explain with the rule.",
     "Đọc câu hỏi và chọn đáp án. Giải thích bằng quy tắc."
    ]
   ],
   "hoiGV": [
    [
     "Why is the answer not to the right?",
     "Vì sao đáp án không phải bên phải?",
     "Outside the magnet the field goes from N to S (bên ngoài, từ trường đi từ N sang S)."
    ],
    [
     "In question 3, which way do the field lines go around the wire?",
     "Ở câu 3, đường sức quay quanh dây theo chiều nào?",
     "Anticlockwise, so the current flows out of the page (ngược chiều kim đồng hồ ⇒ dòng điện hướng ra)."
    ]
   ],
   "lenh": [
    [
     "Show me A, B, C or D with your fingers.",
     "Giơ ngón tay chọn A, B, C hoặc D."
    ]
   ],
   "tu": [
    [
     "east",
     "/iːst/",
     "hướng Đông"
    ],
    [
     "west",
     "/west/",
     "hướng Tây"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Câu 1, 2 tự soạn theo yêu cầu cần đạt (hướng của từ trường); câu 3 cùng dạng Câu hỏi SGK tr.60 (Hình 14.11 – kim nam châm cân bằng gần dây dẫn thẳng, xác định chiều dòng điện; đáp án SGK theo vietjack: dòng điện từ trên xuống) nhưng hình vẽ mới (nhìn từ trên xuống) – thầy có thể chiếu thêm Hình 14.11 SGK. Hình kim-gan-day.svg vẽ mới 13/12/2026. Có thể đặt la bàn thật lên nam châm để học sinh kiểm chứng câu 2."
  },
  {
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
         "vi": "Vì sao mạt sắt sắp xếp thành từ phổ quanh nam châm?",
         "en": "Why do iron filings line up into a pattern around a magnet?"
        },
        "chon": [
         "Mạt sắt bị nhiễm từ, thành các nam châm nhỏ / they become tiny magnets",
         "Mạt sắt nhiễm điện / they become charged",
         "Do lực hấp dẫn / because of gravity",
         "Do gió / because of the wind"
        ],
        "dung": 0,
        "dap": {
         "vi": "Mạt sắt bị nhiễm từ, mỗi hạt như một kim nam châm nhỏ, xoay theo từ trường.",
         "en": "The filings become magnetised; each one is like a tiny compass needle that turns along the field."
        }
       },
       {
        "cau": {
         "vi": "Bên ngoài nam châm, đường sức từ",
         "en": "Outside a magnet, field lines"
        },
        "chon": [
         "đi ra từ cực Nam, vào cực Bắc / leave S, enter N",
         "đi ra từ cực Bắc, vào cực Nam / leave N, enter S",
         "là đường thẳng / are straight lines",
         "cắt nhau ở hai cực / cross at the poles"
        ],
        "dung": 1,
        "dap": {
         "vi": "Đi ra từ cực Bắc, đi vào cực Nam.",
         "en": "They leave the north pole and enter the south pole."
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
         "vi": "Đường sức từ của dòng điện thẳng dài có dạng",
         "en": "The field lines of a long straight current are"
        },
        "chon": [
         "đường thẳng song song với dây / straight lines parallel to the wire",
         "đường tròn đồng tâm, tâm trên dây / concentric circles centred on the wire",
         "đường thẳng hướng ra xa dây / straight lines away from the wire",
         "đường xoắn ốc / spirals"
        ],
        "dung": 1,
        "dap": {
         "vi": "Những đường tròn đồng tâm, tâm nằm trên dây, trong mặt phẳng vuông góc với dây.",
         "en": "Concentric circles centred on the wire, in planes perpendicular to it."
        }
       },
       {
        "cau": {
         "vi": "Từ trường đều có đường sức là",
         "en": "The field lines of a uniform field are"
        },
        "chon": [
         "đường cong khép kín / closed curves",
         "đường thẳng song song, cách đều / parallel, equally spaced straight lines",
         "đường tròn đồng tâm / concentric circles",
         "đường thẳng cắt nhau / crossing lines"
        ],
        "dung": 1,
        "dap": {
         "vi": "Đường thẳng song song, cách đều (ví dụ giữa hai cực nam châm chữ U).",
         "en": "Parallel, equally spaced straight lines (e.g. between the poles of a U-shaped magnet)."
        }
       },
       {
        "cau": {
         "vi": "Biểu hiện của từ trường là gì?",
         "en": "How does a magnetic field show itself?"
        },
        "dap": {
         "vi": "Lực từ tác dụng lên một dòng điện hay một nam châm khác đặt trong nó.",
         "en": "A magnetic force acts on a current or another magnet placed in it."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Từ trường là một dạng vật chất tồn tại xung quanh nam châm và dòng điện.”",
         "en": "Read aloud in English: “A magnetic field is a form of matter around magnets and electric currents.”"
        },
        "dap": {
         "vi": "“A magnetic field is a form of matter around magnets and electric currents.”",
         "en": "“A magnetic field is a form of matter around magnets and electric currents.”"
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
     "Box 1–7; box 3 is the lucky box (hộp 3 là hộp may mắn)."
    ],
    [
     "Can you say the answer in a full English sentence?",
     "Em nói đáp án bằng một câu tiếng Anh đầy đủ được không?",
     "e.g. “Outside a magnet, field lines leave the north pole and enter the south pole.”"
    ]
   ],
   "lenh": [
    [
     "Team two, it's your turn.",
     "Đến lượt đội hai."
    ],
    [
     "You have twenty seconds.",
     "Các em có hai mươi giây."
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
   "meo": "Tự soạn theo nội dung bài (chưa đối chiếu được bài tập trong PowerPoint). Câu “đọc to” giúp luyện câu định nghĩa bằng tiếng Anh."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Từ trường quanh ta",
    "en": "Magnetic fields around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**La bàn:** Trái Đất có từ trường, giống một nam châm thẳng khổng lồ. Kim la bàn nằm theo đường sức từ của Trái Đất nên chỉ hướng Bắc – Nam địa lí (gần đúng).",
       "en": "**Compass:** the Earth has a magnetic field, like a huge bar magnet. A compass needle lies along the Earth's field lines, so it points (roughly) geographic north–south."
      },
      {
       "vi": "**Nam châm điện:** cần cẩu điện từ nâng sắt thép; bật dòng điện thì hút, tắt thì thả.",
       "en": "**Electromagnets:** a crane magnet lifts iron and steel; switch the current on to hold, off to drop."
      },
      {
       "vi": "**Tàu đệm từ (maglev):** lực từ giữa nam châm trên tàu và nam châm điện trên đường ray nâng tàu lên, đẩy tàu đi và giữ tàu ở giữa đường ray – tàu chạy êm, ít ma sát.",
       "en": "**Maglev trains:** magnetic forces between magnets on the train and electromagnets on the track lift the train, push it forward and keep it in the middle of the track – a quiet ride with little friction."
      },
      {
       "vi": "**Giữ gìn đồ dùng:** không để nam châm gần thẻ từ, la bàn, ổ cứng…, vì từ trường có thể làm hỏng dữ liệu hoặc làm la bàn chỉ sai.",
       "en": "**Take care:** keep magnets away from magnetic cards, compasses, hard disks…, because the field can damage data or make a compass point wrongly."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Vì sao khi dùng la bàn, không nên đứng gần cột điện, xe máy hay loa lớn?",
      "en": "**Question:** Why shouldn't you stand near power lines, motorbikes or big speakers when you use a compass?"
     }
    }
   ],
   "giang": [
    [
     "The Earth is like a giant magnet. That is why a compass works.",
     "Trái Đất giống một nam châm khổng lồ. Vì vậy la bàn hoạt động được."
    ],
    [
     "Other magnets and currents also make fields. They can make a compass point wrongly.",
     "Nam châm và dòng điện khác cũng tạo ra từ trường, có thể làm la bàn chỉ sai."
    ]
   ],
   "hoiGV": [
    [
     "Why shouldn't you use a compass near a speaker?",
     "Vì sao không nên dùng la bàn gần loa?",
     "The speaker has a magnet; its field adds to the Earth's field and turns the needle (loa có nam châm, làm kim lệch)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner and give two examples.",
     "Thảo luận với bạn bên cạnh và nêu hai ví dụ."
    ]
   ],
   "tu": [
    [
     "Earth's magnetic field",
     "/ɜːθs mæɡˈnetɪk fiːld/",
     "từ trường Trái Đất"
    ],
    [
     "crane",
     "/kreɪn/",
     "cần cẩu"
    ],
    [
     "speaker",
     "/ˈspiːkə(r)/",
     "loa"
    ],
    [
     "maglev train",
     "/ˈmæɡlev treɪn/",
     "tàu đệm từ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Vận dụng theo yêu cầu “giải thích một số vấn đề thực tế liên quan đến từ tính” (Phụ lục I) và mục Em có thể tr.60 SGK (giải thích hoạt động của la bàn; ứng dụng nam châm: tàu đệm từ, nam châm điện). Nói “gần đúng” vì cực từ của Trái Đất không trùng cực địa lí – không cần đi sâu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Trò chơi: Đúng hay sai?",
    "en": "Game: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Từ trường là một dạng vật chất tồn tại xung quanh nam châm hoặc dòng điện.",
        "en": "A magnetic field is a form of matter around magnets or currents.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Xung quanh một điện tích đứng yên có từ trường.",
        "en": "There is a magnetic field around a charge at rest.",
        "dung": false,
        "giai": {
         "vi": "Sai. Điện tích đứng yên chỉ có điện trường.",
         "en": "False. A charge at rest only has an electric field."
        }
       },
       {
        "vi": "Hướng của từ trường tại một điểm là hướng Nam → Bắc của kim nam châm thử nằm cân bằng tại đó.",
        "en": "The field direction at a point is the S → N direction of a test needle in equilibrium there.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Đường sức từ có thể cắt nhau ở gần các cực của nam châm.",
        "en": "Field lines can cross near the poles of a magnet.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đường sức từ không bao giờ cắt nhau.",
         "en": "False. Field lines never cross."
        }
       },
       {
        "vi": "Hai dây dẫn song song có dòng điện cùng chiều thì đẩy nhau.",
        "en": "Two parallel wires with currents in the same direction repel.",
        "dung": false,
        "giai": {
         "vi": "Sai. Cùng chiều thì hút nhau.",
         "en": "False. Same direction – they attract."
        }
       },
       {
        "vi": "Nơi đường sức từ mau thì từ trường mạnh.",
        "en": "Where the field lines are close together, the field is strong.",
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
    ]
   ],
   "meo": "Tự soạn. Mỗi câu sai yêu cầu học sinh sửa lại thành câu đúng bằng tiếng Anh."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Ghép thẻ thuật ngữ Anh – Việt",
    "en": "Match the English and Vietnamese terms"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "magnetic field",
        "từ trường"
       ],
       [
        "magnetic force",
        "lực từ"
       ],
       [
        "magnetic field line",
        "đường sức từ"
       ],
       [
        "magnetic field pattern",
        "từ phổ"
       ],
       [
        "iron filings",
        "mạt sắt"
       ],
       [
        "test magnet",
        "nam châm thử"
       ],
       [
        "uniform magnetic field",
        "từ trường đều"
       ],
       [
        "right-hand grip rule",
        "quy tắc nắm bàn tay phải"
       ],
       [
        "solenoid",
        "ống dây"
       ],
       [
        "north pole",
        "cực Bắc"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the Vietnamese for “magnetic field pattern”?",
     "“Magnetic field pattern” tiếng Việt là gì?",
     "Từ phổ."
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
     "ghép, nối"
    ]
   ],
   "meo": "Phần thêm. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Thiếu thời gian thì giao về nhà. Rà soát theo tài liệu tập huấn (13/12/2026): 4 cặp magnetic field, magnetic field line, right-hand grip rule (nghĩa ghi đúng “quy tắc nắm bàn tay phải”), solenoid lấy đúng bảng từ vựng Lesson 12.14 (slide 4) – đây là phần kiểm tra nhanh từ vựng cuối bài; nếu bỏ slide này thì kiểm tra bằng câu từ khoá trong phiếu ra lớp."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tương tác từ: nam châm – nam châm, dòng điện – nam châm, dòng điện – dòng điện.",
       "en": "Magnetic interactions: magnet – magnet, current – magnet, current – current."
      },
      {
       "vi": "Từ trường là trường lực gây ra bởi dòng điện hoặc nam châm, là một dạng vật chất; biểu hiện: lực từ tác dụng lên dòng điện hay nam châm đặt trong đó.",
       "en": "A magnetic field is a force field produced by currents or magnets, a form of matter; it shows itself by a magnetic force on a current or magnet in it."
      },
      {
       "vi": "Từ phổ (mạt sắt) cho hình ảnh đường sức từ. Đường sức từ: không cắt nhau, khép kín, ra cực Bắc – vào cực Nam, mau ở nơi từ trường mạnh.",
       "en": "Field patterns (iron filings) show the field lines. Field lines never cross, are closed, leave N and enter S, and are close where the field is strong."
      },
      {
       "vi": "Dòng điện thẳng: đường sức là đường tròn đồng tâm; chiều theo quy tắc nắm tay phải. Ống dây: trong lòng gần đều, ngoài giống nam châm thẳng.",
       "en": "Straight current: the lines are concentric circles; direction by the right-hand grip rule. Solenoid: nearly uniform inside, like a bar magnet outside."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up the lesson together.",
     "Cùng tổng kết bài học."
    ],
    [
     "Remember: field lines never cross.",
     "Nhớ: đường sức từ không bao giờ cắt nhau."
    ]
   ],
   "hoiGV": [
    [
     "What is a magnetic field?",
     "Từ trường là gì?",
     "A force field around magnets or currents, a form of matter."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "key point",
     "/kiː pɔɪnt/",
     "ý chính"
    ]
   ],
   "meo": "Có thể cho học sinh tự nói lại từng ý bằng tiếng Anh trước khi bấm hiện."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ghi nhớ kiến thức; làm bài tập trong sách bài tập và đề luyện tập Bài 14 trên trang.",
       "en": "Review the lesson; do the workbook exercises and the Lesson 14 practice test on the website."
      },
      {
       "vi": "**Báo cáo nhóm (2.4.NC1a, 3.1.NC1a):** trên tài liệu dùng chung, nộp ảnh từ phổ mạt sắt của nhóm, sơ đồ đường sức vẽ bằng phần mềm (có kim nam châm thử tại 3 điểm), nhận xét so với mô phỏng. Ghi rõ ai làm phần nào; nếu dùng AI, ghi rõ AI giúp phần nào và em đã kiểm tra lại thế nào.",
       "en": "**Group report (2.4.NC1a, 3.1.NC1a):** in a shared document, hand in your iron-filing photo, a field-line diagram drawn with software (with test needles at 3 points), and a comparison with a simulation. Write who did each part; if you used AI, say what it did and how you checked it."
      },
      {
       "vi": "Chuẩn bị Bài 15. Lực từ tác dụng lên dây dẫn mang dòng điện. Cảm ứng từ: ôn quy tắc nắm tay phải.",
       "en": "Prepare Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density: review the right-hand grip rule."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your group report online.",
     "Bài về nhà: hoàn thành báo cáo nhóm trực tuyến."
    ],
    [
     "Use your own photo and write who did each part.",
     "Dùng ảnh của nhóm và ghi rõ ai làm phần nào."
    ]
   ],
   "hoiGV": [
    [
     "What will you put in your report?",
     "Báo cáo của nhóm em gồm những gì?",
     "Photo, diagram, comparison, names (ảnh, sơ đồ, nhận xét, tên người làm)."
    ]
   ],
   "lenh": [
    [
     "Share the document with me before the next lesson.",
     "Chia sẻ tài liệu cho thầy/cô trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "report",
     "/rɪˈpɔːt/",
     "báo cáo"
    ]
   ],
   "meo": "Sản phẩm đáp ứng năng lực số 2.4.NC1a, 3.1.NC1a (Phụ lục I/III). Tiêu chí gợi ý: ảnh thật của nhóm (2 điểm), sơ đồ đúng tính chất đường sức (4 điểm), so sánh với mô phỏng (2 điểm), phân công và ghi nguồn rõ ràng (2 điểm)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ.",
      "en": "See you in Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density."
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
