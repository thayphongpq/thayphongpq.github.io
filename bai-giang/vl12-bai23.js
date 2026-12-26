/* Bài giảng song ngữ – Vật lí 12 – Chương IV. Vật lí hạt nhân – Bài 23. Hiện tượng phóng xạ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 4 tiết, tuần 30, 31, 32; yêu cầu cần đạt,
     năng lực số 1.2.NC1b, 3.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLb.
   - PowerPoint bộ KGV: "Bài 23 Hiện tượng phóng xạ - VẬT LÍ 12 -.pptx" (fileId 1q4DQD-sYFP_J-SKO3HzHiCcTJdAqXlYg): ô chữ
     “Vượt chướng ngại vật” 7 hàng ôn Bài 22, câu hỏi Becquerel (dấu chữ thập trên phim), buồng sương, phiếu học tập 1–4, ống đếm
     Geiger–Müller và Bảng 23.1, các dạng phóng xạ α, β, γ, bảng so sánh, định luật phóng xạ, độ phóng xạ, phiếu 3 (Flortaucipir, ¹⁸F),
     “Em có biết” (carbon-14), trạm 1–2 (tác hại, biển cảnh báo), nguyên tắc an toàn, luyện tập 1–2, vòng quay may mắn 6 câu, nhiệm vụ về nhà.
   - PowerPoint bộ PPTVL 12: "Bài 23 Hiện tượng phóng xạ - VẬT LÍ 12 - (1).pptx" (fileId 1xCHO9lUfk3-JTlqFtI0cjvkMUulzZ32G) –
     GẦN NHƯ TRÙNG HOÀN TOÀN với bộ KGV (cùng một bản, chỉ sửa vài lỗi chính tả, bỏ dòng tên tác giả). Thư mục PPTVL 12 không có tệp
     Bài 23 nào khác → bài giảng dựa vào một nội dung PowerPoint duy nhất, bổ sung theo SGK và phụ lục.
   - Trang bài học bai/vl12-b23-phong-xa.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b23-dinh-luat-phong-xa.svg.
   Công cụ đọc PowerPoint chỉ trả chữ: mọi phương trình, kí hiệu hạt nhân, hình và Bảng 23.1 đều bị mất → phương trình được viết lại theo
   SGK; hình vẽ lại thành sơ đồ SVG trong thư mục vl12-bai23/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Bảng 23.1 (số đếm mỗi 5 s) bị mất số liệu → slide dùng SỐ LIỆU MINH HOẠ, có ghi rõ trên slide.
   - Các hạt nhân bị mất trong câu hỏi (viết phương trình α, β, γ; Luyện tập 1 câu 1) → thay bằng các phân rã có thật chắc chắn:
     ²²⁶Ra → ²²²Rn + α; ¹⁴C (β⁻); ¹⁸F (β⁺); ⁹⁹ᵐTc (γ); ²³⁸U (α); ²¹⁰Po (α). Ví dụ “244 s, 75% → T = 122 s”: tên đồng vị bị mất, để “một đồng vị”.
   - Luyện tập 2 (mẫu 10 g, T = 7,64 phút): tên đồng vị (và khối lượng mol) bị mất → thay bằng bài tương tự với ¹³¹I (1,0 µg, T = 8,0 ngày),
     tự tính lại. Thầy có thể thay lại số liệu gốc.
   - Vòng quay câu 3: các kí hiệu α, β bị mất; bài giảng hiểu là A: α, B: β⁻, C: β⁻, D: β⁺ → đáp án C (β⁻ không bảo toàn số neutron). Thầy đối chiếu.
   - Slide “Ứng dụng của tia gamma” (KGV) ghi tia gamma dùng “xác định tuổi” đá, cổ vật, Trái Đất: cách nói chưa chính xác – tuổi được xác định
     nhờ định luật phóng xạ (đo lượng đồng vị phóng xạ còn lại, ví dụ ¹⁴C phóng xạ β⁻), không phải nhờ bản thân tia γ → đã viết lại ở slide Vận dụng.
   - Phiếu Trạm 2 ghi “thùng đựng hoá chất độc hại” là nơi có nguy cơ phóng xạ: chỉ đúng khi thùng chứa chất phóng xạ → viết “thùng chứa
     chất thải phóng xạ”. Câu PHT2 ghi “các tia α, β, γ và γ” (lỗi gõ) → sửa.
   - Phiếu 3: tính lại λ ≈ 1,05·10⁻⁴ s⁻¹; N₀ ≈ 9,52·10¹² hạt/mL; sau 1 ngày N ≈ 1,09·10⁹ hạt/mL; còn 10% sau ≈ 365 phút (≈ 6,1 h),
     còn 1% sau ≈ 731 phút (≈ 12,2 h). Luyện tập: 4,75·10¹² hạt đã phân rã, H ≈ 2,49·10¹⁰ Bq; gỗ hoá thạch ≈ 3 820 năm.
   - Ví dụ “Therac-25” (máy xạ trị lỗi phần mềm, thập niên 1980) là bổ sung của người soạn cho mục đạo đức AI (NLb), không có trong PowerPoint.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Kí hiệu hạt nhân viết ²²⁶₈₈Ra (số khối trên, số hiệu nguyên tử dưới); dạng tổng quát viết X (Z, A).
   Tiếng Việt dùng dấu phẩy thập phân (0,693), tiếng Anh dùng dấu chấm (0.693). Liên kết ngoài chỉ có ở khối thiNghiem (slide 15 video, slide 18 mô phỏng).
   Rà soát 13/12/2026: đối chiếu SGK Bài 23 tr104–112 (qua lời giải loigiaihay.com, vietjack.com): bổ sung ví dụ SGK ²³⁵U → ²³¹Th + α (tr106),
     β⁻ ⁹⁰Sr, β⁺ ¹⁸F (tr106), ¹⁵O T = 122 s (tr108), số trang SGK trong meo; nhôm khoảng 1 mm chặn β; tính lại mọi phép tính (365/731 phút; 9,52·10¹²;
     1,09·10⁹; 1,0·10⁻⁶ s⁻¹; 4,75·10¹²; 2,49·10¹⁰ Bq; 3 820 năm; 4,6·10⁹ Bq) – đúng; sửa câu Đúng/Sai về nguồn α (câu tiếng Việt cũ hiểu được theo hai nghĩa),
     câu định nghĩa T tiếng Anh; hình mới phan-ra-alpha.svg, phan-ra-beta.svg, an-toan-phong-xa.svg; he-thong-ai.svg đổi “H > safe limit” thành “dose rate > limit”;
     thêm slide 15 (video PQRl2dZ_vWk, Kit Betts-Masters) và slide 18 (mô phỏng Walter Fendt lawdecay_en), cả hai them; thêm khbd 11 hoạt động; trò chơi slide 29 còn 7 phút
     để tiết 4 đủ 45 phút. Thầy xem lại: Bảng 23.1 vẫn là số liệu minh hoạ (không tìm được số SGK); nội dung video chưa xem được.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (8'), HĐ2.1. (32'), HĐ2.2. (40'), HĐ2.3. (41'), HĐ3. (39'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai23",
 "tomTat": "../#/bai/bai-23-hien-tuong-phong-xa",
 "tieuDe": {
  "vi": "Bài 23. Hiện tượng phóng xạ",
  "en": "Lesson 23. Radioactivity"
 },
 "khbd": {
  "thoiLuong": "4 tiết (180 phút) · tuần 30, 31, 32 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho video thí nghiệm (slide 15) và mô phỏng định luật phóng xạ (slide 18, mở ở thẻ mới).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the video demo (slide 15) and the decay simulation (slide 18, opens in a new tab)."
    },
    {
     "vi": "Phiếu học tập số 1–4, phiếu Trạm 1–2 (theo PowerPoint của thầy); Hình 23.3, 23.9 SGK; thẻ Đúng/Sai cho các đội.",
     "en": "Worksheets 1–4 and station sheets 1–2; Figures 23.3 and 23.9 in the textbook; true/false cards."
    },
    {
     "vi": "Tệp bảng tính mẫu (N theo t, đường xu hướng hàm mũ) để dự phòng khi học sinh không có máy.",
     "en": "A sample spreadsheet (N against t, an exponential trendline) as a backup."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay, bảng con; ôn Bài 22 (phản ứng hạt nhân, bảo toàn số nucleon và điện tích).",
     "en": "Physics 12 textbook, notebook, calculator, mini-whiteboard; review Lesson 22 (nuclear reactions, conservation of nucleon number and charge)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) và công cụ thiết kế (Canva, PowerPoint…) cho infographic.",
     "en": "One phone or computer per group with a spreadsheet app and a design tool (Canva, PowerPoint…) for the infographic."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương của tài liệu (Project 6 “Nuclear Power for Vietnam – A Structured Debate”, tranh biện có cấu trúc về điện hạt nhân ở Việt Nam; phần an toàn phóng xạ của bài này là luận cứ quan trọng). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the guide's end-of-chapter project (Project 6 “Nuclear Power for Vietnam – A Structured Debate”; the radiation-safety part of this lesson gives key arguments). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.23, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "radioactivity",
     "am": "/ˌreɪdiəʊækˈtɪvəti/",
     "nghia": "hiện tượng phóng xạ",
     "cau": "Radioactivity is the process by which an unstable atomic nucleus loses energy by emitting radiation."
    },
    {
     "tu": "radioactive decay",
     "am": "/ˌreɪdiəʊˈæktɪv dɪˈkeɪ/",
     "nghia": "sự phân rã phóng xạ",
     "cau": "During radioactive decay, the nucleus undergoes a transformation to become more stable."
    },
    {
     "tu": "spontaneous",
     "am": "/spɒnˈteɪniəs/",
     "nghia": "tự phát",
     "cau": "Radioactive decay is a spontaneous process: it is not affected by external factors like temperature or pressure."
    },
    {
     "tu": "random",
     "am": "/ˈrændəm/",
     "nghia": "ngẫu nhiên",
     "cau": "The decay of a specific nucleus is random; we cannot predict exactly when it will occur."
    },
    {
     "tu": "half-life",
     "am": "/ˈhɑːf laɪf/",
     "nghia": "chu kì bán rã",
     "cau": "The half-life of a radioactive isotope is the time taken for half of the undecayed nuclei in a sample to decay."
    },
    {
     "tu": "decay constant",
     "am": "/dɪˈkeɪ ˈkɒnstənt/",
     "nghia": "hằng số phân rã",
     "cau": "The decay constant represents the probability of decay of a nucleus per unit time."
    },
    {
     "tu": "activity",
     "am": "/ækˈtɪvəti/",
     "nghia": "độ phóng xạ",
     "cau": "Activity is measured in becquerels, where one becquerel equals one decay per second."
    },
    {
     "tu": "parent nucleus",
     "am": "/ˈpeərənt ˈnjuːkliəs/",
     "nghia": "hạt nhân mẹ",
     "cau": "The unstable nucleus before a decay event occurs is called the parent nucleus."
    },
    {
     "tu": "daughter nucleus",
     "am": "/ˈdɔːtə ˈnjuːkliəs/",
     "nghia": "hạt nhân con",
     "cau": "The new nucleus formed as a result of radioactive decay is known as the daughter nucleus."
    },
    {
     "tu": "background radiation",
     "am": "/ˈbækɡraʊnd ˌreɪdiˈeɪʃn/",
     "nghia": "bức xạ phông / nền",
     "cau": "Before measuring the activity of a source, scientists must account for the background radiation in the room."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, mô tả tính chất",
       "en": "Defining and describing properties"
      },
      "mau": [
       "Radioactive decay is a spontaneous and random process in which an unstable nucleus emits radiation.",
       "The half-life is the time taken for half of the undecayed nuclei to decay."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sự thay đổi của hạt nhân trong phân rã",
       "en": "Describing what happens to a nucleus in a decay"
      },
      "mau": [
       "In alpha decay, the parent nucleus loses two protons and two neutrons.",
       "In beta-minus decay, a neutron changes into a proton, so Z goes up by one."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The decay constant is … per second.",
       "The activity of the sample is … becquerels."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích, lập luận về an toàn",
       "en": "Explaining and reasoning about safety"
      },
      "mau": [
       "Alpha sources are dangerous inside the body because alpha particles are strongly ionising.",
       "We should keep our distance because the dose decreases with distance."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu 1 về tính ngẫu nhiên, đọc phương trình phân rã, so sánh dự đoán với video, mô tả đồ thị phân rã trong bảng tính, nhận định thông tin trên mạng, trình bày sơ đồ hệ thống AI và sửa câu sai trong trò Đúng hay sai.",
     "en": "Ss produce English when they present Worksheet 1 on randomness, read decay equations aloud, compare their predictions with the video, describe the decay graph in the spreadsheet, judge online claims, present the AI system diagram and correct the false statements in the true-or-false game."
    }
   },
   "c4": {
    "content": {
     "vi": "Phóng xạ tự phát, ngẫu nhiên; các tia α, β⁻, β⁺, γ và phương trình phân rã; định luật phóng xạ N = N₀e^(−λt), chu kì bán rã T, hằng số phân rã λ = ln2/T, độ phóng xạ H = λN (Bq); tác hại và nguyên tắc an toàn phóng xạ.",
     "en": "Spontaneous, random decay; α, β⁻, β⁺ and γ radiation and decay equations; the decay law N = N₀e^(−λt), half-life T, decay constant λ = ln2/T, activity H = λN (Bq); the effects of radiation and safety rules."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đọc phương trình và công thức, nêu kết quả có đơn vị, giải thích nguyên tắc an toàn.",
     "en": "Use the key words and the sentence frames in b) to define, read equations and formulas aloud, give results with units and explain safety rules."
    },
    "cognition": {
     "vi": "Phân tích số đếm để nhận ra tính ngẫu nhiên, áp dụng bảo toàn A, Z, đổi đơn vị thời gian, tính λ, H, N theo định luật phóng xạ, đọc đồ thị và đường xu hướng, kiểm chứng thông tin và đánh giá rủi ro của hệ thống AI.",
     "en": "Analyse count data to recognise randomness, apply the conservation of A and Z, convert time units, calculate λ, H and N with the decay law, read graphs and trendlines, check online claims and judge the risks of an AI system."
    },
    "culture": {
     "vi": "Phóng xạ trong y học (dược chất phóng xạ, xạ trị) và xác định tuổi bằng carbon-14; biển cảnh báo phóng xạ; trách nhiệm của con người khi dùng AI trong an toàn bức xạ; Becquerel, Marie Curie.",
     "en": "Radioactivity in medicine (radiopharmaceuticals, radiotherapy) and carbon-14 dating; the radiation warning sign; human responsibility when AI is used for radiation safety; Becquerel and Marie Curie."
    }
   },
   "phieu": {
    "tomTat": [
     "Radioactive decay is the spontaneous and random process by which an unstable nucleus loses energy by emitting radiation (alpha, beta or gamma). It is not affected by environmental factors such as temperature or pressure.",
     "The activity H of a source is the number of decays per second (unit: becquerel, Bq). It is proportional to the number of undecayed nuclei N: H = λN, where λ is the decay constant (unit: s⁻¹). The guide writes the activity as A; our textbook writes H.",
     "The number of undecayed nuclei and the activity decrease exponentially with time: N = N₀e^(−λt) = N₀·2^(−t/T) and H = H₀e^(−λt). The half-life T (also written t½) is related to the decay constant by λ = ln2/T ≈ 0.693/T."
    ],
    "viDu": {
     "de": "A radioactive isotope, iodine-131, has a half-life of 8.0 days. An initial sample in a laboratory contains 4.0 × 10²⁰ undecayed nuclei. Determine the decay constant of this isotope in s⁻¹ and calculate the initial activity of the sample.",
     "buoc": [
      "Step 1 – Identify the known values and convert to SI units: T = 8.0 days = 8.0 × 24 × 3600 = 691 200 s; N₀ = 4.0 × 10²⁰.",
      "Step 2 – Write the formulas: λ = ln2/T; H₀ = λN₀.",
      "Step 3 – Substitute and conclude: λ = 0.693/691 200 ≈ 1.0 × 10⁻⁶ s⁻¹. H₀ = (1.0 × 10⁻⁶) × (4.0 × 10²⁰) = 4.0 × 10¹⁴ Bq."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each term with its meaning.",
      "cap": [
       [
        "half-life",
        "the time taken for half of the undecayed nuclei to decay"
       ],
       [
        "activity",
        "the number of decays per second"
       ],
       [
        "decay constant",
        "the probability that a nucleus decays per unit time"
       ],
       [
        "daughter nucleus",
        "the new nucleus formed by the decay"
       ]
      ],
      "dap": "half-life – the time for half of the undecayed nuclei to decay; activity – the number of decays per second; decay constant – the probability of decay per unit time; daughter nucleus – the new nucleus formed by the decay."
     },
     {
      "loai": "chon",
      "de": "Which of the following makes a sample of radium decay faster?",
      "chon": [
       "Heating it to 1 000 °C",
       "Putting it under a very high pressure",
       "Turning it into a chemical compound",
       "None of the above"
      ],
      "dung": 3,
      "dap": "D. Radioactive decay is spontaneous: it happens inside the nucleus and is not affected by temperature, pressure or chemical changes."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "We can predict exactly when a particular nucleus will decay.",
        "dung": false
       },
       {
        "en": "The half-life of an isotope does not depend on the size of the sample.",
        "dung": true
       },
       {
        "en": "After two half-lives, one quarter of the original nuclei remain undecayed.",
        "dung": true
       },
       {
        "en": "The activity of a radioactive sample stays constant over time.",
        "dung": false
       }
      ],
      "dap": "a False: decay is random; we can only give the probability of decay. b True: T is a constant of the isotope. c True: N = N₀/2² = N₀/4. d False: H = λN decreases as N decreases."
     },
     {
      "loai": "tinh",
      "de": "A radioactive source contains 2.5 × 10¹⁵ nuclei of an isotope with a decay constant of 3.2 × 10⁻⁵ s⁻¹. Determine its activity in becquerels (Bq).",
      "dap": "H = λN = 3.2 × 10⁻⁵ × 2.5 × 10¹⁵ = 8.0 × 10¹⁰ Bq."
     },
     {
      "loai": "tinh",
      "de": "A radioactive sample of cobalt-60 has a half-life of 5.3 years. Calculate its decay constant in s⁻¹ (take 1 year = 3.15 × 10⁷ s).",
      "dap": "T = 5.3 × 3.15 × 10⁷ ≈ 1.67 × 10⁸ s. λ = ln2/T = 0.693/(1.67 × 10⁸) ≈ 4.2 × 10⁻⁹ s⁻¹."
     },
     {
      "loai": "tinh",
      "de": "The initial activity of a radioactive sample is 800 Bq. Its half-life is 12 hours. Calculate the activity remaining after exactly 48 hours.",
      "dap": "t/T = 48/12 = 4 half-lives. H = H₀·2^(−4) = 800/16 = 50 Bq."
     },
     {
      "loai": "tinh",
      "de": "Strontium-90 decays with a decay constant of 0.024 year⁻¹. A sample initially contains 5.0 × 10¹⁰ undecayed nuclei. Determine the time it takes for the number of undecayed nuclei to decrease to 1.25 × 10¹⁰.",
      "dap": "N/N₀ = 1.25 × 10¹⁰/5.0 × 10¹⁰ = 1/4 = e^(−λt), so t = ln4/λ = 1.386/0.024 ≈ 58 years. (Check: T = 0.693/0.024 ≈ 28.9 years, and 1/4 is left after two half-lives ≈ 58 years.)"
     },
     {
      "loai": "giaiThich",
      "de": "State what is meant by radioactive decay and explain why it is described as both spontaneous and random. A student measures 340 counts per minute near a source and 20 counts per minute when the source is taken away. What is the count rate due to the source? Why must the background radiation be subtracted?",
      "dap": "Radioactive decay is the process in which an unstable nucleus changes into another nucleus and emits radiation. It is spontaneous because it happens by itself and is not affected by external factors such as temperature or pressure; it is random because we cannot predict when a particular nucleus will decay. Count rate from the source = 340 − 20 = 320 counts per minute. The background radiation (from rocks, cosmic rays, the air…) is always present, so it must be subtracted to get the count rate of the source alone."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 23, Lesson 12.23, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã kiểm tra lại mọi phép tính (I-131: 1,0·10⁻⁶ s⁻¹, 4,0·10¹⁴ Bq; 4,2·10⁻⁹ s⁻¹; 8,0·10¹⁰ Bq; 50 Bq; ≈ 58 năm) – số liệu của tài liệu đúng. Đã chỉnh kí hiệu cho khớp SGK: độ phóng xạ H (tài liệu viết A), chu kì bán rã T (tài liệu viết t½); ghi tên đồng vị cobalt-60 cho mẫu có T = 5,3 năm. Thêm câu nối cột, trắc nghiệm, đúng/sai và ý trừ bức xạ phông trong câu giải thích."
   },
   "docCongThuc": [
    [
     "N = N₀e^(−λt)",
     "N equals N nought e to the minus lambda t",
     "The number of undecayed nuclei decreases exponentially with time."
    ],
    [
     "N = N₀·2^(−t/T)",
     "N equals N nought times two to the minus t over T",
     "After each half-life, the number of undecayed nuclei is halved."
    ],
    [
     "λ = ln2/T",
     "lambda equals l n two over T / the natural log of two over T",
     "The decay constant equals 0.693 divided by the half-life."
    ],
    [
     "H = λN",
     "H equals lambda N",
     "The activity equals the decay constant times the number of undecayed nuclei."
    ],
    [
     "1 Bq = 1 s⁻¹",
     "one becquerel equals one decay per second",
     "The SI unit of activity."
    ],
    [
     "4.0 × 10¹⁴ Bq",
     "four point oh times ten to the fourteen becquerels",
     "How to read a large activity in scientific notation."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng tính tự phát, ngẫu nhiên của phân rã và tính chất các tia α, β, γ; viết đúng phương trình phân rã.",
      "en": "States that decay is spontaneous and random, describes α, β and γ rays and writes decay equations correctly."
     },
     {
      "vi": "Tính đúng λ, H, N, t theo định luật phóng xạ, đổi đơn vị thời gian đúng (H tính theo Bq khi T đổi ra giây).",
      "en": "Calculates λ, H, N and t with the decay law, converting time units correctly (T in seconds for H in Bq)."
     },
     {
      "vi": "Nêu và giải thích ba nguyên tắc an toàn phóng xạ, nhận biết biển cảnh báo.",
      "en": "States and explains the three rules of radiation safety and recognises the warning sign."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: radioactive decay, spontaneous, random, half-life, decay constant, activity.",
      "en": "Uses the key words correctly: radioactive decay, spontaneous, random, half-life, decay constant, activity."
     },
     {
      "vi": "Đọc đúng công thức “N equals N nought e to the minus lambda t”, đơn vị “becquerels” và nói câu giải thích theo mẫu.",
      "en": "Reads “N equals N nought e to the minus lambda t” and the unit “becquerels” correctly and explains using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức liên hệ λ và T, công thức độ phóng xạ; đọc chúng bằng tiếng Anh.",
      "en": "Write the formula linking λ and T and the formula for activity, and read them aloud in English."
     },
     {
      "vi": "Một mẫu có 1 000 hạt nhân, T = 2 giờ. Sau 6 giờ còn bao nhiêu hạt nhân chưa phân rã?",
      "en": "A sample has 1 000 nuclei and T = 2 hours. How many undecayed nuclei are left after 6 hours?"
     },
     {
      "vi": "Nêu nghĩa tiếng Việt của half-life, daughter nucleus, background radiation và viết một câu tiếng Anh dùng một trong ba từ.",
      "en": "Give the Vietnamese meaning of half-life, daughter nucleus and background radiation, and write one English sentence with one of them."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Vì sao một số hạt nhân tự biến đổi? (8 phút)",
     "en": "Activity 1. Warm-up: why do some nuclei change by themselves? (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu bài; ôn Bài 22; tạo nhu cầu tìm hiểu “phóng xạ là gì?” (SGK tr.104).",
     "en": "Know the objectives; review Lesson 22; raise the question “What is radioactivity?” (textbook p.104)."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số – AI; ô chữ 5 hàng, từ khoá DECAY; tình huống Becquerel và tấm phim ảnh bị đen.",
     "en": "Objectives; the digital skills and AI table; a 5-row crossword with the keyword DECAY; Becquerel's darkened photographic film."
    },
    "sanPham": {
     "vi": "Đáp án ô chữ, từ khoá DECAY; các dự đoán ban đầu của học sinh ghi ở góc bảng.",
     "en": "Crossword answers, the keyword DECAY; students' first predictions on the board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu slide 1–3, nêu mục tiêu và các hoạt động số (3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chia lớp 4 đội chơi ô chữ (slide 5); chiếu tình huống Becquerel (slide 6), hỏi “What acted on the film in the dark?”.",
      "en": "T shows slides 1–3 and presents the objectives and the digital activities (3 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T divides the class into 4 teams for the crossword (slide 5); T shows Becquerel's story (slide 6) and asks “What acted on the film in the dark?”.",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 23: radioactivity.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu Bài 23: Hiện tượng phóng xạ."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "There was no light. What acted on the film in the dark?",
        "Không có ánh sáng. Cái gì đã tác dụng lên phim trong bóng tối?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, nghe gợi ý tiếng Anh, đánh vần đáp án (mở khoảng 3 hàng rồi đoán từ khoá); học sinh suy nghĩ 30 giây rồi trao đổi với bạn bên cạnh về tình huống Becquerel.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a row, listen to the English clue and spell the answer (about 3 rows, then guess the keyword); Ss think for 30 seconds about Becquerel's story, then talk to their partner.",
      "noi": [
       [
        "Listen and repeat: radioactivity, spontaneous, daughter nucleus.",
        "Nghe và nhắc lại: radioactivity, spontaneous, daughter nucleus."
       ],
       [
        "Think for thirty seconds, then tell your partner.",
        "Suy nghĩ ba mươi giây rồi nói với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng được cộng điểm; vài học sinh nêu dự đoán, GV ghi lên góc bảng.",
      "en": "Teams with correct answers get points; a few Ss give their predictions and T writes them in the corner of the board.",
      "noi": [
       [
        "Spell the word, please.",
        "Em đánh vần từ đó nhé."
       ],
       [
        "What do you think came out of the uranium rock?",
        "Em nghĩ cái gì phát ra từ hòn đá uranium?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt từ khoá DECAY, dẫn vào mục I: có những hạt nhân tự biến đổi và phát ra tia không nhìn thấy.",
      "en": "T confirms the keyword DECAY and leads into Part I: some nuclei change by themselves and give out invisible rays.",
      "noi": [
       [
        "The keyword is DECAY. Some nuclei change by themselves and give out invisible rays.",
        "Từ khoá là DECAY. Có những hạt nhân tự biến đổi và phát ra tia không nhìn thấy."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ (32 phút)",
     "en": "Activity 2.1. The nature of radioactivity and the types of radiation (32 min)"
    },
    "slide": [
     7,
     15
    ],
    "tiet": 1,
    "phut": 32,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu định nghĩa hiện tượng phóng xạ, hạt nhân mẹ – con; nêu được phóng xạ tự phát, không điều khiển được và có tính ngẫu nhiên. Kể tên các dạng phóng xạ α, β, γ; nêu bản chất, tính chất tia α; viết được phương trình phân rã α. Nêu bản chất, tính chất tia β⁻, β⁺, γ; viết phương trình phân rã β; so sánh khả năng ion hoá, đâm xuyên, độ lệch của ba loại tia.",
     "en": "Define radioactivity, parent and daughter nuclei; state that decay is spontaneous, cannot be controlled and is random. Name α, β and γ radiation; state the nature and properties of α rays; write α decay equations. State the nature and properties of β⁻, β⁺ and γ rays; write β decay equations; compare ionising power, penetration and deflection."
    },
    "noiDung": {
     "vi": "Định nghĩa; Hoạt động SGK tr.104 (Phiếu học tập 1: nhiệt độ, áp suất không ảnh hưởng); ống đếm Geiger–Müller và Bảng 23.1, Hoạt động SGK tr.105. Sơ đồ tia lệch trong điện trường; tia α là hạt nhân ⁴₂He, ion hoá mạnh, đâm xuyên yếu; ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He; Câu hỏi 1 SGK tr.106: ²³⁵₉₂U → ²³¹₉₀Th + ⁴₂He. Câu hỏi 2 SGK tr.106 (⁹⁰Sr β⁻, ¹⁸F β⁺); tia γ và ⁹⁹ᵐTc (Câu hỏi SGK tr.107); Phiếu học tập 2 và bảng so sánh (Hoạt động SGK tr.107, Hình 23.3); video thí nghiệm chắn tia bằng giấy, nhôm, chì.",
     "en": "The definition; Activity on p.104 (Worksheet 1); the Geiger–Müller tube and Table 23.1, Activity on p.105. The deflection diagram; α particles are ⁴₂He nuclei, strongly ionising, weakly penetrating; the Ra-226 equation; Question 1 on p.106. Question 2 on p.106; γ rays and ⁹⁹ᵐTc (p.107); Worksheet 2 and the comparison table (Activity on p.107, Fig. 23.3); a video of paper, aluminium and lead absorbers."
    },
    "sanPham": {
     "vi": "Định nghĩa trong vở; Phiếu học tập 1; nhận xét: số đếm mỗi khoảng 5 s khác nhau, không đoán trước được. Phương trình phân rã α của ²³⁸U trên bảng con: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. Phương trình β⁻ của ⁹⁰Sr, β⁺ của ¹⁸F; Phiếu học tập 2 hoàn thành; dự đoán và kết quả quan sát video.",
     "en": "The definition in notebooks; Worksheet 1; the comment that counts in each 5 s differ and cannot be predicted. The α decay equation of ²³⁸U on mini-whiteboards. Equations for ⁹⁰Sr and ¹⁸F; completed Worksheet 2; predictions and observations from the video."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu định nghĩa (slide 7), giao nhóm làm Phiếu học tập 1 trong 5 phút (slide 8); chiếu ống đếm G–M và bảng số đếm (slide 9), hỏi “Can we predict the next count?”. GV chiếu slide 10, hỏi vì sao tia α và β lệch ngược chiều; chiếu slide 11 và hình phân rã α, yêu cầu viết phương trình phân rã α của ²³⁸U. GV chiếu slide 12–13 và hình phân rã β, giao viết phương trình; giao nhóm làm Phiếu học tập 2 (slide 14, 3 phút); slide 15: yêu cầu ghi dự đoán tấm chắn cho từng nguồn rồi chiếu video.",
      "en": "T shows the definition (slide 7) and asks the groups to do Worksheet 1 in 5 minutes (slide 8); T shows the Geiger–Muller counter and the table of counts (slide 9) and asks “Can we predict the next count?”. T shows slide 10 and asks why α and β rays are bent in opposite directions; T shows slide 11 and the picture of α decay, and asks Ss to write the α-decay equation of ²³⁸U. T shows slides 12–13 and the picture of β decay and asks Ss to write the equations; T asks the groups to do Worksheet 2 (slide 14, 3 minutes); slide 15: Ss write their prediction of which absorber stops each source before T plays the video.",
      "noi": [
       [
        "Work in groups. You have five minutes for Worksheet 1.",
        "Làm việc theo nhóm. Các em có năm phút cho Phiếu học tập 1."
       ],
       [
        "Look at the counts. Can we predict the next count?",
        "Nhìn các số đếm. Ta có đoán được số đếm tiếp theo không?"
       ],
       [
        "Why are alpha and beta rays bent in opposite directions?",
        "Vì sao tia alpha và beta lệch ngược chiều nhau?"
       ],
       [
        "Write the alpha-decay equation of uranium-238 on your mini-whiteboard.",
        "Viết phương trình phân rã alpha của uranium-238 trên bảng con."
       ],
       [
        "Write the beta-minus decay equation. What happens to the proton number?",
        "Viết phương trình phân rã beta trừ. Số proton thay đổi thế nào?"
       ],
       [
        "Predict: which material stops alpha, beta and gamma rays?",
        "Dự đoán: vật liệu nào chặn được tia alpha, beta và gamma?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK tr.104–105, thảo luận; cá nhân so sánh các số trong bảng. Học sinh áp dụng bảo toàn số khối và điện tích, viết trên bảng con. Học sinh viết phương trình, thảo luận nhóm điền bảng so sánh; xem video, theo dõi số đếm.",
      "en": "The groups read textbook pages 104–105 and discuss; individual Ss compare the numbers in the table. Ss apply the conservation of nucleon number and charge and write on their mini-whiteboards. Ss write the equations and discuss in groups to fill in the comparison table; they watch the video and follow the count rate.",
      "noi": [
       [
        "Read pages 104 and 105, then discuss the questions.",
        "Đọc trang 104 và 105, rồi thảo luận các câu hỏi."
       ],
       [
        "Check: is the nucleon number the same on both sides?",
        "Kiểm tra: số nucleon hai vế có bằng nhau không?"
       ],
       [
        "Watch the count rate when the paper is put in front of the source.",
        "Theo dõi số đếm khi đặt tờ giấy trước nguồn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm 2 trình bày Phiếu 1, nhóm khác bổ sung; vài học sinh trả lời câu hỏi về tính ngẫu nhiên. Học sinh giơ bảng con; GV chọn 2 bài để cả lớp nhận xét. Đại diện nhóm trình bày bảng; học sinh đối chiếu dự đoán với video.",
      "en": "Group 2 presents Worksheet 1 and the other groups add to it; a few Ss answer the question about randomness. Ss hold up their mini-whiteboards; T chooses 2 answers for the class to comment on. A representative of each group presents the table; Ss compare their predictions with the video.",
      "noi": [
       [
        "Group two, please present your answers.",
        "Nhóm hai trình bày đáp án nhé."
       ],
       [
        "Use this sentence: “Radioactive decay is random because …”",
        "Dùng mẫu câu: “Phân rã phóng xạ là ngẫu nhiên vì …”"
       ],
       [
        "Hold up your boards, please.",
        "Các em giơ bảng con lên."
       ],
       [
        "Was your prediction correct?",
        "Dự đoán của em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: phóng xạ là quá trình tự phát, ngẫu nhiên, không phụ thuộc điều kiện bên ngoài vì xảy ra ở cấp độ hạt nhân. Lưu ý số liệu Bảng 23.1 trên slide là minh hoạ. GV chốt quy tắc: hạt nhân con có Z giảm 2, A giảm 4. Hết tiết 1. GV chốt: đâm xuyên α < β < γ, ion hoá ngược lại; trong β⁻ một neutron biến thành proton, trong β⁺ một proton biến thành neutron; γ không làm thay đổi A, Z.",
      "en": "T concludes: radioactive decay is spontaneous and random and does not depend on external conditions, because it happens inside the nucleus. T notes that the data of Table 23.1 on the slide are illustrative. T concludes with the rule: in α decay, the daughter nucleus has Z two less and A four less than the parent nucleus. End of period 1. T concludes: the penetrating power increases from α to β to γ, and the ionising power decreases in the same order; in β⁻ decay a neutron changes into a proton, in β⁺ decay a proton changes into a neutron; γ emission does not change A or Z.",
      "noi": [
       [
        "Radioactive decay is spontaneous and random. Temperature and pressure do not change it.",
        "Phân rã phóng xạ là tự phát và ngẫu nhiên. Nhiệt độ và áp suất không làm thay đổi nó."
       ],
       [
        "In alpha decay, the daughter nucleus has two fewer protons and four fewer nucleons.",
        "Trong phân rã alpha, hạt nhân con ít hơn hai proton và bốn nucleon."
       ],
       [
        "Alpha is the most ionising but the least penetrating. Gamma is the most penetrating.",
        "Alpha ion hoá mạnh nhất nhưng đâm xuyên yếu nhất. Gamma đâm xuyên mạnh nhất."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ (40 phút)",
     "en": "Activity 2.2. The decay law, half-life and activity (40 min)"
    },
    "slide": [
     16,
     21
    ],
    "tiet": 1,
    "phut": 40,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), problem posing and solving (theoretical reasoning), visual aids, modelling (graphs), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Định nghĩa chu kì bán rã, hằng số phóng xạ, độ phóng xạ; vận dụng N = N₀e^(−λt), H = λN, λ = ln2/T. Kiểm chứng định luật phóng xạ bằng mô phỏng; vận dụng định luật để tính thời gian, số hạt nhân, độ phóng xạ; nêu ý tưởng định tuổi bằng ¹⁴C. Dùng bảng tính mô tả định luật phóng xạ dạng hàm mũ và xác định chu kì bán rã (5.2.NC1b).",
     "en": "Define half-life, the decay constant and activity; use N = N₀e^(−λt), H = λN and λ = ln2/T. Test the decay law with a simulation; use it to find times, numbers of nuclei and activity; describe carbon-14 dating. Use a spreadsheet to model the exponential decay law and find the half-life (5.2.NC1b)."
    },
    "noiDung": {
     "vi": "Bảng N theo t = T, 2T, 3T, 4T; đồ thị hàm mũ; ví dụ ¹⁵₈O (SGK tr.108): 75% phân rã sau 244 s ⇒ T = 122 s; đơn vị Bq, Ci (1 Ci = 3,7·10¹⁰ Bq). Mô phỏng Walter Fendt (1 000 hạt nhân, T = 20 s); Phiếu học tập 3 = Câu hỏi SGK tr.109 (¹⁸F, T ≈ 110 phút); “Em có biết” Libby và ¹⁴C. Cột t, công thức =1000*2^(-A2/110) và =1000*EXP(-LN(2)/110*A2); biểu đồ tán xạ, đường xu hướng hàm mũ y = 1000e^(−0,0063x).",
     "en": "A table of N at T, 2T, 3T, 4T; the exponential graph; the ¹⁵₈O example (p.108); the units Bq and Ci. The Walter Fendt simulation; Worksheet 3 = the question on p.109; carbon-14 dating (Libby). Columns of t, the two formulas; a scatter chart and an exponential trendline y = 1000e^(−0.0063x)."
    },
    "sanPham": {
     "vi": "Bảng N/N₀ = 1/2, 1/4, 1/8, 1/16; ba công thức trong vở; lời giải ví dụ T = 122 s. Số đọc N/N₀ ≈ 1/2, 1/4, 1/8; lời giải Phiếu 3: 365 phút, 731 phút; N₀ ≈ 9,52·10¹², sau 1 ngày ≈ 1,09·10⁹ hạt nhân. Tệp bảng tính của nhóm; T đọc trên đồ thị và T = 0,693/λ ≈ 110 phút.",
     "en": "The table of N/N₀; the three formulas in notebooks; the worked example T = 122 s. Readings close to 1/2, 1/4, 1/8; Worksheet 3 answers: 365 min, 731 min; N₀ ≈ 9.52 × 10¹², about 1.09 × 10⁹ after one day. Each group's spreadsheet; T read from the graph and T = 0.693/λ ≈ 110 min."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu slide 16, giao hoàn thành bảng t = T, 2T, 3T, 4T; giải ví dụ ¹⁵₈O; chiếu slide 17, hướng dẫn suy ra H = λN. GV mở mô phỏng (slide 18), yêu cầu ghi dự đoán trước khi bấm Start; giao nhóm làm Phiếu học tập 3 trong 4 phút (slide 19); giới thiệu “Em có biết” (slide 20). GV hướng dẫn nhập cột và công thức (slide 21), giao nhóm vẽ đồ thị trong 8 phút; lớp không có máy vẽ trên giấy kẻ ô.",
      "en": "T shows slide 16 and asks Ss to complete the table for t = T, 2T, 3T, 4T and to solve the oxygen-15 example; T shows slide 17 and guides Ss to derive H = λN. T opens the simulation (slide 18) and asks Ss to write a prediction before pressing Start; T asks the groups to do Worksheet 3 in 4 minutes (slide 19); T introduces “Did you know?” (slide 20). T shows how to enter the columns and the formula (slide 21) and asks the groups to draw the graph in 8 minutes; classes without devices draw it on graph paper.",
      "noi": [
       [
        "After one half-life, how many nuclei are left? After two half-lives?",
        "Sau một chu kì bán rã còn lại bao nhiêu hạt nhân? Sau hai chu kì?"
       ],
       [
        "The activity is the number of decays per second.",
        "Độ phóng xạ là số phân rã trong mỗi giây."
       ],
       [
        "Before I press Start, predict: how many nuclei will be left after one half-life?",
        "Trước khi thầy/cô bấm Start, dự đoán: sau một chu kì bán rã còn bao nhiêu hạt nhân?"
       ],
       [
        "Enter time in column A and the number of nuclei in column B.",
        "Nhập thời gian ở cột A và số hạt nhân ở cột B."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh điền bảng, giải ví dụ theo cặp, ghi công thức vào vở. Học sinh đọc đồ thị tại 20, 40, 60 s; nhóm giải Phiếu 3 bằng máy tính cầm tay. Nhóm nhập số liệu, kéo công thức, vẽ biểu đồ, thêm đường xu hướng, lưu tệp với tên nhóm.",
      "en": "Ss fill in the table, solve the example in pairs and write the formulas in their notebooks. Ss read the graph at 20, 40 and 60 s; the groups solve Worksheet 3 with calculators. The groups enter the data, fill the formula down, draw the chart, add a trendline and save the file with the group name.",
      "noi": [
       [
        "Work with your partner. Use N equals N nought times two to the minus t over T.",
        "Làm với bạn. Dùng N bằng N không nhân hai mũ trừ t chia T."
       ],
       [
        "Read the number of undecayed nuclei at twenty, forty and sixty seconds.",
        "Đọc số hạt nhân chưa phân rã tại hai mươi, bốn mươi và sáu mươi giây."
       ],
       [
        "Add an exponential trendline to your chart.",
        "Thêm đường xu hướng hàm mũ vào biểu đồ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày ví dụ; lớp trả lời câu hỏi nhanh về đơn vị của λ. Đại diện nhóm trình bày lời giải; lớp so sánh kết quả mô phỏng giữa hai lần chạy. Hai nhóm trình chiếu đồ thị và giá trị T tìm được.",
      "en": "One S presents the example on the board; the class answers the quick question about the unit of λ. A representative of each group presents the solution; the class compares the simulation results of two runs. Two groups show their graphs and the half-life they found.",
      "noi": [
       [
        "What is the unit of the decay constant?",
        "Đơn vị của hằng số phân rã là gì?"
       ],
       [
        "Are the two runs exactly the same? Why not?",
        "Hai lần chạy có giống hệt nhau không? Vì sao?"
       ],
       [
        "What half-life did you find from your graph?",
        "Từ đồ thị, nhóm em tìm được chu kì bán rã bằng bao nhiêu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các công thức; nhắc đổi T ra giây khi tính H theo Bq. Hết tiết 2. GV chốt: từng hạt nhân phân rã ngẫu nhiên nhưng số lớn hạt nhân tuân theo định luật hàm mũ. Nếu thiếu giờ, rút gọn slide 20. GV chốt: hai cách tìm T cho cùng kết quả; đường xu hướng giúp tìm λ từ số liệu đo có dao động ngẫu nhiên.",
      "en": "T sums up the formulas and reminds Ss to convert T into seconds when calculating H in becquerels. End of period 2. T concludes: each nucleus decays randomly, but a large number of nuclei follows the exponential decay law. If time is short, T shortens slide 20. T concludes: both ways of finding T give the same result; the trendline helps find λ from measured data with random fluctuations.",
      "noi": [
       [
        "To get the activity in becquerels, the half-life must be in seconds.",
        "Để tính độ phóng xạ theo becquerel, chu kì bán rã phải đổi ra giây."
       ],
       [
        "One nucleus decays randomly, but many nuclei follow the decay law.",
        "Một hạt nhân phân rã ngẫu nhiên, nhưng rất nhiều hạt nhân tuân theo định luật phóng xạ."
       ],
       [
        "The trendline helps us find the decay constant from real data.",
        "Đường xu hướng giúp ta tìm hằng số phân rã từ số liệu thật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Nhận biết biển báo và nêu nguyên tắc an toàn phóng xạ (41 phút)",
     "en": "Activity 2.3. Warning signs and radiation safety (41 min)"
    },
    "slide": [
     22,
     26
    ],
    "tiet": 2,
    "phut": 41,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, guided questioning, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu tác hại của tia phóng xạ, các yếu tố ảnh hưởng; nhận biết biển cảnh báo phóng xạ; nêu và giải thích ba nguyên tắc an toàn. Đánh giá nội dung số về tia phóng xạ (1.2.NC1b); thiết kế infographic an toàn phóng xạ (3.1.NC1a); đề xuất hệ thống AI cảnh báo và đánh giá rủi ro, trách nhiệm của con người (NLd, NLb).",
     "en": "State the harmful effects of radiation and what they depend on; recognise the warning sign; state and explain the three safety rules. Judge online claims about radiation (1.2.NC1b); design a safety infographic (3.1.NC1a); propose an AI warning system and judge its risks and human responsibility (NLd, NLb)."
    },
    "noiDung": {
     "vi": "Trạm 1 (tác hại, chiếu xạ – nhiễm bẩn phóng xạ) và Trạm 2 (biển cảnh báo, Hình 23.9) – Hoạt động SGK tr.111; nguyên tắc khoảng cách – che chắn – thời gian, Phiếu học tập 4 – Hoạt động SGK tr.112. Bốn câu “tìm thấy trên mạng” cần nhận định; yêu cầu infographic; sơ đồ cảm biến → mô hình AI → đầu ra; ví dụ Therac-25.",
     "en": "Station 1 (effects, irradiation and contamination) and Station 2 (the sign, Fig. 23.9) – Activity on p.111; distance, shielding and time, Worksheet 4 – Activity on p.112. Four online claims to judge; the infographic brief; the sensor → AI model → output diagram; the Therac-25 example."
    },
    "sanPham": {
     "vi": "Phiếu Trạm 1, Trạm 2; Phiếu học tập 4 (gấp đôi khoảng cách thì liều giảm 4 lần với nguồn nhỏ). Bảng nhận định đúng/sai/gây hiểu lầm kèm kiến thức làm căn cứ; sơ đồ hệ thống AI 3 ô của nhóm; infographic (hoàn thành ở nhà).",
     "en": "Station sheets 1 and 2; Worksheet 4 (doubling the distance cuts the dose to a quarter for a small source). A table of judgements with reasons; each group's 3-box AI system diagram; an infographic (finished at home)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia lớp hai trạm song song, mỗi trạm 3 phút (slide 22–23); chiếu slide 24 và hình an toàn phóng xạ, giao Nhiệm vụ 4 thảo luận 4 phút. GV chiếu slide 25, giao phần 1 (3–4 phút) và phần 2 về nhà; chiếu slide 26, giao nhóm vẽ hệ thống AI bằng ba ô và trả lời câu hỏi ai chịu trách nhiệm.",
      "en": "T sets up two parallel stations, 3 minutes each (slides 22–23); T shows slide 24 and the radiation-safety picture and gives Task 4 for a 4-minute discussion. T shows slide 25 and gives part 1 (3–4 minutes), with part 2 for homework; T shows slide 26 and asks the groups to draw the AI system as three boxes and answer the question of who is responsible.",
      "noi": [
       [
        "Half of the groups start at Station 1, the other half at Station 2. Change stations after three minutes.",
        "Một nửa số nhóm bắt đầu ở Trạm 1, nửa còn lại ở Trạm 2. Đổi trạm sau ba phút."
       ],
       [
        "Read each claim. Is it true or false? Use what you have learnt.",
        "Đọc từng nhận định. Đúng hay sai? Dùng kiến thức đã học."
       ],
       [
        "Draw three boxes: input, algorithm, output. Who is responsible if the system fails?",
        "Vẽ ba ô: đầu vào, thuật toán, đầu ra. Ai chịu trách nhiệm nếu hệ thống hỏng?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK tr.111–112, ghi phiếu tại mỗi trạm rồi đổi trạm; thảo luận Phiếu 4. Học sinh dựa vào kiến thức đã học để nhận định từng câu; nhóm vẽ sơ đồ, thảo luận rủi ro.",
      "en": "The groups read textbook pages 111–112, fill in the sheet at each station and then change stations; they discuss Worksheet 4. Ss use what they have learnt to judge each claim; the groups draw the diagram and discuss the risks."
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; nhóm khác nhận xét, bổ sung. Vài học sinh nêu nhận định; đại diện 2 nhóm trình bày sơ đồ AI.",
      "en": "A representative of each group presents; the other groups comment and add ideas. A few Ss give their judgements; representatives of 2 groups present their AI diagrams.",
      "noi": [
       [
        "What are the three rules of radiation safety?",
        "Ba nguyên tắc an toàn phóng xạ là gì?"
       ],
       [
        "I think this claim is false because …",
        "Em nghĩ nhận định này sai vì …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt ba nguyên tắc an toàn; nhấn mạnh α rất nguy hiểm khi vào trong cơ thể. Hết tiết 3. GV chốt: kiểm chứng thông tin bằng kiến thức khoa học; AI chỉ hỗ trợ, con người kiểm soát và chịu trách nhiệm.",
      "en": "T sums up the three safety rules and stresses that α sources are very dangerous inside the body. End of period 3. T concludes: check online information with scientific knowledge; AI only supports us, and people stay in control and are responsible.",
      "noi": [
       [
        "Keep your distance, use shielding and cut down the time.",
        "Giữ khoảng cách, dùng vật che chắn và giảm thời gian tiếp xúc."
       ],
       [
        "AI can help, but people must check and take responsibility.",
        "AI có thể hỗ trợ, nhưng con người phải kiểm tra và chịu trách nhiệm."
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
     27,
     29
    ],
    "tiet": 3,
    "phut": 39,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, guided questioning, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Vận dụng bảo toàn số khối, điện tích và định luật phóng xạ để giải bài tập.",
     "en": "Use the conservation laws and the decay law to solve problems."
    },
    "noiDung": {
     "vi": "Luyện tập 1: xác định hạt nhân X trong 4 phân rã; Luyện tập 2: 3 bài toán (λ = 0,1 s⁻¹; gỗ hoá thạch; ¹³¹I); trò chơi 6 câu.",
     "en": "Exercise 1: find X in four decays; Exercise 2: three problems; a 6-question game."
    },
    "sanPham": {
     "vi": "Đáp số: 4,75·10¹² hạt đã phân rã, H ≈ 2,49·10¹⁰ Bq; tuổi gỗ ≈ 3 820 năm; H ≈ 4,6·10⁹ Bq; đáp án trò chơi.",
     "en": "Answers: 4.75 × 10¹² decayed, H ≈ 2.49 × 10¹⁰ Bq; about 3 820 years; H ≈ 4.6 × 10⁹ Bq; the game answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu slide 27, giao làm câu c, d trên bảng con; giao tự giải bài 1 rồi đối chiếu với bạn (slide 28); tổ chức trò chơi hộp quà theo đội (slide 29).",
      "en": "T shows slide 27 and asks Ss to do items c and d on their mini-whiteboards; T asks Ss to solve problem 1 on their own and then check with a partner (slide 28); T runs the mystery-box game in teams (slide 29).",
      "noi": [
       [
        "Do items c and d on your boards.",
        "Làm câu c và d trên bảng con."
       ],
       [
        "Solve problem 1 on your own, then check with your partner.",
        "Tự giải bài 1, rồi đối chiếu với bạn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, đối chiếu theo cặp; các đội bàn 10 giây cho mỗi câu.",
      "en": "Ss work individually and check in pairs; the teams discuss for 10 seconds for each question.",
      "noi": [
       [
        "You have ten seconds to discuss with your team.",
        "Các em có mười giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng con, lên bảng trình bày; đội trả lời đúng được cộng điểm.",
      "en": "Ss hold up their boards and present on the board; teams with correct answers get points.",
      "noi": [
       [
        "Come to the board and show your solution, please.",
        "Em lên bảng trình bày lời giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chữa lỗi thường gặp: dùng nhầm đơn vị thời gian, nhầm số hạt còn lại với số hạt đã phân rã.",
      "en": "T corrects common mistakes: using the wrong time unit and mixing up the number of nuclei left with the number that have decayed.",
      "noi": [
       [
        "Be careful: nuclei left and nuclei decayed are different.",
        "Cẩn thận: số hạt còn lại và số hạt đã phân rã là khác nhau."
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
     30,
     35
    ],
    "tiet": 4,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Liên hệ ứng dụng của phóng xạ trong y tế, công nghiệp, khảo cổ; củng cố kiến thức trọng tâm; giao sản phẩm số về nhà.",
     "en": "Link radioactivity to medicine, industry and archaeology; review the key ideas; set the digital homework."
    },
    "noiDung": {
     "vi": "Bảng ứng dụng và câu hỏi vì sao đồng vị chụp ảnh phát γ, chu kì bán rã ngắn; câu hỏi đúng/sai; ghép thuật ngữ (phần thêm); tóm tắt; nhiệm vụ về nhà.",
     "en": "The applications table and the question about imaging isotopes; true/false questions; term matching (optional); summary; homework."
    },
    "sanPham": {
     "vi": "Câu trả lời phần vận dụng; thẻ Đúng/Sai; sơ đồ tư duy, infographic, tệp bảng tính, sơ đồ AI nộp buổi sau.",
     "en": "Answers to the application question; true/false cards; a mind map, infographic, spreadsheet and AI diagram for next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu slide 30, nêu câu hỏi vận dụng; chiếu các câu đúng/sai (slide 31), ghép thẻ từ vựng nếu còn giờ (slide 32 – kiểm tra nhanh các từ khoá của bảng từ vựng); tóm tắt (slide 33) và giao nhiệm vụ (slide 34).",
      "en": "T shows slide 30 and asks the application question; T shows the true-or-false statements (slide 31) and runs the word-matching cards if there is time (slide 32 – a quick check of the key words on the vocabulary list); T sums up (slide 33) and sets the homework (slide 34).",
      "noi": [
       [
        "Listen to the statement. Is it true or false? Show me your card.",
        "Nghe câu phát biểu. Đúng hay sai? Giơ thẻ lên."
       ],
       [
        "Now match the key words with their meanings.",
        "Bây giờ ghép các từ khoá với nghĩa của chúng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh trả lời cá nhân, giơ thẻ Đúng/Sai trong 15 giây; xung phong lên ghép thẻ.",
      "en": "Ss answer individually and show TRUE/FALSE cards within 15 seconds; volunteers come to the board to match the cards.",
      "noi": [
       [
        "Who wants to come to the board?",
        "Em nào xung phong lên bảng?"
       ]
      ]
     },
     "baoCao": {
      "vi": "GV công bố đáp án, tổng kết điểm các đội.",
      "en": "T gives the answers and adds up the team scores.",
      "noi": [
       [
        "Let's count the points. Well done, everyone!",
        "Cùng đếm điểm. Cả lớp làm tốt lắm!"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức trọng tâm, nhắc hạn nộp sản phẩm và chuẩn bị Bài 24. Công nghiệp hạt nhân; chào lớp (slide 35). Nếu không kịp ghép thẻ, kiểm tra từ khoá bằng phiếu ra lớp hoặc giao ghép thẻ về nhà.",
      "en": "T sums up the key points, reminds Ss of the deadline for their products and asks them to prepare Lesson 24 (the nuclear industry); T says goodbye (slide 35). If there is no time for the matching cards, T checks the key words with the exit ticket or sets the matching for homework.",
      "noi": [
       [
        "To sum up, radioactive decay is spontaneous and random, and it follows the decay law.",
        "Tóm lại, phân rã phóng xạ là tự phát, ngẫu nhiên và tuân theo định luật phóng xạ."
       ],
       [
        "Please hand in your products before the next lesson. See you next time.",
        "Nộp sản phẩm trước buổi học sau. Hẹn gặp lại."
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
    "vi": "Chương IV. Vật lí hạt nhân",
    "en": "Chapter IV. Nuclear physics"
   },
   "tieu": {
    "vi": "Bài 23. Hiện tượng phóng xạ",
    "en": "Lesson 23. Radioactivity"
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
      "vi": "Thời lượng: 4 tiết · Tuần 30, 31, 32 (theo kế hoạch giáo dục)",
      "en": "Time: 4 periods · Weeks 30, 31, 32 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Lesson 23: radioactivity.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu Bài 23: Hiện tượng phóng xạ."
    ],
    [
     "Some nuclei are not stable. They change by themselves and give out rays.",
     "Một số hạt nhân không bền. Chúng tự biến đổi và phát ra các tia."
    ],
    [
     "We will learn the types of rays, the law of radioactive decay and how to stay safe.",
     "Chúng ta sẽ học các loại tia, định luật phóng xạ và cách giữ an toàn."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 23, please.",
     "Các em mở sách đến Bài 23."
    ],
    [
     "Work in your groups of four or five.",
     "Các em làm việc theo nhóm 4–5 bạn."
    ]
   ],
   "tu": [
    [
     "radioactivity",
     "/ˌreɪdiəʊækˈtɪvəti/",
     "hiện tượng phóng xạ, tính phóng xạ"
    ],
    [
     "nucleus (pl. nuclei)",
     "/ˈnjuːkliəs/ (/ˈnjuːkliaɪ/)",
     "hạt nhân"
    ],
    [
     "ray",
     "/reɪ/",
     "tia"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 4 tiết (Phụ lục III: tuần 30–32, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I.1 định nghĩa, I.2 tính ngẫu nhiên, I.3 tổng quan và phóng xạ α (slide 1–11; slide 4 là bảng từ vựng theo tài liệu tập huấn). Tiết 2: phóng xạ β, γ, phiếu 2, II.1 định luật phóng xạ, II.2 độ phóng xạ (slide 12–17, có slide thí nghiệm 15). Tiết 3: phiếu 3, Em có biết, hoạt động bảng tính (5.2.NC1b), III. Ảnh hưởng của tia phóng xạ, biển cảnh báo, IV. Nguyên tắc an toàn (slide 18–24, có slide thí nghiệm 18). Tiết 4: năng lực số 1.2/3.1, AI, luyện tập, vận dụng, củng cố, tổng kết (slide 25–35). Hai bộ PowerPoint của thầy (KGV và PPTVL 12) là cùng một bản nên bài soạn theo một bộ, bổ sung theo SGK."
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
       "vi": "**Kiến thức:** nêu được bản chất tự phát và ngẫu nhiên của sự phân rã phóng xạ; mô tả sơ lược tính chất của các tia α, β, γ; viết đúng phương trình phân rã hạt nhân đơn giản cho các loại tia đó.",
       "en": "**Knowledge:** state that radioactive decay is spontaneous and random; describe the main properties of α, β and γ rays; write simple decay equations for them."
      },
      {
       "vi": "Định nghĩa được độ phóng xạ H, hằng số phóng xạ λ và vận dụng được H = λN.",
       "en": "Define activity H and the decay constant λ, and use H = λN."
      },
      {
       "vi": "**An toàn phóng xạ:** nhận biết biển báo vị trí có phóng xạ; nêu và tuân thủ các nguyên tắc an toàn phóng xạ.",
       "en": "**Radiation safety:** recognise radiation warning signs; state and follow the rules of radiation safety."
      },
      {
       "vi": "**Năng lực:** vận dụng định luật phóng xạ x = x₀e^(−λt) (x là độ phóng xạ, số hạt chưa phân rã hoặc tốc độ đếm); định nghĩa chu kì bán rã T.",
       "en": "**Skills:** use the decay law x = x₀e^(−λt) (x can be the activity, the number of undecayed nuclei or the count rate); define the half-life T."
      },
      {
       "vi": "**Phẩm chất:** chăm học, có trách nhiệm trong hoạt động nhóm, trung thực khi báo cáo kết quả tìm hiểu.",
       "en": "**Qualities:** work hard, be responsible in group work and be honest when you report what you find."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here are our goals for four periods.",
     "Đây là mục tiêu của bốn tiết học."
    ],
    [
     "First, what radioactivity is and the three kinds of rays.",
     "Trước hết là phóng xạ là gì và ba loại tia."
    ],
    [
     "Then the decay law, the half-life and the activity. Finally, radiation safety.",
     "Sau đó là định luật phóng xạ, chu kì bán rã và độ phóng xạ. Cuối cùng là an toàn phóng xạ."
    ]
   ],
   "hoiGV": [
    [
     "Which goal is the most important for your daily life?",
     "Mục tiêu nào quan trọng nhất với cuộc sống hằng ngày của em?",
     "Radiation safety: knowing the signs and the rules (an toàn phóng xạ)."
    ]
   ],
   "tu": [
    [
     "spontaneous",
     "/spɒnˈteɪniəs/",
     "tự phát"
    ],
    [
     "random",
     "/ˈrændəm/",
     "ngẫu nhiên"
    ],
    [
     "half-life",
     "/ˈhɑːf laɪf/",
     "chu kì bán rã"
    ]
   ],
   "meo": "Mục tiêu rút gọn đúng ý từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức, năng lực, phẩm chất). Công thức x = x₀e^(−λt) ghi đúng như phụ lục."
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá nội dung số về tính chất các tia α, β, γ: khả năng đâm xuyên và tác hại đối với vật chất.",
         "en": "Judge digital content about α, β and γ rays: how far they go through matter and how they harm it."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Thiết kế sản phẩm số (infographic) về biển báo phóng xạ và nguyên tắc an toàn phóng xạ.",
         "en": "Design a digital product (an infographic) about radiation signs and radiation safety rules."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng bảng tính / phần mềm vẽ đồ thị để mô tả định luật phóng xạ dạng hàm mũ và xác định chu kì bán rã.",
         "en": "Use a spreadsheet or graphing software to show the exponential decay law and find the half-life."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Đề xuất phương án đơn giản cho hệ thống AI cảnh báo rủi ro phóng xạ: dữ liệu cảm biến thời gian thực → thuật toán ra quyết định.",
         "en": "Suggest a simple AI system that warns of radiation risk: real-time sensor data → a decision algorithm."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá rủi ro khi AI điều khiển thiết bị y tế, công nghiệp phát bức xạ (như tia γ); trách nhiệm kiểm soát của con người.",
         "en": "Judge the risks when AI controls medical or industrial machines that give out radiation (such as γ rays); people must stay in control."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: tìm hiểu vai trò của AI trong giám sát an toàn phóng xạ và dự báo tuổi của vật thể nhờ quy luật phân rã.",
      "en": "AI goal: learn how AI helps to monitor radiation safety and to estimate the age of objects from the decay law."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này chúng ta cũng rèn năng lực số."
    ],
    [
     "You will check online information, make an infographic and plot a decay graph on a spreadsheet.",
     "Các em sẽ kiểm tra thông tin trên mạng, làm infographic và vẽ đồ thị phân rã bằng bảng tính."
    ],
    [
     "We will also design a simple AI warning system and talk about who is responsible.",
     "Ta cũng thiết kế một hệ thống AI cảnh báo đơn giản và bàn về trách nhiệm của con người."
    ]
   ],
   "hoiGV": [
    [
     "Should a machine alone decide the radiation dose for a patient?",
     "Có nên để máy tự quyết định liều chiếu cho bệnh nhân không?",
     "No. A doctor must check (không, bác sĩ phải kiểm tra)."
    ]
   ],
   "tu": [
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 21 (bảng tính), 24 (đánh giá nội dung số, infographic), 25 (AI)."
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
        "radioactivity",
        "hiện tượng phóng xạ",
        "Radioactivity is the process by which an unstable atomic nucleus loses energy by emitting radiation."
       ],
       [
        "radioactive decay",
        "sự phân rã phóng xạ",
        "During radioactive decay, the nucleus undergoes a transformation to become more stable."
       ],
       [
        "spontaneous",
        "tự phát",
        "Radioactive decay is a spontaneous process: it is not affected by external factors like temperature or pressure."
       ],
       [
        "random",
        "ngẫu nhiên",
        "The decay of a specific nucleus is random; we cannot predict exactly when it will occur."
       ],
       [
        "half-life",
        "chu kì bán rã",
        "The half-life of a radioactive isotope is the time taken for half of the undecayed nuclei in a sample to decay."
       ],
       [
        "decay constant",
        "hằng số phân rã",
        "The decay constant represents the probability of decay of a nucleus per unit time."
       ],
       [
        "activity",
        "độ phóng xạ",
        "Activity is measured in becquerels, where one becquerel equals one decay per second."
       ],
       [
        "parent nucleus",
        "hạt nhân mẹ",
        "The unstable nucleus before a decay event occurs is called the parent nucleus."
       ],
       [
        "daughter nucleus",
        "hạt nhân con",
        "The new nucleus formed as a result of radioactive decay is known as the daughter nucleus."
       ],
       [
        "background radiation",
        "bức xạ phông / nền",
        "Before measuring the activity of a source, scientists must account for the background radiation in the room."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Phân rã phóng xạ là tự phát vì nó không phụ thuộc vào nhiệt độ hay áp suất.”",
       "en": "Useful language: “Radioactive decay is spontaneous because it is not affected by temperature or pressure.”"
      },
      {
       "vi": "Mẫu câu: “Sau một chu kì bán rã, một nửa số hạt nhân ban đầu đã phân rã.”",
       "en": "Useful language: “After one half-life, half of the original nuclei have decayed.”"
      },
      {
       "vi": "Mẫu câu: “Độ phóng xạ của mẫu là … becquerel.”",
       "en": "Useful language: “The activity of the sample is … becquerels.”"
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
     "Listen and repeat: radioactivity, spontaneous, daughter nucleus.",
     "Nghe và nhắc lại: radioactivity, spontaneous, daughter nucleus."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “chu kì bán rã”?",
     "Từ nào có nghĩa là “chu kì bán rã”?",
     "Half-life."
    ],
    [
     "Can we predict when one nucleus will decay?",
     "Ta có đoán được khi nào một hạt nhân phân rã không?",
     "No, it is random (không, nó ngẫu nhiên)."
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
     "radioactivity",
     "/ˌreɪdiəʊækˈtɪvəti/",
     "hiện tượng phóng xạ"
    ],
    [
     "spontaneous",
     "/spɒnˈteɪniəs/",
     "tự phát"
    ],
    [
     "daughter nucleus",
     "/ˈdɔːtə ˈnjuːkliəs/",
     "hạt nhân con"
    ],
    [
     "background radiation",
     "/ˈbækɡraʊnd ˌreɪdiˈeɪʃn/",
     "bức xạ phông / nền"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (radioactivity, spontaneous, daughter); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt 4 tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò ghép thẻ (slide 32, các cặp radioactive decay, parent nucleus, daughter nucleus, half-life, decay constant là từ khoá); nếu tiết 4 hết giờ (slide 32 là phần thêm) thì dùng câu hỏi từ khoá trong phiếu ra lớp (mục IV. Đánh giá của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.23 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu dịch decay constant là “hằng số phân rã”, SGK gọi λ là “hằng số phóng xạ” – hai tên cùng một đại lượng; tài liệu kí hiệu độ phóng xạ là A (A = λN), SGK và các slide của bài dùng H (H = λN)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao một số hạt nhân tự biến đổi?",
    "en": "Period 1 · Activity 1. Warm-up: why do some nuclei change by themselves?"
   },
   "tieu": {
    "vi": "Vượt chướng ngại vật: ôn Bài 22",
    "en": "Obstacle race: review Lesson 22"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "DECAY",
      "hang": [
       {
        "dap": "MASSDEFECT",
        "vt": 4,
        "goiY": {
         "vi": "Hiệu giữa tổng khối lượng các nucleon riêng rẽ và khối lượng hạt nhân (2 từ, 10 chữ cái).",
         "en": "The total mass of the separate nucleons minus the mass of the nucleus (2 words, 10 letters)."
        }
       },
       {
        "dap": "MOMENTUM",
        "vt": 3,
        "goiY": {
         "vi": "Một đại lượng được bảo toàn trong phản ứng hạt nhân, kí hiệu p⃗ (8 chữ cái).",
         "en": "A quantity that is conserved in a nuclear reaction; symbol p⃗ (8 letters)."
        }
       },
       {
        "dap": "NUCLEUS",
        "vt": 2,
        "goiY": {
         "vi": "Phần ở tâm nguyên tử, gồm các proton mang điện dương và các neutron không mang điện.",
         "en": "The centre of an atom, made of positive protons and neutral neutrons."
        }
       },
       {
        "dap": "REACTION",
        "vt": 2,
        "goiY": {
         "vi": "Quá trình các hạt nhân tương tác với nhau và biến đổi thành hạt nhân khác: phản ứng hạt nhân – nuclear …",
         "en": "Nuclei interact and change into other nuclei: a nuclear … (8 letters)."
        }
       },
       {
        "dap": "ENERGY",
        "vt": 5,
        "goiY": {
         "vi": "Muốn phản ứng thu năng lượng xảy ra, phải cung cấp tối thiểu (m_s − m_t)c² … này.",
         "en": "To make an endothermic reaction happen, we must supply at least (m_after − m_before)c² of this."
        }
       }
      ],
      "loiKet": {
       "vi": "DECAY – sự phân rã: hôm nay ta tìm hiểu hạt nhân tự phân rã như thế nào!",
       "en": "DECAY – today we learn how nuclei decay by themselves!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play an obstacle race. Each row is a word from Lesson 22.",
     "Chơi “Vượt chướng ngại vật” nhé. Mỗi hàng là một từ của Bài 22."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ],
    [
     "The keyword is the topic of today's lesson.",
     "Từ khoá là chủ đề của bài hôm nay."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     ""
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "DECAY (sự phân rã)."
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
     "decay",
     "/dɪˈkeɪ/",
     "phân rã"
    ],
    [
     "mass defect",
     "/mæs ˈdiːfekt/",
     "độ hụt khối"
    ],
    [
     "momentum",
     "/məˈmentəm/",
     "động lượng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò chơi “Vượt chướng ngại vật” 7 hàng (phản ứng, độ hụt khối, có thể xảy ra, động lượng, nghỉ, xem là hệ kín, hạt nhân). Bản song ngữ dùng 5 hàng tiếng Anh cùng nội dung ôn Bài 22, từ khoá DECAY. Hàng 5: m_s là tổng khối lượng sau phản ứng, m_t là tổng khối lượng trước phản ứng. Rà soát theo tài liệu tập huấn (13/12/2026): giảm ô chữ 6 → 4 phút, slide Becquerel (slide 6) 3 → 2 phút và slide 3 (năng lực số – AI) 2 → 1 phút để dành 4 phút cho slide từ vựng (slide 4) – mở khoảng 3 hàng rồi cho các đội đoán từ khoá DECAY; tiết 1 vẫn 44 phút."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao một số hạt nhân tự biến đổi?",
    "en": "Period 1 · Activity 1. Warm-up: why do some nuclei change by themselves?"
   },
   "tieu": {
    "vi": "Phóng xạ là gì?",
    "en": "What is radioactivity?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Becquerel gói một miếng kim loại hình chữ thập (+) cùng một hòn đá chứa uranium trong tấm phim, để trong bóng tối vài ngày. Khi tráng phim, ông thấy một vết sáng có hình **dấu chữ thập**.",
      "en": "Becquerel wrapped a cross-shaped piece of metal (+) and a rock containing uranium in photographic film and left them in the dark for a few days. On the developed film he saw the **shape of the cross**."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Nguyên nhân nào làm phim bị tác dụng dù nó được để trong bóng tối?",
      "en": "**Question:** What acted on the film, even though it was kept in the dark?"
     }
    }
   ],
   "giang": [
    [
     "There was no light, but the film still changed.",
     "Không có ánh sáng nhưng phim vẫn bị tác dụng."
    ],
    [
     "The metal cross blocked something. What came out of the uranium rock?",
     "Chữ thập kim loại đã chặn một thứ gì đó. Cái gì phát ra từ hòn đá uranium?"
    ]
   ],
   "hoiGV": [
    [
     "Why do we see the shape of the cross?",
     "Vì sao ta thấy hình chữ thập?",
     "Invisible rays from the uranium were blocked by the metal (tia không nhìn thấy từ uranium bị kim loại chặn)."
    ]
   ],
   "lenh": [
    [
     "Think for thirty seconds, then tell your partner.",
     "Suy nghĩ ba mươi giây rồi nói với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "photographic film",
     "/ˌfəʊtəˈɡræfɪk fɪlm/",
     "phim ảnh"
    ],
    [
     "uranium",
     "/juˈreɪniəm/",
     "uranium"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phóng xạ là gì?”. Chưa cần trả lời đúng ngay; ghi các dự đoán lên góc bảng, quay lại sau mục I.1. Không có hình gốc: thầy có thể vẽ nhanh hình chữ thập trên bảng. Đối chiếu SGK: Câu hỏi mở đầu tr.104."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "1. Định nghĩa hiện tượng phóng xạ",
    "en": "1. What is radioactivity?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Thí nghiệm buồng sương:** đặt mẫu quặng uranium trong buồng sương, ta thấy nhiều vết sương trắng dạng tia đi ra từ mẫu theo các hướng và các thời điểm ngẫu nhiên – đó là đường đi của các **tia phóng xạ**.",
      "en": "**Cloud chamber:** with a piece of uranium ore inside, we see white trails coming out in random directions at random times. They are the paths of **radioactive rays**."
     }
    },
    {
     "p": {
      "vi": "Tia phóng xạ không nhìn thấy được nhưng có thể: ion hoá không khí, gây hiệu ứng quang điện, phát xạ thứ cấp, làm đen kính ảnh, xuyên qua lớp vật chất mỏng, phá huỷ tế bào, kích thích phản ứng hoá học.",
      "en": "The rays are invisible, but they can ionise air, cause the photoelectric effect and secondary emission, blacken photographic film, pass through thin layers of matter, destroy cells and start chemical reactions."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Hiện tượng phóng xạ** là hiện tượng một hạt nhân không bền vững **tự phát** biến đổi thành một hạt nhân khác, đồng thời phát ra tia phóng xạ. Quá trình đó gọi là **phân rã phóng xạ** (phân rã hạt nhân).",
       "en": "**Radioactivity** is when an unstable nucleus **spontaneously** changes into another nucleus and gives out radiation. This process is called **radioactive decay** (nuclear decay)."
      },
      {
       "vi": "Hạt nhân tự phân rã: **hạt nhân mẹ**. Hạt nhân tạo thành (bền vững hơn): **hạt nhân con**.",
       "en": "The nucleus that decays: the **parent nucleus**. The new, more stable nucleus: the **daughter nucleus**."
      }
     ]
    },
    {
     "p": {
      "vi": "Sơ đồ: hạt nhân mẹ → hạt nhân con + tia phóng xạ (hạt phát ra).",
      "en": "Scheme: parent nucleus → daughter nucleus + radiation (emitted particle)."
     }
    }
   ],
   "giang": [
    [
     "In a cloud chamber we can see the paths of the rays, not the rays themselves.",
     "Trong buồng sương ta thấy đường đi của tia, không phải bản thân tia."
    ],
    [
     "An unstable nucleus changes by itself into another nucleus and gives out rays.",
     "Hạt nhân không bền tự biến đổi thành hạt nhân khác và phát ra tia."
    ],
    [
     "The old one is the parent nucleus. The new one is the daughter nucleus.",
     "Hạt nhân ban đầu là hạt nhân mẹ. Hạt nhân mới là hạt nhân con."
    ]
   ],
   "hoiGV": [
    [
     "Now, can you answer Becquerel's question?",
     "Giờ em trả lời được câu hỏi của Becquerel chưa?",
     "Uranium gives out radioactive rays that blacken the film (uranium phát ra tia phóng xạ làm đen phim)."
    ],
    [
     "Is the daughter nucleus more or less stable than the parent?",
     "Hạt nhân con bền hơn hay kém bền hơn hạt nhân mẹ?",
     "More stable (bền hơn)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition into your notebook.",
     "Chép định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "cloud chamber",
     "/klaʊd ˈtʃeɪmbə(r)/",
     "buồng sương"
    ],
    [
     "ionise",
     "/ˈaɪənaɪz/",
     "ion hoá"
    ],
    [
     "parent nucleus",
     "/ˈpeərənt ˈnjuːkliəs/",
     "hạt nhân mẹ"
    ],
    [
     "daughter nucleus",
     "/ˈdɔːtə ˈnjuːkliəs/",
     "hạt nhân con"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, 4 slide mục I.1 (buồng sương, 7 tác dụng của tia phóng xạ, định nghĩa, hạt nhân mẹ – con). Không dùng video buồng sương: cho học sinh quan sát hình SGK."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "Nhiệm vụ 1 – Phiếu học tập số 1",
    "en": "Task 1 – Worksheet 1"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Câu 1. Hiện tượng phóng xạ có tính tự phát hay phụ thuộc vào các yếu tố môi trường như nhiệt độ, áp suất…?",
       "en": "Question 1. Is radioactivity spontaneous, or does it depend on the surroundings, such as temperature and pressure?"
      },
      {
       "vi": "Câu 2. Có thể điều khiển được hiện tượng phóng xạ không? Tại sao?",
       "en": "Question 2. Can we control radioactivity? Why?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Thảo luận nhóm 5 phút, chuẩn bị trình bày.",
      "en": "Discuss in groups for 5 minutes and get ready to present."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn một mẫu chất phóng xạ phân rã nhanh hơn, ta có thể",
       "en": "To make a radioactive sample decay faster, we can"
      },
      "chon": [
       {
        "vi": "nung nóng mẫu.",
        "en": "heat it."
       },
       {
        "vi": "nén mẫu ở áp suất cao.",
        "en": "squeeze it at high pressure."
       },
       {
        "vi": "đặt mẫu trong điện trường mạnh.",
        "en": "put it in a strong electric field."
       },
       {
        "vi": "không thể làm được bằng các cách trên.",
        "en": "not do it in any of these ways."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Phân rã xuất phát từ biến đổi bên trong hạt nhân, không chịu tác động của nhiệt độ, áp suất, điện trường… nên không điều khiển được.",
       "en": "Decay comes from changes inside the nucleus. Temperature, pressure or fields do not affect it, so we cannot control it."
      }
     }
    }
   ],
   "giang": [
    [
     "Discuss the two questions in your group.",
     "Thảo luận hai câu hỏi trong nhóm."
    ],
    [
     "Radioactivity is spontaneous. Heat and pressure do not change it.",
     "Phóng xạ có tính tự phát. Nhiệt và áp suất không làm thay đổi nó."
    ],
    [
     "So we cannot speed it up or stop it.",
     "Vì vậy ta không thể làm nó nhanh lên hay dừng lại."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we control it?",
     "Vì sao không điều khiển được?",
     "It happens inside the nucleus; outside conditions do not reach it (xảy ra trong hạt nhân, yếu tố bên ngoài không tác động được)."
    ]
   ],
   "lenh": [
    [
     "You have five minutes.",
     "Các em có năm phút."
    ],
    [
     "Group two, please present your answers.",
     "Mời nhóm hai trình bày."
    ]
   ],
   "tu": [
    [
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ],
    [
     "control",
     "/kənˈtrəʊl/",
     "điều khiển"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Nhiệm vụ 1 – Phiếu học tập số 1 và kết quả: tự phát, không phụ thuộc nhiệt độ, áp suất; không điều khiển được vì là biến đổi ở cấp độ hạt nhân. Đối chiếu SGK: Hoạt động tr.104."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "2. Tính ngẫu nhiên của phân rã phóng xạ",
    "en": "2. Radioactive decay is random"
   },
   "khoi": [
    {
     "hinh": "vl12-bai23/ong-dem-gm.svg",
     "alt": "Sơ đồ ống đếm Geiger–Müller: nguồn, ống đếm, bộ chuyển đổi, loa, màn hình",
     "w": 880,
     "h": 320,
     "chu": {
      "vi": "Mỗi tia phóng xạ đến ống đếm (2) → loa (4) kêu một tiếng, số đếm trên màn hình (5) tăng 1.",
      "en": "Each ray that reaches the tube (2) → the speaker (4) clicks and the count on the display (5) goes up by 1."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Khoảng 5 s thứ",
        "en": "5 s interval"
       },
       {
        "vi": "1",
        "en": "1"
       },
       {
        "vi": "2",
        "en": "2"
       },
       {
        "vi": "3",
        "en": "3"
       },
       {
        "vi": "4",
        "en": "4"
       },
       {
        "vi": "5",
        "en": "5"
       },
       {
        "vi": "6",
        "en": "6"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số đếm (minh hoạ)",
         "en": "Counts (example)"
        },
        {
         "vi": "18",
         "en": "18"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "21",
         "en": "21"
        },
        {
         "vi": "14",
         "en": "14"
        },
        {
         "vi": "17",
         "en": "17"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số liệu minh hoạ (thay cho Bảng 23.1 SGK). Số phân rã trong các khoảng thời gian bằng nhau liên tiếp **khác nhau**; không thể dự đoán thời điểm hay số lượng phân rã.",
      "en": "Example data (in place of Table 23.1 in the textbook). The number of decays in equal time intervals is **different** each time; we cannot predict when or how many decays happen."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Tính tự phát:** phân rã xuất phát từ biến đổi bên trong hạt nhân, không chịu tác động của nhiệt độ, áp suất môi trường.",
       "en": "**Spontaneous:** decay comes from changes inside the nucleus; temperature and pressure do not affect it."
      },
      {
       "vi": "**Tính ngẫu nhiên:** với một hạt nhân cho trước, thời điểm nó phân rã là không xác định.",
       "en": "**Random:** for one given nucleus, we cannot know when it will decay."
      }
     ]
    }
   ],
   "giang": [
    [
     "Listen to the counter: click… click, click… The clicks come at random times.",
     "Nghe máy đếm: tách… tách, tách… Các tiếng kêu đến vào lúc ngẫu nhiên."
    ],
    [
     "In every five seconds the count is different.",
     "Trong mỗi năm giây, số đếm lại khác nhau."
    ],
    [
     "We cannot say when one nucleus will decay.",
     "Ta không thể nói khi nào một hạt nhân sẽ phân rã."
    ]
   ],
   "hoiGV": [
    [
     "Are the counts in equal time intervals the same?",
     "Số đếm trong các khoảng thời gian bằng nhau có như nhau không?",
     "No, they are different (không, chúng khác nhau)."
    ],
    [
     "Can you predict the next count exactly?",
     "Em có đoán chính xác số đếm tiếp theo không?",
     "No, only roughly (không, chỉ ước lượng được)."
    ]
   ],
   "lenh": [
    [
     "Look at the table and compare the numbers.",
     "Nhìn bảng và so sánh các số."
    ]
   ],
   "tu": [
    [
     "Geiger–Müller counter",
     "/ˌɡaɪɡə ˈmʊlə ˈkaʊntə(r)/",
     "ống đếm Geiger–Müller"
    ],
    [
     "count",
     "/kaʊnt/",
     "số đếm"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục I.2 (sơ đồ thí nghiệm (1)–(5), Bảng 23.1, hai câu hỏi và kết luận tự phát, ngẫu nhiên). Số liệu Bảng 23.1 bị mất khi đọc PowerPoint → dùng số liệu minh hoạ; thầy có thể thay bằng số liệu SGK. Đối chiếu SGK: Hoạt động với Bảng 23.1 tr.105 (rà soát 13/12/2026 chưa tìm được số liệu gốc trên mạng nên giữ số liệu minh hoạ)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "3. Các dạng phóng xạ",
    "en": "3. Types of radioactive decay"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cho tia phóng xạ đi qua điện trường hoặc từ trường, các tia lệch theo các cách khác nhau. Có 3 dạng: **phóng xạ alpha (α)**, **phóng xạ beta** (β⁻ và β⁺), **phóng xạ gamma (γ)**.",
      "en": "In an electric or magnetic field, the rays are bent in different ways. There are 3 types: **alpha (α) decay**, **beta decay** (β⁻ and β⁺) and **gamma (γ) decay**."
     }
    },
    {
     "hinh": "vl12-bai23/lech-dien-truong.svg",
     "alt": "Tia α lệch về bản âm, tia β⁻ lệch về bản dương, tia γ đi thẳng trong điện trường",
     "w": 820,
     "h": 380,
     "chu": {
      "vi": "Tia α và β⁺ (mang điện dương) lệch về bản âm; β⁻ (âm) lệch về bản dương; γ không mang điện nên đi thẳng.",
      "en": "α and β⁺ (positive) bend towards the negative plate; β⁻ (negative) bends towards the positive plate; γ has no charge and goes straight."
     }
    }
   ],
   "giang": [
    [
     "Charged particles are pushed by an electric field.",
     "Hạt mang điện bị điện trường tác dụng lực."
    ],
    [
     "Alpha is positive, so it bends towards the negative plate. Beta minus bends the other way.",
     "Alpha mang điện dương nên lệch về bản âm. Beta trừ lệch theo chiều ngược lại."
    ],
    [
     "Gamma has no charge, so it goes straight.",
     "Gamma không mang điện nên đi thẳng."
    ]
   ],
   "hoiGV": [
    [
     "Why does β⁻ bend more than α?",
     "Vì sao β⁻ lệch nhiều hơn α?",
     "An electron has a much smaller mass than an alpha particle (electron nhẹ hơn rất nhiều)."
    ]
   ],
   "tu": [
    [
     "alpha decay",
     "/ˈælfə dɪˈkeɪ/",
     "phóng xạ alpha"
    ],
    [
     "beta decay",
     "/ˈbiːtə dɪˈkeɪ/",
     "phóng xạ beta"
    ],
    [
     "gamma decay",
     "/ˈɡæmə dɪˈkeɪ/",
     "phóng xạ gamma"
    ],
    [
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục I.3 (phân loại 3 dạng phóng xạ; hình tia lệch trong điện trường, từ trường). Hình SGK bị mất → vẽ lại sơ đồ điện trường. Giải thích sâu hướng lệch để ở Phiếu học tập số 2 (slide 14)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "a) Phóng xạ alpha (α)",
    "en": "a) Alpha (α) decay"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tia α là dòng hạt nhân heli ⁴₂He, tốc độ khoảng 2·10⁷ m/s, mang điện +2e.",
          "en": "Alpha rays are helium nuclei ⁴₂He, moving at about 2 × 10⁷ m/s, with charge +2e."
         },
         {
          "vi": "Ion hoá môi trường rất mạnh nên mất năng lượng nhanh: chỉ đi được vài cm trong không khí (tối đa khoảng 8 cm), bị chặn bởi tờ giấy dày khoảng 1 mm.",
          "en": "They ionise matter very strongly, so they lose energy fast: they travel only a few cm in air (at most about 8 cm) and are stopped by a sheet of paper about 1 mm thick."
         },
         {
          "vi": "Hạt nhân mẹ thường là hạt nhân nặng (A > 190).",
          "en": "The parent is usually a heavy nucleus (A > 190)."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "Phương trình phóng xạ α: X (Z, A) → Y (Z − 2, A − 4) + ⁴₂He",
          "en": "Alpha decay equation: X (Z, A) → Y (Z − 2, A − 4) + ⁴₂He"
         }
        ]
       },
       {
        "p": {
         "vi": "**Ví dụ:** ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He (radium phân rã α thành radon). SGK tr.106: ²³⁵₉₂U → ²³¹₉₀Th + ⁴₂He.",
         "en": "**Examples:** ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He (radium decays into radon). Textbook p.106: ²³⁵₉₂U → ²³¹₉₀Th + ⁴₂He."
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai23/phan-ra-alpha.svg",
        "alt": "Phóng xạ α: hạt nhân mẹ Ra-226 (88 proton, 138 neutron) phát ra hạt α (2 proton, 2 neutron) và biến thành hạt nhân con Rn-222 (86 proton, 136 neutron).",
        "w": 800,
        "h": 320,
        "chu": {
         "vi": "Hạt nhân con: Z giảm 2, A giảm 4.",
         "en": "The daughter nucleus: Z is 2 less, A is 4 less."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hạt nhân ²³⁸₉₂U phóng xạ α. Hạt nhân con có",
       "en": "²³⁸₉₂U undergoes alpha decay. The daughter nucleus has"
      },
      "chon": [
       {
        "vi": "Z = 90, A = 234.",
        "en": "Z = 90, A = 234."
       },
       {
        "vi": "Z = 92, A = 234.",
        "en": "Z = 92, A = 234."
       },
       {
        "vi": "Z = 94, A = 242.",
        "en": "Z = 94, A = 242."
       },
       {
        "vi": "Z = 91, A = 238.",
        "en": "Z = 91, A = 238."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Z giảm 2, A giảm 4: Z = 90, A = 234 (hạt nhân ²³⁴₉₀Th).",
       "en": "Z goes down by 2, A by 4: Z = 90, A = 234 (²³⁴₉₀Th)."
      }
     }
    }
   ],
   "giang": [
    [
     "An alpha particle is a helium nucleus: two protons and two neutrons.",
     "Hạt alpha là hạt nhân heli: hai proton và hai neutron."
    ],
    [
     "It ionises strongly, so a sheet of paper can stop it.",
     "Nó ion hoá mạnh nên một tờ giấy có thể chặn được."
    ],
    [
     "In alpha decay, Z goes down by two and A goes down by four.",
     "Trong phóng xạ alpha, Z giảm hai và A giảm bốn."
    ]
   ],
   "hoiGV": [
    [
     "Which laws do we use to find the daughter nucleus?",
     "Dùng định luật nào để tìm hạt nhân con?",
     "Conservation of charge (Z) and of mass number (A) (bảo toàn điện tích và số khối)."
    ]
   ],
   "lenh": [
    [
     "Write the equation on your mini-board.",
     "Viết phương trình lên bảng con."
    ]
   ],
   "tu": [
    [
     "alpha particle",
     "/ˈælfə ˈpɑːtɪkl/",
     "hạt alpha"
    ],
    [
     "helium nucleus",
     "/ˈhiːliəm ˈnjuːkliəs/",
     "hạt nhân heli"
    ],
    [
     "mass number",
     "/mæs ˈnʌmbə(r)/",
     "số khối"
    ],
    [
     "atomic number",
     "/əˈtɒmɪk ˈnʌmbə(r)/",
     "số hiệu nguyên tử"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục a) Phóng xạ alpha và câu hỏi “nêu tính chất, viết phương trình phân rã α”. Hạt nhân trong câu 2 bị mất khi đọc → dùng ²²⁶Ra (ví dụ) và ²³⁸U (câu hỏi); rà soát 13/12/2026 bổ sung đúng ví dụ của Câu hỏi 1 SGK tr.106 (²³⁵U → ²³¹Th + α) và hình phan-ra-alpha.svg. Hết tiết 1."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "b) Phóng xạ beta (β⁻, β⁺)",
    "en": "b) Beta decay (β⁻, β⁺)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "β⁻ là electron ⁰₋₁e; β⁺ là positron ⁰₊₁e, phóng ra từ hạt nhân với tốc độ xấp xỉ tốc độ ánh sáng.",
          "en": "β⁻ is an electron ⁰₋₁e; β⁺ is a positron ⁰₊₁e. They leave the nucleus at nearly the speed of light."
         },
         {
          "vi": "Ion hoá trung bình (yếu hơn α); đi được vài mét trong không khí, xuyên qua tờ giấy dày khoảng 1 mm nhưng bị chặn bởi tấm nhôm dày khoảng 1 mm.",
          "en": "They ionise less than α; they travel a few metres in air and pass through paper about 1 mm thick, but aluminium about 1 mm thick stops them."
         },
         {
          "vi": "Kèm theo là phản neutrino ν̄ (trong β⁻) hoặc neutrino ν (trong β⁺): không mang điện, khối lượng nghỉ vô cùng nhỏ.",
          "en": "An antineutrino ν̄ (in β⁻) or a neutrino ν (in β⁺) is also given out: no charge and an extremely small rest mass."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl12-bai23/phan-ra-beta.svg",
        "alt": "Trong phóng xạ β⁻, một neutron trong hạt nhân biến thành proton, phát ra electron và phản neutrino; trong phóng xạ β⁺, một proton biến thành neutron, phát ra positron và neutrino.",
        "w": 800,
        "h": 330,
        "chu": {
         "vi": "β⁻: n → p + e⁻ + ν̄; β⁺: p → n + e⁺ + ν.",
         "en": "β⁻: n → p + e⁻ + ν̄; β⁺: p → n + e⁺ + ν."
        }
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Dạng",
        "en": "Type"
       },
       {
        "vi": "Phương trình",
        "en": "Equation"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       }
      ],
      "hang": [
       [
        {
         "vi": "β⁻",
         "en": "β⁻"
        },
        {
         "vi": "X (Z, A) → Y (Z + 1, A) + ⁰₋₁e + ν̄",
         "en": "X (Z, A) → Y (Z + 1, A) + ⁰₋₁e + ν̄"
        },
        {
         "vi": "⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e + ν̄ (SGK tr.106)",
         "en": "⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁e + ν̄ (textbook p.106)"
        }
       ],
       [
        {
         "vi": "β⁺",
         "en": "β⁺"
        },
        {
         "vi": "X (Z, A) → Y (Z − 1, A) + ⁰₊₁e + ν",
         "en": "X (Z, A) → Y (Z − 1, A) + ⁰₊₁e + ν"
        },
        {
         "vi": "¹⁸₉F → ¹⁸₈O + ⁰₊₁e + ν (SGK tr.106)",
         "en": "¹⁸₉F → ¹⁸₈O + ⁰₊₁e + ν (textbook p.106)"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong phóng xạ β⁻, hạt nhân con so với hạt nhân mẹ có",
       "en": "In β⁻ decay, compared with the parent, the daughter nucleus has"
      },
      "chon": [
       {
        "vi": "Z tăng 1, A không đổi.",
        "en": "Z one more, the same A."
       },
       {
        "vi": "Z giảm 1, A không đổi.",
        "en": "Z one less, the same A."
       },
       {
        "vi": "Z giảm 2, A giảm 4.",
        "en": "Z two less, A four less."
       },
       {
        "vi": "Z và A không đổi.",
        "en": "the same Z and A."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một neutron biến thành proton và phát ra electron: Z tăng 1, A giữ nguyên.",
       "en": "A neutron changes into a proton and an electron is given out: Z goes up by 1, A stays the same."
      }
     }
    }
   ],
   "giang": [
    [
     "There are two kinds of beta decay: beta minus and beta plus.",
     "Có hai loại phóng xạ beta: beta trừ và beta cộng."
    ],
    [
     "Beta minus gives out an electron. Beta plus gives out a positron.",
     "Beta trừ phát ra electron. Beta cộng phát ra positron."
    ],
    [
     "The mass number does not change. Z goes up or down by one.",
     "Số khối không đổi. Z tăng hoặc giảm một."
    ]
   ],
   "hoiGV": [
    [
     "What stops beta rays?",
     "Vật gì chặn được tia beta?",
     "Aluminium about 1 mm thick (tấm nhôm dày khoảng 1 mm)."
    ],
    [
     "Why does A not change in beta decay?",
     "Vì sao A không đổi trong phóng xạ beta?",
     "An electron or a positron has mass number 0 (electron, positron có số khối 0)."
    ]
   ],
   "tu": [
    [
     "electron",
     "/ɪˈlektrɒn/",
     "electron"
    ],
    [
     "positron",
     "/ˈpɒzɪtrɒn/",
     "positron (phản hạt của electron)"
    ],
    [
     "neutrino",
     "/njuːˈtriːnəʊ/",
     "neutrino"
    ],
    [
     "antineutrino",
     "/ˌæntinjuːˈtriːnəʊ/",
     "phản neutrino"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục b) Phóng xạ beta (tính chất, phương trình β⁺ và β⁻, câu hỏi viết phương trình). Rà soát 13/12/2026: dựng lại đúng Câu hỏi 2 SGK tr.106 (β⁻ của ⁹⁰Sr, β⁺ của ¹⁸F – ¹⁸F cũng là đồng vị của Phiếu học tập 3); ¹⁴C (β⁻) vẫn có ở Luyện tập 1. Số liệu “giấy 1 mm, nhôm khoảng 1 mm” theo SGK (trước ghi “nhôm vài mm”). Hình phan-ra-beta.svg vẽ mới: electron/positron được tạo ra khi phân rã, không có sẵn trong hạt nhân. Tiết 2 bắt đầu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "c) Phóng xạ gamma (γ)",
    "en": "c) Gamma (γ) decay"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tia γ là sóng điện từ có bước sóng rất ngắn (dưới 10⁻¹¹ m), năng lượng cao, không mang điện → không lệch trong điện trường, từ trường.",
       "en": "Gamma rays are electromagnetic waves with a very short wavelength (below 10⁻¹¹ m) and high energy. They have no charge, so fields do not bend them."
      },
      {
       "vi": "Thường đi kèm phóng xạ α và β. Khả năng đâm xuyên lớn hơn nhiều so với α, β; muốn cản phải dùng vật liệu có mật độ lớn, bề dày lớn (ví dụ tấm chì dày khoảng 10 cm).",
       "en": "They usually come with α and β decay. They go through matter much more easily than α and β; to stop them we need dense, thick materials (for example lead about 10 cm thick)."
      },
      {
       "vi": "Hạt nhân con ở trạng thái kích thích (kí hiệu * hoặc m) chuyển về trạng thái năng lượng thấp hơn và phát ra tia γ; Z và A không đổi.",
       "en": "A daughter nucleus in an excited state (marked with m or an asterisk) drops to a lower energy state and gives out a γ ray; Z and A do not change."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ (y học hạt nhân):** technetium-99m dùng chụp ảnh cơ quan bên trong cơ thể: ⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + γ.",
      "en": "**Example (nuclear medicine):** technetium-99m is used to take pictures of organs inside the body: ⁹⁹ᵐ₄₃Tc → ⁹⁹₄₃Tc + γ."
     }
    },
    {
     "hinh": "vl12-bai23/cac-tia.svg",
     "alt": "So sánh khả năng đâm xuyên: α bị giấy chặn, β bị nhôm chặn, γ yếu đi sau tấm chì",
     "w": 820,
     "h": 340,
     "chu": {
      "vi": "Giấy chặn α; nhôm chặn β; chì dày chỉ làm tia γ yếu đi.",
      "en": "Paper stops α; aluminium stops β; thick lead only makes γ weaker."
     }
    }
   ],
   "giang": [
    [
     "Gamma rays are electromagnetic waves, like light but with much more energy.",
     "Tia gamma là sóng điện từ, giống ánh sáng nhưng năng lượng lớn hơn nhiều."
    ],
    [
     "They have no charge, so Z and A stay the same.",
     "Chúng không mang điện nên Z và A giữ nguyên."
    ],
    [
     "We need thick lead or concrete to stop them.",
     "Cần chì hoặc bê tông dày để chặn chúng."
    ]
   ],
   "hoiGV": [
    [
     "Which ray is the most penetrating?",
     "Tia nào đâm xuyên mạnh nhất?",
     "Gamma (tia γ)."
    ]
   ],
   "tu": [
    [
     "electromagnetic wave",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
     "sóng điện từ"
    ],
    [
     "wavelength",
     "/ˈweɪvleŋθ/",
     "bước sóng"
    ],
    [
     "penetrating power",
     "/ˈpenɪtreɪtɪŋ ˈpaʊə(r)/",
     "khả năng đâm xuyên"
    ],
    [
     "lead",
     "/led/",
     "chì"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục c) Phóng xạ gamma và câu hỏi về technetium. Lưu ý đọc “lead” (chì) là /led/, khác động từ “lead” /liːd/. Đối chiếu SGK: Câu hỏi tr.107 (⁹⁹ᵐTc)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "Nhiệm vụ 2 – So sánh các tia phóng xạ",
    "en": "Task 2 – Comparing the rays"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Câu 1. Giải thích hướng lệch của từng tia trong điện trường và từ trường.",
       "en": "Question 1. Explain how each ray is bent in electric and magnetic fields."
      },
      {
       "vi": "Câu 2. Giải thích vì sao các tia α, β, γ có khả năng đâm xuyên khác nhau.",
       "en": "Question 2. Explain why α, β and γ rays have different penetrating powers."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đặc điểm",
        "en": "Property"
       },
       {
        "vi": "Tia α",
        "en": "α ray"
       },
       {
        "vi": "Tia β",
        "en": "β ray"
       },
       {
        "vi": "Tia γ",
        "en": "γ ray"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bản chất",
         "en": "Nature"
        },
        {
         "vi": "Hạt nhân ⁴₂He",
         "en": "⁴₂He nuclei"
        },
        {
         "vi": "Electron (β⁻), positron (β⁺)",
         "en": "Electrons (β⁻), positrons (β⁺)"
        },
        {
         "vi": "Sóng điện từ",
         "en": "Electromagnetic waves"
        }
       ],
       [
        {
         "vi": "Điện tích",
         "en": "Charge"
        },
        {
         "vi": "+2e",
         "en": "+2e"
        },
        {
         "vi": "−e hoặc +e",
         "en": "−e or +e"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "Tốc độ",
         "en": "Speed"
        },
        {
         "vi": "khoảng 2·10⁷ m/s",
         "en": "about 2 × 10⁷ m/s"
        },
        {
         "vi": "gần bằng tốc độ ánh sáng",
         "en": "close to the speed of light"
        },
        {
         "vi": "tốc độ ánh sáng",
         "en": "the speed of light"
        }
       ],
       [
        {
         "vi": "Ion hoá",
         "en": "Ionising"
        },
        {
         "vi": "Mạnh",
         "en": "Strong"
        },
        {
         "vi": "Trung bình",
         "en": "Medium"
        },
        {
         "vi": "Yếu",
         "en": "Weak"
        }
       ],
       [
        {
         "vi": "Đâm xuyên",
         "en": "Penetrating"
        },
        {
         "vi": "Yếu (giấy chặn)",
         "en": "Weak (stopped by paper)"
        },
        {
         "vi": "Trung bình (nhôm khoảng 1 mm)",
         "en": "Medium (about 1 mm of aluminium)"
        },
        {
         "vi": "Mạnh (chì, bê tông dày)",
         "en": "Strong (thick lead, concrete)"
        }
       ],
       [
        {
         "vi": "Trong điện trường",
         "en": "In an electric field"
        },
        {
         "vi": "Lệch về bản âm",
         "en": "Bent to − plate"
        },
        {
         "vi": "β⁻ lệch về bản dương, β⁺ về bản âm",
         "en": "β⁻ to + plate, β⁺ to − plate"
        },
        {
         "vi": "Không lệch",
         "en": "Not bent"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Alpha ionises strongly, so it loses energy quickly and cannot go far.",
     "Alpha ion hoá mạnh nên mất năng lượng nhanh và không đi xa được."
    ],
    [
     "Gamma ionises weakly, so it can go a long way through matter.",
     "Gamma ion hoá yếu nên đi được rất xa trong vật chất."
    ],
    [
     "Strong ionising means weak penetrating, and the other way round.",
     "Ion hoá mạnh thì đâm xuyên yếu, và ngược lại."
    ]
   ],
   "hoiGV": [
    [
     "Why does the α ray bend towards the negative plate?",
     "Vì sao tia α lệch về bản âm?",
     "It is positive (+2e) (nó mang điện dương)."
    ],
    [
     "Why does the γ ray go straight?",
     "Vì sao tia γ đi thẳng?",
     "It has no charge (không mang điện)."
    ]
   ],
   "lenh": [
    [
     "Discuss for three minutes, then fill in the table.",
     "Thảo luận ba phút rồi điền bảng."
    ]
   ],
   "tu": [
    [
     "ionising",
     "/ˈaɪənaɪzɪŋ/",
     "ion hoá"
    ],
    [
     "charge",
     "/tʃɑːdʒ/",
     "điện tích"
    ],
    [
     "compare",
     "/kəmˈpeə(r)/",
     "so sánh"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Nhiệm vụ 2 – Phiếu học tập số 2 và bảng “Các loại phóng xạ”. Dòng “tác dụng sinh học: α nguy hiểm nhất, γ ít nguy hiểm” của bảng gốc dễ gây hiểu lầm (α chỉ rất nguy hiểm khi vào trong cơ thể; γ nguy hiểm cả ở ngoài) → không đưa vào bảng, nói rõ ở mục III. Có thể chiếu lại hình slide 10 và 13. Đối chiếu SGK: Hoạt động tr.107, Hình 23.3 (độ lệch và khả năng đâm xuyên). Video thí nghiệm thật ở slide 15."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu bản chất của phóng xạ và so sánh các tia phóng xạ",
    "en": "Period 1 · Activity 2.1. The nature of radioactivity and the types of radiation"
   },
   "tieu": {
    "vi": "Video thí nghiệm: tia α, β, γ bị chặn bởi giấy, nhôm, chì",
    "en": "Real demo: paper, aluminium and lead in front of α, β and γ sources"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Khả năng đâm xuyên của tia α, β, γ (video thí nghiệm có ống đếm)",
       "en": "Alpha, beta and gamma radiation demo (with a counter)"
      },
      "yt": "PQRl2dZ_vWk",
      "ds": [
       {
        "vi": "Dự đoán trước khi xem: với mỗi nguồn α, β, γ, tấm nào chặn được tia: giấy, nhôm hay chì?",
        "en": "Predict before watching: for each source (α, β, γ), which sheet stops it: paper, aluminium or lead?"
       },
       {
        "vi": "Quan sát số đếm khi đặt tờ giấy trước nguồn α → số đếm giảm gần về mức phông (tia α bị chặn).",
        "en": "Watch the count when a sheet of paper is put in front of the α source → it drops to about the background level (α is stopped)."
       },
       {
        "vi": "Nguồn β: giấy chưa chặn được; tấm nhôm khoảng 1 mm làm số đếm giảm mạnh. Nguồn γ: chì chỉ làm số đếm giảm dần, không chặn hết.",
        "en": "β source: paper does not stop it; aluminium about 1 mm thick cuts the count a lot. γ source: lead only reduces the count, it never stops it completely."
       },
       {
        "vi": "Kết luận, đối chiếu bảng slide 14 và SGK tr.107: khả năng đâm xuyên α < β < γ; khả năng ion hoá theo thứ tự ngược lại.",
        "en": "Conclusion, compare with the table on slide 14 and textbook p.107: penetrating power α < β < γ; ionising power is in the opposite order."
       }
      ],
      "nguon": "YouTube – Kit Betts-Masters, “Alpha, Beta and Gamma Radiation demo - GCSE Physics”, miễn phí",
      "ghi": {
       "vi": "Video do giáo viên thực hiện với nguồn kín trong phòng thí nghiệm; học sinh không tự làm. Tiếng Anh có phụ đề tự động – thầy xem trước và chọn đoạn chiếu.",
       "en": "A teacher does this with sealed sources in a school lab; students must not try it. Watch it first and choose the part to show."
      },
      "kiem": "13/12/2026: oEmbed YouTube – title “Alpha, Beta and Gamma Radiation demo - GCSE Physics”, author_name “Kit Betts-Masters” (chỉ kiểm được tiêu đề, chưa xem nội dung)."
     }
    }
   ],
   "giang": [
    [
     "Now let's see a real experiment with a radiation counter.",
     "Bây giờ cùng xem một thí nghiệm thật với máy đếm phóng xạ."
    ],
    [
     "Before each step, predict: will the count go down?",
     "Trước mỗi bước, hãy dự đoán: số đếm có giảm không?"
    ],
    [
     "Paper stops alpha. Aluminium stops beta. Lead only weakens gamma.",
     "Giấy chặn tia alpha. Nhôm chặn tia beta. Chì chỉ làm yếu tia gamma."
    ]
   ],
   "hoiGV": [
    [
     "Why does the count never fall to zero?",
     "Vì sao số đếm không bao giờ về 0?",
     "Because of background radiation around us (do phóng xạ phông của môi trường)."
    ],
    [
     "Which ray is the most penetrating?",
     "Tia nào đâm xuyên mạnh nhất?",
     "Gamma (tia γ)."
    ]
   ],
   "lenh": [
    [
     "Write your prediction for each source first.",
     "Viết dự đoán cho từng nguồn trước."
    ],
    [
     "Watch the counter carefully.",
     "Quan sát kĩ số đếm."
    ]
   ],
   "tu": [
    [
     "penetrate",
     "/ˈpenətreɪt/",
     "đâm xuyên"
    ],
    [
     "background radiation",
     "/ˈbækɡraʊnd ˌreɪdiˈeɪʃn/",
     "phóng xạ phông"
    ],
    [
     "sealed source",
     "/siːld sɔːs/",
     "nguồn kín"
    ],
    [
     "absorber",
     "/əbˈzɔːbə(r)/",
     "vật hấp thụ"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026): thay thí nghiệm không thể làm ở trường bằng video thí nghiệm thật, củng cố bảng so sánh slide 14 và Hình 23.3 SGK tr.107. Chỉ xác minh được tên video và tác giả qua oEmbed, chưa xem được nội dung → thầy xem trước. Dự phòng: video “Radiation: Range and Penetration” của QuantumBoffin (mã ZY-1RUQLsnE, oEmbed 13/12/2026). Không có mạng: dùng Hình 23.3 SGK."
  },
  {
   "phut": 9,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ",
    "en": "Period 1 · Activity 2.2. The decay law, half-life and activity"
   },
   "tieu": {
    "vi": "1. Định luật phóng xạ",
    "en": "1. The law of radioactive decay"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Tại t = 0, mẫu có N₀ hạt nhân chưa phân rã. Cứ sau một khoảng thời gian **T** thì một nửa số hạt nhân hiện có bị phân rã. **T là chu kì bán rã.**",
         "en": "At t = 0 there are N₀ undecayed nuclei. After each time interval **T**, half of the remaining nuclei decay. **T is the half-life.**"
        }
       },
       {
        "p": {
         "vi": "Sau T, 2T, 3T… kT: còn N₀/2, N₀/4, N₀/8… N₀/2ᵏ.",
         "en": "After T, 2T, 3T… kT: N₀/2, N₀/4, N₀/8… N₀/2ᵏ remain."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "**N = N₀·2^(−t/T)**: số hạt nhân còn lại giảm theo thời gian theo quy luật hàm số mũ.",
          "en": "**N = N₀·2^(−t/T)**: the number of nuclei left falls exponentially with time."
         }
        ]
       }
      ],
      [
       {
        "hinh": "../bai/hinh/vl12-b23-dinh-luat-phong-xa.svg",
        "alt": "Đồ thị N theo t: giảm một nửa sau mỗi chu kì bán rã",
        "w": 560,
        "h": 330,
        "chu": {
         "vi": "N giảm một nửa sau mỗi chu kì bán rã T.",
         "en": "N halves after every half-life T."
        }
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đồng vị",
        "en": "Isotope"
       },
       {
        "vi": "¹⁸F",
        "en": "¹⁸F"
       },
       {
        "vi": "⁹⁹ᵐTc",
        "en": "⁹⁹ᵐTc"
       },
       {
        "vi": "¹³¹I",
        "en": "¹³¹I"
       },
       {
        "vi": "¹⁴C",
        "en": "¹⁴C"
       },
       {
        "vi": "²³⁸U",
        "en": "²³⁸U"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chu kì bán rã T",
         "en": "Half-life T"
        },
        {
         "vi": "≈ 110 phút",
         "en": "≈ 110 min"
        },
        {
         "vi": "≈ 6 giờ",
         "en": "≈ 6 h"
        },
        {
         "vi": "≈ 8,0 ngày",
         "en": "≈ 8.0 days"
        },
        {
         "vi": "≈ 5 730 năm",
         "en": "≈ 5 730 years"
        },
        {
         "vi": "≈ 4,5·10⁹ năm",
         "en": "≈ 4.5 × 10⁹ years"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Ví dụ:** (SGK tr.108) Sau 244 s, 75% số hạt nhân đồng vị ¹⁵₈O đã phân rã. Còn lại 25% = 1/4 = 2⁻² ⇒ 244/T = 2 ⇒ **T = 122 s**.",
      "en": "**Example:** (Textbook p.108) After 244 s, 75% of the ¹⁵₈O nuclei have decayed. 25% = 1/4 = 2⁻² remain ⇒ 244/T = 2 ⇒ **T = 122 s**."
     }
    }
   ],
   "giang": [
    [
     "After one half-life, half of the nuclei are left. After two half-lives, a quarter is left.",
     "Sau một chu kì bán rã còn một nửa. Sau hai chu kì còn một phần tư."
    ],
    [
     "The graph is not a straight line. It is an exponential curve.",
     "Đồ thị không phải đường thẳng. Đó là đường cong hàm mũ."
    ],
    [
     "Different isotopes have very different half-lives.",
     "Các đồng vị khác nhau có chu kì bán rã rất khác nhau."
    ]
   ],
   "hoiGV": [
    [
     "After 3 half-lives, what fraction is left?",
     "Sau 3 chu kì bán rã còn lại bao nhiêu phần?",
     "1/8 (12.5%)."
    ],
    [
     "Does the sample ever decay completely after 2T?",
     "Sau 2T mẫu đã phân rã hết chưa?",
     "No, 1/4 is left (chưa, còn 1/4)."
    ]
   ],
   "lenh": [
    [
     "Complete the table: t = T, 2T, 3T, 4T.",
     "Hoàn thành bảng: t = T, 2T, 3T, 4T."
    ]
   ],
   "tu": [
    [
     "exponential",
     "/ˌekspəˈnenʃl/",
     "(theo hàm) mũ"
    ],
    [
     "isotope",
     "/ˈaɪsətəʊp/",
     "đồng vị"
    ],
    [
     "undecayed",
     "/ˌʌndɪˈkeɪd/",
     "chưa phân rã"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, mục II.1 (công thức (23.1), Hình 23.5, “các đồng vị khác nhau có T khác nhau”, ví dụ 244 s → T = 122 s = Câu hỏi SGK tr.108, đồng vị ¹⁵₈O – rà soát 13/12/2026 bổ sung tên đồng vị theo SGK). Chu kì bán rã trong bảng là giá trị có thật (làm tròn); ¹⁴C dùng 5 730 năm như PowerPoint."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ",
    "en": "Period 1 · Activity 2.2. The decay law, half-life and activity"
   },
   "tieu": {
    "vi": "2. Độ phóng xạ. Hằng số phóng xạ",
    "en": "2. Activity. The decay constant"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Độ phóng xạ H** đặc trưng cho tính phóng xạ mạnh hay yếu của một lượng chất phóng xạ, có giá trị bằng **số hạt nhân phân rã trong một giây**: H = −ΔN/Δt (Δt rất nhỏ).",
      "en": "**Activity H** tells us how strongly a sample is radioactive. It is **the number of nuclei that decay per second**: H = −ΔN/Δt (very small Δt)."
     }
    },
    {
     "p": {
      "vi": "Đơn vị SI: **becquerel (Bq)**, 1 Bq = 1 phân rã/s. Ngoài ra dùng curie: 1 Ci = 3,7·10¹⁰ Bq. Đo bằng thiết bị đo phóng xạ.",
      "en": "SI unit: **becquerel (Bq)**, 1 Bq = 1 decay per second. We also use the curie: 1 Ci = 3.7 × 10¹⁰ Bq. It is measured with radiation meters."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**H = λN**, với **λ = ln2 / T ≈ 0,693 / T** là **hằng số phóng xạ** (đơn vị s⁻¹), đặc trưng cho từng chất phóng xạ.",
       "en": "**H = λN**, where **λ = ln2 / T ≈ 0.693 / T** is the **decay constant** (unit s⁻¹), which is different for each radioactive substance."
      },
      {
       "vi": "**N = N₀e^(−λt)**; **H = H₀e^(−λt) = H₀·2^(−t/T)**, H₀ = λN₀ là độ phóng xạ ban đầu.",
       "en": "**N = N₀e^(−λt)**; **H = H₀e^(−λt) = H₀·2^(−t/T)**, where H₀ = λN₀ is the activity at t = 0."
      },
      {
       "vi": "Dạng chung: **x = x₀e^(−λt)**, x là số hạt chưa phân rã, độ phóng xạ hoặc tốc độ đếm.",
       "en": "General form: **x = x₀e^(−λt)**, where x is the number of undecayed nuclei, the activity or the count rate."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chất phóng xạ có T = 8,0 ngày. Hằng số phóng xạ của nó xấp xỉ",
       "en": "A substance has T = 8.0 days. Its decay constant is about"
      },
      "chon": [
       {
        "vi": "1,0·10⁻⁶ s⁻¹",
        "en": "1.0 × 10⁻⁶ s⁻¹"
       },
       {
        "vi": "8,7·10⁻² s⁻¹",
        "en": "8.7 × 10⁻² s⁻¹"
       },
       {
        "vi": "5,5 s⁻¹",
        "en": "5.5 s⁻¹"
       },
       {
        "vi": "6,9·10⁵ s⁻¹",
        "en": "6.9 × 10⁵ s⁻¹"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 8,0 · 86 400 = 691 200 s; λ = 0,693 / 691 200 ≈ 1,0·10⁻⁶ s⁻¹. Nhớ đổi T ra giây!",
       "en": "T = 8.0 × 86 400 = 691 200 s; λ = 0.693 / 691 200 ≈ 1.0 × 10⁻⁶ s⁻¹. Remember to change T into seconds!"
      }
     }
    }
   ],
   "giang": [
    [
     "Activity is the number of decays every second. The unit is the becquerel.",
     "Độ phóng xạ là số phân rã mỗi giây. Đơn vị là becquerel."
    ],
    [
     "Activity equals lambda times N. More nuclei means more decays.",
     "Độ phóng xạ bằng lambda nhân N. Càng nhiều hạt nhân thì càng nhiều phân rã."
    ],
    [
     "Lambda equals ln two over T. A short half-life means a large lambda.",
     "Lambda bằng ln hai chia T. Chu kì bán rã ngắn thì lambda lớn."
    ]
   ],
   "hoiGV": [
    [
     "If N halves, what happens to H?",
     "Nếu N giảm một nửa thì H thế nào?",
     "H also halves (H cũng giảm một nửa)."
    ],
    [
     "What unit must T have to get H in becquerels?",
     "T phải đổi ra đơn vị gì để H có đơn vị Bq?",
     "Seconds (giây)."
    ]
   ],
   "lenh": [
    [
     "Write the three formulas in your notebook.",
     "Ghi ba công thức vào vở."
    ]
   ],
   "tu": [
    [
     "activity",
     "/ækˈtɪvəti/",
     "độ phóng xạ"
    ],
    [
     "decay constant",
     "/dɪˈkeɪ ˈkɒnstənt/",
     "hằng số phóng xạ"
    ],
    [
     "becquerel",
     "/ˌbekəˈrel/",
     "becquerel (Bq)"
    ],
    [
     "count rate",
     "/kaʊnt reɪt/",
     "tốc độ đếm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục II.2 (định nghĩa H, Bq, Ci, cách suy ra H = λN, λ = ln2/T, H = H₀e^(−λt)). Công thức bị mất khi đọc → viết lại theo SGK. Dạng x = x₀e^(−λt) lấy từ Phụ lục I. Hết tiết 2."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ",
    "en": "Period 1 · Activity 2.2. The decay law, half-life and activity"
   },
   "tieu": {
    "vi": "Mô phỏng: 1 000 hạt nhân phân rã ngẫu nhiên nhưng tuân theo định luật phóng xạ",
    "en": "Simulation: 1 000 nuclei decay at random but follow the decay law"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật phóng xạ (Walter Fendt, HTML5)",
       "en": "Law of radioactive decay (Walter Fendt, HTML5)"
      },
      "url": "https://www.walter-fendt.de/html5/phen/lawdecay_en.htm",
      "ds": [
       {
        "vi": "Mô phỏng có 1 000 hạt nhân, chu kì bán rã T = 20 s. Dự đoán: sau 20 s, 40 s, 60 s còn bao nhiêu hạt nhân chưa phân rã?",
        "en": "There are 1 000 nuclei with half-life T = 20 s. Predict: how many are left after 20 s, 40 s and 60 s?"
       },
       {
        "vi": "Bấm Start: hạt nhân nào phân rã trước là hoàn toàn ngẫu nhiên, không đoán được.",
        "en": "Press Start: which nucleus decays next is completely random and cannot be predicted."
       },
       {
        "vi": "Bấm Pause ở khoảng 20 s, 40 s, 60 s và đọc N/N₀ trên đồ thị → gần 1/2, 1/4, 1/8 (≈ 500, 250, 125 hạt).",
        "en": "Press Pause at about 20 s, 40 s and 60 s and read N/N₀ on the graph → close to 1/2, 1/4, 1/8 (≈ 500, 250, 125 nuclei)."
       },
       {
        "vi": "Bấm Reset rồi chạy lại: số liệu hơi khác lần trước nhưng đồ thị vẫn bám đường N = N₀·2^(−t/T). Kết luận: phóng xạ tự phát, ngẫu nhiên, nhưng số lớn hạt nhân tuân theo định luật hàm mũ.",
        "en": "Press Reset and run it again: the numbers differ a little, but the graph still follows N = N₀·2^(−t/T). Conclusion: decay is spontaneous and random, yet a large number of nuclei follows the exponential law."
       }
      ],
      "nguon": "Walter Fendt – HTML5 Physics Apps (walter-fendt.de), miễn phí",
      "ghi": {
       "vi": "Trang này mở ở thẻ mới, không nhúng được vào slide. Tên nút có thể hơi khác – thầy thử trước.",
       "en": "This page opens in a new tab; it cannot be embedded in the slide. Button names may differ slightly – try it before class."
      },
      "kiem": "13/12/2026: WebFetch url – tiêu đề “Law of radioactive decay”, Walter Fendt; 1 000 hạt nhân, T = 20 s, có nút Start/Pause/Reset và đồ thị N/N₀."
     }
    }
   ],
   "giang": [
    [
     "Last lesson we learnt the decay law. Let's test it with a simulation.",
     "Tiết trước ta đã học định luật phóng xạ. Cùng kiểm tra bằng mô phỏng."
    ],
    [
     "We cannot say which nucleus will decay next.",
     "Ta không thể biết hạt nhân nào sẽ phân rã tiếp theo."
    ],
    [
     "But after each half-life, about half of the nuclei are left.",
     "Nhưng sau mỗi chu kì bán rã, còn lại khoảng một nửa số hạt nhân."
    ]
   ],
   "hoiGV": [
    [
     "After 60 s, about how many nuclei are left?",
     "Sau 60 s còn khoảng bao nhiêu hạt nhân?",
     "About 125, because 1 000 × (1/2)³ = 125 (khoảng 125 hạt)."
    ],
    [
     "Why are the results a little different each time?",
     "Vì sao mỗi lần chạy kết quả hơi khác nhau?",
     "Because decay is random (vì phân rã là ngẫu nhiên)."
    ]
   ],
   "lenh": [
    [
     "Write down your prediction before I press Start.",
     "Ghi dự đoán trước khi thầy/cô bấm Start."
    ],
    [
     "Read the graph at twenty, forty and sixty seconds.",
     "Đọc đồ thị tại 20, 40 và 60 giây."
    ]
   ],
   "tu": [
    [
     "random",
     "/ˈrændəm/",
     "ngẫu nhiên"
    ],
    [
     "half-life",
     "/ˈhɑːf laɪf/",
     "chu kì bán rã"
    ],
    [
     "exponential",
     "/ˌekspəˈnenʃl/",
     "hàm mũ"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026), mở đầu tiết 3: ôn định luật phóng xạ (slide 16–17) bằng mô phỏng, nối với tính ngẫu nhiên ở slide 9. Đã tính: 1 000·(1/2)¹ = 500, (1/2)² = 250, (1/2)³ = 125. Cần mạng; trang mở ở thẻ mới. Tiết 3 vốn đủ 45 phút: nếu thiếu giờ, rút gọn slide 20 (Em có biết) hoặc giao HS tự chạy mô phỏng ở nhà."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ",
    "en": "Period 1 · Activity 2.2. The decay law, half-life and activity"
   },
   "tieu": {
    "vi": "Nhiệm vụ 3 – Dược chất phóng xạ Flortaucipir",
    "en": "Task 3 – The radioactive drug Flortaucipir"
   },
   "khoi": [
    {
     "p": {
      "vi": "Flortaucipir chứa ¹⁸F (phóng xạ β⁺) được tiêm vào bệnh nhân để chụp ảnh bên trong cơ thể. ¹⁸F có chu kì bán rã khoảng 110 phút.",
      "en": "Flortaucipir contains ¹⁸F (a β⁺ emitter). It is injected into a patient to take pictures inside the body. ¹⁸F has a half-life of about 110 minutes."
     }
    },
    {
     "ds": [
      {
       "vi": "a) Sau khi tiêm bao lâu thì lượng ¹⁸F giảm còn 10% và 1% so với lúc đầu?",
       "en": "a) How long after the injection is the amount of ¹⁸F down to 10% and to 1%?"
      },
      {
       "vi": "b) Mỗi mL dược chất có độ phóng xạ ban đầu 10⁹ Bq. Tìm số hạt nhân ¹⁸F trong mỗi mL lúc đầu và sau 1 ngày.",
       "en": "b) Each mL has an initial activity of 10⁹ Bq. Find the number of ¹⁸F nuclei in each mL at the start and after 1 day."
      }
     ]
    },
    {
     "p": {
      "vi": "**Lời giải.** a) N/N₀ = 2^(−t/T) ⇒ t = T·log₂(N₀/N). Còn 10%: t = 110 · log₂10 ≈ 110 · 3,32 ≈ **365 phút ≈ 6,1 h**. Còn 1%: t = 110 · log₂100 ≈ **731 phút ≈ 12,2 h**.",
      "en": "**Solution.** a) N/N₀ = 2^(−t/T) ⇒ t = T·log₂(N₀/N). 10% left: t = 110 × log₂10 ≈ 110 × 3.32 ≈ **365 min ≈ 6.1 h**. 1% left: t = 110 × log₂100 ≈ **731 min ≈ 12.2 h**."
     }
    },
    {
     "p": {
      "vi": "b) λ = 0,693 / (110 · 60 s) ≈ 1,05·10⁻⁴ s⁻¹; N₀ = H₀/λ = 10⁹ / 1,05·10⁻⁴ ≈ **9,52·10¹² hạt nhân**. Sau 1 ngày = 1 440 phút: t/T ≈ 13,09 ⇒ N = N₀·2^(−13,09) ≈ 9,52·10¹² / 8 725 ≈ **1,09·10⁹ hạt nhân**.",
      "en": "b) λ = 0.693 / (110 × 60 s) ≈ 1.05 × 10⁻⁴ s⁻¹; N₀ = H₀/λ = 10⁹ / 1.05 × 10⁻⁴ ≈ **9.52 × 10¹² nuclei**. After 1 day = 1 440 min: t/T ≈ 13.09 ⇒ N = N₀·2^(−13.09) ≈ 9.52 × 10¹² / 8 725 ≈ **1.09 × 10⁹ nuclei**."
     }
    }
   ],
   "giang": [
    [
     "This is a real use of radioactivity in hospitals.",
     "Đây là ứng dụng thật của phóng xạ trong bệnh viện."
    ],
    [
     "First change the half-life into seconds. Then use N zero equals H zero over lambda.",
     "Trước hết đổi chu kì bán rã ra giây. Sau đó dùng N₀ = H₀ chia lambda."
    ],
    [
     "After one day, almost all of the fluorine-18 has decayed.",
     "Sau một ngày, gần như toàn bộ flo-18 đã phân rã."
    ]
   ],
   "hoiGV": [
    [
     "Why do doctors choose isotopes with a short half-life?",
     "Vì sao bác sĩ chọn đồng vị có chu kì bán rã ngắn?",
     "They decay quickly, so the patient gets less radiation (phân rã nhanh, bệnh nhân bị chiếu ít)."
    ],
    [
     "What fraction of ¹⁸F is left after 1 day?",
     "Sau 1 ngày còn bao nhiêu phần ¹⁸F?",
     "About 1/8 700, about 0.011% (khoảng 0,011%)."
    ]
   ],
   "lenh": [
    [
     "Work in groups for four minutes.",
     "Làm việc nhóm bốn phút."
    ],
    [
     "Use your calculator.",
     "Dùng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "inject",
     "/ɪnˈdʒekt/",
     "tiêm"
    ],
    [
     "radioactive drug",
     "/ˌreɪdiəʊˈæktɪv drʌɡ/",
     "dược chất phóng xạ"
    ],
    [
     "patient",
     "/ˈpeɪʃnt/",
     "bệnh nhân"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Nhiệm vụ 3 – Phiếu học tập số 3 (đề giữ nguyên; lời giải bị mất khi đọc → tính lại bằng python). Học sinh có thể giải câu a bằng logarit cơ số 2 hoặc ln: t = T·ln(N₀/N)/ln2. Tiết 3 bắt đầu bằng slide thí nghiệm 18 (mô phỏng định luật phóng xạ), sau đó là phiếu này. Đối chiếu SGK: Câu hỏi tr.109 (Flortaucipir ¹⁸F)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Rút ra định luật phóng xạ, chu kì bán rã và độ phóng xạ",
    "en": "Period 1 · Activity 2.2. The decay law, half-life and activity"
   },
   "tieu": {
    "vi": "Em có biết? Xác định tuổi bằng carbon-14",
    "en": "Did you know? Carbon-14 dating"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Năm 1947, Willard Frank Libby tìm ra phương pháp xác định niên đại cổ vật gốc hữu cơ nhờ đồng vị phóng xạ ¹⁴C (chu kì bán rã 5 730 năm).",
       "en": "In 1947, Willard Frank Libby found a way to date old objects from living things, using radioactive ¹⁴C (half-life 5 730 years)."
      },
      {
       "vi": "¹⁴C liên tục được tạo ra trong khí quyển và phân rã, nên tỉ lệ ¹⁴C trong khí quyển gần như không đổi (khoảng 1 nguyên tử ¹⁴C trên 10¹² nguyên tử carbon). Sinh vật còn sống giữ nguyên tỉ lệ này.",
       "en": "¹⁴C is made in the air all the time and also decays, so its share in the air stays almost constant (about 1 ¹⁴C atom per 10¹² carbon atoms). Living things keep this share."
      },
      {
       "vi": "Khi sinh vật chết, ¹⁴C không được bổ sung nữa và giảm theo định luật phóng xạ. Đo độ phóng xạ H của mẫu và so với H₀ của mẫu tươi: **t = (T/ln2)·ln(H₀/H)**.",
       "en": "When a living thing dies, it gets no new ¹⁴C, and the ¹⁴C decays by the decay law. Measure the activity H and compare it with H₀ of a fresh sample: **t = (T/ln2)·ln(H₀/H)**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Living things take in carbon-14 all their lives.",
     "Sinh vật hấp thụ carbon-14 suốt đời."
    ],
    [
     "After death, carbon-14 decays and is not replaced.",
     "Sau khi chết, carbon-14 phân rã và không được bổ sung."
    ],
    [
     "So the activity tells us how long ago it died.",
     "Vì vậy độ phóng xạ cho biết nó đã chết cách đây bao lâu."
    ]
   ],
   "hoiGV": [
    [
     "Can we date a stone tool with carbon-14?",
     "Có thể định tuổi một công cụ bằng đá nhờ carbon-14 không?",
     "No, stone is not from a living thing (không, đá không có nguồn gốc sinh vật)."
    ]
   ],
   "tu": [
    [
     "dating",
     "/ˈdeɪtɪŋ/",
     "xác định niên đại"
    ],
    [
     "organic",
     "/ɔːˈɡænɪk/",
     "hữu cơ"
    ],
    [
     "atmosphere",
     "/ˈætməsfɪə(r)/",
     "khí quyển"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “Em có biết” (Libby 1947, ¹⁴C, T = 5 730 năm, tỉ lệ 10¹²). PowerPoint ghi “Willand” → sửa thành Willard. Công thức t dùng lại ở Luyện tập (gỗ hoá thạch) và Bài 25."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Vẽ đồ thị phân rã bằng bảng tính và tìm chu kì bán rã (5.2.NC1b)",
    "en": "Plot a decay graph on a spreadsheet and find the half-life (5.2.NC1b)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột A: t (phút) = 0, 55, 110, 165, 220, 330, 440.",
       "en": "Column A: t (min) = 0, 55, 110, 165, 220, 330, 440."
      },
      {
       "vi": "Cột B (N₀ = 1000, T = 110 phút): gõ `=1000*2^(-A2/110)` rồi kéo xuống. Cột C kiểm tra: `=1000*EXP(-LN(2)/110*A2)` – hai cột phải bằng nhau.",
       "en": "Column B (N₀ = 1000, T = 110 min): type `=1000*2^(-A2/110)` and fill down. Check with column C: `=1000*EXP(-LN(2)/110*A2)` – both columns must be equal."
      },
      {
       "vi": "Vẽ biểu đồ tán xạ N – t; thêm đường xu hướng dạng **hàm mũ** (Exponential), hiện phương trình: y = 1000e^(−0,0063x) ⇒ λ ≈ 0,0063 phút⁻¹.",
       "en": "Make a scatter chart N – t; add an **exponential** trendline and show its equation: y = 1000e^(−0.0063x) ⇒ λ ≈ 0.0063 min⁻¹."
      },
      {
       "vi": "Tìm T hai cách: đọc trên đồ thị thời điểm N = 500; tính T = 0,693/λ ≈ 110 phút. So sánh.",
       "en": "Find T in two ways: read the time when N = 500 on the graph; work out T = 0.693/λ ≈ 110 min. Compare them."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "t (phút)",
        "en": "t (min)"
       },
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "55",
        "en": "55"
       },
       {
        "vi": "110",
        "en": "110"
       },
       {
        "vi": "165",
        "en": "165"
       },
       {
        "vi": "220",
        "en": "220"
       },
       {
        "vi": "330",
        "en": "330"
       },
       {
        "vi": "440",
        "en": "440"
       }
      ],
      "hang": [
       [
        {
         "vi": "N",
         "en": "N"
        },
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "707",
         "en": "707"
        },
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "354",
         "en": "354"
        },
        {
         "vi": "250",
         "en": "250"
        },
        {
         "vi": "125",
         "en": "125"
        },
        {
         "vi": "63",
         "en": "63"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Không có máy tính: vẽ đồ thị trên giấy kẻ ô từ bảng trên. Mở rộng: thay N bằng tốc độ đếm đo được (có dao động ngẫu nhiên) – đường xu hướng vẫn cho λ gần đúng.",
      "en": "No computer: plot the graph on squared paper from the table. Extension: use measured count rates (with random ups and downs) – the trendline still gives a good λ."
     }
    }
   ],
   "giang": [
    [
     "A spreadsheet is a technology tool to model the decay law.",
     "Bảng tính là công cụ công nghệ để mô hình hoá định luật phóng xạ."
    ],
    [
     "Type the formula once, then fill it down.",
     "Gõ công thức một lần rồi kéo xuống."
    ],
    [
     "The exponential trendline gives lambda. Then T equals 0.693 over lambda.",
     "Đường xu hướng hàm mũ cho ta lambda. Rồi T bằng 0,693 chia lambda."
    ]
   ],
   "hoiGV": [
    [
     "Why is a linear trendline wrong here?",
     "Vì sao đường xu hướng tuyến tính không phù hợp?",
     "The decay is exponential, not linear (phân rã theo hàm mũ)."
    ],
    [
     "Do the two values of T agree?",
     "Hai giá trị T có khớp nhau không?",
     "Yes, about 110 min (có, khoảng 110 phút)."
    ]
   ],
   "lenh": [
    [
     "Open a new spreadsheet.",
     "Mở một bảng tính mới."
    ],
    [
     "Save your file with your group name.",
     "Lưu tệp với tên nhóm."
    ]
   ],
   "tu": [
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ tán xạ"
    ],
    [
     "fill down",
     "/fɪl daʊn/",
     "kéo (sao chép) công thức xuống"
    ]
   ],
   "meo": "Hoạt động năng lực số 5.2.NC1b (Phụ lục I/III): dùng bảng tính làm giải pháp công nghệ mô tả định luật phóng xạ, xác định chu kì bán rã. Không có trong PowerPoint. Đã kiểm tra: ln2/110 = 0,00630 phút⁻¹; bảng N làm tròn đến đơn vị. Excel tiếng Việt có thể dùng dấu “;” thay “,” trong hàm (ở đây không có dấu phẩy). Có thể làm trên Google Trang tính."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Nhận biết biển báo và nêu nguyên tắc an toàn phóng xạ",
    "en": "Period 2 · Activity 2.3. Warning signs and radiation safety"
   },
   "tieu": {
    "vi": "Trạm 1 – Tác hại của tia phóng xạ",
    "en": "Station 1 – How radiation harms us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Phơi nhiễm liều lớn, thời gian dài: buồn nôn, suy nhược, rụng tóc, đột biến gen, ung thư…; nguồn mạnh dù thời gian ngắn có thể gây **bỏng phóng xạ**.",
       "en": "A large dose for a long time: sickness, weakness, hair loss, gene mutations, cancer…; a strong source, even for a short time, can cause **radiation burns**."
      },
      {
       "vi": "Mức độ ảnh hưởng phụ thuộc: cường độ tia, khả năng ion hoá, khả năng đâm xuyên, thời gian chiếu.",
       "en": "The harm depends on: how strong the radiation is, how strongly it ionises, how far it penetrates and how long we are exposed."
      },
      {
       "vi": "**α:** ở ngoài cơ thể ít nguy hiểm (da, giấy chặn được) nhưng **rất nguy hiểm khi vào trong cơ thể** (hít, nuốt) vì ion hoá mạnh. **β, γ:** gây hại cả từ trong lẫn ngoài cơ thể; γ đâm xuyên mạnh.",
       "en": "**α:** not very dangerous outside the body (skin and paper stop it), but **very dangerous inside the body** (breathed in or swallowed) because it ionises strongly. **β, γ:** harmful from inside and outside; γ penetrates deeply."
      },
      {
       "vi": "Hai loại phơi nhiễm: **chiếu xạ** (tia chiếu vào người) và **nhiễm bẩn phóng xạ** (bụi, chất lỏng phóng xạ dính vào hoặc vào cơ thể).",
       "en": "Two kinds of exposure: **irradiation** (rays hit the body) and **radioactive contamination** (radioactive dust or liquid on or inside the body)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Radiation can damage cells and genes.",
     "Tia phóng xạ có thể phá huỷ tế bào và gen."
    ],
    [
     "Alpha is stopped by skin, but it is very dangerous if we breathe it in.",
     "Alpha bị da chặn nhưng rất nguy hiểm nếu hít vào."
    ],
    [
     "The longer and stronger the exposure, the greater the harm.",
     "Phơi nhiễm càng lâu, càng mạnh thì càng nguy hại."
    ]
   ],
   "hoiGV": [
    [
     "Why is an α source inside the body so dangerous?",
     "Vì sao nguồn α trong cơ thể rất nguy hiểm?",
     "All its energy ionises nearby cells (toàn bộ năng lượng ion hoá các tế bào xung quanh)."
    ]
   ],
   "lenh": [
    [
     "Groups, move to the next station after three minutes.",
     "Sau ba phút các nhóm chuyển sang trạm tiếp theo."
    ]
   ],
   "tu": [
    [
     "exposure",
     "/ɪkˈspəʊʒə(r)/",
     "sự phơi nhiễm"
    ],
    [
     "dose",
     "/dəʊs/",
     "liều (chiếu xạ)"
    ],
    [
     "contamination",
     "/kənˌtæmɪˈneɪʃn/",
     "sự nhiễm bẩn"
    ],
    [
     "mutation",
     "/mjuːˈteɪʃn/",
     "đột biến"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, “Trạm dừng thú vị” – phiếu Trạm 1 và kết quả (tác hại, các yếu tố, tác hại từng tia, loại hình phơi nhiễm, biểu hiện, cách phòng tránh). Tổ chức hai trạm song song, mỗi trạm 3 phút. Đây cũng là nội dung đánh giá 1.2.NC1b (tác hại của tia đối với vật chất). Đối chiếu SGK: Hoạt động tr.111."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Nhận biết biển báo và nêu nguyên tắc an toàn phóng xạ",
    "en": "Period 2 · Activity 2.3. Warning signs and radiation safety"
   },
   "tieu": {
    "vi": "Trạm 2 – Biển cảnh báo phóng xạ",
    "en": "Station 2 – Radiation warning signs"
   },
   "khoi": [
    {
     "hinh": "vl12-bai23/bien-bao.svg",
     "alt": "Biển cảnh báo phóng xạ: hình ba cánh màu đen trên nền vàng",
     "w": 760,
     "h": 330,
     "chu": {
      "vi": "Biển cảnh báo phóng xạ: ba cánh màu đen trên nền vàng.",
      "en": "The radiation warning sign: a black trefoil on a yellow background."
     }
    },
    {
     "ds": [
      {
       "vi": "Đặt tại khu vực có thiết bị phát tia phóng xạ, nguồn phóng xạ hoặc trên chính thiết bị, vật chứa nguồn: cảnh báo không lại gần, không làm hỏng thiết bị, vật chứa.",
       "en": "It is put where there are radiation machines or sources, or on the machine or container itself: do not go near, do not damage the machine or container."
      },
      {
       "vi": "Nơi có nguy cơ phóng xạ: nhà máy điện hạt nhân, phòng chụp X-quang, chụp cắt lớp, phòng đặt máy gia tốc, phòng thí nghiệm có nguồn phóng xạ, kho/thùng chứa chất thải phóng xạ.",
       "en": "Places with radiation risk: nuclear power plants, X-ray and CT rooms, accelerator rooms, laboratories with radioactive sources, stores and containers of radioactive waste."
      },
      {
       "vi": "Gặp biển: tuân thủ hướng dẫn và nội quy, tránh xa nếu không có nhiệm vụ.",
       "en": "When you see the sign: follow the instructions and rules; keep away unless it is your job."
      }
     ]
    }
   ],
   "giang": [
    [
     "This yellow and black sign means radiation.",
     "Biển màu vàng đen này nghĩa là có phóng xạ."
    ],
    [
     "You can see it in hospitals, on X-ray room doors.",
     "Các em có thể thấy nó ở bệnh viện, trên cửa phòng chụp X-quang."
    ],
    [
     "If you see it, keep away and follow the rules.",
     "Nếu thấy biển, hãy tránh xa và tuân thủ nội quy."
    ]
   ],
   "hoiGV": [
    [
     "Where have you seen this sign?",
     "Em đã thấy biển này ở đâu?",
     "On the door of an X-ray room at a hospital (cửa phòng chụp X-quang)."
    ]
   ],
   "lenh": [
    [
     "Find the sign in your textbook pictures.",
     "Tìm biển báo trong hình SGK."
    ]
   ],
   "tu": [
    [
     "warning sign",
     "/ˈwɔːnɪŋ saɪn/",
     "biển cảnh báo"
    ],
    [
     "trefoil",
     "/ˈtrefɔɪl/",
     "hình ba cánh"
    ],
    [
     "accelerator",
     "/əkˈseləreɪtə(r)/",
     "máy gia tốc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phiếu Trạm 2 và kết quả (ý nghĩa biển cảnh báo, các địa điểm trong Hình 23.9). Hình biển báo vẽ lại theo mẫu quốc tế. Đã sửa “thùng đựng hoá chất độc hại” thành “thùng chứa chất thải phóng xạ”. Đối chiếu SGK: Hoạt động tr.111, Hình 23.9."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Nhận biết biển báo và nêu nguyên tắc an toàn phóng xạ",
    "en": "Period 2 · Activity 2.3. Warning signs and radiation safety"
   },
   "tieu": {
    "vi": "Ba nguyên tắc: khoảng cách – che chắn – thời gian",
    "en": "Three rules: distance – shielding – time"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ngoài các nguồn được kiểm soát, con người còn bị chiếu xạ thụ động: phóng xạ trong không khí, tia vũ trụ, đá và vật liệu xây dựng chứa đồng vị phóng xạ.",
      "en": "Besides controlled sources, we also receive natural radiation: from the air, cosmic rays, rocks and building materials with radioactive isotopes."
     }
    },
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Nguyên tắc",
           "en": "Rule"
          },
          {
           "vi": "Nội dung",
           "en": "What to do"
          }
         ],
         "hang": [
          [
           {
            "vi": "Khoảng cách",
            "en": "Distance"
           },
           {
            "vi": "Giữ khoảng cách đủ xa nguồn. Tăng gấp đôi khoảng cách thì liều hấp thụ giảm 4 lần (nguồn nhỏ, như nguồn điểm).",
            "en": "Stay far from the source. Double the distance and the dose falls to 1/4 (for a small, point-like source)."
           }
          ],
          [
           {
            "vi": "Che chắn",
            "en": "Shielding"
           },
           {
            "vi": "Dùng tấm chắn đủ tốt: càng dày, khối lượng riêng càng lớn thì cản tia càng mạnh (bê tông, cửa chì, kính pha chì, áo chì).",
            "en": "Use good shields: the thicker and denser, the better (concrete, lead doors, lead glass, lead aprons)."
           }
          ],
          [
           {
            "vi": "Thời gian",
            "en": "Time"
           },
           {
            "vi": "Giảm thiểu thời gian phơi nhiễm.",
            "en": "Spend as little time near the source as possible."
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai23/an-toan-phong-xa.svg",
        "alt": "Ba nguyên tắc an toàn phóng xạ: khoảng cách (tăng gấp đôi khoảng cách thì liều giảm 4 lần), che chắn (tấm chì, bê tông), thời gian (càng ngắn càng tốt).",
        "w": 800,
        "h": 330,
        "chu": {
         "vi": "Khoảng cách – che chắn – thời gian.",
         "en": "Distance – shielding – time."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Nhiệm vụ 4:** Nêu thêm biện pháp an toàn (nội quy, biển cảnh báo, vùng kiểm soát và vùng giám sát). Kho lưu giữ nguồn và chất thải phóng xạ áp dụng nguyên tắc nào? → **Che chắn** (tường bê tông, cửa chì, hầm cách li nguồn nước).",
      "en": "**Task 4:** Name more safety measures (safety rules, warning signs, controlled and supervised areas). Which rule do stores of sources and radioactive waste use? → **Shielding** (concrete walls, lead doors, vaults kept away from water)."
     }
    }
   ],
   "giang": [
    [
     "Remember three words: distance, shielding, time.",
     "Nhớ ba từ: khoảng cách, che chắn, thời gian."
    ],
    [
     "If you double the distance, the dose becomes four times smaller.",
     "Nếu tăng gấp đôi khoảng cách, liều giảm bốn lần."
    ],
    [
     "Following the rules protects people and the environment.",
     "Tuân thủ nguyên tắc giúp bảo vệ con người và môi trường."
    ]
   ],
   "hoiGV": [
    [
     "A worker moves from 1 m to 3 m from a small source. How does the dose change?",
     "Một công nhân lùi từ 1 m ra 3 m khỏi một nguồn nhỏ. Liều thay đổi thế nào?",
     "It becomes 9 times smaller (giảm 9 lần, theo 1/r²)."
    ],
    [
     "Why do X-ray rooms have lead doors?",
     "Vì sao phòng X-quang có cửa chì?",
     "Shielding (che chắn)."
    ]
   ],
   "lenh": [
    [
     "Discuss Task 4 in your group for four minutes.",
     "Thảo luận Nhiệm vụ 4 trong nhóm bốn phút."
    ]
   ],
   "tu": [
    [
     "shielding",
     "/ˈʃiːldɪŋ/",
     "che chắn"
    ],
    [
     "distance",
     "/ˈdɪstəns/",
     "khoảng cách"
    ],
    [
     "lead apron",
     "/led ˈeɪprən/",
     "áo chì"
    ],
    [
     "radioactive waste",
     "/ˌreɪdiəʊˈæktɪv weɪst/",
     "chất thải phóng xạ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục IV (phóng xạ thụ động, ba nguyên tắc a–c, Nhiệm vụ 4 – Phiếu học tập số 4 và kết quả). Ý “gấp đôi khoảng cách, liều giảm 4 lần” đúng với nguồn nhỏ (coi như nguồn điểm) – đã ghi rõ. Hết tiết 3. Đối chiếu SGK: Hoạt động tr.112. Hình an-toan-phong-xa.svg vẽ mới (rà soát 13/12/2026)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Kiểm chứng thông tin trên mạng và làm infographic (1.2.NC1b, 3.1.NC1a)",
    "en": "Check online information and make an infographic (1.2.NC1b, 3.1.NC1a)"
   },
   "khoi": [
    {
     "p": {
      "vi": "**1. Đánh giá nội dung số.** Mỗi câu dưới đây “tìm thấy trên mạng”. Đúng, sai hay gây hiểu lầm? Dựa vào kiến thức nào?",
      "en": "**1. Judge digital content.** Each sentence was “found online”. Is it true, false or misleading? Which physics tells you?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu tìm thấy",
        "en": "Claim"
       },
       {
        "vi": "Nhận định",
        "en": "Verdict"
       }
      ],
      "hang": [
       [
        {
         "vi": "“Tia α xuyên qua cơ thể người dễ dàng.”",
         "en": "“Alpha rays pass easily through the human body.”"
        },
        {
         "vi": "Sai: một tờ giấy, lớp da ngoài đã chặn được α.",
         "en": "False: paper or the outer skin stops α."
        }
       ],
       [
        {
         "vi": "“Một tấm nhôm 1 mm chặn hoàn toàn tia γ.”",
         "en": "“1 mm of aluminium stops γ rays completely.”"
        },
        {
         "vi": "Sai: cần chì, bê tông dày; γ chỉ yếu dần.",
         "en": "False: we need thick lead or concrete; γ only gets weaker."
        }
       ],
       [
        {
         "vi": "“Đun nóng chất thải phóng xạ sẽ làm nó hết phóng xạ nhanh.”",
         "en": "“Heating radioactive waste makes it stop being radioactive faster.”"
        },
        {
         "vi": "Sai: phóng xạ tự phát, không phụ thuộc nhiệt độ.",
         "en": "False: decay is spontaneous and does not depend on temperature."
        }
       ],
       [
        {
         "vi": "“Chuối có chất phóng xạ nên ăn chuối rất nguy hiểm.”",
         "en": "“Bananas are radioactive, so eating them is very dangerous.”"
        },
        {
         "vi": "Gây hiểu lầm: chuối chứa ít ⁴⁰K tự nhiên, liều rất nhỏ, không nguy hiểm.",
         "en": "Misleading: bananas contain a little natural ⁴⁰K; the dose is tiny and not dangerous."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**2. Sản phẩm số (3.1.NC1a):** mỗi nhóm thiết kế một infographic (Canva, PowerPoint…) gồm: biển cảnh báo, nơi có nguy cơ, 3 nguyên tắc an toàn, nguồn tham khảo tin cậy. Không có máy tính: vẽ áp phích trên giấy A3.",
      "en": "**2. Digital product (3.1.NC1a):** each group designs an infographic (Canva, PowerPoint…) with: the warning sign, risky places, the 3 safety rules and reliable sources. No computer: draw an A3 poster."
     }
    }
   ],
   "giang": [
    [
     "Not everything online is true. Check it with physics.",
     "Không phải mọi thứ trên mạng đều đúng. Hãy kiểm chứng bằng vật lí."
    ],
    [
     "Look at who wrote it and whether they give sources.",
     "Xem ai viết và họ có ghi nguồn không."
    ],
    [
     "Then make an infographic to share the safety rules.",
     "Sau đó làm infographic để chia sẻ các nguyên tắc an toàn."
    ]
   ],
   "hoiGV": [
    [
     "How do you know if a website is reliable?",
     "Làm sao biết một trang web đáng tin cậy?",
     "Official or scientific source, author, date, references (nguồn chính thống, tác giả, ngày, trích dẫn)."
    ]
   ],
   "lenh": [
    [
     "Finish your infographic at home and post it on the class page.",
     "Hoàn thành infographic ở nhà và đăng lên trang lớp."
    ]
   ],
   "tu": [
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "misleading",
     "/ˌmɪsˈliːdɪŋ/",
     "gây hiểu lầm"
    ],
    [
     "claim",
     "/kleɪm/",
     "nhận định, lời khẳng định"
    ]
   ],
   "meo": "Hoạt động năng lực số 1.2.NC1b và 3.1.NC1a (Phụ lục I/III), không có trong PowerPoint. Tiết 4 bắt đầu. Trên lớp chỉ làm phần 1 (3–4 phút) và giao phần 2 về nhà. Ý về chuối và ⁴⁰K là kiến thức phổ biến (kali tự nhiên có chứa ⁴⁰K)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Nhận biết biển báo và nêu nguyên tắc an toàn phóng xạ",
    "en": "Period 2 · Activity 2.3. Warning signs and radiation safety"
   },
   "tieu": {
    "vi": "Thiết kế hệ thống AI cảnh báo phóng xạ – ai chịu trách nhiệm?",
    "en": "Design an AI radiation warning system – who is responsible?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai23/he-thong-ai.svg",
     "alt": "Sơ đồ hệ thống AI cảnh báo phóng xạ: cảm biến, mô hình AI, đầu ra, con người kiểm soát",
     "w": 900,
     "h": 350,
     "chu": {
      "vi": "Đầu vào (cảm biến) → mô hình AI → đầu ra; con người kiểm soát và chịu trách nhiệm.",
      "en": "Input (sensors) → AI model → output; people stay in control and are responsible."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLd – Thiết kế:** cảm biến đo suất liều, ống đếm G–M gửi dữ liệu thời gian thực; thuật toán so sánh với ngưỡng an toàn và xu hướng tăng → mức rủi ro; đầu ra: còi, tin nhắn, bản đồ, khoá cửa phòng chiếu.",
       "en": "**NLd – Design:** dose-rate sensors and G–M counters send real-time data; the algorithm compares it with safe limits and trends → risk level; output: alarm, message, map, locking the room."
      },
      {
       "vi": "**Định tuổi:** máy tính/AI giúp xử lý nhiều số đo, nhưng kết quả phải theo định luật phóng xạ t = (T/ln2)·ln(H₀/H) – kiểm tra lại bằng công thức.",
       "en": "**Dating:** computers and AI help to process many measurements, but the answer must follow the decay law t = (T/ln2)·ln(H₀/H) – check it with the formula."
      },
      {
       "vi": "**NLb – Đạo đức:** nếu AI điều khiển máy xạ trị, máy chiếu xạ γ: lỗi dữ liệu, lỗi phần mềm, bị tấn công mạng → sai liều, nguy hiểm tính mạng (ví dụ: máy xạ trị Therac-25, thập niên 1980, lỗi phần mềm gây quá liều). Con người phải kiểm tra, có nút dừng khẩn cấp và chịu trách nhiệm cuối cùng.",
       "en": "**NLb – Ethics:** if AI controls a radiotherapy or γ irradiation machine, bad data, software bugs or cyber attacks can give a wrong dose and kill (example: the Therac-25 radiotherapy machine in the 1980s, where software errors caused overdoses). People must check, keep an emergency stop and take final responsibility."
      }
     ]
    }
   ],
   "giang": [
    [
     "Sensors collect data. The AI model decides the risk level.",
     "Cảm biến thu thập dữ liệu. Mô hình AI quyết định mức rủi ro."
    ],
    [
     "But a machine can make mistakes. People must stay in control.",
     "Nhưng máy có thể sai. Con người phải giữ quyền kiểm soát."
    ],
    [
     "Who is responsible if a patient gets the wrong dose?",
     "Ai chịu trách nhiệm nếu bệnh nhân bị chiếu sai liều?"
    ]
   ],
   "hoiGV": [
    [
     "What input data does the system need?",
     "Hệ thống cần dữ liệu đầu vào nào?",
     "Dose rate, counts, place, time (suất liều, số đếm, vị trí, thời gian)."
    ],
    [
     "Should the AI be allowed to switch on a γ source by itself?",
     "Có nên cho AI tự bật nguồn γ không?",
     "No; it may switch off for safety, but people decide to switch on (không; AI có thể tự tắt để an toàn, nhưng bật phải do người quyết định)."
    ]
   ],
   "lenh": [
    [
     "In groups, draw your own system in three boxes.",
     "Theo nhóm, vẽ hệ thống của nhóm em bằng ba ô."
    ]
   ],
   "tu": [
    [
     "real-time",
     "/ˈrɪəl taɪm/",
     "thời gian thực"
    ],
    [
     "threshold",
     "/ˈθreʃhəʊld/",
     "ngưỡng"
    ],
    [
     "radiotherapy",
     "/ˌreɪdiəʊˈθerəpi/",
     "xạ trị"
    ],
    [
     "responsibility",
     "/rɪˌspɒnsəˈbɪləti/",
     "trách nhiệm"
    ]
   ],
   "meo": "Hoạt động AI theo Phụ lục I/III: mục tiêu (AI giám sát an toàn phóng xạ, dự báo tuổi vật thể) và khung 3439 NLd, NLb. Không có trong PowerPoint. Ví dụ Therac-25 là bổ sung của người soạn (sự cố có thật, nhưng là phần mềm điều khiển, chưa phải AI) – thầy có thể lược bỏ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập 1: Xác định hạt nhân X",
    "en": "Exercise 1: Find the nucleus X"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phương trình",
        "en": "Equation"
       },
       {
        "vi": "X = ?",
        "en": "X = ?"
       },
       {
        "vi": "Dạng phóng xạ",
        "en": "Type"
       }
      ],
      "hang": [
       [
        {
         "vi": "a) ²³⁸₉₂U → ²³⁴₉₀Th + X",
         "en": "a) ²³⁸₉₂U → ²³⁴₉₀Th + X"
        },
        {
         "vi": "⁴₂He",
         "en": "⁴₂He"
        },
        {
         "vi": "α",
         "en": "α"
        }
       ],
       [
        {
         "vi": "b) ¹⁴₆C → ¹⁴₇N + X + ν̄",
         "en": "b) ¹⁴₆C → ¹⁴₇N + X + ν̄"
        },
        {
         "vi": "⁰₋₁e",
         "en": "⁰₋₁e"
        },
        {
         "vi": "β⁻",
         "en": "β⁻"
        }
       ],
       [
        {
         "vi": "c) ¹⁸₉F → X + ⁰₊₁e + ν",
         "en": "c) ¹⁸₉F → X + ⁰₊₁e + ν"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "β⁺",
         "en": "β⁺"
        }
       ],
       [
        {
         "vi": "d) ²¹⁰₈₄Po → X + ⁴₂He",
         "en": "d) ²¹⁰₈₄Po → X + ⁴₂He"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "α",
         "en": "α"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "c) X là",
       "en": "c) X is"
      },
      "chon": [
       {
        "vi": "¹⁸₈O",
        "en": "¹⁸₈O"
       },
       {
        "vi": "¹⁸₁₀Ne",
        "en": "¹⁸₁₀Ne"
       },
       {
        "vi": "¹⁷₈O",
        "en": "¹⁷₈O"
       },
       {
        "vi": "¹⁹₉F",
        "en": "¹⁹₉F"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A: 18 = A_X + 0 ⇒ A_X = 18; Z: 9 = Z_X + 1 ⇒ Z_X = 8 → oxygen ¹⁸₈O.",
       "en": "A: 18 = A_X + 0 ⇒ A_X = 18; Z: 9 = Z_X + 1 ⇒ Z_X = 8 → oxygen ¹⁸₈O."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "d) X là",
       "en": "d) X is"
      },
      "chon": [
       {
        "vi": "²⁰⁶₈₄Po",
        "en": "²⁰⁶₈₄Po"
       },
       {
        "vi": "²⁰⁶₈₂Pb",
        "en": "²⁰⁶₈₂Pb"
       },
       {
        "vi": "²⁰⁸₈₂Pb",
        "en": "²⁰⁸₈₂Pb"
       },
       {
        "vi": "²¹⁴₈₆Rn",
        "en": "²¹⁴₈₆Rn"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "A = 210 − 4 = 206; Z = 84 − 2 = 82 → chì ²⁰⁶₈₂Pb.",
       "en": "A = 210 − 4 = 206; Z = 84 − 2 = 82 → lead ²⁰⁶₈₂Pb."
      }
     }
    }
   ],
   "giang": [
    [
     "Use conservation of mass number and charge.",
     "Dùng bảo toàn số khối và điện tích."
    ],
    [
     "Add the numbers on the top, then the numbers on the bottom.",
     "Cộng các số ở trên, rồi các số ở dưới."
    ]
   ],
   "hoiGV": [
    [
     "In equation b, why is A the same on both sides?",
     "Ở phương trình b, vì sao A hai vế bằng nhau?",
     "The electron has A = 0 (electron có A = 0)."
    ]
   ],
   "lenh": [
    [
     "Do c and d on your mini-board, then show me.",
     "Làm câu c, d trên bảng con rồi giơ lên."
    ]
   ],
   "tu": [
    [
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "equation",
     "/ɪˈkweɪʒn/",
     "phương trình"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, Luyện tập 1 câu 1 (xác định hạt nhân trong 4 phương trình). Các phương trình gốc bị mất khi đọc → thay bằng 4 phân rã có thật (²³⁸U, ¹⁴C, ¹⁸F, ²¹⁰Po)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập 2: Bài toán định luật phóng xạ",
    "en": "Exercise 2: Decay-law problems"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài 1.** Một mẫu có λ = 0,1 s⁻¹, ban đầu có 5·10¹² hạt nhân chưa phân rã. Tìm số hạt nhân đã phân rã và độ phóng xạ sau 30 s.",
      "en": "**Problem 1.** A sample has λ = 0.1 s⁻¹ and 5 × 10¹² undecayed nuclei at the start. Find the number of decayed nuclei and the activity after 30 s."
     }
    },
    {
     "p": {
      "vi": "Giải: N = N₀e^(−λt) = 5·10¹²·e⁻³ ≈ 2,49·10¹¹. Đã phân rã: ΔN = N₀ − N ≈ **4,75·10¹²**. H = λN = 0,1 · 2,49·10¹¹ ≈ **2,49·10¹⁰ Bq**.",
      "en": "Solution: N = N₀e^(−λt) = 5 × 10¹² × e⁻³ ≈ 2.49 × 10¹¹. Decayed: ΔN = N₀ − N ≈ **4.75 × 10¹²**. H = λN = 0.1 × 2.49 × 10¹¹ ≈ **2.49 × 10¹⁰ Bq**."
     }
    },
    {
     "p": {
      "vi": "**Bài 2.** Tỉ số độ phóng xạ ¹⁴C của mẫu gỗ hoá thạch và mẫu gỗ tươi cùng khối lượng là 0,63 (T = 5 730 năm). Tìm tuổi mẫu gỗ.",
      "en": "**Problem 2.** The ratio of the ¹⁴C activity of a fossil wood sample to that of fresh wood of the same mass is 0.63 (T = 5 730 years). Find the age of the wood."
     }
    },
    {
     "p": {
      "vi": "Giải: H/H₀ = 2^(−t/T) = 0,63 ⇒ t = T·ln(1/0,63)/ln2 = 5 730 · 0,462/0,693 ≈ **3 820 năm**.",
      "en": "Solution: H/H₀ = 2^(−t/T) = 0.63 ⇒ t = T·ln(1/0.63)/ln2 = 5 730 × 0.462/0.693 ≈ **3 820 years**."
     }
    },
    {
     "p": {
      "vi": "**Bài 3.** Tính độ phóng xạ của 1,0 µg ¹³¹I (M = 131 g/mol, T = 8,0 ngày). Giải: N = (m/M)·N_A = (10⁻⁶/131)·6,02·10²³ ≈ 4,60·10¹⁵; λ ≈ 1,0·10⁻⁶ s⁻¹ ⇒ H = λN ≈ **4,6·10⁹ Bq** (≈ 0,12 Ci).",
      "en": "**Problem 3.** Find the activity of 1.0 µg of ¹³¹I (M = 131 g/mol, T = 8.0 days). Solution: N = (m/M)·N_A = (10⁻⁶/131) × 6.02 × 10²³ ≈ 4.60 × 10¹⁵; λ ≈ 1.0 × 10⁻⁶ s⁻¹ ⇒ H = λN ≈ **4.6 × 10⁹ Bq** (≈ 0.12 Ci)."
     }
    }
   ],
   "giang": [
    [
     "In problem one, use e to the power minus lambda t.",
     "Ở bài một, dùng e mũ trừ lambda t."
    ],
    [
     "In problem two, the activity ratio tells us the age.",
     "Ở bài hai, tỉ số độ phóng xạ cho biết tuổi."
    ],
    [
     "In problem three, first find N from the mass, then H equals lambda N.",
     "Ở bài ba, trước hết tìm N từ khối lượng, rồi H bằng lambda N."
    ]
   ],
   "hoiGV": [
    [
     "Is the wood older or younger than one half-life?",
     "Mẫu gỗ có tuổi lớn hay nhỏ hơn một chu kì bán rã?",
     "Younger, because 0.63 > 0.5 (nhỏ hơn vì 0,63 > 0,5)."
    ],
    [
     "What is N_A?",
     "N_A là gì?",
     "The Avogadro constant, 6.02 × 10²³ mol⁻¹ (số Avogadro)."
    ]
   ],
   "lenh": [
    [
     "Solve problem one alone, then check with your partner.",
     "Tự giải bài một rồi đối chiếu với bạn."
    ]
   ],
   "tu": [
    [
     "fossil",
     "/ˈfɒsl/",
     "hoá thạch"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ],
    [
     "Avogadro constant",
     "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "hằng số (số) Avogadro"
    ]
   ],
   "meo": "Bài 1, 2 theo PowerPoint của thầy (Luyện tập 1 câu 2, 3; lời giải bị mất → tính lại). Bài 3 thay cho Luyện tập 2 (mẫu 10 g, T = 7,64 phút) vì tên đồng vị bị mất khi đọc PowerPoint; thầy có thể thay lại đề gốc. Đã tính: e⁻³ = 0,0498; ln(1/0,63) = 0,462."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Vòng quay may mắn – Hộp quà bí mật",
    "en": "Game: Lucky wheel – Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Hiện tượng phóng xạ là hiện tượng",
         "en": "Radioactivity is when"
        },
        "chon": [
         "một hạt nhân không bền tự phát phân rã thành hạt nhân khác, phát ra tia phóng xạ / an unstable nucleus spontaneously decays into another nucleus and gives out radiation",
         "một hạt nhân hấp thụ một neutron rồi biến đổi / a nucleus absorbs a neutron and changes",
         "có thể kiểm soát bằng điện trường, từ trường / it can be controlled by electric or magnetic fields",
         "hạt nhân phát tia khi bị bắn phá bằng hạt có động năng lớn / a nucleus gives out rays when hit by fast particles"
        ],
        "dung": 0,
        "dap": {
         "vi": "Một hạt nhân không bền vững tự phát phân rã thành hạt nhân khác và phát ra tia phóng xạ.",
         "en": "An unstable nucleus spontaneously decays into another nucleus and gives out radiation."
        }
       },
       {
        "cau": {
         "vi": "Tia có khả năng đâm xuyên mạnh nhất là",
         "en": "The most penetrating ray is"
        },
        "chon": [
         "tia α / α",
         "tia γ / γ",
         "tia β⁺ / β⁺",
         "tia β⁻ / β⁻"
        ],
        "dung": 1,
        "dap": {
         "vi": "Tia γ.",
         "en": "The γ ray."
        }
       },
       {
        "cau": {
         "vi": "Phát biểu nào SAI?",
         "en": "Which statement is FALSE?"
        },
        "chon": [
         "Trong phóng xạ α, hạt nhân con có ít neutron hơn hạt nhân mẹ / in α decay the daughter has fewer neutrons",
         "Trong phóng xạ β⁻, hạt nhân mẹ và con có cùng số khối / in β⁻ decay parent and daughter have the same mass number",
         "Trong phóng xạ β⁻, số neutron được bảo toàn / in β⁻ decay the number of neutrons is conserved",
         "Trong phóng xạ β⁺, số neutron không được bảo toàn / in β⁺ decay the number of neutrons is not conserved"
        ],
        "dung": 2,
        "dap": {
         "vi": "Sai ở C: trong β⁻ một neutron biến thành proton nên số neutron giảm 1.",
         "en": "C is false: in β⁻ decay a neutron becomes a proton, so the number of neutrons falls by 1."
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
         "vi": "Phát biểu nào ĐÚNG?",
         "en": "Which statement is TRUE?"
        },
        "chon": [
         "Phóng xạ phụ thuộc nhiệt độ / decay depends on temperature",
         "Phóng xạ là phản ứng hạt nhân toả năng lượng / radioactive decay is a nuclear reaction that releases energy",
         "Chu kì bán rã phụ thuộc khối lượng mẫu / the half-life depends on the mass of the sample",
         "Phóng xạ phụ thuộc áp suất / decay depends on pressure"
        ],
        "dung": 1,
        "dap": {
         "vi": "Phóng xạ là phản ứng hạt nhân toả năng lượng.",
         "en": "Radioactive decay is a nuclear reaction that releases energy."
        }
       },
       {
        "cau": {
         "vi": "Trong 4 ngày đêm có 75% số hạt nhân ban đầu bị phân rã. Chu kì bán rã là",
         "en": "In 4 days, 75% of the nuclei decay. The half-life is"
        },
        "chon": [
         "1 ngày / 1 day",
         "4 ngày / 4 days",
         "8 ngày / 8 days",
         "2 ngày / 2 days"
        ],
        "dung": 3,
        "dap": {
         "vi": "Còn 25% = 2⁻² ⇒ 4 ngày = 2T ⇒ T = 2 ngày đêm.",
         "en": "25% = 2⁻² is left ⇒ 4 days = 2T ⇒ T = 2 days."
        }
       },
       {
        "cau": {
         "vi": "Sau 4 giờ có 75% số hạt nhân N₀ bị phân rã. Chu kì bán rã là",
         "en": "After 4 hours, 75% of N₀ has decayed. The half-life is"
        },
        "chon": [
         "2 giờ / 2 h",
         "3 giờ / 3 h",
         "4 giờ / 4 h",
         "8 giờ / 8 h"
        ],
        "dung": 0,
        "dap": {
         "vi": "4 giờ = 2T ⇒ T = 2 giờ.",
         "en": "4 h = 2T ⇒ T = 2 h."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Chu kì bán rã của iodine-131 là 8 ngày.”",
         "en": "Read aloud in English: “The half-life of iodine-131 is 8 days.”"
        },
        "dap": {
         "vi": "“The half-life of iodine one-three-one is eight days.”",
         "en": "“The half-life of iodine one-three-one is eight days.”"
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
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ],
    [
     "Can you explain your answer?",
     "Em giải thích được không?",
     ""
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss with your team.",
     "Các em có mười giây để bàn với đội."
    ]
   ],
   "tu": [
    [
     "lucky wheel",
     "/ˈlʌki wiːl/",
     "vòng quay may mắn"
    ],
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Vòng quay may mắn” 6 câu, chuyển thành hộp quà. Câu 3: kí hiệu tia bị mất khi đọc, hiểu là A: α, B: β⁻, C: β⁻, D: β⁺ → đáp án C (thầy đối chiếu bản gốc). Câu 5 đáp án D (2 ngày đêm); câu 6 đáp án A (2 giờ)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng",
    "en": "Period 4 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: phóng xạ trong đời sống",
    "en": "Application: radioactivity in our lives"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Lĩnh vực",
        "en": "Field"
       },
       {
        "vi": "Ứng dụng",
        "en": "Use"
       }
      ],
      "hang": [
       [
        {
         "vi": "Y tế",
         "en": "Medicine"
        },
        {
         "vi": "Chẩn đoán: đồng vị phát γ hoặc β⁺ (⁹⁹ᵐTc, ¹⁸F) để chụp ảnh cơ quan. Điều trị: chùm tia γ xạ trị tiêu diệt tế bào ung thư.",
         "en": "Diagnosis: γ or β⁺ emitters (⁹⁹ᵐTc, ¹⁸F) to take pictures of organs. Treatment: γ beams in radiotherapy kill cancer cells."
        }
       ],
       [
        {
         "vi": "Công nghiệp",
         "en": "Industry"
        },
        {
         "vi": "Dùng tia γ kiểm tra khuyết tật trong kim loại, mối hàn, đường ống, bể chứa.",
         "en": "γ rays check for faults in metal, welds, pipes and tanks."
        }
       ],
       [
        {
         "vi": "Khoa học, khảo cổ",
         "en": "Science, archaeology"
        },
        {
         "vi": "Nghiên cứu cấu tạo hạt nhân; xác định tuổi cổ vật, đá, Trái Đất nhờ định luật phóng xạ (đo lượng đồng vị phóng xạ còn lại, ví dụ ¹⁴C, ²³⁸U).",
         "en": "Studying nuclei; dating old objects, rocks and the Earth with the decay law (measuring how much radioactive isotope is left, e.g. ¹⁴C, ²³⁸U)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Vì sao đồng vị dùng để chụp ảnh trong cơ thể thường phát tia γ và có chu kì bán rã ngắn (vài giờ)?",
      "en": "**Question:** Why do isotopes for body scans usually give out γ rays and have a short half-life (a few hours)?"
     }
    }
   ],
   "giang": [
    [
     "Radioactivity is dangerous, but it is also very useful.",
     "Phóng xạ nguy hiểm nhưng cũng rất hữu ích."
    ],
    [
     "Doctors use it to see inside the body and to treat cancer.",
     "Bác sĩ dùng nó để nhìn vào bên trong cơ thể và chữa ung thư."
    ],
    [
     "Scientists use the decay law to find the age of old things.",
     "Nhà khoa học dùng định luật phóng xạ để tìm tuổi của đồ vật cổ."
    ]
   ],
   "hoiGV": [
    [
     "Why γ and a short half-life for body scans?",
     "Vì sao chụp ảnh cơ thể dùng tia γ và chu kì bán rã ngắn?",
     "γ leaves the body and reaches the camera; a short half-life means a small dose (γ ra khỏi cơ thể tới máy ghi; T ngắn nên liều nhỏ)."
    ]
   ],
   "tu": [
    [
     "diagnosis",
     "/ˌdaɪəɡˈnəʊsɪs/",
     "chẩn đoán"
    ],
    [
     "weld",
     "/weld/",
     "mối hàn"
    ],
    [
     "archaeology",
     "/ˌɑːkiˈɒlədʒi/",
     "khảo cổ học"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint của thầy, 3 slide “Ứng dụng của tia gamma trong đời sống”. Đã viết lại ý “tia gamma dùng để xác định tuổi”: tuổi được xác định nhờ định luật phóng xạ (đo lượng đồng vị còn lại), không phải nhờ bản thân tia γ. Bài 24 sẽ học kĩ ứng dụng công nghiệp hạt nhân."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng",
    "en": "Period 4 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Nung nóng chất phóng xạ làm nó phân rã nhanh hơn.",
        "en": "Heating a radioactive substance makes it decay faster.",
        "dung": false,
        "giai": {
         "vi": "Sai. Phóng xạ tự phát, không phụ thuộc nhiệt độ.",
         "en": "False. Decay is spontaneous and does not depend on temperature."
        }
       },
       {
        "vi": "Tia γ không bị lệch trong điện trường.",
        "en": "γ rays are not bent by an electric field.",
        "dung": true,
        "giai": {
         "vi": "Đúng. Tia γ không mang điện.",
         "en": "True. γ rays have no charge."
        }
       },
       {
        "vi": "Trong phóng xạ β⁻, số khối không đổi và Z tăng 1.",
        "en": "In β⁻ decay, A stays the same and Z goes up by 1.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Sau hai chu kì bán rã, mẫu chất phóng xạ đã phân rã hết.",
        "en": "After two half-lives, the sample has decayed completely.",
        "dung": false,
        "giai": {
         "vi": "Sai. Còn lại 1/4 số hạt nhân ban đầu.",
         "en": "False. 1/4 of the nuclei are still left."
        }
       },
       {
        "vi": "Độ phóng xạ H = λN, đơn vị becquerel (Bq).",
        "en": "Activity H = λN, unit becquerel (Bq).",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Nguồn α ở bên ngoài cơ thể nguy hiểm hơn so với khi nó lọt vào trong cơ thể.",
        "en": "An α source outside the body is more dangerous than one inside the body.",
        "dung": false,
        "giai": {
         "vi": "Sai. α rất nguy hiểm khi vào trong cơ thể; ở ngoài, da đã chặn được.",
         "en": "False. α is very dangerous inside the body; outside, the skin stops it."
        }
       },
       {
        "vi": "Tăng gấp đôi khoảng cách tới một nguồn phóng xạ nhỏ thì liều hấp thụ giảm 4 lần.",
        "en": "Doubling the distance from a small source makes the dose 4 times smaller.",
        "dung": true,
        "giai": {
         "vi": "Đúng (liều tỉ lệ nghịch với bình phương khoảng cách).",
         "en": "True (the dose varies as 1/distance²)."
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
   "meo": "Các câu tổng hợp từ bảng so sánh, mục II và IV trong PowerPoint của thầy. Học sinh giơ thẻ Đúng/Sai."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng",
    "en": "Period 4 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Ôn tập: Ghép thuật ngữ",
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
        "radioactivity",
        "hiện tượng phóng xạ"
       ],
       [
        "radioactive decay",
        "phân rã phóng xạ"
       ],
       [
        "parent nucleus",
        "hạt nhân mẹ"
       ],
       [
        "daughter nucleus",
        "hạt nhân con"
       ],
       [
        "half-life",
        "chu kì bán rã"
       ],
       [
        "decay constant",
        "hằng số phân rã (hằng số phóng xạ)"
       ],
       [
        "activity",
        "độ phóng xạ"
       ],
       [
        "positron",
        "positron"
       ],
       [
        "antineutrino",
        "phản neutrino"
       ],
       [
        "shielding",
        "che chắn"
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
     "What is the unit of activity?",
     "Đơn vị của độ phóng xạ là gì?",
     "The becquerel, Bq (becquerel)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
    [
     "Read the word aloud, please.",
     "Em đọc to từ đó nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ]
   ],
   "meo": "Phần thêm. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Nếu thiếu thời gian, giao về nhà."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng",
    "en": "Period 4 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phóng xạ: hạt nhân không bền **tự phát, ngẫu nhiên** phân rã thành hạt nhân khác và phát ra tia phóng xạ.",
       "en": "Radioactivity: an unstable nucleus decays **spontaneously and randomly** into another nucleus and gives out radiation."
      },
      {
       "vi": "α: ⁴₂He, Z − 2, A − 4; β⁻: ⁰₋₁e, Z + 1; β⁺: ⁰₊₁e, Z − 1; γ: sóng điện từ, Z, A không đổi. Đâm xuyên: α < β < γ; ion hoá: α > β > γ.",
       "en": "α: ⁴₂He, Z − 2, A − 4; β⁻: ⁰₋₁e, Z + 1; β⁺: ⁰₊₁e, Z − 1; γ: an electromagnetic wave, Z and A unchanged. Penetrating: α < β < γ; ionising: α > β > γ."
      },
      {
       "vi": "N = N₀·2^(−t/T) = N₀e^(−λt); λ = ln2/T; H = λN (Bq); x = x₀e^(−λt).",
       "en": "N = N₀·2^(−t/T) = N₀e^(−λt); λ = ln2/T; H = λN (Bq); x = x₀e^(−λt)."
      },
      {
       "vi": "An toàn phóng xạ: nhận biết biển cảnh báo; giữ **khoảng cách**, **che chắn**, giảm **thời gian** tiếp xúc.",
       "en": "Radiation safety: know the warning sign; keep your **distance**, use **shielding**, cut down the **time**."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: phim của Becquerel bị tác dụng bởi tia phóng xạ phát ra từ uranium.",
      "en": "Back to the warm-up: Becquerel's film was affected by the radiation from the uranium."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up: what radioactivity is, the three rays, the decay law and safety.",
     "Cùng tổng kết: phóng xạ là gì, ba loại tia, định luật phóng xạ và an toàn."
    ]
   ],
   "hoiGV": [
    [
     "What are the three safety rules?",
     "Ba nguyên tắc an toàn là gì?",
     "Distance, shielding, time (khoảng cách, che chắn, thời gian)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide tóm tắt “Hiện tượng phóng xạ” (định nghĩa, phương trình α, β⁻, β⁺, chu kì bán rã, H = λN, ba nguyên tắc an toàn)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng",
    "en": "Period 4 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ sơ đồ tư duy hệ thống kiến thức trọng tâm của bài.",
       "en": "Draw a mind map of the key ideas of the lesson."
      },
      {
       "vi": "Giải các bài tập SGK, sách bài tập và đề luyện tập Bài 23 trên trang.",
       "en": "Do the textbook and workbook exercises and the Lesson 23 practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1a):** hoàn thành infographic “An toàn phóng xạ” của nhóm, ghi nguồn tham khảo.",
       "en": "**Digital product (3.1.NC1a):** finish your group's “Radiation safety” infographic and list your sources."
      },
      {
       "vi": "**Bảng tính (5.2.NC1b) và AI (NLd):** nộp tệp đồ thị phân rã; vẽ sơ đồ hệ thống AI cảnh báo phóng xạ của nhóm (đầu vào – thuật toán – đầu ra – vai trò con người).",
       "en": "**Spreadsheet (5.2.NC1b) and AI (NLd):** hand in your decay-graph file; draw your group's AI radiation warning system (input – algorithm – output – people's role)."
      },
      {
       "vi": "Chuẩn bị Bài 24. Công nghiệp hạt nhân.",
       "en": "Prepare Lesson 24. The nuclear industry."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, draw a mind map and finish your group products.",
     "Bài về nhà: vẽ sơ đồ tư duy và hoàn thành sản phẩm nhóm."
    ],
    [
     "Next time: the nuclear industry.",
     "Buổi sau: công nghiệp hạt nhân."
    ]
   ],
   "hoiGV": [
    [
     "What will you put in the centre of your mind map?",
     "Em đặt gì ở trung tâm sơ đồ tư duy?",
     "Radioactivity (hiện tượng phóng xạ)."
    ]
   ],
   "lenh": [
    [
     "Submit your products before the next lesson.",
     "Nộp sản phẩm trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ],
    [
     "nuclear industry",
     "/ˈnjuːkliə ˈɪndəstri/",
     "công nghiệp hạt nhân"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Nhiệm vụ về nhà” (sơ đồ tư duy, bài tập SGK, SBT, chuẩn bị bài sau); thêm sản phẩm năng lực số 3.1.NC1a, 5.2.NC1b và NLd theo Phụ lục I/III."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 24. Công nghiệp hạt nhân.",
      "en": "See you in Lesson 24. The nuclear industry."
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
