/* Bài giảng song ngữ – Bài 23. Hiện tượng phóng xạ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai23.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: N = N₀·2^(−t/T); N₀ = 2500 I-131: sau 8,02; 16,04; 24,06 ngày còn khoảng 1250; 625; 312 hạt (dao động ngẫu nhiên cỡ √N, ví dụ ± 35 ở 1250). Ví dụ 100 mg I-131 sau 24 ngày (3T) còn 12,5 mg. AI: “sau 2T hết sạch” – sai, còn 1/4. C-14 còn 25 % → 2T = 11 460 năm. λ = ln2/T; I-131: λ = 0,0864 /ngày.
   Bài cũ vl12-bai23 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai23-moi",
 "tomTat": "../#/bai/bai-23-hien-tuong-phong-xa",
 "tieuDe": {
  "vi": "Bài 23. Hiện tượng phóng xạ (khung Góc Lý Tin)",
  "en": "Lesson 23. Radioactivity (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "4 tiết (180 phút) · tuần 30, 31, 32 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "100 đồng xu (hoặc 100 viên xúc xắc) và một hộp để mô phỏng phân rã: tung, bỏ ra các đồng sấp.",
     "en": "100 coins (or dice) and a box to model decay: shake, remove the heads."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (chạy nhẹ cả trên máy yếu).",
     "en": "Computer, TV or projector, speakers; Internet for the videos and the site's simulation (with a 2D view button for slow machines)."
    }
   ],
   "hs": [
    {
     "vi": "SGK, vở, máy tính cầm tay; mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu có thể.",
     "en": "Textbook, notebook, calculator; one phone or computer with a spreadsheet per group if possible."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về phóng xạ; dự đoán.",
     "en": "Spark curiosity about radioactivity; predict."
    },
    "noiDung": {
     "vi": "Video đo chu kì bán rã bằng ống đếm Geiger; câu dự đoán.",
     "en": "Geiger-counter half-life video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video (hoặc làm thí nghiệm), nêu câu hỏi, yêu cầu nhóm dự đoán.",
      "en": "T sets the task (slides 1–6): show the video (or do the demo), ask the question and ask groups to predict.",
      "noi": [
       [
        "Watch carefully. What do you notice?",
        "Quan sát kĩ. Các em thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận nhóm 1 phút, ghi dự đoán vào phiếu.",
      "en": "Ss observe, discuss in groups for 1 minute and write a prediction.",
      "noi": [
       [
        "Discuss in your group for one minute.",
        "Thảo luận nhóm một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán và lí do.",
      "en": "2–3 groups give their prediction and reason.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without judging.",
      "noi": [
       [
        "We will check your predictions with data.",
        "Ta sẽ kiểm tra dự đoán bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Khám phá: thí nghiệm thật và đo trên mô phỏng của trang",
     "en": "Explore: a real experiment and measuring on the site's simulation"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Theo dõi N theo t; đo T của chất X; so tính ngẫu nhiên với N₀ khác nhau.",
     "en": "Track N against t; measure X's half-life; compare randomness for different N₀."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-phong-xa; bảng số liệu; trò tung đồng xu.",
     "en": "Simulation vl12-phong-xa; data table; the coin game."
    },
    "sanPham": {
     "vi": "Bảng N theo t và T của X.",
     "en": "A table of N against t and X's half-life."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn cách đặt thông số trên mô phỏng, đọc dụng cụ, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set the simulation, read the instruments and record.",
      "noi": [
       [
        "Change one quantity at a time.",
        "Mỗi lần chỉ đổi một đại lượng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo trên máy hoặc theo màn chiếu, ghi bảng số liệu.",
      "en": "Groups measure on a device or from the screen and fill in the table.",
      "noi": [
       [
        "Record your readings, please.",
        "Các em ghi số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm khác so sánh.",
      "en": "One group reads its table; the others compare.",
      "noi": [
       [
        "Our reading is…",
        "Số đo của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật thấy được từ bảng số liệu.",
      "en": "T points out the pattern in the data.",
      "noi": [
       [
        "What pattern do you see?",
        "Các em thấy quy luật gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Xử lí số liệu bằng công cụ số",
     "en": "Analyse the data with digital tools"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Vẽ N – t, ln N – t; tìm λ; đánh giá dao động ngẫu nhiên.",
     "en": "Plot N – t and ln N – t; find λ; judge random scatter."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm LN, đường xu hướng.",
     "en": "Spreadsheet, LN function, trendline."
    },
    "sanPham": {
     "vi": "Đồ thị và giá trị T, λ.",
     "en": "Graphs and values of T and λ."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập số liệu vào bảng tính, tính đại lượng dẫn xuất, vẽ đồ thị; nêu câu hỏi sai số.",
      "en": "T sets the task (slides 9–9): ask Ss to enter data in a spreadsheet, calculate, plot and answer the uncertainty question.",
      "noi": [
       [
        "Enter your data in the spreadsheet.",
        "Nhập số liệu vào bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy (hoặc giấy kẻ ô, máy tính cầm tay).",
      "en": "Groups work on a device (or graph paper and a calculator).",
      "noi": [
       [
        "Add a trendline.",
        "Thêm đường xu hướng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày đồ thị, kết quả và đánh giá sai số.",
      "en": "Groups present the graph, the result and the uncertainty.",
      "noi": [
       [
        "Within the uncertainty, the result is the same.",
        "Trong phạm vi sai số, kết quả như nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết luận đúng trong phạm vi sai số.",
      "en": "T concludes: the result holds within the uncertainty.",
      "noi": [
       [
        "Real data always scatter a little.",
        "Số liệu thật luôn dao động một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: định luật phóng xạ và chu kì bán rã",
     "en": "Explain: the decay law and half-life"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Phát biểu định luật phóng xạ, λ, H song ngữ; giải ví dụ.",
     "en": "State the decay law, λ and H in both languages; solve an example."
    },
    "noiDung": {
     "vi": "N = N₀·2^(−t/T), λ = ln2/T, H = λN; ví dụ I-131.",
     "en": "N = N₀·2^(−t/T), λ = ln2/T, H = λN; the I-131 example."
    },
    "sanPham": {
     "vi": "Vở ghi, lời giải.",
     "en": "Notes and solution."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say it in English with your partner.",
        "Nói bằng tiếng Anh với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Who can solve this on the board?",
        "Ai lên bảng giải bài này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức, nhắc lại dự đoán ở bước 1.",
      "en": "T sums up and returns to the step 1 predictions.",
      "noi": [
       [
        "Always check the units.",
        "Luôn kiểm tra đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "AI và phản biện",
     "en": "Evaluate with AI"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Phản biện nhận định AI “sau 2 chu kì bán rã thì hết”.",
     "en": "Question the AI claim that everything is gone after 2 half-lives."
    },
    "noiDung": {
     "vi": "Nhận định AI, số liệu mô phỏng.",
     "en": "The AI claim and simulation data."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra: còn 1/4.",
     "en": "The mistake named: a quarter remains."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI answer and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời này đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm chứng bằng mô phỏng hoặc thí nghiệm, viết câu lệnh mới.",
      "en": "Groups find the mistake, check it on the simulation or by experiment and write a new prompt.",
      "noi": [
       [
        "How can we check it?",
        "Ta kiểm chứng bằng cách nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và đọc câu lệnh của mình.",
      "en": "Groups name the mistake and read their prompt.",
      "noi": [
       [
        "The AI made a mistake here.",
        "AI sai ở chỗ này."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI có thể sai, luôn kiểm chứng bằng kiến thức và số liệu.",
      "en": "T concludes: AI can be wrong, so always check it with physics and data.",
      "noi": [
       [
        "We check AI with data.",
        "Ta kiểm tra AI bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Vận dụng, luyện tập, củng cố",
     "en": "Apply, practise and review"
    },
    "slide": [
     13,
     17
    ],
    "tiet": 4,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng định tuổi carbon, y học; an toàn phóng xạ; củng cố từ vựng.",
     "en": "Practise and apply to carbon dating and medicine; radiation safety; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, video tia α, β, γ, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, α β γ video, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice questions, the application, the card game and the exit ticket.",
      "noi": [
       [
        "Try these questions on your own first.",
        "Tự làm các câu này trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân rồi thảo luận cặp; chơi ghép thẻ theo đội.",
      "en": "Ss work alone, then discuss in pairs; play the matching game in teams.",
      "noi": [
       [
        "Discuss your answer with your partner.",
        "Trao đổi đáp án với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, đội báo điểm, nộp phiếu ra lớp.",
      "en": "Ss answer, teams report scores and hand in exit tickets.",
      "noi": [
       [
        "Which team has the most points?",
        "Đội nào nhiều điểm nhất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket, please.",
        "Nộp phiếu ra lớp nhé."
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
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Đo chu kì bán rã thật bằng ống đếm Geiger → theo dõi hàng nghìn hạt nhân phân rã ngẫu nhiên trên mô phỏng → tự rút ra định luật phóng xạ → kiểm chứng, phản biện cùng AI",
      "en": "A real half-life measurement with a Geiger counter → watch thousands of nuclei decay at random on the simulation → find the decay law yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 4 tiết (180 phút)",
      "en": "Time: 4 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Can we predict when one nucleus will decay?",
     "Chào cả lớp. Ta có đoán được khi nào một hạt nhân phân rã không?"
    ]
   ],
   "lenh": [
    [
     "Sit in your groups of four, please.",
     "Các em ngồi theo nhóm bốn người."
    ]
   ],
   "tu": [
    [
     "radioactivity",
     "/ˌreɪdiəʊækˈtɪvəti/",
     "hiện tượng phóng xạ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-phong-xa (mỗi hạt nhân phân rã ngẫu nhiên với xác suất 1 − e^(−λΔt); có I-131 T = 8,02 ngày, Rn-222 3,82 ngày, Co-60 5,27 năm, C-14 5730 năm và một chất X bí ẩn để học sinh tự đo T). Bài cũ (vl12-bai23) vẫn giữ để so sánh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Hôm nay em sẽ…",
    "en": "Today you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Mô tả** phóng xạ là quá trình tự phát, ngẫu nhiên.",
       "en": "**Describe** radioactive decay as spontaneous and random."
      },
      {
       "vi": "**Theo dõi số hạt nhân còn lại trên mô phỏng**, vẽ đồ thị N – t bằng bảng tính, tự đo chu kì bán rã của chất X.",
       "en": "**Track the number of undecayed nuclei on the simulation**, plot N – t in a spreadsheet and measure the half-life of substance X yourself."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật phóng xạ N = N₀·2^(−t/T), hằng số phóng xạ, độ phóng xạ.",
       "en": "**State the decay law N = N₀·2^(−t/T), the decay constant and activity in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một nhận định do AI viết** bằng số liệu.",
       "en": "**Judge an AI claim** with data."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Khởi động",
         "en": "1. Engage"
        },
        {
         "vi": "Xem đo chu kì bán rã thật; dự đoán",
         "en": "Watch a real half-life measurement; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Theo dõi phân rã trên mô phỏng, đo T của chất X",
         "en": "Track decay on the simulation and measure X's half-life"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị N – t, ln N – t",
         "en": "Spreadsheet: N – t and ln N – t graphs"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật phóng xạ song ngữ",
         "en": "The decay law in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa nhận định sai của AI",
         "en": "Correct an AI claim"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, định tuổi carbon, y học hạt nhân",
         "en": "Practice test with solutions on the site, carbon dating, nuclear medicine"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "There are six steps today. Look at the table.",
     "Hôm nay có sáu bước. Các em xem bảng."
    ]
   ],
   "meo": "Cho học sinh chụp bảng 6 bước để tự theo dõi tiến độ nhóm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · AI · Song ngữ",
    "en": "Digital skills · AI · Bilingual"
   },
   "tieu": {
    "vi": "Năng lực em rèn trong bài",
    "en": "Skills you practise today"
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
      "vi": "Song ngữ: đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
      "en": "Bilingual: read the key words, say the model sentences, write the conclusion in English."
     }
    }
   ],
   "giang": [
    [
     "You will use digital tools and check AI, not just copy it.",
     "Các em sẽ dùng công cụ số và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ, như bài cũ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ khoá của bài",
    "en": "Key words"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word"
       },
       {
        "vi": "Phiên âm",
        "en": "Pronunciation"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "radioactivity",
         "en": "radioactivity"
        },
        {
         "vi": "/ˌreɪdiəʊækˈtɪvəti/",
         "en": "/ˌreɪdiəʊækˈtɪvəti/"
        },
        {
         "vi": "hiện tượng phóng xạ",
         "en": "hiện tượng phóng xạ"
        }
       ],
       [
        {
         "vi": "radioactive decay",
         "en": "radioactive decay"
        },
        {
         "vi": "/ˌreɪdiəʊˈæktɪv dɪˈkeɪ/",
         "en": "/ˌreɪdiəʊˈæktɪv dɪˈkeɪ/"
        },
        {
         "vi": "sự phân rã phóng xạ",
         "en": "sự phân rã phóng xạ"
        }
       ],
       [
        {
         "vi": "spontaneous",
         "en": "spontaneous"
        },
        {
         "vi": "/spɒnˈteɪniəs/",
         "en": "/spɒnˈteɪniəs/"
        },
        {
         "vi": "tự phát",
         "en": "tự phát"
        }
       ],
       [
        {
         "vi": "random",
         "en": "random"
        },
        {
         "vi": "/ˈrændəm/",
         "en": "/ˈrændəm/"
        },
        {
         "vi": "ngẫu nhiên",
         "en": "ngẫu nhiên"
        }
       ],
       [
        {
         "vi": "half-life",
         "en": "half-life"
        },
        {
         "vi": "/ˈhɑːf laɪf/",
         "en": "/ˈhɑːf laɪf/"
        },
        {
         "vi": "chu kì bán rã",
         "en": "chu kì bán rã"
        }
       ],
       [
        {
         "vi": "decay constant",
         "en": "decay constant"
        },
        {
         "vi": "/dɪˈkeɪ ˈkɒnstənt/",
         "en": "/dɪˈkeɪ ˈkɒnstənt/"
        },
        {
         "vi": "hằng số phân rã",
         "en": "hằng số phân rã"
        }
       ],
       [
        {
         "vi": "activity",
         "en": "activity"
        },
        {
         "vi": "/ækˈtɪvəti/",
         "en": "/ækˈtɪvəti/"
        },
        {
         "vi": "độ phóng xạ",
         "en": "độ phóng xạ"
        }
       ],
       [
        {
         "vi": "parent nucleus",
         "en": "parent nucleus"
        },
        {
         "vi": "/ˈpeərənt ˈnjuːkliəs/",
         "en": "/ˈpeərənt ˈnjuːkliəs/"
        },
        {
         "vi": "hạt nhân mẹ",
         "en": "hạt nhân mẹ"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and repeat the key words.",
     "Nghe và nhắc lại các từ khoá."
    ]
   ],
   "tu": [
    [
     "radioactivity",
     "/ˌreɪdiəʊækˈtɪvəti/",
     "hiện tượng phóng xạ"
    ],
    [
     "radioactive decay",
     "/ˌreɪdiəʊˈæktɪv dɪˈkeɪ/",
     "sự phân rã phóng xạ"
    ],
    [
     "spontaneous",
     "/spɒnˈteɪniəs/",
     "tự phát"
    ],
    [
     "random",
     "/ˈrændəm/",
     "ngẫu nhiên"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: đo chu kì bán rã bằng ống đếm Geiger",
    "en": "Real experiment: measuring a half-life with a Geiger counter"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo chu kì bán rã của protactinium-234m bằng ống đếm Geiger",
       "en": "Measuring the half-life of protactinium-234m with a Geiger counter"
      },
      "yt": "AulNVCMwLsk",
      "nguon": "YouTube – kênh A Level Physics HQ, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Ống đếm đếm số tia phóng xạ mỗi 10 s.",
        "en": "The counter records the counts every 10 s."
       },
       {
        "vi": "Số đếm giảm đều hay giảm nhanh lúc đầu, chậm dần về sau?",
        "en": "Do the counts fall steadily, or fast at first and then more slowly?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Số đếm giảm còn một nửa sau khoảng 70 s, rồi lại còn một nửa sau 70 s tiếp. Điều này cho thấy",
       "en": "The count halves after about 70 s, then halves again after another 70 s. This shows that"
      },
      "chon": [
       {
        "vi": "thời gian để giảm một nửa luôn như nhau.",
        "en": "the time to halve is always the same."
       },
       {
        "vi": "chất phóng xạ hết sau 140 s.",
        "en": "the substance is used up after 140 s."
       },
       {
        "vi": "số đếm giảm đều theo thời gian.",
        "en": "the count falls at a steady rate."
       },
       {
        "vi": "ống đếm bị hỏng.",
        "en": "the counter is broken."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là chu kì bán rã. Hôm nay ta tìm hiểu vì sao lại như vậy.",
       "en": "That is the half-life. Today we find out why."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch how the count rate falls.",
     "Xem số đếm giảm thế nào."
    ]
   ],
   "meo": "Nhấn mạnh an toàn: thí nghiệm dùng nguồn phóng xạ được cấp phép, chỉ xem qua video."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Dự đoán của nhóm em",
    "en": "Your group's prediction"
   },
   "khoi": [
    {
     "p": {
      "vi": "Có 2500 hạt nhân I-131 (chu kì bán rã 8 ngày). Sau 16 ngày còn khoảng bao nhiêu hạt?",
      "en": "There are 2500 I-131 nuclei (half-life 8 days). About how many remain after 16 days?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 0.",
       "en": "A. 0."
      },
      {
       "vi": "B. 625.",
       "en": "B. 625."
      },
      {
       "vi": "C. 1250.",
       "en": "C. 1250."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "meo": "Đáp án B. Nhiều em chọn A."
  },
  {
   "phut": 15,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Theo dõi phân rã trên mô phỏng",
    "en": "Track decay on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Hiện tượng phóng xạ – phân rã ngẫu nhiên (mô phỏng của Góc Lý Tin)",
       "en": "Radioactivity – random decay (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-phong-xa.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "20/12/2026: mở thử trên trang; mỗi hạt nhân phân rã với xác suất 1 − e^(−λΔt), số hạt còn lại bám sát N₀·2^(−t/T)",
      "ds": [
       {
        "vi": "Chọn Iodine-131 (I-131), N₀ = 2500. Bấm Bắt đầu, đọc N sau mỗi chu kì bán rã (8, 16, 24 ngày).",
        "en": "Choose I-131, N₀ = 2500. Press Start and read N after each half-life (8, 16, 24 days)."
       },
       {
        "vi": "Chạy lại với N₀ = 100: N có bám sát đường lí thuyết như khi N₀ = 2500 không?",
        "en": "Run again with N₀ = 100: does N follow the theory curve as closely as with N₀ = 2500?"
       },
       {
        "vi": "Chọn chất X bí ẩn. Đo thời gian để N còn một nửa, nhập T vào ô và bấm Kiểm tra.",
        "en": "Choose the mystery substance X. Measure the time for N to halve, type T in the box and press Check."
       }
      ]
     }
    },
    {
     "p": {
      "vi": "Không có máy: tung 100 đồng xu, bỏ ra các đồng sấp (đã “phân rã”), đếm số còn lại sau mỗi lần tung.",
      "en": "No devices: shake 100 coins, remove the heads (the “decayed” ones) and count what is left after each shake."
     }
    }
   ],
   "giang": [
    [
     "We cannot predict one nucleus, but we can predict many.",
     "Không đoán được một hạt nhân, nhưng đoán được rất nhiều hạt nhân."
    ]
   ],
   "lenh": [
    [
     "Find the half-life of X.",
     "Tìm chu kì bán rã của X."
    ]
   ],
   "meo": "Chất X có T ngẫu nhiên mỗi lần tải trang, mỗi nhóm một đáp số khác nhau."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Bảng số liệu của nhóm",
    "en": "Your group's data table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "t (ngày)",
        "en": "t (days)"
       },
       {
        "vi": "t/T",
        "en": "t/T"
       },
       {
        "vi": "N đo được",
        "en": "N measured"
       },
       {
        "vi": "N₀·2^(−t/T)",
        "en": "N₀·2^(−t/T)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "2500",
         "en": "2500"
        },
        {
         "vi": "2500",
         "en": "2500"
        }
       ],
       [
        {
         "vi": "8,02",
         "en": "8.02"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "khoảng 1250",
         "en": "about 1250"
        },
        {
         "vi": "1250",
         "en": "1250"
        }
       ],
       [
        {
         "vi": "16,04",
         "en": "16.04"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "khoảng 625",
         "en": "about 625"
        },
        {
         "vi": "625",
         "en": "625"
        }
       ],
       [
        {
         "vi": "24,06",
         "en": "24.06"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "khoảng 312",
         "en": "about 312"
        },
        {
         "vi": "312",
         "en": "312"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo của nhóm dao động quanh giá trị lí thuyết, chênh cỡ √N (khoảng ± 35 ở N = 1250) vì phân rã là ngẫu nhiên.",
      "en": "Your counts scatter around the theory value by roughly √N (about ± 35 at N = 1250) because decay is random."
     }
    }
   ],
   "giang": [
    [
     "After two half-lives, one quarter is left.",
     "Sau hai chu kì bán rã, còn một phần tư."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị N – t và ln N – t",
    "en": "Plot N – t and ln N – t"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập t và N vào bảng tính. Vẽ N theo t: đường cong giảm dần.",
       "en": "Enter t and N. Plot N against t: a falling curve."
      },
      {
       "vi": "Thêm cột ln N (hàm LN). Vẽ ln N theo t: đường thẳng dốc xuống.",
       "en": "Add a column ln N (LN function). Plot ln N against t: a straight line sloping down."
      },
      {
       "vi": "Hệ số góc bằng −λ. Tính T = ln2/λ và so với 8,02 ngày.",
       "en": "The gradient is −λ. Work out T = ln2/λ and compare with 8.02 days."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nhóm A (N₀ = 100) đo T = 7,1 ngày, nhóm B (N₀ = 2500) đo T = 8,0 ngày. Vì sao?",
       "en": "Group A (N₀ = 100) measured T = 7.1 days; group B (N₀ = 2500) measured 8.0 days. Why?"
      },
      "chon": [
       {
        "vi": "Với ít hạt nhân, dao động ngẫu nhiên tương đối lớn hơn.",
        "en": "With fewer nuclei, the random scatter is relatively larger."
       },
       {
        "vi": "Chu kì bán rã phụ thuộc N₀.",
        "en": "The half-life depends on N₀."
       },
       {
        "vi": "Nhóm A làm sai.",
        "en": "Group A made a mistake."
       },
       {
        "vi": "Mô phỏng hỏng.",
        "en": "The simulation is broken."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dao động cỡ √N: 10 trên 100 (10 %) nhưng chỉ 50 trên 2500 (2 %). Muốn kết quả tin cậy cần nhiều hạt nhân hoặc lặp lại nhiều lần.",
       "en": "The scatter is about √N: 10 out of 100 (10 %) but only 50 out of 2500 (2 %). Reliable results need many nuclei or many repeats."
      }
     }
    }
   ],
   "giang": [
    [
     "The more nuclei, the more reliable the half-life.",
     "Càng nhiều hạt nhân, chu kì bán rã đo được càng tin cậy."
    ]
   ],
   "meo": "Năng lực số: hàm LN, đường xu hướng, so sánh kết quả các nhóm."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật phóng xạ",
    "en": "The law of radioactive decay"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phóng xạ là quá trình hạt nhân không bền tự phát phân rã, phát ra tia phóng xạ (α, β, γ). Quá trình ngẫu nhiên, không chịu ảnh hưởng của nhiệt độ, áp suất.",
       "en": "Radioactivity is the spontaneous decay of unstable nuclei, giving out radiation (α, β, γ). It is random and not affected by temperature or pressure."
      },
      {
       "vi": "Định luật phóng xạ: N = N₀·2^(−t/T) = N₀·e^(−λt), với λ = ln2/T. Độ phóng xạ H = λN (Bq).",
       "en": "Decay law: N = N₀·2^(−t/T) = N₀·e^(−λt), with λ = ln2/T. Activity H = λN (Bq)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Chu kì bán rã T: thời gian để một nửa số hạt nhân phân rã.",
       "en": "Half-life T: the time for half the nuclei to decay."
      },
      {
       "vi": "Sau n chu kì bán rã, còn N₀/2ⁿ: không bao giờ hết hẳn theo lí thuyết.",
       "en": "After n half-lives, N₀/2ⁿ remain: in theory it never reaches zero."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Half-life is the time for half the nuclei to decay.",
     "Chu kì bán rã là thời gian để một nửa số hạt nhân phân rã."
    ]
   ],
   "lenh": [
    [
     "Say the definition of half-life in English.",
     "Nói định nghĩa chu kì bán rã bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "activity",
     "/ækˈtɪvəti/",
     "độ phóng xạ"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ví dụ mẫu",
    "en": "Worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bệnh viện nhận 100 mg I-131 (T = 8,02 ngày) để điều trị tuyến giáp. Sau 24 ngày còn bao nhiêu? Tính hằng số phóng xạ.",
      "en": "A hospital receives 100 mg of I-131 (T = 8.02 days) for thyroid treatment. How much is left after 24 days? Find the decay constant."
     }
    },
    {
     "ds": [
      {
       "vi": "t/T ≈ 3 → m = 100/2³ = 12,5 mg.",
       "en": "t/T ≈ 3 → m = 100/2³ = 12.5 mg."
      },
      {
       "vi": "λ = ln2/T = 0,693/8,02 ≈ 0,0864 ngày⁻¹.",
       "en": "λ = ln2/T = 0.693/8.02 ≈ 0.0864 day⁻¹."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Count how many half-lives have passed.",
     "Đếm xem đã qua bao nhiêu chu kì bán rã."
    ]
   ]
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Nhận định này của AI đúng hay sai?",
    "en": "Is this AI claim right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chatbot viết: “Chu kì bán rã là thời gian để mất một nửa, nên sau 2 chu kì bán rã chất phóng xạ hết sạch.”",
      "en": "A chatbot wrote: “The half-life is the time to lose half, so after 2 half-lives the radioactive substance is all gone.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "So với số liệu mô phỏng, nhận định này",
       "en": "Compared with the simulation data, this claim is"
      },
      "chon": [
       {
        "vi": "sai: sau 2T còn 1/4 (khoảng 625 trong 2500 hạt).",
        "en": "wrong: after 2T a quarter remains (about 625 of 2500)."
       },
       {
        "vi": "đúng.",
        "en": "right."
       },
       {
        "vi": "sai: sau 2T còn 1/2.",
        "en": "wrong: half remains after 2T."
       },
       {
        "vi": "không kiểm tra được.",
        "en": "impossible to check."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi chu kì giảm một nửa của lượng còn lại, không phải một nửa lượng ban đầu.",
       "en": "Each half-life halves what is left, not half of the original amount."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: viết câu lệnh yêu cầu AI tính số hạt còn lại sau 1, 2, 3 chu kì bán rã từ 2500 hạt, rồi so với bảng của nhóm.",
      "en": "Task: write a prompt asking the AI for the number left after 1, 2 and 3 half-lives from 2500, then compare with your table."
     }
    }
   ],
   "giang": [
    [
     "Half of what is left, not half of the start.",
     "Một nửa của phần còn lại, không phải một nửa ban đầu."
    ]
   ]
  },
  {
   "phut": 8,
   "hd": {
    "vi": "6. Luyện tập · Practise",
    "en": "6. Practise"
   },
   "tieu": {
    "vi": "Luyện tập nhanh",
    "en": "Quick practice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Mẫu gỗ cổ còn 25 % lượng C-14 so với gỗ sống (T = 5730 năm). Tuổi mẫu gỗ khoảng",
       "en": "An ancient wood sample has 25 % of the C-14 in living wood (T = 5730 years). Its age is about"
      },
      "chon": [
       {
        "vi": "11 460 năm.",
        "en": "11,460 years."
       },
       {
        "vi": "5730 năm.",
        "en": "5730 years."
       },
       {
        "vi": "22 920 năm.",
        "en": "22,920 years."
       },
       {
        "vi": "1432 năm.",
        "en": "1432 years."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "25 % = 1/4 = 1/2² → 2 chu kì: 2 · 5730 = 11 460 năm.",
       "en": "25 % = 1/4 = 1/2² → 2 half-lives: 2 × 5730 = 11,460 years."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 23 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 23 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try this on your own first.",
     "Tự làm câu này trước."
    ]
   ]
  },
  {
   "phut": 8,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Phóng xạ trong đời sống và an toàn",
    "en": "Radioactivity in life, and safety"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Khả năng đâm xuyên của tia α, β, γ",
       "en": "How far α, β and γ radiation penetrate"
      },
      "yt": "PQRl2dZ_vWk",
      "nguon": "YouTube – Kit Betts-Masters, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Tia α bị tờ giấy chặn, β bị tấm nhôm vài mm chặn, γ cần chì dày.",
        "en": "α is stopped by paper, β by a few mm of aluminium, γ needs thick lead."
       },
       {
        "vi": "Ứng dụng: I-131 điều trị tuyến giáp, Co-60 xạ trị ung thư, C-14 định tuổi cổ vật.",
        "en": "Uses: I-131 treats the thyroid, Co-60 is used in cancer radiotherapy, C-14 dates ancient objects."
       }
      ]
     }
    },
    {
     "p": {
      "vi": "An toàn: không chạm, không tháo các thiết bị có biển cảnh báo phóng xạ; giữ khoảng cách, giảm thời gian tiếp xúc, dùng vật che chắn.",
      "en": "Safety: never touch or open equipment with a radiation warning sign; keep your distance, limit the time, use shielding."
     }
    }
   ],
   "giang": [
    [
     "Distance, time and shielding keep you safe.",
     "Khoảng cách, thời gian và che chắn giúp an toàn."
    ]
   ],
   "meo": "Lồng ghép giáo dục an toàn bức xạ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Trò chơi · Game",
    "en": "Game"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the cards"
   },
   "khoi": [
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
        "sự phân rã phóng xạ"
       ],
       [
        "spontaneous",
        "tự phát"
       ],
       [
        "random",
        "ngẫu nhiên"
       ],
       [
        "half-life",
        "chu kì bán rã"
       ],
       [
        "decay constant",
        "hằng số phân rã"
       ],
       [
        "activity",
        "độ phóng xạ"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each English word with its Vietnamese meaning.",
     "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
    ]
   ],
   "meo": "Đội trả lời bằng tiếng Anh được 2 điểm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Phiếu ra lớp · Exit ticket",
    "en": "Exit ticket"
   },
   "tieu": {
    "vi": "Trước khi ra về",
    "en": "Before you leave"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết định nghĩa chu kì bán rã bằng tiếng Anh.",
       "en": "Write the definition of half-life in English."
      },
      {
       "vi": "Vì sao không đoán được khi nào một hạt nhân phân rã?",
       "en": "Why can't we predict when one nucleus will decay?"
      },
      {
       "vi": "N₀ = 800, sau 3 chu kì bán rã còn bao nhiêu?",
       "en": "N₀ = 800: how many are left after 3 half-lives?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 800/2³ = 100.",
      "en": "Answer to question 3: 800/2³ = 100."
     }
    }
   ],
   "giang": [
    [
     "Answer the questions on your exit ticket.",
     "Trả lời các câu trên phiếu ra lớp."
    ]
   ],
   "meo": "Thu phiếu, đọc nhanh để biết lớp còn vướng chỗ nào."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bài sau: công nghiệp hạt nhân. Về nhà làm đề tự luyện Bài 23 trên Góc Lý Tin.",
      "en": "Next lesson: the nuclear industry. At home, do the Lesson 23 practice test on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Thank you, class. See you next time.",
     "Cảm ơn cả lớp. Hẹn gặp lại."
    ]
   ]
  }
 ]
};
