/* Bài giảng song ngữ – Vật lí 10 – Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 2 Các qui tắc an toàn trong phòng thực hành Vật lý.pptx" (Google Drive) –
     đã đọc phần chữ: tai nạn trong phòng thí nghiệm (khởi động), Phiếu học tập 1–7 (thiết bị điện, nhiệt, quang; thao tác
     nguy hiểm; ampe kế; đồng hồ đa năng; nguy cơ cháy nổ), thảo luận hình phòng thí nghiệm, III. Quy tắc an toàn,
     biển cảnh báo và thiết bị bảo hộ, nhiệm vụ về nhà. Hình trong PowerPoint bị mất → mô tả bằng lời, dùng lại hình
     của trang bài học và vẽ thêm hình đồng hồ đa năng.
   - Đầu PowerPoint Bài 3 của thầy có phần ôn Bài 2 (biển báo, tình huống) → dùng cho trò Hộp quà.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 2;
     năng lực số 4.1.NC1a, 4.3.NC1a, 2.5.NC1a; mục tiêu tích hợp AI; khung 3439 NLb, NLa.
   - Trang bài học bai/vl10-b02-an-toan-thuc-hanh.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b02-bien-bao.svg, ../bai/hinh/vl10-b02-ki-hieu-dien.svg (chữ tiếng Việt);
   hình mới vl10-bai02/dong-ho-da-nang.svg (đồng hồ đa năng kiểu chung, không phải Hình 2.6 SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học.
   Thầy/cô nên kiểm tra lại:
   - Khởi động: PowerPoint có 2 tin tai nạn ở trường học (tên trường, năm); slide không ghi tên trường – thầy/cô chiếu
     ảnh, tin trong PowerPoint nếu muốn.
   - Hình đồng hồ đa năng vẽ theo kiểu thông dụng (OFF, DCV, ACV, DCA, Ω; lỗ 10A, COM, VΩmA); PowerPoint mô tả đồng
     hồ ở Hình 2.6 SGK (“vặn núm sang phải đo dòng điện, sang trái đo hiệu điện thế”) – vị trí núm có thể khác.
   - Ampe kế ở Phiếu 5: giới hạn đo 3 A theo PowerPoint (Hình 2.5 SGK).
   Rà soát 13/12/2026: nội dung, đáp án, IPA đúng – giữ nguyên; sửa slide 11 “găng tay cao su” → “găng tay bảo hộ (chịu nhiệt)”
     (khớp phần en, đúng công dụng); hai hình chung ../bai/hinh/vl10-b02-bien-bao.svg, -ki-hieu-dien.svg chép về vl10-bai02/
     và sửa (nhãn song ngữ, biển cấm vẽ rõ ngọn lửa – bản cũ trông như giọt nước, kí hiệu DC theo chuẩn); thêm 2 hình tự vẽ:
     vl10-bai02/den-con.svg (slide 7) và vl10-bai02/chap-mach.svg (slide 11); thêm slide 12 (them) "Thí nghiệm": mô phỏng PhET
     Circuit Construction Kit: DC (chập mạch, cầu chì) + video DigiKey dùng đồng hồ đa năng (YouTube vL2HUHuBrs0, đã kiểm tra
     oEmbed); các slide sau lùi 1 số (sửa meo slide 1, 3); thêm khbd (7 hoạt động). Thầy cần xem lại: video DigiKey dùng
     đồng hồ kiểu Mĩ, vị trí núm/lỗ cắm có thể khác đồng hồ của trường; vị trí cầu chì (fuse) trong màn hình Lab của PhET.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (13'), HĐ2.2. (12'), HĐ2.3. (6'), HĐ3. (5'), HĐ4. (4'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai02",
 "tomTat": "../#/bai/bai-2-cac-quy-tac-an-toan-trong-phong-thuc-hanh-vat-li",
 "tieuDe": {
  "vi": "Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí",
  "en": "Lesson 2. Safety rules in the physics laboratory"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1–7 (theo PowerPoint của thầy); hình 2.1–2.7 SGK chiếu từ PowerPoint; ảnh tin tai nạn (khởi động).",
     "en": "Worksheets 1–7; textbook Figures 2.1–2.7; news photos of lab accidents for the warm-up."
    },
    {
     "vi": "Thiết bị thật để học sinh quan sát (không cắm điện): máy biến áp nguồn, ampe kế (giới hạn đo 3 A), đồng hồ đo điện đa năng, nhiệt kế, đèn cồn có nắp, thấu kính, kính bảo hộ, găng tay.",
     "en": "Real equipment to look at (not plugged in): a power supply, an ammeter (3 A range), a multimeter, a thermometer, a spirit lamp with its cap, a lens, safety goggles, gloves."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi; đọc trước Bài 2.",
     "en": "Physics 10 textbook, notebook; read Lesson 2 before class."
    },
    {
     "vi": "Nhóm 4 bạn: bút dạ, giấy A0 hoặc bảng nhóm để làm phiếu học tập.",
     "en": "Groups of four: marker pens and a large sheet or group board for the worksheets."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, tên thiết bị và câu hỏi biển báo bằng tiếng Anh. Lớp khá: Mức 3 – các nhóm trình bày áp phích quy tắc an toàn bằng tiếng Anh (chương Mở đầu không có dự án cuối chương trong tài liệu). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the names of the equipment and the sign questions in English. Stronger classes: Level 3 – groups present their safety-rule posters in English (the guide has no end-of-chapter project for the Introduction chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "laboratory (lab)",
     "am": "/ləˈbɒrətri/",
     "nghia": "phòng thực hành, phòng thí nghiệm",
     "cau": "Students must follow the safety rules in the physics laboratory."
    },
    {
     "tu": "transformer",
     "am": "/trænsˈfɔːmə(r)/",
     "nghia": "máy biến áp",
     "cau": "A transformer changes the voltage of an alternating current."
    },
    {
     "tu": "direct current (DC) / alternating current (AC)",
     "am": "/dəˌrekt ˈkʌrənt/ · /ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "nghia": "dòng điện một chiều / dòng điện xoay chiều",
     "cau": "A battery gives a direct current, while the mains supply gives an alternating current."
    },
    {
     "tu": "spirit lamp",
     "am": "/ˈspɪrɪt læmp/",
     "nghia": "đèn cồn",
     "cau": "Never blow out a spirit lamp; put the cap on to put it out."
    },
    {
     "tu": "rated voltage",
     "am": "/ˈreɪtɪd ˈvəʊltɪdʒ/",
     "nghia": "hiệu điện thế định mức",
     "cau": "Plug a device only into a supply with the same voltage as its rated voltage."
    },
    {
     "tu": "range",
     "am": "/reɪndʒ/",
     "nghia": "giới hạn đo, thang đo",
     "cau": "The ammeter has a range of 3 A, so a current of 5 A can damage it."
    },
    {
     "tu": "multimeter",
     "am": "/ˈmʌltimiːtə(r)/",
     "nghia": "đồng hồ đo điện đa năng",
     "cau": "A multimeter can measure voltage, current and resistance."
    },
    {
     "tu": "short circuit",
     "am": "/ˌʃɔːt ˈsɜːkɪt/",
     "nghia": "chập mạch, đoản mạch",
     "cau": "If the two crocodile clips touch each other, there is a short circuit."
    },
    {
     "tu": "electric shock",
     "am": "/ɪˈlektrɪk ʃɒk/",
     "nghia": "điện giật",
     "cau": "Never touch a bare cable with wet hands, or you may get an electric shock."
    },
    {
     "tu": "flammable",
     "am": "/ˈflæməbl/",
     "nghia": "dễ cháy",
     "cau": "Keep flammable materials away from electric circuits."
    },
    {
     "tu": "warning sign",
     "am": "/ˈwɔːnɪŋ saɪn/",
     "nghia": "biển cảnh báo",
     "cau": "A yellow triangle with a lightning bolt is a warning sign for high voltage."
    },
    {
     "tu": "safety goggles",
     "am": "/ˈseɪfti ˈɡɒɡlz/",
     "nghia": "kính bảo hộ",
     "cau": "Wear safety goggles to protect your eyes from harmful chemicals."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đưa ra quy tắc, lời khuyên",
       "en": "Giving rules and advice"
      },
      "mau": [
       "Never blow out a spirit lamp. Put the cap on.",
       "You must switch off the power before you take the circuit apart."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguy cơ, hậu quả",
       "en": "Describing dangers and consequences"
      },
      "mau": [
       "If the two clips touch, there will be a short circuit.",
       "Touching a bare cable with wet hands can cause an electric shock."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích ý nghĩa biển báo, kí hiệu",
       "en": "Explaining signs and symbols"
      },
      "mau": [
       "This sign means danger – high voltage.",
       "A blue circle means that you must do something, for example wear goggles."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lí do",
       "en": "Giving reasons"
      },
      "mau": [
       "We start with the largest range because the meter can be damaged if the value is too large.",
       "Wet hands are dangerous because water conducts electricity."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc tên thiết bị, trình bày phiếu học tập, nêu nguy cơ (“electric shock”, “short circuit”), giải thích biển báo theo mẫu “This sign means …”, trả lời hộp quà và viết phiếu ra lớp.",
     "en": "Ss produce English when they name the equipment, present their worksheets, name the dangers (“electric shock”, “short circuit”), explain the signs with “This sign means …”, answer the mystery boxes and write the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Quy tắc an toàn khi dùng thiết bị điện, nhiệt – thuỷ tinh, quang; nguy cơ gây nguy hiểm cho người, hỏng thiết bị đo (giới hạn đo), cháy nổ (chập mạch); 10 quy tắc chung; biển cảnh báo, kí hiệu, thiết bị bảo hộ; an toàn với thiết bị số và AI.",
     "en": "Safety rules for electrical, heating and glass, and optical equipment; dangers to people, damage to meters (range) and fire (short circuits); ten general rules; warning signs, symbols and protective equipment; safety with digital devices and AI."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để đưa ra quy tắc, nêu nguy cơ, giải thích biển báo và lí do.",
     "en": "Use the key words and the sentence frames in b) to give rules, describe dangers and explain signs and reasons."
    },
    "cognition": {
     "vi": "Nhận ra thao tác nguy hiểm trong hình; chọn thang đo phù hợp; dự đoán hậu quả chập mạch; đánh giá tình huống máy AI báo sai.",
     "en": "Spot dangerous actions in a picture; choose a suitable range; predict what a short circuit does; judge a situation where an AI system is wrong."
    },
    "culture": {
     "vi": "Tai nạn phòng thí nghiệm ở trường học Việt Nam; an toàn điện trong gia đình (ổ cắm kéo dài quá tải); trung thực báo cáo hỏng hóc; tôn trọng quyền riêng tư khi đăng ảnh lên mạng.",
     "en": "Lab accidents in Vietnamese schools; electrical safety at home (overloaded extension leads); reporting damage honestly; respecting privacy when posting photos online."
    }
   },
   "phieu": {
    "tomTat": [
     "Read the instructions, the symbols and the rating label before you use any equipment. A transformer works only with alternating current (AC).",
     "Heating and glass equipment can cause burns, fires or cuts: never blow out a spirit lamp – put the cap on. Keep optical equipment dry and clean.",
     "Choose the right range on a meter; if you do not know the value, start with the largest range. The black probe of a multimeter always goes into COM.",
     "A short circuit makes a very large current, so the wires get hot and can start a fire. Keep flammable materials away from circuits.",
     "Red circle: prohibition; yellow triangle: warning; blue circle: mandatory; green sign: safe condition. If someone gets an electric shock, switch off the power first."
    ],
    "viDu": {
     "de": "An electric heater is rated 220 V – 1 000 W. A student wants to measure the current through it with an ammeter whose range is 3 A. Is this safe for the ammeter?",
     "buoc": [
      "Step 1 – Identify the known values: rated voltage U = 220 V; rated power P = 1 000 W; range of the ammeter = 3 A.",
      "Step 2 – Write the formula: P = U·I, so I = P/U.",
      "Step 3 – Substitute and conclude: I = 1 000 / 220 ≈ 4.5 A. This is greater than 3 A, so the ammeter could be damaged. Use a meter with a larger range (for example the 10 A socket of a multimeter)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What does a yellow triangle with a lightning bolt mean?",
      "chon": [
       "Danger – high voltage.",
       "Emergency exit.",
       "No naked flames.",
       "Wear gloves."
      ],
      "dung": 0,
      "dap": "A. A yellow triangle is a warning sign; the lightning bolt warns about high voltage."
     },
     {
      "loai": "ghep",
      "de": "Match each kind of safety sign with its colour and shape.",
      "cap": [
       [
        "prohibition sign",
        "red circle"
       ],
       [
        "warning sign",
        "yellow triangle"
       ],
       [
        "mandatory sign",
        "blue circle"
       ],
       [
        "safe condition sign",
        "green square or rectangle"
       ]
      ],
      "dap": "1 – red circle; 2 – yellow triangle; 3 – blue circle; 4 – green square or rectangle."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Switch ______ the power before you plug in or unplug a device. If you do not know the value of a voltage, start with the ______ range. Put the ______ on to put out a spirit lamp.",
      "dap": "off; largest; cap."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A transformer works only with alternating current.",
        "dung": true
       },
       {
        "en": "It is safe to pull a plug out of a socket by its cable.",
        "dung": false
       },
       {
        "en": "If someone gets an electric shock, you should first switch off the power.",
        "dung": true
       },
       {
        "en": "Tap water near an electrical device is safe because it is clean.",
        "dung": false
       }
      ],
      "dap": "a True. b False: hold the plug body, or the cable can break. c True: never pull the person with bare hands. d False: tap water conducts electricity and can cause a shock or a short circuit."
     },
     {
      "loai": "tinh",
      "de": "A lamp is rated 6 V – 3 W. A student has an ammeter with two ranges: 0.6 A and 3 A. Calculate the current through the lamp when it works normally and choose the better range.",
      "dap": "I = P/U = 3/6 = 0.5 A. Both ranges are larger than 0.5 A, so both are safe; the 0.6 A range gives a more precise reading. (If the current were unknown, start with 3 A first.)"
     },
     {
      "loai": "tinh",
      "de": "An extension lead is rated 10 A. An electric kettle is rated 220 V – 1 800 W. (a) Calculate the current taken by one kettle. (b) Is it safe to plug two such kettles into the lead at the same time? Explain.",
      "dap": "(a) I = P/U = 1 800 / 220 ≈ 8.2 A. (b) Two kettles take about 16.4 A, which is more than 10 A. The lead is overloaded, gets hot and can start a fire, so it is not safe."
     },
     {
      "loai": "giaiThich",
      "de": "In an experiment, two crocodile clips connected to the two terminals of a battery accidentally touch each other. Explain why this is dangerous.",
      "dap": "The clips make a short circuit: the current flows through a path with almost no resistance instead of through the lamp, so the current becomes very large. The wires and the battery get very hot and can cause burns or a fire. Keep the clips apart and switch off the supply before changing the circuit."
     }
    ],
    "nguon": "Phiếu do tổ biên soạn theo mẫu Worksheet (Summary – Worked example – Questions) trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng); nội dung theo SGK Bài 2 và Phiếu học tập 1–7 của bài giảng; câu tính dùng công thức P = U·I đã học ở THCS, số liệu do tổ chọn cho sát thực tế, đã tự kiểm tra mọi đáp số."
   },
   "docCongThuc": [
    [
     "220 V → 110 V",
     "two hundred and twenty volts in, one hundred and ten volts out",
     "The input and output voltages of a voltage converter."
    ],
    [
     "3 A",
     "three amperes / three amps",
     "The range of the ammeter: the largest current it can measure safely."
    ],
    [
     "DC · AC (~)",
     "D C, direct current · A C, alternating current",
     "The symbols for direct current and alternating current on a device."
    ],
    [
     "P = U·I",
     "P equals U I",
     "Power equals voltage times current."
    ],
    [
     "I = P/U",
     "I equals P over U",
     "Current equals power divided by voltage: use it to check that a current is within the range."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng quy tắc an toàn với thiết bị điện, nhiệt – thuỷ tinh, quang; chỉ ra thao tác nguy hiểm và nguy cơ.",
      "en": "States the safety rules for electrical, heating and glass, and optical equipment; points out dangerous actions and their dangers."
     },
     {
      "vi": "Chọn đúng thang đo (thang lớn nhất khi chưa biết giá trị); giải thích được nguy cơ chập mạch, cháy nổ.",
      "en": "Chooses the right range (the largest when the value is unknown); explains the danger of short circuits and fire."
     },
     {
      "vi": "Hiểu ý nghĩa biển cảnh báo, kí hiệu; biết xử lí khi có người bị điện giật.",
      "en": "Understands warning signs and symbols; knows what to do when someone gets an electric shock."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: spirit lamp, short circuit, electric shock, range, warning sign.",
      "en": "Uses the key words correctly: spirit lamp, short circuit, electric shock, range, warning sign."
     },
     {
      "vi": "Nói được quy tắc bằng câu mệnh lệnh (Never …, Switch off …) và giải thích biển báo theo mẫu “This sign means …”.",
      "en": "Gives rules with imperatives (Never …, Switch off …) and explains signs with “This sign means …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết một quy tắc an toàn bằng tiếng Anh bắt đầu bằng “Never …” hoặc “Always …”.",
      "en": "Write one safety rule in English that starts with “Never …” or “Always …”."
     },
     {
      "vi": "Chưa biết giá trị hiệu điện thế cần đo, em chọn thang đo nào? Vì sao?",
      "en": "You do not know the voltage you need to measure. Which range do you choose? Why?"
     },
     {
      "vi": "Ghép từ với nghĩa: spirit lamp, short circuit, electric shock, warning sign – điện giật, biển cảnh báo, đèn cồn, chập mạch.",
      "en": "Match the words with their meanings: spirit lamp, short circuit, electric shock, warning sign."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Chuyện gì có thể xảy ra trong phòng thực hành? (5 phút)",
     "en": "Activity 1. Warm-up: what could happen in the lab? (5 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Tạo tình huống: tai nạn trong phòng thí nghiệm; kể tên thiết bị thí nghiệm theo nhóm (điện, quang, nhiệt – thuỷ tinh).",
     "en": "Start from real lab accidents; name lab equipment by type (electrical, optical, heating and glass)."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; tin học sinh bị bỏng khi làm thí nghiệm; bảng nhóm thiết bị.",
     "en": "Objectives, digital skills and AI; news of students burnt in experiments; the equipment table."
    },
    "sanPham": {
     "vi": "Danh sách 3 thiết bị của mỗi cặp; các nguyên nhân gây bỏng học sinh nêu được.",
     "en": "Each pair's list of three pieces of equipment; causes of burns."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu (slide 1–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chiếu tin tai nạn, hỏi “Vì sao có học sinh bị bỏng?” và giao cặp đôi viết 3 thiết bị thí nghiệm trong 1 phút (slide 5).",
      "en": "T introduces the lesson and the objectives (slides 1–3, 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows the news about a lab accident, asks “Why were some students burnt?” and asks pairs to write down three pieces of lab equipment in 1 minute (slide 5).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 2: safety rules in the physics laboratory.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 2: Các quy tắc an toàn trong phòng thực hành Vật lí."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Work in pairs. Write down three pieces of equipment in one minute.",
        "Làm theo cặp. Viết ba thiết bị trong một phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp, viết tên thiết bị (khuyến khích tiếng Anh: power supply, spirit lamp…).",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they discuss in pairs and write the names of the equipment (in English if possible: power supply, spirit lamp…).",
      "noi": [
       [
        "Listen and repeat: laboratory, multimeter, flammable.",
        "Nghe và nhắc lại: laboratory, multimeter, flammable."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 cặp đọc danh sách; GV ghi lên bảng theo 3 nhóm thiết bị.",
      "en": "2–3 pairs read out their lists; T writes them on the board in three groups of equipment.",
      "noi": [
       [
        "What could cause a burn in the lab?",
        "Điều gì có thể gây bỏng trong phòng thí nghiệm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phần lớn tai nạn do không tuân thủ quy tắc; vào bài: cần biết dùng thiết bị an toàn.",
      "en": "T concludes: most accidents happen because people do not follow the rules; so we need to learn how to use the equipment safely.",
      "noi": [
       [
        "Most accidents happen because people do not follow the rules. Safety comes first.",
        "Phần lớn tai nạn xảy ra vì không tuân thủ quy tắc. An toàn là trên hết."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. An toàn khi sử dụng thiết bị thí nghiệm (13 phút)",
     "en": "Activity 2.1. Using lab equipment safely (13 min)"
    },
    "slide": [
     6,
     8
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nắm quy tắc an toàn khi dùng thiết bị điện, nhiệt, thuỷ tinh và quang học; đọc kí hiệu, nhãn thông số.",
     "en": "Know the safety rules for electrical, heating, glass and optical equipment; read symbols and labels."
    },
    "noiDung": {
     "vi": "Máy biến áp – bộ chuyển đổi điện áp (220 V → 110 V); nhiệt kế, bình chịu nhiệt, đèn cồn (hình dùng đèn cồn đúng – sai); màn ảnh, gương, đèn chiếu, thấu kính.",
     "en": "Transformer and voltage converter (220 V → 110 V); thermometer, flask, spirit lamp (right and wrong use); screen, mirror, lamp, lens."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1, 2, 3 hoàn chỉnh của các nhóm; đáp án “đậy nắp” cho câu hỏi tắt đèn cồn.",
     "en": "Completed Worksheets 1–3; the answer “put the cap on”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 6 nhóm: nhóm 1–2 Phiếu 1 (thiết bị điện), nhóm 3–4 Phiếu 2 (nhiệt, thuỷ tinh), nhóm 5–6 Phiếu 3 (quang); phát thiết bị thật cho nhóm quan sát; thời gian 4 phút.",
      "en": "T divides the class into 6 groups: groups 1–2 do Worksheet 1 (electrical equipment), groups 3–4 Worksheet 2 (heating and glass), groups 5–6 Worksheet 3 (optical); T gives each group real equipment to look at; time: 4 minutes.",
      "noi": [
       [
        "Work in groups of four. Look at the equipment and complete your worksheet.",
        "Nhóm bốn bạn. Quan sát thiết bị và hoàn thành phiếu học tập."
       ],
       [
        "Read the label. What is the input voltage? What is the output voltage?",
        "Đọc nhãn. Điện áp đầu vào là bao nhiêu? Điện áp đầu ra là bao nhiêu?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm quan sát thiết bị, đọc nhãn (input/output), thảo luận, ghi vào phiếu; GV đi các nhóm, hỏi bằng câu tiếng Anh ngắn.",
      "en": "Groups look at the equipment, read the labels (input/output), discuss and fill in the worksheet; T goes round the groups and asks short questions in English.",
      "noi": [
       [
        "Is your group doing okay? You have one minute left.",
        "Nhóm em làm ổn chứ? Còn một phút nữa."
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi phiếu một nhóm trình bày 1 phút (slide 6–8), nhóm cùng phiếu bổ sung; cả lớp chọn đáp án câu hỏi đèn cồn.",
      "en": "One group presents each worksheet in 1 minute (slides 6–8) and the other group with the same worksheet adds to it; the class chooses the answer to the spirit-lamp question.",
      "noi": [
       [
        "Group 2, please present Worksheet 2.",
        "Nhóm 2 trình bày Phiếu học tập 2."
       ],
       [
        "How do you put out a spirit lamp safely?",
        "Tắt đèn cồn an toàn bằng cách nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt theo khung Ghi nhớ slide 8: thiết bị điện – đọc kí hiệu, nhãn; nhiệt, thuỷ tinh – cháy nổ, nứt vỡ; quang – mốc, xước, bụi.",
      "en": "T concludes with the key-point box on slide 8: electrical equipment – read the symbols and labels; heating and glass – fire and breakage; optical – mould, scratches and dust.",
      "noi": [
       [
        "Never blow out a spirit lamp. Put the cap on.",
        "Không bao giờ thổi tắt đèn cồn. Hãy đậy nắp lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Nguy cơ mất an toàn (12 phút)",
     "en": "Activity 2.2. Safety risks (12 min)"
    },
    "slide": [
     9,
     12
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Hiểu các nguy cơ gây nguy hiểm cho người dùng, nguy cơ hỏng thiết bị đo điện, nguy cơ cháy nổ; thấy hậu quả chập mạch và tác dụng của cầu chì.",
     "en": "Understand dangers to users, damage to meters and fire risks; see what a short circuit does and how a fuse helps."
    },
    "noiDung": {
     "vi": "Thao tác sai (Hình 2.4); giới hạn đo ampe kế 3 A, đồng hồ đa năng (chọn đại lượng, thang đo, lỗ cắm); kẹp điện chạm nhau, chất dễ cháy, tay ướt; hình chập mạch; mô phỏng PhET chập mạch – cầu chì; video dùng đồng hồ đa năng.",
     "en": "Wrong actions (Figure 2.4); a 3 A ammeter, the multimeter; touching clips, flammable things, wet hands; the short-circuit diagram; the PhET simulation; the multimeter video."
    },
    "sanPham": {
     "vi": "Bảng thao tác sai – nguy cơ; đáp án “thang đo lớn nhất”; 4 điểm không an toàn trong hình; dự đoán và kết quả mô phỏng (đèn tắt, ngọn lửa, cầu chì đứt).",
     "en": "The wrong action–danger table; the answer “the largest range”; four unsafe things; predictions and simulation results."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 2.4, giao cặp đôi nêu nguy cơ từng thao tác (slide 9); cho học sinh cầm ampe kế, đồng hồ đa năng và hỏi chọn thang đo (slide 10); giao nhóm tìm 4 điểm không an toàn trong 1 phút (slide 11); slide 12 (nếu có mạng, còn giờ): yêu cầu dự đoán trước khi chập mạch trên mô phỏng.",
      "en": "T shows Figure 2.4 and asks pairs to name the danger in each action (slide 9); Ss hold an ammeter and a multimeter and T asks which range to choose (slide 10); groups find four unsafe things in 1 minute (slide 11); slide 12 (with Internet, if there is time): Ss predict before T makes a short circuit in the simulation.",
      "noi": [
       [
        "Look at each picture. What is the person doing wrong?",
        "Nhìn từng hình. Người đó làm sai điều gì?"
       ],
       [
        "You do not know the voltage yet. Which range do you choose first?",
        "Chưa biết hiệu điện thế, em chọn thang đo nào trước?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, thảo luận cặp/nhóm; vặn núm đồng hồ (để OFF, không cắm điện); ghi dự đoán; quan sát mô phỏng và video.",
      "en": "Ss observe and discuss in pairs or groups; they turn the knob of the multimeter (kept on OFF, not connected); they write a prediction and watch the simulation and the video.",
      "noi": [
       [
        "Find four unsafe things in the picture. You have one minute.",
        "Tìm bốn điểm không an toàn trong hình. Các em có một phút."
       ],
       [
        "Make a prediction first. Write it down.",
        "Dự đoán trước. Ghi lại dự đoán."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nói nguy cơ bằng câu ngắn (“electric shock”, “short circuit”); nhóm chỉ các điểm không an toàn trên hình; lớp so sánh dự đoán với mô phỏng.",
      "en": "Ss name the dangers in short phrases (“electric shock”, “short circuit”); groups point to the unsafe things in the picture; the class compares their predictions with the simulation.",
      "noi": [
       [
        "What is the danger here?",
        "Nguy cơ ở đây là gì?"
       ],
       [
        "Was your prediction right?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chọn đúng thang đo, chưa biết giá trị thì chọn thang lớn nhất; que đen cắm COM; tắt nguồn trước khi lắp, tháo mạch; chập mạch gây dòng điện rất lớn → cháy nổ; không bao giờ thử chập mạch với thiết bị thật.",
      "en": "T concludes: choose the right range, and the largest range when the value is unknown; the black probe goes into COM; switch off before changing a circuit; a short circuit makes a very large current → fire; never try a short circuit with real equipment.",
      "noi": [
       [
        "If you are not sure, start with the largest range.",
        "Nếu chưa chắc, hãy bắt đầu với thang đo lớn nhất."
       ],
       [
        "Never make a short circuit with real equipment.",
        "Không bao giờ làm chập mạch với thiết bị thật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Quy tắc an toàn trong phòng thực hành (6 phút)",
     "en": "Activity 2.3. Lab safety rules (6 min)"
    },
    "slide": [
     13,
     15
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở. Kĩ thuật: đọc tích cực, đặt câu hỏi.",
     "en": "Methods: guided questioning. Techniques: active reading, questioning."
    },
    "mucTieu": {
     "vi": "Nắm hệ thống quy tắc an toàn chung trong phòng thực hành; hiểu ý nghĩa biển cảnh báo, kí hiệu; dùng đúng thiết bị bảo hộ; biết xử lí khi có người bị điện giật. Bảo vệ thiết bị số, dữ liệu (4.1.NC1a); bảo vệ sức khoẻ khi dùng công nghệ số (4.3.NC1a); ứng xử đúng mực trên mạng (2.5.NC1a); nhận ra vi phạm an toàn/đạo đức và trách nhiệm của con người khi vận hành hệ thống tự động, AI (NLb, NLa).",
     "en": "Know the general lab rules; understand signs and symbols; use protective equipment; know what to do in an electric-shock accident. Protect devices and data; protect health; behave well online; spot unsafe or unethical AI use and people's responsibility (NLb, NLa)."
    },
    "noiDung": {
     "vi": "10 quy tắc an toàn; xử lí điện giật; 4 loại biển báo (cấm, cảnh báo, bắt buộc, chỉ dẫn), kí hiệu DC, AC, cực dương, cực âm, nối đất, điện áp cao; kính, áo, găng tay bảo hộ. Bảng 4 nội dung (thiết bị – dữ liệu, sức khoẻ, ứng xử trên mạng, hệ thống tự động – AI); tình huống máy đo có AI báo “an toàn” nhưng có mùi khét.",
     "en": "Ten rules; electric-shock first steps; four kinds of sign; DC, AC, +, −, earth, high voltage; goggles, lab coat, gloves. The four-row table; the situation: an AI meter says “safe” but there is a burning smell."
    },
    "sanPham": {
     "vi": "Học sinh đọc được 10 quy tắc; nói đúng ý nghĩa biển báo bằng tiếng Anh; bảng ý nghĩa biển – công dụng thiết bị bảo hộ. Đáp án “ngắt nguồn và báo giáo viên”; câu trả lời về sao lưu dữ liệu và đăng video tai nạn của bạn.",
     "en": "Students read the ten rules; say the meaning of each sign in English; the sign–equipment table. The answer “switch off and tell the teacher”; answers about backing up data and posting accident videos."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV mời mỗi học sinh đọc một quy tắc (slide 13); hỏi tình huống bạn bị điện giật; chiếu biển báo, kí hiệu (slide 14), giao nhóm nêu ý nghĩa từng biển và công dụng thiết bị bảo hộ. GV chiếu bảng (slide 15), giao nhóm đọc 1 phút và chọn đáp án tình huống AI.",
      "en": "T asks each S to read one rule (slide 13) and asks what to do if a friend gets an electric shock; T shows the signs and symbols (slide 14) and asks groups to say the meaning of each sign and the use of each piece of protective equipment. T shows the table (slide 15) and asks groups to read it for 1 minute and choose the answer to the AI situation.",
      "noi": [
       [
        "Read the rules aloud, one student, one rule.",
        "Mỗi bạn đọc to một quy tắc."
       ],
       [
        "Point to the sign and say its meaning in English.",
        "Chỉ vào biển và nói ý nghĩa bằng tiếng Anh."
       ],
       [
        "An AI system says everything is safe, but you smell burning. What do you do?",
        "Hệ thống AI báo mọi thứ an toàn nhưng em ngửi thấy mùi khét. Em làm gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc to quy tắc tiếng Anh – tiếng Việt; nhóm thảo luận 2 phút về biển báo; chỉ vào hình và nói nghĩa. Nhóm thảo luận, bấm chọn đáp án; trả lời 2 câu hỏi về dữ liệu và quyền riêng tư.",
      "en": "Ss read the rules aloud in English and Vietnamese; groups discuss the signs for 2 minutes, point to the pictures and say what they mean. Groups discuss and choose an answer; they answer two questions about data and privacy.",
      "noi": [
       [
        "Discuss in groups for two minutes.",
        "Thảo luận nhóm trong hai phút."
       ],
       [
        "Discuss in groups and choose the best answer.",
        "Thảo luận nhóm và chọn đáp án đúng nhất."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời “Danger – high voltage”, “Direct current”…; nhóm khác nhận xét. Đại diện nhóm giải thích lựa chọn.",
      "en": "Ss answer “Danger – high voltage”, “Direct current”…; other groups comment. A group representative explains their choice.",
      "noi": [
       [
        "What does a lightning bolt in a yellow triangle mean?",
        "Tia sét trong tam giác vàng nghĩa là gì?"
       ],
       [
        "Use this sentence: “This sign means …”.",
        "Dùng mẫu câu: “Biển này có nghĩa là …”."
       ],
       [
        "Why did you choose this answer?",
        "Vì sao nhóm em chọn đáp án này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt màu – hình dạng biển: đỏ tròn cấm, vàng tam giác cảnh báo, xanh lam tròn bắt buộc, xanh lá chỉ dẫn; khi có người bị điện giật: ngắt nguồn trước, không dùng tay không kéo. GV chốt: máy có thể sai, con người luôn giám sát và chịu trách nhiệm; không đăng hình ảnh của bạn khi chưa được đồng ý. Thiếu giờ: giao đọc bảng ở nhà.",
      "en": "T sums up the colours and shapes: a red circle prohibits, a yellow triangle warns, a blue circle is mandatory, a green sign shows the safe way; if someone gets an electric shock: switch off the power first and never pull them with bare hands. T concludes: a machine can be wrong – people always supervise and are responsible; never post photos of classmates without permission. If time is short, Ss read the table at home.",
      "noi": [
       [
        "If someone gets a shock, switch off the power first.",
        "Nếu có người bị điện giật, trước hết phải ngắt nguồn điện."
       ],
       [
        "A machine can be wrong. A person must always be in charge.",
        "Máy có thể sai. Con người luôn phải là người chịu trách nhiệm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (5 phút)",
     "en": "Activity 3. Practice (5 min)"
    },
    "slide": [
     16,
     16
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: thẻ A, B, C, D (trả lời nhanh).",
     "en": "Methods: practice. Techniques: A–B–C–D answer cards (quick response)."
    },
    "mucTieu": {
     "vi": "Vận dụng quy tắc an toàn xử lí tình huống giả định; luyện nói tiếng Anh.",
     "en": "Use the safety rules in imaginary situations; practise speaking English."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 8 hộp: biển báo, đèn cồn, ampe kế, dây hở, sạc điện thoại, câu tiếng Anh.",
     "en": "The 8-box game: signs, spirit lamp, ammeter, bare wire, charging a phone, an English sentence."
    },
    "sanPham": {
     "vi": "Câu trả lời của các đội, bảng điểm.",
     "en": "Team answers and scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò chơi hộp quà theo 4 đội, mỗi hộp 20 giây; tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 16, 4 phút, mở khoảng 5–6 hộp).",
      "en": "T runs the mystery-box game for 4 teams, 20 seconds for each box; an answer in English scores 2 points, in Vietnamese 1 point (slide 16, 4 minutes, about 5–6 boxes).",
      "noi": [
       [
        "Now it's time for the mystery boxes! Each box has a safety situation.",
        "Đến trò hộp quà bí mật! Mỗi hộp là một tình huống an toàn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, thảo luận, trả lời.",
      "en": "The teams choose a box, discuss and answer.",
      "noi": [
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có 20 giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời, GV bấm đáp án; đội khác bổ sung.",
      "en": "A team answers and T shows the answer; other teams add to it.",
      "noi": [
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhấn mạnh cách xử lí đúng: không dùng thiết bị hỏng, báo ngay giáo viên, trung thực báo cáo sự cố.",
      "en": "T stresses the right response: do not use damaged equipment, tell the teacher at once and report accidents honestly.",
      "noi": [
       [
        "If something is broken, tell the teacher at once.",
        "Nếu có gì hỏng, hãy báo ngay cho giáo viên."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: áp phích an toàn (4 phút)",
     "en": "Activity 4. Application: a safety poster (4 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 1,
    "phut": 4,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Hệ thống kiến thức; vận dụng thiết kế bảng quy tắc an toàn song ngữ; củng cố thuật ngữ.",
     "en": "Sum up; design a bilingual safety poster; review the vocabulary."
    },
    "noiDung": {
     "vi": "Phần Ghi nhớ; nhiệm vụ nhóm: áp phích quy tắc an toàn phòng thí nghiệm Vật lí (song ngữ, có biển báo), chia sẻ trong nhóm lớp trực tuyến; đọc trước Bài 3; trò ghép thẻ (phần thêm).",
     "en": "The summary; group poster of lab safety rules (bilingual, with signs), shared in the class online group; read Lesson 3; matching cards (optional)."
    },
    "sanPham": {
     "vi": "Áp phích của nhóm (nộp buổi sau); kết quả ghép thẻ.",
     "en": "Each group's poster (due next lesson); matching results."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu tổng kết và phiếu ra lớp, giao áp phích nhóm và lưu ý ứng xử khi chia sẻ trên mạng (slide 17); nếu còn giờ tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 18), hoặc dùng đầu tiết sau.",
      "en": "T shows the summary and the exit ticket, gives the group poster task and reminds Ss how to behave when sharing online (slide 17); if there is time, T runs the card-matching game as a quick vocabulary check (slide 18), or uses it at the start of the next lesson.",
      "noi": [
       [
        "Let's sum up. Safety first in the lab!",
        "Cùng tổng kết. An toàn là trên hết trong phòng thực hành!"
       ],
       [
        "For homework, design a safety poster in English and Vietnamese.",
        "Về nhà, các em thiết kế áp phích an toàn bằng tiếng Anh và tiếng Việt."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết phiếu ra lớp (có câu ghép từ khoá), ghi nhiệm vụ, phân công trong nhóm; làm áp phích bằng phần mềm thiết kế hoặc giấy A3 ở nhà.",
      "en": "Ss write the exit ticket (including a key-word matching item), note the task and share the roles in their groups; at home they make the poster with design software or on A3 paper.",
      "noi": [
       [
        "Match the key words with their meanings on your exit ticket.",
        "Ghép các từ khoá với nghĩa trên phiếu ra lớp."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nộp phiếu ra lớp; nhóm nộp, chia sẻ áp phích ở buổi sau; góp ý lịch sự cho nhóm khác.",
      "en": "Ss hand in the exit ticket; next lesson, groups submit and share their posters and give polite feedback to other groups.",
      "noi": [
       [
        "Please give polite feedback to other groups.",
        "Hãy góp ý lịch sự cho nhóm khác."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết “An toàn là trên hết”, nhắc mang máy tính cầm tay cho Bài 3; chào lớp (slide 19).",
      "en": "T sums up with “Safety comes first”, reminds Ss to bring a calculator for Lesson 3 and says goodbye (slide 19).",
      "noi": [
       [
        "Bring your calculator next time. Thank you, class!",
        "Buổi sau mang máy tính cầm tay nhé. Cảm ơn cả lớp!"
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
    "vi": "Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí",
    "en": "Lesson 2. Safety rules in the physics laboratory"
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
      "vi": "Thời lượng: 1 tiết · Tuần 2 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 2 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we learn Lesson 2: safety rules in the physics laboratory.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 2: Các quy tắc an toàn trong phòng thực hành Vật lí."
    ],
    [
     "Safety comes first. A small mistake in the lab can hurt you or your friends.",
     "An toàn là trên hết. Một sơ suất nhỏ trong phòng thực hành có thể làm em hoặc bạn bè bị thương."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 2, please.",
     "Các em mở sách đến Bài 2."
    ]
   ],
   "tu": [
    [
     "safety",
     "/ˈseɪfti/",
     "an toàn"
    ],
    [
     "laboratory (lab)",
     "/ləˈbɒrətri/",
     "phòng thí nghiệm, phòng thực hành"
    ],
    [
     "rule",
     "/ruːl/",
     "quy tắc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết (Phụ lục III: tuần 2). Tiến trình: từ vựng (slide 4, 4 phút) → khởi động (2 phút) → I. An toàn khi sử dụng thiết bị (Phiếu 1–3) → II. Nguy cơ mất an toàn (Phiếu 4–7) → III. Quy tắc an toàn, biển báo, bảo hộ → năng lực số/AI → luyện tập → tổng kết (slide 1–17; slide 12 – thí nghiệm ảo – và slide 18 là phần thêm). Nếu thiếu giờ: Phiếu 2, 3 cho nhóm trình bày nhanh 1 phút/nhóm; slide 15 giao đọc ở nhà; slide 12 chỉ làm phần chập mạch. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nắm vững quy tắc an toàn khi dùng thiết bị điện, nhiệt, thuỷ tinh và quang học.",
       "en": "Know the safety rules for electrical, heating, glass and optical equipment."
      },
      {
       "vi": "Hiểu các nguy cơ gây mất an toàn cho người dùng và nguy cơ làm hỏng thiết bị đo nhạy cảm.",
       "en": "Understand the dangers to users and the risks of damaging sensitive measuring instruments."
      },
      {
       "vi": "Nắm được các quy định, quy tắc an toàn chung trong phòng thực hành.",
       "en": "Know the general safety rules in the laboratory."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: trao đổi về an toàn, phối hợp nhóm kiểm tra thiết bị và xử lí tình huống giả định; hiểu ý nghĩa biển cảnh báo; dùng đúng thiết bị bảo hộ; bảo vệ bản thân và cộng đồng.",
      "en": "**Skills**: discuss safety; work in groups to check equipment and deal with imaginary situations; understand warning signs; use protective equipment correctly; protect yourself and others."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: nghiêm túc, kỉ luật, cẩn thận; có trách nhiệm bảo quản tài sản chung; trung thực báo cáo sự cố, hỏng hóc cho giáo viên.",
      "en": "**Attitudes**: be serious, disciplined and careful; look after school property; honestly report accidents and damage to the teacher."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "If you break something, tell the teacher at once. Honesty keeps everyone safe.",
     "Nếu làm hỏng thứ gì, hãy báo ngay cho giáo viên. Trung thực giúp mọi người an toàn."
    ]
   ],
   "hoiGV": [
    [
     "Why should you report a broken thermometer at once?",
     "Vì sao phải báo ngay khi làm vỡ nhiệt kế?",
     "Mercury is poisonous; others could get hurt (thuỷ ngân độc, người khác có thể bị thương)."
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
     "equipment",
     "/ɪˈkwɪpmənt/",
     "thiết bị"
    ],
    [
     "risk",
     "/rɪsk/",
     "nguy cơ, rủi ro"
    ],
    [
     "report",
     "/rɪˈpɔːt/",
     "báo cáo"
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
         "vi": "4.1.NC1a",
         "en": "4.1.NC1a"
        },
        {
         "vi": "Bảo vệ thiết bị số và dữ liệu trong phòng thí nghiệm; hiểu rủi ro và biện pháp an toàn, bảo mật.",
         "en": "Protect digital devices and data in the lab; know the risks and the safety and security measures."
        }
       ],
       [
        {
         "vi": "4.3.NC1a",
         "en": "4.3.NC1a"
        },
        {
         "vi": "Tránh rủi ro cho sức khoẻ thể chất, tinh thần khi dùng công nghệ số và thiết bị đo.",
         "en": "Avoid risks to your physical and mental health when you use digital technology and measuring devices."
        }
       ],
       [
        {
         "vi": "2.5.NC1a",
         "en": "2.5.NC1a"
        },
        {
         "vi": "Ứng xử đúng mực khi trao đổi về an toàn trên môi trường số.",
         "en": "Behave properly when you discuss safety online."
        }
       ],
       [
        {
         "vi": "AI · NLb",
         "en": "AI · NLb"
        },
        {
         "vi": "Nhận ra công cụ AI, thiết bị hiện đại vi phạm chuẩn mực đạo đức/an toàn; hiểu trách nhiệm của con người khi vận hành hệ thống tự động.",
         "en": "Spot AI tools or modern lab devices that break ethical or safety rules; understand people's responsibility when running automatic systems."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Đưa yếu tố nhân văn và an toàn vào việc dùng công cụ công nghệ cao.",
         "en": "Put people and safety first when using high-tech tools."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today's lab has digital devices too: sensors, data loggers and laptops.",
     "Phòng thực hành ngày nay có cả thiết bị số: cảm biến, bộ thu thập dữ liệu và máy tính xách tay."
    ],
    [
     "We must keep both people and data safe.",
     "Chúng ta phải giữ an toàn cho cả con người và dữ liệu."
    ]
   ],
   "hoiGV": [
    [
     "Name a digital device you might use in a physics lab.",
     "Kể tên một thiết bị số em có thể dùng trong phòng thực hành vật lí.",
     "A sensor, a digital timer, a laptop, a phone camera… (cảm biến, đồng hồ hiện số, máy tính…)."
    ]
   ],
   "tu": [
    [
     "data logger",
     "/ˈdeɪtə ˈlɒɡə(r)/",
     "bộ thu thập dữ liệu"
    ],
    [
     "security",
     "/sɪˈkjʊərəti/",
     "bảo mật"
    ],
    [
     "ethics",
     "/ˈeθɪks/",
     "đạo đức"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLb, NLa). Thực hiện ở slide 15 (thiết bị số, AI trong phòng thí nghiệm) và nhiệm vụ về nhà (slide 17)."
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
        "laboratory (lab)",
        "phòng thực hành, phòng thí nghiệm",
        "Students must follow the safety rules in the physics laboratory."
       ],
       [
        "transformer",
        "máy biến áp",
        "A transformer changes the voltage of an alternating current."
       ],
       [
        "direct current (DC) / alternating current (AC)",
        "dòng điện một chiều / dòng điện xoay chiều",
        "A battery gives a direct current, while the mains supply gives an alternating current."
       ],
       [
        "spirit lamp",
        "đèn cồn",
        "Never blow out a spirit lamp; put the cap on to put it out."
       ],
       [
        "rated voltage",
        "hiệu điện thế định mức",
        "Plug a device only into a supply with the same voltage as its rated voltage."
       ],
       [
        "range",
        "giới hạn đo, thang đo",
        "The ammeter has a range of 3 A, so a current of 5 A can damage it."
       ],
       [
        "multimeter",
        "đồng hồ đo điện đa năng",
        "A multimeter can measure voltage, current and resistance."
       ],
       [
        "short circuit",
        "chập mạch, đoản mạch",
        "If the two crocodile clips touch each other, there is a short circuit."
       ],
       [
        "electric shock",
        "điện giật",
        "Never touch a bare cable with wet hands, or you may get an electric shock."
       ],
       [
        "flammable",
        "dễ cháy",
        "Keep flammable materials away from electric circuits."
       ],
       [
        "warning sign",
        "biển cảnh báo",
        "A yellow triangle with a lightning bolt is a warning sign for high voltage."
       ],
       [
        "safety goggles",
        "kính bảo hộ",
        "Wear safety goggles to protect your eyes from harmful chemicals."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Không bao giờ thổi tắt đèn cồn, vì ngọn lửa có thể bùng lên.”",
       "en": "Useful language: “Never blow out a spirit lamp, because the flame can flare up.”"
      },
      {
       "vi": "Mẫu câu: “Tắt nguồn điện trước khi em tháo mạch.”",
       "en": "Useful language: “Switch off the power before you take the circuit apart.”"
      },
      {
       "vi": "Mẫu câu: “Biển này có nghĩa là … / Biển này cảnh báo …”",
       "en": "Useful language: “This sign means … / This sign warns us about …”"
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
     "Listen and repeat: laboratory, multimeter, flammable, alternating current.",
     "Nghe và nhắc lại: laboratory, multimeter, flammable, alternating current."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “đèn cồn”?",
     "Từ nào có nghĩa là “đèn cồn”?",
     "Spirit lamp."
    ],
    [
     "What can happen if two crocodile clips touch each other?",
     "Điều gì có thể xảy ra nếu hai kẹp cá sấu chạm nhau?",
     "A short circuit (chập mạch)."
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
     "laboratory",
     "/ləˈbɒrətri/",
     "phòng thí nghiệm"
    ],
    [
     "multimeter",
     "/ˈmʌltimiːtə(r)/",
     "đồng hồ đo điện đa năng"
    ],
    [
     "flammable",
     "/ˈflæməbl/",
     "dễ cháy"
    ],
    [
     "alternating current",
     "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "dòng điện xoay chiều"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (laboratory, multimeter, flammable); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng phiếu ra lớp (câu 3 của danhGia.exit: ghép spirit lamp, short circuit, electric shock, warning sign với nghĩa); còn giờ hoặc đầu tiết sau dùng trò ghép thẻ (slide 18, phần thêm – các cặp đều là từ khoá của bảng). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu của Bộ không có bài tương ứng (Bài 2 thuộc chương Mở đầu) nên tổ tự soạn bảng từ theo đúng mẫu, dùng thuật ngữ SGK Vật lí 10."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Chuyện gì có thể xảy ra trong phòng thực hành?",
    "en": "Period 1 · Activity 1. Warm-up: what could happen in the lab?"
   },
   "tieu": {
    "vi": "Tai nạn trong phòng thí nghiệm – vì sao?",
    "en": "Accidents in the lab – why do they happen?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đã có học sinh bị bỏng khi làm thí nghiệm ở trường học. Theo em, nguyên nhân có thể là gì?",
      "en": "Some students have been burnt during experiments at school. What could be the causes?"
     }
    },
    {
     "p": {
      "vi": "**Hãy kể tên một số thiết bị thí nghiệm mà em biết.**",
      "en": "**Name some laboratory equipment you know.**"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nhóm thiết bị",
        "en": "Type"
       },
       {
        "vi": "Ví dụ",
        "en": "Examples"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thiết bị điện",
         "en": "Electrical"
        },
        {
         "vi": "Nguồn điện, máy biến áp, ampe kế, vôn kế, đồng hồ đa năng",
         "en": "Power supply, transformer, ammeter, voltmeter, multimeter"
        }
       ],
       [
        {
         "vi": "Thiết bị quang",
         "en": "Optical"
        },
        {
         "vi": "Đèn chiếu sáng, thấu kính, gương, màn ảnh",
         "en": "Lamp, lens, mirror, screen"
        }
       ],
       [
        {
         "vi": "Thiết bị nhiệt, thuỷ tinh",
         "en": "Heating and glass"
        },
        {
         "vi": "Đèn cồn, nhiệt kế, ống nghiệm, cốc thuỷ tinh chịu nhiệt",
         "en": "Spirit lamp, thermometer, test tube, heat-resistant beaker"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Accidents can happen in a school lab.",
     "Tai nạn có thể xảy ra trong phòng thực hành ở trường."
    ],
    [
     "Most accidents happen because people do not follow the rules.",
     "Phần lớn tai nạn xảy ra vì không tuân thủ quy tắc."
    ],
    [
     "Let's name the equipment we use in a physics lab.",
     "Hãy kể tên các thiết bị dùng trong phòng thực hành vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What could cause a burn in the lab?",
     "Điều gì có thể gây bỏng trong phòng thí nghiệm?",
     "A spirit lamp, hot water, hot glass… (đèn cồn, nước nóng, cốc nóng…)."
    ],
    [
     "Have you ever used a spirit lamp?",
     "Em đã từng dùng đèn cồn chưa?",
     "Yes / No (có / chưa)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write down three pieces of equipment in one minute.",
     "Làm theo cặp. Viết ba thiết bị trong một phút."
    ]
   ],
   "tu": [
    [
     "accident",
     "/ˈæksɪdənt/",
     "tai nạn"
    ],
    [
     "burn",
     "/bɜːn/",
     "bỏng; làm bỏng"
    ],
    [
     "spirit lamp",
     "/ˈspɪrɪt læmp/",
     "đèn cồn"
    ],
    [
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Một số vụ tai nạn trong phòng thí nghiệm” (2 tin học sinh bị bỏng) và “Hãy kể tên một số thiết bị thí nghiệm mà em biết?” (thiết bị điện, quang, đèn cồn – ống nghiệm). Chiếu ảnh tin tức trong PowerPoint của thầy nếu muốn. Rà soát theo tài liệu tập huấn (13/12/2026): để dành 4 phút cho slide từ vựng (slide 4), khởi động còn 2 phút (chỉ chiếu 1 tin, cặp đôi viết 3 thiết bị trong 1 phút), slide mục tiêu và slide năng lực số mỗi slide còn 1 phút (đọc lướt), trò Hộp quà còn 4 phút (mở khoảng 5–6 hộp); tiết học vẫn đủ 45 phút."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. An toàn khi sử dụng thiết bị thí nghiệm",
    "en": "Period 1 · Activity 2.1. Using lab equipment safely"
   },
   "tieu": {
    "vi": "Phiếu học tập 1: Thiết bị điện",
    "en": "Worksheet 1: Electrical equipment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "",
           "en": ""
          },
          {
           "vi": "Máy biến áp",
           "en": "Transformer"
          },
          {
           "vi": "Bộ chuyển đổi điện áp",
           "en": "Voltage converter"
          }
         ],
         "hang": [
          [
           {
            "vi": "Chức năng",
            "en": "Job"
           },
           {
            "vi": "Biến đổi điện áp, **chỉ** với điện áp xoay chiều",
            "en": "Changes voltage, **only** alternating (AC)"
           },
           {
            "vi": "Biến đổi điện áp, dùng với cả một chiều và xoay chiều",
            "en": "Changes voltage, for both DC and AC"
           }
          ],
          [
           {
            "vi": "Ví dụ thông số",
            "en": "Example rating"
           },
           {
            "vi": "— (xem nhãn trên máy)",
            "en": "— (read the label)"
           },
           {
            "vi": "Đầu vào (input) 220 V → đầu ra (output) 110 V",
            "en": "Input 220 V → output 110 V"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Nguy cơ mất an toàn, hỏng thiết bị:**",
         "en": "**Dangers and damage:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Để thiết bị gần nước, hoá chất, ánh nắng, vật dễ cháy nổ.",
          "en": "Keeping devices near water, chemicals, sunlight or things that can burn or explode."
         },
         {
          "vi": "Dây cắm lỏng lẻo → phóng tia lửa điện, chập điện.",
          "en": "Loose plugs → sparks and short circuits."
         },
         {
          "vi": "Dùng quá công suất → tổn hao điện năng, giảm tuổi thọ thiết bị.",
          "en": "Using more than the rated power → wasted energy and a shorter life for the device."
         },
         {
          "vi": "Máy biến áp: đặt núm điều chỉnh điện áp ở mức **thấp nhất** rồi tăng dần.",
          "en": "Transformer: set the voltage knob to the **lowest** value first, then increase it slowly."
         }
        ]
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "Quan sát kĩ kí hiệu và nhãn thông số trên thiết bị để dùng đúng chức năng, yêu cầu kĩ thuật.",
       "en": "Read the symbols and the rating label carefully, so you use the device for the right job and in the right way."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the label: input two hundred and twenty volts, output one hundred and ten volts.",
     "Nhìn nhãn: đầu vào 220 vôn, đầu ra 110 vôn."
    ],
    [
     "A transformer only works with alternating current.",
     "Máy biến áp chỉ hoạt động với dòng điện xoay chiều."
    ],
    [
     "Always start with the lowest voltage, then turn it up slowly.",
     "Luôn bắt đầu ở điện áp thấp nhất, rồi tăng từ từ."
    ]
   ],
   "hoiGV": [
    [
     "What is the output voltage of this converter?",
     "Điện áp đầu ra của bộ chuyển đổi này là bao nhiêu?",
     "110 V."
    ],
    [
     "Why is a loose plug dangerous?",
     "Vì sao dây cắm lỏng lại nguy hiểm?",
     "It can make sparks and cause a short circuit (gây tia lửa điện, chập điện)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Complete Worksheet 1.",
     "Nhóm bốn bạn. Hoàn thành Phiếu học tập 1."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "short circuit",
     "/ˌʃɔːt ˈsɜːkɪt/",
     "chập mạch, đoản mạch"
    ],
    [
     "spark",
     "/spɑːk/",
     "tia lửa điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, Phiếu học tập 1 (4 câu: điện áp đầu ra; chức năng, giống – khác của máy biến áp và thiết bị biến đổi điện áp; bộ chuyển đổi dùng điện áp bao nhiêu; nguy cơ mất an toàn) và đáp án từng slide. Ô trống trong bảng: PowerPoint không ghi thông số máy biến áp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. An toàn khi sử dụng thiết bị thí nghiệm",
    "en": "Period 1 · Activity 2.1. Using lab equipment safely"
   },
   "tieu": {
    "vi": "Phiếu học tập 2: Thiết bị nhiệt và thuỷ tinh",
    "en": "Worksheet 2: Heating and glass equipment"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Dụng cụ",
        "en": "Equipment"
       },
       {
        "vi": "Đặc điểm",
        "en": "Features"
       },
       {
        "vi": "Cần chú ý",
        "en": "Be careful"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhiệt kế",
         "en": "Thermometer"
        },
        {
         "vi": "Thuỷ tinh, dễ vỡ; chứa thuỷ ngân hoặc rượu",
         "en": "Glass, breaks easily; contains mercury or alcohol"
        },
        {
         "vi": "Không làm rơi, vỡ – **thuỷ ngân rất độc**",
         "en": "Do not drop or break it – **mercury is very poisonous**"
        }
       ],
       [
        {
         "vi": "Bình thuỷ tinh chịu nhiệt",
         "en": "Heat-resistant glass flask"
        },
        {
         "vi": "Chịu được nhiệt độ rất cao",
         "en": "Can stand very high temperatures"
        },
        {
         "vi": "Không cầm trực tiếp bằng tay khi đang nóng",
         "en": "Do not hold it with bare hands when it is hot"
        }
       ],
       [
        {
         "vi": "Đèn cồn",
         "en": "Spirit lamp"
        },
        {
         "vi": "Bầu thuỷ tinh đựng cồn, bấc sợi bông, nắp chụp",
         "en": "Glass bottle of alcohol, cotton wick, cap"
        },
        {
         "vi": "Không kéo bấc quá dài; **không thổi tắt** (lửa bùng to hơn) – **đậy nắp** để tắt",
         "en": "Don't pull the wick too long; **never blow it out** (the flame can flare up) – **put the cap on** to put it out"
        }
       ]
      ]
     }
    },
    {
     "hinh": "vl10-bai02/den-con.svg",
     "w": 800,
     "h": 420,
     "alt": "Dùng đèn cồn: đúng – đậy nắp để tắt; sai – thổi tắt; sai – châm đèn từ đèn khác",
     "chu": {
      "vi": "Đậy nắp để tắt đèn; không thổi tắt; không châm đèn cồn từ một đèn cồn khác.",
      "en": "Put the cap on to put it out; never blow it out; never light a spirit lamp from another one."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách tắt đèn cồn an toàn là",
       "en": "The safe way to put out a spirit lamp is to"
      },
      "chon": [
       {
        "vi": "Đậy nắp đèn",
        "en": "Put the cap on"
       },
       {
        "vi": "Thổi mạnh",
        "en": "Blow on it hard"
       },
       {
        "vi": "Đổ nước vào",
        "en": "Pour water on it"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đậy nắp làm ngọn lửa thiếu không khí và tắt.",
       "en": "The cap cuts off the air, so the flame goes out."
      }
     }
    }
   ],
   "giang": [
    [
     "A thermometer is made of glass. Some thermometers contain mercury, which is poisonous.",
     "Nhiệt kế làm bằng thuỷ tinh. Một số nhiệt kế chứa thuỷ ngân, là chất độc."
    ],
    [
     "Never blow out a spirit lamp. Put the cap on.",
     "Không bao giờ thổi tắt đèn cồn. Hãy đậy nắp lại."
    ]
   ],
   "hoiGV": [
    [
     "Why should you not hold a hot flask with your bare hands?",
     "Vì sao không cầm bình đang nóng bằng tay không?",
     "You can get burnt (có thể bị bỏng); use a holder or heat-proof gloves."
    ]
   ],
   "lenh": [
    [
     "Group 2, please present Worksheet 2.",
     "Nhóm 2 trình bày Phiếu học tập 2."
    ]
   ],
   "tu": [
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ],
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ],
    [
     "poisonous",
     "/ˈpɔɪzənəs/",
     "độc"
    ],
    [
     "wick",
     "/wɪk/",
     "bấc (đèn)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập 2 (Hình 2.2 SGK: nhiệt kế, bình thuỷ tinh chịu nhiệt, đèn cồn) và đáp án từng dụng cụ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. An toàn khi sử dụng thiết bị thí nghiệm",
    "en": "Period 1 · Activity 2.1. Using lab equipment safely"
   },
   "tieu": {
    "vi": "Phiếu học tập 3: Thiết bị quang học",
    "en": "Worksheet 3: Optical equipment"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Dụng cụ",
        "en": "Equipment"
       },
       {
        "vi": "Sử dụng, bảo quản",
        "en": "Use and storage"
       }
      ],
      "hang": [
       [
        {
         "vi": "Màn ảnh (trắng mờ, gắn trụ nhôm)",
         "en": "Screen (white, on an aluminium stand)"
        },
        {
         "vi": "Để nơi khô thoáng, tránh bụi bẩn.",
         "en": "Keep it in a dry place, away from dust."
        }
       ],
       [
        {
         "vi": "Gương phẳng (thuỷ tinh, sắc, nhọn)",
         "en": "Plane mirror (glass, sharp edges)"
        },
        {
         "vi": "Cẩn thận, tránh rơi vỡ.",
         "en": "Handle with care; do not drop it."
        }
       ],
       [
        {
         "vi": "Đèn chiếu sáng (kính tụ quang, vỏ hợp kim nhôm)",
         "en": "Light source (condenser lens, aluminium case)"
        },
        {
         "vi": "Tránh rơi vỡ; để nơi khô thoáng, xa chất cháy nổ.",
         "en": "Do not drop it; keep it dry, away from things that can burn."
        }
       ],
       [
        {
         "vi": "Thấu kính (thuỷ tinh trong khung nhựa)",
         "en": "Lens (glass in a plastic frame)"
        },
        {
         "vi": "Mỏng, dễ vỡ: cất gọn gàng sau khi dùng.",
         "en": "Thin and fragile: put it away carefully after use."
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Điện:** đọc kí hiệu, nhãn thông số. **Nhiệt, thuỷ tinh:** có thể gây cháy nổ, nứt vỡ. **Quang:** dễ mốc, xước, nứt vỡ, dính bụi.",
       "en": "**Electrical:** read the symbols and the rating label. **Heat and glass:** can cause fire or break. **Optical:** can get mouldy, scratched, cracked or dusty."
      }
     ]
    }
   ],
   "giang": [
    [
     "Lenses and mirrors are made of glass. They break easily.",
     "Thấu kính và gương làm bằng thuỷ tinh. Chúng dễ vỡ."
    ],
    [
     "Keep optical equipment dry and clean.",
     "Giữ thiết bị quang khô ráo và sạch sẽ."
    ]
   ],
   "hoiGV": [
    [
     "Why do we keep lenses in a dry place?",
     "Vì sao cất thấu kính ở nơi khô ráo?",
     "To stop mould on the glass (để kính không bị mốc)."
    ]
   ],
   "lenh": [
    [
     "Group 3, please present Worksheet 3.",
     "Nhóm 3 trình bày Phiếu học tập 3."
    ]
   ],
   "tu": [
    [
     "lens",
     "/lenz/",
     "thấu kính"
    ],
    [
     "plane mirror",
     "/pleɪn ˈmɪrə(r)/",
     "gương phẳng"
    ],
    [
     "fragile",
     "/ˈfrædʒaɪl/",
     "dễ vỡ"
    ],
    [
     "mould",
     "/məʊld/",
     "nấm mốc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập 3 (Hình 2.3 SGK: màn ảnh, gương phẳng, đèn chiếu sáng, thấu kính) và slide tổng kết mục I (thiết bị điện; nhiệt và thuỷ tinh; thiết bị quang)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nguy cơ mất an toàn",
    "en": "Period 1 · Activity 2.2. Safety risks"
   },
   "tieu": {
    "vi": "1. Nguy cơ gây nguy hiểm cho người sử dụng (Phiếu 4)",
    "en": "1. Dangers to users (Worksheet 4)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thao tác sai (Hình 2.4 SGK)",
        "en": "Wrong action (textbook Figure 2.4)"
       },
       {
        "vi": "Nguy cơ",
        "en": "Danger"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tay chạm phần kim loại của phích điện",
         "en": "Touching the metal pins of a plug"
        },
        {
         "vi": "Bị điện giật",
         "en": "Electric shock"
        }
       ],
       [
        {
         "vi": "Rút phích điện bằng cách cầm dây, kéo xa phích",
         "en": "Pulling out a plug by its cable"
        },
        {
         "vi": "Đứt dây điện",
         "en": "The cable can break"
        }
       ],
       [
        {
         "vi": "Cầm tay trần vào dây điện bị sờn",
         "en": "Holding a worn cable with bare hands"
        },
        {
         "vi": "Rất dễ bị điện giật",
         "en": "Very easy to get a shock"
        }
       ],
       [
        {
         "vi": "Nhìn trực tiếp vào tia laser",
         "en": "Looking straight into a laser beam"
        },
        {
         "vi": "Hại mắt",
         "en": "Eye damage"
        }
       ],
       [
        {
         "vi": "Đun nước: lửa đèn cồn to, kẹp cốc quá gần đèn",
         "en": "Heating water: big flame, beaker too close to the lamp"
        },
        {
         "vi": "Hư hỏng thiết bị (nứt vỡ cốc), bỏng",
         "en": "Damaged equipment (cracked beaker), burns"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Thao tác nguy hiểm khác: để chất dễ cháy gần mạch điện; không đeo găng tay khi làm thí nghiệm nhiệt độ cao; thổi tắt đèn cồn; để hoá chất lộn xộn; để nước, dung dịch gần thiết bị điện.",
      "en": "Other dangerous actions: flammable things near a circuit; no gloves for high-temperature experiments; blowing out a spirit lamp; untidy chemicals; water or liquids near electrical devices."
     }
    }
   ],
   "giang": [
    [
     "Look at each picture. What is the person doing wrong?",
     "Nhìn từng hình. Người đó làm sai điều gì?"
    ],
    [
     "Never touch the metal part of a plug. Never look into a laser beam.",
     "Không bao giờ chạm vào phần kim loại của phích cắm. Không bao giờ nhìn thẳng vào tia laser."
    ],
    [
     "Pull the plug, not the cable.",
     "Cầm phích cắm để rút, không kéo dây."
    ]
   ],
   "hoiGV": [
    [
     "What is the right way to unplug a device?",
     "Cách rút phích điện đúng là gì?",
     "Hold the plug body and pull it out (cầm thân phích rồi rút)."
    ],
    [
     "Can you name another dangerous action?",
     "Em kể thêm một thao tác nguy hiểm khác được không?",
     "Wet hands on a switch; running in the lab… (tay ướt chạm công tắc; chạy nhảy…)."
    ]
   ],
   "lenh": [
    [
     "Look at the pictures and discuss in pairs.",
     "Quan sát hình và thảo luận theo cặp."
    ]
   ],
   "tu": [
    [
     "electric shock",
     "/ɪˈlektrɪk ʃɒk/",
     "điện giật"
    ],
    [
     "plug",
     "/plʌɡ/",
     "phích cắm"
    ],
    [
     "cable",
     "/ˈkeɪbl/",
     "dây điện"
    ],
    [
     "laser beam",
     "/ˈleɪzə biːm/",
     "tia laser"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, Phiếu học tập 4 (Hình 2.4 SGK) và đáp án 5 hình, cùng slide “Một số thao tác sử dụng thiết bị thí nghiệm khác có thể gây nguy hiểm”. Chiếu Hình 2.4 từ SGK hoặc PowerPoint của thầy."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nguy cơ mất an toàn",
    "en": "Period 1 · Activity 2.2. Safety risks"
   },
   "tieu": {
    "vi": "2. Nguy cơ hỏng thiết bị đo điện (Phiếu 5, 6)",
    "en": "2. Damaging electrical meters (Worksheets 5 and 6)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Phiếu 5.** Ampe kế (Hình 2.5 SGK) có giới hạn đo **3 A**. Nếu đo dòng điện lớn hơn 3 A → ampe kế có thể bị hư hỏng.",
         "en": "**Worksheet 5.** The ammeter (textbook Figure 2.5) has a range of **3 A**. If the current is more than 3 A, the ammeter can be damaged."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Khi dùng thiết bị đo: chọn đúng thang đo, không nhầm lẫn khi thao tác.",
          "en": "When you use a meter: choose the right range and do not mix up the settings."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Chưa biết giá trị hiệu điện thế cần đo, em chọn thang đo nào trước?",
          "en": "You do not know the voltage yet. Which range do you choose first?"
         },
         "chon": [
          {
           "vi": "Thang đo lớn nhất",
           "en": "The largest range"
          },
          {
           "vi": "Thang đo nhỏ nhất",
           "en": "The smallest range"
          },
          {
           "vi": "Thang đo dòng điện",
           "en": "A current range"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Chọn thang lớn nhất để kim (số chỉ) không vượt giới hạn, rồi giảm dần để đọc chính xác hơn.",
          "en": "Start with the largest range so the reading does not go over the limit, then go down for a more accurate reading."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai02/dong-ho-da-nang.svg",
        "w": 800,
        "h": 440,
        "alt": "Đồng hồ đo điện đa năng: núm chọn OFF, DCV, ACV, DCA, Ω; lỗ cắm 10A, COM, VΩmA; 4 bước dùng an toàn",
        "chu": {
         "vi": "Phiếu 6: chọn đại lượng, thang đo và lỗ cắm que đo. DC: một chiều; AC: xoay chiều.",
         "en": "Worksheet 6: choose the quantity, the range and the sockets for the probes. DC: direct current; AC: alternating current."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This ammeter can measure up to three amperes.",
     "Ampe kế này đo được tối đa 3 ampe."
    ],
    [
     "If you are not sure, start with the largest range.",
     "Nếu chưa chắc, hãy bắt đầu với thang đo lớn nhất."
    ],
    [
     "D C means direct current. A C means alternating current.",
     "DC là dòng điện một chiều. AC là dòng điện xoay chiều."
    ]
   ],
   "hoiGV": [
    [
     "What happens if you measure voltage on the current range?",
     "Điều gì xảy ra nếu đo hiệu điện thế ở thang đo dòng điện?",
     "The meter can be damaged, the fuse can blow (đồng hồ có thể hỏng, đứt cầu chì)."
    ],
    [
     "Where do you put the black probe?",
     "Que đo màu đen cắm vào đâu?",
     "Into the COM socket (lỗ COM)."
    ]
   ],
   "lenh": [
    [
     "Show me how you turn the knob.",
     "Em làm mẫu cách vặn núm chọn."
    ]
   ],
   "tu": [
    [
     "ammeter",
     "/ˈæmiːtə(r)/",
     "ampe kế"
    ],
    [
     "multimeter",
     "/ˈmʌltimiːtə(r)/",
     "đồng hồ đo điện đa năng"
    ],
    [
     "range",
     "/reɪndʒ/",
     "thang đo, giới hạn đo"
    ],
    [
     "probe",
     "/prəʊb/",
     "que đo"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập 5 (giới hạn đo của ampe kế là 3 A; vượt giới hạn làm hỏng ampe kế), “2. Nguy cơ hỏng thiết bị đo điện” và Phiếu 6 (đồng hồ đa năng Hình 2.6; DC/AC). Hình đồng hồ tự vẽ theo kiểu thông dụng – vị trí núm có thể khác đồng hồ trong SGK; nếu có đồng hồ thật, cho học sinh cầm và vặn núm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nguy cơ mất an toàn",
    "en": "Period 1 · Activity 2.2. Safety risks"
   },
   "tieu": {
    "vi": "3. Nguy cơ cháy nổ trong phòng thực hành (Phiếu 7)",
    "en": "3. Fire and explosion risks (Worksheet 7)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Để các kẹp điện gần nhau → **chập điện**.",
          "en": "Crocodile clips touching each other → **short circuit**."
         },
         {
          "vi": "Để chất dễ cháy gần mạch điện → tia lửa điện bén vào gây **cháy nổ**.",
          "en": "Flammable materials near a circuit → sparks can start a **fire**."
         },
         {
          "vi": "Không đeo găng tay bảo hộ (chịu nhiệt) khi làm thí nghiệm nhiệt độ cao → **bỏng**.",
          "en": "No heat-resistant gloves in high-temperature experiments → **burns**."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "Tuân thủ quy tắc phòng cháy chữa cháy và an toàn khi dùng hoá chất, chất dễ cháy nổ.",
          "en": "Follow the fire safety rules and the rules for chemicals and flammable materials."
         }
        ]
       },
       {
        "hinh": "vl10-bai02/chap-mach.svg",
        "w": 800,
        "h": 420,
        "alt": "So sánh mạch bình thường (bóng đèn sáng) và mạch bị chập (dây nối tắt hai đầu bóng đèn, dòng điện rất lớn, dây nóng, gây cháy)",
        "chu": {
         "vi": "Chập mạch: dòng điện đi qua dây nối tắt, rất lớn → dây nóng, có thể gây cháy.",
         "en": "Short circuit: the current takes the short wire, becomes very large → the wires get hot and can start a fire."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Thảo luận nhóm:** Chỉ ra những điểm không an toàn trong hình phòng thí nghiệm (PowerPoint):",
         "en": "**Group discussion:** Find the unsafe actions in the laboratory picture (in the slides):"
        }
       },
       {
        "ds": [
         {
          "vi": "Người phụ nữ cầm dây điện sai cách → dễ bị giật khi dây hở.",
          "en": "The woman holds the cable the wrong way → shock if the cable is bare."
         },
         {
          "vi": "Người đàn ông tay ướt cầm dây cắm vào ổ điện → dễ bị điện giật.",
          "en": "The man plugs in a cable with wet hands → electric shock."
         },
         {
          "vi": "Trên bàn có dao, dĩa sắc nhọn → dễ gây thương tích.",
          "en": "Sharp knives and forks on the bench → injuries."
         },
         {
          "vi": "Người đàn ông không đeo kính bảo hộ.",
          "en": "The man is not wearing safety goggles."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Keep crocodile clips apart. If they touch, there is a short circuit.",
     "Giữ các kẹp cá sấu cách xa nhau. Nếu chạm nhau sẽ bị chập mạch."
    ],
    [
     "Never touch electrical things with wet hands.",
     "Không bao giờ chạm vào đồ điện khi tay ướt."
    ]
   ],
   "hoiGV": [
    [
     "Why are wet hands dangerous near electricity?",
     "Vì sao tay ướt nguy hiểm khi gần điện?",
     "Water conducts electricity (nước dẫn điện)."
    ]
   ],
   "lenh": [
    [
     "Find four unsafe things in the picture. You have one minute.",
     "Tìm bốn điểm không an toàn trong hình. Các em có một phút."
    ]
   ],
   "tu": [
    [
     "fire",
     "/ˈfaɪə(r)/",
     "đám cháy, lửa"
    ],
    [
     "flammable",
     "/ˈflæməbl/",
     "dễ cháy"
    ],
    [
     "crocodile clip",
     "/ˈkrɒkədaɪl klɪp/",
     "kẹp cá sấu"
    ],
    [
     "safety goggles",
     "/ˈseɪfti ˈɡɒɡlz/",
     "kính bảo hộ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập 7 (Hình 2.7 SGK), “3. Nguy cơ cháy nổ trong phòng thực hành” và slide “Thảo luận nhóm: chỉ ra những điểm không an toàn…” (4 ý). Chiếu hình từ PowerPoint của thầy."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Nguy cơ mất an toàn",
    "en": "Period 1 · Activity 2.2. Safety risks"
   },
   "tieu": {
    "vi": "Thí nghiệm an toàn trên máy: chập mạch và cách dùng đồng hồ đo điện",
    "en": "Safe experiments on screen: a short circuit and using a multimeter"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bộ lắp mạch điện một chiều (PhET): chập mạch và cầu chì",
          "en": "Circuit Construction Kit: DC (PhET): short circuit and fuse"
         },
         "url": "https://phet.colorado.edu/sims/html/circuit-construction-kit-dc/latest/circuit-construction-kit-dc_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Circuit Construction Kit: DC”; hướng dẫn giáo viên của PhET ghi hình ngọn lửa báo chập mạch hoặc dòng điện rất lớn (trên 15 A)",
         "ds": [
          {
           "vi": "Lắp mạch: pin – dây – bóng đèn – công tắc; đóng công tắc, đèn sáng bình thường.",
           "en": "Build a circuit: battery – wires – bulb – switch. Close the switch: the bulb lights normally."
          },
          {
           "vi": "Dự đoán: nối một dây trực tiếp hai cực của pin thì sao? Thử trên máy (không thử với mạch thật!).",
           "en": "Predict: what happens if one wire joins the two ends of the battery? Try it on screen (never with a real circuit!)."
          },
          {
           "vi": "Quan sát: đèn tắt, xuất hiện ngọn lửa → dòng điện rất lớn, nguy cơ cháy.",
           "en": "Observe: the bulb goes out and a fire appears → a very large current, a fire risk."
          },
          {
           "vi": "Màn hình Lab: mắc thêm cầu chì (fuse) nối tiếp, chập mạch lại → cầu chì đứt, ngắt dòng điện.",
           "en": "On the Lab screen, add a fuse in series and short the circuit again → the fuse blows and stops the current."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Cách đo hiệu điện thế, cường độ dòng điện bằng đồng hồ đa năng (DigiKey)",
          "en": "How to measure voltage and current with a digital multimeter (DigiKey)"
         },
         "yt": "vL2HUHuBrs0",
         "nguon": "YouTube – kênh DigiKey (Another Teaching Moment), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “How to Measure Voltage, Current, and More with a Digital Multimeter (DMM) - Another Teaching Moment”, tác giả DigiKey",
         "ds": [
          {
           "vi": "Trước khi xem: đo hiệu điện thế thì vặn núm sang đâu, cắm que đỏ vào lỗ nào?",
           "en": "Before watching: to measure voltage, where do you turn the knob and which socket takes the red probe?"
          },
          {
           "vi": "Quan sát: đo dòng điện phải chuyển que đỏ sang lỗ đo dòng (A) và mắc đồng hồ nối tiếp; đối chiếu Phiếu 6 và hình đồng hồ ở slide 10.",
           "en": "Watch: to measure current, the red probe moves to the current (A) socket and the meter goes in series; compare with Worksheet 6 and the meter on slide 10."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh, bật phụ đề; dừng lại ở mỗi lần đổi núm và đổi lỗ cắm để hỏi học sinh.",
          "en": "The video is in English; turn on subtitles. Pause each time the knob or the socket changes and ask the class."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Cách đo hiệu điện thế, cường độ dòng điện bằng đồng hồ đa năng (DigiKey)",
          "en": "Góc Lý Tin Real experiments: How to measure voltage and current with a digital multimeter (DigiKey)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/vL2HUHuBrs0",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video vL2HUHuBrs0 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "We must never make a short circuit with real equipment. So we try it on the computer.",
     "Không bao giờ được làm chập mạch với thiết bị thật. Vì vậy ta thử trên máy tính."
    ],
    [
     "Join the two ends of the battery with one wire. What happens to the bulb?",
     "Nối hai cực của pin bằng một dây. Bóng đèn thế nào?"
    ],
    [
     "The current becomes very large, so the wire gets hot and catches fire.",
     "Dòng điện trở nên rất lớn nên dây nóng lên và bốc cháy."
    ],
    [
     "A fuse protects the circuit. It melts and stops the current.",
     "Cầu chì bảo vệ mạch điện. Nó nóng chảy và ngắt dòng điện."
    ]
   ],
   "hoiGV": [
    [
     "Why does the bulb go out in a short circuit?",
     "Vì sao bóng đèn tắt khi chập mạch?",
     "The current goes through the short wire, not through the bulb (dòng điện đi qua dây nối tắt, không qua bóng đèn)."
    ],
    [
     "What does a fuse do?",
     "Cầu chì có tác dụng gì?",
     "It melts and breaks the circuit when the current is too large (nóng chảy, ngắt mạch khi dòng điện quá lớn)."
    ],
    [
     "Which socket does the black probe always go into?",
     "Que đo màu đen luôn cắm vào lỗ nào?",
     "The COM socket (lỗ COM)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Never try this with real equipment.",
     "Không bao giờ thử điều này với thiết bị thật."
    ]
   ],
   "tu": [
    [
     "fuse",
     "/fjuːz/",
     "cầu chì"
    ],
    [
     "in series",
     "/ɪn ˈsɪəriːz/",
     "mắc nối tiếp"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "socket",
     "/ˈsɒkɪt/",
     "lỗ cắm, ổ cắm"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026). Bài an toàn không có thí nghiệm trong SGK; dùng mô phỏng để thấy hậu quả chập mạch mà không gây nguy hiểm (Phiếu 7), và video để minh hoạ Phiếu 5, 6 (chọn đại lượng, thang đo, lỗ cắm). Cần mạng: mô phỏng PhET mở trên slide hoặc tab mới; video bấm “▶ Mở ngay trên slide”. Không có mạng: dùng hình chập mạch ở slide 11 và đồng hồ đa năng thật của phòng thực hành (để ở chế độ OFF, học sinh chỉ vặn núm, cắm que). Thiếu giờ: chỉ làm bước 2–3 của mô phỏng.",
   "them": true
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Quy tắc an toàn trong phòng thực hành",
    "en": "Period 1 · Activity 2.3. Lab safety rules"
   },
   "tieu": {
    "vi": "Các quy tắc an toàn trong phòng thực hành",
    "en": "Safety rules in the laboratory"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đọc kĩ hướng dẫn sử dụng; quan sát chỉ dẫn, kí hiệu trên thiết bị.",
       "en": "Read the instructions; look at the signs and symbols on the equipment."
      },
      {
       "vi": "Kiểm tra cẩn thận thiết bị, dụng cụ trước khi dùng.",
       "en": "Check the equipment carefully before use."
      },
      {
       "vi": "Chỉ làm thí nghiệm khi giáo viên cho phép.",
       "en": "Do experiments only when the teacher allows you."
      },
      {
       "vi": "Tắt công tắc nguồn trước khi cắm hoặc tháo thiết bị điện.",
       "en": "Switch off the power before you plug in or unplug electrical equipment."
      },
      {
       "vi": "Chỉ cắm vào nguồn có hiệu điện thế bằng hiệu điện thế định mức của dụng cụ.",
       "en": "Plug a device only into a supply with the same voltage as its rated voltage."
      },
      {
       "vi": "Bố trí dây điện gọn gàng, không vướng khi qua lại.",
       "en": "Keep cables tidy so nobody trips over them."
      },
      {
       "vi": "Không chạm trực tiếp vật, thiết bị có nhiệt độ cao khi không có dụng cụ bảo hộ.",
       "en": "Do not touch hot objects or equipment without protection."
      },
      {
       "vi": "Không để nước, dung dịch dẫn điện, dễ cháy gần thiết bị điện.",
       "en": "Keep water, conducting liquids and flammable liquids away from electrical devices."
      },
      {
       "vi": "Giữ khoảng cách an toàn khi nung nóng vật, thí nghiệm có vật bắn ra, tia laser.",
       "en": "Keep a safe distance from heating, flying objects and laser beams."
      },
      {
       "vi": "Vệ sinh, sắp xếp gọn gàng thiết bị; bỏ chất thải đúng nơi quy định.",
       "en": "Clean up, put the equipment away tidily and put waste in the right place."
      }
     ],
     "so": true
    },
    {
     "ghiNho": [
      {
       "vi": "Có người bị điện giật: **không dùng tay không kéo** → ngắt nguồn điện hoặc dùng vật cách điện khô tách ra, báo giáo viên, sơ cứu.",
       "en": "If someone gets an electric shock: **do not pull them with bare hands** → switch off the power or use a dry insulating object to move them away, tell the teacher, give first aid."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here are ten safety rules. Let's read them together.",
     "Đây là mười quy tắc an toàn. Cùng đọc nhé."
    ],
    [
     "Rule number three: do experiments only when the teacher allows you.",
     "Quy tắc số ba: chỉ làm thí nghiệm khi giáo viên cho phép."
    ],
    [
     "If someone gets a shock, switch off the power first.",
     "Nếu có người bị điện giật, trước hết phải ngắt nguồn điện."
    ]
   ],
   "hoiGV": [
    [
     "Which rule do you think is the most important? Why?",
     "Theo em quy tắc nào quan trọng nhất? Vì sao?",
     "Free answer (học sinh tự trả lời)."
    ],
    [
     "Why must we switch off the power before changing a circuit?",
     "Vì sao phải tắt nguồn trước khi lắp hoặc tháo mạch?",
     "To avoid electric shock and short circuits (tránh điện giật, chập mạch)."
    ]
   ],
   "lenh": [
    [
     "Read the rules aloud, one student, one rule.",
     "Mỗi bạn đọc to một quy tắc."
    ]
   ],
   "tu": [
    [
     "switch off",
     "/swɪtʃ ɒf/",
     "tắt (công tắc)"
    ],
    [
     "rated voltage",
     "/ˈreɪtɪd ˈvəʊltɪdʒ/",
     "hiệu điện thế định mức"
    ],
    [
     "insulating",
     "/ˈɪnsjuleɪtɪŋ/",
     "cách điện"
    ],
    [
     "first aid",
     "/ˌfɜːst ˈeɪd/",
     "sơ cứu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở · Kĩ thuật: đọc tích cực, đặt câu hỏi. — Theo PowerPoint của thầy, slide “III – Nêu các quy tắc an toàn trong phòng thực hành” (10 quy tắc, giữ nguyên ý). Ghi nhớ về xử lí điện giật lấy theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Quy tắc an toàn trong phòng thực hành",
    "en": "Period 1 · Activity 2.3. Lab safety rules"
   },
   "tieu": {
    "vi": "Biển cảnh báo, kí hiệu và thiết bị bảo hộ",
    "en": "Warning signs, symbols and protective equipment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai02/bien-bao.svg",
        "w": 520,
        "h": 620,
        "alt": "Bốn loại biển báo: cấm, cảnh báo, bắt buộc, chỉ dẫn",
        "chu": {
         "vi": "Biển cấm – cảnh báo – bắt buộc – chỉ dẫn.",
         "en": "Prohibition – warning – mandatory – safe condition signs."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai02/ki-hieu-dien.svg",
        "w": 520,
        "h": 520,
        "alt": "Kí hiệu trên thiết bị điện: cực dương, cực âm, DC, AC, nối đất, điện áp cao",
        "chu": {
         "vi": "Kí hiệu trên thiết bị điện.",
         "en": "Symbols on electrical equipment."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Biển / thiết bị",
           "en": "Sign / equipment"
          },
          {
           "vi": "Ý nghĩa, công dụng",
           "en": "Meaning, use"
          }
         ],
         "hang": [
          [
           {
            "vi": "Biển cảnh báo",
            "en": "Warning signs"
           },
           {
            "vi": "Chất phóng xạ; chất dễ cháy; điện áp cao nguy hiểm chết người; chất độc; chất ăn mòn; chất độc môi trường",
            "en": "Radioactive; flammable; danger – high voltage; toxic; corrosive; harmful to the environment"
           }
          ],
          [
           {
            "vi": "Lối thoát hiểm",
            "en": "Emergency exit"
           },
           {
            "vi": "Chỉ đường thoát khi có sự cố",
            "en": "Shows the way out in an emergency"
           }
          ],
          [
           {
            "vi": "Kính bảo hộ",
            "en": "Safety goggles"
           },
           {
            "vi": "Bảo vệ mắt khỏi hoá chất độc hại",
            "en": "Protect your eyes from harmful chemicals"
           }
          ],
          [
           {
            "vi": "Áo bảo hộ",
            "en": "Lab coat, protective clothing"
           },
           {
            "vi": "Bảo hộ cơ thể, chống hoá chất, chống nước",
            "en": "Protects your body from chemicals and water"
           }
          ],
          [
           {
            "vi": "Găng tay",
            "en": "Gloves"
           },
           {
            "vi": "Chống hoá chất, chống khuẩn",
            "en": "Protect against chemicals and germs"
           }
          ]
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A yellow triangle means danger. A red circle means you must not do something.",
     "Tam giác vàng nghĩa là nguy hiểm. Vòng tròn đỏ nghĩa là cấm làm điều gì đó."
    ],
    [
     "A blue circle means you must do something, for example wear goggles.",
     "Vòng tròn xanh lam nghĩa là bắt buộc, ví dụ phải đeo kính bảo hộ."
    ],
    [
     "A green sign shows the way to safety, like the emergency exit.",
     "Biển xanh lá chỉ dẫn nơi an toàn, như lối thoát hiểm."
    ]
   ],
   "hoiGV": [
    [
     "What does a lightning bolt in a yellow triangle mean?",
     "Tia sét trong tam giác vàng nghĩa là gì?",
     "Danger – high voltage (nguy hiểm, điện áp cao)."
    ],
    [
     "What do D C and the wavy line (~) mean?",
     "DC và dấu sóng (~) nghĩa là gì?",
     "Direct current; alternating current (một chiều; xoay chiều)."
    ]
   ],
   "lenh": [
    [
     "Point to the sign and say its meaning in English.",
     "Chỉ vào biển và nói ý nghĩa bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "warning sign",
     "/ˈwɔːnɪŋ saɪn/",
     "biển cảnh báo"
    ],
    [
     "prohibition sign",
     "/ˌprəʊɪˈbɪʃn saɪn/",
     "biển cấm"
    ],
    [
     "radioactive",
     "/ˌreɪdiəʊˈæktɪv/",
     "phóng xạ"
    ],
    [
     "emergency exit",
     "/ɪˈmɜːdʒənsi ˈeksɪt/",
     "lối thoát hiểm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Thảo luận nhóm: Nêu ý nghĩa của mỗi biển cảnh báo và công dụng của mỗi trang thiết bị bảo hộ” (phóng xạ, dễ cháy, điện áp cao, chất độc, kính bảo hộ, áo bảo hộ, găng tay, chất độc môi trường, lối thoát hiểm, chất ăn mòn). Hai hình chép từ trang bài học về vl10-bai02/ và sửa khi rà soát 13/12/2026 (nhãn song ngữ; biển cấm vẽ rõ ngọn lửa; kí hiệu DC theo chuẩn: nét liền trên nét đứt); chiếu biển báo thật trong PowerPoint của thầy."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "An toàn với thiết bị số, dữ liệu và hệ thống AI trong phòng thực hành",
    "en": "Safety with digital devices, data and AI systems in the lab"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nội dung",
        "en": "Topic"
       },
       {
        "vi": "Việc em làm",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bảo vệ thiết bị, dữ liệu **[4.1.NC1a]**",
         "en": "Protect devices and data **[4.1.NC1a]**"
        },
        {
         "vi": "Để máy tính, cảm biến xa nước, nguồn nhiệt; không cắm USB lạ; lưu dự phòng số liệu đo; đặt mật khẩu, đăng xuất sau khi dùng.",
         "en": "Keep laptops and sensors away from water and heat; don't use unknown USB sticks; back up your data; use a password and log out after use."
        }
       ],
       [
        {
         "vi": "Sức khoẻ **[4.3.NC1a]**",
         "en": "Health **[4.3.NC1a]**"
        },
        {
         "vi": "Ngồi đúng tư thế, nghỉ mắt khi nhìn màn hình lâu; không để sạc, pin quá nóng; dây sạc gọn gàng.",
         "en": "Sit correctly and rest your eyes after long screen time; don't let chargers or batteries overheat; keep charging cables tidy."
        }
       ],
       [
        {
         "vi": "Ứng xử trên mạng **[2.5.NC1a]**",
         "en": "Behaviour online **[2.5.NC1a]**"
        },
        {
         "vi": "Không đăng ảnh, video bạn bị tai nạn khi chưa được đồng ý; kiểm chứng thông tin an toàn trước khi chia sẻ; bình luận lịch sự.",
         "en": "Don't post photos or videos of an accident without permission; check safety information before you share it; comment politely."
        }
       ],
       [
        {
         "vi": "Hệ thống tự động, AI **[NLb, NLa]**",
         "en": "Automatic and AI systems **[NLb, NLa]**"
        },
        {
         "vi": "Luôn có người giám sát, biết vị trí nút dừng khẩn cấp; không tắt chức năng an toàn; camera AI không ghi hình học sinh khi chưa được phép.",
         "en": "A person always supervises and knows where the emergency stop is; never switch off safety functions; AI cameras must not film students without permission."
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một máy đo tự động có AI báo “mọi thứ an toàn” nhưng em ngửi thấy mùi khét từ ổ điện. Em làm gì?",
       "en": "An AI-controlled measuring system says “everything is safe”, but you smell burning from the socket. What do you do?"
      },
      "chon": [
       {
        "vi": "Ngắt nguồn điện và báo ngay giáo viên",
        "en": "Switch off the power and tell the teacher at once"
       },
       {
        "vi": "Tin máy, tiếp tục làm thí nghiệm",
        "en": "Trust the machine and carry on"
       },
       {
        "vi": "Hỏi chatbot xem có sao không rồi mới làm gì",
        "en": "Ask a chatbot first, then decide"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Con người chịu trách nhiệm khi vận hành hệ thống tự động; dấu hiệu nguy hiểm thật luôn được ưu tiên.",
       "en": "People are responsible when they run automatic systems; real danger signs always come first."
      }
     }
    }
   ],
   "giang": [
    [
     "Modern labs use sensors, laptops and even AI. They need safety rules too.",
     "Phòng thí nghiệm hiện đại dùng cảm biến, máy tính, thậm chí AI. Chúng cũng cần quy tắc an toàn."
    ],
    [
     "A machine can be wrong. A person must always be in charge.",
     "Máy có thể sai. Con người luôn phải là người chịu trách nhiệm."
    ]
   ],
   "hoiGV": [
    [
     "Why should we back up our measurement data?",
     "Vì sao phải lưu dự phòng số liệu đo?",
     "The file can be lost or damaged (tệp có thể bị mất, hỏng)."
    ],
    [
     "Is it OK to post a video of a classmate's accident? Why not?",
     "Đăng video tai nạn của bạn lên mạng có được không? Vì sao?",
     "No – it hurts the person and breaks their privacy (không, làm tổn thương bạn và xâm phạm riêng tư)."
    ]
   ],
   "lenh": [
    [
     "Discuss in groups and choose the best answer.",
     "Thảo luận nhóm và chọn đáp án đúng nhất."
    ]
   ],
   "tu": [
    [
     "back up",
     "/bæk ʌp/",
     "sao lưu dự phòng"
    ],
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
    ],
    [
     "emergency stop",
     "/ɪˈmɜːdʒənsi stɒp/",
     "nút dừng khẩn cấp"
    ],
    [
     "supervise",
     "/ˈsuːpəvaɪz/",
     "giám sát"
    ]
   ],
   "meo": "Theo năng lực số 4.1.NC1a, 4.3.NC1a, 2.5.NC1a, mục tiêu tích hợp AI (đạo đức, an toàn khi dùng thiết bị đo thông minh có AI, bảo vệ dữ liệu) và khung 3439 NLb, NLa (Phụ lục I/III). Tình huống “AI báo an toàn” là tình huống giả định do người soạn – không cần mạng. Nếu thiếu giờ: giao học sinh đọc bảng ở nhà, làm câu hỏi trắc nghiệm trên lớp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật – Em xử lí thế nào?",
    "en": "Game: Mystery boxes – What would you do?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Để an toàn khi dùng thiết bị trong phòng thực hành, ta cần lưu ý điều gì?",
         "en": "What should you remember to use lab equipment safely?"
        },
        "dap": {
         "vi": "Đọc kĩ hướng dẫn và kí hiệu trên thiết bị; thực hiện nghiêm túc quy định an toàn trong phòng thực hành.",
         "en": "Read the instructions and symbols on the equipment; follow the lab safety rules seriously."
        }
       },
       {
        "cau": {
         "vi": "Biển hình tam giác vàng có tia sét có ý nghĩa gì?",
         "en": "What does a yellow triangle with a lightning bolt mean?"
        },
        "chon": [
         "Nguy hiểm điện / electrical danger",
         "Lối thoát hiểm / emergency exit",
         "Cấm lửa / no fire",
         "Từ trường mạnh / strong magnetic field"
        ],
        "dung": 0,
        "dap": {
         "vi": "Cảnh báo điện áp cao, nguy hiểm về điện.",
         "en": "Danger – high voltage."
        }
       },
       {
        "cau": {
         "vi": "Bạn em định thổi tắt đèn cồn. Em khuyên bạn thế nào?",
         "en": "Your friend wants to blow out a spirit lamp. What do you say?"
        },
        "dap": {
         "vi": "Không thổi – lửa có thể bùng to hơn; đậy nắp đèn để tắt.",
         "en": "Don't blow – the flame can flare up; put the cap on."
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
         "vi": "Ampe kế có giới hạn đo 3 A. Đo dòng điện 5 A thì sao?",
         "en": "An ammeter has a range of 3 A. What happens if you measure 5 A?"
        },
        "chon": [
         "Ampe kế có thể hỏng / it can be damaged",
         "Kim chỉ 5 A / it reads 5 A",
         "Không sao / nothing happens"
        ],
        "dung": 0,
        "dap": {
         "vi": "Vượt giới hạn đo → ampe kế có thể bị hư hỏng.",
         "en": "Above the range → the ammeter can be damaged."
        }
       },
       {
        "cau": {
         "vi": "Em thấy dây điện của thiết bị bị hở lõi đồng. Em làm gì?",
         "en": "You see a cable with bare copper wire. What do you do?"
        },
        "dap": {
         "vi": "Không dùng thiết bị đó, không chạm vào; báo ngay cho giáo viên.",
         "en": "Don't use or touch it; tell the teacher at once."
        }
       },
       {
        "cau": {
         "vi": "Đang sạc điện thoại để ghi số liệu, có nên vừa sạc vừa dùng gần cốc nước không?",
         "en": "Your phone is charging while you record data. Should you use it next to a glass of water?"
        },
        "chon": [
         "Không / No",
         "Có / Yes"
        ],
        "dung": 0,
        "dap": {
         "vi": "Tránh dùng thiết bị điện khi đang sạc và để xa nước.",
         "en": "Avoid using devices while charging, and keep them away from water."
        }
       },
       {
        "cau": {
         "vi": "Nói bằng tiếng Anh: “Tắt nguồn trước khi tháo mạch.”",
         "en": "Complete in English: “Switch off the power before you …”"
        },
        "dap": {
         "vi": "“Switch off the power before you take the circuit apart.”",
         "en": "“Switch off the power before you take the circuit apart.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each box has a safety situation.",
     "Đến trò hộp quà bí mật! Mỗi hộp là một tình huống an toàn."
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
     "situation",
     "/ˌsɪtʃuˈeɪʃn/",
     "tình huống"
    ],
    [
     "bare wire",
     "/beə ˈwaɪə(r)/",
     "dây hở lõi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: thẻ A, B, C, D (trả lời nhanh). — Hộp 1, 2, 7 lấy theo phần ôn Bài 2 ở đầu PowerPoint Bài 3 của thầy (Câu 1; Câu 2 biển báo; Câu 3 “tránh sử dụng các thiết bị điện khi đang sạc”). Các hộp khác ôn Phiếu 2, 5 và tình huống dây hở (trang bài học). Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”. Rà soát 13/12/2026: còn 4 phút – mở khoảng 5–6 hộp, ưu tiên hộp 2, 3, 5, 6 (biển báo, đèn cồn, ampe kế, dây hở)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: áp phích an toàn",
    "en": "Period 1 · Activity 4. Application: a safety poster"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thiết bị điện: đọc kí hiệu, nhãn thông số; tắt nguồn trước khi lắp, tháo; chọn thang đo lớn nhất trước.",
       "en": "Electrical: read the symbols and labels; switch off before changing a circuit; start with the largest range."
      },
      {
       "vi": "Nhiệt, thuỷ tinh, quang: tránh rơi vỡ, bỏng; đậy nắp để tắt đèn cồn; giữ thiết bị quang khô, sạch.",
       "en": "Heat, glass, optics: avoid breaking and burns; put the cap on a spirit lamp; keep optical parts dry and clean."
      },
      {
       "vi": "Hiểu biển báo, dùng đúng thiết bị bảo hộ; gặp sự cố: ngắt nguồn, báo giáo viên, trung thực báo cáo hỏng hóc.",
       "en": "Know the signs and use protective equipment; in an accident: switch off, tell the teacher, report damage honestly."
      },
      {
       "vi": "Với thiết bị số, AI: bảo vệ dữ liệu, sức khoẻ; con người luôn giám sát và chịu trách nhiệm.",
       "en": "With digital devices and AI: protect data and health; people always supervise and are responsible."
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
       "vi": "Theo nhóm: thiết kế bảng hướng dẫn các quy tắc an toàn tại phòng thí nghiệm Vật lí (song ngữ Anh – Việt, có biển báo), bằng phần mềm thiết kế hoặc trên giấy A3.",
       "en": "In groups: design a bilingual poster of safety rules for the physics lab (with signs), using design software or on A3 paper."
      },
      {
       "vi": "Chia sẻ sản phẩm trong nhóm lớp trực tuyến; góp ý lịch sự, không đăng ảnh có mặt bạn khi chưa được đồng ý. **[2.5.NC1a]**",
       "en": "Share it in the class online group; give polite feedback and don't post photos of classmates without permission. **[2.5.NC1a]**"
      },
      {
       "vi": "Đọc trước Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo; mang máy tính cầm tay.",
       "en": "Read Lesson 3. Practical: calculating measurement errors and recording results; bring a calculator."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Safety first in the lab!",
     "Cùng tổng kết. An toàn là trên hết trong phòng thực hành!"
    ],
    [
     "For homework, design a safety poster in English and Vietnamese.",
     "Về nhà, các em thiết kế áp phích an toàn bằng tiếng Anh và tiếng Việt."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is the first thing to do if someone gets an electric shock?",
     "Việc đầu tiên khi có người bị điện giật là gì?",
     "Switch off the power (ngắt nguồn điện)."
    ],
    [
     "How do you put out a spirit lamp?",
     "Tắt đèn cồn thế nào?",
     "Put the cap on (đậy nắp)."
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
     "poster",
     "/ˈpəʊstə(r)/",
     "áp phích"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint của thầy, slide “Nhiệm vụ về nhà: Thiết kế bảng hướng dẫn các quy tắc an toàn tại phòng thí nghiệm Vật lí”. Thêm yêu cầu song ngữ và ứng xử trên mạng (năng lực số 2.5.NC1a)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: áp phích an toàn",
    "en": "Period 1 · Activity 4. Application: a safety poster"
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
        "electric shock",
        "điện giật"
       ],
       [
        "short circuit",
        "chập mạch"
       ],
       [
        "spirit lamp",
        "đèn cồn"
       ],
       [
        "thermometer",
        "nhiệt kế"
       ],
       [
        "multimeter",
        "đồng hồ đo điện đa năng"
       ],
       [
        "safety goggles",
        "kính bảo hộ"
       ],
       [
        "warning sign",
        "biển cảnh báo"
       ],
       [
        "emergency exit",
        "lối thoát hiểm"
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
     "Can you make a sentence with “electric shock”?",
     "Em đặt câu với “electric shock” được không?",
     "Don't touch the cable with wet hands, or you may get an electric shock."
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
   "meo": "Phần thêm, dùng khi còn giờ hoặc đầu tiết sau (ôn bài cũ). Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo.",
      "en": "See you in Lesson 3. Practical: calculating measurement errors and recording results."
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
