/* Bài giảng song ngữ – Vật lí 12 – Chương III. Từ trường – Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 20; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. bai 15_luc_tu_dd_tu KGV.pptx" (câu hỏi khởi động; dụng cụ và các bước thí nghiệm; 4 câu hỏi
     nhóm và trả lời; quy tắc bàn tay trái; Hoạt động tr62 (Hình 15.2); Câu hỏi tr62 (Hình 15.4); 3 thí nghiệm rút ra F = BILsinα;
     2 bài tập; thực hành đo cảm ứng từ tr63–64 với ví dụ Bảng 15.1; 5 câu luyện tập; 1 bài vận dụng; hướng dẫn về nhà).
   - PowerPoint bộ PPTVL 12: "Bài 15 LUC TU. CAM UNG TU.pptx" (fileId 14eraqhmMOo2wORgeNjm-XrNEL2oh4PiX): trò chơi khởi động
     4 thẻ màu ôn Bài 14; phiếu học tập 1–4; định nghĩa 1 T và đơn vị tesla theo đơn vị cơ bản; bảng số liệu thực hành (I, F, B);
     nguyên nhân sai số và giải pháp; 7 câu luyện tập; nhiệm vụ về nhà (tàu đệm từ).
   - Trang bài học bai/vl12-b15-luc-tu-cam-ung-tu.json (tên tiếng Anh, thuật ngữ).
   Công cụ đọc PowerPoint chỉ trả chữ: hình (15.1, 15.2, 15.4…) và công thức bị mất → vẽ lại sơ đồ trong vl12-bai15/; công thức
   viết lại theo SGK.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại)
   - Hình 15.4 SGK không đọc được: dùng hình minh hoạ tự vẽ có cùng kết quả như đáp án KGV (a: lực vuông góc trang giấy, hướng vào;
     b: lực song song trang giấy, hướng xuống; c: dòng điện song song đường sức → không có lực từ).
   - Bước 4 thực hành, KGV ghi “điều chỉnh cường độ dòng điện qua NAM CHÂM ĐIỆN ở mức ban đầu 0,1 A”, nhưng bước 5 và bảng số liệu
     là dòng điện qua KHUNG DÂY → bài giảng ghi: dòng điện qua khung dây bắt đầu từ 0,1 A, dòng qua nam châm điện giữ không đổi.
   - Bảng số liệu: dùng bảng của PPTVL 12 (I = 0,1–0,4 A; F = 0,02–0,09 N; cột B tính được 0,010–0,013 T), suy ra L = 20 m
     (khung 200 vòng, cạnh 0,1 m – như KGV ghi “Ln = 0,1.200 = 20 m”). Tính lại: B̄ ≈ 0,0114 T, ΔB ≈ 0,0007 T. Bảng 15.1 trong KGV
     (F = 0,25; 0,50; 0,65; 0,70 N; kết quả B = 0,10 ± 0,02 T) không tuyến tính ở hai lần cuối → chỉ nhắc trong ghi chú.
   - KGV, bài 2: đáp án bị mất phần a → tính lại I = N|e|/t = 10¹⁸ · 1,6·10⁻¹⁹ / 1 = 0,16 A; F = 4·10⁻⁴ N (khớp KGV, PPTVL).
   - KGV câu 5 (thanh đồng treo, đáp án bị mất số): tính lại I = 10√3 ≈ 17,3 A, lực căng mỗi dây 2 N (khớp đáp án “C … và 2 N”).
   - KGV câu 4 ghi “F = 3.10⁻² F” → sửa đơn vị thành N; I tính được ≈ 60,6 A, chọn 60 A như KGV.
   - PPTVL: phiếu 4 phần c mô tả đo bằng “từ kế” (lẫn với thí nghiệm khác) → không dùng; các câu luyện tập dạng hình (câu 1–3)
     mất hình → bỏ. Các nhãn trò chơi (“chọn vòng cổ”…) không đưa vào. Video thí nghiệm → bỏ (không dùng video).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,13), tiếng Anh dùng dấu chấm (0.13).
   Rà soát 13/12/2026: đối chiếu SGK Bài 15 tr.61–64 qua lời giải SGK (loigiaihay.com, vietjack.com): Hoạt động Hình 15.2 và Câu hỏi
   Hình 15.4 ở tr.62, Câu hỏi 1–2 tr.63 (0,13 N; 0,16 A; 4·10⁻⁴ N – khớp), thực hành tr.63–64; tính lại mọi đáp số (đều đúng). Đổi kí hiệu góc θ → α
   ở slide 2, 3, 19 cho thống nhất với SGK (Phụ lục viết θ). Bảng số liệu PPTVL cho đúng kết quả lời giải SGK (B̄ = 0,0115 T, ΔB = 0,001 T khi làm tròn
   cột B) → ghi thêm trên slide 17. Hình: các hình người trước đã sửa đã xem lại (chiều lực đúng quy tắc bàn tay trái ở cả 4 hình); sửa thêm
   thanh-trong-nam-cham-u.svg (nhãn dòng điện đè đứt 2 đường sức → chuyển xuống dưới); gắn vào bài 2 hình người trước đã vẽ nhưng chưa dùng: goc-alpha.svg (slide 14),
   thanh-dong-treo.svg (slide 20). Thêm slide 13 thí nghiệm (mô phỏng Walter Fendt “Lorentz Force” + video “Motor Effect F=BIL - Physics A-level
   Practical”, kênh Malmesbury Education) → các slide sau lùi 1 số. Bổ sung đáp án hoiGV slide 12, 21; thêm lenh slide 25; thêm khbd.
   Thầy xem lại: tiết 1 dài 49 phút nếu dạy cả slide 13 (thêm) – nay 50 phút sau khi thêm slide Từ vựng; video dùng cân điện tử (khác cân đòn SGK) – nên xem trước.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (34'), HĐ2.2. (15'), HĐ2.3. (25'), HĐ3. (39'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai15",
 "tomTat": "../#/bai/bai-15-luc-tu-tac-dung-len-day-dan-mang-dong-dien-cam-ung-tu",
 "tieuDe": {
  "vi": "Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ",
  "en": "Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the simulation and the video."
    },
    {
     "vi": "Bộ thí nghiệm “cân dòng điện” (nếu trường có): nam châm điện, đòn cân, gia trọng, khung dây, lực kế, đèn chỉ hướng từ trường, 2 ampe kế, 2 biến trở, 2 công tắc, nguồn điện một chiều.",
     "en": "A “current balance” kit (if available): electromagnet, balance arm, counterweight, coil frame, force meter, field-direction light, 2 ammeters, 2 rheostats, 2 switches, a DC supply."
    },
    {
     "vi": "Nam châm chữ U, một đoạn dây đồng, pin để biểu diễn nhanh lực từ; phiếu học tập (4 câu hỏi nhóm, bảng số liệu); thẻ màu A–D và thẻ Đúng/Sai.",
     "en": "A U-shaped magnet, a copper wire and a battery for a quick demo; worksheets (4 group questions, the data table); A–D colour cards and True/False cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay, giấy kẻ ô.",
     "en": "Physics 12 textbook, notebook, calculator, squared paper."
    },
    {
     "vi": "Ôn Bài 14 (từ trường, đường sức từ, quy tắc nắm tay phải); ôn điều kiện cân bằng lực (Vật lí 10).",
     "en": "Review Lesson 14 (magnetic fields, field lines, the right-hand grip rule) and force equilibrium (Physics 10)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại/máy tính có bảng tính (Excel/Google Trang tính).",
     "en": "One phone or computer with a spreadsheet app per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; thay bằng báo cáo thực hành ngắn bằng tiếng Anh (phương án, bảng số liệu, kết quả B̄ ± ΔB và một câu về nguyên nhân sai số). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic field chapter, so groups write a short English practical report (method, data table, the result B ± ΔB and one sentence on sources of error). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.15, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "current-carrying conductor",
     "am": "/ˈkʌrənt ˌkæriɪŋ kənˈdʌktə(r)/",
     "nghia": "dây dẫn mang dòng điện",
     "cau": "A force might act on a current-carrying conductor placed in a magnetic field."
    },
    {
     "tu": "magnetic force",
     "am": "/mæɡˈnetɪk fɔːs/",
     "nghia": "lực từ",
     "cau": "The magnetic force acts on the wire when a current passes through it."
    },
    {
     "tu": "magnetic flux density",
     "am": "/mæɡˈnetɪk flʌks ˈdensəti/",
     "nghia": "độ lớn cảm ứng từ / cảm ứng từ",
     "cau": "Magnetic flux density is defined as the force acting per unit current per unit length on a wire placed at right angles to the magnetic field."
    },
    {
     "tu": "tesla",
     "am": "/ˈteslə/",
     "nghia": "tesla (đơn vị đo cảm ứng từ)",
     "cau": "In the SI system, the unit of magnetic flux density is the tesla (T)."
    },
    {
     "tu": "Fleming's left-hand rule",
     "am": "/ˈflemɪŋz ˌleft hænd ˈruːl/",
     "nghia": "quy tắc bàn tay trái",
     "cau": "The direction of the force is given by Fleming's left-hand rule."
    },
    {
     "tu": "perpendicular",
     "am": "/ˌpɜːpənˈdɪkjələ(r)/",
     "nghia": "vuông góc",
     "cau": "The maximum force occurs when the conductor is placed perpendicular to the magnetic field."
    },
    {
     "tu": "parallel",
     "am": "/ˈpærəlel/",
     "nghia": "song song",
     "cau": "If the current is parallel to the magnetic field, the magnetic force is zero."
    },
    {
     "tu": "direct current (DC)",
     "am": "/dəˌrekt ˈkʌrənt/",
     "nghia": "dòng điện một chiều",
     "cau": "The experiment uses a direct current power supply to provide a steady flow of charge."
    },
    {
     "tu": "electromagnet",
     "am": "/ɪˈlektrəʊmæɡnət/",
     "nghia": "nam châm điện",
     "cau": "An electromagnet is used to create a strong, uniform magnetic field for the experiment."
    },
    {
     "tu": "uniform magnetic field",
     "am": "/ˈjuːnɪfɔːm mæɡˈnetɪk fiːld/",
     "nghia": "từ trường đều",
     "cau": "The force formula is often applied to a straight wire placed in a uniform magnetic field."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, đơn vị",
       "en": "Defining a quantity and its unit"
      },
      "mau": [
       "Magnetic flux density is the force per unit current per unit length on a wire at right angles to the field.",
       "One tesla is the flux density that gives a force of one newton on a one-metre wire carrying one ampere."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định chiều lực từ",
       "en": "Finding the direction of the force"
      },
      "mau": [
       "Using Fleming's left-hand rule, the force on the wire points upwards / downwards.",
       "If we reverse the current, the force reverses."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sự phụ thuộc",
       "en": "Describing how one quantity depends on another"
      },
      "mau": [
       "The force is directly proportional to the current and to the length of the wire.",
       "The force is greatest when the wire is perpendicular to the field and zero when it is parallel."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả đo",
       "en": "Reporting a measurement"
      },
      "mau": [
       "The mean value of B is … tesla, with an uncertainty of … tesla.",
       "The main source of error is …"
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trả lời câu hỏi nhóm về thí nghiệm, dùng quy tắc bàn tay trái giải thích chiều lực trước lớp, báo cáo kết quả đo B bằng cân dòng điện, sửa câu sai trong trò chơi đúng – sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they answer the group questions on the experiment, explain the direction of the force with the left-hand rule in front of the class, report their measurement of B with the current balance, correct the false statements in the true–false game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường đều; quy tắc bàn tay trái; F = BIL sinα; cảm ứng từ B, đơn vị tesla; đo B bằng cân dòng điện.",
     "en": "The magnetic force on a current-carrying wire in a uniform magnetic field; Fleming's left-hand rule; F = BIL sin α; magnetic flux density B and the tesla; measuring B with a current balance."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa B, nêu chiều lực, mô tả sự phụ thuộc của F và báo cáo kết quả đo.",
     "en": "Use the key words and the sentence frames in b) to define B, state the direction of the force, describe how F depends on I, L and α, and report a measurement."
    },
    "cognition": {
     "vi": "Rút ra quy luật F ~ I, F ~ L, F ~ sinα từ bảng thí nghiệm; vận dụng quy tắc bàn tay trái trong không gian; tính B, ước lượng sai số; mô hình hoá số liệu bằng bảng tính.",
     "en": "Infer F ∝ I, F ∝ L and F ∝ sin α from data; apply the left-hand rule in three dimensions; calculate B and estimate the uncertainty; model data in a spreadsheet."
    },
    "culture": {
     "vi": "Lực từ trong động cơ điện, loa, tàu đệm từ; trung thực khi ghi và báo cáo số liệu thực hành.",
     "en": "The magnetic force in electric motors, loudspeakers and maglev trains; honesty when recording and reporting practical data."
    }
   },
   "phieu": {
    "tomTat": [
     "A force can act on a current-carrying conductor placed in a magnetic field.",
     "The magnitude of this force is F = BIL sin α, where α is the angle between the wire and the magnetic field; its direction is given by Fleming's left-hand rule. The force is greatest when the wire is perpendicular to the field and zero when it is parallel.",
     "Magnetic flux density B is the force acting per unit current per unit length on a wire placed at right angles to the magnetic field: B = F/(IL). Its SI unit is the tesla: 1 T = 1 N/(A·m)."
    ],
    "viDu": {
     "de": "A straight wire of length 1.0 m carries a current of 3.0 A in a uniform magnetic field of flux density 5.0 × 10⁻² T. The wire makes an angle of 60° with the magnetic field. Determine the magnitude of the magnetic force on the wire.",
     "buoc": [
      "Step 1 – Identify the known values: L = 1.0 m, I = 3.0 A, B = 5.0 × 10⁻² T, α = 60°.",
      "Step 2 – Write the formula: F = BIL sin α.",
      "Step 3 – Substitute and conclude: F = (5.0 × 10⁻²)(3.0)(1.0) sin 60° ≈ 0.13 N."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "current-carrying conductor",
        "dây dẫn mang dòng điện"
       ],
       [
        "magnetic flux density",
        "cảm ứng từ"
       ],
       [
        "perpendicular",
        "vuông góc"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "uniform magnetic field",
        "từ trường đều"
       ]
      ],
      "dap": "1 – dây dẫn mang dòng điện; 2 – cảm ứng từ; 3 – vuông góc; 4 – nam châm điện; 5 – từ trường đều."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of magnetic flux density is the ______ (T). The magnetic force on a wire is greatest when the wire is ______ to the field and zero when the wire is ______ to the field.",
      "dap": "tesla; perpendicular; parallel."
     },
     {
      "loai": "chon",
      "de": "A straight wire is perpendicular to a uniform magnetic field. Which change does NOT change the magnitude of the magnetic force on it?",
      "chon": [
       "Doubling the current",
       "Reversing the direction of the current",
       "Doubling the length of wire in the field",
       "Turning the wire until it is parallel to the field"
      ],
      "dung": 1,
      "dap": "B. Reversing the current reverses the direction of the force, but F = BIL sin α stays the same."
     },
     {
      "loai": "tinh",
      "de": "A straight conductor 0.20 m long carries a current of 2.5 A. It is placed at right angles to a uniform magnetic field of flux density 0.40 T. Calculate the magnetic force on the conductor.",
      "dap": "α = 90°, sin α = 1: F = BIL = 0.40 × 2.5 × 0.20 = 0.20 N."
     },
     {
      "loai": "tinh",
      "de": "A wire carrying a 5.0 A current is placed in a magnetic field of 0.15 T. The length of the wire in the field is 0.40 m. Calculate the force on the wire when the angle between the wire and the field is (a) 30°, (b) 90°, (c) 0°.",
      "dap": "BIL = 0.15 × 5.0 × 0.40 = 0.30 N. (a) F = 0.30 × sin 30° = 0.15 N. (b) F = 0.30 N. (c) F = 0 (the wire is parallel to the field)."
     },
     {
      "loai": "tinh",
      "de": "A straight wire of length 0.50 m is placed perpendicular to a uniform magnetic field of 5.0 mT. The magnetic force on the wire is 1.5 × 10⁻³ N. Calculate the current in the wire.",
      "dap": "I = F/(BL) = (1.5 × 10⁻³)/(5.0 × 10⁻³ × 0.50) = 0.60 A."
     },
     {
      "loai": "dungSai",
      "de": "A rectangular coil hangs from a balance (current balance). Its bottom horizontal side, 10 cm long, is perpendicular to a horizontal uniform magnetic field between two magnets. When a current of 1.5 A is switched on, the balance shows an extra downward magnetic force of 0.020 N.",
      "y": [
       {
        "en": "The magnetic force on the bottom side is perpendicular to both the current and the field.",
        "dung": true
       },
       {
        "en": "The magnetic flux density between the magnets is about 0.13 T.",
        "dung": true
       },
       {
        "en": "If the current is reversed, the balance reading becomes smaller than without current.",
        "dung": true
       },
       {
        "en": "If the current is doubled, the magnetic flux density between the magnets doubles.",
        "dung": false
       }
      ],
      "dap": "a True (left-hand rule). b True: B = F/(IL) = 0.020/(1.5 × 0.10) ≈ 0.13 T. c True: the force becomes upwards. d False: B depends only on the magnets; doubling I doubles the force, not B."
     },
     {
      "loai": "giaiThich",
      "de": "In the current balance above, the field between the magnets points into the page and the magnetic force on the bottom side is downwards. Use Fleming's left-hand rule to find the direction of the current in the bottom side, and say what happens to the force if the field is reversed.",
      "dap": "Hold the left hand so that the field lines go into the palm (field into the page) and the thumb points down along the force: the fingers then point from right to left, so the current in the bottom side flows from right to left. If the field (or the current) is reversed, the force becomes upwards."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 15 (Lesson 12.15), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã tính lại ví dụ mẫu và câu 1–4 (đúng: 0,13 N; 0,20 N; 0,15 N – 0,30 N – 0; B ≈ 0,13 T; 0,60 A); câu 3 (khung dây treo trên cân, tài liệu dẫn “hình thí nghiệm trong SGK”) ghi số liệu ngay trong đề và tách thành câu đúng/sai và câu giải thích có cho sẵn chiều từ trường; góc θ của tài liệu đổi thành α cho thống nhất với SGK; thêm câu nối cột, điền khuyết và trắc nghiệm."
   },
   "docCongThuc": [
    [
     "F = BIL sin α",
     "F equals B I L sine alpha",
     "The magnetic force equals the flux density times the current times the length of wire times the sine of the angle between the wire and the field."
    ],
    [
     "B = F/(IL)",
     "B equals F over I L",
     "Magnetic flux density is the force per unit current per unit length on a wire at right angles to the field."
    ],
    [
     "1 T = 1 N/(A·m)",
     "one tesla equals one newton per ampere metre",
     "The definition of the tesla, the SI unit of magnetic flux density."
    ],
    [
     "5.0 mT = 5.0 × 10⁻³ T",
     "five point oh millitesla equals five point oh times ten to the minus three tesla",
     "Converting millitesla to tesla."
    ],
    [
     "α = 90° ⇒ F = BIL",
     "alpha equals ninety degrees, so F equals B I L",
     "The force is greatest when the wire is perpendicular to the field; α = 0 gives F = 0."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng đúng quy tắc bàn tay trái xác định chiều lực từ (và chiều dòng điện hoặc từ trường khi biết hai đại lượng kia).",
      "en": "Uses the left-hand rule correctly to find the direction of the force (or of the current or field when the other two are known)."
     },
     {
      "vi": "Tính đúng F = BIL sinα, đổi đơn vị SI (cm → m, mT → T), xác định đúng góc α giữa dây và từ trường.",
      "en": "Calculates F = BIL sin α correctly, converts to SI units (cm → m, mT → T) and identifies the angle α between the wire and the field."
     },
     {
      "vi": "Nêu phương án đo B bằng cân dòng điện, xử lí số liệu, viết kết quả B̄ ± ΔB và nêu nguyên nhân sai số.",
      "en": "Describes how to measure B with a current balance, processes the data, writes the result B ± ΔB and gives sources of error."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: magnetic force, magnetic flux density, tesla, perpendicular, parallel.",
      "en": "Uses the key words correctly: magnetic force, magnetic flux density, tesla, perpendicular, parallel."
     },
     {
      "vi": "Đọc đúng công thức “F equals B I L sine alpha” và đơn vị tesla, millitesla.",
      "en": "Reads “F equals B I L sine alpha” correctly and says tesla and millitesla correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức lực từ và đọc bằng tiếng Anh; nêu đơn vị của B.",
      "en": "Write the formula for the magnetic force, say it in English and give the unit of B."
     },
     {
      "vi": "Dây dài 0,50 m, I = 2,0 A, đặt trong từ trường đều B = 0,10 T, hợp với đường sức góc 30°. Tính lực từ. (Đáp số: 0,050 N)",
      "en": "A 0.50 m wire carries 2.0 A in a uniform field of 0.10 T at 30° to the field lines. Find the magnetic force. (Answer: 0.050 N)"
     },
     {
      "vi": "Ghép đúng nghĩa: perpendicular, parallel, magnetic flux density; viết một câu tiếng Anh dùng từ “perpendicular”.",
      "en": "Give the meanings of perpendicular, parallel and magnetic flux density; write one English sentence with the word “perpendicular”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Vì sao động cơ điện quay được? (6 phút)",
     "en": "Activity 1. Warm-up: why does an electric motor turn? (6 min)"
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
     "vi": "Ôn lại từ trường, đường sức từ (Bài 14); nêu mục tiêu, năng lực số và AI; đặt vấn đề: xác định lực từ và cảm ứng từ thế nào?",
     "en": "Review magnetic fields and field lines; share the objectives, digital skills and AI goals; raise the question: how do we find the magnetic force and B?"
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 4 câu ôn Bài 14; câu hỏi mở đầu SGK tr.61 (phương, chiều, độ lớn lực từ; cách xác định cảm ứng từ).",
     "en": "A 4-question box game on Lesson 14; the opening question (line of action, direction and size of the force; how to find B)."
    },
    "sanPham": {
     "vi": "Đáp án trò chơi; dự đoán của học sinh về các yếu tố ảnh hưởng đến lực từ ghi trên bảng.",
     "en": "Game answers; students' guesses about what the force depends on, written on the board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số/AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức trò chơi hộp quà (slide 5, 3 phút): mỗi câu 10 giây, giơ thẻ màu; nêu câu hỏi mở đầu (slide 6).",
      "en": "T greets the class and introduces the lesson, the objectives and the digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the mystery-box game (slide 5, 3 minutes): 10 seconds per question, Ss show colour cards; T asks the opening question (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we learn about the magnetic force on a current-carrying wire.",
        "Chào cả lớp. Hôm nay ta học về lực từ tác dụng lên dây dẫn mang dòng điện."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Choose a box. You have ten seconds. Show your colour card.",
        "Chọn một hộp. Các em có mười giây. Giơ thẻ màu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ khó theo GV; các đội chọn hộp, giơ thẻ màu A–D; học sinh suy nghĩ cá nhân 1 phút về câu hỏi mở đầu.",
      "en": "Ss read the vocabulary list silently and repeat the difficult words after T; the teams choose boxes and show colour cards A–D; each S thinks about the opening question for 1 minute.",
      "noi": [
       [
        "Listen and repeat: perpendicular, parallel, tesla.",
        "Nghe và nhắc lại: perpendicular, parallel, tesla."
       ],
       [
        "Think on your own for one minute.",
        "Suy nghĩ cá nhân trong một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng được điểm; 2–3 học sinh nêu dự đoán, GV ghi lên góc bảng.",
      "en": "Teams with correct answers score points; 2–3 Ss give their predictions and T writes them in a corner of the board.",
      "noi": [
       [
        "What do you predict? Tell me in one sentence.",
        "Em dự đoán thế nào? Nói một câu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: từ trường tác dụng lực từ lên dòng điện; giữ dự đoán để đối chiếu ở slide 12; dẫn vào mục I.",
      "en": "T concludes: a magnetic field exerts a magnetic force on a current; the predictions are kept to compare on slide 12 → Part I.",
      "noi": [
       [
        "A magnetic field exerts a force on a current. Let's see how.",
        "Từ trường tác dụng lực lên dòng điện. Cùng xem như thế nào."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thí nghiệm xác định hướng của lực từ (34 phút)",
     "en": "Activity 2.1. Experiment: the direction of the magnetic force (34 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 34,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), problem posing and solving (theoretical reasoning), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thực hiện (hoặc quan sát) thí nghiệm để mô tả hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện; xác định hướng lực từ bằng quy tắc bàn tay trái.",
     "en": "Do (or watch) an experiment to describe the direction of the force on a current-carrying wire; find the direction with the left-hand rule."
    },
    "noiDung": {
     "vi": "Dụng cụ, các bước thí nghiệm cân dòng điện; 4 câu hỏi nhóm; quy tắc bàn tay trái; Hoạt động SGK tr.62 (Hình 15.2, thanh M₁M₂); Câu hỏi SGK tr.62 (Hình 15.4a, b, c).",
     "en": "The current-balance equipment and steps; 4 group questions; the left-hand rule; the rod M₁M₂ activity and the three-wire question on page 62."
    },
    "sanPham": {
     "vi": "Câu trả lời 4 câu hỏi nhóm; chiều lực từ ở Hình 15.2 (hướng lên) và Hình 15.4 (a: vào trong; b: xuống dưới; c: không có lực).",
     "en": "Answers to the 4 group questions; force directions in Figure 15.2 (up) and Figure 15.4 (a: into the page; b: down; c: no force)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu dụng cụ (slide 7), làm thí nghiệm biểu diễn nếu có bộ cân dòng điện; giao nhóm trả lời 4 câu hỏi trong 3 phút (slide 8); hướng dẫn quy tắc bàn tay trái (slide 9); giao Hoạt động tr.62 (slide 10) và Câu hỏi tr.62 theo cặp (slide 11).",
      "en": "T introduces the apparatus (slide 7) and does a demonstration if a current balance is available; T asks the groups to answer 4 questions in 3 minutes (slide 8); T explains the left-hand rule (slide 9); T sets the Activity on page 62 (slide 10) and the Question on page 62 for pairs (slide 11).",
      "noi": [
       [
        "Watch the coil when I switch on the current.",
        "Quan sát khung dây khi thầy/cô đóng mạch."
       ],
       [
        "Hold up your left hand like in the picture.",
        "Giơ bàn tay trái lên giống như hình."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát khung dây khi đóng/mở công tắc, đổi chiều dòng điện; thảo luận nhóm; cả lớp giơ bàn tay trái làm theo hình; cặp kiểm tra tay của nhau cho từng trường hợp.",
      "en": "Ss watch the coil when the switch is closed and opened and when the current is reversed; they discuss in groups; the whole class holds up their left hands as in the picture; pairs check each other's hands for each case.",
      "noi": [
       [
        "Check your partner's hand. Is the thumb in the right direction?",
        "Kiểm tra tay của bạn. Ngón cái đã đúng chiều chưa?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm trả lời một câu hỏi; học sinh dùng bàn tay trái chỉ chiều lực từ trước lớp; lớp chọn đáp án câu hỏi nhanh slide 10.",
      "en": "Each group answers one question; Ss use their left hands to show the direction of the force in front of the class; the class chooses the answer to the quick question on slide 10.",
      "noi": [
       [
        "Using the left-hand rule, which way does the force point?",
        "Theo quy tắc bàn tay trái, lực hướng về phía nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy tắc bàn tay trái; lực từ vuông góc với dây và với đường sức; đổi chiều một trong hai dòng điện thì lực đổi chiều; dây song song với đường sức thì không có lực. Phân biệt với quy tắc nắm bàn tay phải (Bài 14).",
      "en": "T finalises the left-hand rule: the magnetic force is perpendicular to the wire and to the field lines; reversing either current reverses the force; a wire parallel to the field lines feels no force. T contrasts it with the right-hand grip rule (Lesson 14).",
      "noi": [
       [
        "Left hand for the force, right hand for the field lines.",
        "Tay trái cho lực từ, tay phải cho đường sức từ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Xây dựng khái niệm cảm ứng từ, biểu thức lực từ (15 phút)",
     "en": "Activity 2.2. Magnetic flux density and the force formula (15 min)"
    },
    "slide": [
     12,
     15
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem posing and solving (theoretical reasoning), cooperative group learning. Techniques: group work, think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Rút ra F tỉ lệ với I, L, sinα; định nghĩa cảm ứng từ B = F/(IL sinα); kiểm chứng chiều và độ lớn lực từ bằng mô phỏng và video (5.2.NC1b). Xác định được độ lớn lực từ F = BIL sinα; định nghĩa đơn vị tesla; nêu được đơn vị cơ bản và dẫn xuất của các đại lượng từ; vận dụng giải ví dụ.",
     "en": "Find that F is proportional to I, L and sin α; define B = F/(IL sin α); check the direction and size of the force with a simulation and a video. Find the size of the force F = BIL sin α; define the tesla; state base and derived units of magnetic quantities; solve examples."
    },
    "noiDung": {
     "vi": "Bảng 3 thí nghiệm (giữ nguyên – thay đổi – kết quả); định nghĩa B; mô phỏng “Lorentz Force” (Walter Fendt) và video đo F = BIL bằng cân. F = BIL sinα; hình góc α; 1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹; bảng đơn vị (A, N, T, Wb); Câu hỏi 1, 2 SGK tr.63.",
     "en": "The three-experiment table; the definition of B; the Walter Fendt “Lorentz Force” simulation and a video measuring F = BIL with a balance. F = BIL sin α; the angle α figure; 1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹; the unit table (A, N, T, Wb); questions 1 and 2 on page 63."
    },
    "sanPham": {
     "vi": "Định nghĩa B trong vở; dự đoán và kết quả quan sát mô phỏng (đổi chiều I hoặc B thì F đổi chiều), video (F tỉ lệ với I). Phân tích đơn vị tesla trên bảng; lời giải: 0,13 N; 0,16 A; 4·10⁻⁴ N.",
     "en": "The definition of B in notebooks; predictions and observations from the simulation and the video. The tesla worked out in base units; answers: 0.13 N; 0.16 A; 4 × 10⁻⁴ N."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng 3 thí nghiệm (slide 12), hỏi “vì sao giữ nguyên các đại lượng khác?”; slide 13 (nếu có mạng): yêu cầu dự đoán bằng bàn tay trái trước khi bấm On, dự đoán số chỉ cân khi I tăng gấp đôi. GV nêu biểu thức và định nghĩa 1 T (slide 14), yêu cầu một học sinh phân tích đơn vị tesla theo đơn vị cơ bản; giao hai ví dụ (slide 15) cho hai học sinh lên bảng, cả lớp làm vào vở.",
      "en": "T shows the table of 3 experiments (slide 12) and asks “Why do we keep the other quantities constant?”; on slide 13 (with Internet) Ss predict with their left hands before T presses On, and predict the balance reading when I is doubled. T presents the formula and the definition of 1 T (slide 14) and asks one S to express the tesla in base units; T sets two examples (slide 15) for two Ss at the board while the class works in their notebooks.",
      "noi": [
       [
        "Why do we keep the other quantities constant?",
        "Vì sao ta giữ nguyên các đại lượng khác?"
       ],
       [
        "Predict: what happens to the force if the current doubles?",
        "Dự đoán: lực thay đổi thế nào nếu dòng điện tăng gấp đôi?"
       ],
       [
        "F equals B I L sine alpha. Repeat after me.",
        "F bằng B I L sin alpha. Nhắc lại theo thầy/cô."
       ],
       [
        "Can you write the tesla in base units?",
        "Em viết được tesla theo đơn vị cơ bản không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng, rút ra quy luật; quan sát mô phỏng (Reverse current, Turn magnet) và video, ghi số chỉ cân. Học sinh đổi đơn vị SI (50 cm = 0,5 m; 5 mT = 5·10⁻³ T), tính bằng máy tính cầm tay.",
      "en": "Ss read the table and find the pattern; they watch the simulation (Reverse current, Turn magnet) and the video and write down the balance readings. Ss convert to SI units (50 cm = 0.5 m; 5 mT = 5 × 10⁻³ T) and calculate with their calculators.",
      "noi": [
       [
        "Write down the balance reading each time.",
        "Ghi số chỉ của cân mỗi lần."
       ],
       [
        "Convert centimetres to metres first.",
        "Đổi xentimét ra mét trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu kết luận F ~ I, F ~ L, F ~ sinα; so sánh với dự đoán ở slide 6 và kết quả mô phỏng. Hai học sinh trình bày trên bảng; lớp nhận xét.",
      "en": "Ss state the conclusions F ∝ I, F ∝ L, F ∝ sin α and compare them with the predictions from slide 6 and the simulation results. Two Ss present their solutions on the board; the class comments.",
      "noi": [
       [
        "The force is directly proportional to the current.",
        "Lực từ tỉ lệ thuận với cường độ dòng điện."
       ],
       [
        "Do you agree with the answer on the board?",
        "Các em có đồng ý với kết quả trên bảng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: tỉ số F/(IL sinα) không đổi với một từ trường, gọi là cảm ứng từ B. Không có mạng thì bỏ slide 13. Kết thúc tiết 1. GV chốt: lực lớn nhất khi α = 90°, bằng 0 khi α = 0° hoặc 180°; tesla là đơn vị dẫn xuất, ampe là đơn vị cơ bản.",
      "en": "T concludes: the ratio F/(IL sin α) is constant for a given field and is called the magnetic flux density B. Without Internet, slide 13 is skipped. End of period 1. T concludes: the force is greatest when α = 90° and zero when α = 0° or 180°; the tesla is a derived unit, the ampere is a base unit.",
      "noi": [
       [
        "This ratio is called the magnetic flux density, B.",
        "Tỉ số này gọi là cảm ứng từ, kí hiệu B."
       ],
       [
        "The force is greatest when the wire is perpendicular to the field.",
        "Lực lớn nhất khi dây vuông góc với từ trường."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Đo cảm ứng từ bằng cân dòng điện (25 phút)",
     "en": "Activity 2.3. Measuring B with a current balance (25 min)"
    },
    "slide": [
     16,
     19
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thảo luận thiết kế phương án, lựa chọn và thực hiện (hoặc mô tả) phương án đo cảm ứng từ bằng cân dòng điện; xử lí số liệu, đánh giá sai số và cách khắc phục (5.1.NC1a). Tổ chức, lưu trữ dữ liệu F, I, L để xác định B (1.3.NC1a); đánh giá vấn đề kĩ thuật khi sai số lớn (5.1.NC1a); dùng công cụ số xác định lực từ (5.2.NC1b); trình bày quy trình dữ liệu – mô hình – đánh giá – điều chỉnh (NLc), kiểm thử tham số (NLd).",
     "en": "Design and carry out (or describe) a way to measure B with a current balance; process the data; evaluate errors and fixes. Organise and store F, I, L data to find B; judge technical problems; use digital tools; explain data – model – evaluate – adjust; test parameters."
    },
    "noiDung": {
     "vi": "Hoạt động SGK tr.63 (a, b, c): đại lượng cần đo, chọn α = 90°, 6 bước; bảng số liệu 4 lần đo (L = 20 m); B̄ ≈ 0,0114 T, ΔB ≈ 0,0007 T; đồ thị F – I; nguyên nhân sai số. Bảng tính có cột Lần, I, F, L, B; công thức =C2/(B2*D2), =AVERAGE; biểu đồ phân tán, đường xu hướng; ô “B thử” và F dự đoán; kiểm thử với α = 30°.",
     "en": "The page 63 activity: quantities to measure, α = 90°, 6 steps; a 4-trial data table (L = 20 m); mean B ≈ 0.0114 T, ΔB ≈ 0.0007 T; the F–I graph; error sources. A spreadsheet with Trial, I, F, L, B; formulas =C2/(B2*D2) and =AVERAGE; a scatter chart and trend line; a “trial B” cell and predicted F; testing with α = 30°."
    },
    "sanPham": {
     "vi": "Các bước thí nghiệm sắp xếp đúng; bảng tính B từng lần; kết quả B = (0,0114 ± 0,0007) T; danh sách nguyên nhân sai số và giải pháp. Tệp bảng tính đặt tên rõ ràng, lưu thư mục chung; giá trị B “học” được ≈ 0,0115 T; câu trả lời về kiểm thử mô hình.",
     "en": "The steps in order; B for each trial; the result B = (0.0114 ± 0.0007) T; a list of error sources and fixes. A clearly named spreadsheet in the shared folder; the “learnt” B ≈ 0.0115 T; answers about testing the model."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm thảo luận câu a, b và sắp xếp các bước (slide 16, 6 phút); phát bảng số liệu, yêu cầu tính B từng lần, giá trị trung bình, sai số (slide 17). GV hướng dẫn 3 bước xử lí số liệu (slide 18, 4 phút); chiếu sơ đồ “huấn luyện mô hình” (slide 19), giao nhóm thay đổi B thử để F dự đoán khớp số liệu.",
      "en": "T asks the groups to discuss questions a and b and put the steps in order (slide 16, 6 minutes); T hands out the data table and asks Ss to calculate B for each trial, the mean value and the uncertainty (slide 17). T explains the 3 steps of data processing (slide 18, 4 minutes); T shows the “model training” diagram (slide 19) and asks the groups to change a trial value of B until the predicted F fits the data.",
      "noi": [
       [
        "Put the steps of the experiment in the right order.",
        "Sắp xếp các bước thí nghiệm theo đúng thứ tự."
       ],
       [
        "Change the value of B until the line fits the data.",
        "Thay đổi giá trị B cho đến khi đường khớp với số liệu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận, sắp xếp thẻ các bước; tính B = F/(IL) bằng máy tính cầm tay; vẽ nhanh đồ thị F – I trên giấy kẻ ô. Nếu có bộ thí nghiệm, nhóm đo thật. Nhóm nhập số liệu, công thức, vẽ biểu đồ; đổi B thử, quan sát sai lệch; dự đoán F khi α = 30°.",
      "en": "Groups discuss and arrange the step cards; they calculate B = F/(IL) with calculators and quickly plot an F–I graph on squared paper. If a kit is available, groups take real measurements. Groups enter the data and formulas and draw a chart; they change the trial B and watch the difference; they predict F when α = 30°.",
      "noi": [
       [
        "Calculate B for each row, then find the mean value.",
        "Tính B cho từng dòng rồi tìm giá trị trung bình."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm nêu phương án và kết quả B; lớp so sánh kết quả các nhóm, nêu nguyên nhân sai số. Nhóm báo cáo giá trị B tìm được và cách kiểm thử.",
      "en": "Group representatives present their method and their value of B; the class compares the groups' results and gives sources of error. Groups report the value of B they found and how they tested it.",
      "noi": [
       [
        "What is your mean value of B? What is the main source of error?",
        "Giá trị trung bình của B nhóm em là bao nhiêu? Nguyên nhân sai số chính là gì?"
       ],
       [
        "How did you test your model?",
        "Nhóm em kiểm thử mô hình bằng cách nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt phương pháp: đặt α = 90°, đo F theo I, B = hệ số góc/L; viết kết quả dạng B̄ ± ΔB; nhấn mạnh trung thực khi báo cáo số liệu. GV chốt: máy tính/AI “học” tham số bằng vòng lặp thử – so sánh – điều chỉnh; mô hình phải được kiểm thử bằng dữ liệu mới. Thiếu giờ thì giao phần bảng tính về nhà; không có máy thì làm trên giấy.",
      "en": "T finalises the method: set α = 90°, measure F for different values of I, B = gradient/L; write the result as B̄ ± ΔB; T stresses honesty when reporting data. T concludes: computers and AI “learn” a parameter through a loop of try – compare – adjust; a model must be tested with new data. If time is short, the spreadsheet part is set as homework; without computers, Ss work on paper.",
      "noi": [
       [
        "Always report your real data honestly.",
        "Luôn báo cáo số liệu thật một cách trung thực."
       ],
       [
        "A model must be tested with new data.",
        "Mô hình phải được kiểm thử bằng dữ liệu mới."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (39 phút)",
     "en": "Activity 3. Practice (39 min)"
    },
    "slide": [
     20,
     21
    ],
    "tiet": 2,
    "phut": 39,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Vận dụng F = BIL sinα giải bài tập; củng cố bằng trò chơi.",
     "en": "Use F = BIL sin α in problems; review with a game."
    },
    "noiDung": {
     "vi": "Bài nâng cao thanh đồng treo (phần thêm); trò chơi hộp quà 6 câu (phát biểu sai, tính I, F, B, α).",
     "en": "The hanging copper rod (extra); a 6-question box game (false statement; find I, F, B, α)."
    },
    "sanPham": {
     "vi": "Lời giải: I ≈ 17,3 A, T = 2 N; đáp án trò chơi (60 A; 4 lần; 0,08 T; 2·10⁻⁴ N; 30°).",
     "en": "Answers: I ≈ 17.3 A, T = 2 N; game answers (60 A; 4 times; 0.08 T; 2 × 10⁻⁴ N; 30°)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài thanh đồng treo cho học sinh khá giỏi (slide 20, có thể giao về nhà); tổ chức trò chơi hộp quà theo 4 đội (slide 21).",
      "en": "T sets the hanging copper rod problem for stronger Ss (slide 20, may be set as homework); T organises the mystery-box game for 4 teams (slide 21).",
      "noi": [
       [
        "Each team chooses a box. You have one minute.",
        "Mỗi đội chọn một hộp. Các em có một phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ hình biểu diễn lực, giải; các đội chọn hộp, tính trong 1 phút.",
      "en": "Ss draw force diagrams and solve; the teams choose boxes and calculate in 1 minute.",
      "noi": [
       [
        "Draw all the forces on the rod first.",
        "Trước hết vẽ tất cả các lực tác dụng lên thanh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời và giải thích bằng công thức; đội khác bổ sung.",
      "en": "A team answers and explains with a formula; other teams add to the answer.",
      "noi": [
       [
        "Which formula did you use?",
        "Đội em đã dùng công thức nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên đổi cm ra m, nhầm góc α (góc giữa dây và B⃗), quên sinα.",
      "en": "T corrects common mistakes: forgetting to convert cm to m, using the wrong angle α (it is the angle between the wire and B), forgetting sin α.",
      "noi": [
       [
        "Remember: alpha is the angle between the wire and the field.",
        "Nhớ: alpha là góc giữa dây dẫn và từ trường."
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
     22,
     27
    ],
    "tiet": 3,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: STEM teaching (problem solving with the engineering design process). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng biểu thức lực từ; liên hệ ứng dụng thực tế (động cơ điện, loa, tàu đệm từ). Hệ thống kiến thức, từ vựng; giao sản phẩm số và chuẩn bị Bài 16.",
     "en": "Use the force formula; link it to motors, loudspeakers and maglev trains. Sum up knowledge and vocabulary; give the digital product and the preparation for Lesson 16."
    },
    "noiDung": {
     "vi": "Bài toán tìm I (≈ 0,57 A); ứng dụng lực từ trong động cơ điện, loa điện động, đồng hồ khung quay. Trò chơi đúng/sai 6 câu; ghép thẻ Anh – Việt (phần thêm); 3 ý tổng kết; nhiệm vụ về nhà.",
     "en": "Find I (≈ 0.57 A); uses of the magnetic force in motors, loudspeakers and moving-coil meters. 6 true/false statements; matching cards (extra); 3 summary points; homework."
    },
    "sanPham": {
     "vi": "Lời giải I ≈ 0,57 A; câu trả lời về loa điện động. Kết quả trò chơi; học sinh nói lại các ý tổng kết bằng tiếng Anh; ghi nhiệm vụ về nhà.",
     "en": "The answer I ≈ 0.57 A; an answer about the loudspeaker. Game results; students say the summary points in English; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài toán, hỏi “trong loa, cái gì làm màng loa chuyển động?”. GV tổ chức đúng/sai (slide 23), ghép thẻ nếu còn giờ (slide 24) – kiểm tra nhanh 4 từ khoá của bảng từ vựng (nếu không còn giờ thì dùng câu từ khoá trong phiếu ra lớp), chiếu tổng kết (slide 25), giao nhiệm vụ về nhà (slide 26).",
      "en": "T sets the problem and asks “In a loudspeaker, what makes the cone move?”. T runs the true–false game (slide 23) and the card-matching game if there is time (slide 24) as the quick check of 4 key words from the vocabulary list (if there is no time, the key-word item of the exit ticket is used); T shows the summary (slide 25) and sets the homework (slide 26).",
      "noi": [
       [
        "In a loudspeaker, what makes the cone move?",
        "Trong loa, cái gì làm màng loa chuyển động?"
       ],
       [
        "True or false? Show your card in fifteen seconds.",
        "Đúng hay sai? Giơ thẻ trong mười lăm giây."
       ],
       [
        "Come to the board and match the words with their meanings.",
        "Lên bảng ghép từ với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở, kiểm tra chéo với bạn. Học sinh giơ thẻ Đúng/Sai trong 15 giây; sửa câu sai; đọc to thuật ngữ.",
      "en": "Ss solve the problem in their notebooks and check with a partner. Ss show True or False cards within 15 seconds, correct the false statements and read the terms aloud.",
      "noi": [
       [
        "Check your answer with your partner.",
        "Kiểm tra kết quả với bạn bên cạnh."
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh đọc kết quả; lớp trả lời câu hỏi liên hệ. Học sinh giải thích câu sai; 1–2 học sinh nói lại tổng kết.",
      "en": "One S reads out the answer; the class answers the real-life question. Ss explain the false statements; 1–2 Ss retell the summary.",
      "noi": [
       [
        "Can you sum up today's lesson in two sentences?",
        "Em tóm tắt bài hôm nay trong hai câu được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt ứng dụng; giao tìm hiểu tàu đệm từ. GV tổng kết: tay trái cho lực từ, tay phải cho đường sức; nhắc nộp bảng tính, chuẩn bị Bài 16; chào lớp (slide 27).",
      "en": "T sums up the applications and asks Ss to find out about maglev trains. T sums up: the left hand for the magnetic force, the right hand for the field lines; T reminds Ss to hand in the spreadsheet and prepare Lesson 16; T says goodbye (slide 27).",
      "noi": [
       [
        "The magnetic force on a current makes motors and loudspeakers work.",
        "Lực từ tác dụng lên dòng điện làm động cơ và loa hoạt động."
       ],
       [
        "To sum up, F equals B I L sine alpha, and the left-hand rule gives its direction.",
        "Tóm lại, F = BIL sin α, quy tắc bàn tay trái cho chiều của lực."
       ],
       [
        "See you next time. Goodbye, class.",
        "Hẹn gặp lại. Chào cả lớp."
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
    "vi": "Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ",
    "en": "Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density"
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
      "vi": "Thời lượng: 3 tiết · Tuần 20 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Week 20 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 15.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 15."
    ],
    [
     "A magnetic field pushes on a wire with a current. How strong is this force?",
     "Từ trường đẩy dây dẫn có dòng điện. Lực này mạnh bao nhiêu?"
    ],
    [
     "We will also learn a new quantity: magnetic flux density, B.",
     "Chúng ta cũng học một đại lượng mới: cảm ứng từ B."
    ]
   ],
   "lenh": [
    [
     "Please sit in your groups.",
     "Các em ngồi theo nhóm."
    ],
    [
     "Prepare your colour cards for the warm-up game.",
     "Chuẩn bị thẻ màu cho trò chơi khởi động."
    ]
   ],
   "tu": [
    [
     "magnetic flux density",
     "/mæɡˈnetɪk flʌks ˈdensəti/",
     "cảm ứng từ"
    ],
    [
     "current-carrying wire",
     "/ˈkʌrənt ˌkæriɪŋ ˈwaɪə(r)/",
     "dây dẫn mang dòng điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 2 tiết (Phụ lục III: tuần 20, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Thí nghiệm về lực từ, quy tắc bàn tay trái, II. Độ lớn cảm ứng từ – thí nghiệm (slide 4–12; slide 13 thí nghiệm – phần thêm). Tiết 2: F = BILsinα, đơn vị, ví dụ, III. Thực hành đo cảm ứng từ, năng lực số/AI, luyện tập, vận dụng, củng cố (slide 14–26). SGK Bài 15 tr.61–64 (đã đối chiếu qua lời giải SGK). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thực hành, bài tập) và PPTVL 12 (trò chơi khởi động, phiếu học tập, bảng số liệu, 7 câu luyện tập)."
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
       "vi": "**Kiến thức:** Thực hiện thí nghiệm để mô tả hướng của lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường; xác định được độ lớn và hướng của lực từ.",
       "en": "**Knowledge:** Do an experiment to describe the direction of the magnetic force on a current-carrying wire in a magnetic field; find its size and direction."
      },
      {
       "vi": "**Kiến thức:** Định nghĩa được cảm ứng từ B và đơn vị tesla (T); nêu được các đơn vị cơ bản và dẫn xuất để đo các đại lượng từ.",
       "en": "**Knowledge:** Define magnetic flux density B and its unit, the tesla (T); state the base and derived units of magnetic quantities."
      },
      {
       "vi": "**Kiến thức:** Thảo luận, thiết kế và thực hiện phương án đo cảm ứng từ bằng “cân dòng điện” (hoặc mô tả được phương pháp đo này).",
       "en": "**Knowledge:** Discuss, design and carry out a way to measure B with a “current balance” (or describe this method)."
      },
      {
       "vi": "**Năng lực:** Vận dụng biểu thức F = BILsinα để giải bài tập.",
       "en": "**Skills:** Use F = BIL sinα to solve problems."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, tự giác tìm tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực khi báo cáo số liệu thực nghiệm.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work; report experimental data honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Thí nghiệm về lực từ tác dụng lên đoạn dây dẫn mang dòng điện · II. Độ lớn cảm ứng từ · III. Thực hành đo độ lớn cảm ứng từ",
      "en": "Outline: I. Experiment on the magnetic force on a current-carrying wire · II. Magnetic flux density · III. Practical: measuring B"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We find the direction of the magnetic force with the left-hand rule.",
     "Ta xác định chiều lực từ bằng quy tắc bàn tay trái."
    ],
    [
     "We calculate its size with F equals B I L sine alpha, and we measure B with a current balance.",
     "Ta tính độ lớn bằng F = BILsinα và đo B bằng cân dòng điện."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of magnetic flux density?",
     "Đơn vị của cảm ứng từ là gì?",
     "The tesla, T (tesla)."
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
     "tesla",
     "/ˈteslə/",
     "tesla (đơn vị cảm ứng từ)"
    ],
    [
     "current balance",
     "/ˈkʌrənt ˈbæləns/",
     "cân dòng điện"
    ],
    [
     "derived unit",
     "/dɪˈraɪvd ˈjuːnɪt/",
     "đơn vị dẫn xuất"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I, chỉ rút gọn câu chữ. Phụ lục viết F = BILsinθ; SGK (theo lời giải SGK tr.62–64) và hai bộ PowerPoint viết α – bài giảng thống nhất dùng α (góc giữa đoạn dây dẫn và vectơ cảm ứng từ)."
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ dữ liệu thực nghiệm F, I, L trong bảng tính để xác định cảm ứng từ B.",
         "en": "Organise and store experimental data F, I, L in a spreadsheet to find B."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Đánh giá vấn đề kĩ thuật khi vận hành cân dòng điện hoặc cảm biến từ trường hiện số; tìm cách khắc phục khi sai số lớn.",
         "en": "Judge technical problems with the current balance or a digital magnetic sensor; find fixes when the error is large."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng hoặc thiết bị đo chuyên dụng để xác định hướng và độ lớn lực từ theo F = BILsinα.",
         "en": "Use simulation software or special measuring devices to find the direction and size of the force by F = BIL sinα."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình phát triển AI đơn giản: thu thập dữ liệu (B, I, L, α) → xử lí bằng thuật toán (biểu thức lực từ) → đánh giá kết quả F.",
         "en": "Explain a simple AI development process: collect data (B, I, L, α) → process with an algorithm (the force formula) → evaluate the result F."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử và điều chỉnh tham số (α, I…) trong một hệ thống giả lập để kết quả F khớp mô hình lí thuyết.",
         "en": "Test and adjust parameters (α, I…) in a simulated system until F matches the theoretical model."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: hiểu cách hệ thống AI dùng dữ liệu đầu vào (cảm ứng từ, dòng điện) để dự đoán đầu ra (lực từ), giống quy trình huấn luyện mô hình dự báo.",
      "en": "AI goal: understand how an AI system uses input data (B, current) to predict an output (force), like training a prediction model."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will put your data in a spreadsheet and find B.",
     "Các em sẽ nhập số liệu vào bảng tính và tìm B."
    ],
    [
     "We will see how a computer learns a rule from data, step by step.",
     "Ta sẽ thấy máy tính “học” một quy luật từ dữ liệu, từng bước một."
    ]
   ],
   "hoiGV": [
    [
     "What are the inputs and the output in F = BIL sinα?",
     "Trong F = BILsinα, đâu là đầu vào, đâu là đầu ra?",
     "Inputs: B, I, L, α; output: F (đầu vào B, I, L, α; đầu ra F)."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Phụ lục gọi biểu thức lực từ là “định luật Ampere” (lực Ampère tác dụng lên dây dẫn). Hoạt động cụ thể: thí nghiệm mô phỏng (slide 13), slide 17–19 và nhiệm vụ về nhà."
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
        "current-carrying conductor",
        "dây dẫn mang dòng điện",
        "A force might act on a current-carrying conductor placed in a magnetic field."
       ],
       [
        "magnetic force",
        "lực từ",
        "The magnetic force acts on the wire when a current passes through it."
       ],
       [
        "magnetic flux density",
        "độ lớn cảm ứng từ / cảm ứng từ",
        "Magnetic flux density is defined as the force acting per unit current per unit length on a wire placed at right angles to the magnetic field."
       ],
       [
        "tesla",
        "tesla (đơn vị đo cảm ứng từ)",
        "In the SI system, the unit of magnetic flux density is the tesla (T)."
       ],
       [
        "Fleming's left-hand rule",
        "quy tắc bàn tay trái",
        "The direction of the force is given by Fleming's left-hand rule."
       ],
       [
        "perpendicular",
        "vuông góc",
        "The maximum force occurs when the conductor is placed perpendicular to the magnetic field."
       ],
       [
        "parallel",
        "song song",
        "If the current is parallel to the magnetic field, the magnetic force is zero."
       ],
       [
        "direct current (DC)",
        "dòng điện một chiều",
        "The experiment uses a direct current power supply to provide a steady flow of charge."
       ],
       [
        "electromagnet",
        "nam châm điện",
        "An electromagnet is used to create a strong, uniform magnetic field for the experiment."
       ],
       [
        "uniform magnetic field",
        "từ trường đều",
        "The force formula is often applied to a straight wire placed in a uniform magnetic field."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Lực từ lớn nhất khi dây dẫn vuông góc với từ trường và bằng không khi dây song song với từ trường.”",
       "en": "Useful language: “The magnetic force is greatest when the wire is perpendicular to the field and zero when it is parallel to the field.”"
      },
      {
       "vi": "Mẫu câu: “Theo quy tắc bàn tay trái, lực từ hướng xuống.”",
       "en": "Useful language: “Using Fleming's left-hand rule, the magnetic force points downwards.”"
      },
      {
       "vi": "Mẫu câu: “Cảm ứng từ của từ trường là … tesla.”",
       "en": "Useful language: “The magnetic flux density of the field is … tesla.”"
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
     "Listen and repeat: perpendicular, parallel, tesla, Fleming's left-hand rule.",
     "Nghe và nhắc lại: perpendicular, parallel, tesla, Fleming's left-hand rule."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “vuông góc”?",
     "Từ nào có nghĩa là “vuông góc”?",
     "Perpendicular."
    ],
    [
     "What is the unit of magnetic flux density?",
     "Đơn vị của cảm ứng từ là gì?",
     "The tesla (T)."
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
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "magnetic flux density",
     "/mæɡˈnetɪk flʌks ˈdensəti/",
     "cảm ứng từ"
    ],
    [
     "Fleming's left-hand rule",
     "/ˈflemɪŋz ˌleft hænd ˈruːl/",
     "quy tắc bàn tay trái"
    ],
    [
     "electromagnet",
     "/ɪˈlektrəʊmæɡnət/",
     "nam châm điện"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (perpendicular, flux density, electromagnet); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 24: magnetic force, magnetic flux density, Fleming's left-hand rule, current-carrying conductor); slide 24 là phần thêm – nếu bỏ qua thì dùng câu hỏi từ khoá trong phiếu ra lớp (mục IV. Đánh giá của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.15 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: bảng từ ghi “Fleming's left-hand rule”, bài giảng ghi gọn “left-hand rule” – cùng là quy tắc bàn tay trái; tài liệu tiếng Anh viết góc là θ (F = BIL sin θ), bài giảng dùng α như SGK."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao động cơ điện quay được?",
    "en": "Period 1 · Activity 1. Warm-up: why does an electric motor turn?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: ôn lại từ trường",
    "en": "Warm-up game: review magnetic fields"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Tính chất cơ bản của từ trường là",
         "en": "The basic property of a magnetic field is"
        },
        "chon": [
         "gây ra lực hấp dẫn lên các vật / it exerts gravity on objects",
         "gây ra lực đàn hồi lên dòng điện, nam châm / it exerts elastic forces",
         "gây ra sự biến đổi tính chất điện của môi trường / it changes electrical properties",
         "gây ra lực từ lên nam châm hoặc dòng điện đặt trong nó / it exerts a magnetic force on magnets or currents in it"
        ],
        "dung": 3,
        "dap": {
         "vi": "Gây ra lực từ tác dụng lên nam châm hoặc lên dòng điện đặt trong nó.",
         "en": "It exerts a magnetic force on a magnet or a current placed in it."
        }
       },
       {
        "cau": {
         "vi": "Từ phổ là",
         "en": "A magnetic field pattern is"
        },
        "chon": [
         "hình ảnh các đường mạt sắt, cho ta hình ảnh đường sức từ / the picture of iron-filing lines showing the field lines",
         "hình ảnh tương tác của hai dòng điện song song / the interaction of two parallel currents",
         "hình ảnh tương tác giữa dòng điện và nam châm / the interaction of a current and a magnet",
         "hình ảnh tương tác của hai nam châm / the interaction of two magnets"
        ],
        "dung": 0,
        "dap": {
         "vi": "Hình ảnh của các đường mạt sắt cho ta hình ảnh của các đường sức từ.",
         "en": "The picture made by iron filings, which shows the field lines."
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
         "vi": "Các đường sức từ trong khoảng giữa hai cực nam châm chữ U là",
         "en": "The field lines between the poles of a U-shaped magnet are"
        },
        "chon": [
         "đường thẳng hướng từ cực Nam sang cực Bắc / straight lines from S to N",
         "đường cong hướng từ cực Nam sang cực Bắc / curves from S to N",
         "đường thẳng song song, cách đều nhau / parallel, equally spaced straight lines",
         "đường cong cách đều nhau / equally spaced curves"
        ],
        "dung": 2,
        "dap": {
         "vi": "Những đường thẳng song song, cách đều nhau (từ trường đều), hướng từ cực Bắc sang cực Nam.",
         "en": "Parallel, equally spaced straight lines (a uniform field), going from N to S."
        }
       },
       {
        "cau": {
         "vi": "Trong hình vẽ các đường sức từ, từ trường mạnh hơn được diễn tả bởi",
         "en": "In a field-line drawing, a stronger field is shown by"
        },
        "chon": [
         "đường sức phân kì nhiều / lines spreading out",
         "đường sức gần như song song / almost parallel lines",
         "đường sức nằm cách xa nhau / lines far apart",
         "đường sức dày đặc hơn / denser lines"
        ],
        "dung": 3,
        "dap": {
         "vi": "Các đường sức từ dày đặc hơn (mau hơn).",
         "en": "Denser (closer) field lines."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review Lesson 14 with a game.",
     "Cùng ôn Bài 14 bằng một trò chơi."
    ],
    [
     "Choose a box. You have ten seconds. Show your colour card.",
     "Chọn một hộp. Các em có mười giây. Giơ thẻ màu."
    ]
   ],
   "hoiGV": [
    [
     "Which pole do field lines leave outside a magnet?",
     "Bên ngoài nam châm, đường sức đi ra từ cực nào?",
     "The north pole (cực Bắc)."
    ]
   ],
   "lenh": [
    [
     "Hold up your card when I say “Go”.",
     "Giơ thẻ khi thầy/cô nói “Go”."
    ],
    [
     "Team three, choose a box.",
     "Đội ba chọn một hộp."
    ]
   ],
   "tu": [
    [
     "basic property",
     "/ˈbeɪsɪk ˈprɒpəti/",
     "tính chất cơ bản"
    ],
    [
     "dense",
     "/dens/",
     "dày đặc"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trò chơi khởi động 4 thẻ màu (cam, xanh dương, xanh lá, đỏ ứng với A–D, mỗi câu 10 giây). Đã chọn 4 câu không cần hình; 2 câu có hình (chiều đường sức quanh dòng điện, hình hộp chữ nhật) bị mất hình khi đọc nên bỏ. Đáp án câu 3: đường sức giữa hai cực nam châm chữ U là đường thẳng song song cách đều, hướng từ N sang S. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) nên tiết 1 trả 4 phút ở phần mở đầu – slide 3 (năng lực số & AI) 2 → 1 phút, trò chơi này 5 → 3 phút (mở 3 hộp, giữ hộp may mắn cho đội nào còn thiếu điểm); dùng thêm 1 phút dư cũ của tiết 1 – tiết 1 còn 44 phút (50 phút nếu dạy cả slide 13, phần thêm)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao động cơ điện quay được?",
    "en": "Period 1 · Activity 1. Warm-up: why does an electric motor turn?"
   },
   "tieu": {
    "vi": "Câu hỏi mở đầu",
    "en": "Starting question"
   },
   "khoi": [
    {
     "p": {
      "vi": "Từ trường tác dụng lực lên dây dẫn có dòng điện. **Làm thế nào để xác định được lực từ** (phương, chiều, độ lớn) tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường? **Làm thế nào xác định được cảm ứng từ** của từ trường?",
      "en": "A magnetic field exerts a force on a wire with a current. **How can we find this magnetic force** (line of action, direction, size)? **How can we find the magnetic flux density** of the field?"
     }
    },
    {
     "p": {
      "vi": "→ Bài học hôm nay: xác định phương, chiều, độ lớn của lực từ và đo cảm ứng từ.",
      "en": "→ Today: find the line of action, direction and size of the force, and measure B."
     }
    }
   ],
   "giang": [
    [
     "A magnet can push or pull a wire with a current.",
     "Nam châm có thể đẩy hoặc kéo một dây dẫn có dòng điện."
    ],
    [
     "Which way is the force? How big is it? Let's guess first.",
     "Lực hướng về phía nào? Lớn bao nhiêu? Hãy dự đoán trước."
    ]
   ],
   "hoiGV": [
    [
     "What do you think the force depends on?",
     "Theo em, lực từ phụ thuộc vào những gì?",
     "The current, the length of wire, the strength of the field, the angle (dòng điện, chiều dài dây, từ trường, góc)."
    ]
   ],
   "lenh": [
    [
     "Write your guesses on the board.",
     "Ghi dự đoán lên bảng."
    ]
   ],
   "tu": [
    [
     "line of action",
     "/laɪn əv ˈækʃn/",
     "phương (của lực)"
    ],
    [
     "depend on",
     "/dɪˈpend ɒn/",
     "phụ thuộc vào"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide khởi động. Giữ lại các dự đoán trên bảng để đối chiếu ở slide 12 (ba thí nghiệm)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm xác định hướng của lực từ",
    "en": "Period 1 · Activity 2.1. Experiment: the direction of the magnetic force"
   },
   "tieu": {
    "vi": "1. Dụng cụ và các bước thí nghiệm",
    "en": "1. Equipment and steps"
   },
   "khoi": [
    {
     "hinh": "vl12-bai15/can-dong-dien.svg",
     "w": 820,
     "h": 420,
     "alt": "Sơ đồ cân dòng điện: đòn cân trên trục quay; đầu trái treo khung dây có cạnh dưới nằm giữa hai cực N, S của nam châm điện; dòng điện trong cạnh dưới hướng vào, từ trường hướng sang phải, lực từ hướng xuống; đầu phải có gia trọng và lực kế",
     "chu": {
      "vi": "Sơ đồ bộ thí nghiệm “cân dòng điện” (vẽ đơn giản, tương tự Hình 15.1).",
      "en": "Diagram of the “current balance” set-up (simplified, like Figure 15.1)."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** nam châm điện, đòn cân, gia trọng, khớp nối, khung dây, lực kế, đèn chỉ hướng từ trường, 2 ampe kế, 2 biến trở xoay, 2 công tắc, nguồn điện một chiều.",
         "en": "**Equipment:** an electromagnet, a balance arm, a counterweight, a joint, a coil frame, a force meter, a field-direction indicator light, 2 ammeters, 2 rotary rheostats, 2 switches, a DC power supply."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Nối hai cực nguồn một chiều (DC) với hai chốt cắm trên hộp; cắm khung dây vào khớp nối trên đòn cân sao cho cạnh dưới nằm trong từ trường của nam châm.",
          "en": "Connect the DC supply to the two sockets on the box; fix the coil frame to the balance arm so that its bottom edge is in the magnet's field."
         },
         {
          "vi": "Đóng công tắc điện, quan sát khung dây.",
          "en": "Close the switch and watch the coil frame."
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
     "This is a current balance. The bottom edge of the coil is between the magnet poles.",
     "Đây là cân dòng điện. Cạnh dưới của khung dây nằm giữa hai cực nam châm."
    ],
    [
     "When we close the switch, a current flows in the coil.",
     "Khi đóng công tắc, dòng điện chạy trong khung dây."
    ],
    [
     "Watch carefully. What happens to the coil?",
     "Quan sát kĩ. Khung dây thế nào?"
    ]
   ],
   "hoiGV": [
    [
     "Which part of the coil is in the magnetic field?",
     "Phần nào của khung dây nằm trong từ trường?",
     "The bottom edge (cạnh dưới)."
    ]
   ],
   "lenh": [
    [
     "Look at the coil frame when I close the switch.",
     "Nhìn khung dây khi thầy/cô đóng công tắc."
    ]
   ],
   "tu": [
    [
     "coil frame",
     "/kɔɪl freɪm/",
     "khung dây"
    ],
    [
     "force meter",
     "/fɔːs ˈmiːtə(r)/",
     "lực kế"
    ],
    [
     "rheostat",
     "/ˈriːəstæt/",
     "biến trở"
    ],
    [
     "counterweight",
     "/ˈkaʊntəweɪt/",
     "gia trọng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV (danh mục dụng cụ, 2 bước) và PPTVL 12 (phiếu học tập 1). Không dùng video: nếu trường có bộ thí nghiệm thì làm biểu diễn; nếu không, dùng sơ đồ này và kết quả đã cho. Khung dây thật có nhiều vòng nên lực từ đủ lớn để đo."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm xác định hướng của lực từ",
    "en": "Period 1 · Activity 2.1. Experiment: the direction of the magnetic force"
   },
   "tieu": {
    "vi": "2. Hoạt động nhóm: quan sát và giải thích",
    "en": "2. Group work: observe and explain"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Trả lời",
        "en": "Answer"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Hiện tượng xảy ra với khung dây? Giải thích.",
         "en": "1. What happens to the coil? Why?"
        },
        {
         "vi": "Khi đóng công tắc, khung dây bị kéo xuống (hoặc nâng lên); mở công tắc, khung trở lại vị trí cũ. Do lực từ của từ trường nam châm điện tác dụng lên cạnh dưới mang dòng điện.",
         "en": "When the switch is closed, the coil is pulled down (or pushed up); when it is opened, the coil goes back. The magnet's field exerts a magnetic force on the bottom edge carrying the current."
        }
       ],
       [
        {
         "vi": "2. Xác định chiều của từ trường, dòng điện, lực từ.",
         "en": "2. Find the directions of the field, the current and the force."
        },
        {
         "vi": "Chiều từ trường: theo đèn chỉ hướng từ trường; chiều dòng điện: từ cực dương sang cực âm qua khung; chiều lực từ: theo chiều chuyển động của khung.",
         "en": "Field: from the indicator light; current: from + to − through the coil; force: the way the coil moves."
        }
       ],
       [
        {
         "vi": "3. Dự đoán nếu đổi chiều dòng điện qua nam châm điện hoặc qua khung dây.",
         "en": "3. Predict what happens if we reverse the current in the electromagnet or in the coil."
        },
        {
         "vi": "Đổi chiều một trong hai dòng điện thì lực từ đổi chiều, khung dây chuyển động ngược lại.",
         "en": "Reversing either current reverses the force; the coil moves the other way."
        }
       ],
       [
        {
         "vi": "4. Đề xuất cách xác định chiều lực từ.",
         "en": "4. Suggest a way to find the direction of the force."
        },
        {
         "vi": "Dùng quy tắc bàn tay trái (slide sau).",
         "en": "Use the left-hand rule (next slide)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Work in groups and answer the four questions.",
     "Làm việc nhóm, trả lời bốn câu hỏi."
    ],
    [
     "The coil moves because a magnetic force acts on the bottom edge.",
     "Khung dây chuyển động vì có lực từ tác dụng lên cạnh dưới."
    ],
    [
     "If we reverse the current, the force is reversed.",
     "Nếu đổi chiều dòng điện, lực từ đổi chiều."
    ]
   ],
   "hoiGV": [
    [
     "What happens if we reverse both currents at the same time?",
     "Nếu đổi chiều cả hai dòng điện cùng lúc thì sao?",
     "The force keeps its direction (lực từ không đổi chiều)."
    ],
    [
     "Why does the coil go back when we open the switch?",
     "Vì sao mở công tắc thì khung trở lại?",
     "No current, so no magnetic force (không có dòng điện thì không có lực từ)."
    ]
   ],
   "lenh": [
    [
     "Each group answers one question. Group one starts.",
     "Mỗi nhóm trả lời một câu. Nhóm một bắt đầu."
    ]
   ],
   "tu": [
    [
     "reverse",
     "/rɪˈvɜːs/",
     "đổi chiều"
    ],
    [
     "pull down",
     "/pʊl daʊn/",
     "kéo xuống"
    ],
    [
     "indicator light",
     "/ˈɪndɪkeɪtə laɪt/",
     "đèn chỉ thị"
    ]
   ],
   "meo": "Theo PowerPoint KGV (4 câu hỏi nhóm và trả lời) và PPTVL 12 (phiếu học tập 1 – có ý giải thích bằng tương tác giữa từ trường của dòng điện và của nam châm). Chiếu bảng trống trước, các nhóm thảo luận 3 phút rồi mới hiện đáp án."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm xác định hướng của lực từ",
    "en": "Period 1 · Activity 2.1. Experiment: the direction of the magnetic force"
   },
   "tieu": {
    "vi": "3. Quy tắc bàn tay trái",
    "en": "3. The left-hand rule"
   },
   "khoi": [
    {
     "hinh": "vl12-bai15/ban-tay-trai.svg",
     "w": 760,
     "h": 400,
     "alt": "Bàn tay trái ngửa lòng về phía người xem, các ngón tay chỉ sang phải theo chiều dòng điện I, các dấu nhân trên lòng bàn tay chỉ cảm ứng từ đi vào lòng bàn tay, ngón cái choãi ra hướng lên chỉ chiều lực từ F",
     "chu": {
      "vi": "Quy tắc bàn tay trái (sơ đồ, tương tự Hình 15.3).",
      "en": "The left-hand rule (diagram, like Figure 15.3)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Đặt bàn tay trái sao cho vectơ cảm ứng từ **hướng vào lòng bàn tay**, chiều từ **cổ tay đến các ngón tay** trùng với **chiều dòng điện**, thì **ngón tay cái choãi ra 90°** chỉ **chiều của lực từ** tác dụng lên dây dẫn.",
       "en": "Hold your left hand so that the field **goes into your palm** and **wrist → fingertips** follows the **current**; then your **thumb, stretched out at 90°**, shows the **direction of the magnetic force** on the wire."
      },
      {
       "vi": "Lực từ có phương **vuông góc** với đoạn dây dẫn và **vuông góc** với đường sức từ.",
       "en": "The magnetic force is **perpendicular** to the wire and **perpendicular** to the field lines."
      }
     ]
    }
   ],
   "giang": [
    [
     "Use your left hand, not your right hand.",
     "Dùng bàn tay trái, không phải tay phải."
    ],
    [
     "The field goes into your palm. Your fingers point along the current.",
     "Từ trường đi vào lòng bàn tay. Các ngón tay chỉ theo chiều dòng điện."
    ],
    [
     "Your thumb shows the force.",
     "Ngón cái chỉ chiều lực từ."
    ]
   ],
   "hoiGV": [
    [
     "Is the force parallel to the field lines?",
     "Lực từ có song song với đường sức từ không?",
     "No, it is perpendicular to the field and to the wire (không, nó vuông góc với cả hai)."
    ]
   ],
   "lenh": [
    [
     "Everyone, hold up your left hand like the picture.",
     "Cả lớp giơ bàn tay trái giống hình."
    ],
    [
     "Now turn your hand: current to the left. Where is your thumb?",
     "Giờ xoay tay: dòng điện sang trái. Ngón cái chỉ đâu?"
    ]
   ],
   "tu": [
    [
     "left-hand rule",
     "/ˌleft hænd ˈruːl/",
     "quy tắc bàn tay trái"
    ],
    [
     "palm",
     "/pɑːm/",
     "lòng bàn tay"
    ],
    [
     "thumb",
     "/θʌm/",
     "ngón cái"
    ],
    [
     "wrist",
     "/rɪst/",
     "cổ tay"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12 (kết luận, quy tắc bàn tay trái – Hình 15.3). Phân biệt rõ: quy tắc nắm tay PHẢI (Bài 14) tìm chiều đường sức của dòng điện; quy tắc bàn tay TRÁI tìm chiều lực từ. Hình: B đi vào trang (⊗), I sang phải → F hướng lên (kiểm tra bằng tích có hướng F⃗ cùng chiều I⃗ × B⃗)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm xác định hướng của lực từ",
    "en": "Period 1 · Activity 2.1. Experiment: the direction of the magnetic force"
   },
   "tieu": {
    "vi": "4. Hoạt động: kiểm chứng bằng quy tắc bàn tay trái",
    "en": "4. Activity: check with the left-hand rule"
   },
   "khoi": [
    {
     "hinh": "vl12-bai15/thanh-trong-nam-cham-u.svg",
     "w": 760,
     "h": 360,
     "alt": "Hai cực nam châm: cực đỏ N bên trái, cực xanh S bên phải; đường sức hướng sang phải; thanh kim loại nhìn dọc trục có dòng điện hướng ra; lực từ hướng lên",
     "chu": {
      "vi": "Thanh kim loại M₁M₂ trong từ trường của nam châm chữ U (nhìn dọc theo thanh, tương tự Hình 15.2).",
      "en": "Metal rod M₁M₂ in the field of a U-shaped magnet (seen along the rod, like Figure 15.2)."
     }
    },
    {
     "p": {
      "vi": "Cực đỏ là cực Bắc, cực xanh là cực Nam → đường sức hướng từ trái sang phải. Dòng điện trong thanh hướng từ trong trang giấy ra ngoài. Theo quy tắc bàn tay trái: lực từ vuông góc với thanh, hướng **từ dưới lên trên**.",
      "en": "The red pole is north, the blue pole is south → the field goes from left to right. The current in the rod comes out of the page. By the left-hand rule, the force is perpendicular to the rod and points **upwards**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ nguyên nam châm, đổi chiều dòng điện trong thanh M₁M₂ (hướng vào trang). Lực từ hướng",
       "en": "Keep the magnet. Reverse the current in rod M₁M₂ (into the page). The force points"
      },
      "chon": [
       {
        "vi": "lên trên.",
        "en": "up."
       },
       {
        "vi": "xuống dưới.",
        "en": "down."
       },
       {
        "vi": "sang trái.",
        "en": "left."
       },
       {
        "vi": "sang phải.",
        "en": "right."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đổi chiều dòng điện thì lực từ đổi chiều: hướng xuống dưới.",
       "en": "Reversing the current reverses the force: it points down."
      }
     }
    }
   ],
   "giang": [
    [
     "Red is north, blue is south. So the field goes to the right.",
     "Đỏ là cực Bắc, xanh là cực Nam. Vậy từ trường hướng sang phải."
    ],
    [
     "The current comes out of the page. Use your left hand: the force is up.",
     "Dòng điện hướng ra khỏi trang. Dùng bàn tay trái: lực hướng lên."
    ]
   ],
   "hoiGV": [
    [
     "How do we show a current coming out of the page?",
     "Kí hiệu dòng điện hướng ra khỏi trang thế nào?",
     "A dot in a circle, ⊙ (dấu chấm trong vòng tròn)."
    ]
   ],
   "lenh": [
    [
     "Show me with your left hand.",
     "Dùng bàn tay trái chỉ cho thầy/cô xem."
    ]
   ],
   "tu": [
    [
     "rod",
     "/rɒd/",
     "thanh"
    ],
    [
     "out of the page",
     "/aʊt əv ðə peɪdʒ/",
     "hướng ra khỏi trang"
    ],
    [
     "into the page",
     "/ˈɪntə ðə peɪdʒ/",
     "hướng vào trang"
    ]
   ],
   "meo": "Theo PowerPoint KGV, Hoạt động (SGK – tr62) và câu trả lời. Hình SGK 15.2 bị mất khi đọc → vẽ lại dạng mặt cắt theo đúng mô tả trả lời của KGV."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm xác định hướng của lực từ",
    "en": "Period 1 · Activity 2.1. Experiment: the direction of the magnetic force"
   },
   "tieu": {
    "vi": "5. Câu hỏi: ba dây dẫn trong từ trường",
    "en": "5. Question: three wires in a magnetic field"
   },
   "khoi": [
    {
     "hinh": "vl12-bai15/ba-truong-hop.svg",
     "w": 960,
     "h": 340,
     "alt": "Ba hình: (a) đường sức hướng sang phải, dòng điện hướng lên; (b) cảm ứng từ hướng ra khỏi trang, dòng điện hướng sang phải; (c) đường sức và dòng điện cùng hướng sang phải",
     "chu": {
      "vi": "Hình minh hoạ, tương tự Hình 15.4: xác định phương và chiều của lực từ.",
      "en": "Illustration, like Figure 15.4: find the line of action and direction of the force."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Hình",
        "en": "Case"
       },
       {
        "vi": "Lực từ",
        "en": "Magnetic force"
       }
      ],
      "hang": [
       [
        {
         "vi": "(a)",
         "en": "(a)"
        },
        {
         "vi": "Vuông góc với mặt phẳng hình, hướng **từ ngoài vào trong** (⊗).",
         "en": "Perpendicular to the page, pointing **into the page** (⊗)."
        }
       ],
       [
        {
         "vi": "(b)",
         "en": "(b)"
        },
        {
         "vi": "Nằm trong mặt phẳng hình, hướng **từ trên xuống dưới**.",
         "en": "In the plane of the page, pointing **down**."
        }
       ],
       [
        {
         "vi": "(c)",
         "en": "(c)"
        },
        {
         "vi": "Dòng điện **song song** với đường sức → **không có lực từ**. Lực từ còn phụ thuộc góc giữa dây và đường sức.",
         "en": "The current is **parallel** to the field → **no force**. The force also depends on the angle between the wire and the field."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Use the left-hand rule for each picture.",
     "Dùng quy tắc bàn tay trái cho từng hình."
    ],
    [
     "In picture (c), the current is parallel to the field, so there is no force.",
     "Ở hình (c), dòng điện song song với từ trường nên không có lực từ."
    ]
   ],
   "hoiGV": [
    [
     "What else does the force depend on?",
     "Lực từ còn phụ thuộc vào yếu tố nào?",
     "The angle, the current, the length of wire, the field (góc, dòng điện, chiều dài dây, từ trường)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Check each other's hands.",
     "Làm theo cặp. Kiểm tra tay của nhau."
    ]
   ],
   "tu": [
    [
     "parallel",
     "/ˈpærəlel/",
     "song song"
    ],
    [
     "plane",
     "/pleɪn/",
     "mặt phẳng"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Câu hỏi SGK – tr62, đáp án a, b, c) và PPTVL 12 (phiếu học tập 2: “lực từ còn phụ thuộc vào cường độ dòng điện”). Hình SGK không đọc được → hình tự vẽ cho cùng đáp án; thầy đối chiếu Hình 15.4 trong SGK khi dạy."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xây dựng khái niệm cảm ứng từ, biểu thức lực từ",
    "en": "Period 1 · Activity 2.2. Magnetic flux density and the force formula"
   },
   "tieu": {
    "vi": "1. Lực từ phụ thuộc vào những gì?",
    "en": "1. What does the magnetic force depend on?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thí nghiệm",
        "en": "Experiment"
       },
       {
        "vi": "Giữ nguyên",
        "en": "Keep constant"
       },
       {
        "vi": "Thay đổi",
        "en": "Change"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "L, α",
         "en": "L, α"
        },
        {
         "vi": "I",
         "en": "I"
        },
        {
         "vi": "F tỉ lệ với I",
         "en": "F ∝ I"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "I, α",
         "en": "I, α"
        },
        {
         "vi": "L",
         "en": "L"
        },
        {
         "vi": "F tỉ lệ với L",
         "en": "F ∝ L"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "I, L",
         "en": "I, L"
        },
        {
         "vi": "α",
         "en": "α"
        },
        {
         "vi": "F tỉ lệ với sinα",
         "en": "F ∝ sin α"
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Với một từ trường xác định, tỉ số **F / (IL sinα)** không đổi. Tỉ số này đặc trưng cho từ trường về phương diện tác dụng lực, gọi là **độ lớn cảm ứng từ B**: **B = F / (IL sinα)**.",
       "en": "For a given field, the ratio **F / (IL sin α)** is constant. It describes how strongly the field exerts forces and is called the **magnetic flux density B**: **B = F / (IL sin α)**."
      }
     ]
    }
   ],
   "giang": [
    [
     "We change one quantity and keep the others the same.",
     "Ta thay đổi một đại lượng, giữ nguyên các đại lượng khác."
    ],
    [
     "The force is proportional to I, to L and to sine alpha.",
     "Lực từ tỉ lệ với I, với L và với sin α."
    ],
    [
     "So F divided by I L sine alpha is constant. We call it B.",
     "Vậy F chia cho IL sin α không đổi. Ta gọi nó là B."
    ]
   ],
   "hoiGV": [
    [
     "Why must we keep the other quantities constant?",
     "Vì sao phải giữ nguyên các đại lượng khác?",
     "To see the effect of one quantity only (để thấy ảnh hưởng của từng đại lượng)."
    ],
    [
     "Compare with your guesses on the board. Were they right?",
     "So với dự đoán trên bảng. Có đúng không?",
     "Mostly yes: F depends on I, L, the field and the angle α (đúng phần lớn: F phụ thuộc I, L, từ trường và góc α)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition of B into your notebook.",
     "Chép định nghĩa B vào vở."
    ]
   ],
   "tu": [
    [
     "proportional to",
     "/prəˈpɔːʃənl tə/",
     "tỉ lệ với"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "không đổi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV (Thí nghiệm 1–3, tính tỉ số) và PPTVL 12 (cảm ứng từ là đại lượng vectơ đặc trưng cho từ trường về phương diện tác dụng lực). Kết thúc tiết 1. Kí hiệu “∝” đọc là “tỉ lệ với”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xây dựng khái niệm cảm ứng từ, biểu thức lực từ",
    "en": "Period 1 · Activity 2.2. Magnetic flux density and the force formula"
   },
   "tieu": {
    "vi": "Kiểm chứng chiều và độ lớn lực từ: mô phỏng và thí nghiệm thật",
    "en": "Check the direction and size of the magnetic force: a simulation and a real experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lực từ tác dụng lên dây dẫn mang dòng điện (mô phỏng 3D của Góc Lý Tin)",
          "en": "Magnetic force on a current-carrying wire (Góc Lý Tin 3D simulation)"
         },
         "url": "../mo-phong/vl12-luc-tu.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "19/12/2026: mở thử trên trang; B = 0,10 T, L = 8 cm, θ = 90°, I = 2 A cho F = 16 mN, khớp BIL sinθ",
         "ds": [
          {
           "vi": "Đặt B = 0,10 T, L = 8 cm, θ = 90°. Đổi I = 1; 2; 3; 4 A, mỗi lần đọc lực kế và bấm Ghi số đo.",
           "en": "Set B = 0.10 T, L = 8 cm and θ = 90°. Change I to 1, 2, 3 and 4 A, read the spring balance each time and press Record reading."
          },
          {
           "vi": "Giữ I = 2 A, đổi θ = 90°; 60°; 30°; 0°, ghi số đo.",
           "en": "Keep I = 2 A and change θ to 90°, 60°, 30° and 0°; record."
          },
          {
           "vi": "Bấm Đổi chiều dòng điện: lực đổi chiều thế nào?",
           "en": "Tick Reverse the current: how does the force change?"
          },
          {
           "vi": "Máy yếu: bấm Xem 2D.",
           "en": "Slow device: press 2D view."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Động cơ điện một chiều – tách lớp từng bộ phận (3D) (Góc Lý Tin)",
          "en": "A d.c. motor, part by part (3D) (Góc Lý Tin)"
         },
         "url": "../mo-phong/vl12-dong-co-dien.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "26/12/2026: tệp mo-phong/vl12-dong-co-dien.html có trong kho, đã có trong mục Mô phỏng",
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
          "vi": "Đo lực từ F = BIL bằng cân điện tử (thực hành A-level)",
          "en": "Measuring the motor-effect force F = BIL with a balance (A-level practical)"
         },
         "yt": "X31bjQpjb9s",
         "nguon": "YouTube – kênh Malmesbury Education, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Motor Effect F=BIL - Physics A-level Practical”, kênh Malmesbury Education",
         "ds": [
          {
           "vi": "Quan sát cách bố trí: nam châm đặt trên cân, đoạn dây cố định nằm ngang giữa hai cực, vuông góc với từ trường (α = 90°).",
           "en": "Look at the set-up: the magnet sits on a balance; a fixed horizontal wire passes between the poles, perpendicular to the field (α = 90°)."
          },
          {
           "vi": "Dự đoán: tăng I gấp đôi thì số chỉ cân thay đổi thế nào? (F tỉ lệ với I).",
           "en": "Predict: if I doubles, how does the balance reading change? (F is proportional to I)."
          },
          {
           "vi": "Kết luận: đồ thị F theo I là đường thẳng qua gốc, hệ số góc = BL → B = hệ số góc/L, giống cân dòng điện ở mục III.",
           "en": "Conclusion: the F–I graph is a straight line through the origin with slope BL, so B = slope/L, as with the current balance in part III."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo lực từ F = BIL bằng cân điện tử (thực hành A-level)",
          "en": "Góc Lý Tin Real experiments: Measuring the motor-effect force F = BIL with a balance (A-level practical)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/X31bjQpjb9s",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video X31bjQpjb9s có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check the left-hand rule with a simulation before we measure the force.",
     "Hãy kiểm chứng quy tắc bàn tay trái bằng mô phỏng trước khi đo lực từ."
    ],
    [
     "Reverse the current: the force reverses. Turn the magnet: the force reverses again.",
     "Đổi chiều dòng điện: lực từ đổi chiều. Quay nam châm: lực từ lại đổi chiều."
    ],
    [
     "In the video, the wire pushes on the magnet, so the balance reading changes.",
     "Trong video, dây dẫn tác dụng lực lên nam châm nên số chỉ của cân thay đổi."
    ],
    [
     "The reading grows in proportion to the current, so F is proportional to I.",
     "Số chỉ tăng tỉ lệ với dòng điện, nên F tỉ lệ với I."
    ]
   ],
   "hoiGV": [
    [
     "What happens if we reverse both the current and the field?",
     "Nếu đổi chiều cả dòng điện và từ trường thì sao?",
     "The force keeps the same direction (lực từ giữ nguyên chiều)."
    ],
    [
     "Why does the balance reading change when the current flows?",
     "Vì sao số chỉ cân thay đổi khi có dòng điện?",
     "By Newton's third law, the wire pushes the magnet with an equal and opposite force (theo định luật III Newton, dây tác dụng lại lên nam châm một lực bằng và ngược chiều)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Show me with your left hand.",
     "Dự đoán trước. Dùng bàn tay trái chỉ cho thầy/cô xem."
    ],
    [
     "Write down the balance readings for each current.",
     "Ghi lại số chỉ của cân ứng với mỗi giá trị dòng điện."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "horseshoe magnet",
     "/ˈhɔːsʃuː ˈmæɡnət/",
     "nam châm chữ U"
    ],
    [
     "motor effect",
     "/ˈməʊtər ɪˌfekt/",
     "hiệu ứng động cơ (lực từ lên dòng điện)"
    ],
    [
     "balance reading",
     "/ˈbæləns ˈriːdɪŋ/",
     "số chỉ của cân"
    ]
   ],
   "meo": "Slide thêm, đáp ứng yêu cầu “thực hiện thí nghiệm mô tả hướng lực từ” và năng lực số 5.2.NC1b (dùng phần mềm mô phỏng xác định hướng lực từ) của Phụ lục I/III. Cần mạng: mô phỏng Walter Fendt bấm “↗ Mở tab mới”; video bấm “▶ Mở ngay trên slide”. Video dùng cân điện tử thay cho cân đòn của SGK nhưng cùng nguyên tắc F = BIL; nếu trường có bộ “cân dòng điện” thì ưu tiên làm thật. Không có mạng: dùng hình slide 7 và slide 10. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xây dựng khái niệm cảm ứng từ, biểu thức lực từ",
    "en": "Period 1 · Activity 2.2. Magnetic flux density and the force formula"
   },
   "tieu": {
    "vi": "2. Biểu thức lực từ. Đơn vị tesla",
    "en": "2. The force formula. The tesla"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**F = BIL sinα** – B: cảm ứng từ (T); I: cường độ dòng điện (A); L: chiều dài đoạn dây trong từ trường (m); α: góc giữa đoạn dây mang dòng điện và vectơ cảm ứng từ.",
          "en": "**F = BIL sin α** – B: magnetic flux density (T); I: current (A); L: length of wire in the field (m); α: angle between the wire and the field vector."
         },
         {
          "vi": "**1 T** là cảm ứng từ của từ trường đều mà dây dẫn dài 1 m, mang dòng điện 1 A, đặt vuông góc với vectơ cảm ứng từ chịu lực từ 1 N.",
          "en": "**1 T** is the flux density of a uniform field in which a 1 m wire carrying 1 A, perpendicular to the field, feels a force of 1 N."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl12-bai15/goc-alpha.svg",
        "alt": "Đoạn dây có dòng điện I hợp với các đường sức từ hướng sang phải một góc α; lực từ vuông góc với mặt phẳng hình, hướng vào trong; F = BILsinα lớn nhất khi α = 90°, bằng 0 khi α = 0° hoặc 180°",
        "w": 960,
        "h": 360,
        "chu": {
         "vi": "α là góc giữa đoạn dây mang dòng điện và vectơ cảm ứng từ.",
         "en": "α is the angle between the current-carrying wire and the field vector."
        }
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Đơn vị",
        "en": "Unit"
       },
       {
        "vi": "Theo đơn vị cơ bản SI",
        "en": "In SI base units"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cường độ dòng điện I",
         "en": "Current I"
        },
        {
         "vi": "ampe (A) – đơn vị cơ bản",
         "en": "ampere (A) – base unit"
        },
        {
         "vi": "A",
         "en": "A"
        }
       ],
       [
        {
         "vi": "Lực từ F",
         "en": "Force F"
        },
        {
         "vi": "newton (N) – dẫn xuất",
         "en": "newton (N) – derived"
        },
        {
         "vi": "kg·m·s⁻²",
         "en": "kg·m·s⁻²"
        }
       ],
       [
        {
         "vi": "Cảm ứng từ B",
         "en": "Flux density B"
        },
        {
         "vi": "tesla (T) – dẫn xuất",
         "en": "tesla (T) – derived"
        },
        {
         "vi": "1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹",
         "en": "1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹"
        }
       ],
       [
        {
         "vi": "Từ thông Φ (Bài 16)",
         "en": "Flux Φ (Lesson 16)"
        },
        {
         "vi": "weber (Wb) – dẫn xuất",
         "en": "weber (Wb) – derived"
        },
        {
         "vi": "1 Wb = 1 T·m² = 1 kg·m²·s⁻²·A⁻¹",
         "en": "1 Wb = 1 T·m² = 1 kg·m²·s⁻²·A⁻¹"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Vectơ cảm ứng từ B⃗ tại một điểm: hướng trùng với hướng của từ trường tại điểm đó; độ lớn B.",
      "en": "The field vector B⃗ at a point: same direction as the field there; magnitude B."
     }
    }
   ],
   "giang": [
    [
     "The magnetic force is F equals B I L sine alpha.",
     "Lực từ có độ lớn F = BIL sin α."
    ],
    [
     "The unit of B is the tesla. One tesla is one newton per ampere-metre.",
     "Đơn vị của B là tesla. Một tesla bằng một newton trên ampe mét."
    ],
    [
     "The ampere is a base unit. The tesla is a derived unit.",
     "Ampe là đơn vị cơ bản. Tesla là đơn vị dẫn xuất."
    ]
   ],
   "hoiGV": [
    [
     "When is the force the biggest? When is it zero?",
     "Khi nào lực từ lớn nhất? Khi nào bằng 0?",
     "Biggest at α = 90° (wire perpendicular to B); zero at α = 0 or 180° (lớn nhất khi vuông góc, bằng 0 khi song song)."
    ],
    [
     "Show that one tesla equals one kilogram per second squared per ampere.",
     "Chứng minh 1 T = 1 kg·s⁻²·A⁻¹.",
     "1 N/(A·m) = (kg·m·s⁻²)/(A·m) = kg·s⁻²·A⁻¹."
    ]
   ],
   "lenh": [
    [
     "Work out the units on the board, please.",
     "Em lên bảng phân tích đơn vị nhé."
    ]
   ],
   "tu": [
    [
     "base unit",
     "/beɪs ˈjuːnɪt/",
     "đơn vị cơ bản"
    ],
    [
     "derived unit",
     "/dɪˈraɪvd ˈjuːnɪt/",
     "đơn vị dẫn xuất"
    ],
    [
     "weber",
     "/ˈveɪbə(r)/",
     "vêbe (đơn vị từ thông)"
    ]
   ],
   "meo": "Theo PowerPoint KGV (kết luận F = BILsinα, đơn vị tesla) và PPTVL 12 (định nghĩa 1 T, phân tích đơn vị tesla theo đơn vị cơ bản). Bảng đơn vị đáp ứng yêu cầu “nêu được các đơn vị cơ bản và dẫn xuất để đo các đại lượng từ” (Phụ lục I); dòng weber chỉ giới thiệu trước cho Bài 16. Đơn vị cơ bản SI: m, kg, s, A, K, mol, cd."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xây dựng khái niệm cảm ứng từ, biểu thức lực từ",
    "en": "Period 1 · Activity 2.2. Magnetic flux density and the force formula"
   },
   "tieu": {
    "vi": "3. Ví dụ có lời giải",
    "en": "3. Worked examples"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Đoạn dây thẳng dài L = 1 m, dòng điện I = 3 A, đặt trong từ trường đều B = 5·10⁻² T, dây hợp với vectơ cảm ứng từ góc 60°. Tính lực từ.",
         "en": "**Example 1.** A straight wire, L = 1 m, carries I = 3 A in a uniform field B = 5 × 10⁻² T, at 60° to the field. Find the force."
        }
       },
       {
        "p": {
         "vi": "**Giải:** F = BIL sinα = 5·10⁻² · 3 · 1 · sin60° ≈ **0,13 N**.",
         "en": "**Solution:** F = BIL sin α = 5 × 10⁻² × 3 × 1 × sin 60° ≈ **0.13 N**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Dây dài 50 cm đặt vuông góc với từ trường B = 5 mT. a) Mỗi giây có 10¹⁸ electron chạy qua dây; tính I (|e| = 1,6·10⁻¹⁹ C). b) Tính lực từ.",
         "en": "**Example 2.** A 50 cm wire is perpendicular to a field B = 5 mT. a) 10¹⁸ electrons pass through the wire each second; find I (|e| = 1.6 × 10⁻¹⁹ C). b) Find the force."
        }
       },
       {
        "p": {
         "vi": "**Giải:** a) I = q/t = N|e|/t = 10¹⁸ · 1,6·10⁻¹⁹ / 1 = **0,16 A**. b) α = 90° → F = BIL = 5·10⁻³ · 0,16 · 0,5 = **4·10⁻⁴ N**.",
         "en": "**Solution:** a) I = q/t = N|e|/t = 10¹⁸ × 1.6 × 10⁻¹⁹ / 1 = **0.16 A**. b) α = 90° → F = BIL = 5 × 10⁻³ × 0.16 × 0.5 = **4 × 10⁻⁴ N**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Write down the data first, in SI units.",
     "Ghi dữ kiện trước, đổi ra đơn vị SI."
    ],
    [
     "Fifty centimetres is zero point five metres. Five millitesla is five times ten to the minus three tesla.",
     "50 cm = 0,5 m. 5 mT = 5·10⁻³ T."
    ],
    [
     "Then use F equals B I L sine alpha.",
     "Rồi áp dụng F = BIL sin α."
    ]
   ],
   "hoiGV": [
    [
     "In Example 1, what is the force if the wire is perpendicular to the field?",
     "Ở ví dụ 1, nếu dây vuông góc với từ trường thì lực bằng bao nhiêu?",
     "F = 5 × 10⁻² × 3 × 1 = 0.15 N."
    ]
   ],
   "lenh": [
    [
     "Two students, come to the board and solve the examples.",
     "Hai em lên bảng giải hai ví dụ."
    ]
   ],
   "tu": [
    [
     "millitesla",
     "/ˈmɪliˌteslə/",
     "militesla (mT)"
    ],
    [
     "electron",
     "/ɪˈlektrɒn/",
     "electron"
    ],
    [
     "SI unit",
     "/ˌes ˈaɪ ˈjuːnɪt/",
     "đơn vị SI"
    ]
   ],
   "meo": "SGK tr.63, Câu hỏi 1, 2 (đáp số khớp lời giải SGK: 0,13 N; 0,16 A; 4·10⁻⁴ N). Theo PowerPoint KGV (bài 1, 2) và PPTVL 12 (phiếu học tập 3, có lời giải). Đã tính lại: sin60° ≈ 0,866 → F ≈ 0,1299 N ≈ 0,13 N; phần a bài 2 bị mất trong KGV, tính lại I = 0,16 A."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Đo cảm ứng từ bằng cân dòng điện",
    "en": "Period 2 · Activity 2.3. Measuring B with a current balance"
   },
   "tieu": {
    "vi": "1. Thiết kế phương án đo B bằng cân dòng điện",
    "en": "1. Designing a way to measure B with a current balance"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Mục đích:** xác định độ lớn cảm ứng từ của từ trường đều giữa hai cực nam châm điện.",
         "en": "**Aim:** find the flux density of the uniform field between the poles of an electromagnet."
        }
       },
       {
        "ds": [
         {
          "vi": "a) Cần đo: lực từ F, chiều dài L của dây trong từ trường, cường độ dòng điện I và góc α.",
          "en": "a) Measure: the force F, the length L of wire in the field, the current I and the angle α."
         },
         {
          "vi": "b) Nên đặt α = 90° vì sin90° = 1: chỉ cần đo F, L, I và B = F/(IL).",
          "en": "b) Set α = 90° because sin 90° = 1: we only need F, L, I, and B = F/(IL)."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**c) Các bước:**",
         "en": "**c) Steps:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Treo khung dây vào đầu đòn cân.",
          "en": "Hang the coil frame on the end of the balance arm."
         },
         {
          "vi": "Chỉnh khung dây vuông góc với vectơ cảm ứng từ (α = 90°).",
          "en": "Make the coil perpendicular to the field (α = 90°)."
         },
         {
          "vi": "Chỉnh gia trọng và dây căng lực kế để lực kế đo được lực từ.",
          "en": "Adjust the counterweight and the force-meter string so the meter reads the magnetic force."
         },
         {
          "vi": "Bật nguồn; dòng điện qua khung dây ban đầu 0,1 A (dòng qua nam châm điện giữ không đổi); đọc F.",
          "en": "Switch on; set the coil current to 0.1 A (keep the electromagnet current constant); read F."
         },
         {
          "vi": "Mỗi lần tăng dòng điện qua khung thêm 0,1 A; đọc I và F, ghi vào bảng.",
          "en": "Increase the coil current by 0.1 A each time; read I and F and record them."
         },
         {
          "vi": "Vẽ các điểm (I, F) lên đồ thị, vẽ đường thẳng đi gần nhất các điểm.",
          "en": "Plot the points (I, F) and draw the best straight line."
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
     "To find B, we measure F, I and L, and we set the angle to ninety degrees.",
     "Để tìm B, ta đo F, I, L và đặt góc bằng 90 độ."
    ],
    [
     "We increase the current step by step and read the force each time.",
     "Ta tăng dòng điện từng bước và đọc lực từ mỗi lần."
    ],
    [
     "Then we plot a graph of F against I.",
     "Sau đó vẽ đồ thị F theo I."
    ]
   ],
   "hoiGV": [
    [
     "Why is ninety degrees the best angle?",
     "Vì sao góc 90° là tốt nhất?",
     "sin 90° = 1: the force is largest and easiest to measure; fewer quantities to measure (lực lớn nhất, dễ đo)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group and put the steps in order.",
     "Thảo luận nhóm, sắp xếp các bước theo thứ tự."
    ]
   ],
   "tu": [
    [
     "aim",
     "/eɪm/",
     "mục đích"
    ],
    [
     "plot a graph",
     "/plɒt ə ɡrɑːf/",
     "vẽ đồ thị"
    ],
    [
     "best straight line",
     "/best streɪt laɪn/",
     "đường thẳng đi gần nhất các điểm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV (Hoạt động SGK tr63: a, b, c và 6 bước) và PPTVL 12 (phiếu học tập 4). Bước 4: KGV ghi “dòng điện qua nam châm điện ở mức ban đầu 0,1 A” – đã sửa thành dòng qua khung dây cho khớp bước 5 và bảng số liệu; thầy kiểm tra lại với SGK."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Đo cảm ứng từ bằng cân dòng điện",
    "en": "Period 2 · Activity 2.3. Measuring B with a current balance"
   },
   "tieu": {
    "vi": "2. Xử lí kết quả và sai số",
    "en": "2. Results and errors"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần",
           "en": "Trial"
          },
          {
           "vi": "I (A)",
           "en": "I (A)"
          },
          {
           "vi": "F (N)",
           "en": "F (N)"
          },
          {
           "vi": "B = F/(IL) (T)",
           "en": "B = F/(IL) (T)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,1",
            "en": "0.1"
           },
           {
            "vi": "0,02",
            "en": "0.02"
           },
           {
            "vi": "0,0100",
            "en": "0.0100"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "0,2",
            "en": "0.2"
           },
           {
            "vi": "0,05",
            "en": "0.05"
           },
           {
            "vi": "0,0125",
            "en": "0.0125"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "0,3",
            "en": "0.3"
           },
           {
            "vi": "0,07",
            "en": "0.07"
           },
           {
            "vi": "0,0117",
            "en": "0.0117"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "0,4",
            "en": "0.4"
           },
           {
            "vi": "0,09",
            "en": "0.09"
           },
           {
            "vi": "0,0113",
            "en": "0.0113"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Khung 200 vòng, cạnh dưới 0,1 m → L = 200 · 0,1 = 20 m. B̄ ≈ 0,0114 T; ΔB ≈ 0,0007 T → **B = (0,0114 ± 0,0007) T**. (Nếu làm tròn cột B còn 2 chữ số có nghĩa như lời giải SGK: B = (0,0115 ± 0,001) T.)",
         "en": "200 turns, bottom edge 0.1 m → L = 200 × 0.1 = 20 m. Mean B ≈ 0.0114 T; ΔB ≈ 0.0007 T → **B = (0.0114 ± 0.0007) T**. (With the B column rounded to 2 significant figures, as in the textbook answer: B = (0.0115 ± 0.001) T.)"
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai15/do-thi-F-I.svg",
        "w": 760,
        "h": 420,
        "alt": "Đồ thị F theo I: bốn điểm đo nằm gần một đường thẳng qua gốc toạ độ có hệ số góc khoảng 0,23 N/A, suy ra B khoảng 0,0115 T",
        "chu": {
         "vi": "Hệ số góc của đường thẳng = BL.",
         "en": "Slope of the line = BL."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Nguyên nhân sai số (5.1.NC1a):** dụng cụ (độ chia lực kế, ampe kế), thao tác (khung chưa vuông góc, đọc lệch), môi trường (rung, từ trường bên ngoài). **Khắc phục:** dùng dụng cụ chính xác hơn, chỉnh α = 90° cẩn thận, đọc nhiều lần, làm xa nguồn từ trường khác.",
      "en": "**Error sources (5.1.NC1a):** instruments (scale of the force meter, ammeter), method (coil not perpendicular, reading at an angle), surroundings (vibration, other fields). **Fixes:** better instruments, set α = 90° carefully, repeat readings, keep away from other magnetic fields."
     }
    }
   ],
   "giang": [
    [
     "For each trial, B equals F divided by I times L.",
     "Mỗi lần đo, B = F chia cho I nhân L."
    ],
    [
     "The mean value is about zero point zero one one four tesla.",
     "Giá trị trung bình khoảng 0,0114 T."
    ],
    [
     "The slope of the graph also gives B times L.",
     "Hệ số góc của đồ thị cũng cho BL."
    ]
   ],
   "hoiGV": [
    [
     "Why do the points not lie exactly on the line?",
     "Vì sao các điểm không nằm đúng trên đường thẳng?",
     "Because of measurement errors (do sai số phép đo)."
    ],
    [
     "How can we make the error smaller?",
     "Làm thế nào để giảm sai số?",
     "Better instruments, careful alignment, repeated readings (dụng cụ tốt hơn, chỉnh cẩn thận, đo nhiều lần)."
    ]
   ],
   "lenh": [
    [
     "Calculate B for each trial with your calculator.",
     "Dùng máy tính tính B cho từng lần đo."
    ]
   ],
   "tu": [
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
    ],
    [
     "slope",
     "/sləʊp/",
     "hệ số góc"
    ],
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo"
    ]
   ],
   "meo": "Số liệu theo bảng của PowerPoint PPTVL 12 (cột B ghi 0,010; 0,013; 0,012; 0,011 – đã tính lại 4 chữ số). L = 20 m lấy theo KGV (“Ln = 0,1.200 = 20 m”); thầy kiểm tra lại số vòng khung của bộ thí nghiệm trường. Tính lại: B̄ = 0,01135 T ≈ 0,0114 T; ΔB = trung bình |Bᵢ − B̄| ≈ 0,00073 T; đường thẳng qua gốc khớp nhất: hệ số góc 0,23 N/A → B ≈ 0,0115 T. KGV dùng bộ số liệu khác (B = 0,10 ± 0,02 T, hai lần đo cuối không tuyến tính) – không dùng. Nguyên nhân sai số, giải pháp: theo PPTVL 12. Rà soát 13/12/2026: lời giải Hoạt động SGK tr.64 (loigiaihay.com) cho B̄ = 0,0115 T, ΔB = 0,001 T – đúng bằng kết quả khi làm tròn cột B của bảng này (0,010; 0,013; 0,012; 0,011) → bảng PPTVL nhiều khả năng là Bảng 15.1 SGK; thầy đối chiếu SGK in."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Đo cảm ứng từ bằng cân dòng điện",
    "en": "Period 2 · Activity 2.3. Measuring B with a current balance"
   },
   "tieu": {
    "vi": "Hoạt động số: xử lí số liệu bằng bảng tính",
    "en": "Digital task: process data with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Tổ chức dữ liệu (1.3.NC1a):** tạo bảng tính có các cột Lần, I (A), F (N), L (m), B (T). Đặt tên tệp rõ ràng (ví dụ “Lop12A_Nhom2_DoB”), lưu trên thư mục chung của lớp.",
       "en": "**Step 1 – Organise data (1.3.NC1a):** make a spreadsheet with columns Trial, I (A), F (N), L (m), B (T). Give the file a clear name (e.g. “Class12A_Group2_MeasureB”) and save it in the class shared folder."
      },
      {
       "vi": "**Bước 2 – Tính toán:** ô B nhập công thức `=C2/(B2*D2)`; tính trung bình bằng `=AVERAGE(E2:E5)`; vẽ biểu đồ phân tán F theo I, thêm đường xu hướng qua gốc.",
       "en": "**Step 2 – Calculate:** in the B column type `=C2/(B2*D2)`; find the mean with `=AVERAGE(E2:E5)`; draw a scatter chart of F against I and add a trend line through the origin."
      },
      {
       "vi": "**Bước 3 – Kĩ thuật (5.1.NC1a, 5.2.NC1b):** nếu một giá trị B lệch xa, kiểm tra: khung có vuông góc với B⃗ không? lực kế đã chỉnh về 0 chưa? Nếu có cảm biến từ trường hiện số (hoặc ứng dụng cảm biến từ của điện thoại), đo B trực tiếp để so sánh.",
       "en": "**Step 3 – Technical check (5.1.NC1a, 5.2.NC1b):** if one B value is far off, check: is the coil perpendicular to B⃗? was the force meter set to zero? If you have a digital magnetic sensor (or a phone magnetometer app), measure B directly and compare."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có máy tính: làm bảng trên giấy, tính bằng máy tính cầm tay; vẽ đồ thị trên giấy kẻ ô.",
      "en": "No computers? Make the table on paper, use a calculator and draw the graph on squared paper."
     }
    }
   ],
   "giang": [
    [
     "Put your data in a spreadsheet. One row for each trial.",
     "Nhập số liệu vào bảng tính. Mỗi lần đo một hàng."
    ],
    [
     "Type a formula to calculate B. The computer does the rest.",
     "Nhập công thức để tính B. Máy tính làm phần còn lại."
    ],
    [
     "If one value is strange, find the technical problem.",
     "Nếu một giá trị bất thường, hãy tìm lỗi kĩ thuật."
    ]
   ],
   "hoiGV": [
    [
     "Why should we give the file a clear name?",
     "Vì sao cần đặt tên tệp rõ ràng?",
     "So we can find and share it easily later (dễ tìm, dễ chia sẻ)."
    ]
   ],
   "lenh": [
    [
     "Open a new spreadsheet and type the headings.",
     "Mở bảng tính mới và gõ tiêu đề các cột."
    ]
   ],
   "tu": [
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ phân tán"
    ],
    [
     "trend line",
     "/ˈtrend laɪn/",
     "đường xu hướng"
    ],
    [
     "magnetometer",
     "/ˌmæɡnəˈtɒmɪtə(r)/",
     "cảm biến từ trường"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b (Phụ lục I/III). Cột A: Lần, B: I, C: F, D: L, E: B. Ứng dụng cảm biến từ của điện thoại đo từ trường tổng (gồm cả từ trường Trái Đất, khoảng vài chục microtesla) – chỉ dùng so sánh định tính với nam châm mạnh. Nếu thiếu thời gian, giao làm ở nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Đo cảm ứng từ bằng cân dòng điện",
    "en": "Period 2 · Activity 2.3. Measuring B with a current balance"
   },
   "tieu": {
    "vi": "AI học từ dữ liệu thế nào? Mô hình hoá lực từ",
    "en": "How does AI learn from data? Modelling the magnetic force"
   },
   "khoi": [
    {
     "hinh": "vl12-bai15/mo-hinh-ai.svg",
     "w": 940,
     "h": 360,
     "alt": "Sơ đồ: 1. dữ liệu (đầu vào I, L, α; đầu ra F đo được) → 2. mô hình F = B·I·L·sinα với tham số B chưa biết → 3. đánh giá: so sánh F dự đoán với F đo → 4. điều chỉnh tham số rồi lặp lại",
     "chu": {
      "vi": "Quy trình kiểu “huấn luyện mô hình”: dữ liệu → mô hình → đánh giá → điều chỉnh (NLc, NLd).",
      "en": "A “model training” process: data → model → evaluate → adjust (NLc, NLd)."
     }
    },
    {
     "ds": [
      {
       "vi": "Thử B = 0,010 T: F dự đoán ở lần 4 = 0,010 · 0,4 · 20 = 0,080 N (đo 0,09 N) → thấp. Thử B = 0,0115 T: F = 0,092 N → gần nhất. Máy tính “học” B bằng cách thử – sai – chỉnh như vậy rất nhanh.",
       "en": "Try B = 0.010 T: predicted F in trial 4 = 0.010 × 0.4 × 20 = 0.080 N (measured 0.09 N) → too low. Try B = 0.0115 T: F = 0.092 N → closest. A computer “learns” B by this try–check–adjust loop, very fast."
      },
      {
       "vi": "Kiểm thử (NLd): đổi α = 30° → mô hình dự đoán F giảm một nửa (sin30° = 0,5). Nếu đo thật không giảm một nửa → kiểm tra lại thí nghiệm hoặc mô hình.",
       "en": "Testing (NLd): change α to 30° → the model predicts F halves (sin 30° = 0.5). If the real measurement does not halve → check the experiment or the model."
      }
     ]
    }
   ],
   "giang": [
    [
     "An AI model learns from data, like we did with our table.",
     "Một mô hình AI học từ dữ liệu, giống như ta làm với bảng số liệu."
    ],
    [
     "It guesses a value of B, compares its predictions with the data, then adjusts B.",
     "Nó đoán một giá trị B, so dự đoán với số liệu, rồi điều chỉnh B."
    ],
    [
     "We must test the model with new data before we trust it.",
     "Phải kiểm thử mô hình bằng dữ liệu mới trước khi tin nó."
    ]
   ],
   "hoiGV": [
    [
     "What is the parameter that the model learns here?",
     "Tham số mà mô hình học ở đây là gì?",
     "B, the magnetic flux density (cảm ứng từ B)."
    ],
    [
     "Why do we test with a new angle?",
     "Vì sao phải kiểm thử với góc mới?",
     "To check the model works for new data, not only the data it learned from (kiểm tra mô hình đúng với dữ liệu mới)."
    ]
   ],
   "lenh": [
    [
     "In your spreadsheet, change B and watch the predicted F.",
     "Trong bảng tính, thay đổi B và quan sát F dự đoán."
    ]
   ],
   "tu": [
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "train",
     "/treɪn/",
     "huấn luyện"
    ],
    [
     "test",
     "/test/",
     "kiểm thử"
    ],
    [
     "adjust",
     "/əˈdʒʌst/",
     "điều chỉnh"
    ]
   ],
   "meo": "Đáp ứng NLc, NLd (khung 3439) và mục tiêu tích hợp AI (Phụ lục I/III). Có thể làm ngay trong bảng tính: thêm ô “B thử”, cột “F dự đoán = B_thử·I·L”, cột “sai lệch”; học sinh đổi B thử để tổng sai lệch nhỏ nhất – đó là ý tưởng huấn luyện mô hình. Nói rõ: đây là mô phỏng ý tưởng, mô hình AI thật có nhiều tham số hơn."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập nâng cao: thanh đồng treo trong từ trường",
    "en": "Challenge: a copper rod hanging in a field"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thanh đồng dài 1 m, khối lượng 200 g, treo bằng hai dây thẳng đứng trong từ trường đều B = 0,2 T có chiều thẳng đứng từ dưới lên. Cho dòng điện qua thanh, dây treo lệch khỏi phương thẳng đứng góc 60°. Lấy g = 10 m/s². Tính I và lực căng mỗi dây.",
      "en": "A copper rod, 1 m long and 200 g, hangs from two vertical threads in a uniform vertical field B = 0.2 T pointing up. With a current, the threads swing 60° from the vertical. Take g = 10 m/s². Find I and the tension in each thread."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "B⃗ thẳng đứng, thanh nằm ngang → lực từ F = BIL nằm ngang. Trọng lực P = mg = 0,2 · 10 = 2 N.",
          "en": "B⃗ is vertical, the rod is horizontal → the force F = BIL is horizontal. Weight P = mg = 0.2 × 10 = 2 N."
         },
         {
          "vi": "Cân bằng: tan60° = F/P → F = 2√3 ≈ 3,46 N → I = F/(BL) = 3,46/(0,2 · 1) = **10√3 ≈ 17,3 A**.",
          "en": "Equilibrium: tan 60° = F/P → F = 2√3 ≈ 3.46 N → I = F/(BL) = 3.46/(0.2 × 1) = **10√3 ≈ 17.3 A**."
         },
         {
          "vi": "Tổng lực căng: 2T = P / cos60° = 4 N → **T = 2 N** mỗi dây.",
          "en": "Total tension: 2T = P / cos 60° = 4 N → **T = 2 N** in each thread."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl12-bai15/thanh-dong-treo.svg",
        "alt": "Thanh đồng nhìn dọc, dòng điện hướng vào trang, từ trường hướng lên; các lực: trọng lực 2 N hướng xuống, lực từ nằm ngang hướng sang phải, lực căng 2T dọc dây treo lệch 60° so với phương thẳng đứng",
        "w": 960,
        "h": 400,
        "chu": {
         "vi": "Ba lực cân bằng: P⃗ + F⃗ + 2T⃗ = 0⃗.",
         "en": "Three forces in equilibrium: P⃗ + F⃗ + 2T⃗ = 0⃗."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Draw all the forces on the rod: weight, magnetic force and tension.",
     "Vẽ các lực tác dụng lên thanh: trọng lực, lực từ và lực căng."
    ],
    [
     "The magnetic force is horizontal because the field is vertical.",
     "Lực từ nằm ngang vì từ trường thẳng đứng."
    ]
   ],
   "hoiGV": [
    [
     "Why is the magnetic force horizontal?",
     "Vì sao lực từ nằm ngang?",
     "It is perpendicular to the vertical field (vuông góc với B⃗ thẳng đứng)."
    ]
   ],
   "lenh": [
    [
     "Draw the force diagram first.",
     "Vẽ hình biểu diễn lực trước."
    ]
   ],
   "tu": [
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lực"
    ],
    [
     "thread",
     "/θred/",
     "sợi dây"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Phần thêm – theo PowerPoint KGV, câu 5 luyện tập (đáp án C, số bị mất khi đọc; đã tính lại: I = 10√3 A ≈ 17,3 A; T = 2 N). Dành cho học sinh khá giỏi hoặc giao về nhà. Ôn Vật lí 10: tổng hợp lực, điều kiện cân bằng."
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
         "vi": "Phát biểu nào **không đúng** về lực từ tác dụng lên đoạn dây dẫn?",
         "en": "Which statement about the force on a wire is **not** correct?"
        },
        "chon": [
         "Vuông góc với dòng điện / perpendicular to the current",
         "Chiều theo quy tắc bàn tay trái / direction by the left-hand rule",
         "Điểm đặt ở trung điểm đoạn dây / acts at the midpoint of the wire",
         "Tỉ lệ nghịch với B / inversely proportional to B"
        ],
        "dung": 3,
        "dap": {
         "vi": "F = BIL sinα tỉ lệ THUẬN với B.",
         "en": "F = BIL sin α is directly proportional to B."
        }
       },
       {
        "cau": {
         "vi": "Dây dài 70 cm hợp với B⃗ góc 45°, B = 10⁻³ T, F = 3·10⁻² N. Cường độ dòng điện là",
         "en": "A 70 cm wire at 45° to B⃗, B = 10⁻³ T, F = 3 × 10⁻² N. The current is"
        },
        "chon": [
         "20 A",
         "40 A",
         "60 A",
         "80 A"
        ],
        "dung": 2,
        "dap": {
         "vi": "I = F/(BL sinα) = 0,03/(10⁻³ · 0,7 · sin45°) ≈ 60,6 A ≈ 60 A.",
         "en": "I = F/(BL sin α) = 0.03/(10⁻³ × 0.7 × sin 45°) ≈ 60.6 A ≈ 60 A."
        }
       },
       {
        "cau": {
         "vi": "Tăng chiều dài dây và cường độ dòng điện đều lên 2 lần thì lực từ",
         "en": "If the length of wire and the current are both doubled, the force"
        },
        "chon": [
         "tăng 4 lần / is 4 times bigger",
         "giảm 2 lần / is halved",
         "tăng 2 lần / is doubled",
         "không đổi / stays the same"
        ],
        "dung": 0,
        "dap": {
         "vi": "F tỉ lệ với I và L → tăng 2 · 2 = 4 lần.",
         "en": "F ∝ I and F ∝ L → 2 × 2 = 4 times."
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
         "vi": "Dây dài 5 cm vuông góc với B⃗, I = 0,75 A, F = 3·10⁻³ N. Cảm ứng từ B bằng",
         "en": "A 5 cm wire perpendicular to B⃗, I = 0.75 A, F = 3 × 10⁻³ N. B equals"
        },
        "chon": [
         "0,08 T / 0.08 T",
         "0,06 T / 0.06 T",
         "0,05 T / 0.05 T",
         "0,1 T / 0.1 T"
        ],
        "dung": 0,
        "dap": {
         "vi": "B = F/(IL) = 3·10⁻³/(0,75 · 0,05) = 0,08 T.",
         "en": "B = F/(IL) = 3 × 10⁻³/(0.75 × 0.05) = 0.08 T."
        }
       },
       {
        "cau": {
         "vi": "Dây dài 0,2 m hợp với B⃗ góc 30°, I = 10 A, B = 2·10⁻⁴ T. Lực từ bằng",
         "en": "A 0.2 m wire at 30° to B⃗, I = 10 A, B = 2 × 10⁻⁴ T. The force is"
        },
        "chon": [
         "10⁻⁴ N",
         "2,5·10⁻⁴ N / 2.5 × 10⁻⁴ N",
         "2·10⁻⁴ N / 2 × 10⁻⁴ N",
         "3·10⁻⁴ N / 3 × 10⁻⁴ N"
        ],
        "dung": 2,
        "dap": {
         "vi": "F = 2·10⁻⁴ · 10 · 0,2 · 0,5 = 2·10⁻⁴ N.",
         "en": "F = 2 × 10⁻⁴ × 10 × 0.2 × 0.5 = 2 × 10⁻⁴ N."
        }
       },
       {
        "cau": {
         "vi": "Dây MN dài 6 cm, I = 5 A, B = 0,5 T, F = 7,5·10⁻² N. Góc giữa dây và đường sức từ là",
         "en": "Wire MN, 6 cm, I = 5 A, B = 0.5 T, F = 7.5 × 10⁻² N. The angle between the wire and the field is"
        },
        "chon": [
         "30°",
         "45°",
         "60°",
         "90°"
        ],
        "dung": 0,
        "dap": {
         "vi": "sinα = F/(BIL) = 0,075/(0,5 · 5 · 0,06) = 0,5 → α = 30°.",
         "en": "sin α = F/(BIL) = 0.075/(0.5 × 5 × 0.06) = 0.5 → α = 30°."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Mystery boxes again! Use F equals B I L sine alpha.",
     "Lại là hộp quà bí mật! Dùng F = BIL sin α."
    ],
    [
     "Change centimetres to metres before you calculate.",
     "Đổi xentimét ra mét trước khi tính."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "We choose box number two (đội em chọn hộp số hai)."
    ],
    [
     "Which formula do you use, and did you change the units to SI?",
     "Em dùng công thức nào, đã đổi đơn vị ra SI chưa?",
     "F = BIL sin α, with L in metres and B in tesla (F = BIL sinα, L đổi ra mét, B ra tesla)."
    ]
   ],
   "lenh": [
    [
     "You have one minute for each calculation.",
     "Mỗi bài tính có một phút."
    ]
   ],
   "tu": [
    [
     "inversely proportional",
     "/ɪnˈvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ],
    [
     "midpoint",
     "/ˈmɪdpɔɪnt/",
     "trung điểm"
    ]
   ],
   "meo": "Theo PowerPoint KGV (câu 3, 4) và PPTVL 12 (câu 4–7). Đã tính lại từng đáp án; KGV câu 4 ghi nhầm đơn vị “3.10⁻² F” → sửa thành N."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng",
    "en": "Application"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài toán:** Đoạn dây dài L = 0,5 m đặt trong từ trường đều, hợp với vectơ cảm ứng từ góc 45°. B = 0,2 T, dây chịu lực từ F = 4·10⁻² N. Tính cường độ dòng điện.",
      "en": "**Problem:** A wire, L = 0.5 m, is in a uniform field at 45° to the field vector. B = 0.2 T and the force is F = 4 × 10⁻² N. Find the current."
     }
    },
    {
     "p": {
      "vi": "**Giải:** I = F/(BL sinα) = 0,04/(0,2 · 0,5 · sin45°) ≈ **0,57 A**.",
      "en": "**Solution:** I = F/(BL sin α) = 0.04/(0.2 × 0.5 × sin 45°) ≈ **0.57 A**."
     }
    },
    {
     "p": {
      "vi": "**Liên hệ:** lực từ lên dây dẫn mang dòng điện được dùng trong động cơ điện, loa điện động, đồng hồ đo điện kiểu khung quay. Tìm hiểu thêm: tàu đệm từ hoạt động nhờ lực từ như thế nào?",
      "en": "**Real life:** the force on a current-carrying wire is used in electric motors, loudspeakers and moving-coil meters. Find out: how do magnetic forces make a maglev train work?"
     }
    }
   ],
   "giang": [
    [
     "Rearrange the formula to find I.",
     "Biến đổi công thức để tìm I."
    ],
    [
     "Motors and loudspeakers work because of this magnetic force.",
     "Động cơ điện và loa hoạt động nhờ lực từ này."
    ]
   ],
   "hoiGV": [
    [
     "In a loudspeaker, what makes the cone move?",
     "Trong loa, cái gì làm màng loa chuyển động?",
     "The magnetic force on the coil carrying the sound current (lực từ tác dụng lên cuộn dây có dòng điện)."
    ]
   ],
   "lenh": [
    [
     "Solve it in your notebook, then check with your partner.",
     "Giải vào vở rồi kiểm tra với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "electric motor",
     "/ɪˈlektrɪk ˈməʊtə(r)/",
     "động cơ điện"
    ],
    [
     "loudspeaker",
     "/ˌlaʊdˈspiːkə(r)/",
     "loa"
    ],
    [
     "maglev train",
     "/ˈmæɡlev treɪn/",
     "tàu đệm từ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV (vận dụng; tính lại: I = 0,04/(0,1 · 0,7071) ≈ 0,566 A) và PPTVL 12 (nhiệm vụ về nhà: nguyên tắc hoạt động của tàu đệm từ)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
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
        "vi": "Chiều của lực từ tác dụng lên dây dẫn mang dòng điện được xác định bằng quy tắc nắm tay phải.",
        "en": "The direction of the force on a current-carrying wire is found with the right-hand grip rule.",
        "dung": false,
        "giai": {
         "vi": "Sai. Dùng quy tắc bàn tay trái.",
         "en": "False. Use the left-hand rule."
        }
       },
       {
        "vi": "Lực từ vuông góc với cả đoạn dây dẫn và đường sức từ.",
        "en": "The force is perpendicular to both the wire and the field lines.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khi dây dẫn song song với đường sức từ thì lực từ lớn nhất.",
        "en": "When the wire is parallel to the field lines, the force is largest.",
        "dung": false,
        "giai": {
         "vi": "Sai. Khi đó sinα = 0 nên F = 0; lực lớn nhất khi α = 90°.",
         "en": "False. Then sin α = 0, so F = 0; the force is largest at α = 90°."
        }
       },
       {
        "vi": "1 T = 1 N/(A·m).",
        "en": "1 T = 1 N/(A·m).",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Tesla là một đơn vị cơ bản của hệ SI.",
        "en": "The tesla is an SI base unit.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tesla là đơn vị dẫn xuất; ampe mới là đơn vị cơ bản.",
         "en": "False. The tesla is a derived unit; the ampere is a base unit."
        }
       },
       {
        "vi": "Khi đo B bằng cân dòng điện, nên đặt khung dây sao cho α = 90°.",
        "en": "When measuring B with a current balance, we should set α = 90°.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì sin90° = 1.",
         "en": "True, because sin 90° = 1."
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
   "meo": "Tự soạn theo nội dung bài (PPTVL 12 có câu 1–3 dạng hình bị mất khi đọc)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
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
        "magnetic force",
        "lực từ"
       ],
       [
        "magnetic flux density",
        "cảm ứng từ"
       ],
       [
        "Fleming's left-hand rule",
        "quy tắc bàn tay trái"
       ],
       [
        "current balance",
        "cân dòng điện"
       ],
       [
        "coil frame",
        "khung dây"
       ],
       [
        "force meter",
        "lực kế"
       ],
       [
        "base unit",
        "đơn vị cơ bản"
       ],
       [
        "derived unit",
        "đơn vị dẫn xuất"
       ],
       [
        "current-carrying conductor",
        "dây dẫn mang dòng điện"
       ],
       [
        "error",
        "sai số"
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
     "What is the English for “cảm ứng từ”?",
     "“Cảm ứng từ” tiếng Anh là gì?",
     "Magnetic flux density (B)."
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
   "meo": "Phần thêm. Thiếu thời gian thì giao về nhà. Rà soát theo tài liệu tập huấn (13/12/2026): 4 cặp magnetic force, magnetic flux density, Fleming's left-hand rule, current-carrying conductor lấy đúng bảng từ vựng Lesson 12.15 (slide 4) – đây là phần kiểm tra nhanh từ vựng cuối bài; nếu bỏ slide này thì kiểm tra bằng câu từ khoá trong phiếu ra lớp."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực từ tác dụng lên đoạn dây dẫn mang dòng điện trong từ trường vuông góc với dây và với đường sức từ; chiều theo quy tắc bàn tay trái.",
       "en": "The force on a current-carrying wire in a field is perpendicular to the wire and to the field lines; its direction is given by the left-hand rule."
      },
      {
       "vi": "Độ lớn: **F = BIL sinα**; cảm ứng từ **B = F/(IL sinα)**, đơn vị tesla: 1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹ (đơn vị dẫn xuất).",
       "en": "Size: **F = BIL sin α**; flux density **B = F/(IL sin α)**, unit tesla: 1 T = 1 N/(A·m) = 1 kg·s⁻²·A⁻¹ (a derived unit)."
      },
      {
       "vi": "Đo B bằng cân dòng điện: đặt α = 90°, đo F theo I, vẽ đồ thị, B = (hệ số góc)/L; đánh giá sai số và cách khắc phục.",
       "en": "Measuring B with a current balance: set α = 90°, measure F for each I, plot a graph, B = slope / L; evaluate the errors and how to reduce them."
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
     "Left hand for the force, right hand for the field lines.",
     "Tay trái cho lực từ, tay phải cho đường sức từ."
    ]
   ],
   "hoiGV": [
    [
     "Write the formula for the magnetic force.",
     "Viết biểu thức lực từ.",
     "F = BIL sin α."
    ]
   ],
   "lenh": [
    [
     "Close your books. Say each point in English, then I will show it.",
     "Gấp sách lại. Nói từng ý bằng tiếng Anh, rồi thầy/cô mới hiện đáp án."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Có thể cho học sinh tự nói lại từng ý bằng tiếng Anh trước khi bấm hiện."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ôn bài; làm bài tập trong sách bài tập và đề luyện tập Bài 15 trên trang; bài tập thanh đồng treo (slide 20).",
       "en": "Review the lesson; do the workbook exercises, the Lesson 15 practice test on the website, and the copper-rod problem (slide 20)."
      },
      {
       "vi": "**Sản phẩm số (1.3.NC1a):** hoàn thành bảng tính đo B (công thức, trung bình, đồ thị, ô “B thử” và F dự đoán); lưu vào thư mục chung với tên rõ ràng. Viết 3–4 câu: nguyên nhân sai số và cách khắc phục.",
       "en": "**Digital product (1.3.NC1a):** finish the spreadsheet (formulas, mean, graph, a “trial B” cell and predicted F); save it in the shared folder with a clear name. Write 3–4 sentences about error sources and fixes."
      },
      {
       "vi": "Tìm hiểu: nguyên tắc hoạt động của tàu đệm từ. Chuẩn bị Bài 16. Từ thông. Hiện tượng cảm ứng điện từ.",
       "en": "Find out how a maglev train works. Prepare Lesson 16. Magnetic flux. Electromagnetic induction."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your spreadsheet and solve the problems.",
     "Bài về nhà: hoàn thành bảng tính và giải các bài tập."
    ],
    [
     "Next time we study electromagnetic induction.",
     "Buổi sau học hiện tượng cảm ứng điện từ."
    ]
   ],
   "hoiGV": [
    [
     "What will you name your spreadsheet file?",
     "Em đặt tên tệp bảng tính thế nào?",
     "Class_Group_MeasureB (lớp_nhóm_nội dung)."
    ]
   ],
   "lenh": [
    [
     "Share your file before the next lesson.",
     "Chia sẻ tệp trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "electromagnetic induction",
     "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "cảm ứng điện từ"
    ]
   ],
   "meo": "Theo PowerPoint KGV (hướng dẫn về nhà) và PPTVL 12 (làm bài tập SGK, tàu đệm từ, ôn cảm ứng điện từ). Sản phẩm bảng tính đáp ứng năng lực số 1.3.NC1a và NLd."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 16. Từ thông. Hiện tượng cảm ứng điện từ.",
      "en": "See you in Lesson 16. Magnetic flux. Electromagnetic induction."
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
