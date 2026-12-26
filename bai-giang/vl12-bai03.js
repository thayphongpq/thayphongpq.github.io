/* Bài giảng song ngữ – Vật lí 12 – Chương I. Vật lí nhiệt – Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 3–4; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 5.2.NC1b, 1.3.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLb.
   - SGK Vật lí 12 Bài 3 tr.15–19 (đối chiếu qua lời giải SGK trên loigiaihay.com, vietjack.com): câu hỏi mở đầu tr.15, Hoạt động
     cốc nhôm – bình cách nhiệt tr.15, Câu hỏi tr.16, Hoạt động tr.17 câu 1–4, Câu hỏi 1–3 tr.18.
   - PowerPoint bộ KGV: "kenhgiaovien_b3_thang_nhiet_do.pptx" (khởi động rửa tay nước nóng – lạnh, Hình 3.1; Câu hỏi 1–3 và thực hành
     hai cốc nước tr.17–18 với Bảng 3.1; Luyện tập nước đá; phiếu học tập về thang Celsius, Kelvin, nhiệt độ không tuyệt đối; công thức
     chuyển đổi; Luyện tập 2 – Hình 3.3; 7 câu trắc nghiệm; câu đúng/sai về nguyên tắc nhiệt kế; Vận dụng 1, 2 tr.20).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 4 NHIỆT ĐỘ - THANG NHIỆT ĐỘ - NHIỆT KẾ.pptx"
     (fileId 1YRDDSpXzJ5TD8yKwIgEUzdHMO9cRPnZu): Celsius, Kelvin (tiểu sử), điểm ba của nước, phần III. Nhiệt kế (các loại, nguyên lí
     nhiệt kế thuỷ ngân – nhiệt kế điện trở, xử trí khi vỡ nhiệt kế thuỷ ngân), 10 câu trắc nghiệm, 4 câu đúng/sai.
   - Trang bài học bai/vl12-b03-nhiet-do.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b03-thang-nhiet-do.svg.
   Công cụ đọc PowerPoint chỉ trả chữ: hình thí nghiệm hai cốc nước và sơ đồ hệ thống AI được vẽ lại thành SVG trong vl12-bai03/.
   ĐÃ BỎ / ĐÃ SỬA so với PowerPoint (thầy xem lại):
   - PPTVL 12 ghi “Mỗi độ chia (1 K) bằng khoảng cách giữa hai nhiệt độ mốc” → sửa: 1 K bằng 1/273,16 khoảng cách từ 0 K đến nhiệt độ
     điểm ba của nước. PPTVL 12 ghi điểm ba “ở áp suất tiêu chuẩn” → sai (điểm ba ở áp suất khoảng 611 Pa), đã bỏ cụm này. Kí hiệu “0K”
     (độ Kelvin) → K (không có dấu độ).
   - PPTVL 12: các câu trắc nghiệm phải nhìn hình nhiệt kế (Câu 2, 4; đúng/sai Câu 3) → bỏ vì không có hình; tiêu đề lạc “SỰ RƠI TỰ DO”,
     “CẤU TRÚC CỦA CHẤT” là lỗi bố cục tệp gốc.
   - KGV ghi “Chuẩn bị Bài 4: Nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng” (theo bản sách khác) → sửa thành Bài 4. Nhiệt dung riêng.
   - Thang Fahrenheit (PPTVL 12, đúng/sai câu 2; phương án nhiễu của KGV câu 1) không có trong yêu cầu cần đạt → slide phần thêm.
   - Số liệu theo thời gian ở hoạt động năng lực số là SỐ LIỆU MINH HOẠ (khớp số đầu – cuối của Bảng 3.1).
   - KGV dùng video về độ không tuyệt đối → bỏ (không dùng video).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (273,15), tiếng Anh dùng dấu chấm (273.15). Không có video, không liên kết ngoài trang (trừ slide góc thí nghiệm).
   Rà soát 13/12/2026: 25 → 26 slide. Đối chiếu SGK tr.15–19: PowerPoint KGV theo bộ sách khác (Bảng 3.1, Hình 3.1, Hình 3.3,
     “Vận dụng tr.20” không có trong) → slide 7 thay bằng Hoạt động cốc nhôm SGK tr.15, thực hành hai cốc chuyển thành thực hành
     bổ sung (slide 8), thêm Câu hỏi tr.16 (slide 9), Hoạt động tr.17 câu 1–4 và Câu hỏi 1–3 tr.18 (slide 13–15), bảng Luyện tập 2 – Hình 3.3
     thay bằng Câu hỏi 1, 2 tr.18 (tính lại với 273,15). Thêm slide 10 (thêm) góc thí nghiệm: PhET Energy Forms and Changes + video YouTube
     xcyU8oXBn6k. Hình mới: vl12-bai03/coc-nhom.svg, vl12-bai03/nhiet-do-noi-nang.svg; sửa hai-coc.svg (mũi tên đè nhiệt kế t₁, chữ tràn).
     Điền gợi ý trả lời câu hỏi GV ở trò hộp quà; thêm khbd.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Thời lượng: tiết 1 42 → 44 phút (slide 3: 2 → 1, ô chữ slide 6: 4 → 3 phút); tiết 2 46 → 45 phút (hộp quà slide 22: 5 → 4 phút). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (18'), HĐ2.2. (16'), HĐ2.3. (12'), HĐ3. (27'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai03",
 "tomTat": "../#/bai/bai-3-nhiet-do-thang-nhiet-do-nhiet-ke",
 "tieuDe": {
  "vi": "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế",
  "en": "Lesson 3. Temperature. Temperature scales – thermometers"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 3–4 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 10).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 10)."
    },
    {
     "vi": "Mỗi nhóm: bình cách nhiệt, cốc nhôm, 2 nhiệt kế, nước nóng khoảng 60 °C và nước khoảng 30 °C (Hoạt động SGK tr.15); nếu có: cốc kim loại, cốc thuỷ tinh cho thực hành bổ sung.",
     "en": "Each group: an insulated container, an aluminium cup, 2 thermometers, hot water (about 60 °C) and water at about 30 °C (textbook activity p. 15); if possible a metal cup and a glass cup for the extra practical."
    },
    {
     "vi": "Phiếu học tập 4 câu về thang Celsius, Kelvin, nhiệt độ không tuyệt đối và công thức chuyển đổi; bảng tính mẫu (slide 11, 17).",
     "en": "A 4-question worksheet on the Celsius and Kelvin scales, absolute zero and the conversion formula; a sample spreadsheet (slides 11, 17)."
    },
    {
     "vi": "Thẻ ✔ Đúng / ✘ Sai cho mỗi học sinh (slide 21); bảng điểm 4 đội cho trò chơi.",
     "en": "TRUE / FALSE cards for every student (slide 21); a score board for 4 teams."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính và mạng (nếu có) để tra cứu, làm bộ chuyển đổi °C ↔ K.",
     "en": "One phone or computer per group with a spreadsheet and Internet (if possible) to search and build a °C ↔ K converter."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit” của tài liệu, ôn chương Vật lí nhiệt; đo nhiệt độ bằng nhiệt kế, báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit”, reviewing the thermal physics chapter; Ss measure temperatures with thermometers and present in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "temperature",
     "am": "/ˈtemprətʃə(r)/",
     "nghia": "nhiệt độ",
     "cau": "Temperature determines the direction of net thermal energy transfer between two objects in thermal contact."
    },
    {
     "tu": "thermal equilibrium",
     "am": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng nhiệt",
     "cau": "Two objects are in thermal equilibrium when they are at the same temperature, so there is no net transfer of thermal energy between them."
    },
    {
     "tu": "temperature scale",
     "am": "/ˈtemprətʃə skeɪl/",
     "nghia": "thang nhiệt độ",
     "cau": "The Celsius scale and the Kelvin scale are two widely used temperature scales in scientific measurements."
    },
    {
     "tu": "absolute zero",
     "am": "/ˈæbsəluːt ˈzɪərəʊ/",
     "nghia": "độ không tuyệt đối",
     "cau": "The lowest possible temperature is zero kelvin on the thermodynamic temperature scale, and this is known as absolute zero."
    },
    {
     "tu": "Celsius scale",
     "am": "/ˈselsiəs skeɪl/",
     "nghia": "thang nhiệt độ Celsius",
     "cau": "The Celsius scale was originally defined by the freezing and boiling points of pure water at standard pressure."
    },
    {
     "tu": "Kelvin scale",
     "am": "/ˈkelvɪn skeɪl/",
     "nghia": "thang nhiệt độ Kelvin",
     "cau": "The Kelvin scale is the standard temperature scale used in thermodynamics; its unit is the kelvin (K)."
    },
    {
     "tu": "triple point",
     "am": "/ˈtrɪpl pɔɪnt/",
     "nghia": "điểm ba",
     "cau": "The triple point of water is a specific condition where all three phases of water exist simultaneously in equilibrium."
    },
    {
     "tu": "thermometer",
     "am": "/θəˈmɒmɪtə(r)/",
     "nghia": "nhiệt kế",
     "cau": "A thermometer is a device designed to measure temperature accurately."
    },
    {
     "tu": "thermal expansion",
     "am": "/ˈθɜːml ɪkˈspænʃn/",
     "nghia": "sự nở vì nhiệt",
     "cau": "Many conventional thermometers use the thermal expansion of a liquid to indicate temperature changes."
    },
    {
     "tu": "thermocouple",
     "am": "/ˈθɜːməʊkʌpl/",
     "nghia": "cặp nhiệt điện",
     "cau": "The e.m.f. of a thermocouple depends on the temperature difference between its two junctions."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chiều truyền năng lượng nhiệt",
       "en": "Describing the direction of heat transfer"
      },
      "mau": [
       "Thermal energy is transferred from block A to block B because A is at a higher temperature.",
       "The transfer stops when the two objects reach the same temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và chuyển đổi nhiệt độ",
       "en": "Reading and converting temperatures"
      },
      "mau": [
       "Minus five degrees Celsius is two hundred and sixty-eight point one five kelvin.",
       "To convert to kelvin, we add 273.15 to the Celsius temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "Absolute zero is the lowest possible temperature, zero kelvin.",
       "A thermometer is a device that measures temperature using a property that changes with temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, chọn thiết bị",
       "en": "Comparing and choosing a device"
      },
      "mau": [
       "A thermocouple is better for a furnace because it can measure very high temperatures.",
       "A change of one kelvin is equal to a change of one degree Celsius."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo số đo hoạt động cốc nhôm, đọc nhiệt độ (“minus five degrees Celsius”, “kelvin”), trình bày bộ chuyển đổi nhiệt độ, giải thích lựa chọn nhiệt kế, trình bày sơ đồ hệ thống AI cảnh báo nhiệt độ và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the readings of the aluminium-cup activity, read temperatures aloud (“minus five degrees Celsius”, “kelvin”), present their temperature converter, explain their choice of thermometer, present the AI temperature-alert system and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Năng lượng nhiệt tự truyền từ vật nhiệt độ cao sang vật nhiệt độ thấp; cân bằng nhiệt; thang Celsius (0 °C, 100 °C), thang Kelvin (0 K, điểm ba 273,16 K); nhiệt độ không tuyệt đối; T = t + 273,15, ΔT = Δt; các loại nhiệt kế.",
     "en": "Thermal energy flows by itself from a higher to a lower temperature; thermal equilibrium; the Celsius scale (0 °C, 100 °C) and the Kelvin scale (0 K, triple point 273.16 K); absolute zero; T = t + 273.15, ΔT = Δt; types of thermometer."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả chiều truyền nhiệt, đọc và đổi nhiệt độ, định nghĩa, chọn nhiệt kế phù hợp.",
     "en": "Use the key words and the sentence frames in b) to describe the direction of heat transfer, read and convert temperatures, define terms and choose a suitable thermometer."
    },
    "cognition": {
     "vi": "Đo và ghi số liệu theo thời gian, vẽ đồ thị trong bảng tính; tính và kiểm tra chuyển đổi; giải thích bằng động năng phân tử; thiết kế hệ thống cảnh báo và cân nhắc đạo đức.",
     "en": "Measure and record data over time and plot a graph in a spreadsheet; calculate and check conversions; explain with molecular kinetic energy; design an alert system and consider ethics."
    },
    "culture": {
     "vi": "Nhiệt kế hồng ngoại ở cổng trường; cảnh báo cháy rừng tràm (U Minh, Phú Quốc); Anders Celsius và Lord Kelvin; thang Fahrenheit trong tài liệu tiếng Anh, ứng dụng thời tiết.",
     "en": "Infrared thermometers at the school gate; fire alerts for melaleuca forests (U Minh, Phu Quoc); Anders Celsius and Lord Kelvin; the Fahrenheit scale in English materials and weather apps."
    }
   },
   "phieu": {
    "tomTat": [
     "Thermal equilibrium: when two objects at different temperatures are in contact, thermal energy is transferred from the object at the higher temperature to the object at the lower temperature. The transfer stops when they reach the same temperature; they are then in thermal equilibrium.",
     "The Kelvin scale starts at absolute zero (0 K = −273.15 °C), the lowest possible temperature. The kelvin (K) is the SI unit of temperature; we write it without a degree sign.",
     "Conversion formula: T = t + 273.15, where T is in kelvin and t is in degrees Celsius. A change of 1 K equals a change of 1 °C: ΔT = Δt."
    ],
    "viDu": {
     "de": "The boiling point of liquid nitrogen is about −195.8 °C. Calculate this temperature on the Kelvin (thermodynamic) scale.",
     "buoc": [
      "Step 1 – Identify the known value: t = −195.8 °C.",
      "Step 2 – Write the formula: T = t + 273.15.",
      "Step 3 – Substitute and conclude: T = −195.8 + 273.15 = 77.35 K ≈ 77.4 K."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is absolute zero on the Celsius scale?",
      "chon": [
       "0 °C",
       "−100 °C",
       "−273.15 °C",
       "273.15 °C"
      ],
      "dung": 2,
      "dap": "C. 0 K = 0 − 273.15 = −273.15 °C."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "triple point",
        "điểm ba"
       ],
       [
        "thermocouple",
        "cặp nhiệt điện"
       ],
       [
        "thermal expansion",
        "sự nở vì nhiệt"
       ],
       [
        "temperature scale",
        "thang nhiệt độ"
       ]
      ],
      "dap": "1 – điểm ba; 2 – cặp nhiệt điện; 3 – sự nở vì nhiệt; 4 – thang nhiệt độ."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of temperature is the ______ (K), and we write it without a degree sign. Two objects at the same temperature are in thermal ______.",
      "dap": "kelvin; equilibrium."
     },
     {
      "loai": "dungSai",
      "de": "The temperature of a classroom is 25 °C.",
      "y": [
       {
        "en": "On the Kelvin scale, the temperature is 298.15 K.",
        "dung": true
       },
       {
        "en": "If the temperature rises by 5 °C, it rises by 5 K.",
        "dung": true
       },
       {
        "en": "0 K is the same as 0 °C.",
        "dung": false
       },
       {
        "en": "A temperature of −10 K is possible.",
        "dung": false
       }
      ],
      "dap": "a True: 25 + 273.15 = 298.15 K. b True: ΔT = Δt. c False: 0 K = −273.15 °C. d False: 0 K is the lowest possible temperature, so negative kelvin temperatures do not exist."
     },
     {
      "loai": "tinh",
      "de": "The temperature of a gas in a metal cylinder is increased from 20 °C to 120 °C. (a) Find the initial and final temperatures in kelvin. (b) Calculate the change in temperature ΔT in kelvin. (c) Is the size of the change different on the Celsius scale?",
      "dap": "(a) T₁ = 20 + 273.15 = 293.15 K; T₂ = 120 + 273.15 = 393.15 K. (b) ΔT = 393.15 − 293.15 = 100 K. (c) No: Δt = 120 − 20 = 100 °C, the same size, because one kelvin is the same size as one degree Celsius."
     },
     {
      "loai": "giaiThich",
      "de": "Two metal blocks, A at 80 °C and B at 25 °C, are put in contact inside an insulated container. State the direction of the net thermal energy transfer and the condition for this transfer to stop.",
      "dap": "Thermal energy is transferred from block A (higher temperature) to block B (lower temperature). It stops when A and B reach the same temperature, that is, when they are in thermal equilibrium."
     },
     {
      "loai": "giaiThich",
      "de": "Explain the meaning of absolute zero in terms of the kinetic energy of the particles, and state its value on the Celsius scale.",
      "dap": "At absolute zero the particles would have their lowest possible energy: the kinetic energy of their thermal motion would be zero and their potential energy would be at a minimum. No lower temperature is possible. Absolute zero is 0 K = −273.15 °C."
     },
     {
      "loai": "giaiThich",
      "de": "A physical property that changes with temperature can be used to measure temperature. Name two such properties and give one example of a thermometer that uses each.",
      "dap": "For example: (1) the thermal expansion of a liquid – a liquid-in-glass (alcohol or mercury) thermometer; (2) the electrical resistance of a metal – a resistance thermometer; also the e.m.f. of a thermocouple – a thermocouple thermometer, or infrared radiation – an infrared thermometer."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 3, Lesson 12.3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ tóm tắt, ví dụ mẫu (nitrogen lỏng, ghi đủ 77,35 K ≈ 77,4 K) và 4 câu hỏi; thêm câu trắc nghiệm, nối cột, điền khuyết và đúng/sai. Câu độ không tuyệt đối trả lời theo SGK (động năng chuyển động nhiệt bằng 0, thế năng tối thiểu)."
   },
   "docCongThuc": [
    [
     "T = t + 273.15",
     "T equals t plus two hundred and seventy-three point one five",
     "The temperature in kelvin equals the temperature in degrees Celsius plus 273.15."
    ],
    [
     "ΔT = Δt",
     "delta T equals delta t",
     "A change of one kelvin is the same as a change of one degree Celsius."
    ],
    [
     "0 K = −273.15 °C",
     "zero kelvin equals minus two hundred and seventy-three point one five degrees Celsius",
     "Absolute zero, the lowest possible temperature."
    ],
    [
     "273.16 K",
     "two hundred and seventy-three point one six kelvin",
     "The temperature of the triple point of water (say “kelvin”, not “degrees kelvin”)."
    ],
    [
     "−5 °C",
     "minus five degrees Celsius",
     "A temperature below the freezing point of water."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng chiều truyền năng lượng nhiệt và điều kiện cân bằng nhiệt.",
      "en": "States the direction of heat transfer and the condition for thermal equilibrium correctly."
     },
     {
      "vi": "Nêu được mốc của thang Celsius, thang Kelvin; ý nghĩa nhiệt độ không tuyệt đối.",
      "en": "States the fixed points of the Celsius and Kelvin scales and the meaning of absolute zero."
     },
     {
      "vi": "Đổi đúng T = t + 273,15; biết ΔT = Δt; chọn được nhiệt kế phù hợp với khoảng nhiệt độ cần đo.",
      "en": "Converts correctly with T = t + 273.15; knows that ΔT = Δt; chooses a suitable thermometer for the temperature range."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: thermal equilibrium, absolute zero, Kelvin scale, thermometer.",
      "en": "Uses the key words correctly: thermal equilibrium, absolute zero, Kelvin scale, thermometer."
     },
     {
      "vi": "Đọc đúng nhiệt độ: “minus five degrees Celsius”, “two hundred and seventy-three kelvin” (không nói “degrees kelvin”).",
      "en": "Reads temperatures correctly: “minus five degrees Celsius”, “two hundred and seventy-three kelvin” (not “degrees kelvin”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Đổi 37 °C sang kelvin và đọc to kết quả bằng tiếng Anh.",
      "en": "Convert 37 °C to kelvin and read the answer aloud in English."
     },
     {
      "vi": "Hai vật 80 °C và 25 °C tiếp xúc nhau: năng lượng nhiệt truyền theo chiều nào, khi nào dừng?",
      "en": "Two objects at 80 °C and 25 °C are in contact: which way does thermal energy flow, and when does it stop?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: absolute zero, triple point, thermocouple; đặt một câu tiếng Anh với một từ.",
      "en": "Write the Vietnamese meaning of 3 words: absolute zero, triple point, thermocouple; write one English sentence with one of them."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Nóng, lạnh theo cảm giác có đúng không? (6 phút)",
     "en": "Activity 1. Warm-up: is hot or cold by touch reliable? (6 min)"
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
     "vi": "Tạo hứng thú; nêu vấn đề “làm thế nào nhận biết sự truyền nhiệt năng giữa các vật”; làm quen từ temperature, thermometer, kelvin.",
     "en": "Get interested; raise the question of how we can tell that heat passes between objects; meet the words temperature, thermometer, kelvin."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; tình huống rửa tay nước nóng – lạnh; câu hỏi mở đầu SGK tr.15; trò chơi ô chữ 6 hàng, từ khoá KELVIN.",
     "en": "Objectives, digital skills and AI; washing hands in hot and cold water; the opening question on p. 15; a 6-row crossword with the keyword KELVIN."
    },
    "sanPham": {
     "vi": "Bảng chiều truyền nhiệt (tay → nước, nước → tay) của các cặp; câu trả lời dự đoán cho câu hỏi mở đầu; từ khoá KELVIN.",
     "en": "Each pair's heat-flow table (hand → water, water → hand); predicted answers to the opening question; the keyword KELVIN."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu mục tiêu bài (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4, 4 phút). Slide 5: giao cặp đôi điền mũi tên chiều truyền nhiệt khi rửa tay nước lạnh, nước nóng (1 phút), nêu câu hỏi mở đầu SGK tr.15. Slide 6: chia 4 đội chơi ô chữ (3 phút; tiếng Anh 2 điểm, tiếng Việt 1 điểm).",
      "en": "T greets the class and introduces the lesson objectives (slides 1–3, 3 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). Slide 5: T asks pairs to draw arrows showing the direction of heat transfer when we wash our hands in cold and in hot water (1 minute) and asks the opening question on p.15 of the textbook. Slide 6: T divides the class into 4 teams for the crossword (3 minutes; an answer in English scores 2 points, in Vietnamese 1 point).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 3: temperature, temperature scales and thermometers.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 3: Nhiệt độ. Thang nhiệt độ – nhiệt kế."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "When you wash your hands in cold water, which way does thermal energy flow?",
        "Khi rửa tay bằng nước lạnh, năng lượng nhiệt truyền theo chiều nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp, điền bảng; các đội chọn hàng, nghe gợi ý tiếng Anh, trả lời và đánh vần từ.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they discuss in pairs and complete the table; the teams choose a row, listen to the English clue, answer and spell the word.",
      "noi": [
       [
        "Listen and repeat: thermometer, thermocouple, Celsius.",
        "Nghe và nhắc lại: thermometer, thermocouple, Celsius."
       ],
       [
        "Draw an arrow: from your hand to the water, or from the water to your hand?",
        "Vẽ mũi tên: từ tay sang nước hay từ nước sang tay?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số cặp trình bày bảng; đội đoán được từ khoá KELVIN được thưởng điểm.",
      "en": "Some pairs present their tables; the team that guesses the keyword KELVIN gets bonus points.",
      "noi": [
       [
        "Which pair would like to show us the table?",
        "Cặp nào muốn trình bày bảng?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi nhận các dự đoán, chưa chốt; dẫn vào mục I: “Năng lượng nhiệt truyền theo chiều nào?”.",
      "en": "T notes the guesses without giving the answer yet and leads into Part I: “Which way does thermal energy flow?”.",
      "noi": [
       [
        "Which way does thermal energy flow? Let's find out with an experiment.",
        "Năng lượng nhiệt truyền theo chiều nào? Cùng tìm hiểu bằng thí nghiệm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thí nghiệm về chiều truyền năng lượng nhiệt (18 phút)",
     "en": "Activity 2.1. An experiment on the direction of heat transfer (18 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), guided questioning, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thực hiện thí nghiệm đơn giản và thảo luận để rút ra: chênh lệch nhiệt độ cho biết chiều truyền năng lượng nhiệt; ở cùng nhiệt độ không có sự truyền nhiệt (cân bằng nhiệt). Tổ chức dữ liệu truyền nhiệt giữa hai vật vào bảng tính có cấu trúc, vẽ biểu đồ để phân tích quy luật cân bằng nhiệt (1.3.NC1b).",
     "en": "Do a simple experiment and discuss it to conclude: the temperature difference shows the direction of heat flow; at the same temperature no heat flows (thermal equilibrium). Organise heat-transfer data in a structured spreadsheet and draw a chart to study thermal equilibrium (1.3.NC1b)."
    },
    "noiDung": {
     "vi": "Hoạt động SGK tr.15 (cốc nhôm trong bình cách nhiệt, câu 1, 2); thực hành bổ sung hai cốc nước (số liệu tham khảo); kết luận; Câu hỏi SGK tr.16 (nội năng và chiều truyền nhiệt); mô phỏng PhET “Energy Forms and Changes” và video trộn nước nóng – lạnh qua camera hồng ngoại (phần thêm). Nhập bảng thời gian – nhiệt độ (số đo của nhóm hoặc số liệu minh hoạ), cột chênh lệch =B2-C2, biểu đồ đường.",
     "en": "Textbook activity p. 15 (aluminium cup in an insulated container, questions 1 and 2); the extra two-cup practical (sample data); conclusion; question p. 16 (internal energy and heat flow); the PhET simulation and the infrared video (extension). Enter a time–temperature table (group readings or sample data), a difference column =B2-C2, a line chart."
    },
    "sanPham": {
     "vi": "Bảng số đo t₁, t₂ theo thời gian của nhóm; câu trả lời câu 1, 2 tr.15 và câu hỏi tr.16 (ví dụ đinh sắt – xô nước); kết luận ghi vở. Tệp bảng tính có tên cột, đơn vị, biểu đồ; nhận xét: chênh lệch giảm dần về 0.",
     "en": "Each group's table of t₁ and t₂ over time; answers to questions 1 and 2 on p. 15 and the question on p. 16 (the nail and the bucket); the conclusion in notebooks. A spreadsheet with column names, units and a chart; the comment that the difference falls towards 0."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát dụng cụ, giao nhóm 4–5 bạn làm Hoạt động SGK tr.15, ghi t₁, t₂ mỗi phút (slide 7, 7 phút); chiếu kết quả tham khảo hai cốc, giao câu a, b và câu trắc nghiệm (slide 8); slide 9: giao Câu hỏi SGK tr.16. Slide 10 (phần thêm, có mạng): yêu cầu dự đoán trước khi chạy mô phỏng và xem video. Câu lệnh: “Be careful with hot water.” GV chiếu bảng mẫu, giao nhóm nhập số đo vào bảng tính và chèn biểu đồ đường (slide 11, 6 phút).",
      "en": "T hands out the equipment and asks groups of 4–5 to do the activity on p.15, recording t₁ and t₂ every minute (slide 7, 7 minutes); T shows the reference results for the two cups and gives questions a and b and the multiple-choice question (slide 8); slide 9: T gives the question on p.16. Slide 10 (optional, with Internet): Ss make a prediction before T runs the simulation and plays the video. Instruction: “Be careful with hot water.” T shows the sample table and asks groups to enter their readings in a spreadsheet and insert a line chart (slide 11, 6 minutes).",
      "noi": [
       [
        "Work in groups. Record the two temperatures every minute.",
        "Làm việc nhóm. Ghi hai nhiệt độ sau mỗi phút."
       ],
       [
        "Be careful with hot water.",
        "Cẩn thận với nước nóng."
       ],
       [
        "Enter your readings in the spreadsheet and insert a line chart.",
        "Nhập số đo vào bảng tính và chèn biểu đồ đường."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo và ghi nhiệt độ, thảo luận câu hỏi; quan sát hình đinh sắt – xô nước; quan sát nhiệt kế trong mô phỏng và màu trên camera hồng ngoại. Nhóm nhập dữ liệu, gõ công thức, chèn biểu đồ; nhóm không có máy vẽ trên giấy kẻ ô.",
      "en": "Groups measure and record the temperatures and discuss the questions; Ss look at the picture of the iron nail and the bucket of water; they watch the thermometers in the simulation and the colours on the infrared camera. Groups enter the data, type the formulas and insert the chart; groups without a device draw the graph on squared paper.",
      "noi": [
       [
        "What happens to the two temperatures over time?",
        "Theo thời gian, hai nhiệt độ thay đổi thế nào?"
       ],
       [
        "Type the formula for the temperature difference.",
        "Gõ công thức tính chênh lệch nhiệt độ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 1–2 nhóm báo cáo số đo và trả lời câu 1, 2; cả lớp chọn đáp án câu trắc nghiệm; học sinh hô khi hai nhiệt kế mô phỏng bằng nhau. Một nhóm chiếu hoặc giơ biểu đồ, trả lời: “What will the difference be at thermal equilibrium?”.",
      "en": "Representatives of 1–2 groups report their readings and answer questions 1 and 2; the whole class chooses the answer to the multiple-choice question; Ss call out when the two thermometers in the simulation show the same reading. One group shows its chart and answers: “What will the difference be at thermal equilibrium?”.",
      "noi": [
       [
        "Tell me when the two thermometers show the same temperature.",
        "Khi hai nhiệt kế chỉ cùng một nhiệt độ thì các em báo nhé."
       ],
       [
        "What will the difference be at thermal equilibrium?",
        "Khi cân bằng nhiệt, chênh lệch nhiệt độ sẽ bằng bao nhiêu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: năng lượng nhiệt tự truyền từ vật nhiệt độ cao sang vật nhiệt độ thấp; cùng nhiệt độ thì cân bằng nhiệt, không truyền nhiệt; chiều truyền nhiệt do nhiệt độ quyết định, không do nội năng. Sửa quan niệm “truyền lạnh”. GV chốt: hai đường tiến lại gần nhau, chênh lệch nhiệt độ giảm dần → hệ tiến tới cân bằng nhiệt; nhiệt độ thay đổi nhanh khi chênh lệch lớn. Bước 2 có thể giao về nhà.",
      "en": "T concludes: thermal energy flows by itself from the object at the higher temperature to the object at the lower temperature; at the same temperature the objects are in thermal equilibrium and there is no heat transfer; the direction of heat transfer depends on temperature, not on internal energy. T corrects the idea that “cold is transferred”. T concludes: the two lines get closer and the temperature difference decreases → the system approaches thermal equilibrium; the temperature changes quickly when the difference is large. Step 2 can be given as homework.",
      "noi": [
       [
        "Thermal energy flows from a higher temperature to a lower temperature.",
        "Năng lượng nhiệt truyền từ nơi nhiệt độ cao sang nơi nhiệt độ thấp."
       ],
       [
        "We never say “cold is transferred”.",
        "Không nói “truyền lạnh”."
       ],
       [
        "The two lines get closer. The system is approaching thermal equilibrium.",
        "Hai đường tiến lại gần nhau. Hệ đang tiến tới cân bằng nhiệt."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối (16 phút)",
     "en": "Activity 2.2. The Celsius and Kelvin scales and absolute zero (16 min)"
    },
    "slide": [
     12,
     17
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, guided questioning. Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Định nghĩa được độ chia 1 °C và 1 K dựa trên các điểm chuẩn; nêu được 1 K có độ lớn bằng 1 °C. Nêu được khái niệm nhiệt độ không tuyệt đối; chuyển đổi thành thạo giữa thang Celsius và Kelvin; tra cứu thông tin và dùng công cụ số để chuyển đổi (1.1.NC1b, 5.2.NC1b).",
     "en": "Define 1 °C and 1 K from the fixed points; state that 1 K is the same size as 1 °C. Describe absolute zero; convert fluently between Celsius and Kelvin; search for information and use a digital tool to convert (1.1.NC1b, 5.2.NC1b)."
    },
    "noiDung": {
     "vi": "Thang Celsius: 0 °C, 100 °C, 100 khoảng; thang Kelvin: 0 K, điểm ba của nước 273,16 K, 1 K = 1/273,16 khoảng cách hai mốc; Hoạt động SGK tr.17 câu 1. Nhiệt độ không tuyệt đối (Hoạt động tr.17 câu 2); công thức T = t + 273,15, ΔT = Δt (Hoạt động tr.17 câu 3, 4); Câu hỏi 1–3 SGK tr.18; (thêm) thang Fahrenheit; tra cứu từ khoá và bộ chuyển đổi bảng tính.",
     "en": "Celsius: 0 °C, 100 °C, 100 parts; Kelvin: 0 K, the triple point of water 273.16 K, 1 K = 1/273.16 of the interval; activity p. 17, question 1. Absolute zero (activity p. 17, question 2); T = t + 273.15 and ΔT = Δt (questions 3, 4); questions 1–3 on p. 18; (extension) the Fahrenheit scale; keyword search and a spreadsheet converter."
    },
    "sanPham": {
     "vi": "Câu 1 phiếu học tập; câu trả lời Hoạt động tr.17 câu 1 (thang Kelvin, 0 K = −273,15 °C). Câu 2–4 phiếu học tập; lời giải Câu hỏi 1, 2 tr.18 (543,15 K; 3,15 K; 773,15 K; −273,15 °C; 226,85 °C; 726,85 °C; giảm 100 K); bộ chuyển đổi °C ↔ K và hai nguồn tra cứu.",
     "en": "Worksheet question 1; the answer to activity p. 17, question 1 (Kelvin, 0 K = −273.15 °C). Worksheet questions 2–4; answers to questions 1 and 2 on p. 18; a °C ↔ K converter and two sources."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cặp đôi đọc SGK, hoàn thành câu 1 phiếu học tập cho thang Celsius (slide 12) và thang Kelvin (slide 13), mỗi phần 4 phút. GV giao câu 2, 3 phiếu học tập và câu trắc nghiệm (slide 14); giao Hoạt động tr.17 câu 3, 4 và Câu hỏi 1, 2 tr.18 (slide 15, 6 phút); slide 16 (phần thêm) chỉ dạy nếu còn thời gian; slide 17: cặp đôi một bạn tra cứu, một bạn làm bảng tính (5 phút).",
      "en": "T asks pairs to read the textbook and complete question 1 of the worksheet for the Celsius scale (slide 12) and the Kelvin scale (slide 13), 4 minutes for each part. T gives questions 2 and 3 of the worksheet and the multiple-choice question (slide 14); T gives questions 3 and 4 of the activity on p.17 and questions 1 and 2 on p.18 (slide 15, 6 minutes); slide 16 (optional) is taught only if there is time; slide 17: in pairs, one student searches and the other builds the spreadsheet (5 minutes).",
      "noi": [
       [
        "Work in pairs. What are the two fixed points of the Celsius scale?",
        "Làm việc theo cặp. Hai mốc của thang Celsius là gì?"
       ],
       [
        "To convert degrees Celsius to kelvin, add two hundred and seventy-three point one five.",
        "Muốn đổi độ C sang kelvin, cộng thêm 273,15."
       ],
       [
        "One of you searches, the other builds the converter in the spreadsheet.",
        "Một bạn tra cứu, một bạn làm bộ chuyển đổi trong bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK, thảo luận cặp, điền phiếu; luyện đọc “minus five degrees Celsius”, “kelvin”. Học sinh tính bằng máy tính cầm tay, đối chiếu bảng; tra cứu với từ khoá có ngoặc kép, gõ công thức =A2+273.15 và kéo xuống.",
      "en": "Ss read the textbook, discuss in pairs and complete the worksheet; they practise saying “minus five degrees Celsius” and “kelvin”. Ss calculate with a calculator and check against the table; they search with keywords in quotation marks, type the formula =A2+273.15 and fill it down.",
      "noi": [
       [
        "Say it after me: minus five degrees Celsius; two hundred and seventy-three kelvin.",
        "Nói theo thầy/cô: âm năm độ C; hai trăm bảy mươi ba kelvin."
       ],
       [
        "Type the formula and drag it down.",
        "Gõ công thức rồi kéo xuống."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai cặp trình bày hai mốc và cách chia độ của mỗi thang. Học sinh lên bảng giải Câu hỏi 1; các cặp đọc kết quả bộ chuyển đổi và nêu hai nguồn đã dùng.",
      "en": "Two pairs present the fixed points and the divisions of each scale. A student solves question 1 on the board; pairs read out the results of their converter and name the two sources they used.",
      "noi": [
       [
        "How is one degree Celsius defined?",
        "Một độ C được định nghĩa thế nào?"
       ],
       [
        "Read your answer aloud in English, please.",
        "Em đọc to đáp số bằng tiếng Anh nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa 1 °C, 1 K; nhấn mạnh điểm ba của nước 273,16 K không ở áp suất tiêu chuẩn, viết K không có dấu độ. Học sinh ghi vở. GV chốt: ở 0 K động năng chuyển động nhiệt bằng 0, thế năng tối thiểu; T (K) = t (°C) + 273,15; ΔT = Δt; ưu điểm thang Kelvin (không âm, đơn vị SI).",
      "en": "T finalises the definitions of 1 °C and 1 K and stresses that the triple point of water, 273.16 K, is not at standard pressure, and that K is written without a degree sign. Ss take notes. T concludes: at 0 K the kinetic energy of thermal motion is zero and the potential energy is at a minimum; T (K) = t (°C) + 273.15; ΔT = Δt; the advantages of the Kelvin scale (no negative values, the SI unit).",
      "noi": [
       [
        "We write K without a degree sign, and we say “kelvin”, not “degrees kelvin”.",
        "Viết K không có dấu độ, đọc “kelvin” chứ không đọc “degrees kelvin”."
       ],
       [
        "Absolute zero, zero kelvin, is the lowest possible temperature.",
        "Độ không tuyệt đối, không kelvin, là nhiệt độ thấp nhất có thể."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tìm hiểu nhiệt kế (12 phút)",
     "en": "Activity 2.3. Thermometers (12 min)"
    },
    "slide": [
     18,
     19
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: trực quan (quan sát các loại nhiệt kế), đàm thoại gợi mở. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: visual (observing thermometers), guided questioning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được nguyên tắc đo nhiệt độ của một số loại nhiệt kế; đề xuất thiết kế đơn giản hệ thống AI cảnh báo rủi ro nhiệt độ (NLd); đánh giá vấn đề quyền riêng tư khi dùng camera nhiệt AI (NLb).",
     "en": "State how some thermometers work; suggest a simple AI temperature-warning system (NLd); judge privacy issues of AI thermal cameras (NLb)."
    },
    "noiDung": {
     "vi": "Bảng các loại nhiệt kế và tính chất dùng để đo; an toàn khi vỡ nhiệt kế thuỷ ngân; sơ đồ ba khối đầu vào – mô hình AI – đầu ra, con người kiểm tra; tình huống camera nhiệt ở sân bay, bệnh viện.",
     "en": "A table of thermometers and the property each uses; safety with mercury; a three-box diagram input – AI model – output with human checking; thermal cameras at airports and hospitals."
    },
    "sanPham": {
     "vi": "Tên một loại nhiệt kế ở nhà và nguyên tắc của nó; sơ đồ ba khối của nhóm; ý kiến về quyền riêng tư dữ liệu.",
     "en": "A thermometer at home and how it works; each group's three-box diagram; views on data privacy."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng nhiệt kế (slide 18, 5 phút), hỏi về nhiệt kế hồng ngoại ở cổng trường; slide 19: giao nhóm chọn tình huống cháy rừng tràm hoặc máy bơm quá nhiệt, vẽ sơ đồ ba khối (6 phút).",
      "en": "T shows the table of thermometers (slide 18, 5 minutes) and asks about the infrared thermometer at the school gate; slide 19: groups choose the melaleuca forest fire or the overheating pump situation and draw a three-block diagram (6 minutes).",
      "noi": [
       [
        "What kind of thermometer is used at the school gate?",
        "Ở cổng trường người ta dùng loại nhiệt kế nào?"
       ],
       [
        "Draw your system in three boxes: input, AI model, output.",
        "Vẽ hệ thống thành ba khối: đầu vào, mô hình AI, đầu ra."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh kể tên nhiệt kế; nhóm thảo luận cảm biến, ngưỡng cảnh báo, người nhận cảnh báo; thảo luận câu hỏi đạo đức.",
      "en": "Ss name types of thermometer; groups discuss the sensor, the alert threshold and who receives the alert; they discuss the ethics question.",
      "noi": [
       [
        "Who should receive the alert? Who makes the final decision?",
        "Ai nhận cảnh báo? Ai là người quyết định cuối cùng?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm trình bày sơ đồ; lớp nhận xét, bổ sung quy tắc bảo vệ dữ liệu.",
      "en": "One group presents its diagram; the class comments and adds rules for data protection.",
      "noi": [
       [
        "Can you add one rule to protect the data?",
        "Em bổ sung một quy tắc bảo vệ dữ liệu được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: nhiệt kế đo nhiệt độ qua đại lượng thay đổi theo nhiệt độ; hệ thống AI chỉ hỗ trợ, con người kiểm tra và quyết định; dữ liệu sức khoẻ cần được bảo vệ.",
      "en": "T concludes: a thermometer measures temperature through a quantity that changes with temperature; an AI system only supports people, who check and decide; health data must be protected.",
      "noi": [
       [
        "A thermometer uses a property that changes with temperature.",
        "Nhiệt kế dùng một tính chất thay đổi theo nhiệt độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (27 phút)",
     "en": "Activity 3. Practice (27 min)"
    },
    "slide": [
     20,
     22
    ],
    "tiet": 2,
    "phut": 27,
    "phuongPhap": {
     "vi": "Phương pháp: trực quan (quan sát các loại nhiệt kế), đàm thoại gợi mở. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: visual (observing thermometers), guided questioning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Củng cố chiều truyền nhiệt, cân bằng nhiệt, thang Kelvin, chuyển đổi nhiệt độ và cách chọn nhiệt kế.",
     "en": "Practise heat flow, thermal equilibrium, the Kelvin scale, converting temperatures and choosing a thermometer."
    },
    "noiDung": {
     "vi": "4 câu trắc nghiệm; 6 câu đúng/sai với bảng thang đo nhiệt kế; trò chơi hộp quà bí mật 6 hộp.",
     "en": "4 multiple-choice questions; 6 true/false statements with a thermometer-range table; a 6-box mystery game."
    },
    "sanPham": {
     "vi": "Đáp án: trắc nghiệm A, A, D, B; đúng/sai Đ, S, S, Đ, S, S; lời giải các hộp quà.",
     "en": "Answers: A, A, D, B; T, F, F, T, F, F; the mystery-box answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu từng câu (slide 20, 4 phút); phát thẻ Đúng/Sai (slide 21, 15 giây mỗi câu); chia đội chơi hộp quà (slide 22, 4 phút, mở khoảng 4 hộp).",
      "en": "T shows the questions one by one (slide 20, 4 minutes); T hands out TRUE/FALSE cards (slide 21, 15 seconds per statement); T divides the class into teams for the mystery-box game (slide 22, 4 minutes, about 4 boxes).",
      "noi": [
       [
        "Read the question and show me your answer with your fingers.",
        "Đọc câu hỏi và giơ ngón tay chọn đáp án."
       ],
       [
        "Each team chooses a box. Answer in English for two points.",
        "Mỗi đội chọn một hộp. Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh suy nghĩ cá nhân, giơ ngón tay hoặc giơ thẻ; các đội bàn 10 giây rồi trả lời.",
      "en": "Ss think individually and show their fingers or cards; the teams discuss for 10 seconds and then answer.",
      "noi": [
       [
        "You have ten seconds to discuss with your team.",
        "Các em có mười giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích đáp án; đội trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers; a team answering in English gets 2 points.",
      "noi": [
       [
        "Can you explain your answer?",
        "Em giải thích đáp án được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chữa các lỗi thường gặp: nhầm 1,8t + 32 là công thức đổi sang K; quên ΔT = Δt; chọn nhiệt kế ngoài thang đo.",
      "en": "T corrects common mistakes: thinking that 1.8t + 32 converts to kelvin; forgetting that ΔT = Δt; choosing a thermometer outside its measuring range.",
      "noi": [
       [
        "Remember: a change of one kelvin equals a change of one degree Celsius.",
        "Nhớ nhé: thay đổi một kelvin bằng thay đổi một độ C."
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
     23,
     27
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng ΔT = Δt vào tình huống thực tế (bản tin thời tiết, biến đổi nhiệt độ đột ngột). Hệ thống thuật ngữ và kiến thức của bài; giao sản phẩm số và sản phẩm AI về nhà.",
     "en": "Apply ΔT = Δt to real situations (a weather report, a sudden temperature change). Review the key words and ideas; set the digital and AI products for homework."
    },
    "noiDung": {
     "vi": "Vận dụng 1: chênh lệch ngày – đêm 7 °C = 7 K; Vận dụng 2: Spearfish 1943, tốc độ tăng nhiệt độ khoảng 0,23 K/s (bài vận dụng bổ sung). Trò chơi ghép 10 thẻ thuật ngữ; 4 ý ghi nhớ; quay lại tình huống rửa tay; nhiệm vụ về nhà; chuẩn bị Bài 4. Nhiệt dung riêng.",
     "en": "Application 1: a day–night difference of 7 °C = 7 K; application 2: Spearfish 1943, about 0.23 K/s (extra problems). A 10-card matching game; 4 key points; back to the warm-up; homework; prepare Lesson 4. Specific heat capacity."
    },
    "sanPham": {
     "vi": "Lời giải hai bài trong vở: 7 K; 27,2/120 ≈ 0,23 K/s. Các cặp thẻ ghép đúng; tóm tắt trong vở; bảng tính, bộ chuyển đổi, sơ đồ hệ thống AI hoàn chỉnh nộp buổi sau.",
     "en": "Both solutions in notebooks: 7 K; 27.2/120 ≈ 0.23 K/s. Correct card pairs; a summary in notebooks; the finished spreadsheet, converter and AI diagram for next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cá nhân giải hai bài (slide 23, 4 phút). GV tổ chức trò ghép thẻ để kiểm tra nhanh từ vựng (slide 24; 6 cặp temperature, thermal equilibrium, absolute zero, triple point, thermometer, thermocouple là từ khoá của bảng từ vựng slide 4), chiếu tổng kết (slide 25), giao nhiệm vụ về nhà (slide 26).",
      "en": "T asks Ss to solve the two problems individually (slide 23, 4 minutes). T runs the card-matching game as a quick vocabulary check (slide 24; the 6 pairs temperature, thermal equilibrium, absolute zero, triple point, thermometer and thermocouple are key words from the vocabulary list on slide 4), shows the summary (slide 25) and gives the homework (slide 26).",
      "noi": [
       [
        "Solve the two problems on your own. You have four minutes.",
        "Tự giải hai bài. Các em có bốn phút."
       ],
       [
        "Let's check the new words. Come to the board and match the cards.",
        "Cùng kiểm tra từ mới. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở, so sánh với bạn bên cạnh. Mỗi đội cử một bạn lên ghép thẻ; cả lớp đọc lại ý ghi nhớ.",
      "en": "Ss solve the problems in their notebooks and compare with a partner. Each team sends one student to match the cards; the whole class reads the key points again.",
      "noi": [
       [
        "Compare your answer with your partner.",
        "So sánh đáp số với bạn bên cạnh."
       ],
       [
        "Read the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng trình bày. Học sinh trả lời lại câu hỏi khởi động và câu hỏi mở đầu SGK tr.15.",
      "en": "Two Ss present their solutions on the board. Ss answer the warm-up question and the opening question on p.15 again.",
      "noi": [
       [
        "Who would like to come to the board?",
        "Em nào muốn lên bảng?"
       ],
       [
        "Now can you answer our first question?",
        "Bây giờ em trả lời được câu hỏi đầu giờ chưa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: tính chênh lệch nhiệt độ không cần cộng 273; phân biệt Δt (độ biến thiên nhiệt độ) với thời gian. GV nhận xét tiết học, khen đội thắng, nhắc nộp tệp trước buổi sau.",
      "en": "T concludes: to find a temperature difference we do not need to add 273; T distinguishes Δt (change in temperature) from time. T gives feedback on the lesson, praises the winning team and reminds Ss to hand in their files before the next lesson.",
      "noi": [
       [
        "For a temperature difference, kelvin and degrees Celsius give the same number.",
        "Với chênh lệch nhiệt độ, kelvin và độ C cho cùng một số."
       ],
       [
        "Well done, everyone. Please send me your files before the next lesson.",
        "Cả lớp làm tốt lắm. Gửi tệp cho thầy/cô trước buổi sau nhé."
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
    "vi": "Chương I. Vật lí nhiệt",
    "en": "Chapter I. Thermal physics"
   },
   "tieu": {
    "vi": "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế",
    "en": "Lesson 3. Temperature. Temperature scales – thermometers"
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
      "vi": "Thời lượng: 2 tiết · Tuần 3–4 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 3–4 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 3: temperature, temperature scales and thermometers.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 3: Nhiệt độ. Thang nhiệt độ – nhiệt kế."
    ],
    [
     "We will see which way heat flows, and learn the Celsius and Kelvin scales.",
     "Chúng ta tìm hiểu chiều truyền nhiệt, thang Celsius và thang Kelvin."
    ],
    [
     "By the end, you will change temperatures from one scale to the other quickly.",
     "Cuối bài, các em sẽ chuyển đổi nhiệt độ giữa hai thang thật nhanh."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 15, please.",
     "Các em mở sách trang 15."
    ],
    [
     "Work in your groups of four or five.",
     "Làm việc theo nhóm 4–5 bạn."
    ]
   ],
   "tu": [
    [
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ],
    [
     "temperature scale",
     "/ˈtemprətʃə skeɪl/",
     "thang nhiệt độ"
    ],
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 2 tiết (Phụ lục III: tuần 3, 4, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Sự truyền năng lượng nhiệt (hoạt động cốc nhôm SGK tr.15, thực hành hai cốc nước), góc thí nghiệm mô phỏng – video (slide 10, phần thêm), hoạt động dữ liệu 1.3.NC1b, II.1 Thang Celsius, II.2 Thang Kelvin (slide 4–13, gồm slide Từ vựng 4). Tiết 2: nhiệt độ không tuyệt đối, chuyển đổi nhiệt độ, hoạt động số 1.1/5.2, III. Nhiệt kế, hoạt động AI, luyện tập, vận dụng, củng cố, tổng kết (slide 14–26; slide 16 là phần thêm). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thực hành, luyện tập, vận dụng) và PPTVL 12 (phần nhiệt kế, câu hỏi trắc nghiệm, đúng/sai). Rà soát 13/12/2026: SGK Bài 3 ở tr.15–19; số trang, Bảng 3.1, Hình 3.1, Hình 3.3, “Vận dụng tr.20” trong PowerPoint KGV KHÔNG khớp SGK (có thể theo bộ sách khác) → đã đổi nhãn “SGK” cho khớp; phần không có trong ghi là thực hành/bài tập bổ sung."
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
       "vi": "**Kiến thức:** Nêu được: chênh lệch nhiệt độ giữa hai vật tiếp xúc cho biết chiều truyền năng lượng nhiệt; ở cùng nhiệt độ thì không có sự truyền năng lượng nhiệt.",
       "en": "**Knowledge:** State that the temperature difference between two objects in contact shows the direction of heat flow; at the same temperature, no heat flows."
      },
      {
       "vi": "**Kiến thức:** Định nghĩa được độ chia 1 °C (thang Celsius) và 1 K (thang Kelvin) dựa trên các điểm chuẩn; nêu được khái niệm nhiệt độ không tuyệt đối.",
       "en": "**Knowledge:** Define one degree Celsius and one kelvin from the fixed points; describe absolute zero."
      },
      {
       "vi": "**Kiến thức:** Chuyển đổi thành thạo nhiệt độ giữa thang Celsius và thang Kelvin.",
       "en": "**Knowledge:** Convert temperatures between the Celsius and Kelvin scales fluently."
      },
      {
       "vi": "**Năng lực:** Thực hiện thí nghiệm đơn giản và thảo luận để rút ra kết luận về sự truyền nhiệt.",
       "en": "**Skills:** Do a simple experiment and discuss it to draw conclusions about heat transfer."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động tìm tòi tài liệu; trung thực, cẩn thận khi ghi kết quả thí nghiệm.",
       "en": "**Attitudes:** Study hard and look for information; record experimental results honestly and carefully."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Sự truyền năng lượng nhiệt · II. Thang nhiệt độ (Celsius, Kelvin, chuyển đổi) · III. Nhiệt kế",
      "en": "Outline: I. Heat transfer · II. Temperature scales (Celsius, Kelvin, conversion) · III. Thermometers"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We learn which way heat flows between two objects.",
     "Ta học chiều truyền nhiệt giữa hai vật."
    ],
    [
     "Then we learn two temperature scales and how to convert between them.",
     "Rồi ta học hai thang nhiệt độ và cách chuyển đổi giữa chúng."
    ]
   ],
   "hoiGV": [
    [
     "Which temperature scale do we use every day in Viet Nam?",
     "Ở Việt Nam ta dùng thang nhiệt độ nào hằng ngày?",
     "The Celsius scale, °C (thang Celsius)."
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
     "absolute zero",
     "/ˈæbsəluːt ˈzɪərəʊ/",
     "nhiệt độ không tuyệt đối"
    ],
    [
     "convert",
     "/kənˈvɜːt/",
     "chuyển đổi"
    ],
    [
     "fixed point",
     "/fɪkst pɔɪnt/",
     "điểm chuẩn, mốc nhiệt độ"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực đặc thù – phẩm chất), chỉ rút gọn câu chữ."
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
         "vi": "Dùng kĩ thuật tìm kiếm để tra cứu thông tin về nhiệt độ không tuyệt đối và các điểm chuẩn của các thang nhiệt độ.",
         "en": "Use search skills to find information about absolute zero and the fixed points of temperature scales."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, ứng dụng tính toán) để chuyển đổi nhiệt độ giữa thang Celsius và Kelvin.",
         "en": "Use a digital tool (a spreadsheet or a calculator app) to convert temperatures between Celsius and Kelvin."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức dữ liệu về sự truyền nhiệt giữa hai vật vào bảng tính có cấu trúc để phân tích quy luật cân bằng nhiệt.",
         "en": "Organise data about heat transfer between two objects in a structured spreadsheet to study thermal equilibrium."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Đề xuất thiết kế đơn giản của hệ thống AI cảnh báo rủi ro nhiệt độ (cháy rừng, quá nhiệt máy móc) từ dữ liệu cảm biến và thuật toán ra quyết định.",
         "en": "Suggest a simple design for an AI system that warns about temperature risks (forest fires, overheating machines) from sensor data and a decision algorithm."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức AI (quyền riêng tư dữ liệu) khi dùng camera cảm biến nhiệt tích hợp AI ở nơi công cộng, trong y tế.",
         "en": "Judge AI ethics (data privacy) when AI thermal cameras are used in public places or in hospitals."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: tìm hiểu cấu trúc của một hệ thống giám sát nhiệt độ thông minh tích hợp AI và trách nhiệm của con người trong việc kiểm soát dữ liệu nhiệt độ môi trường.",
      "en": "AI goal: learn the structure of a smart AI temperature-monitoring system and the responsibility of people in controlling environmental temperature data."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will search for information, build a temperature converter and organise data.",
     "Các em sẽ tìm kiếm thông tin, làm bộ chuyển đổi nhiệt độ và sắp xếp dữ liệu."
    ],
    [
     "Finally, we will design a simple AI warning system and talk about privacy.",
     "Cuối cùng, ta thiết kế một hệ thống AI cảnh báo đơn giản và bàn về quyền riêng tư."
    ]
   ],
   "hoiGV": [
    [
     "Where do we see AI and temperature together in real life?",
     "Trong thực tế, ở đâu có AI gắn với nhiệt độ?",
     "Smart air conditioners, fire warnings, thermal cameras (điều hoà thông minh, cảnh báo cháy, camera nhiệt)."
    ]
   ],
   "tu": [
    [
     "warning system",
     "/ˈwɔːnɪŋ ˈsɪstəm/",
     "hệ thống cảnh báo"
    ],
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
    ],
    [
     "thermal camera",
     "/ˈθɜːml ˈkæmərə/",
     "camera cảm biến nhiệt"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 10 (mô phỏng), slide 11 (1.3.NC1b), slide 17 (1.1.NC1b, 5.2.NC1b), slide 19 (NLd, NLb)."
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
        "temperature",
        "nhiệt độ",
        "Temperature determines the direction of net thermal energy transfer between two objects in thermal contact."
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt",
        "Two objects are in thermal equilibrium when they are at the same temperature, so there is no net transfer of thermal energy between them."
       ],
       [
        "temperature scale",
        "thang nhiệt độ",
        "The Celsius scale and the Kelvin scale are two widely used temperature scales in scientific measurements."
       ],
       [
        "absolute zero",
        "độ không tuyệt đối",
        "The lowest possible temperature is zero kelvin on the thermodynamic temperature scale, and this is known as absolute zero."
       ],
       [
        "Celsius scale",
        "thang nhiệt độ Celsius",
        "The Celsius scale was originally defined by the freezing and boiling points of pure water at standard pressure."
       ],
       [
        "Kelvin scale",
        "thang nhiệt độ Kelvin",
        "The Kelvin scale is the standard temperature scale used in thermodynamics; its unit is the kelvin (K)."
       ],
       [
        "triple point",
        "điểm ba",
        "The triple point of water is a specific condition where all three phases of water exist simultaneously in equilibrium."
       ],
       [
        "thermometer",
        "nhiệt kế",
        "A thermometer is a device designed to measure temperature accurately."
       ],
       [
        "thermal expansion",
        "sự nở vì nhiệt",
        "Many conventional thermometers use the thermal expansion of a liquid to indicate temperature changes."
       ],
       [
        "thermocouple",
        "cặp nhiệt điện",
        "The e.m.f. of a thermocouple depends on the temperature difference between its two junctions."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Năng lượng nhiệt truyền từ vật nóng hơn sang vật lạnh hơn cho đến khi hai vật cân bằng nhiệt.”",
       "en": "Useful language: “Thermal energy is transferred from the hotter object to the colder object until they reach thermal equilibrium.”"
      },
      {
       "vi": "Mẫu câu: “Muốn đổi độ C sang kelvin, ta cộng thêm 273,15: T = t + 273,15.”",
       "en": "Useful language: “To convert degrees Celsius to kelvin, we add 273.15: T equals t plus 273.15.”"
      },
      {
       "vi": "Mẫu câu: “Nhiệt độ phòng khoảng hai mươi lăm độ C, tức khoảng hai trăm chín mươi tám kelvin.”",
       "en": "Useful language: “Room temperature is about twenty-five degrees Celsius, or about two hundred and ninety-eight kelvin.”"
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
     "Listen and repeat: thermometer, thermocouple, Celsius, equilibrium.",
     "Nghe và nhắc lại: thermometer, thermocouple, Celsius, equilibrium."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “điểm ba”?",
     "Từ nào có nghĩa là “điểm ba”?",
     "Triple point."
    ],
    [
     "Do we say “degrees kelvin”?",
     "Ta có nói “degrees kelvin” không?",
     "No. We say “kelvin” without “degrees” (không dùng “độ” với kelvin)."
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
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ],
    [
     "thermocouple",
     "/ˈθɜːməʊkʌpl/",
     "cặp nhiệt điện"
    ],
    [
     "Celsius",
     "/ˈselsiəs/",
     "Celsius (độ C)"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "cân bằng"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (thermometer, thermocouple, Celsius); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết (cả tiết 2); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 24). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.3 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu dịch “absolute zero” là “độ không tuyệt đối”, SGK và các slide của bài dùng “nhiệt độ không tuyệt đối” – hai cách gọi đều dùng được. Câu ví dụ thang Celsius thêm “at standard pressure” cho chính xác; “e.m.f.” (suất điện động) của cặp nhiệt điện chỉ cần hiểu là “điện áp sinh ra”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Nóng, lạnh theo cảm giác có đúng không?",
    "en": "Period 1 · Activity 1. Warm-up: is hot or cold by touch reliable?"
   },
   "tieu": {
    "vi": "Rửa tay dưới vòi nước nóng – lạnh",
    "en": "Washing your hands under a hot and cold tap"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhờ điều chỉnh vòi nước, khi rửa tay ta cảm nhận được nước nóng hoặc lạnh. Thân nhiệt của tay khoảng 36 °C.",
      "en": "By turning the tap, we can feel hot or cold water on our hands. Our hands are at about 36 °C."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Năng lượng nhiệt đã truyền như thế nào giữa tay ta và nước trong mỗi trường hợp?",
      "en": "**Question:** Which way does heat flow between your hands and the water in each case?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nước lạnh",
        "en": "Cold water"
       },
       {
        "vi": "Nước nóng",
        "en": "Hot water"
       }
      ],
      "hang": [
       [
        {
         "vi": "? → ?",
         "en": "? → ?"
        },
        {
         "vi": "? → ?",
         "en": "? → ?"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "When you wash your hands, you can choose hot or cold water.",
     "Khi rửa tay, các em có thể chọn nước nóng hoặc lạnh."
    ],
    [
     "With cold water your hands feel cold. With hot water they feel warm.",
     "Với nước lạnh, tay thấy lạnh. Với nước nóng, tay thấy ấm."
    ],
    [
     "Which way does the heat go in each case?",
     "Nhiệt truyền theo chiều nào trong mỗi trường hợp?"
    ]
   ],
   "hoiGV": [
    [
     "With cold water, does heat go from your hand to the water, or from the water to your hand?",
     "Với nước lạnh, nhiệt truyền từ tay sang nước hay từ nước sang tay?",
     "From the hand to the water, so the hand feels cold (từ tay sang nước)."
    ],
    [
     "With hot water?",
     "Với nước nóng thì sao?",
     "From the water to the hand, so it feels warm (từ nước sang tay)."
    ],
    [
     "Textbook opening question (p. 15): how can we tell that thermal energy is passing from one object to another?",
     "Câu hỏi mở đầu SGK (tr.15): làm thế nào để nhận biết được sự truyền nhiệt năng giữa các vật?",
     "By a change of temperature: the hotter object cools down and the colder object warms up; we measure it with thermometers (dựa vào sự thay đổi nhiệt độ của các vật, đo bằng nhiệt kế)."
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
     "tap",
     "/tæp/",
     "vòi nước"
    ],
    [
     "heat flow",
     "/hiːt fləʊ/",
     "dòng nhiệt, chiều truyền nhiệt"
    ],
    [
     "warm",
     "/wɔːm/",
     "ấm"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Khởi động – rửa tay” (ví dụ của PowerPoint, không phải hình SGK); câu hỏi GV thứ 3 là câu hỏi mở đầu SGK tr.15. Gợi ý: nước lạnh → nhiệt từ tay sang nước; nước nóng → nhiệt từ nước sang tay. Học sinh điền mũi tên vào bảng (tay → nước, nước → tay). Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) trong tiết 1; bù bằng slide Năng lực số & AI (slide 3) 2 → 1 phút và ô chữ (slide 6) 4 → 3 phút – tiết 1 còn 44 phút. Tiết 2 trước đây 46 phút: trò hộp quà (slide 22) 5 → 4 phút, nay 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Nóng, lạnh theo cảm giác có đúng không?",
    "en": "Period 1 · Activity 1. Warm-up: is hot or cold by touch reliable?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "KELVIN",
      "hang": [
       {
        "dap": "KINETIC",
        "vt": 0,
        "goiY": {
         "vi": "Động năng tiếng Anh là ___ energy (7 chữ cái).",
         "en": "The energy of motion: ___ energy (7 letters)."
        }
       },
       {
        "dap": "FEVER",
        "vt": 1,
        "goiY": {
         "vi": "Khi bị ___ (sốt), thân nhiệt cao hơn khoảng 37 °C.",
         "en": "When you have a ___, your body temperature is above about 37 °C."
        }
       },
       {
        "dap": "CELSIUS",
        "vt": 2,
        "goiY": {
         "vi": "Thang nhiệt độ ta dùng hằng ngày, đơn vị °C.",
         "en": "The temperature scale we use every day, unit °C."
        }
       },
       {
        "dap": "VOLUME",
        "vt": 0,
        "goiY": {
         "vi": "Thể tích – nội năng phụ thuộc nhiệt độ và đại lượng này (Bài 2).",
         "en": "Internal energy depends on temperature and this quantity (Lesson 2)."
        }
       },
       {
        "dap": "ICE",
        "vt": 0,
        "goiY": {
         "vi": "Nước đá; nước đá tinh khiết đang tan ở 0 °C.",
         "en": "Frozen water; pure melting ___ is at 0 °C."
        }
       },
       {
        "dap": "SENSOR",
        "vt": 2,
        "goiY": {
         "vi": "Cảm biến – bộ phận đo nhiệt độ của nhiệt kế điện tử.",
         "en": "The part of an electronic thermometer that detects temperature."
        }
       }
      ],
      "loiKet": {
       "vi": "KELVIN – đơn vị nhiệt độ trong hệ SI, mang tên nhà vật lí Kelvin!",
       "en": "KELVIN – the SI unit of temperature, named after the physicist Lord Kelvin!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. Six rows, one secret keyword.",
     "Chơi ô chữ nhé. Sáu hàng ngang, một từ khoá bí mật."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "KELVIN – the SI unit of temperature (đơn vị nhiệt độ SI)."
    ]
   ],
   "lenh": [
    [
     "Team two, choose a row.",
     "Đội hai chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "kelvin",
     "/ˈkelvɪn/",
     "ken-vin (K)"
    ],
    [
     "fever",
     "/ˈfiːvə(r)/",
     "sốt"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài. Hàng VOLUME, KINETIC ôn Bài 2; từ khoá dẫn vào thang Kelvin. Rà soát theo tài liệu tập huấn (13/12/2026): giảm 4 → 3 phút – làm 3–4 hàng rồi mở từ khoá."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm về chiều truyền năng lượng nhiệt",
    "en": "Period 1 · Activity 2.1. An experiment on the direction of heat transfer"
   },
   "tieu": {
    "vi": "I. Sự truyền năng lượng nhiệt – hoạt động (SGK tr.15)",
    "en": "I. Heat transfer – activity (textbook p. 15)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai03/coc-nhom.svg",
        "w": 800,
        "h": 380,
        "alt": "Cốc nhôm chứa khoảng 200 mL nước khoảng 30 °C đặt trong bình cách nhiệt chứa khoảng 500 mL nước khoảng 60 °C; hai nhiệt kế đo t₁ (nước nóng) và t₂ (nước trong cốc); mũi tên nhiệt truyền từ nước nóng vào cốc",
        "chu": {
         "vi": "Hoạt động SGK tr.15: cốc nhôm trong bình cách nhiệt (vẽ minh hoạ).",
         "en": "Textbook activity, p. 15: an aluminium cup in an insulated container (drawing)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đổ khoảng 500 mL nước nóng (khoảng 60 °C) vào bình cách nhiệt; đặt cốc nhôm chứa khoảng 200 mL nước (khoảng 30 °C) vào bình.",
          "en": "Pour about 500 mL of hot water (about 60 °C) into an insulated container; put in an aluminium cup with about 200 mL of water (about 30 °C)."
         },
         {
          "vi": "Cứ khoảng 1 phút đọc nhiệt độ t₁ (nước nóng) và t₂ (nước trong cốc) cho đến khi hai số đo bằng nhau.",
          "en": "About every minute, read t₁ (hot water) and t₂ (water in the cup) until the two readings are equal."
         }
        ]
       },
       {
        "p": {
         "vi": "**Câu 1:** Dựa vào đâu để biết nhiệt năng đã truyền vào cốc nhôm? **Câu 2:** Dựa vào đâu để biết sự truyền nhiệt đã kết thúc?",
         "en": "**Question 1:** How do we know that thermal energy has passed into the aluminium cup? **Question 2:** How do we know that the heat transfer has finished?"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The hot water is outside, the cooler water is in the aluminium cup.",
     "Nước nóng ở ngoài, nước nguội hơn ở trong cốc nhôm."
    ],
    [
     "Watch the two thermometers every minute.",
     "Theo dõi hai nhiệt kế sau mỗi phút."
    ],
    [
     "When the two readings are the same, the heat transfer stops.",
     "Khi hai số đo bằng nhau, sự truyền nhiệt dừng lại."
    ]
   ],
   "hoiGV": [
    [
     "Question 1: how do we know heat goes into the cup?",
     "Câu 1: dựa vào đâu biết nhiệt truyền vào cốc?",
     "t₂ rises while t₁ falls (nhiệt độ nước trong cốc tăng, nước nóng giảm)."
    ],
    [
     "Question 2: how do we know the transfer has finished?",
     "Câu 2: dựa vào đâu biết sự truyền nhiệt đã kết thúc?",
     "t₁ = t₂ and the readings stop changing (hai nhiệt độ bằng nhau và không đổi nữa)."
    ],
    [
     "Why do we use an insulated container and an aluminium cup?",
     "Vì sao dùng bình cách nhiệt và cốc nhôm?",
     "The container keeps heat from escaping to the air; aluminium conducts heat well (bình hạn chế mất nhiệt ra ngoài; nhôm dẫn nhiệt tốt)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, collect the cups and thermometers.",
     "Nhóm trưởng nhận cốc và nhiệt kế."
    ],
    [
     "Be careful with hot water.",
     "Cẩn thận với nước nóng."
    ]
   ],
   "tu": [
    [
     "aluminium cup",
     "/ˌæljəˈmɪniəm kʌp/",
     "cốc nhôm"
    ],
    [
     "insulated container",
     "/ˈɪnsjuleɪtɪd kənˈteɪnə(r)/",
     "bình cách nhiệt"
    ],
    [
     "in contact",
     "/ɪn ˈkɒntækt/",
     "tiếp xúc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Hoạt động SGK tr.15 (cốc nhôm khoảng 200 mL nước khoảng 30 °C trong bình cách nhiệt chứa khoảng 500 mL nước khoảng 60 °C; 2 câu hỏi). Hình vẽ minh hoạ, thầy đối chiếu hình SGK. An toàn: nước nóng khoảng 60 °C, không dùng nước sôi. Nếu không đủ nhiệt kế, giáo viên làm biểu diễn và đọc số cho cả lớp; có thể ghi số đo mỗi phút để dùng ở hoạt động bảng tính (slide 11)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm về chiều truyền năng lượng nhiệt",
    "en": "Period 1 · Activity 2.1. An experiment on the direction of heat transfer"
   },
   "tieu": {
    "vi": "Thực hành bổ sung: hai cốc nước – kết quả tham khảo",
    "en": "Extra practical: two cups of water – sample results"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cốc thuỷ tinh (2) đặt trong cốc kim loại (1). **Bước 1:** hai cốc cùng nước từ một bình. **Bước 2:** cốc (2) thay bằng nước nóng. Đo nhiệt độ lúc đầu và sau 2 phút.",
      "en": "Glass cup (2) stands in metal cup (1). **Step 1:** both cups hold water from the same jug. **Step 2:** cup (2) gets hot water. Measure at the start and after 2 minutes."
     }
    },
    {
     "hinh": "vl12-bai03/hai-coc.svg",
     "w": 800,
     "h": 360,
     "alt": "Cốc thuỷ tinh (2) chứa nước nóng đặt trong cốc kim loại (1) chứa nước ở nhiệt độ phòng, mỗi cốc có một nhiệt kế; mũi tên nhiệt truyền từ cốc (2) sang cốc (1)",
     "chu": {
      "vi": "Cốc kim loại (1), cốc thuỷ tinh (2), hai nhiệt kế (theo PowerPoint KGV).",
      "en": "Metal cup (1), glass cup (2), two thermometers (from the KGV PowerPoint)."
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
        "vi": "Ban đầu – cốc (1)",
        "en": "Start – cup (1)"
       },
       {
        "vi": "Ban đầu – cốc (2)",
        "en": "Start – cup (2)"
       },
       {
        "vi": "Sau 2 phút – cốc (1)",
        "en": "After 2 min – cup (1)"
       },
       {
        "vi": "Sau 2 phút – cốc (2)",
        "en": "After 2 min – cup (2)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bước 1",
         "en": "Step 1"
        },
        {
         "vi": "22,5 °C",
         "en": "22.5 °C"
        },
        {
         "vi": "22,5 °C",
         "en": "22.5 °C"
        },
        {
         "vi": "22,5 °C",
         "en": "22.5 °C"
        },
        {
         "vi": "22,5 °C",
         "en": "22.5 °C"
        }
       ],
       [
        {
         "vi": "Bước 2",
         "en": "Step 2"
        },
        {
         "vi": "22,5 °C",
         "en": "22.5 °C"
        },
        {
         "vi": "42,6 °C",
         "en": "42.6 °C"
        },
        {
         "vi": "24,5 °C",
         "en": "24.5 °C"
        },
        {
         "vi": "36,5 °C",
         "en": "36.5 °C"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Câu a:** Ở bước 1, dựa vào đâu để suy ra không có sự truyền năng lượng nhiệt? → Nhiệt độ hai cốc bằng nhau và không đổi sau 2 phút.",
       "en": "**Question a:** In step 1, how do we know no heat flowed? → The two cups had the same temperature, and it did not change after 2 minutes."
      },
      {
       "vi": "**Câu b:** Ở bước 2, dựa vào đâu để suy ra có sự truyền năng lượng nhiệt? → Cốc (2) giảm từ 42,6 °C xuống 36,5 °C, cốc (1) tăng từ 22,5 °C lên 24,5 °C: năng lượng nhiệt truyền từ cốc nóng sang cốc lạnh.",
       "en": "**Question b:** In step 2, how do we know heat flowed? → Cup (2) fell from 42.6 °C to 36.5 °C and cup (1) rose from 22.5 °C to 24.5 °C: heat flowed from the hot cup to the cold cup."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở bước 2, sau 2 phút nhiệt độ hai cốc vẫn khác nhau. Nếu để lâu hơn nữa thì",
       "en": "In step 2, after 2 minutes the two temperatures are still different. If we wait much longer,"
      },
      "chon": [
       {
        "vi": "cốc (1) sẽ nóng hơn cốc (2).",
        "en": "cup (1) will become hotter than cup (2)."
       },
       {
        "vi": "nhiệt độ hai cốc tiến tới bằng nhau, rồi không còn truyền nhiệt giữa chúng.",
        "en": "the two temperatures will become equal, and then no more heat will flow between them."
       },
       {
        "vi": "nhiệt độ hai cốc không thay đổi nữa ngay lập tức.",
        "en": "the temperatures will stop changing at once."
       },
       {
        "vi": "nước trong cốc (2) sẽ sôi.",
        "en": "the water in cup (2) will boil."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Nhiệt truyền đến khi hai vật cùng nhiệt độ (cân bằng nhiệt).",
       "en": "Heat flows until both objects reach the same temperature (thermal equilibrium)."
      }
     }
    }
   ],
   "giang": [
    [
     "In step one, the temperatures are equal and do not change. No heat flows.",
     "Ở bước một, nhiệt độ bằng nhau và không đổi. Không có truyền nhiệt."
    ],
    [
     "In step two, the hot water cools down and the cool water warms up.",
     "Ở bước hai, nước nóng nguội đi, nước lạnh ấm lên."
    ],
    [
     "So heat flows from the hotter object to the colder object.",
     "Vậy nhiệt truyền từ vật nóng hơn sang vật lạnh hơn."
    ]
   ],
   "hoiGV": [
    [
     "Cup (2) lost 6.1 degrees but cup (1) gained only 2 degrees. Why?",
     "Cốc (2) giảm 6,1 độ mà cốc (1) chỉ tăng 2 độ. Vì sao?",
     "Cup (1) has the metal cup and more water; some heat also goes to the air (cốc (1) có thêm cốc kim loại, nhiều nước hơn; một phần nhiệt ra không khí)."
    ]
   ],
   "lenh": [
    [
     "Compare your group's results with the table.",
     "So sánh kết quả nhóm em với bảng."
    ]
   ],
   "tu": [
    [
     "result",
     "/rɪˈzʌlt/",
     "kết quả"
    ],
    [
     "cool down",
     "/kuːl daʊn/",
     "nguội đi"
    ],
    [
     "warm up",
     "/wɔːm ʌp/",
     "ấm lên"
    ]
   ],
   "meo": "Thực hành bổ sung theo PowerPoint KGV (“Thực hành”, “Bảng 3.1”, “Câu hỏi 2, 3” – không có trong SGK, có thể theo bộ sách khác); số liệu là số tham khảo của PowerPoint. Thiếu thời gian: chỉ chiếu bảng kết quả. An toàn: nước nóng khoảng 40–50 °C là đủ. Đã tính lại: cốc (2) giảm 42,6 − 36,5 = 6,1 °C; cốc (1) tăng 24,5 − 22,5 = 2,0 °C."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm về chiều truyền năng lượng nhiệt",
    "en": "Period 1 · Activity 2.1. An experiment on the direction of heat transfer"
   },
   "tieu": {
    "vi": "Kết luận: chiều truyền năng lượng nhiệt",
    "en": "Conclusion: the direction of heat flow"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Năng lượng nhiệt truyền từ vật có **nhiệt độ cao hơn** sang vật có **nhiệt độ thấp hơn**.",
       "en": "Heat flows from the object at the **higher temperature** to the object at the **lower temperature**."
      },
      {
       "vi": "Khi hai vật có cùng nhiệt độ, chúng ở trạng thái **cân bằng nhiệt**: không có sự truyền nhiệt lượng giữa chúng.",
       "en": "When two objects have the same temperature, they are in **thermal equilibrium**: no heat flows between them."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu hỏi (SGK tr.16):** Nhiệt năng có luôn tự truyền từ vật có nội năng lớn hơn sang vật có nội năng nhỏ hơn không? Lấy ví dụ. → **Không.** Chiều truyền nhiệt do **nhiệt độ** quyết định: thả chiếc đinh sắt nung nóng (nội năng nhỏ) vào xô nước nguội (nội năng lớn), nhiệt vẫn truyền từ đinh sang nước.",
         "en": "**Question (textbook p. 16):** Does thermal energy always flow by itself from the object with more internal energy to the one with less? Give an example. → **No.** The direction is set by **temperature**: drop a red-hot iron nail (small internal energy) into a bucket of cool water (large internal energy); heat still flows from the nail to the water."
        }
       },
       {
        "p": {
         "vi": "**Vận dụng:** Mùa nóng, ta dùng nước đá làm mát đồ uống. Năng lượng nhiệt truyền theo chiều nào? → Từ **đồ uống** sang **nước đá**; đồ uống mất năng lượng nhiệt nên nhiệt độ giảm, uống thấy mát.",
         "en": "**Application:** In hot weather we cool drinks with ice. Which way does heat flow? → From the **drink** to the **ice**; the drink loses heat, so its temperature falls and it tastes cool."
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai03/nhiet-do-noi-nang.svg",
        "w": 800,
        "h": 360,
        "alt": "Đinh sắt nóng khoảng 300 °C, nội năng nhỏ, thả vào xô nước khoảng 25 °C, nội năng lớn; mũi tên nhiệt truyền từ đinh sang nước",
        "chu": {
         "vi": "Nhiệt truyền theo chênh lệch nhiệt độ, không theo nội năng.",
         "en": "Heat follows the temperature difference, not internal energy."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Remember: heat always flows from hot to cold by itself.",
     "Ghi nhớ: nhiệt luôn tự truyền từ nóng sang lạnh."
    ],
    [
     "When the temperatures are equal, the flow stops. We call this thermal equilibrium.",
     "Khi nhiệt độ bằng nhau, sự truyền nhiệt dừng lại. Ta gọi là cân bằng nhiệt."
    ]
   ],
   "hoiGV": [
    [
     "Does ice give “cold” to the drink?",
     "Đá có “truyền lạnh” cho đồ uống không?",
     "No. The drink gives heat to the ice (không, đồ uống truyền nhiệt cho đá)."
    ],
    [
     "The bucket of water has more internal energy. Why does it not give heat to the nail?",
     "Xô nước có nội năng lớn hơn. Vì sao nó không truyền nhiệt cho đinh?",
     "Because its temperature is lower; heat flows from higher to lower temperature (vì nhiệt độ của nước thấp hơn)."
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
     "thermal equilibrium",
     "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "cân bằng nhiệt"
    ],
    [
     "higher",
     "/ˈhaɪə(r)/",
     "cao hơn"
    ],
    [
     "lower",
     "/ˈləʊə(r)/",
     "thấp hơn"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Ghi nhớ” và “Luyện tập” nước đá (không có trong SGK, giữ làm vận dụng); câu hỏi SGK tr.16 về nội năng và chiều truyền nhiệt, ví dụ đinh sắt – xô nước (hình vẽ mới). Sửa quan niệm sai “truyền lạnh”: chỉ có năng lượng nhiệt truyền từ vật nóng sang vật lạnh."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm về chiều truyền năng lượng nhiệt",
    "en": "Period 1 · Activity 2.1. An experiment on the direction of heat transfer"
   },
   "tieu": {
    "vi": "Góc thí nghiệm: quan sát vật nóng – vật lạnh tiến tới cân bằng nhiệt",
    "en": "Experiment corner: hot and cold objects reach thermal equilibrium"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thang nhiệt độ – nhiệt kế (mô phỏng của Góc Lý Tin)",
          "en": "Temperature scales – thermometers (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-thang-nhiet-do.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; 100 °C hiện 373,15 K và 212 °F",
         "ds": [
          {
           "vi": "Chọn lần lượt các mốc: độ không tuyệt đối, nitơ lỏng sôi, nước đá tan, thân nhiệt, nước sôi. Ghi °C, K, °F.",
           "en": "Choose each mark: absolute zero, liquid nitrogen boiling, ice melting, body temperature, water boiling. Record °C, K and °F."
          },
          {
           "vi": "Kéo thanh trượt tìm nhiệt độ mà °C và °F bằng nhau.",
           "en": "Drag the slider to find where °C and °F are equal."
          },
          {
           "vi": "Từ 20 °C lên 30 °C, nhiệt độ Kelvin tăng bao nhiêu?",
           "en": "From 20 °C to 30 °C, how much does the Kelvin temperature rise?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Trộn nước nóng và nước lạnh nhìn qua camera hồng ngoại",
          "en": "Mixing hot and cold water in infrared vision"
         },
         "yt": "xcyU8oXBn6k",
         "nguon": "YouTube – kênh SMUPhysics (Saint Mary's University), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Mixing Hot and Cold Water in Infrared Vision”, tác giả SMUPhysics",
         "ds": [
          {
           "vi": "Camera hồng ngoại hiện màu theo nhiệt độ: nước lạnh trong khay, rồi đổ thêm nước nóng.",
           "en": "An infrared camera shows temperature as colour: cold water in a tray, then hot water is poured in."
          },
          {
           "vi": "Hỏi trước khi xem: màu sắc sẽ thay đổi thế nào sau khi trộn?",
           "en": "Ask before watching: how will the colours change after mixing?"
          },
          {
           "vi": "Kết luận: nhiệt truyền từ nước nóng sang nước lạnh cho đến khi cả khay có cùng một nhiệt độ.",
           "en": "Conclude: heat flows from the hot water to the cold water until the whole tray reaches one temperature."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Trộn nước nóng và nước lạnh nhìn qua camera hồng ngoại",
          "en": "Góc Lý Tin Real experiments: Mixing hot and cold water in infrared vision"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/xcyU8oXBn6k",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video xcyU8oXBn6k có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our rule with a simulation and a real video.",
     "Cùng kiểm chứng quy luật bằng mô phỏng và một video thật."
    ],
    [
     "Watch the thermometers: the hot object cools and the cold object warms.",
     "Quan sát nhiệt kế: vật nóng nguội đi, vật lạnh ấm lên."
    ],
    [
     "When the temperatures are equal, the energy stops flowing.",
     "Khi nhiệt độ bằng nhau, năng lượng ngừng truyền."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation, which way do the energy chunks move?",
     "Trong mô phỏng, các khối năng lượng di chuyển theo chiều nào?",
     "From the hot iron to the cooler water (từ khối sắt nóng sang nước nguội hơn)."
    ],
    [
     "In the video, what does one colour across the whole tray tell us?",
     "Trong video, cả khay cùng một màu cho biết điều gì?",
     "The water has one temperature: thermal equilibrium (nước có cùng nhiệt độ: cân bằng nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Predict first, then watch.",
     "Dự đoán trước, rồi quan sát."
    ],
    [
     "Call out when the two thermometers show the same value.",
     "Hô to khi hai nhiệt kế chỉ cùng giá trị."
    ]
   ],
   "tu": [
    [
     "energy chunk",
     "/ˈenədʒi tʃʌŋk/",
     "khối (gói) năng lượng – cách biểu diễn trong mô phỏng"
    ],
    [
     "infrared camera",
     "/ˌɪnfrəˈred ˈkæmərə/",
     "camera hồng ngoại"
    ],
    [
     "burner",
     "/ˈbɜːnə(r)/",
     "bếp, đèn đun"
    ]
   ],
   "meo": "Phần thêm (5–8 phút), dùng khi có mạng. Mô phỏng PhET chạy trên trình duyệt, không cần cài đặt; nếu không có mạng, bỏ slide này – hoạt động cốc nhôm (slide 7) đã đủ yêu cầu cần đạt. Video không lời (khoảng 1 phút), giáo viên tự dẫn. Có thể nối với slide 9: nhiệt truyền theo nhiệt độ, không theo nội năng. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm về chiều truyền năng lượng nhiệt",
    "en": "Period 1 · Activity 2.1. An experiment on the direction of heat transfer"
   },
   "tieu": {
    "vi": "Hoạt động số: sắp xếp dữ liệu truyền nhiệt trong bảng tính",
    "en": "Digital task: organise heat-transfer data in a spreadsheet"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thời gian (s)",
        "en": "Time (s)"
       },
       {
        "vi": "Cốc (2) nóng (°C)",
        "en": "Cup (2) hot (°C)"
       },
       {
        "vi": "Cốc (1) lạnh (°C)",
        "en": "Cup (1) cool (°C)"
       },
       {
        "vi": "Chênh lệch (°C)",
        "en": "Difference (°C)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "42,6",
         "en": "42.6"
        },
        {
         "vi": "22,5",
         "en": "22.5"
        },
        {
         "vi": "20,1",
         "en": "20.1"
        }
       ],
       [
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "40,4",
         "en": "40.4"
        },
        {
         "vi": "23,1",
         "en": "23.1"
        },
        {
         "vi": "17,3",
         "en": "17.3"
        }
       ],
       [
        {
         "vi": "60",
         "en": "60"
        },
        {
         "vi": "38,9",
         "en": "38.9"
        },
        {
         "vi": "23,6",
         "en": "23.6"
        },
        {
         "vi": "15,3",
         "en": "15.3"
        }
       ],
       [
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "37,6",
         "en": "37.6"
        },
        {
         "vi": "24,1",
         "en": "24.1"
        },
        {
         "vi": "13,5",
         "en": "13.5"
        }
       ],
       [
        {
         "vi": "120",
         "en": "120"
        },
        {
         "vi": "36,5",
         "en": "36.5"
        },
        {
         "vi": "24,5",
         "en": "24.5"
        },
        {
         "vi": "12,0",
         "en": "12.0"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1 (1.3.NC1b):** nhập bảng; cột “Chênh lệch” dùng công thức `=B2-C2`; đặt tên cột rõ ràng, có đơn vị.",
       "en": "**Step 1 (1.3.NC1b):** enter the table; in the “Difference” column use `=B2-C2`; give every column a clear name with its unit."
      },
      {
       "vi": "**Bước 2:** chọn ba cột đầu, chèn biểu đồ đường (nhiệt độ – thời gian). Nhận xét: hai đường tiến lại gần nhau; chênh lệch nhiệt độ giảm dần → hệ tiến tới cân bằng nhiệt.",
       "en": "**Step 2:** select the first three columns and insert a line chart (temperature – time). Comment: the two lines get closer; the difference gets smaller → the system approaches thermal equilibrium."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Số liệu minh hoạ (đầu và cuối khớp bảng kết quả hai cốc ở slide 8). Có thể dùng số đo của nhóm ở hoạt động cốc nhôm (slide 7), đo mỗi 30 giây.",
      "en": "Sample data (the first and last rows match the two-cup results on slide 8). You can use your group's own readings from the aluminium-cup activity (slide 7), every 30 seconds."
     }
    }
   ],
   "giang": [
    [
     "Let's put the readings in a spreadsheet and draw a line chart.",
     "Nhập số đo vào bảng tính và vẽ biểu đồ đường."
    ],
    [
     "Look: the hot line goes down, the cool line goes up. The gap gets smaller.",
     "Quan sát: đường nóng đi xuống, đường lạnh đi lên. Khoảng cách nhỏ dần."
    ]
   ],
   "hoiGV": [
    [
     "What will the difference be at thermal equilibrium?",
     "Khi cân bằng nhiệt, chênh lệch bằng bao nhiêu?",
     "Zero (bằng 0)."
    ],
    [
     "Is the temperature change faster at the start or at the end?",
     "Nhiệt độ thay đổi nhanh hơn lúc đầu hay lúc sau?",
     "At the start, when the difference is large (lúc đầu, khi chênh lệch lớn)."
    ]
   ],
   "lenh": [
    [
     "Insert a line chart and give it a title.",
     "Chèn biểu đồ đường và đặt tiêu đề."
    ]
   ],
   "tu": [
    [
     "line chart",
     "/laɪn tʃɑːt/",
     "biểu đồ đường"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột"
    ],
    [
     "difference",
     "/ˈdɪfrəns/",
     "hiệu, chênh lệch"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.3.NC1b (Phụ lục I/III). Bảng là SỐ LIỆU MINH HOẠ (chỉ số đầu và cuối lấy từ bảng kết quả hai cốc, slide 8). Không có máy tính: học sinh vẽ đồ thị trên giấy kẻ ô; có thể giao bước 2 về nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "1. Thang nhiệt độ Celsius",
    "en": "1. The Celsius scale"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hai mốc nhiệt độ: nhiệt độ **nóng chảy của nước đá tinh khiết** là **0 °C** và nhiệt độ **sôi của nước tinh khiết** là **100 °C** (ở áp suất tiêu chuẩn).",
       "en": "Two fixed points: the **melting point of pure ice** is **0 °C** and the **boiling point of pure water** is **100 °C** (at standard pressure)."
      },
      {
       "vi": "Khoảng giữa hai mốc chia thành **100 khoảng bằng nhau**; mỗi khoảng ứng với **1 °C** (vì vậy còn gọi là thang bách phân).",
       "en": "The interval between them is divided into **100 equal parts**; each part is **1 °C** (so it is also called the centigrade scale)."
      },
      {
       "vi": "Kí hiệu nhiệt độ: **t**, đơn vị **°C**. Nhiệt độ thấp hơn 0 °C mang giá trị âm.",
       "en": "Symbol: **t**, unit **°C**. Temperatures below 0 °C are negative."
      }
     ]
    },
    {
     "p": {
      "vi": "Thang mang tên nhà thiên văn học người Thuỵ Điển Anders Celsius (1701–1744).",
      "en": "The scale is named after the Swedish astronomer Anders Celsius (1701–1744)."
     }
    }
   ],
   "giang": [
    [
     "The Celsius scale has two fixed points: ice melts at zero and water boils at one hundred degrees.",
     "Thang Celsius có hai mốc: nước đá tan ở 0 độ, nước sôi ở 100 độ."
    ],
    [
     "We divide the gap into one hundred equal parts. Each part is one degree Celsius.",
     "Chia khoảng đó thành 100 phần bằng nhau. Mỗi phần là 1 độ C."
    ]
   ],
   "hoiGV": [
    [
     "Why must the water be pure?",
     "Vì sao nước phải tinh khiết?",
     "Impurities like salt change the melting and boiling points (tạp chất như muối làm thay đổi nhiệt độ nóng chảy, sôi)."
    ],
    [
     "How do you read “−5 °C” in English?",
     "Đọc “−5 °C” bằng tiếng Anh thế nào?",
     "Minus five degrees Celsius."
    ]
   ],
   "lenh": [
    [
     "Answer question 1 on the worksheet.",
     "Trả lời câu 1 trong phiếu học tập."
    ]
   ],
   "tu": [
    [
     "degree Celsius",
     "/dɪˈɡriː ˈselsiəs/",
     "độ C"
    ],
    [
     "melting point",
     "/ˈmeltɪŋ pɔɪnt/",
     "nhiệt độ nóng chảy"
    ],
    [
     "boiling point",
     "/ˈbɔɪlɪŋ pɔɪnt/",
     "nhiệt độ sôi"
    ],
    [
     "pure",
     "/pjʊə(r)/",
     "tinh khiết"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, “Phiếu học tập” câu 1 và slide “1. Thang nhiệt độ Celsius”; PPTVL 12 (tiểu sử Celsius 1701–1744, “thang bách phân”, giá trị âm). Hoạt động cặp đôi theo phiếu học tập 4 câu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "2. Thang nhiệt độ Kelvin (thang nhiệt độ tuyệt đối)",
    "en": "2. The Kelvin scale (absolute temperature scale)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mốc thứ nhất: **nhiệt độ không tuyệt đối**, định nghĩa là **0 K**.",
       "en": "First fixed point: **absolute zero**, defined as **0 K**."
      },
      {
       "vi": "Mốc thứ hai: **nhiệt độ điểm ba của nước** – nước đá, nước và hơi nước cùng tồn tại cân bằng – định nghĩa là **273,16 K** (bằng 0,01 °C).",
       "en": "Second fixed point: **the triple point of water** – ice, water and water vapour exist together in equilibrium – defined as **273.16 K** (equal to 0.01 °C)."
      },
      {
       "vi": "**1 K** bằng **1/273,16** khoảng cách giữa nhiệt độ không tuyệt đối và nhiệt độ điểm ba của nước. Độ lớn của 1 K bằng độ lớn của 1 °C.",
       "en": "**1 K** is **1/273.16** of the interval between absolute zero and the triple point of water. One kelvin is the same size as one degree Celsius."
      },
      {
       "vi": "Kí hiệu: **T**, đơn vị **K** (đọc là “ken-vin”, **không** viết °K). Kelvin là đơn vị nhiệt độ trong hệ SI.",
       "en": "Symbol: **T**, unit **K** (say “kelvin”, **not** “degrees kelvin”, no ° sign). The kelvin is the SI unit of temperature."
      }
     ]
    },
    {
     "p": {
      "vi": "Thang mang tên nhà vật lí William Thomson – Huân tước Kelvin (1824–1907).",
      "en": "The scale is named after the physicist William Thomson, Lord Kelvin (1824–1907)."
     }
    }
   ],
   "giang": [
    [
     "The Kelvin scale starts at absolute zero, zero kelvin.",
     "Thang Kelvin bắt đầu từ nhiệt độ không tuyệt đối, 0 K."
    ],
    [
     "The second point is the triple point of water: 273.16 kelvin.",
     "Mốc thứ hai là điểm ba của nước: 273,16 K."
    ],
    [
     "One kelvin is the same size as one degree Celsius. We say kelvin, not degrees kelvin.",
     "1 K có độ lớn bằng 1 °C. Ta nói “kelvin”, không nói “độ kelvin”."
    ]
   ],
   "hoiGV": [
    [
     "What happens at the triple point of water?",
     "Ở điểm ba của nước có gì đặc biệt?",
     "Ice, water and vapour exist together (ba thể cùng tồn tại)."
    ],
    [
     "Can a Kelvin temperature be negative?",
     "Nhiệt độ Kelvin có âm được không?",
     "No, the lowest is 0 K (không, thấp nhất là 0 K)."
    ],
    [
     "Activity p. 17, question 1: which scale defines absolute zero, and what is it on the Celsius scale?",
     "Hoạt động tr.17, câu 1: thang nào định nghĩa nhiệt độ không tuyệt đối, giá trị đó trên thang Celsius là bao nhiêu?",
     "The Kelvin scale: 0 K, which is −273.15 °C (thang Kelvin: 0 K = −273,15 °C)."
    ]
   ],
   "lenh": [
    [
     "Answer question 1 for the Kelvin scale.",
     "Trả lời câu 1 phần thang Kelvin."
    ]
   ],
   "tu": [
    [
     "triple point",
     "/ˈtrɪpl pɔɪnt/",
     "điểm ba"
    ],
    [
     "water vapour",
     "/ˈwɔːtə ˈveɪpə(r)/",
     "hơi nước"
    ],
    [
     "absolute temperature",
     "/ˈæbsəluːt ˈtemprətʃə(r)/",
     "nhiệt độ tuyệt đối"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “2. Thang nhiệt độ Kelvin” (hình điểm ba của nước) và PPTVL 12; câu hỏi GV thứ 3 là Hoạt động SGK tr.17 câu 1. Nguồn PPTVL 12 (tiểu sử Kelvin 1824–1907). Đã sửa PPTVL 12: 1 K = 1/273,16 khoảng cách hai mốc (gốc ghi thiếu); điểm ba KHÔNG ở áp suất tiêu chuẩn (khoảng 611 Pa). Thông tin thêm cho giáo viên: từ năm 2019, kelvin được định nghĩa lại theo hằng số Boltzmann; SGK vẫn dùng cách định nghĩa theo điểm ba – dạy theo SGK."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "Nhiệt độ không tuyệt đối (0 K)",
    "en": "Absolute zero (0 K)"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Nhiệt độ không tuyệt đối** là nhiệt độ mà tại đó **động năng chuyển động nhiệt của các phân tử bằng không** và **thế năng tương tác giữa chúng là tối thiểu**. Khi đó nội năng của hệ là tối thiểu. 0 K = −273,15 °C.",
      "en": "**Absolute zero** is the temperature at which **the kinetic energy of thermal motion of the molecules is zero** and **their potential energy of interaction is at a minimum**. The internal energy of the system is then at its minimum. 0 K = −273.15 °C."
     }
    },
    {
     "p": {
      "vi": "**Phiếu học tập, câu 3:** Cách hiểu “Ở nhiệt độ không tuyệt đối, các chất không còn năng lượng nữa” có chính xác không? → **Không chính xác**: các chất vẫn có năng lượng (thế năng tương tác), nhưng ở mức tối thiểu.",
      "en": "**Worksheet, question 3:** Is it right to say “At absolute zero, matter has no energy at all”? → **Not correct**: matter still has energy (potential energy of interaction), but at its minimum."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Các vật không thể có nhiệt độ thấp hơn",
       "en": "No object can have a temperature lower than"
      },
      "chon": [
       {
        "vi": "5 °C.",
        "en": "5 °C."
       },
       {
        "vi": "−250 °C.",
        "en": "−250 °C."
       },
       {
        "vi": "100 K.",
        "en": "100 K."
       },
       {
        "vi": "−273,15 °C.",
        "en": "−273.15 °C."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "−273,15 °C = 0 K là nhiệt độ không tuyệt đối, giới hạn thấp nhất.",
       "en": "−273.15 °C = 0 K is absolute zero, the lowest limit."
      }
     }
    }
   ],
   "giang": [
    [
     "At absolute zero, molecules have no kinetic energy of thermal motion.",
     "Ở nhiệt độ không tuyệt đối, phân tử không có động năng chuyển động nhiệt."
    ],
    [
     "But they still have potential energy, at its lowest value.",
     "Nhưng chúng vẫn có thế năng, ở giá trị thấp nhất."
    ],
    [
     "Nothing can be colder than absolute zero.",
     "Không gì có thể lạnh hơn nhiệt độ không tuyệt đối."
    ]
   ],
   "hoiGV": [
    [
     "Is internal energy zero at absolute zero?",
     "Ở 0 K nội năng có bằng 0 không?",
     "No, it is at its minimum (không, nội năng tối thiểu)."
    ],
    [
     "Activity p. 17, question 2: what does absolute zero mean for the molecules?",
     "Hoạt động tr.17, câu 2: nhiệt độ không tuyệt đối có ý nghĩa gì đối với các phân tử?",
     "Their kinetic energy of thermal motion is zero and their potential energy is at its minimum; it is the lowest possible temperature (động năng chuyển động nhiệt bằng 0, thế năng tối thiểu; nhiệt độ thấp nhất có thể)."
    ]
   ],
   "lenh": [
    [
     "Answer questions 2 and 3 on the worksheet.",
     "Trả lời câu 2 và 3 trong phiếu học tập."
    ]
   ],
   "tu": [
    [
     "minimum",
     "/ˈmɪnɪməm/",
     "tối thiểu"
    ],
    [
     "thermal motion",
     "/ˈθɜːml ˈməʊʃn/",
     "chuyển động nhiệt"
    ]
   ],
   "meo": "Theo PowerPoint KGV, phiếu học tập câu 2, 3 và slide “Nhiệt độ không tuyệt đối”; câu trắc nghiệm theo KGV (Câu 3). KGV có video về độ không tuyệt đối – bỏ (không dùng video); giáo viên có thể kể: các phòng thí nghiệm đã làm lạnh vật chất đến rất gần 0 K nhưng không đạt được 0 K."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "3. Chuyển đổi giữa thang Celsius và thang Kelvin",
    "en": "3. Converting between Celsius and Kelvin"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl12-b03-thang-nhiet-do.svg",
        "w": 560,
        "h": 360,
        "alt": "Hai nhiệt kế: thang Celsius và thang Kelvin; 100 °C ứng với 373 K, 0 °C ứng với 273 K, −273 °C ứng với 0 K; ΔT = Δt",
        "chu": {
         "vi": "So sánh hai thang (làm tròn 273). Dùng cho Hoạt động tr.17 câu 3: chứng tỏ 1 °C = 1 K.",
         "en": "The two scales side by side (rounded to 273). Use it for activity p. 17, question 3: show that 1 °C = 1 K."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "0 K ứng với −273,15 °C, và 1 K = 1 °C về độ lớn, nên:",
         "en": "0 K is −273.15 °C, and 1 K is the same size as 1 °C, so:"
        }
       },
       {
        "p": {
         "vi": "**T (K) = t (°C) + 273,15**  ·  **t (°C) = T (K) − 273,15**",
         "en": "**T (K) = t (°C) + 273.15**  ·  **t (°C) = T (K) − 273.15**"
        }
       },
       {
        "p": {
         "vi": "Độ chênh lệch nhiệt độ như nhau ở hai thang: **ΔT (K) = Δt (°C)**. Khi tính gần đúng có thể dùng 273.",
         "en": "A temperature difference is the same on both scales: **ΔT (K) = Δt (°C)**. For rough work we can use 273."
        }
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi 1 (SGK tr.18)",
        "en": "Question 1 (textbook p. 18)"
       },
       {
        "vi": "°C",
        "en": "°C"
       },
       {
        "vi": "K",
        "en": "K"
       }
      ],
      "hang": [
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "270",
         "en": "270"
        },
        {
         "vi": "270 + 273,15 = **543,15**",
         "en": "270 + 273.15 = **543.15**"
        }
       ],
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "−270",
         "en": "−270"
        },
        {
         "vi": "−270 + 273,15 = **3,15**",
         "en": "−270 + 273.15 = **3.15**"
        }
       ],
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "500 + 273,15 = **773,15**",
         "en": "500 + 273.15 = **773.15**"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "0 − 273,15 = **−273,15**",
         "en": "0 − 273.15 = **−273.15**"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "500 − 273,15 = **226,85**",
         "en": "500 − 273.15 = **226.85**"
        },
        {
         "vi": "500",
         "en": "500"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "1 000 − 273,15 = **726,85**",
         "en": "1 000 − 273.15 = **726.85**"
        },
        {
         "vi": "1 000",
         "en": "1 000"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi 2 (SGK tr.18):** Nước được làm lạnh từ 100 °C xuống 0 °C. Nhiệt độ theo thang Kelvin giảm bao nhiêu? → ΔT = Δt = 100 − 0 = **100 K** (từ 373,15 K xuống 273,15 K).",
      "en": "**Question 2 (textbook p. 18):** Water is cooled from 100 °C to 0 °C. By how much does its Kelvin temperature fall? → ΔT = Δt = 100 − 0 = **100 K** (from 373.15 K to 273.15 K)."
     }
    }
   ],
   "giang": [
    [
     "To change Celsius to kelvin, add 273.15.",
     "Đổi từ độ C sang kelvin: cộng 273,15."
    ],
    [
     "To change kelvin to Celsius, subtract 273.15.",
     "Đổi từ kelvin sang độ C: trừ 273,15."
    ],
    [
     "A change of one degree Celsius is a change of one kelvin.",
     "Thay đổi 1 °C cũng là thay đổi 1 K."
    ]
   ],
   "hoiGV": [
    [
     "What is 27 °C in kelvin?",
     "27 °C bằng bao nhiêu kelvin?",
     "About 300 K (27 + 273 = 300)."
    ],
    [
     "Activity p. 17, question 4: prove T (K) = t (°C) + 273.15.",
     "Hoạt động tr.17, câu 4: chứng minh T (K) = t (°C) + 273,15.",
     "0 K ↔ −273.15 °C and 1 K = 1 °C in size, so every Kelvin value is the Celsius value plus 273.15 (cùng độ lớn độ chia, gốc lệch 273,15)."
    ],
    [
     "Question 3 (p. 18): what are the advantages of the Kelvin scale?",
     "Câu hỏi 3 (tr.18): thang Kelvin có ưu điểm gì?",
     "No negative values; it starts at absolute zero, so T shows the real energy of molecular motion; it is the SI unit used in physics formulas (không có giá trị âm, gốc là nhiệt độ không tuyệt đối, là đơn vị SI dùng trong các công thức)."
    ]
   ],
   "lenh": [
    [
     "Do question 1 with 273.15, then check with the table.",
     "Làm câu hỏi 1 với 273,15 rồi đối chiếu bảng."
    ]
   ],
   "tu": [
    [
     "add",
     "/æd/",
     "cộng"
    ],
    [
     "subtract",
     "/səbˈtrækt/",
     "trừ"
    ],
    [
     "advantage",
     "/ədˈvɑːntɪdʒ/",
     "ưu điểm"
    ]
   ],
   "meo": "Theo PowerPoint KGV, mục “3. Chuyển đổi giữa các thang nhiệt độ”. Rà soát 13/12/2026: bảng “Luyện tập 2 – Hình 3.3” của PowerPoint (4027 °C, 1811 K, −183 °C) không có trong SGK → thay bằng Câu hỏi 1, 2 SGK tr.18; câu hỏi 3 (ưu điểm thang Kelvin) và Hoạt động tr.17 câu 3, 4 ở phần câu hỏi GV. Đã tính lại: 543,15 K; 3,15 K; 773,15 K; −273,15 °C; 226,85 °C; 726,85 °C; giảm 100 K."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "Em có biết: thang Fahrenheit (°F)",
    "en": "Did you know? The Fahrenheit scale (°F)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Một số nước (như Hoa Kỳ) dùng thang Fahrenheit: nước đá tan ở **32 °F**, nước sôi ở **212 °F**; khoảng giữa chia 180 phần.",
       "en": "Some countries (like the USA) use the Fahrenheit scale: ice melts at **32 °F**, water boils at **212 °F**; the interval has 180 parts."
      },
      {
       "vi": "Công thức: **t(°F) = 1,8·t(°C) + 32**. Ví dụ: 37 °C → 1,8 · 37 + 32 = **98,6 °F**.",
       "en": "Formula: **t(°F) = 1.8 × t(°C) + 32**. Example: 37 °C → 1.8 × 37 + 32 = **98.6 °F**."
      },
      {
       "vi": "Chú ý: 1,8t + 32 là công thức đổi sang °F, **không** phải sang K.",
       "en": "Note: 1.8t + 32 converts to °F, **not** to kelvin."
      }
     ]
    }
   ],
   "giang": [
    [
     "In the USA, people use degrees Fahrenheit. Water boils at 212 degrees Fahrenheit.",
     "Ở Hoa Kỳ, người ta dùng độ F. Nước sôi ở 212 °F."
    ]
   ],
   "hoiGV": [
    [
     "A weather app shows 86 °F. Is it hot?",
     "Ứng dụng thời tiết báo 86 °F. Trời có nóng không?",
     "Yes: (86 − 32)/1.8 = 30 °C (có, 30 °C)."
    ]
   ],
   "tu": [
    [
     "Fahrenheit",
     "/ˈfærənhaɪt/",
     "độ F (Fa-ren-hai)"
    ]
   ],
   "meo": "Phần thêm, không có trong yêu cầu cần đạt: theo PowerPoint PPTVL 12 (đúng/sai câu 2: 32 °F, 212 °F) và phương án nhiễu của KGV câu 1. Hữu ích cho học sinh đọc tài liệu tiếng Anh, ứng dụng thời tiết của Mỹ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu thang Celsius, thang Kelvin và độ không tuyệt đối",
    "en": "Period 1 · Activity 2.2. The Celsius and Kelvin scales and absolute zero"
   },
   "tieu": {
    "vi": "Hoạt động số: tra cứu và làm bộ chuyển đổi nhiệt độ",
    "en": "Digital task: search and build a temperature converter"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Tìm kiếm (1.1.NC1b):** dùng từ khoá tiếng Anh có ngoặc kép: `\"absolute zero\" kelvin`, `\"triple point of water\"`. Lọc nguồn: ưu tiên trang của viện đo lường, trường đại học, từ điển bách khoa; ghi lại hai nguồn và đối chiếu số liệu (−273,15 °C; 273,16 K).",
       "en": "**Step 1 – Search (1.1.NC1b):** use English keywords in quotes: `\"absolute zero\" kelvin`, `\"triple point of water\"`. Filter sources: prefer measurement institutes, universities, encyclopaedias; write down two sources and compare the numbers (−273.15 °C; 273.16 K)."
      },
      {
       "vi": "**Bước 2 – Bộ chuyển đổi (5.2.NC1b):** trong bảng tính, cột A nhập t (°C), ô B2 gõ `=A2+273.15`, kéo xuống; thêm cột C đổi ngược `=B2-273.15` để kiểm tra.",
       "en": "**Step 2 – Converter (5.2.NC1b):** in a spreadsheet, put t (°C) in column A, type `=A2+273.15` in B2 and fill down; add column C `=B2-273.15` to check backwards."
      },
      {
       "vi": "**Bước 3:** dùng bộ chuyển đổi cho các giá trị: thân nhiệt 37 °C, nhiệt độ phòng 25 °C, ngăn đá −18 °C, nước sôi 100 °C.",
       "en": "**Step 3:** use your converter for: body temperature 37 °C, room temperature 25 °C, a freezer −18 °C, boiling water 100 °C."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "37",
        "en": "37"
       },
       {
        "vi": "25",
        "en": "25"
       },
       {
        "vi": "−18",
        "en": "−18"
       },
       {
        "vi": "100",
        "en": "100"
       }
      ],
      "hang": [
       [
        {
         "vi": "T (K)",
         "en": "T (K)"
        },
        {
         "vi": "310,15",
         "en": "310.15"
        },
        {
         "vi": "298,15",
         "en": "298.15"
        },
        {
         "vi": "255,15",
         "en": "255.15"
        },
        {
         "vi": "373,15",
         "en": "373.15"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Use quotation marks in your search to find the exact phrase.",
     "Dùng dấu ngoặc kép khi tìm kiếm để tìm đúng cụm từ."
    ],
    [
     "Check the numbers in two reliable sources.",
     "Kiểm tra số liệu ở hai nguồn đáng tin cậy."
    ],
    [
     "Then make a converter: one formula, then fill down.",
     "Rồi làm bộ chuyển đổi: một công thức, rồi kéo xuống."
    ]
   ],
   "hoiGV": [
    [
     "Why do we compare two sources?",
     "Vì sao phải đối chiếu hai nguồn?",
     "To check the information is correct (để chắc thông tin đúng)."
    ],
    [
     "Why do we add column C?",
     "Vì sao thêm cột C?",
     "To check the formula: we should get the starting value back (để kiểm tra công thức)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one searches, one builds the spreadsheet.",
     "Làm theo cặp: một bạn tìm kiếm, một bạn làm bảng tính."
    ]
   ],
   "tu": [
    [
     "quotation marks",
     "/kwəʊˈteɪʃn mɑːks/",
     "dấu ngoặc kép"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "fill down",
     "/fɪl daʊn/",
     "kéo (công thức) xuống"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.1.NC1b và 5.2.NC1b (Phụ lục I/III). Trang trình chiếu không nhúng liên kết ngoài – học sinh tự tìm theo từ khoá. Đã tính lại: 37 + 273,15 = 310,15; 25 → 298,15; −18 → 255,15; 100 → 373,15. Thiếu thời gian: làm bước 1 ở nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Tìm hiểu nhiệt kế",
    "en": "Period 1 · Activity 2.3. Thermometers"
   },
   "tieu": {
    "vi": "III. Nhiệt kế",
    "en": "III. Thermometers"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhiệt kế đo nhiệt độ thông qua một **đại lượng vật lí thay đổi theo nhiệt độ** theo quy luật đã biết.",
      "en": "A thermometer measures temperature through a **physical quantity that changes with temperature** in a known way."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Loại nhiệt kế",
        "en": "Type"
       },
       {
        "vi": "Tính chất dùng để đo",
        "en": "Property used"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhiệt kế chất lỏng (thuỷ ngân, rượu)",
         "en": "Liquid-in-glass (mercury, alcohol)"
        },
        {
         "vi": "Sự dãn nở vì nhiệt của chất lỏng (độ cao cột chất lỏng)",
         "en": "Thermal expansion of a liquid (the length of the liquid column)"
        }
       ],
       [
        {
         "vi": "Nhiệt kế điện trở",
         "en": "Resistance thermometer"
        },
        {
         "vi": "Điện trở của dây kim loại thay đổi theo nhiệt độ",
         "en": "The resistance of a metal wire changes with temperature"
        }
       ],
       [
        {
         "vi": "Cặp nhiệt điện",
         "en": "Thermocouple"
        },
        {
         "vi": "Hiệu điện thế của cặp nhiệt điện",
         "en": "The voltage of a thermocouple"
        }
       ],
       [
        {
         "vi": "Nhiệt kế hồng ngoại",
         "en": "Infrared thermometer"
        },
        {
         "vi": "Bức xạ hồng ngoại vật phát ra",
         "en": "The infrared radiation an object gives out"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**An toàn:** thuỷ ngân dễ bay hơi, rất độc. Nếu nhiệt kế thuỷ ngân vỡ: mở cửa cho thoáng; dùng băng dính/giấy cứng gom các hạt vào lọ thuỷ tinh đậy kín; **không** dùng chổi, máy hút bụi, **không** đổ xuống cống.",
      "en": "**Safety:** mercury evaporates easily and is very toxic. If a mercury thermometer breaks: open the windows; collect the drops with sticky tape or card into a closed glass jar; do **not** use a broom or a vacuum cleaner, do **not** pour it down the drain."
     }
    }
   ],
   "giang": [
    [
     "A thermometer uses something that changes with temperature.",
     "Nhiệt kế dùng một tính chất thay đổi theo nhiệt độ."
    ],
    [
     "A mercury thermometer uses expansion. An electronic thermometer often uses resistance.",
     "Nhiệt kế thuỷ ngân dùng sự dãn nở. Nhiệt kế điện tử thường dùng điện trở."
    ],
    [
     "Mercury is toxic. If a thermometer breaks, never use a broom or a vacuum cleaner.",
     "Thuỷ ngân độc. Nếu nhiệt kế vỡ, không dùng chổi hay máy hút bụi."
    ]
   ],
   "hoiGV": [
    [
     "Which thermometer do doctors use at school entrances to check many people quickly?",
     "Ở cổng trường, đo nhanh nhiều người thì dùng nhiệt kế nào?",
     "An infrared thermometer (nhiệt kế hồng ngoại)."
    ],
    [
     "Why can't a mercury thermometer measure a steel furnace?",
     "Vì sao nhiệt kế thuỷ ngân không đo được lò luyện kim?",
     "The temperature is far above its range; glass and mercury cannot stand it (vượt giới hạn đo)."
    ]
   ],
   "lenh": [
    [
     "Look at the table and name one thermometer at home.",
     "Xem bảng và kể tên một loại nhiệt kế ở nhà em."
    ]
   ],
   "tu": [
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ],
    [
     "thermocouple",
     "/ˈθɜːməʊkʌpl/",
     "cặp nhiệt điện"
    ],
    [
     "infrared",
     "/ˌɪnfrəˈred/",
     "hồng ngoại"
    ],
    [
     "toxic",
     "/ˈtɒksɪk/",
     "độc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): trực quan (quan sát các loại nhiệt kế), đàm thoại gợi mở · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint PPTVL 12, phần III. Nhiệt kế (các loại, bảng nguyên lí nhiệt kế thuỷ ngân – điện trở, “Xử trí khi nhiệt kế thuỷ ngân vỡ”) và câu đúng/sai của KGV về các tính chất dùng chế tạo nhiệt kế. PPTVL có ý “rắc bột lưu huỳnh” – để giáo viên nói thêm nếu cần."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Tìm hiểu nhiệt kế",
    "en": "Period 1 · Activity 2.3. Thermometers"
   },
   "tieu": {
    "vi": "Thiết kế hệ thống AI cảnh báo rủi ro nhiệt độ",
    "en": "Design an AI temperature-risk warning system"
   },
   "khoi": [
    {
     "hinh": "vl12-bai03/he-thong-canh-bao.svg",
     "w": 900,
     "h": 340,
     "alt": "Sơ đồ khối: đầu vào (cảm biến nhiệt độ, độ ẩm, gió, camera nhiệt, thời gian, địa điểm) → mô hình AI (học từ dữ liệu cũ, so với ngưỡng, mức rủi ro) → đầu ra (cảnh báo, chuông, bản đồ, dừng máy); con người kiểm tra và quyết định",
     "chu": {
      "vi": "Cấu trúc một hệ thống giám sát nhiệt độ thông minh (NLd).",
      "en": "The structure of a smart temperature-monitoring system (NLd)."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLd – nhóm thiết kế:** chọn một tình huống (cháy rừng ở rừng tràm; máy bơm nước quá nhiệt). Ghi: cảm biến nào? ngưỡng cảnh báo là bao nhiêu °C? nhiệt độ tăng nhanh thế nào thì báo động? ai nhận cảnh báo?",
       "en": "**NLd – group design:** choose a case (a forest fire in a melaleuca forest; an overheating water pump). Write: which sensors? what warning limit in °C? how fast a rise sets off the alarm? who gets the warning?"
      },
      {
       "vi": "**NLb – đạo đức AI:** camera nhiệt có AI ở sân bay, bệnh viện có thể nhận diện khuôn mặt người bị sốt. Ai được xem dữ liệu? lưu bao lâu? có cần thông báo cho mọi người không? Dữ liệu sức khoẻ là dữ liệu riêng tư cần được bảo vệ.",
       "en": "**NLb – AI ethics:** AI thermal cameras at airports or hospitals can recognise the faces of people with a fever. Who can see the data? For how long is it kept? Should people be told? Health data are private and must be protected."
      }
     ]
    }
   ],
   "giang": [
    [
     "An AI warning system has inputs, a model and outputs.",
     "Hệ thống AI cảnh báo có đầu vào, mô hình và đầu ra."
    ],
    [
     "Sensors measure temperature. The model decides the risk level. The output is a warning.",
     "Cảm biến đo nhiệt độ. Mô hình quyết định mức rủi ro. Đầu ra là cảnh báo."
    ],
    [
     "People must check the warnings and protect personal data.",
     "Con người phải kiểm tra cảnh báo và bảo vệ dữ liệu cá nhân."
    ]
   ],
   "hoiGV": [
    [
     "Why should the system look at how fast the temperature rises, not only its value?",
     "Vì sao hệ thống nên xét tốc độ tăng nhiệt độ, không chỉ giá trị?",
     "A fast rise can warn earlier, before the limit is reached (cảnh báo sớm hơn)."
    ],
    [
     "Is it OK to keep thermal images of every student without telling them?",
     "Lưu ảnh nhiệt của mọi học sinh mà không báo có ổn không?",
     "No; people should be told, and data should be kept safe and deleted when not needed (không ổn)."
    ]
   ],
   "lenh": [
    [
     "Each group draws its own system in three boxes.",
     "Mỗi nhóm vẽ hệ thống của mình thành ba khối."
    ]
   ],
   "tu": [
    [
     "risk",
     "/rɪsk/",
     "rủi ro"
    ],
    [
     "limit",
     "/ˈlɪmɪt/",
     "ngưỡng, giới hạn"
    ],
    [
     "overheat",
     "/ˌəʊvəˈhiːt/",
     "quá nhiệt"
    ],
    [
     "ethics",
     "/ˈeθɪks/",
     "đạo đức"
    ]
   ],
   "meo": "Đáp ứng NLd, NLb (khung 3439) và mục tiêu tích hợp AI (cấu trúc hệ thống giám sát nhiệt độ thông minh, trách nhiệm của con người) của Phụ lục I/III. Ví dụ rừng tràm gần gũi với Phú Quốc, U Minh. Không đưa ra ngưỡng nhiệt độ “chuẩn” nào – các nhóm tự đề xuất và giải thích lí do."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhiều lựa chọn",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Công thức chuyển nhiệt độ từ thang Celsius sang thang Kelvin là",
       "en": "1. The formula to convert Celsius to kelvin is"
      },
      "chon": [
       {
        "vi": "T(K) = t(°C) + 273.",
        "en": "T(K) = t(°C) + 273."
       },
       {
        "vi": "T(K) = 1,8t(°C) + 32.",
        "en": "T(K) = 1.8t(°C) + 32."
       },
       {
        "vi": "T(K) = t(°C) − 273.",
        "en": "T(K) = t(°C) − 273."
       },
       {
        "vi": "T(K) = 1,8t(°C) − 32.",
        "en": "T(K) = 1.8t(°C) − 32."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = t + 273 (gần đúng của 273,15). 1,8t + 32 là đổi sang °F.",
       "en": "T = t + 273 (rounded from 273.15). 1.8t + 32 converts to °F."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Hai hệ ở trạng thái cân bằng nhiệt thì chúng nhất thiết phải",
       "en": "2. Two systems in thermal equilibrium must"
      },
      "chon": [
       {
        "vi": "có cùng nhiệt độ.",
        "en": "have the same temperature."
       },
       {
        "vi": "chứa cùng một lượng nhiệt.",
        "en": "contain the same amount of heat."
       },
       {
        "vi": "có cùng khối lượng.",
        "en": "have the same mass."
       },
       {
        "vi": "được cấu tạo từ cùng một chất.",
        "en": "be made of the same substance."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cân bằng nhiệt nghĩa là cùng nhiệt độ.",
       "en": "Thermal equilibrium means the same temperature."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Kết luận nào **không đúng** về thang Kelvin?",
       "en": "3. Which statement about the Kelvin scale is **not correct**?"
      },
      "chon": [
       {
        "vi": "Kí hiệu nhiệt độ là T.",
        "en": "The symbol of temperature is T."
       },
       {
        "vi": "Nhiệt độ không tuyệt đối được định nghĩa là 0 K.",
        "en": "Absolute zero is defined as 0 K."
       },
       {
        "vi": "Nhiệt độ điểm ba của nước được định nghĩa là 273,16 K.",
        "en": "The triple point of water is defined as 273.16 K."
       },
       {
        "vi": "Mỗi độ chia bằng 1/100 khoảng cách giữa hai mốc của thang này.",
        "en": "Each division is 1/100 of the interval between its two fixed points."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "1 K bằng 1/273,16 khoảng cách từ 0 K đến điểm ba của nước, không phải 1/100.",
       "en": "1 K is 1/273.16 of the interval from 0 K to the triple point, not 1/100."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "4. Dự báo thời tiết: nhiệt độ ở Hà Nội từ 25 °C đến 29 °C. Theo thang Kelvin là (lấy 273)",
       "en": "4. A forecast says Ha Noi will be 25 °C to 29 °C. In kelvin (use 273) this is"
      },
      "chon": [
       {
        "vi": "từ 302 K đến 306 K.",
        "en": "302 K to 306 K."
       },
       {
        "vi": "từ 298 K đến 302 K.",
        "en": "298 K to 302 K."
       },
       {
        "vi": "từ 290 K đến 294 K.",
        "en": "290 K to 294 K."
       },
       {
        "vi": "từ 295 K đến 299 K.",
        "en": "295 K to 299 K."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "25 + 273 = 298 K; 29 + 273 = 302 K.",
       "en": "25 + 273 = 298 K; 29 + 273 = 302 K."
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
     "Question three asks for the statement that is not correct.",
     "Câu 3 hỏi phát biểu không đúng."
    ]
   ],
   "hoiGV": [
    [
     "In question 1, what does 1.8t + 32 give?",
     "Ở câu 1, 1,8t + 32 cho ta đại lượng gì?",
     "Degrees Fahrenheit (độ F)."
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
     "forecast",
     "/ˈfɔːkɑːst/",
     "dự báo"
    ],
    [
     "division",
     "/dɪˈvɪʒn/",
     "độ chia"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): trực quan (quan sát các loại nhiệt kế), đàm thoại gợi mở · Kĩ thuật: chia nhóm, đặt câu hỏi. — Câu 1–3 theo PowerPoint KGV (Câu 1, 2, 4); câu 4 theo PowerPoint PPTVL 12 (Câu 1, sửa phương án D “295 K đến 399 K” – lỗi gõ – thành 295 K đến 299 K). Đáp án đã kiểm tra lại."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trắc nghiệm đúng – sai: chọn nhiệt kế",
    "en": "True or false: choosing a thermometer"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Loại nhiệt kế",
        "en": "Thermometer"
       },
       {
        "vi": "Thang đo",
        "en": "Range"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thuỷ ngân",
         "en": "Mercury"
        },
        {
         "vi": "−10 °C đến 110 °C",
         "en": "−10 °C to 110 °C"
        }
       ],
       [
        {
         "vi": "Rượu",
         "en": "Alcohol"
        },
        {
         "vi": "−30 °C đến 60 °C",
         "en": "−30 °C to 60 °C"
        }
       ],
       [
        {
         "vi": "Kim loại",
         "en": "Metal"
        },
        {
         "vi": "0 °C đến 400 °C",
         "en": "0 °C to 400 °C"
        }
       ],
       [
        {
         "vi": "Y tế",
         "en": "Clinical"
        },
        {
         "vi": "34 °C đến 42 °C",
         "en": "34 °C to 42 °C"
        }
       ]
      ]
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Có thể dùng nhiệt kế thuỷ ngân trên để đo nhiệt độ nước đang sôi.",
        "en": "The mercury thermometer can measure boiling water.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 100 °C nằm trong thang −10 °C đến 110 °C.",
         "en": "True: 100 °C is inside −10 °C to 110 °C."
        }
       },
       {
        "vi": "Có thể dùng nhiệt kế y tế để đo nhiệt độ không khí trong phòng.",
        "en": "The clinical thermometer can measure room air.",
        "dung": false,
        "giai": {
         "vi": "Sai: nhiệt độ phòng thường dưới 34 °C, ngoài thang đo.",
         "en": "False: room temperature is usually below 34 °C, outside its range."
        }
       },
       {
        "vi": "Có thể dùng nhiệt kế rượu để đo nhiệt độ của bàn là đang nóng.",
        "en": "The alcohol thermometer can measure a hot iron.",
        "dung": false,
        "giai": {
         "vi": "Sai: bàn là nóng hơn 60 °C nhiều; dùng nhiệt kế kim loại.",
         "en": "False: a hot iron is far above 60 °C; use the metal thermometer."
        }
       },
       {
        "vi": "Có thể chế tạo nhiệt kế dựa vào điện trở của dây kim loại thay đổi theo nhiệt độ.",
        "en": "We can make a thermometer from the change of a metal wire's resistance with temperature.",
        "dung": true,
        "giai": {
         "vi": "Đúng: nhiệt kế điện trở.",
         "en": "True: a resistance thermometer."
        }
       },
       {
        "vi": "Đơn vị đo nhiệt độ trong hệ SI là độ C (°C).",
        "en": "The SI unit of temperature is the degree Celsius (°C).",
        "dung": false,
        "giai": {
         "vi": "Sai: đơn vị SI là kelvin (K).",
         "en": "False: the SI unit is the kelvin (K)."
        }
       },
       {
        "vi": "Nước đá tinh khiết đang tan có nhiệt độ 273 °F.",
        "en": "Pure melting ice is at 273 °F.",
        "dung": false,
        "giai": {
         "vi": "Sai: 0 °C = 273,15 K = 32 °F.",
         "en": "False: 0 °C = 273.15 K = 32 °F."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at the table. Then say true or false.",
     "Xem bảng rồi trả lời đúng hay sai."
    ]
   ],
   "hoiGV": [
    [
     "Which thermometer would you choose for a fridge?",
     "Em chọn nhiệt kế nào để đo trong tủ lạnh?",
     "Alcohol (−30 °C to 60 °C) (nhiệt kế rượu)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ],
    [
     "Show your cards!",
     "Giơ thẻ lên!"
    ]
   ],
   "tu": [
    [
     "range",
     "/reɪndʒ/",
     "thang đo, giới hạn đo"
    ],
    [
     "clinical thermometer",
     "/ˈklɪnɪkl θəˈmɒmɪtə(r)/",
     "nhiệt kế y tế"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12 (đúng/sai câu 4 – bảng nhiệt kế; câu 1d; câu 2b) và KGV (đúng/sai về nguyên tắc nhiệt kế). Đáp án đã kiểm tra lại."
  },
  {
   "phut": 4,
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
         "vi": "Một vật được làm lạnh từ 25 °C xuống 5 °C. Nhiệt độ theo thang Kelvin giảm bao nhiêu?",
         "en": "An object is cooled from 25 °C to 5 °C. By how much does its kelvin temperature fall?"
        },
        "chon": [
         "30 K",
         "64 K",
         "20 K",
         "−20 K"
        ],
        "dung": 2,
        "dap": {
         "vi": "Giảm 20 K (ΔT = Δt).",
         "en": "It falls by 20 K (ΔT = Δt)."
        }
       },
       {
        "cau": {
         "vi": "Theo thang Kelvin, nước đang sôi (ở áp suất tiêu chuẩn) có nhiệt độ khoảng",
         "en": "On the Kelvin scale, boiling water (at standard pressure) is at about"
        },
        "chon": [
         "273 K",
         "373 K",
         "212 K",
         "312 K"
        ],
        "dung": 1,
        "dap": {
         "vi": "100 + 273 = 373 K.",
         "en": "100 + 273 = 373 K."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm.",
         "en": "Lucky box! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Nhiệt kế đo từ 273 K đến 1 273 K. Phạm vi đo theo thang Celsius xấp xỉ là",
         "en": "A thermometer reads from 273 K to 1 273 K. Its range in Celsius is about"
        },
        "chon": [
         "0 °C đến 1 000 °C / 0 °C to 1 000 °C",
         "0 °C đến 100 °C / 0 °C to 100 °C",
         "273 °C đến 1 273 °C / 273 °C to 1 273 °C",
         "134 °C đến 689 °C / 134 °C to 689 °C"
        ],
        "dung": 0,
        "dap": {
         "vi": "273 − 273 = 0 °C; 1 273 − 273 = 1 000 °C.",
         "en": "273 − 273 = 0 °C; 1 273 − 273 = 1 000 °C."
        }
       },
       {
        "cau": {
         "vi": "Nhiệt kế thuỷ ngân **không thể** đo được nhiệt độ nào?",
         "en": "What can a mercury thermometer **not** measure?"
        },
        "chon": [
         "Nước đá đang tan / melting ice",
         "Cơ thể người / the human body",
         "Khí quyển / the air",
         "Lò luyện kim / a steel furnace"
        ],
        "dung": 3,
        "dap": {
         "vi": "Lò luyện kim có nhiệt độ hàng nghìn độ, vượt xa giới hạn đo.",
         "en": "A steel furnace is thousands of degrees, far above its range."
        }
       },
       {
        "cau": {
         "vi": "Theo thang Celsius, khoảng từ nhiệt độ nóng chảy của nước đá đến nhiệt độ sôi của nước được chia thành mấy phần?",
         "en": "On the Celsius scale, how many parts lie between the melting point of ice and the boiling point of water?"
        },
        "chon": [
         "10",
         "100",
         "180",
         "273"
        ],
        "dung": 1,
        "dap": {
         "vi": "100 phần bằng nhau, mỗi phần 1 °C.",
         "en": "100 equal parts, each 1 °C."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn.”",
         "en": "Read aloud in English: the rule for the direction of heat flow."
        },
        "dap": {
         "vi": "“Heat flows from a hotter object to a colder object.”",
         "en": "“Heat flows from a hotter object to a colder object.”"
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
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Box number three, please (đội chọn một hộp, nói bằng tiếng Anh: “Box number …”)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss.",
     "Các em có mười giây để bàn."
    ]
   ],
   "tu": [
    [
     "furnace",
     "/ˈfɜːnɪs/",
     "lò nung, lò luyện"
    ],
    [
     "range",
     "/reɪndʒ/",
     "phạm vi đo"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Câu 5, 6, 7) và PPTVL 12 (Câu 9, 10). Đáp án đã kiểm tra lại. Rà soát theo tài liệu tập huấn (13/12/2026): 5 → 4 phút để tiết 2 không quá 45 phút – mở khoảng 4–5 hộp, còn giờ mới mở tiếp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: chênh lệch nhiệt độ",
    "en": "Application: temperature differences"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vận dụng 1:** Bản tin thời tiết báo nhiệt độ trung bình ngày – đêm là 24 °C – 17 °C. Chênh lệch nhiệt độ này theo thang Kelvin là bao nhiêu? Nhận xét.",
      "en": "**Application 1:** A weather report gives 24 °C by day and 17 °C at night. What is the difference in kelvin? Comment."
     }
    },
    {
     "p": {
      "vi": "→ Celsius: 24 − 17 = 7 °C. Kelvin: 297,15 − 290,15 = **7 K**. Chênh lệch nhiệt độ ở hai thang **bằng nhau**.",
      "en": "→ Celsius: 24 − 17 = 7 °C. Kelvin: 297.15 − 290.15 = **7 K**. The difference is **the same** on both scales."
     }
    },
    {
     "p": {
      "vi": "**Vận dụng 2:** Ngày 22/01/1943 ở Spearfish (South Dakota, Hoa Kỳ), lúc 7 h 30 sáng nhiệt độ ngoài trời là −20 °C; hai phút sau tăng lên 7,2 °C. Tính tốc độ tăng nhiệt độ trung bình theo K/s.",
      "en": "**Application 2:** On 22 January 1943 in Spearfish (South Dakota, USA), at 7:30 a.m. the air was −20 °C; two minutes later it was 7.2 °C. Find the average rate of temperature rise in K/s."
     }
    },
    {
     "p": {
      "vi": "→ ΔT = 7,2 − (−20) = 27,2 °C = 27,2 K; Δt = 2 · 60 = 120 s → 27,2 / 120 ≈ **0,23 K/s**.",
      "en": "→ ΔT = 7.2 − (−20) = 27.2 °C = 27.2 K; time = 2 × 60 = 120 s → 27.2 / 120 ≈ **0.23 K/s**."
     }
    }
   ],
   "giang": [
    [
     "A difference of seven degrees Celsius is seven kelvin.",
     "Chênh lệch 7 °C cũng là 7 K."
    ],
    [
     "In Spearfish, the temperature rose more than twenty-seven degrees in just two minutes!",
     "Ở Spearfish, nhiệt độ tăng hơn 27 độ chỉ trong hai phút!"
    ]
   ],
   "hoiGV": [
    [
     "Why didn't we need to add 273 in application 2?",
     "Vì sao ở vận dụng 2 không cần cộng 273?",
     "Because ΔT = Δt; we only need the difference (chỉ cần hiệu nhiệt độ)."
    ]
   ],
   "lenh": [
    [
     "Solve both problems in your notebook.",
     "Giải hai bài vào vở."
    ]
   ],
   "tu": [
    [
     "average rate",
     "/ˈævərɪdʒ reɪt/",
     "tốc độ trung bình"
    ],
    [
     "weather report",
     "/ˈweðə rɪˈpɔːt/",
     "bản tin thời tiết"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, “Vận dụng 1, 2” (PowerPoint ghi SGK tr.20 – không có trong SGK, dùng làm bài vận dụng bổ sung; số liệu Spearfish: −4 °F → 45 °F, tức −20 °C → 7,2 °C); đã tính lại: 7 K; 27,2/120 = 0,2267 ≈ 0,23 K/s. Lưu ý kí hiệu: trong SGK, Δt cũng dùng cho độ biến thiên nhiệt độ Celsius – ở đây viết rõ “thời gian = 120 s” để học sinh khỏi nhầm."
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
        "temperature",
        "nhiệt độ"
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "triple point",
        "điểm ba"
       ],
       [
        "kelvin",
        "ken-vin (K)"
       ],
       [
        "degree Celsius",
        "độ C"
       ],
       [
        "boiling point",
        "nhiệt độ sôi"
       ],
       [
        "melting point",
        "nhiệt độ nóng chảy"
       ],
       [
        "thermometer",
        "nhiệt kế"
       ],
       [
        "thermocouple",
        "cặp nhiệt điện"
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
     "What is the SI unit of temperature?",
     "Đơn vị SI của nhiệt độ là gì?",
     "The kelvin, K."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Mỗi đội cử 1 bạn lên ghép; bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là phần kiểm tra nhanh từ vựng cuối bài theo tài liệu Bộ GD&ĐT – 6 cặp temperature, thermal equilibrium, absolute zero, triple point, thermometer, thermocouple là từ khoá của bảng từ vựng Lesson 12.3 (slide 4); nghĩa “trạng thái cân bằng nhiệt”, “độ không tuyệt đối” ghi đúng như bảng (SGK nói “nhiệt độ không tuyệt đối” – đều được)."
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
       "vi": "Năng lượng nhiệt truyền từ vật nhiệt độ cao sang vật nhiệt độ thấp; cùng nhiệt độ thì cân bằng nhiệt, không truyền nhiệt.",
       "en": "Heat flows from higher to lower temperature; at the same temperature there is thermal equilibrium and no heat flow."
      },
      {
       "vi": "Thang Celsius: 0 °C (nước đá tan), 100 °C (nước sôi), 1 °C = 1/100 khoảng cách hai mốc.",
       "en": "Celsius: 0 °C (ice melts), 100 °C (water boils), 1 °C = 1/100 of the interval."
      },
      {
       "vi": "Thang Kelvin: 0 K (không tuyệt đối), 273,16 K (điểm ba của nước), 1 K = 1/273,16 khoảng cách hai mốc; 1 K = 1 °C về độ lớn.",
       "en": "Kelvin: 0 K (absolute zero), 273.16 K (triple point of water), 1 K = 1/273.16 of the interval; 1 K is the same size as 1 °C."
      },
      {
       "vi": "T (K) = t (°C) + 273,15; ΔT = Δt. Nhiệt kế đo nhiệt độ qua một đại lượng phụ thuộc nhiệt độ.",
       "en": "T (K) = t (°C) + 273.15; ΔT = Δt. A thermometer uses a quantity that depends on temperature."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: nước lạnh → nhiệt từ tay sang nước; nước nóng → nhiệt từ nước sang tay.",
      "en": "Back to the warm-up: cold water → heat flows from your hand to the water; hot water → from the water to your hand."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up the key points of today's lesson.",
     "Cùng tổng kết các ý chính của bài hôm nay."
    ],
    [
     "Remember: T equals t plus 273.15.",
     "Nhớ: T bằng t cộng 273,15."
    ]
   ],
   "hoiGV": [
    [
     "What is 0 K in degrees Celsius?",
     "0 K bằng bao nhiêu độ C?",
     "−273.15 °C."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Tổng kết”. Gọi lại câu trả lời của học sinh ở slide khởi động."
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
       "vi": "Ghi nhớ kiến thức; làm bài tập trong sách bài tập và đề luyện tập Bài 3 trên trang.",
       "en": "Review the lesson; do the workbook exercises and the Lesson 3 practice test on the website."
      },
      {
       "vi": "**Sản phẩm số:** hoàn thiện bảng tính dữ liệu truyền nhiệt có biểu đồ (1.3.NC1b) và bộ chuyển đổi °C ↔ K (5.2.NC1b); ghi hai nguồn đã tra cứu về nhiệt độ không tuyệt đối (1.1.NC1b).",
       "en": "**Digital product:** finish the heat-transfer spreadsheet with its chart (1.3.NC1b) and the °C ↔ K converter (5.2.NC1b); list two sources you used about absolute zero (1.1.NC1b)."
      },
      {
       "vi": "**AI (NLd, NLb):** hoàn thiện sơ đồ ba khối của hệ thống cảnh báo của nhóm, kèm hai quy tắc bảo vệ dữ liệu riêng tư.",
       "en": "**AI (NLd, NLb):** finish your group's three-box warning system, with two rules to protect private data."
      },
      {
       "vi": "Chuẩn bị Bài 4. Nhiệt dung riêng.",
       "en": "Prepare Lesson 4. Specific heat capacity."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your spreadsheet and your AI warning system.",
     "Bài về nhà: hoàn thiện bảng tính và hệ thống AI cảnh báo."
    ],
    [
     "Next time: specific heat capacity.",
     "Buổi sau: nhiệt dung riêng."
    ]
   ],
   "hoiGV": [
    [
     "What will you bring next lesson?",
     "Buổi sau em mang theo gì?",
     "The spreadsheet file and the group design (tệp bảng tính và bản thiết kế nhóm)."
    ]
   ],
   "lenh": [
    [
     "Send your files before the next lesson.",
     "Gửi tệp trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "specific heat capacity",
     "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nhiệt dung riêng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (sửa tên bài sau theo SGK: Bài 4. Nhiệt dung riêng). Sản phẩm đáp ứng năng lực số 1.1, 1.3, 5.2 và NLd, NLb (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 4. Nhiệt dung riêng.",
      "en": "See you in Lesson 4. Specific heat capacity."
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
