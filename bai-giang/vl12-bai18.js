/* Bài giảng song ngữ – Vật lí 12 – Chương III. Từ trường – Bài 18. Ứng dụng hiện tượng cảm ứng điện từ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 24; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 2.2.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLb.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. Bai 18_ung_dung_ht_tu.pptx" (khởi động sạc không dây + PHT 1 “đã biết – muốn biết”; đặt vấn đề
     truyền tải điện; PHT 2 về máy biến áp (cấu tạo, lõi, nguyên tắc, chứng minh U₁/U₂ = N₁/N₂); PHT 3 về đàn ghi ta điện (6 câu);
     5 câu luyện tập; vận dụng: thiết kế mô hình phanh điện từ).
   - PowerPoint bộ PPTVL 12: "BÀI 18 - ỨNG DỤNG HIỆN TƯỢNG CẢM ỨNG ĐIỆN TỪ (1).pptx" (fileId 1oafYmgiFyVvAR6LWIwhiTk8ccQxj6MRS): kiểm tra
     bài cũ (điền khuyết máy phát, đồ thị i – t); máy biến áp; sạc điện thoại không dây (Hình 18.2, 18.3); đàn ghi ta điện (độ to phụ thuộc
     biên độ dao động, N, S, B); “Một số ứng dụng” (máy phát điện, bếp từ, cảm biến, micro, dòng điện Foucault); trò chơi ô chữ (từ khoá FARADAY).
   - Trang bài học bai/vl12-b18-ung-dung-cam-ung-dien-tu.json; hình dùng lại: ../bai/hinh/vl12-b18-may-bien-ap.svg; hình mới trong vl12-bai18/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - PPTVL 12, phần “Một số ứng dụng” ghi lò vi sóng, chuông điện, loa, máy in laser hoạt động dựa trên cảm ứng điện từ → KHÔNG đúng
     (lò vi sóng: sóng điện từ làm nóng thức ăn; chuông điện: tác dụng từ của nam châm điện; loa điện động: lực từ lên cuộn dây có dòng điện;
     máy in laser: tĩnh điện) → bỏ; dùng ý này làm câu hỏi phân loại ở slide Vận dụng. Bỏ các lí do “âm nhạc” (độ sáng, ít nhiễu…) về dây thép.
   - KGV câu 4 (máy biến áp có các chốt m, n, p, q) mất hình → bỏ. KGV câu 5 tính lại: N₁ = 1 170 vòng (khớp đáp án B).
   - Phụ lục ghi “nhận thức tầm quan trọng của quy tắc an toàn khi sử dụng dòng điện xoay chiều” (nội dung SGK ở Bài 17, mục IV) → nhắc lại
     ngắn ở 1 slide gắn với bếp từ, sạc không dây (theo phụ lục). Dòng điện Foucault, bếp từ, phanh điện từ: theo phụ lục và PPTVL 12.
   - Bài 1 tiết nên phần trò chơi ô chữ, hộp quà được rút gọn; luyện tập thêm giao về nhà.
   - Bỏ tên/số điện thoại tác giả, quảng cáo bản quyền trong các tệp PowerPoint; không dùng video (KGV, PPTVL dùng video ghi ta điện).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm. Liên kết ngoài chỉ có ở khối thiNghiem (slide 12).
   Rà soát 13/12/2026: đối chiếu SGK Bài 18 tr78–80 (CHMĐ tr78; HĐ1, HĐ2 tr78; Câu hỏi tr79, Hình 18.4; HĐ tr80; Câu hỏi tr80), ghi
     nguồn vào meo slide 5, 7–10, 16; tính lại các ví dụ (11 V; 1 000 vòng; N₁ = 1 170 vòng – đúng); sửa hình bep-tu-phanh (kí hiệu vectơ lỗi,
     nhãn chồng mũi tên), ghi-ta-dien (chữ tràn lề); thêm hình la-thep-ghep.svg (slide 7); sửa lệnh “chạm thử mặt kính” thành lời nhắc an toàn;
     thêm slide 12 thí nghiệm (PhET màn hình Transformer + video 0b0V0impJ_E “Faraday's Law Demo: Eddy Pendulum” – kênh Physics Demos, them);
     thêm khbd 8 hoạt động (slide 1–20, 45 phút + 6 phút phần thêm); đánh lại số slide. Thầy xem lại: tên nút màn hình Transformer của PhET; đoạn video cần chiếu.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (7'), HĐ2.1. (33'), HĐ2.2. (18'), HĐ3. (22'), HĐ4. (5'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai18",
 "tomTat": "../#/bai/bai-18-ung-dung-hien-tuong-cam-ung-dien-tu",
 "tieuDe": {
  "vi": "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ",
  "en": "Lesson 18. Applications of electromagnetic induction"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 24 theo kế hoạch giáo dục (slide 6 ô chữ và slide 12 góc thí nghiệm là phần thêm, 3 + 6 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video ở slide 12.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video on slide 12."
    },
    {
     "vi": "Phiếu học tập số 1 (sạc không dây: đã biết – muốn biết), số 2 (máy biến áp, câu 1–5), số 3 (đàn ghi ta điện, câu 1–6).",
     "en": "Worksheet 1 (wireless charging: know – want to know), Worksheet 2 (transformers, questions 1–5), Worksheet 3 (the electric guitar, questions 1–6)."
    },
    {
     "vi": "Vật thật nếu có: một bộ sạc không dây và điện thoại, một máy biến áp học tập (hoặc biến áp nguồn tháo vỏ), một nồi đáy nhiễm từ và một nồi nhôm/thuỷ tinh để so sánh; bộ thẻ “dùng / không dùng cảm ứng điện từ”.",
     "en": "Real objects if available: a wireless charger and a phone, a school transformer (or an opened power adapter), a magnetic-base pot and an aluminium or glass pot; a set of “uses / does not use induction” cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12 Bài 18 tr78–80, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, Lesson 18, pages 78–80; notebook; calculator."
    },
    {
     "vi": "Ôn Bài 16, 17 (từ thông, định luật Faraday, định luật Lenz, dòng điện xoay chiều, an toàn điện); mỗi nhóm một điện thoại có mạng cho hoạt động tìm kiếm.",
     "en": "Review Lessons 16 and 17 (flux, Faraday's law, Lenz's law, AC, electrical safety); one phone with Internet per group for the search task."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; có thể cho nhóm trình bày bằng tiếng Anh (3–5 phút) mô hình phanh điện từ (slide 16) hoặc bài trình chiếu về dòng điện Foucault trong nhiệm vụ về nhà. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic fields chapter; groups can present their eddy-current brake model (slide 16) or their homework slides on eddy currents in English (3–5 minutes). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.18, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "transformer",
     "am": "/trænsˈfɔːmə(r)/",
     "nghia": "máy biến áp",
     "cau": "A transformer consists of two coils with different numbers of turns wound on a closed iron core."
    },
    {
     "tu": "primary coil",
     "am": "/ˈpraɪməri kɔɪl/",
     "nghia": "cuộn sơ cấp",
     "cau": "One of the two coils is connected to an alternating current source and is called the primary coil."
    },
    {
     "tu": "secondary coil",
     "am": "/ˈsekəndri kɔɪl/",
     "nghia": "cuộn thứ cấp",
     "cau": "The second coil, which is connected to the electrical load, is called the secondary coil."
    },
    {
     "tu": "number of turns",
     "am": "/ˈnʌmbər əv tɜːnz/",
     "nghia": "số vòng dây",
     "cau": "The voltage ratio between the primary and secondary coils is equal to the ratio of their numbers of turns."
    },
    {
     "tu": "eddy current",
     "am": "/ˈedi ˈkʌrənt/",
     "nghia": "dòng điện Foucault / dòng điện xoáy",
     "cau": "The iron core is made of silicon steel sheets insulated from each other to reduce energy loss due to eddy currents."
    },
    {
     "tu": "induction coil",
     "am": "/ɪnˈdʌkʃn kɔɪl/",
     "nghia": "cuộn dây cảm ứng",
     "cau": "When the steel string vibrates, it causes a varying magnetic flux through the induction coil."
    },
    {
     "tu": "Faraday's law of induction",
     "am": "/ˈfærədeɪz lɔː əv ɪnˈdʌkʃn/",
     "nghia": "định luật cảm ứng Faraday",
     "cau": "We can apply Faraday's law of induction and Lenz's law to explain how a wireless charger works."
    },
    {
     "tu": "magnetic damping",
     "am": "/mæɡˈnetɪk ˈdæmpɪŋ/",
     "nghia": "giảm chấn từ (hãm dao động bằng dòng điện Foucault)",
     "cau": "Eddy currents have many practical applications, such as in metallurgy and magnetic damping."
    },
    {
     "tu": "electromagnetic braking",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk ˈbreɪkɪŋ/",
     "nghia": "phanh điện từ",
     "cau": "Electromagnetic braking uses eddy currents to slow down moving vehicles smoothly."
    },
    {
     "tu": "induction cooker",
     "am": "/ɪnˈdʌkʃn ˈkʊkə(r)/",
     "nghia": "bếp từ",
     "cau": "An induction cooker relies on the thermal energy produced by large eddy currents in a metal pot."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu tạo, nguyên tắc",
       "en": "Describing structure and how a device works"
      },
      "mau": [
       "A transformer consists of a primary coil and a secondary coil wound on a closed iron core.",
       "The alternating current in the primary coil produces a changing magnetic flux in the core."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, phân loại",
       "en": "Comparing and classifying"
      },
      "mau": [
       "This is a step-up transformer because the secondary coil has more turns than the primary coil.",
       "A microwave oven does not use electromagnetic induction; it uses electromagnetic waves."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân – kết quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "The plate stops quickly because the eddy currents produce a force that opposes its motion.",
       "The core is laminated so that the eddy currents are smaller and less energy is lost."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The secondary voltage is … volts.",
       "The secondary coil needs … turns."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu học tập số 2 (máy biến áp), trả lời câu hỏi về đàn ghi ta điện, giải thích vì sao không dùng nồi thuỷ tinh trên bếp từ, xếp thẻ thiết bị và nêu lí do chọn nguồn tin cậy.",
     "en": "Ss produce English sentences when they present Worksheet 2 (transformers), answer the electric-guitar questions, explain why a glass pot cannot be used on an induction cooker, sort the device cards and give reasons for choosing reliable sources."
    }
   },
   "c4": {
    "content": {
     "vi": "Máy biến áp: cấu tạo, nguyên tắc, U₁/U₂ = N₁/N₂, máy tăng áp – hạ áp; sạc không dây; đàn ghi ta điện; dòng điện Foucault: bếp từ, phanh điện từ, giảm chấn từ, lõi ghép lá thép; an toàn điện.",
     "en": "Transformers: structure, principle, U₁/U₂ = N₁/N₂, step-up and step-down; wireless chargers; the electric guitar; eddy currents: induction cookers, electromagnetic braking, magnetic damping, laminated cores; electrical safety."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thiết bị, so sánh, phân loại, giải thích nguyên nhân – kết quả và nêu kết quả tính có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to describe devices, compare and classify, explain cause and effect and give results with units."
    },
    "cognition": {
     "vi": "Chứng minh U₁/U₂ = N₁/N₂ từ định luật Faraday; giải thích chuỗi hoạt động của đàn ghi ta điện; dự đoán – quan sát – giải thích con lắc dòng Foucault; phân loại thiết bị; đánh giá độ tin cậy của nguồn tin.",
     "en": "Derive U₁/U₂ = N₁/N₂ from Faraday's law; explain the chain of how an electric guitar works; predict, observe and explain the eddy-current pendulum; classify devices; judge how reliable a source is."
    },
    "culture": {
     "vi": "Đường dây 500 kV Bắc – Nam và trạm biến áp gần nhà; bếp từ, sạc không dây trong gia đình Việt Nam; an toàn điện và quyền riêng tư với công tơ điện tử.",
     "en": "Vietnam's 500 kV North–South power line and local substations; induction cookers and wireless chargers in Vietnamese homes; electrical safety and privacy with smart meters."
    }
   },
   "phieu": {
    "tomTat": [
     "A transformer changes the voltage of an alternating current by electromagnetic induction. For an ideal transformer, the r.m.s. voltages and the numbers of turns of the primary and secondary coils are related by U₁/U₂ = N₁/N₂. If N₂ > N₁ it is a step-up transformer; if N₂ < N₁ it is a step-down transformer. A transformer does not work with a steady (direct) current.",
     "Eddy currents are induced currents that circulate inside a solid conductor when it is in a changing magnetic field. They are useful in electromagnetic braking, magnetic damping and induction heating (induction cookers), but they cause unwanted thermal energy loss in transformers, which is reduced by using laminated cores (thin insulated steel sheets)."
    ],
    "viDu": {
     "de": "A step-down transformer connected to the 220 V a.c. mains supply is used to charge a small electronic device that needs an operating voltage of 11 V. The primary coil has 1000 turns. Find the number of turns needed in the secondary coil. Assume the transformer is ideal (100% efficient).",
     "buoc": [
      "Step 1 – Identify the known values: U₁ = 220 V, U₂ = 11 V, N₁ = 1000.",
      "Step 2 – Write the formula for an ideal transformer: U₁/U₂ = N₁/N₂, so N₂ = N₁ × U₂/U₁.",
      "Step 3 – Substitute and conclude: N₂ = 1000 × 11/220 = 50. The secondary coil needs 50 turns."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A transformer does not work when its primary coil is connected to a battery because",
      "chon": [
       "the iron core is made of thin sheets.",
       "the magnetic flux through the secondary coil does not change.",
       "the primary coil has too many turns.",
       "the battery voltage is too low."
      ],
      "dung": 1,
      "dap": "B. A steady current gives a steady flux, so no e.m.f. is induced in the secondary coil."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "primary coil",
        "cuộn sơ cấp"
       ],
       [
        "secondary coil",
        "cuộn thứ cấp"
       ],
       [
        "eddy current",
        "dòng điện Foucault / dòng điện xoáy"
       ],
       [
        "electromagnetic braking",
        "phanh điện từ"
       ]
      ],
      "dap": "1 – cuộn sơ cấp; 2 – cuộn thứ cấp; 3 – dòng điện Foucault / dòng điện xoáy; 4 – phanh điện từ."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In a ______ transformer, the secondary coil has more turns than the primary coil. A transformer works only with ______ current. Its core is made of thin insulated sheets to reduce ______ currents.",
      "dap": "step-up; alternating; eddy."
     },
     {
      "loai": "tinh",
      "de": "A step-up transformer at a power station has 500 turns in its primary coil and 25 000 turns in its secondary coil. The primary voltage is 10 kV. Calculate the secondary voltage (assume an ideal transformer).",
      "dap": "U₂ = U₁ × N₂/N₁ = 10 000 × 25 000/500 = 500 000 V = 500 kV."
     },
     {
      "loai": "tinh",
      "de": "A step-down transformer near a residential area lowers the voltage from 22 kV to 220 V. Its secondary coil has 400 turns. Calculate the number of turns in the primary coil (assume an ideal transformer).",
      "dap": "N₁ = N₂ × U₁/U₂ = 400 × 22 000/220 = 40 000 turns."
     },
     {
      "loai": "dungSai",
      "de": "An ideal transformer has 2200 turns in the primary coil and 120 turns in the secondary coil. The primary coil is connected to a 220 V a.c. supply.",
      "y": [
       {
        "en": "It is a step-down transformer.",
        "dung": true
       },
       {
        "en": "The secondary voltage is 12 V.",
        "dung": true
       },
       {
        "en": "If the primary coil is connected to a 12 V battery instead, the secondary voltage is about 0.65 V.",
        "dung": false
       },
       {
        "en": "When a 6.0 Ω resistor is connected to the secondary coil, the current in it is 2.0 A.",
        "dung": true
       }
      ],
      "dap": "a True: N₂ < N₁. b True: U₂ = 220 × 120/2200 = 12 V. c False: a battery gives a steady current, the flux does not change, so U₂ = 0. d True: I₂ = U₂/R = 12/6.0 = 2.0 A."
     },
     {
      "loai": "giaiThich",
      "de": "Using the ideas of magnetic fields and electromagnetic induction, briefly explain how plucking a steel string on an electric guitar produces an electrical signal in the induction (pickup) coil. Why must the string be made of a magnetic material such as steel?",
      "dap": "The permanent magnet in the pickup magnetises the steel string. When the string vibrates, the magnetic flux through the induction coil changes periodically, so an alternating e.m.f. with the same frequency as the string is induced (Faraday's law). The signal is amplified and sent to a loudspeaker. The string must be magnetic so that it can be magnetised; a nylon or copper string would not change the flux through the coil."
     },
     {
      "loai": "giaiThich",
      "de": "In a demonstration, a solid copper plate swings like a pendulum between the poles of a strong permanent magnet. It slows down and stops very quickly. When it is replaced by a copper plate with deep vertical slots, it swings for much longer. Explain this using eddy currents.",
      "dap": "As the solid plate moves through the field, the flux through parts of it changes, so large eddy currents are induced in it. By Lenz's law, these currents produce forces that oppose the motion (magnetic damping), so the plate stops quickly and its kinetic energy becomes thermal energy. The slots break the paths of the eddy currents, so the currents and the opposing force are much smaller and the plate swings for longer."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 18 (Lesson 12.18), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (câu 4, 7, 8); thêm câu chọn đáp án, nối cột, điền khuyết, câu máy hạ áp 22 kV → 220 V và câu Đúng/Sai. Đã chỉnh câu 4: tài liệu cho máy tăng áp truyền tải có điện áp sơ cấp 120 V (không sát thực tế, máy phát ở nhà máy điện cỡ 10–20 kV) → đổi thành 10 kV, đáp số 500 kV (đúng cấp điện áp đường dây 500 kV Bắc – Nam). Đã tính lại mọi đáp số (50 vòng; 500 kV; 40 000 vòng; 12 V; 2,0 A)."
   },
   "docCongThuc": [
    [
     "U₁/U₂ = N₁/N₂",
     "U one over U two equals N one over N two",
     "For an ideal transformer, the ratio of the voltages equals the ratio of the numbers of turns."
    ],
    [
     "N₂ > N₁",
     "N two is greater than N one",
     "The secondary coil has more turns: a step-up transformer (N₂ < N₁: a step-down transformer)."
    ],
    [
     "e = −N·ΔΦ/Δt",
     "e equals minus N delta phi over delta t",
     "Faraday's law of induction: the e.m.f. in each coil is proportional to its number of turns and to the rate of change of flux."
    ],
    [
     "500 kV",
     "five hundred kilovolts",
     "The voltage of the North–South transmission line in Vietnam."
    ],
    [
     "220 V, 50 Hz",
     "two hundred and twenty volts, fifty hertz",
     "The r.m.s. voltage and the frequency of the mains supply in Vietnam."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả đúng cấu tạo, nguyên tắc của máy biến áp; vận dụng đúng U₁/U₂ = N₁/N₂, phân biệt máy tăng áp, hạ áp.",
      "en": "Describes the structure and principle of a transformer correctly; uses U₁/U₂ = N₁/N₂ correctly and tells step-up from step-down."
     },
     {
      "vi": "Giải thích được sạc không dây, đàn ghi ta điện, bếp từ, phanh điện từ bằng cảm ứng điện từ và dòng điện Foucault.",
      "en": "Explains wireless chargers, electric guitars, induction cookers and electromagnetic braking with electromagnetic induction and eddy currents."
     },
     {
      "vi": "Nêu được quy tắc an toàn điện và phân biệt được thiết bị dùng / không dùng cảm ứng điện từ.",
      "en": "States the electrical safety rules and tells devices that use induction from those that do not."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: transformer, primary coil, secondary coil, eddy current, induction cooker, electromagnetic braking.",
      "en": "Uses the key words correctly: transformer, primary coil, secondary coil, eddy current, induction cooker, electromagnetic braking."
     },
     {
      "vi": "Đọc đúng công thức “U one over U two equals N one over N two”, giải thích nguyên nhân – kết quả bằng câu theo mẫu “… because …, so …”.",
      "en": "Reads “U one over U two equals N one over N two” correctly and explains cause and effect with the frame “… because …, so …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức máy biến áp lí tưởng và đọc bằng tiếng Anh.",
      "en": "Write the formula for an ideal transformer and say it in English."
     },
     {
      "vi": "Vì sao không dùng nồi thuỷ tinh trên bếp từ được?",
      "en": "Why can't a glass pot be used on an induction cooker?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: primary coil, eddy current, electromagnetic braking.",
      "en": "Write the Vietnamese meaning of: primary coil, eddy current, electromagnetic braking."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Vì sao sạc được điện thoại mà không cần cắm dây? (7 phút)",
     "en": "Activity 1. Warm-up: how can a phone charge without a cable? (7 min)"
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
     "vi": "Nêu được mục tiêu bài; gợi nhớ từ thông, cảm ứng điện từ (Bài 16); đặt vấn đề: sạc không dây truyền điện dựa trên hiện tượng nào (câu hỏi mở đầu SGK tr78).",
     "en": "Know the objectives; recall flux and electromagnetic induction; ask what phenomenon a wireless charger uses (textbook opening question, page 78)."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số và AI; Phiếu học tập số 1 (đã biết – muốn biết); ô chữ 7 hàng, từ khoá FARADAY.",
     "en": "Objectives; the digital skills and AI table; Worksheet 1; a 7-row crossword with the keyword FARADAY."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 1 của nhóm; các từ FLUX, TRANSFORMER, COPPER, TESLA, INDUCTION, MAGNET, EDDY và từ khoá FARADAY; dự đoán ban đầu về sạc không dây.",
     "en": "Each group's Worksheet 1; the crossword answers and the keyword FARADAY; a first guess about wireless chargers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, đọc lướt mục tiêu và bảng năng lực số – AI (slide 1–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). Slide 5: cho học sinh xem một sạc không dây (vật thật hoặc hình), hỏi “How does the energy get into the phone?”, giao Phiếu học tập số 1 theo nhóm 4 trong 2 phút. Slide 6 (phần thêm, nếu lớp làm nhanh): chia lớp 4 đội chơi ô chữ, trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
      "en": "T greets the class and quickly introduces the lesson, the objectives, digital skills and AI (slides 1–3, 2 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). Slide 5: T shows a wireless charger (a real one or a picture), asks “How does the energy get into the phone?” and gives Worksheet 1 to groups of four for 2 minutes. Slide 6 (optional, if the class is quick): 4 teams play the crossword; an answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Good morning, class. Today we learn about applications of electromagnetic induction.",
        "Chào cả lớp. Hôm nay chúng ta học các ứng dụng của hiện tượng cảm ứng điện từ."
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "How does the energy get into the phone?",
        "Năng lượng vào điện thoại bằng cách nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm ghi điều đã biết, điều muốn biết về sạc không dây, trả lời câu “Does it work with a direct current?” bằng dự đoán. Nếu chơi ô chữ: các đội chọn hàng, thảo luận 15 giây, đánh vần từ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the groups write what they know and what they want to know about wireless charging and guess the answer to “Does it work with a direct current?”. If the crossword is played, the teams choose rows, discuss for 15 seconds and spell the words in English.",
      "noi": [
       [
        "Listen and repeat: transformer, eddy current, magnetic damping.",
        "Nghe và nhắc lại: transformer, eddy current, magnetic damping."
       ],
       [
        "Fill in worksheet one in two minutes.",
        "Điền phiếu học tập số 1 trong hai phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 1–2 nhóm đọc phiếu; GV ghi các câu hỏi “muốn biết” lên góc bảng. Nếu chơi ô chữ: đội trả lời đúng được mở hàng, cộng điểm; đội đoán đúng FARADAY được thưởng.",
      "en": "1–2 group representatives read their worksheets; T writes the “want to know” questions in the corner of the board. If the crossword is played, a correct answer opens the row and scores points; the team that guesses FARADAY gets a bonus.",
      "noi": [
       [
        "What do you want to know about wireless chargers?",
        "Các em muốn biết gì về sạc không dây?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: sạc không dây, máy biến áp, đàn ghi ta điện, bếp từ đều dựa trên hiện tượng cảm ứng điện từ do Faraday phát hiện. Giữ phiếu số 1 để quay lại ở slide 18.",
      "en": "T concludes: wireless chargers, transformers, electric guitars and induction cookers all work by electromagnetic induction, discovered by Faraday. Ss keep Worksheet 1 to return to it on slide 18.",
      "noi": [
       [
        "All these devices work by electromagnetic induction. Keep your worksheet – we will come back to it.",
        "Mọi thiết bị này đều dựa trên cảm ứng điện từ. Giữ phiếu lại – lát nữa ta quay lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Mô tả cấu tạo và giải thích hoạt động của máy biến áp (33 phút)",
     "en": "Activity 2.1. Structure and working of a transformer (33 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 33,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm, nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method, problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Mô tả được cấu tạo máy biến áp; giải thích được vì sao có điện áp u₂ ở cuộn thứ cấp (HĐ2 tr78); chứng minh được U₁/U₂ = N₁/N₂ từ định luật Faraday (HĐ1 tr78); phân biệt máy tăng áp, hạ áp; giải thích sạc không dây.",
     "en": "Describe a transformer; explain why there is a voltage u₂ across the secondary coil; derive U₁/U₂ = N₁/N₂ from Faraday's law; tell step-up from step-down; explain a wireless charger."
    },
    "noiDung": {
     "vi": "Lõi kín ghép lá thép mỏng cách điện, cuộn sơ cấp, thứ cấp; sơ đồ nguyên tắc; e₁/e₂ = N₁/N₂, U₁/U₂ = N₁/N₂; ví dụ 220 V → 11 V; câu hỏi nhanh 1 000 vòng; truyền tải điện; sạc không dây như máy biến áp không có lõi chung (Hình 18.2, 18.3).",
     "en": "A closed laminated core, primary and secondary coils; how it works; e₁/e₂ = N₁/N₂ and U₁/U₂ = N₁/N₂; example 220 V → 11 V; quick question 1 000 turns; power transmission; a wireless charger as a transformer without a shared core."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 2 (câu 1–5) hoàn chỉnh; chứng minh công thức trong vở; đáp số U₂ = 11 V, N₁ = 1 000 vòng; câu trả lời cho câu hỏi khởi động (sạc không dây dựa trên cảm ứng điện từ, cần dòng xoay chiều).",
     "en": "Completed Worksheet 2 (questions 1–5); the derivation in notebooks; answers U₂ = 11 V and N₁ = 1 000 turns; the answer to the warm-up question."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV đặt vấn đề truyền tải điện đi xa cần thay đổi điện áp; chiếu Hình máy biến áp và hình lõi lá thép (slide 7), giao nhóm làm Phiếu học tập số 2 câu 1–4 trong 3 phút: “Work in groups and complete worksheet two, questions one to four.” Slide 8: giao câu 5 – chứng minh công thức từ e = −NΔΦ/Δt, rồi câu hỏi nhanh. Slide 9: “Check your answer in worksheet one.”",
      "en": "T raises the problem that sending electricity over long distances needs a change of voltage; T shows the transformer figure and the laminated core (slide 7) and asks the groups to do questions 1–4 of Worksheet 2 in 3 minutes: “Work in groups and complete worksheet two, questions one to four.” Slide 8: T gives question 5 – derive the formula from e = −NΔΦ/Δt – then the quick question. Slide 9: “Check your answer in worksheet one.”",
      "noi": [
       [
        "Work in groups and complete worksheet two, questions one to four.",
        "Làm việc nhóm, hoàn thành phiếu học tập số 2, câu 1 đến 4."
       ],
       [
        "Why is the core made of thin sheets?",
        "Vì sao lõi được ghép bằng các lá thép mỏng?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK tr78, quan sát hình, điền phiếu; cá nhân chứng minh công thức (gợi ý: từ thông qua mỗi vòng của hai cuộn như nhau), tính ví dụ và chọn đáp án câu hỏi nhanh; quan sát sơ đồ sạc không dây, đối chiếu với phiếu số 1. GV đi quanh lớp, hỏi “Why is the core made of thin sheets?”.",
      "en": "The groups read p. 78, look at the figures and fill in the worksheet; individually, Ss derive the formula (hint: the flux through each turn of the two coils is the same), solve the example and answer the quick question; they look at the wireless-charger diagram and compare it with Worksheet 1. T walks around and asks “Why is the core made of thin sheets?”.",
      "noi": [
       [
        "Hint: the flux through each turn is the same in both coils.",
        "Gợi ý: từ thông qua mỗi vòng của hai cuộn là như nhau."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện một nhóm trình bày cấu tạo và nguyên tắc; một học sinh lên bảng chứng minh U₁/U₂ = N₁/N₂; lớp giơ tay chọn đáp án; học sinh trả lời bằng tiếng Anh ngắn “A step-down transformer”, “Electromagnetic induction”.",
      "en": "A group representative presents the structure and how a transformer works; one student derives U₁/U₂ = N₁/N₂ on the board; the class shows hands to choose the answer; Ss answer in short English phrases: “A step-down transformer”, “Electromagnetic induction”.",
      "noi": [
       [
        "Is this a step-up or a step-down transformer? How do you know?",
        "Đây là máy tăng áp hay hạ áp? Làm sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: máy biến áp hoạt động dựa trên cảm ứng điện từ, chỉ hoạt động với dòng xoay chiều; U₁/U₂ = N₁/N₂ (điện áp hiệu dụng, máy lí tưởng); N₂ > N₁ tăng áp, N₂ < N₁ hạ áp; sạc không dây: cuộn trong đế (sơ cấp) – cuộn trong điện thoại (thứ cấp), phải đặt sát, thẳng nhau. Học sinh ghi phần Ghi nhớ.",
      "en": "T concludes: a transformer works by electromagnetic induction and only with AC; U₁/U₂ = N₁/N₂ (r.m.s. voltages, ideal transformer); N₂ > N₁ is step-up, N₂ < N₁ is step-down; in a wireless charger, the coil in the pad is the primary coil and the coil in the phone is the secondary coil, so they must be close and lined up. Ss copy the key points.",
      "noi": [
       [
        "U one over U two equals N one over N two.",
        "U₁ chia U₂ bằng N₁ chia N₂."
       ],
       [
        "A transformer works only with alternating current.",
        "Máy biến áp chỉ hoạt động với dòng điện xoay chiều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Giải thích hoạt động của đàn ghi-ta điện và tác dụng của dòng điện Foucault (18 phút)",
     "en": "Activity 2.2. The electric guitar and eddy currents (18 min)"
    },
    "slide": [
     10,
     14
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Giải thích được nguyên tắc hoạt động của đàn ghi ta điện; trả lời được câu hỏi tr79 (Hình 18.4) và ba câu hoạt động tr80. Giải thích được bếp từ, phanh từ tính và vì sao lõi máy biến áp ghép lá thép mỏng (yêu cầu cần đạt Phụ lục I); kiểm chứng máy biến áp chỉ hoạt động với dòng xoay chiều. Nhận thức được tầm quan trọng của quy tắc an toàn khi dùng dòng điện xoay chiều; tìm kiếm, lọc thông tin tin cậy (1.1.NC1b); phân tích vai trò của hệ thống quản lí năng lượng có AI (NLa) và đạo đức dữ liệu điện (NLb).",
     "en": "Explain how an electric guitar works; answer the textbook questions on pages 79 and 80. Explain induction cookers, eddy-current brakes and laminated cores; check that a transformer works only with AC. Understand AC safety rules; search for and filter reliable information; analyse AI energy-management systems and data ethics in smart grids."
    },
    "noiDung": {
     "vi": "Dây thép bị từ hoá, cuộn cảm ứng quanh nam châm vĩnh cửu; dây dao động → từ thông biến thiên → dòng cảm ứng cùng tần số → máy tăng âm → loa; vì sao dây bằng thép, không cần hộp cộng hưởng, gảy mạnh thì to hơn (|e| = |ΔΦ/Δt|). Định nghĩa dòng điện Foucault; bếp từ (dòng xoay chiều tần số cao, đáy nồi nhiễm từ nóng lên); phanh điện từ (định luật Lenz); bảng có lợi – có hại; mô phỏng PhET màn hình Transformer; video con lắc tấm nhôm qua nam châm. Bốn quy tắc an toàn gắn với bếp từ, sạc, trạm biến áp; tìm kiếm bằng từ khoá tiếng Anh, đối chiếu 2 nguồn; bếp từ, trạm biến áp thông minh; dữ liệu công tơ điện tử và quyền riêng tư.",
     "en": "The magnetised steel string and the pickup coil around a permanent magnet; vibration → changing flux → an induced current at the same frequency → amplifier → loudspeaker; why steel strings, why no sound box, why plucking harder is louder. Eddy currents; the induction cooker; the eddy-current brake (Lenz's law); useful and harmful effects; the PhET Transformer screen; a video of an aluminium pendulum through a magnet. Four safety rules for cookers, chargers and substations; English keyword search and two sources; smart cookers and substations; smart-meter data and privacy."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 3 (câu 4–6) có câu trả lời đúng; sơ đồ chuỗi hoạt động của đàn trong vở. Bảng có lợi – có hại trong vở; câu trả lời “nồi thuỷ tinh không dùng được vì không dẫn điện”; dự đoán và kết luận ghi lại khi xem mô phỏng, video. Hai nguồn tin cậy mỗi nhóm ghi lại kèm lí do; câu trả lời về dữ liệu điện từng giờ và lợi ích của lưới điện thông minh.",
     "en": "Worksheet 3 (questions 4–6) answered correctly; the chain of how the guitar works in notebooks. The useful/harmful table in notebooks; the answer about glass pots; predictions and conclusions from the simulation and the video. Two trusted sources per group with reasons; answers about hourly electricity data and smart-grid benefits."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “An electric guitar has no sound box. So how do we hear it?”; chiếu hình cuộn cảm ứng dưới dây đàn (slide 10); giao cặp đôi trả lời Phiếu học tập số 3 câu 4–6 trong 2 phút. GV nêu định nghĩa dòng điện Foucault, chiếu hình bếp từ và phanh điện từ (slide 11), hỏi “Why can't we use a glass pot on an induction cooker?”. Slide 12 (phần thêm, 6 phút, cần mạng): yêu cầu học sinh ghi dự đoán trước – “Make a prediction first. Write it down.” – rồi GV chạy mô phỏng (pin → nguồn xoay chiều, đổi số vòng, kéo xa hai cuộn) và chiếu video. GV chiếu slide 13, hỏi “Why is a metal spoon on a working induction hob dangerous?”; slide 14: giao nhóm tìm kiếm 2 phút với từ khoá gợi ý, rồi thảo luận câu hỏi “Who should see this data?” – “Write two sources you trust and say why.”",
      "en": "T asks “An electric guitar has no sound box. So how do we hear it?”; T shows the induction (pickup) coil under the strings (slide 10) and asks pairs to answer questions 4–6 of Worksheet 3 in 2 minutes. T defines eddy currents and shows the induction cooker and the electromagnetic brake (slide 11), asking “Why can't we use a glass pot on an induction cooker?”. Slide 12 (optional, 6 minutes, needs Internet): T asks Ss to write a prediction first – “Make a prediction first. Write it down.” – then runs the simulation (battery → AC source, change the number of turns, move the coils apart) and plays the video. T shows slide 13 and asks “Why is a metal spoon on a working induction hob dangerous?”; slide 14: T asks the groups to search for 2 minutes with the suggested keywords, then discuss “Who should see this data?” – “Write two sources you trust and say why.”",
      "noi": [
       [
        "An electric guitar has no sound box. So how do we hear it?",
        "Đàn ghi ta điện không có hộp cộng hưởng. Vậy sao ta nghe được?"
       ],
       [
        "Why can't we use a glass pot on an induction cooker?",
        "Vì sao không dùng nồi thuỷ tinh trên bếp từ được?"
       ],
       [
        "Make a prediction first. Write it down.",
        "Dự đoán trước. Ghi lại."
       ],
       [
        "Why is a metal spoon on a working induction hob dangerous?",
        "Vì sao để thìa kim loại trên bếp từ đang bật lại nguy hiểm?"
       ],
       [
        "Write two sources you trust and say why.",
        "Ghi hai nguồn em tin cậy và nói lí do."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK tr79–80, quan sát hình, thảo luận cặp; dùng công thức e = −NΔΦ/Δt để giải thích độ to. Học sinh quan sát hình, đọc bảng, thảo luận cặp các câu hỏi; ghi dự đoán (đèn có sáng với pin để yên không? tấm nhôm dừng nhanh hay chậm?), quan sát mô phỏng và video, so sánh với dự đoán. Học sinh đọc các quy tắc, liên hệ thực tế ở nhà; nhóm dùng điện thoại tìm kiếm, chọn trang của trường đại học, nhà sản xuất, tổ chức khoa học; thảo luận tình huống dữ liệu công tơ điện tử. Lớp không có mạng: GV đọc tình huống, học sinh thảo luận.",
      "en": "Ss read pp. 79–80, look at the figure and discuss in pairs; they use e = −NΔΦ/Δt to explain the loudness. Ss look at the figures, read the table and discuss the questions in pairs; they write predictions (Does the bulb light with a steady battery? Does the aluminium plate stop quickly or slowly?), watch the simulation and the video and compare with their predictions. Ss read the rules and link them to their homes; the groups search on their phones and choose sites of universities, manufacturers or science organisations; they discuss the smart-meter data situation. Classes without Internet: T reads the situation and Ss discuss.",
      "noi": [
       [
        "Discuss with your partner, then share with the class.",
        "Thảo luận với bạn, rồi chia sẻ với cả lớp."
       ],
       [
        "Does the bulb light when the battery is steady?",
        "Đèn có sáng khi dùng pin để yên không?"
       ],
       [
        "You have two minutes to search. Choose reliable websites.",
        "Các em có hai phút tìm kiếm. Chọn trang tin cậy."
       ]
      ]
     },
     "baoCao": {
      "vi": "Ba cặp lần lượt trả lời ba câu (dây thép – từ hoá được; âm phát ra từ loa; gảy mạnh – biên độ lớn – |e| lớn); lớp bổ sung. Học sinh trả lời: thuỷ tinh không dẫn điện nên không có dòng Foucault; lõi lá mỏng cản đường đi của dòng Foucault; đèn chỉ sáng khi từ thông biến thiên; tấm nhôm dừng nhanh do lực cản theo định luật Lenz. Một nhóm đọc hai nguồn và lí do tin cậy; một nhóm nêu điều người lạ có thể biết từ dữ liệu điện (giờ ngủ, lúc vắng nhà) và điều kiện cần có (được biết, đồng ý, bảo mật, đúng mục đích).",
      "en": "Three pairs answer the three questions in turn (steel strings can be magnetised; the sound comes from the loudspeaker; plucking harder gives a larger amplitude and a larger |e|); the class adds to the answers. Ss answer: glass does not conduct electricity, so there are no eddy currents; a laminated core blocks the paths of eddy currents; the bulb lights only when the flux changes; the aluminium plate stops quickly because of the opposing force from Lenz's law (magnetic damping). One group reads its two sources and why they are reliable; another group says what a stranger could learn from electricity data (sleeping times, when the house is empty) and the conditions needed (informed, consent, security, the right purpose).",
      "noi": [
       [
        "The string must be made of steel because it can be magnetised.",
        "Dây đàn phải bằng thép vì nó bị từ hoá được."
       ],
       [
        "Glass is an insulator, so no eddy currents are induced in it.",
        "Thuỷ tinh là chất cách điện nên không có dòng Foucault trong đó."
       ],
       [
        "Who should see this data? Why?",
        "Ai được xem dữ liệu này? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt chuỗi: dây thép bị từ hoá dao động → từ thông qua cuộn cảm ứng biến thiên tuần hoàn → dòng điện cảm ứng cùng tần số → máy tăng âm → loa. Nếu có đàn ghi ta điện thật, gảy thử cho lớp nghe. GV chốt: dòng điện Foucault có lợi (bếp từ, lò cảm ứng, phanh điện từ, giảm chấn từ) và có hại (nóng lõi máy, hao phí) – hạn chế bằng lõi ghép lá thép mỏng cách điện. Nhắc an toàn: không chạm mặt kính ngay sau khi nấu. Thiếu giờ hoặc không có mạng: bỏ slide 12. GV chốt: an toàn điện là trên hết; AI và lưới điện thông minh giúp giảm hao phí, nhưng phải tôn trọng quyền riêng tư; không phải bếp từ nào có cảm biến tự động cũng là AI. Giao làm áp phích an toàn (2.2.NC1a) ở nhà.",
      "en": "T sums up the chain: the magnetised steel string vibrates → the flux through the induction coil changes periodically → an induced current at the same frequency → amplifier → loudspeaker. If there is a real electric guitar, T plays it for the class. T concludes: eddy currents are useful (induction cookers, induction furnaces, electromagnetic braking, magnetic damping) and harmful (heating the core, energy loss), which is reduced with a core of thin insulated steel sheets. Safety reminder: do not touch the glass top right after cooking. If time is short or there is no Internet, skip slide 12. T concludes: electrical safety comes first; AI and smart grids help reduce losses but must respect privacy; not every induction cooker with an automatic sensor uses AI. Ss make a safety poster at home (2.2.NC1a).",
      "noi": [
       [
        "Eddy currents can be useful or harmful.",
        "Dòng điện Foucault có thể có lợi hoặc có hại."
       ],
       [
        "Safety first! Never touch electrical devices with wet hands.",
        "An toàn là trên hết! Không chạm vào thiết bị điện khi tay ướt."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (22 phút)",
     "en": "Activity 3. Practice (22 min)"
    },
    "slide": [
     15,
     15
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng kiến thức về cấu tạo máy biến áp, công thức U₁/U₂ = N₁/N₂ và đàn ghi ta điện.",
     "en": "Use what we know about transformers, U₁/U₂ = N₁/N₂ and the electric guitar."
    },
    "noiDung": {
     "vi": "Bốn câu trắc nghiệm (lõi máy biến áp; phát biểu không đúng; máy tăng âm; bài toán thay đổi số vòng N₁ = 1 170 vòng).",
     "en": "Four multiple-choice questions (the core; the incorrect statement; the amplifier; the turns problem, N₁ = 1 170)."
    },
    "sanPham": {
     "vi": "Đáp án: 1 – lá sắt hoặc thép pha silicon; 2 – hai cuộn cùng số vòng (sai); 3 – máy tăng âm; 4 – 1 170 vòng.",
     "en": "Answers: 1 – iron or silicon steel sheets; 2 – same number of turns (wrong); 3 – an amplifier; 4 – 1 170 turns."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu từng câu (slide 15), cho 30 giây mỗi câu 1–3, 1,5 phút câu 4: “Read each question and choose the best answer.”",
      "en": "T shows each question (slide 15), allowing 30 seconds for each of questions 1–3 and 1.5 minutes for question 4: “Read each question and choose the best answer.”",
      "noi": [
       [
        "Read each question and choose the best answer.",
        "Đọc từng câu và chọn đáp án đúng nhất."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân; câu 4 viết hai phương trình N₂/N₁ = 100/120 và (N₂ − 150)/(N₁ + 150) = 100/160.",
      "en": "Ss work individually; for question 4 they write two equations: N₂/N₁ = 100/120 and (N₂ − 150)/(N₁ + 150) = 100/160."
     },
     "baoCao": {
      "vi": "Học sinh giơ ngón tay chọn đáp án (“Show your answer with your fingers.”); một học sinh lên bảng giải câu 4.",
      "en": "Ss show their answers with their fingers (“Show your answer with your fingers.”); one student solves question 4 on the board.",
      "noi": [
       [
        "Show your answer with your fingers.",
        "Giơ ngón tay để chọn đáp án."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV mở lời giải từng câu, sửa lỗi thường gặp (nhầm cuộn sơ cấp/thứ cấp). Thiếu giờ: giao câu 4 về nhà.",
      "en": "T shows the solution to each question and corrects common mistakes (mixing up the primary and secondary coils). If time is short, question 4 is homework.",
      "noi": [
       [
        "Be careful: the primary coil is connected to the source.",
        "Cẩn thận: cuộn sơ cấp là cuộn nối với nguồn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (5 phút)",
     "en": "Activity 4. Application (5 min)"
    },
    "slide": [
     16,
     20
    ],
    "tiet": 2,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Nêu được một số ứng dụng khác của cảm ứng điện từ (câu hỏi SGK tr80) và phân biệt với thiết bị dựa trên hiện tượng khác; thảo luận ứng dụng của dòng điện xoay chiều trong đời sống, sản xuất. Hệ thống kiến thức, từ vựng tiếng Anh; quay lại câu hỏi “muốn biết” ở Phiếu số 1; giao sản phẩm số (1.1.NC1b, 2.2.NC1a, 3.1.NC1b).",
     "en": "Name other applications of induction and tell them from devices that use other effects; discuss uses of AC in daily life and industry. Sum up knowledge and vocabulary; return to Worksheet 1; give the digital homework."
    },
    "noiDung": {
     "vi": "Bảng hai cột: máy phát điện, máy biến áp, sạc không dây, bếp từ, phanh điện từ, micro điện động, đàn ghi ta điện, cảm biến tốc độ bánh xe – lò vi sóng, chuông điện, máy in laser, bàn là; dự án nhóm làm mô hình phanh điện từ. Trò chơi ghép thẻ 10 cặp thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà (bài trình chiếu 3–5 slide về dòng Foucault, áp phích số an toàn điện, mô hình phanh, xem trước Bài 19).",
     "en": "A two-column table of devices; a group project to build a model eddy-current brake. A 10-pair matching game; the summary; homework (a 3–5 slide presentation on eddy currents, a digital safety poster, the brake model, read Lesson 19)."
    },
    "sanPham": {
     "vi": "Các thẻ được xếp đúng hai nhóm; kế hoạch dự án mô hình phanh điện từ của nhóm. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà; các câu “muốn biết” được trả lời.",
     "en": "Cards sorted into the right groups; each group's plan for the brake model. Game results; homework written down; “want to know” questions answered."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát (hoặc chiếu) các thẻ thiết bị (slide 16): “Sort the cards into two groups.” Giao dự án mô hình phanh điện từ làm ở nhà. GV tổ chức trò chơi ghép thẻ từ khoá (slide 17): “Who wants to come to the board?”; chiếu tổng kết (slide 18), hỏi lại câu khởi động; giao nhiệm vụ về nhà (slide 19).",
      "en": "T hands out (or shows) the device cards (slide 16): “Sort the cards into two groups.” T gives the eddy-current brake model project as homework. T runs the key-word card-matching game (slide 17): “Who wants to come to the board?”; T shows the summary (slide 18) and asks the warm-up question again; T gives the homework (slide 19).",
      "noi": [
       [
        "Sort the cards into two groups: uses induction, does not use induction.",
        "Xếp thẻ thành hai nhóm: dùng cảm ứng điện từ, không dùng cảm ứng điện từ."
       ],
       [
        "Who wants to come to the board?",
        "Em nào xung phong lên bảng?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm xếp thẻ trong 1,5 phút, thảo luận các thiết bị gây tranh cãi (lò vi sóng, chuông điện). Học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh; cả lớp đối chiếu Phiếu số 1.",
      "en": "The groups sort the cards in 1.5 minutes and discuss the tricky devices (microwave oven, electric bell). Ss come to the board to match the cards and say the English terms aloud; the class checks Worksheet 1 again.",
      "noi": [
       [
        "Does a microwave oven use electromagnetic induction?",
        "Lò vi sóng có dùng cảm ứng điện từ không?"
       ],
       [
        "Say the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nhanh nhất trình bày; nhóm khác nhận xét; GV mở bảng đáp án. Học sinh trả lời “Electromagnetic induction”; đội ghép nhanh, đúng được khen.",
      "en": "The fastest group presents; other groups comment; T shows the answer table. Ss answer “Electromagnetic induction”; the team that matches quickly and correctly is praised.",
      "noi": [
       [
        "Do you agree with them? Why or why not?",
        "Các em có đồng ý không? Vì sao?"
       ],
       [
        "So, how does a wireless charger work?",
        "Vậy sạc không dây hoạt động thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: thiết bị dựa trên cảm ứng điện từ đều có từ thông biến thiên sinh ra dòng điện cảm ứng; lò vi sóng làm nóng bằng sóng điện từ, chuông điện dựa trên tác dụng từ. Đĩa phanh chỉ cần dẫn điện (nhôm), động năng chuyển thành nhiệt. GV tổng kết: mọi thiết bị trong bài hoạt động vì từ thông biến thiên sinh ra dòng điện cảm ứng; nhắc nộp sản phẩm trước buổi sau, chia sẻ áp phích khi được giáo viên đồng ý; chào lớp (slide 20).",
      "en": "T concludes: every device based on induction has a changing flux that induces a current; a microwave oven heats food with electromagnetic waves and an electric bell uses the magnetic effect of a current. An electromagnetic brake disc only needs to conduct (aluminium); its kinetic energy turns into heat. T sums up: every device in this lesson works because a changing flux induces a current; T reminds Ss to hand in their products before the next lesson and to share posters only with the teacher's approval, then says goodbye (slide 20).",
      "noi": [
       [
        "To sum up, a changing magnetic flux induces a current in all these devices.",
        "Tóm lại, trong mọi thiết bị này, từ thông biến thiên sinh ra dòng điện cảm ứng."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây. Hẹn gặp lại."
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
    "en": "Chapter III. Magnetic field"
   },
   "tieu": {
    "vi": "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ",
    "en": "Lesson 18. Applications of electromagnetic induction"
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
      "vi": "Thời lượng: 1 tiết · Tuần 24 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 24 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we learn Lesson 18: applications of electromagnetic induction.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 18: Ứng dụng hiện tượng cảm ứng điện từ."
    ],
    [
     "We will see how transformers, wireless chargers, electric guitars and induction cookers work.",
     "Ta sẽ tìm hiểu máy biến áp, sạc không dây, đàn ghi ta điện và bếp từ hoạt động thế nào."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 18, please.",
     "Các em mở sách Bài 18."
    ]
   ],
   "tu": [
    [
     "application",
     "/ˌæplɪˈkeɪʃn/",
     "ứng dụng"
    ],
    [
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ],
    [
     "induction cooker",
     "/ɪnˈdʌkʃn ˈkʊkə(r)/",
     "bếp từ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết (Phụ lục III: tuần 24, lớp học; thiết bị: ti vi, máy tính). Phân bố 45 phút: mục tiêu, từ vựng, khởi động (8 phút) · I. Máy biến áp, sạc không dây (13 phút) · II. Đàn ghi ta điện (4 phút) · III. Dòng điện Foucault, an toàn (6 phút) · năng lực số/AI (3 phút) · luyện tập, vận dụng, củng cố, tổng kết (11 phút); slide 6 (ô chữ, 3 phút) và slide 12 (góc thí nghiệm, 6 phút) là phần thêm. Bài gộp hai bộ PowerPoint: KGV (PHT 1–3, luyện tập, vận dụng phanh điện từ) và PPTVL 12 (sạc không dây, một số ứng dụng, ô chữ FARADAY)."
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
     "ds": [
      {
       "vi": "**Kiến thức:** Nhận thức được tầm quan trọng của việc tuân thủ quy tắc an toàn khi sử dụng dòng điện xoay chiều để bảo vệ tính mạng và tài sản.",
       "en": "**Knowledge:** Understand why we must follow safety rules when using alternating current, to protect life and property."
      },
      {
       "vi": "**Kiến thức:** Giải thích được một số ứng dụng đơn giản của hiện tượng cảm ứng điện từ (bếp từ, phanh từ tính, máy biến áp sơ lược…).",
       "en": "**Knowledge:** Explain some simple applications of electromagnetic induction (induction cookers, magnetic brakes, a basic transformer…)."
      },
      {
       "vi": "**Năng lực:** Thảo luận để nêu được một số ứng dụng của dòng điện xoay chiều trong cuộc sống hằng ngày và trong sản xuất công nghiệp.",
       "en": "**Skills:** Discuss and name some uses of alternating current in daily life and in industry."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, có trách nhiệm trong thảo luận nhóm, tự giác chấp hành quy định an toàn điện.",
       "en": "**Attitudes:** Study hard, be responsible in group discussions and follow electrical safety rules by yourself."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Máy biến áp (và sạc không dây) · II. Đàn ghi ta điện · III. Dòng điện Foucault và một số ứng dụng",
      "en": "Outline: I. Transformers (and wireless chargers) · II. Electric guitars · III. Eddy currents and other applications"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We will explain some devices that use electromagnetic induction, and we will remember the safety rules.",
     "Ta sẽ giải thích một số thiết bị dùng cảm ứng điện từ và nhớ lại quy tắc an toàn."
    ]
   ],
   "hoiGV": [
    [
     "What do all these devices have in common?",
     "Các thiết bị này có điểm gì chung?",
     "A changing magnetic flux produces an induced current (từ thông biến thiên sinh ra dòng điện cảm ứng)."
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
     "magnetic brake",
     "/mæɡˈnetɪk breɪk/",
     "phanh từ tính"
    ],
    [
     "safety rule",
     "/ˈseɪfti ruːl/",
     "quy tắc an toàn"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I, chỉ rút gọn câu chữ. Đọc lướt trong 1 phút (rà soát 13/12/2026: giảm từ 2 phút để dành thời gian cho slide Từ vựng)."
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
         "vi": "Tìm kiếm, lọc thông tin tin cậy về cơ chế hoạt động của bếp từ, máy biến áp.",
         "en": "Search for and filter reliable information on how induction cookers and transformers work."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ nội dung số về quy tắc an toàn điện qua nền tảng phù hợp để tuyên truyền.",
         "en": "Share digital content about electrical safety rules on a suitable platform to inform the community."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo bài thuyết trình đa phương tiện giải thích ứng dụng của dòng điện Foucault.",
         "en": "Make a multimedia presentation that explains uses of eddy (Foucault) currents."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống quản lí năng lượng thông minh (có AI) đến giảm hao phí điện và bảo vệ môi trường.",
         "en": "Analyse how smart energy-management systems (with AI) reduce energy loss and protect the environment."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức khi thu thập dữ liệu tiêu thụ điện của người dùng trong lưới điện thông minh (Smart Grid).",
         "en": "Judge the ethical rules for collecting users' electricity data in a smart grid."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: tìm hiểu cách tích hợp AI vào thiết bị gia dụng thông minh (bếp từ) và hệ thống máy biến áp để nâng cao hiệu suất, bảo đảm an toàn điện.",
      "en": "AI goal: learn how AI is built into smart home appliances (induction cookers) and transformer systems to raise efficiency and keep electricity safe."
     }
    }
   ],
   "giang": [
    [
     "Today you will search for reliable information and share safety messages.",
     "Hôm nay các em sẽ tìm thông tin tin cậy và chia sẻ thông điệp an toàn."
    ],
    [
     "We will also talk about AI in smart cookers and smart grids, and about privacy.",
     "Ta cũng bàn về AI trong bếp từ thông minh, lưới điện thông minh và quyền riêng tư."
    ]
   ],
   "tu": [
    [
     "smart grid",
     "/smɑːt ɡrɪd/",
     "lưới điện thông minh"
    ],
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
    ],
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 14 và nhiệm vụ về nhà (slide 19)."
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
        "transformer",
        "máy biến áp",
        "A transformer consists of two coils with different numbers of turns wound on a closed iron core."
       ],
       [
        "primary coil",
        "cuộn sơ cấp",
        "One of the two coils is connected to an alternating current source and is called the primary coil."
       ],
       [
        "secondary coil",
        "cuộn thứ cấp",
        "The second coil, which is connected to the electrical load, is called the secondary coil."
       ],
       [
        "number of turns",
        "số vòng dây",
        "The voltage ratio between the primary and secondary coils is equal to the ratio of their numbers of turns."
       ],
       [
        "eddy current",
        "dòng điện Foucault / dòng điện xoáy",
        "The iron core is made of silicon steel sheets insulated from each other to reduce energy loss due to eddy currents."
       ],
       [
        "induction coil",
        "cuộn dây cảm ứng",
        "When the steel string vibrates, it causes a varying magnetic flux through the induction coil."
       ],
       [
        "Faraday's law of induction",
        "định luật cảm ứng Faraday",
        "We can apply Faraday's law of induction and Lenz's law to explain how a wireless charger works."
       ],
       [
        "magnetic damping",
        "giảm chấn từ (hãm dao động bằng dòng điện Foucault)",
        "Eddy currents have many practical applications, such as in metallurgy and magnetic damping."
       ],
       [
        "electromagnetic braking",
        "phanh điện từ",
        "Electromagnetic braking uses eddy currents to slow down moving vehicles smoothly."
       ],
       [
        "induction cooker",
        "bếp từ",
        "An induction cooker relies on the thermal energy produced by large eddy currents in a metal pot."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Đây là máy hạ áp vì cuộn thứ cấp có ít vòng dây hơn cuộn sơ cấp.”",
       "en": "Useful language: “This is a step-down transformer because the secondary coil has fewer turns than the primary coil.”"
      },
      {
       "vi": "Mẫu câu: “Điện áp thứ cấp bằng điện áp sơ cấp nhân với tỉ số số vòng dây, nên nó bằng … vôn.”",
       "en": "Useful language: “The secondary voltage equals the primary voltage times the turns ratio, so it is … volts.”"
      },
      {
       "vi": "Mẫu câu: “Dòng điện Foucault xuất hiện trong đáy nồi vì từ trường biến thiên, và chúng làm nồi nóng lên.”",
       "en": "Useful language: “Eddy currents are induced in the base of the pot because the magnetic field changes, and they heat the pot.”"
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
     "Listen and repeat: transformer, eddy current, magnetic damping.",
     "Nghe và nhắc lại: transformer, eddy current, magnetic damping."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “máy biến áp”?",
     "Từ nào có nghĩa là “máy biến áp”?",
     "Transformer."
    ],
    [
     "Which coil is connected to the AC source: the primary coil or the secondary coil?",
     "Cuộn nào nối với nguồn xoay chiều: cuộn sơ cấp hay cuộn thứ cấp?",
     "The primary coil (cuộn sơ cấp)."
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
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ],
    [
     "eddy current",
     "/ˈedi ˈkʌrənt/",
     "dòng điện Foucault"
    ],
    [
     "magnetic damping",
     "/mæɡˈnetɪk ˈdæmpɪŋ/",
     "giảm chấn từ"
    ],
    [
     "electromagnetic braking",
     "/ɪˌlektrəʊmæɡˈnetɪk ˈbreɪkɪŋ/",
     "phanh điện từ"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (transformer, eddy, damping); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò ghép thẻ (slide 17 – các cặp transformer, primary coil, secondary coil, eddy current, induction coil, induction cooker). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.18 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: tài liệu dùng “induction coil” (cuộn dây cảm ứng của đàn ghi ta điện) và “electromagnetic braking”, các slide của bài dùng “pickup coil” và “eddy-current brake” – cả hai cách đều đúng, nên nói cả hai. Để dành 4 phút cho slide này, ô chữ FARADAY (slide 6) chuyển thành phần thêm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao sạc được điện thoại mà không cần cắm dây?",
    "en": "Period 1 · Activity 1. Warm-up: how can a phone charge without a cable?"
   },
   "tieu": {
    "vi": "Sạc không dây truyền điện bằng cách nào?",
    "en": "How does a wireless charger send energy?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Sạc không dây ngày càng phổ biến: sạc điện thoại, đồng hồ thông minh, máy hút bụi… Không có dây nối, vậy **sạc hoạt động dựa trên hiện tượng nào** để truyền điện từ nguồn đến điện thoại?",
      "en": "Wireless chargers are more and more common: for phones, smartwatches, vacuum cleaners… There is no wire, so **what phenomenon** carries energy from the supply to the phone?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phiếu học tập số 1",
        "en": "Worksheet 1"
       },
       {
        "vi": "Nhóm em ghi",
        "en": "Your group writes"
       }
      ],
      "hang": [
       [
        {
         "vi": "Điều em **đã biết** về sạc không dây (hình dạng, cách sạc, nguyên tắc…)",
         "en": "What you **already know** about wireless charging (shape, how to use it, principle…)"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "Điều em **muốn biết** về sạc không dây",
         "en": "What you **want to know** about wireless charging"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at a wireless charger. There is no wire between the pad and the phone.",
     "Quan sát sạc không dây. Không có dây nối giữa đế sạc và điện thoại."
    ],
    [
     "How does the energy get into the phone? Write what you know and what you want to know.",
     "Năng lượng vào điện thoại bằng cách nào? Ghi điều đã biết và điều muốn biết."
    ]
   ],
   "hoiGV": [
    [
     "Does a wireless charger work with a direct current in the pad?",
     "Sạc không dây có hoạt động nếu đế sạc dùng dòng điện không đổi không?",
     "Let students guess; answer later: no, the field must change (để học sinh dự đoán)."
    ]
   ],
   "lenh": [
    [
     "Fill in worksheet one in two minutes.",
     "Điền phiếu học tập số 1 trong hai phút."
    ]
   ],
   "tu": [
    [
     "wireless charger",
     "/ˈwaɪələs ˈtʃɑːdʒə(r)/",
     "sạc không dây"
    ],
    [
     "charging pad",
     "/ˈtʃɑːdʒɪŋ pæd/",
     "đế sạc"
    ]
   ],
   "meo": "SGK tr78, câu hỏi mở đầu (“Sạc điện hoạt động dựa trên hiện tượng nào…”). Theo PowerPoint KGV (slide khởi động và Phiếu học tập số 1) và PPTVL 12 (tình huống mở đầu). Giữ lại PHT 1 để quay lại ở slide Tổng kết."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao sạc được điện thoại mà không cần cắm dây?",
    "en": "Period 1 · Activity 1. Warm-up: how can a phone charge without a cable?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "FARADAY",
      "hang": [
       {
        "dap": "FLUX",
        "vt": 0,
        "goiY": {
         "vi": "Đại lượng Φ = BScosα (tiếng Anh, 4 chữ cái).",
         "en": "The quantity Φ = BS cos α (4 letters)."
        }
       },
       {
        "dap": "TRANSFORMER",
        "vt": 2,
        "goiY": {
         "vi": "Thiết bị làm tăng hoặc giảm điện áp xoay chiều.",
         "en": "A device that raises or lowers an alternating voltage."
        }
       },
       {
        "dap": "COPPER",
        "vt": 5,
        "goiY": {
         "vi": "Kim loại thường dùng làm dây cuốn các cuộn dây (6 chữ cái).",
         "en": "The metal usually used for the wire of coils (6 letters)."
        }
       },
       {
        "dap": "TESLA",
        "vt": 4,
        "goiY": {
         "vi": "Đơn vị của cảm ứng từ.",
         "en": "The unit of the magnetic field."
        }
       },
       {
        "dap": "INDUCTION",
        "vt": 2,
        "goiY": {
         "vi": "Hiện tượng cảm ứng điện từ: electromagnetic …",
         "en": "Electromagnetic …"
        }
       },
       {
        "dap": "MAGNET",
        "vt": 1,
        "goiY": {
         "vi": "Vật tạo ra từ trường, hút được sắt.",
         "en": "An object that makes a magnetic field and attracts iron."
        }
       },
       {
        "dap": "EDDY",
        "vt": 3,
        "goiY": {
         "vi": "Dòng điện Foucault còn gọi là dòng điện xoáy: … current.",
         "en": "Foucault currents are also called … currents."
        }
       }
      ],
      "loiKet": {
       "vi": "FARADAY – nhà vật lí phát hiện ra hiện tượng cảm ứng điện từ; mọi thiết bị trong bài hôm nay đều dựa trên định luật Faraday.",
       "en": "FARADAY – the physicist who discovered electromagnetic induction; every device today works by Faraday's law."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword game. The keyword is a famous scientist.",
     "Chơi ô chữ nhé. Từ khoá là tên một nhà khoa học nổi tiếng."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Who is the scientist?",
     "Nhà khoa học đó là ai?",
     "Michael Faraday."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ]
   ],
   "tu": [
    [
     "eddy current",
     "/ˈedi ˈkʌrənt/",
     "dòng điện xoáy (Foucault)"
    ],
    [
     "copper",
     "/ˈkɒpə(r)/",
     "đồng"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trò chơi ô chữ từ khoá FARADAY (bản gốc tiếng Việt: Foucault, Tesla, từ trường, nam châm, dòng điện xoay chiều, cuộn dây…) – chuyển sang các hàng tiếng Anh. Nếu thiếu thời gian, chỉ chơi 3–4 hàng rồi mở từ khoá. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) trong tiết duy nhất của bài; để tiết vẫn 45 phút, ô chữ chuyển thành phần thêm (them, 3 phút – chơi khi lớp làm nhanh hoặc dùng ở tiết ôn tập) và slide mục tiêu giảm từ 2 còn 1 phút. Hàng EDDY, TRANSFORMER, INDUCTION trùng từ khoá của bảng từ vựng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả cấu tạo và giải thích hoạt động của máy biến áp",
    "en": "Period 1 · Activity 2.1. Structure and working of a transformer"
   },
   "tieu": {
    "vi": "I.1. Cấu tạo và nguyên tắc hoạt động của máy biến áp",
    "en": "I.1. The structure of a transformer and how it works"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl12-b18-may-bien-ap.svg",
        "w": 560,
        "h": 330,
        "alt": "Máy biến áp: lõi thép khép kín, cuộn sơ cấp N₁ vòng nối với điện áp U₁, cuộn thứ cấp N₂ vòng cho điện áp U₂; U₁/U₂ = N₁/N₂",
        "chu": {
         "vi": "Cấu tạo đơn giản của máy biến áp.",
         "en": "A simple transformer."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Hai cuộn dây có số vòng khác nhau (thường bằng đồng, phủ cách điện) quấn trên **một lõi kín**.",
          "en": "Two coils with different numbers of turns (usually insulated copper wire) wound on **one closed core**."
         },
         {
          "vi": "Lõi: các **lá sắt hoặc thép pha silicon ghép cách điện** với nhau (giảm hao phí do dòng Foucault).",
          "en": "Core: **thin sheets of iron or silicon steel, insulated from each other** (to reduce loss from eddy currents)."
         },
         {
          "vi": "**Cuộn sơ cấp** (N₁) nối với nguồn xoay chiều; **cuộn thứ cấp** (N₂) nối với tải tiêu thụ.",
          "en": "The **primary coil** (N₁) is connected to the AC supply; the **secondary coil** (N₂) is connected to the load."
         }
        ]
       },
       {
        "hinh": "vl12-bai18/la-thep-ghep.svg",
        "w": 860,
        "h": 380,
        "alt": "So sánh lõi khối liền (một dòng Foucault lớn, nóng nhiều) với lõi ghép từ các lá thép mỏng cách điện (mỗi lá chỉ có dòng Foucault nhỏ, hao phí nhỏ); từ trường biến thiên hướng vào trong mặt hình",
        "chu": {
         "vi": "Vì sao lõi máy biến áp ghép từ các lá thép mỏng cách điện.",
         "en": "Why a transformer core is made of thin insulated steel sheets."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Nguyên tắc:** dòng xoay chiều trong cuộn sơ cấp → từ trường biến thiên → **từ thông biến thiên trong lõi** → qua cuộn thứ cấp → **suất điện động cảm ứng** trong cuộn thứ cấp. Máy biến áp hoạt động dựa trên hiện tượng cảm ứng điện từ.",
      "en": "**How it works:** AC in the primary coil → a changing magnetic field → **a changing flux in the core** → through the secondary coil → **an induced emf** in the secondary coil. A transformer works by electromagnetic induction."
     }
    }
   ],
   "giang": [
    [
     "A transformer has two coils on one closed iron core.",
     "Máy biến áp có hai cuộn dây quấn trên một lõi sắt khép kín."
    ],
    [
     "The alternating current in the primary coil makes a changing flux in the core.",
     "Dòng xoay chiều trong cuộn sơ cấp tạo ra từ thông biến thiên trong lõi."
    ],
    [
     "This changing flux goes through the secondary coil and induces an emf there.",
     "Từ thông biến thiên này đi qua cuộn thứ cấp và gây ra suất điện động cảm ứng trong đó."
    ]
   ],
   "hoiGV": [
    [
     "Why is the core made of thin insulated sheets, not one solid block?",
     "Vì sao lõi làm bằng các lá mỏng cách điện mà không làm một khối liền?",
     "To reduce eddy currents and heat loss (giảm dòng Foucault, giảm hao phí)."
    ],
    [
     "Does a transformer work with a battery (DC)?",
     "Máy biến áp có hoạt động với pin (dòng một chiều) không?",
     "No – a steady current gives no changing flux (không, vì từ thông không biến thiên)."
    ]
   ],
   "lenh": [
    [
     "Work in groups and complete worksheet two, questions one to four.",
     "Làm nhóm, hoàn thành phiếu học tập số 2, câu 1 đến 4."
    ]
   ],
   "tu": [
    [
     "primary coil",
     "/ˈpraɪməri kɔɪl/",
     "cuộn sơ cấp"
    ],
    [
     "secondary coil",
     "/ˈsekəndri kɔɪl/",
     "cuộn thứ cấp"
    ],
    [
     "core",
     "/kɔː(r)/",
     "lõi"
    ],
    [
     "insulated",
     "/ˈɪnsjuleɪtɪd/",
     "được cách điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm, nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, đặt vấn đề truyền tải điện và PHT số 2 câu 1–4 (cấu tạo, đặc điểm lõi, sơ đồ nguyên tắc: dòng xoay chiều → cuộn sơ cấp → từ trường biến thiên → từ thông biến thiên → lõi → suất điện động cảm ứng → cuộn thứ cấp) và phần Kết luận; PPTVL 12 mục I.1, I.2. SGK HĐ2 tr78: “Giải thích nguyên nhân xuất hiện điện áp u₂ ở hai đầu cuộn thứ cấp” – dùng đoạn Nguyên tắc để trả lời. Hình lá thép ghép là sơ đồ minh hoạ (không theo tỉ lệ), dùng cho câu hỏi về lõi."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả cấu tạo và giải thích hoạt động của máy biến áp",
    "en": "Period 1 · Activity 2.1. Structure and working of a transformer"
   },
   "tieu": {
    "vi": "I.2. Công thức máy biến áp. Máy tăng áp, hạ áp",
    "en": "I.2. The transformer equation. Step-up and step-down"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lõi kín: từ thông qua **mỗi vòng** của hai cuộn như nhau (Φ₀). Theo định luật Faraday: e₁ = −N₁Φ₀′, e₂ = −N₂Φ₀′ → **e₁/e₂ = N₁/N₂**.",
       "en": "Closed core: the flux through **each turn** of both coils is the same (Φ₀). By Faraday's law: e₁ = −N₁Φ₀′, e₂ = −N₂Φ₀′ → **e₁/e₂ = N₁/N₂**."
      },
      {
       "vi": "Máy biến áp lí tưởng (bỏ qua điện trở các cuộn dây): U₁ = E₁, U₂ = E₂.",
       "en": "Ideal transformer (ignore the resistance of the coils): U₁ = E₁, U₂ = E₂."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**U₁/U₂ = N₁/N₂** (U₁, U₂: điện áp hiệu dụng). N₂ > N₁: máy **tăng áp**; N₂ < N₁: máy **hạ áp**.",
       "en": "**U₁/U₂ = N₁/N₂** (U₁, U₂: r.m.s. voltages). N₂ > N₁: **step-up** transformer; N₂ < N₁: **step-down** transformer."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ:** N₁ = 1 000 vòng, N₂ = 50 vòng, U₁ = 220 V → U₂ = U₁·N₂/N₁ = 220·50/1 000 = **11 V** (máy hạ áp). **Truyền tải điện:** tăng áp ở nhà máy để giảm hao phí trên đường dây, hạ áp ở nơi tiêu thụ xuống 220 V.",
      "en": "**Example:** N₁ = 1 000 turns, N₂ = 50 turns, U₁ = 220 V → U₂ = U₁·N₂/N₁ = 220 × 50/1 000 = **11 V** (step-down). **Power transmission:** step up at the power station to reduce loss in the lines, step down to 220 V where people use it."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cần biến điện áp 220 V thành 110 V, cuộn thứ cấp có 500 vòng. Cuộn sơ cấp phải có",
       "en": "To change 220 V into 110 V with 500 turns on the secondary, the primary needs"
      },
      "chon": [
       {
        "vi": "1 000 vòng.",
        "en": "1 000 turns."
       },
       {
        "vi": "250 vòng.",
        "en": "250 turns."
       },
       {
        "vi": "500 vòng.",
        "en": "500 turns."
       },
       {
        "vi": "2 200 vòng.",
        "en": "2 200 turns."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "N₁ = N₂·U₁/U₂ = 500·220/110 = 1 000 vòng.",
       "en": "N₁ = N₂·U₁/U₂ = 500 × 220/110 = 1 000 turns."
      }
     }
    }
   ],
   "giang": [
    [
     "Each turn has the same flux, so the emf is proportional to the number of turns.",
     "Mỗi vòng có cùng từ thông nên suất điện động tỉ lệ với số vòng dây."
    ],
    [
     "More turns on the secondary: step up. Fewer turns: step down.",
     "Cuộn thứ cấp nhiều vòng hơn: tăng áp; ít vòng hơn: hạ áp."
    ],
    [
     "Power stations step the voltage up to send electricity far away with less loss.",
     "Nhà máy điện tăng áp để truyền điện đi xa với ít hao phí hơn."
    ]
   ],
   "hoiGV": [
    [
     "Which device lowers the high voltage of the power line to 220 V at home?",
     "Thiết bị nào hạ điện áp cao của đường dây xuống 220 V cho gia đình?",
     "A step-down transformer at the substation (máy hạ áp ở trạm biến áp)."
    ],
    [
     "N₁ = 200, N₂ = 1 000. Step-up or step-down?",
     "N₁ = 200, N₂ = 1 000. Tăng áp hay hạ áp?",
     "Step-up, U₂ = 5U₁ (tăng áp)."
    ]
   ],
   "lenh": [
    [
     "Prove the formula in worksheet two, question five.",
     "Chứng minh công thức ở câu 5 phiếu học tập số 2."
    ]
   ],
   "tu": [
    [
     "step-up transformer",
     "/ˈstep ʌp trænsˈfɔːmə(r)/",
     "máy tăng áp"
    ],
    [
     "step-down transformer",
     "/ˈstep daʊn trænsˈfɔːmə(r)/",
     "máy hạ áp"
    ],
    [
     "substation",
     "/ˈsʌbsteɪʃn/",
     "trạm biến áp"
    ],
    [
     "ideal",
     "/aɪˈdiːəl/",
     "lí tưởng"
    ]
   ],
   "meo": "SGK HĐ1 tr78: từ định luật Faraday chứng tỏ U₁/U₂ = N₁/N₂ (U₁, U₂ là điện áp hiệu dụng). Theo PowerPoint KGV, PHT số 2 câu 5 (chứng minh với máy biến áp lí tưởng) và PPTVL 12 (chứng minh từ e = −NΔΦ/Δt). Hai ví dụ lấy từ trang bài học vl12-b18 (đã tính lại: 11 V; 1 000 vòng)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Mô tả cấu tạo và giải thích hoạt động của máy biến áp",
    "en": "Period 1 · Activity 2.1. Structure and working of a transformer"
   },
   "tieu": {
    "vi": "I.3. Sạc điện thoại không dây",
    "en": "I.3. Wireless phone chargers"
   },
   "khoi": [
    {
     "hinh": "vl12-bai18/sac-khong-day.svg",
     "w": 800,
     "h": 400,
     "alt": "Đế sạc có cuộn dây phẳng nối nguồn xoay chiều (như cuộn sơ cấp); điện thoại có cuộn dây phẳng nối với pin (như cuộn thứ cấp); từ trường biến thiên đi từ đế sạc lên điện thoại",
     "chu": {
      "vi": "Hai cuộn dây trong đế sạc và trong điện thoại (theo Hình 18.2, 18.3).",
      "en": "The coils in the charging pad and in the phone (after Figures 18.2 and 18.3)."
     }
    },
    {
     "p": {
      "vi": "Sạc không dây hoạt động **như một máy biến áp không có lõi chung**: cuộn trong đế sạc có dòng xoay chiều (vai trò cuộn sơ cấp) → từ trường biến thiên → suất điện động cảm ứng trong cuộn sau lưng điện thoại (vai trò cuộn thứ cấp) → sạc pin. Hai cuộn phải đặt **sát và thẳng nhau**.",
      "en": "A wireless charger works **like a transformer without a shared core**: the coil in the pad carries AC (like the primary) → a changing magnetic field → an induced emf in the coil at the back of the phone (like the secondary) → it charges the battery. The two coils must be **close and lined up**."
     }
    }
   ],
   "giang": [
    [
     "The pad has a flat coil with alternating current. It acts like the primary coil.",
     "Đế sạc có cuộn dây phẳng mang dòng xoay chiều, đóng vai trò cuộn sơ cấp."
    ],
    [
     "The phone has another flat coil. It acts like the secondary coil.",
     "Điện thoại có một cuộn dây phẳng khác, đóng vai trò cuộn thứ cấp."
    ],
    [
     "If you move the phone away, the flux through its coil gets much smaller and charging stops.",
     "Nếu dịch điện thoại ra xa, từ thông qua cuộn của nó giảm mạnh và việc sạc dừng lại."
    ]
   ],
   "hoiGV": [
    [
     "Why must you put the phone in the centre of the pad?",
     "Vì sao phải đặt điện thoại vào giữa đế sạc?",
     "So that most of the changing flux goes through the phone's coil (để từ thông biến thiên qua cuộn điện thoại lớn nhất)."
    ]
   ],
   "lenh": [
    [
     "Check your answer in worksheet one.",
     "Đối chiếu với câu trả lời ở phiếu học tập số 1."
    ]
   ],
   "tu": [
    [
     "flat coil",
     "/flæt kɔɪl/",
     "cuộn dây phẳng"
    ],
    [
     "battery",
     "/ˈbætri/",
     "pin"
    ]
   ],
   "meo": "Theo SGK mục I (Hình 18.2, 18.3) và PowerPoint PPTVL 12, mục “Sạc điện thoại không dây” – trả lời câu hỏi khởi động của KGV. Sơ đồ là hình minh hoạ, không theo tỉ lệ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích hoạt động của đàn ghi-ta điện và tác dụng của dòng điện Foucault",
    "en": "Period 1 · Activity 2.2. The electric guitar and eddy currents"
   },
   "tieu": {
    "vi": "II. Đàn ghi ta điện",
    "en": "II. The electric guitar"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai18/ghi-ta-dien.svg",
        "w": 800,
        "h": 420,
        "alt": "Dây đàn bằng thép dao động phía trên cuộn dây cảm ứng có lõi là nam châm vĩnh cửu; đoạn dây bị từ hoá; dòng điện cảm ứng đưa tới máy tăng âm rồi ra loa",
        "chu": {
         "vi": "Cuộn dây cảm ứng dưới một dây đàn.",
         "en": "A pickup coil under one string."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Cấu tạo:** thân đặc, 6 dây **thép**; dưới mỗi dây có một **cuộn dây cảm ứng** quấn quanh **nam châm vĩnh cửu**, nối với máy tăng âm và loa.",
          "en": "**Parts:** a solid body, 6 **steel** strings; under each string is a **pickup coil** around a **permanent magnet**, connected to an amplifier and a loudspeaker."
         },
         {
          "vi": "**Hoạt động:** đoạn dây thép trên nam châm bị **từ hoá**; gảy đàn → dây dao động → từ thông qua cuộn biến thiên → dòng điện cảm ứng **cùng tần số** với dây → máy tăng âm → loa.",
          "en": "**How it works:** the steel above the magnet becomes **magnetised**; pluck the string → it vibrates → the flux through the coil changes → an induced current with **the same frequency** as the string → amplifier → loudspeaker."
         },
         {
          "vi": "Gảy **mạnh** → biên độ lớn, từ thông biến thiên nhanh → |e| = |ΔΦ/Δt| lớn → âm **to** hơn.",
          "en": "Pluck **harder** → larger amplitude, the flux changes faster → |e| = |ΔΦ/Δt| is larger → a **louder** sound."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "An electric guitar has no sound box. So how do we hear it?",
     "Đàn ghi ta điện không có hộp cộng hưởng. Vậy làm sao ta nghe được?"
    ],
    [
     "The steel string becomes a tiny magnet. When it vibrates, the flux in the coil changes.",
     "Dây thép trở thành một nam châm nhỏ. Khi dây dao động, từ thông qua cuộn dây thay đổi."
    ],
    [
     "The induced current goes to the amplifier and the loudspeaker.",
     "Dòng điện cảm ứng được đưa tới máy tăng âm và loa."
    ]
   ],
   "hoiGV": [
    [
     "Why must the strings be made of steel, not nylon?",
     "Vì sao dây đàn phải bằng thép mà không bằng nylon?",
     "Steel can be magnetised; nylon cannot (thép bị từ hoá được, nylon thì không)."
    ],
    [
     "Why does the guitar not need a sound box?",
     "Vì sao đàn không cần hộp cộng hưởng?",
     "The sound comes from the loudspeaker, driven by the induced current (âm phát ra từ loa)."
    ],
    [
     "When the string vibrates, how does the flux through the pickup coil change?",
     "Khi dây đàn dao động, từ thông qua cuộn cảm ứng biến thiên thế nào?",
     "It changes periodically with the same frequency as the string (biến thiên tuần hoàn, cùng tần số dao động của dây)."
    ]
   ],
   "lenh": [
    [
     "Answer worksheet three, questions four to six.",
     "Trả lời phiếu học tập số 3, câu 4 đến 6."
    ]
   ],
   "tu": [
    [
     "pickup",
     "/ˈpɪkʌp/",
     "cuộn cảm ứng (của đàn điện)"
    ],
    [
     "amplifier",
     "/ˈæmplɪfaɪə(r)/",
     "máy tăng âm"
    ],
    [
     "pluck",
     "/plʌk/",
     "gảy (đàn)"
    ],
    [
     "magnetise",
     "/ˈmæɡnətaɪz/",
     "từ hoá"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — SGK: Câu hỏi tr79 (Hình 18.4 – gảy dây đàn (3), từ thông qua cuộn cảm ứng (2) biến thiên thế nào: câu hỏi thứ ba) và Hoạt động tr80 (3 câu: vì sao dây bằng thép, vì sao không cần hộp cộng hưởng, vì sao gảy mạnh/nhẹ thì độ to khác – khớp ba ý trong cột phải). Theo PowerPoint KGV, PHT số 3 (6 câu: cấu tạo, cuộn cảm ứng, nguyên tắc, dây thép, không có hộp cộng hưởng, gảy mạnh/nhẹ) và phần Ghi nhớ; PPTVL 12 (độ to phụ thuộc biên độ, N, S, B). Đã bỏ các lí do âm nhạc không thuộc vật lí trong PPTVL. Không dùng video – nếu có, gảy thử một đàn ghi ta điện thật trong lớp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích hoạt động của đàn ghi-ta điện và tác dụng của dòng điện Foucault",
    "en": "Period 1 · Activity 2.2. The electric guitar and eddy currents"
   },
   "tieu": {
    "vi": "III. Dòng điện Foucault: bếp từ, phanh điện từ",
    "en": "III. Eddy currents: induction cookers, eddy-current brakes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khối kim loại chuyển động trong từ trường hoặc đặt trong từ trường biến thiên → trong khối xuất hiện dòng điện cảm ứng khép kín gọi là **dòng điện Foucault** (dòng điện xoáy).",
      "en": "When a piece of metal moves in a magnetic field or sits in a changing field, closed induced currents flow inside it: **eddy currents** (Foucault currents)."
     }
    },
    {
     "hinh": "vl12-bai18/bep-tu-phanh.svg",
     "w": 900,
     "h": 420,
     "alt": "a) Bếp từ: cuộn dây có dòng xoay chiều tần số cao dưới mặt kính, từ trường biến thiên qua đáy nồi thép sinh dòng Foucault làm nóng nồi. b) Phanh điện từ: đĩa kim loại quay qua khe nam châm điện, dòng Foucault trong đĩa sinh lực cản chuyển động",
     "chu": {
      "vi": "Hai ứng dụng có lợi của dòng điện Foucault.",
      "en": "Two useful applications of eddy currents."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Có lợi",
        "en": "Useful"
       },
       {
        "vi": "Có hại – cách hạn chế",
        "en": "Harmful – how to reduce it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bếp từ (đáy nồi nóng lên), lò cảm ứng nấu chảy kim loại, phanh điện từ của tàu hoả, xe tải nặng (không mài mòn má phanh)",
         "en": "Induction cookers (the pot base heats up), induction furnaces for melting metal, eddy-current brakes on trains and heavy lorries (no brake-pad wear)"
        },
        {
         "vi": "Làm nóng lõi máy biến áp, động cơ → hao phí điện năng. Hạn chế: lõi ghép từ nhiều lá thép mỏng cách điện",
         "en": "Heats the cores of transformers and motors → energy loss. Reduce it: make the core from thin insulated steel sheets"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In an induction cooker, the coil has a high-frequency alternating current.",
     "Trong bếp từ, cuộn dây có dòng điện xoay chiều tần số cao."
    ],
    [
     "The changing field makes eddy currents in the bottom of the pot, so the pot gets hot – the glass top does not heat by itself.",
     "Từ trường biến thiên tạo dòng Foucault ở đáy nồi nên nồi nóng lên – mặt kính không tự nóng."
    ],
    [
     "In a brake, eddy currents in a moving disc make a force that slows it down. This is Lenz's law.",
     "Trong phanh điện từ, dòng Foucault trong đĩa đang quay tạo ra lực làm nó chậm lại – đó là định luật Lenz."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we use a glass pot on an induction cooker?",
     "Vì sao không dùng nồi thuỷ tinh trên bếp từ?",
     "Glass does not conduct, so no eddy currents flow (thuỷ tinh không dẫn điện)."
    ],
    [
     "Why do transformer cores use thin insulated sheets?",
     "Vì sao lõi máy biến áp dùng các lá mỏng cách điện?",
     "To cut the paths of eddy currents and reduce heat loss (cản đường đi của dòng Foucault)."
    ]
   ],
   "lenh": [
    [
     "Never touch the glass top right after cooking – it can still be hot.",
     "Không chạm vào mặt kính ngay sau khi nấu – mặt kính có thể còn nóng."
    ]
   ],
   "tu": [
    [
     "induction furnace",
     "/ɪnˈdʌkʃn ˈfɜːnɪs/",
     "lò cảm ứng"
    ],
    [
     "eddy-current brake",
     "/ˈedi ˈkʌrənt breɪk/",
     "phanh điện từ"
    ],
    [
     "pot",
     "/pɒt/",
     "nồi"
    ]
   ],
   "meo": "Theo phụ lục (bếp từ, phanh từ tính) và PowerPoint PPTVL 12 (mục “Một số ứng dụng”: bếp từ, dòng điện Foucault); KGV đặt phanh điện từ ở phần Vận dụng. Mặt kính bếp có thể nóng do nhận nhiệt từ đáy nồi – nhắc an toàn. Bếp từ cần nồi có đáy nhiễm từ (thép, gang, inox nhiễm từ). SGK Bài 18 chỉ có hai mục (I. Máy biến áp, II. Đàn ghi ta điện) và nhắc dòng Foucault khi nói về lõi máy biến áp; bếp từ, phanh từ tính lấy theo yêu cầu cần đạt của phụ lục. Lệnh cũ “chạm thử mặt kính” đã đổi thành lời nhắc an toàn."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích hoạt động của đàn ghi-ta điện và tác dụng của dòng điện Foucault",
    "en": "Period 1 · Activity 2.2. The electric guitar and eddy currents"
   },
   "tieu": {
    "vi": "Quan sát máy biến áp và dòng Foucault: mô phỏng và video thật",
    "en": "Watch a transformer and eddy currents: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Máy biến áp – màn hình Transformer (PhET Faraday's Electromagnetic Lab)",
          "en": "The Transformer screen (PhET Faraday's Electromagnetic Lab)"
         },
         "url": "https://phet.colorado.edu/sims/html/faradays-electromagnetic-lab/latest/faradays-electromagnetic-lab_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Faraday's Electromagnetic Lab”",
         "ds": [
          {
           "vi": "Chọn màn hình Transformer: nam châm điện (cuộn sơ cấp) đặt cạnh cuộn dây có đèn (cuộn thứ cấp).",
           "en": "Choose the Transformer screen: an electromagnet (the primary) next to a coil with a bulb (the secondary)."
          },
          {
           "vi": "Dự đoán rồi thử: nguồn pin (một chiều) để yên – đèn có sáng không? Đổi sang nguồn xoay chiều thì sao?",
           "en": "Predict, then try: with a battery (DC) and nothing moving, does the bulb light? What about an AC supply?"
          },
          {
           "vi": "Tăng số vòng của cuộn có đèn → đèn sáng hơn (U₂ tăng theo N₂); kéo hai cuộn ra xa → đèn mờ đi, giống sạc không dây đặt lệch.",
           "en": "More turns on the bulb's coil → a brighter bulb (U₂ grows with N₂). Move the coils apart → the bulb gets dimmer, like a phone placed badly on a wireless charger."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc dòng Foucault: tấm nhôm đi qua nam châm (video thật)",
          "en": "An eddy-current pendulum: an aluminium sheet swings through a magnet (real video)"
         },
         "yt": "0b0V0impJ_E",
         "nguon": "YouTube – kênh Physics Demos, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Faraday's Law Demo: Eddy Pendulum”, kênh Physics Demos",
         "ds": [
          {
           "vi": "Quan sát tấm nhôm (không nhiễm từ) dừng lại rất nhanh khi đi qua khe nam châm chữ U.",
           "en": "Watch the aluminium sheet (not magnetic) stop very quickly when it swings through the gap of a horseshoe magnet."
          },
          {
           "vi": "Giải thích: từ thông qua tấm biến thiên → dòng Foucault → lực cản chuyển động (định luật Lenz) – đó là nguyên tắc của phanh điện từ.",
           "en": "Explain: the flux through the sheet changes → eddy currents → a force against the motion (Lenz's law). This is how an eddy-current brake works."
          },
          {
           "vi": "Dự đoán: nếu xẻ nhiều rãnh trên tấm nhôm thì tấm dừng nhanh hơn hay chậm hơn? Liên hệ lõi máy biến áp.",
           "en": "Predict: if we cut many slots in the sheet, does it stop faster or more slowly? Link this to a transformer core."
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
     "Let's test our ideas: first a transformer in a simulation, then eddy currents in a real experiment.",
     "Cùng kiểm tra: trước là máy biến áp trong mô phỏng, sau là dòng Foucault trong thí nghiệm thật."
    ],
    [
     "With a battery and nothing moving, the bulb stays off. With AC, the bulb lights.",
     "Với pin và không có gì chuyển động, đèn không sáng. Với dòng xoay chiều, đèn sáng."
    ],
    [
     "The aluminium sheet is not magnetic, but it still stops quickly between the magnet poles.",
     "Tấm nhôm không nhiễm từ nhưng vẫn dừng lại nhanh giữa hai cực nam châm."
    ]
   ],
   "hoiGV": [
    [
     "Why does the bulb light with AC but not with a steady DC?",
     "Vì sao đèn sáng với dòng xoay chiều mà không sáng với dòng một chiều không đổi?",
     "Only AC gives a changing flux in the secondary coil (chỉ dòng xoay chiều mới tạo từ thông biến thiên)."
    ],
    [
     "What happens to the sheet with many slots?",
     "Tấm nhôm có nhiều rãnh thì sao?",
     "It swings for longer: the slots cut the eddy currents (dao động lâu hơn vì rãnh cản dòng Foucault)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the screen carefully. I will pause the video.",
     "Quan sát kĩ màn hình. Thầy/cô sẽ dừng video."
    ]
   ],
   "tu": [
    [
     "bulb",
     "/bʌlb/",
     "bóng đèn"
    ],
    [
     "horseshoe magnet",
     "/ˈhɔːsʃuː ˈmæɡnət/",
     "nam châm chữ U"
    ],
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "slot",
     "/slɒt/",
     "rãnh, khe"
    ]
   ],
   "meo": "Slide thêm (góc thí nghiệm, bài chỉ có 1 tiết) – minh hoạ HĐ2 tr78 (vì sao có u₂), máy biến áp chỉ hoạt động với dòng xoay chiều, sạc không dây và phanh điện từ của phụ lục. Cần mạng: “↗ Mở tab mới” (PhET) và “▶ Mở ngay trên slide” (video). Thầy chạy thử trước màn hình Transformer (tên nút, thanh số vòng có thể khác chút) và xem trước video để chọn đoạn chiếu. Video chỉ có tấm nhôm liền; câu tấm có rãnh là câu dự đoán, đáp án theo lí thuyết (rãnh cản dòng Foucault). Có thể dùng thay khi thiếu giờ ở slide 11. Không có mạng: bỏ qua slide này.",
   "them": true
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích hoạt động của đàn ghi-ta điện và tác dụng của dòng điện Foucault",
    "en": "Period 1 · Activity 2.2. The electric guitar and eddy currents"
   },
   "tieu": {
    "vi": "Tuân thủ quy tắc an toàn khi dùng dòng điện xoay chiều",
    "en": "Follow the safety rules for alternating current"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Không chạm vào dây điện hở, không dùng tay ướt; ngắt điện khi có giông sét, thiên tai (nhắc lại Bài 17).",
       "en": "Never touch bare wires or use wet hands; switch off the power in thunderstorms and disasters (from Lesson 17)."
      },
      {
       "vi": "Bếp từ: dùng ổ cắm, dây dẫn chịu được công suất lớn; không đặt vật kim loại (dao, thìa) lên mặt bếp đang bật; mặt kính còn nóng sau khi nấu.",
       "en": "Induction cookers: use a socket and cable that can take high power; never leave metal objects (knives, spoons) on a hob that is on; the glass stays hot after cooking."
      },
      {
       "vi": "Sạc: dùng bộ sạc đạt chuẩn; không dùng thiết bị khi đang sạc nếu máy nóng; rút sạc khi không dùng.",
       "en": "Chargers: use certified chargers; do not use a device that is getting hot while charging; unplug the charger when not in use."
      },
      {
       "vi": "Tránh xa trạm biến áp, đường dây cao áp; tuân thủ biển báo “Nguy hiểm – điện cao thế”.",
       "en": "Keep away from substations and high-voltage lines; obey the “Danger – high voltage” signs."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Safety first! Electricity can damage property and take lives.",
     "An toàn là trên hết! Điện có thể gây hại tài sản và tính mạng."
    ],
    [
     "A spoon on an induction hob can get very hot because of eddy currents.",
     "Chiếc thìa đặt trên bếp từ có thể rất nóng do dòng Foucault."
    ]
   ],
   "hoiGV": [
    [
     "Why is a metal spoon on a working induction hob dangerous?",
     "Vì sao thìa kim loại đặt trên bếp từ đang bật lại nguy hiểm?",
     "Eddy currents heat the spoon; you can burn your hand (dòng Foucault làm thìa nóng, gây bỏng)."
    ]
   ],
   "lenh": [
    [
     "Make a safety poster with your group at home.",
     "Về nhà làm áp phích an toàn điện theo nhóm."
    ]
   ],
   "tu": [
    [
     "hob",
     "/hɒb/",
     "mặt bếp"
    ],
    [
     "certified",
     "/ˈsɜːtɪfaɪd/",
     "đạt chuẩn"
    ],
    [
     "high voltage",
     "/haɪ ˈvəʊltɪdʒ/",
     "điện cao thế"
    ]
   ],
   "meo": "Theo phụ lục: yêu cầu cần đạt Bài 18 có ý “nhận thức tầm quan trọng của việc tuân thủ quy tắc an toàn khi sử dụng dòng điện xoay chiều” (nội dung chính đã dạy ở Bài 17, mục IV) – chỉ nhắc lại, gắn với thiết bị trong bài. Sản phẩm áp phích dùng cho năng lực số 2.2.NC1a."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Năng lực số & AI",
    "en": "Digital skills & AI"
   },
   "tieu": {
    "vi": "Hoạt động số: tìm nguồn tin cậy và bàn về lưới điện thông minh",
    "en": "Digital task: find reliable sources and discuss smart grids"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tìm kiếm (1.1.NC1b):** từ khoá “how an induction cooker works”, “transformer eddy current”. Ưu tiên trang của trường đại học, nhà sản xuất, tổ chức khoa học; đối chiếu ít nhất 2 nguồn; ghi lại địa chỉ nguồn.",
       "en": "**Search (1.1.NC1b):** keywords “how an induction cooker works”, “transformer eddy current”. Choose sites of universities, manufacturers, science groups; check at least 2 sources; write down the sources."
      },
      {
       "vi": "**AI trong thiết bị (NLa):** bếp từ thông minh tự giảm công suất khi nồi sôi, tự tắt khi nhấc nồi; trạm biến áp thông minh dự báo phụ tải, tránh quá tải → giảm hao phí, giảm phát thải.",
       "en": "**AI in devices (NLa):** smart induction cookers lower the power when the pot boils and switch off when the pot is lifted; smart substations predict the load and avoid overloading → less loss, fewer emissions."
      },
      {
       "vi": "**Đạo đức dữ liệu (NLb):** công tơ điện tử gửi dữ liệu tiêu thụ từng giờ. Dữ liệu này có thể cho biết khi nào nhà vắng người → cần: người dùng được biết và đồng ý, dữ liệu được bảo mật, chỉ dùng đúng mục đích.",
       "en": "**Data ethics (NLb):** smart meters send hourly electricity data. This data can show when a house is empty → we need: users who know and agree, secure data, use only for the stated purpose."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Search in English and compare two reliable sources.",
     "Tìm kiếm bằng tiếng Anh và so sánh hai nguồn tin cậy."
    ],
    [
     "Smart meters and AI can save energy, but they also collect data about our homes.",
     "Công tơ thông minh và AI có thể tiết kiệm năng lượng nhưng cũng thu thập dữ liệu về nhà ta."
    ],
    [
     "Who should see this data? Discuss in your group.",
     "Ai được xem dữ liệu này? Thảo luận nhóm."
    ]
   ],
   "hoiGV": [
    [
     "What can a stranger learn from your hourly electricity data?",
     "Người lạ có thể biết gì từ dữ liệu điện từng giờ của nhà em?",
     "When the family sleeps, is away, which devices are used (giờ ngủ, lúc vắng nhà…)."
    ],
    [
     "How does a smart grid help the environment?",
     "Lưới điện thông minh giúp môi trường thế nào?",
     "Less energy loss and better use of solar and wind power (giảm hao phí, dùng tốt điện mặt trời, gió)."
    ]
   ],
   "lenh": [
    [
     "Write two sources you trust and say why.",
     "Ghi hai nguồn em tin cậy và giải thích vì sao."
    ]
   ],
   "tu": [
    [
     "smart meter",
     "/smɑːt ˈmiːtə(r)/",
     "công tơ điện tử thông minh"
    ],
    [
     "consent",
     "/kənˈsent/",
     "sự đồng ý"
    ],
    [
     "emission",
     "/iˈmɪʃn/",
     "sự phát thải"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.1.NC1b, mục tiêu AI và khung 3439 NLa, NLb (Phụ lục I/III). Ví dụ AI nêu ở mức chức năng (không nêu tên hãng); nhiều bếp từ dùng cảm biến nhiệt và mạch tự động, không phải lúc nào cũng là AI – nhắc học sinh phân biệt. Không có mạng: giáo viên đọc tình huống, học sinh thảo luận."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Lõi máy biến áp thường làm bằng",
       "en": "1. The core of a transformer is usually made of"
      },
      "chon": [
       {
        "vi": "lá thép hoặc bạc.",
        "en": "steel or silver sheets."
       },
       {
        "vi": "lá sắt hoặc bạc pha silicon.",
        "en": "iron or silicon silver sheets."
       },
       {
        "vi": "lá nhôm hoặc sắt.",
        "en": "aluminium or iron sheets."
       },
       {
        "vi": "lá sắt hoặc thép pha silicon.",
        "en": "iron or silicon steel sheets."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Lõi gồm các lá sắt hoặc thép pha silicon ghép cách điện.",
       "en": "The core is made of insulated sheets of iron or silicon steel."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Phát biểu nào **không đúng** về máy biến áp?",
       "en": "2. Which statement about transformers is **not correct**?"
      },
      "chon": [
       {
        "vi": "Gồm hai cuộn dây có cùng số vòng dây.",
        "en": "It has two coils with the same number of turns."
       },
       {
        "vi": "Các cuộn dây thường làm bằng đồng, phủ lớp cách điện.",
        "en": "The coils are usually insulated copper wire."
       },
       {
        "vi": "Hoạt động dựa trên hiện tượng cảm ứng điện từ.",
        "en": "It works by electromagnetic induction."
       },
       {
        "vi": "Cuộn nối với tải tiêu thụ gọi là cuộn thứ cấp.",
        "en": "The coil connected to the load is the secondary coil."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai cuộn có số vòng KHÁC nhau thì mới thay đổi được điện áp.",
       "en": "The coils have DIFFERENT numbers of turns, so the voltage can change."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Dòng điện cảm ứng trong ghi ta điện được đưa đến đâu để nghe được âm?",
       "en": "3. Where does the induced current in an electric guitar go so we can hear it?"
      },
      "chon": [
       {
        "vi": "Máy hạ áp.",
        "en": "A step-down transformer."
       },
       {
        "vi": "Máy tăng áp.",
        "en": "A step-up transformer."
       },
       {
        "vi": "Máy tăng âm.",
        "en": "An amplifier."
       },
       {
        "vi": "Lõi thép.",
        "en": "An iron core."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Dòng điện cảm ứng được máy tăng âm khuếch đại rồi đưa ra loa.",
       "en": "The amplifier makes the current stronger and sends it to the loudspeaker."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "4. Cuộn sơ cấp N₁ vòng nối U₁ = 120 V thì U₂ = 100 V. Tăng thêm 150 vòng ở cuộn sơ cấp, bớt 150 vòng ở cuộn thứ cấp, nối U₁ = 160 V thì U₂ vẫn bằng 100 V. N₁ bằng",
       "en": "4. The primary (N₁ turns) on 120 V gives U₂ = 100 V. Add 150 turns to the primary, remove 150 from the secondary, use 160 V: U₂ is still 100 V. N₁ is"
      },
      "chon": [
       {
        "vi": "825 vòng.",
        "en": "825 turns."
       },
       {
        "vi": "1 170 vòng.",
        "en": "1 170 turns."
       },
       {
        "vi": "975 vòng.",
        "en": "975 turns."
       },
       {
        "vi": "1 320 vòng.",
        "en": "1 320 turns."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "N₂ = 5N₁/6. (N₂ − 150)/(N₁ + 150) = 100/160 → 160(5N₁/6 − 150) = 100(N₁ + 150) → (400/3 − 100)N₁ = 24 000 + 15 000 → N₁ = 1 170 vòng.",
       "en": "N₂ = 5N₁/6. (N₂ − 150)/(N₁ + 150) = 100/160 → 160(5N₁/6 − 150) = 100(N₁ + 150) → (400/3 − 100)N₁ = 24 000 + 15 000 → N₁ = 1 170 turns."
      }
     }
    }
   ],
   "giang": [
    [
     "Read each question and choose the best answer.",
     "Đọc từng câu và chọn đáp án đúng nhất."
    ],
    [
     "Question four is harder. Write two equations.",
     "Câu 4 khó hơn. Hãy viết hai phương trình."
    ]
   ],
   "hoiGV": [
    [
     "In question four, what is N₂ in terms of N₁?",
     "Ở câu 4, N₂ tính theo N₁ thế nào?",
     "N₂/N₁ = 100/120 → N₂ = 5N₁/6."
    ]
   ],
   "lenh": [
    [
     "Show your answer with your fingers.",
     "Giơ ngón tay chọn đáp án."
    ]
   ],
   "tu": [
    [
     "equation",
     "/ɪˈkweɪʒn/",
     "phương trình"
    ],
    [
     "silicon steel",
     "/ˈsɪlɪkən stiːl/",
     "thép pha silicon"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Bốn câu theo PowerPoint KGV (câu 1, 2, 3, 5); câu 4 (chốt m, n, p, q) bỏ vì mất hình. Câu 4 ở đây đã giải lại: N₁ = 1 170, N₂ = 975 (kiểm tra: 975/1 170 = 100/120; 825/1 320 = 100/160 ✓). Nếu thiếu thời gian, giao câu 4 về nhà."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: thiết bị nào dùng cảm ứng điện từ? Mô hình phanh điện từ",
    "en": "Application: which devices use induction? A model eddy-current brake"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Dựa vào cảm ứng điện từ",
        "en": "Uses electromagnetic induction"
       },
       {
        "vi": "Dựa vào hiện tượng khác",
        "en": "Uses another effect"
       }
      ],
      "hang": [
       [
        {
         "vi": "Máy phát điện, máy biến áp, sạc không dây, bếp từ, phanh điện từ, micro điện động, đàn ghi ta điện, cảm biến tốc độ bánh xe",
         "en": "Generators, transformers, wireless chargers, induction cookers, eddy-current brakes, dynamic microphones, electric guitars, wheel-speed sensors"
        },
        {
         "vi": "Lò vi sóng (sóng điện từ làm nóng), chuông điện (tác dụng từ của nam châm điện), máy in laser (tĩnh điện), bàn là (tác dụng nhiệt)",
         "en": "Microwave ovens (heated by electromagnetic waves), electric bells (magnetic effect of an electromagnet), laser printers (static electricity), irons (heating effect)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Dự án nhóm (về nhà):** mô tả cấu tạo, nguyên tắc hoạt động của **phanh điện từ** và làm mô hình: đĩa nhôm (hoặc đồng) quay trong khe giữa hai lõi thép của nam châm điện, nguồn một chiều, công tắc. Đóng công tắc → đĩa quay chậm dần.",
      "en": "**Group project (at home):** describe the parts and working of an **eddy-current brake** and build a model: an aluminium (or copper) disc turning in the gap between the two steel cores of an electromagnet, a DC supply and a switch. Close the switch → the disc slows down."
     }
    }
   ],
   "giang": [
    [
     "Not every electrical device uses induction. Sort them into two groups.",
     "Không phải thiết bị điện nào cũng dùng cảm ứng điện từ. Hãy xếp thành hai nhóm."
    ],
    [
     "A microwave oven heats food with electromagnetic waves, not with induction.",
     "Lò vi sóng làm nóng thức ăn bằng sóng điện từ, không phải bằng cảm ứng điện từ."
    ]
   ],
   "hoiGV": [
    [
     "Does the disc in the model brake need to be magnetic?",
     "Đĩa trong mô hình phanh có cần nhiễm từ không?",
     "No, it only needs to conduct electricity – aluminium works (không, chỉ cần dẫn điện)."
    ],
    [
     "What happens to the kinetic energy of the disc?",
     "Động năng của đĩa chuyển thành gì?",
     "It becomes heat in the disc (nhiệt năng)."
    ]
   ],
   "lenh": [
    [
     "Sort the cards into two groups.",
     "Xếp các thẻ thành hai nhóm."
    ]
   ],
   "tu": [
    [
     "microwave oven",
     "/ˈmaɪkrəweɪv ˈʌvn/",
     "lò vi sóng"
    ],
    [
     "dynamic microphone",
     "/daɪˈnæmɪk ˈmaɪkrəfəʊn/",
     "micro điện động"
    ],
    [
     "electric bell",
     "/ɪˈlektrɪk bel/",
     "chuông điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — SGK Câu hỏi tr80: “Nêu một số ứng dụng đơn giản khác của hiện tượng cảm ứng điện từ” – một số trang lời giải liệt kê cả lò vi sóng, loa, chuông, máy in laser (không chính xác). Bảng phân loại xây dựng từ PowerPoint PPTVL 12 (mục “Một số ứng dụng”) sau khi sửa lỗi: lò vi sóng, chuông điện, máy in laser KHÔNG dựa trên cảm ứng điện từ (loa điện động cũng chủ yếu dựa trên lực từ – không xếp vào bảng để tránh tranh cãi). Dự án phanh điện từ theo PowerPoint KGV, phần Vận dụng (cấu tạo và gợi ý vật liệu)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "transformer",
        "máy biến áp"
       ],
       [
        "primary coil",
        "cuộn sơ cấp"
       ],
       [
        "secondary coil",
        "cuộn thứ cấp"
       ],
       [
        "step-up",
        "tăng áp"
       ],
       [
        "step-down",
        "hạ áp"
       ],
       [
        "eddy current",
        "dòng điện Foucault / dòng điện xoáy"
       ],
       [
        "induction cooker",
        "bếp từ"
       ],
       [
        "induction coil",
        "cuộn dây cảm ứng"
       ],
       [
        "amplifier",
        "máy tăng âm"
       ],
       [
        "wireless charger",
        "sạc không dây"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Match the cards.",
     "Cùng ôn từ mới. Ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "Which device has a primary and a secondary coil but no shared core?",
     "Thiết bị nào có cuộn sơ cấp, thứ cấp nhưng không có lõi chung?",
     "A wireless charger (sạc không dây)."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 1,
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
       "vi": "Máy biến áp: hai cuộn dây quấn trên lõi kín; dựa trên cảm ứng điện từ; U₁/U₂ = N₁/N₂; chỉ hoạt động với dòng xoay chiều.",
       "en": "Transformer: two coils on a closed core; works by induction; U₁/U₂ = N₁/N₂; works only with AC."
      },
      {
       "vi": "Sạc không dây: cuộn trong đế sạc (sơ cấp) – cuộn trong điện thoại (thứ cấp).",
       "en": "Wireless charger: the coil in the pad (primary) – the coil in the phone (secondary)."
      },
      {
       "vi": "Đàn ghi ta điện: dây thép bị từ hoá dao động → từ thông qua cuộn cảm ứng biến thiên → dòng điện cùng tần số → máy tăng âm → loa.",
       "en": "Electric guitar: the magnetised steel string vibrates → the flux in the pickup coil changes → a current with the same frequency → amplifier → loudspeaker."
      },
      {
       "vi": "Dòng điện Foucault: có lợi (bếp từ, lò cảm ứng, phanh điện từ), có hại (nóng lõi máy) – hạn chế bằng lõi lá thép mỏng cách điện.",
       "en": "Eddy currents: useful (induction cookers, furnaces, brakes), harmful (hot cores) – reduced with thin insulated steel sheets."
      },
      {
       "vi": "Luôn tuân thủ quy tắc an toàn điện.",
       "en": "Always follow electrical safety rules."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại phiếu học tập số 1: em đã trả lời được điều “muốn biết” nào?",
      "en": "Back to worksheet 1: which of your “want to know” questions can you answer now?"
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. All these devices work because a changing flux induces a current.",
     "Cùng tổng kết. Mọi thiết bị này hoạt động vì từ thông biến thiên sinh ra dòng điện cảm ứng."
    ]
   ],
   "hoiGV": [
    [
     "What phenomenon does a wireless charger use?",
     "Sạc không dây dựa trên hiện tượng nào?",
     "Electromagnetic induction (cảm ứng điện từ)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo phần Kết luận, Ghi nhớ của PowerPoint KGV và nội dung PPTVL 12. Quay lại PHT 1 (cột “muốn biết”)."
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
       "vi": "Ôn tập kiến thức; hoàn thành bài tập trong sách bài tập và đề luyện tập Bài 18 trên trang.",
       "en": "Review the lesson; finish the workbook exercises and the Lesson 18 practice test on the website."
      },
      {
       "vi": "**Thuyết trình (3.1.NC1b):** làm bài trình chiếu đa phương tiện 3–5 slide giải thích một ứng dụng của dòng điện Foucault; ghi rõ nguồn tin (1.1.NC1b).",
       "en": "**Presentation (3.1.NC1b):** make a 3–5 slide multimedia presentation explaining one use of eddy currents; list your sources (1.1.NC1b)."
      },
      {
       "vi": "**Chia sẻ (2.2.NC1a):** làm áp phích số về an toàn điện, chia sẻ lên nhóm lớp hoặc trang của trường (có sự đồng ý của giáo viên).",
       "en": "**Share (2.2.NC1a):** make a digital poster about electrical safety and share it in the class group or on the school page (with your teacher's permission)."
      },
      {
       "vi": "Nhóm: mô hình phanh điện từ. Xem trước Bài 19. Điện từ trường. Mô hình sóng điện từ.",
       "en": "Groups: the eddy-current brake model. Read Lesson 19. The electromagnetic field. The electromagnetic wave model."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make your presentation and your safety poster.",
     "Bài về nhà: làm bài trình chiếu và áp phích an toàn."
    ],
    [
     "Next time: the electromagnetic field and electromagnetic waves.",
     "Buổi sau: điện từ trường và sóng điện từ."
    ]
   ],
   "hoiGV": [
    [
     "Where will you share your poster?",
     "Em sẽ chia sẻ áp phích ở đâu?",
     "In the class group or on the school page (nhóm lớp, trang trường)."
    ]
   ],
   "lenh": [
    [
     "Submit your work before the next lesson.",
     "Nộp sản phẩm trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "poster",
     "/ˈpəʊstə(r)/",
     "áp phích"
    ],
    [
     "permission",
     "/pəˈmɪʃn/",
     "sự cho phép"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (ôn bài, SBT, xem trước Bài 19). Sản phẩm số đáp ứng 1.1.NC1b, 2.2.NC1a, 3.1.NC1b (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 19. Điện từ trường. Mô hình sóng điện từ.",
      "en": "See you in Lesson 19. The electromagnetic field. The electromagnetic wave model."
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
