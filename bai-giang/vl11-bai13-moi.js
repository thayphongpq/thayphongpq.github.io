/* Bài giảng song ngữ – Bài 13. Sóng dừng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai13.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng v = √(mg/μ), μ = 0,004 kg/m, L = 1,0 m: m = 100 g → v = 15,64 m/s, f_n = n·v/(2L) = 7,82n → 7,8; 15,6; 23,5; 31,3 Hz cho n = 1–4 bụng; λ = 2L/n = 2; 1; 0,667; 0,5 m; λf ≈ 15,6 m/s. m = 200 g → v = 22,1 m/s, f₁ = 11,1 Hz. Ví dụ L = 1,2 m, 4 bụng, 50 Hz → λ = 0,60 m, v = 30 m/s. AI lấy λ = L/n: λ = 0,25 m → v = 7,8 m/s (sai, đúng 15,6).
   Bài cũ vl11-bai13 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai13-moi",
 "tomTat": "../#/bai/bai-13-song-dung",
 "tieuDe": {
  "vi": "Bài 13. Sóng dừng (khung Góc Lý Tin)",
  "en": "Lesson 13. Standing waves (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 14 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Sợi dây chun dài hoặc dây thừng nhỏ, một đầu buộc cố định; điện thoại có ứng dụng phát tần số (nếu có).",
     "en": "A long elastic cord or thin rope tied at one end; a phone with a tone-generator app (if available)."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (có nút Xem 2D cho máy yếu).",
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh (node or antinode?). Lớp khá: Mức 3 – mỗi nhóm quay chậm sóng dừng trên dây cao su, làm báo cáo số ngắn bằng tiếng Anh “Our standing wave” (ảnh có đánh dấu nút, bụng; bảng tần số – số bó) và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions (node or antinode?). Stronger classes: Level 3 – each group films a standing wave on a rubber cord in slow motion, makes a short English digital report “Our standing wave” (a photo with nodes and antinodes marked, a frequency–loop table) and presents it in 2 minutes. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 13 – Stationary waves, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất. Phiên âm IPA Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "stationary wave (standing wave)",
     "am": "/ˈsteɪʃənri weɪv/ (/ˈstændɪŋ weɪv/)",
     "nghia": "sóng dừng",
     "cau": "Standing waves are commonly observed on guitar strings when they are plucked."
    },
    {
     "tu": "node",
     "am": "/nəʊd/",
     "nghia": "nút",
     "cau": "Dust collects at the nodes because those points do not move."
    },
    {
     "tu": "antinode",
     "am": "/ˈæntinəʊd/",
     "nghia": "bụng",
     "cau": "The centre of the string formed an antinode with the largest displacement."
    },
    {
     "tu": "incident wave",
     "am": "/ˈɪnsɪdənt weɪv/",
     "nghia": "sóng tới",
     "cau": "The incident wave reached the end of the string before being reflected."
    },
    {
     "tu": "reflected wave",
     "am": "/rɪˈflektɪd weɪv/",
     "nghia": "sóng phản xạ",
     "cau": "The reflected wave travelled back along the string and interfered with the original wave."
    },
    {
     "tu": "superposition",
     "am": "/ˌsuːpəpəˈzɪʃn/",
     "nghia": "chồng chất",
     "cau": "The principle of superposition explains why waves can reinforce or cancel each other."
    },
    {
     "tu": "harmonic",
     "am": "/hɑːˈmɒnɪk/",
     "nghia": "hoạ âm",
     "cau": "The violin produced a clear second harmonic."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả hiện tượng",
       "en": "Describing a phenomenon"
      },
      "mau": [
       "Some points on the string stay at rest, while others oscillate with the largest amplitude.",
       "When the frequency increases, the number of loops increases."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân",
       "en": "Explaining causes"
      },
      "mau": [
       "A node forms where the incident wave and the reflected wave are in antiphase.",
       "An antinode forms because the two waves are in phase there."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu điều kiện",
       "en": "Stating conditions"
      },
      "mau": [
       "A standing wave forms only if the length of the string is a whole number of half-wavelengths.",
       "For a tube closed at one end, the length must be an odd number of quarter-wavelengths."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The wavelength is two times the length divided by the number of loops.",
       "The speed of the wave is about ten point six metres per second."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả kết quả thí nghiệm (số bó, nút, bụng), giải thích sự tạo thành nút – bụng bằng mẫu câu “… forms where …”, phát biểu điều kiện sóng dừng bằng “… only if …”, đọc to công thức L = nλ/2, báo cáo dữ liệu quay chậm và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the experiment (loops, nodes, antinodes), explain how nodes and antinodes form with “… forms where …”, state the conditions with “… only if …”, read out L = nλ/2, report the slow-motion data and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Thí nghiệm tạo sóng dừng; sóng dừng do sóng tới và sóng phản xạ (cùng biên độ, cùng bước sóng, ngược chiều) giao thoa; nút, bụng, hai nút liên tiếp cách nhau λ/2, nút – bụng gần nhất λ/4; điều kiện L = nλ/2 (hai đầu cố định) và L = (2n + 1)λ/4 (một đầu cố định – một đầu tự do, ống một đầu kín); sóng dừng trong nhạc cụ dây và khí; đo tốc độ truyền sóng.",
     "en": "The standing wave experiment; a standing wave is formed by the interference of an incident and a reflected wave (same amplitude, same wavelength, opposite directions); nodes, antinodes, neighbouring nodes λ/2 apart, a node and the nearest antinode λ/4 apart; the conditions L = nλ/2 (both ends fixed) and L = (2n + 1)λ/4 (one fixed end and one free end, a tube closed at one end); standing waves in string and wind instruments; measuring wave speed."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, giải thích, nêu điều kiện trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe, explain and state conditions in group work, reports and games."
    },
    "cognition": {
     "vi": "Quan sát – mô tả thí nghiệm, suy luận từ giao thoa (Bài 12) sang sóng dừng, khái quát điều kiện từ các trường hợp n = 1, 2, 3, vận dụng công thức tính λ, v, f; xử lí dữ liệu thực nghiệm và so sánh với lí thuyết; đánh giá độ chính xác của công cụ AI nhận diện nút, bụng.",
     "en": "Observing and describing the experiment, reasoning from interference (Lesson 12) to standing waves, generalising the conditions from n = 1, 2, 3, applying formulas for λ, v and f; processing experimental data and comparing it with theory; judging how accurate an AI tool that finds nodes and antinodes is."
    },
    "culture": {
     "vi": "Đàn Klông pút, đàn tính, sáo trúc của các dân tộc Việt Nam; dây đàn ghi-ta, vi-ô-lông; an toàn rung động của cầu, nhà cao tầng.",
     "en": "The klong put, the tinh lute and the bamboo flute of Vietnamese ethnic groups; guitar and violin strings; vibration safety of bridges and tall buildings."
    }
   },
   "phieu": {
    "tomTat": [
     "A standing wave is formed when two waves with the same amplitude and frequency travel in opposite directions along a string and interfere with each other.",
     "In a stationary wave, points that always remain stationary are called nodes, while points that always oscillate with maximum amplitude are called antinodes. The distance between two consecutive nodes is λ/2.",
     "The condition for a stationary wave on a string fixed at both ends is that the length of the string must be an integer multiple of half the wavelength: L = nλ/2 (n = 1, 2, 3, …).",
     "The condition for a stationary wave on a string with one fixed end and one free end, or in an air column with one closed end and one open end, is that the length must be an odd multiple of one-quarter of the wavelength: L = (2n + 1)λ/4 (n = 0, 1, 2, …)."
    ],
    "viDu": {
     "de": "A tuning fork that produces a note of 256 Hz is placed above a tube that is nearly filled with water. The water level is lowered until resonance is first heard. The length of the column of air above the water when resonance is first heard is 31.2 cm. Calculate the speed of the sound wave.",
     "buoc": [
      "Step 1 – Write down the known values: f = 256 Hz, L = 31.2 cm = 0.312 m. The air column is closed at the water surface and open at the top.",
      "Step 2 – At the first resonance, the length of the air column is one-quarter of a wavelength: L = λ/4, so λ = 4L = 4 × 0.312 = 1.248 m.",
      "Step 3 – Use the wave equation: v = fλ = 256 × 1.248 ≈ 319 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "On a string with a standing wave, the distance between two neighbouring nodes is",
      "chon": [
       "one wavelength.",
       "two wavelengths.",
       "half a wavelength.",
       "a quarter of a wavelength."
      ],
      "dung": 2,
      "dap": "C. Neighbouring nodes are λ/2 apart."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "node",
        "nút"
       ],
       [
        "antinode",
        "bụng"
       ],
       [
        "incident wave",
        "sóng tới"
       ],
       [
        "harmonic",
        "hoạ âm"
       ]
      ],
      "dap": "1 – nút; 2 – bụng; 3 – sóng tới; 4 – hoạ âm."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A standing wave is formed by the ______ of an incident wave and a ______ wave. Points that never move are ______; points with the largest amplitude are ______.",
      "dap": "superposition (interference); reflected; nodes; antinodes."
     },
     {
      "loai": "tinh",
      "de": "A stretched string of length 0.80 m is fixed at both ends and vibrates with two antinodes. (a) Calculate the wavelength of the wave on the string. (b) If the string vibrates with four antinodes, calculate the wavelength.",
      "dap": "(a) L = 2 × λ/2 = λ, so λ = 0.80 m. (b) L = 4 × λ/2, so λ = 2L/4 = 0.40 m."
     },
     {
      "loai": "tinh",
      "de": "For sound waves of frequency 2500 Hz, it is found that two nodes are separated by 20 cm, with three antinodes between them. (a) Determine the wavelength of these waves. (b) Use the wave equation, v = fλ, to determine the speed of sound in air.",
      "dap": "(a) Three antinodes between two nodes means 3 × λ/2 = 20 cm, so λ ≈ 13.3 cm = 0.133 m. (b) v = fλ = 2500 × 0.1333 ≈ 333 m/s."
     },
     {
      "loai": "dungSai",
      "de": "A string 1.2 m long is fixed at both ends and has a standing wave with 4 nodes (including both ends).",
      "y": [
       {
        "en": "There are 3 loops on the string.",
        "dung": true
       },
       {
        "en": "The wavelength is 1.2 m.",
        "dung": false
       },
       {
        "en": "There are 4 antinodes on the string.",
        "dung": false
       },
       {
        "en": "If the wave speed is 80 m/s, the frequency is 100 Hz.",
        "dung": true
       }
      ],
      "dap": "a True: 4 nodes make 3 loops. b False: λ = 2L/3 = 0.8 m. c False: there are 3 antinodes. d True: f = v/λ = 80/0.8 = 100 Hz."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why pressing a finger on a different fret of a guitar changes the pitch of the note.",
      "dap": "Pressing the fret changes the length L of the vibrating part of the string. For the fundamental, λ = 2L and f = v/(2L), so a shorter string gives a higher frequency, which means a higher pitch."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 13, Lesson 13, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu (đã tính lại: λ = 1,248 m; v ≈ 319 m/s), câu 1 (0,80 m; 0,40 m) và câu 2 (λ ≈ 13,3 cm; v ≈ 333 m/s); câu 3, 4 dựa vào hình của tài liệu nên không dùng; thêm câu trắc nghiệm (Củng cố 1 của PPT), nối cột, điền khuyết, đúng/sai theo bài toán áp dụng của PPT và câu giải thích về đàn ghi-ta. Lời giải trong tài liệu mất công thức – đã viết lại."
   },
   "docCongThuc": [
    [
     "L = nλ/2",
     "L equals n lambda over two",
     "A string fixed at both ends: the length is a whole number of half-wavelengths."
    ],
    [
     "L = (2n + 1)λ/4",
     "L equals two n plus one, times lambda over four",
     "One fixed end and one free end (or a closed–open tube): an odd number of quarter-wavelengths."
    ],
    [
     "d = λ/2",
     "d equals lambda over two",
     "The distance between two neighbouring nodes (or antinodes)."
    ],
    [
     "f = nv/(2L)",
     "f equals n v over two L",
     "The frequencies of standing waves on a string fixed at both ends."
    ],
    [
     "v = λf",
     "v equals lambda f",
     "Wave speed equals wavelength times frequency."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả được thí nghiệm tạo sóng dừng; giải thích được sự tạo thành sóng dừng do sóng tới và sóng phản xạ giao thoa.",
      "en": "Describes the standing wave experiment; explains that a standing wave is formed by the interference of the incident and reflected waves."
     },
     {
      "vi": "Xác định được nút, bụng, khoảng cách λ/2, λ/4; đếm đúng số bó, số nút, số bụng.",
      "en": "Identifies nodes and antinodes and the distances λ/2 and λ/4; counts loops, nodes and antinodes correctly."
     },
     {
      "vi": "Vận dụng được L = nλ/2, L = (2n + 1)λ/4 và v = λf để tính λ, f, v có đơn vị; giải thích được sóng dừng trong nhạc cụ.",
      "en": "Uses L = nλ/2, L = (2n + 1)λ/4 and v = λf to calculate λ, f and v with units; explains standing waves in musical instruments."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: standing wave, node, antinode, incident wave, reflected wave, superposition, harmonic.",
      "en": "Uses the key words correctly: standing wave, node, antinode, incident wave, reflected wave, superposition, harmonic."
     },
     {
      "vi": "Nói được câu giải thích (… forms where …) và câu nêu điều kiện (… only if …) bằng tiếng Anh.",
      "en": "Says explanation sentences (… forms where …) and condition sentences (… only if …) in English."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nút sóng và bụng sóng khác nhau thế nào? (Trả lời bằng tiếng Anh.)",
      "en": "How is a node different from an antinode? (Answer in English.)"
     },
     {
      "vi": "Dây dài 0,9 m, hai đầu cố định, có sóng dừng với 3 bụng. Tính bước sóng. (Đáp số: 0,6 m)",
      "en": "A string 0.9 m long, fixed at both ends, has a standing wave with 3 antinodes. Find the wavelength. (Answer: 0.6 m)"
     },
     {
      "vi": "Viết điều kiện có sóng dừng trong ống sáo một đầu kín, một đầu hở.",
      "en": "Write the condition for a standing wave in a pipe closed at one end and open at the other."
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
     "vi": "Gợi tò mò về sóng đứng yên trên dây; dự đoán.",
     "en": "Spark curiosity about waves that stand still; predict."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm sóng dừng tiếng Việt; câu dự đoán.",
     "en": "Vietnamese standing-wave video; prediction question."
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
     "vi": "Tìm các tần số có sóng dừng, đếm số bụng; đổi lực căng.",
     "en": "Find the frequencies that give standing waves, count antinodes; change the tension."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-song-dung; bảng số liệu.",
     "en": "Simulation vl11-song-dung; data table."
    },
    "sanPham": {
     "vi": "Bảng tần số và số bụng.",
     "en": "A table of frequencies and antinode counts."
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
    "tiet": 1,
    "mucTieu": {
     "vi": "Tính λ, v; nhận ra f_n tỉ lệ với n.",
     "en": "Work out λ and v; notice that f_n is proportional to n."
    },
    "noiDung": {
     "vi": "Bảng tính, đồ thị f – n.",
     "en": "Spreadsheet, f – n graph."
    },
    "sanPham": {
     "vi": "v ≈ 15,6 m/s không đổi.",
     "en": "v ≈ 15.6 m/s, constant."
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
     "vi": "Kiến thức: sóng dừng và điều kiện có sóng dừng",
     "en": "Explain: standing waves and the condition for them"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nút, bụng, điều kiện L = nλ/2 song ngữ; giải ví dụ.",
     "en": "State nodes, antinodes and L = nλ/2 in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Kiến thức, ví dụ L = 1,2 m.",
     "en": "Concepts; the L = 1.2 m example."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI lấy λ = L/n.",
     "en": "Question an AI solution that takes λ = L/n."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, v đúng 15,6 m/s.",
     "en": "The mistake named and the right v = 15.6 m/s."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào nhạc cụ dây; củng cố từ vựng.",
     "en": "Practise and apply to string instruments; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đàn guitar, đàn bầu, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, guitar and đàn bầu examples, card game, exit ticket."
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
    "vi": "Chương II. Sóng",
    "en": "Chapter II. Waves"
   },
   "tieu": {
    "vi": "Bài 13. Sóng dừng",
    "en": "Lesson 13. Standing waves"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Bộ thí nghiệm sóng dừng thật (video tiếng Việt) → tìm tần số cộng hưởng trên mô phỏng → tự rút ra điều kiện sóng dừng → kiểm chứng, phản biện cùng AI",
      "en": "A real standing-wave kit (Vietnamese video) → find resonant frequencies on the simulation → work out the standing-wave condition yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết (90 phút)",
      "en": "Time: 2 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. How does a guitar string make a clear note?",
     "Chào cả lớp. Dây đàn guitar phát ra nốt nhạc rõ ràng bằng cách nào?"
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
     "stationary wave (standing wave)",
     "/ˈsteɪʃənri weɪv/ (/ˈstændɪŋ weɪv/)",
     "sóng dừng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-song-dung (dây dài L = 1,0 m, khối lượng 4 g/m, lực căng bằng trọng lượng quả nặng, g = 9,78 m/s², v = √(mg/μ)). Bài cũ (vl11-bai13) vẫn giữ để so sánh."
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
       "vi": "**Mô tả** sóng dừng trên dây: nút, bụng, sóng tới và sóng phản xạ chồng chất.",
       "en": "**Describe** standing waves on a string: nodes, antinodes, incident and reflected waves adding up."
      },
      {
       "vi": "**Tìm tần số tạo sóng dừng trên mô phỏng**, tính λ và v bằng bảng tính.",
       "en": "**Find the standing-wave frequencies on the simulation** and work out λ and v in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** điều kiện sóng dừng trên dây hai đầu cố định L = nλ/2.",
       "en": "**State the condition L = nλ/2 for a string fixed at both ends in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng trên mô phỏng.",
       "en": "**Judge an AI solution**: find the mistake and check it on the simulation."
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
         "vi": "Xem bộ thí nghiệm sóng dừng thật; dự đoán",
         "en": "Watch a real standing-wave kit; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Tìm tần số cộng hưởng trên mô phỏng",
         "en": "Find resonant frequencies on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: λ = 2L/n, v = λf",
         "en": "Spreadsheet: λ = 2L/n, v = λf"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điều kiện sóng dừng song ngữ",
         "en": "The standing-wave condition in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải sai của AI",
         "en": "Correct an AI solution"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, nhạc cụ dây",
         "en": "Practice test with solutions on the site, string instruments"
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Ghi, lưu và sắp xếp dữ liệu thực nghiệm (tần số, số bụng, số nút) trong bảng tính để so sánh với điều kiện sóng dừng.",
         "en": "Record, store and organise experimental data (frequency, number of antinodes and nodes) in a spreadsheet and compare it with the standing wave condition."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Cắt ảnh từ video quay chậm sóng dừng, đánh dấu nút – bụng, đưa vào báo cáo số của nhóm.",
         "en": "Take frames from a slow-motion video of a standing wave, mark the nodes and antinodes and put them into the group's digital report."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra sự cố khi tạo sóng dừng (tần số rung không ổn định, hình mờ, mô phỏng giảm chấn) và đề xuất cách điều chỉnh.",
         "en": "Spot problems when making standing waves (unstable vibration frequency, blurry pattern, damping in the simulation) and suggest how to fix them."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Biết công cụ phân tích video có AI nhận diện chuyển động có thể tự tìm vị trí nút, bụng; đánh giá độ chính xác so với quan sát bằng mắt.",
         "en": "Know that video analysis tools with AI motion tracking can find nodes and antinodes automatically; judge their accuracy against observation by eye."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Đề xuất ý tưởng đơn giản cho hệ thống AI dùng cảm biến tần số để cảnh báo rung động, sóng dừng nguy hiểm trong cầu, nhà cao tầng.",
         "en": "Suggest a simple idea for an AI system that uses frequency sensors to warn about dangerous vibrations and standing waves in bridges and tall buildings."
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
         "vi": "stationary wave (standing wave)",
         "en": "stationary wave (standing wave)"
        },
        {
         "vi": "/ˈsteɪʃənri weɪv/ (/ˈstændɪŋ weɪv/)",
         "en": "/ˈsteɪʃənri weɪv/ (/ˈstændɪŋ weɪv/)"
        },
        {
         "vi": "sóng dừng",
         "en": "sóng dừng"
        }
       ],
       [
        {
         "vi": "node",
         "en": "node"
        },
        {
         "vi": "/nəʊd/",
         "en": "/nəʊd/"
        },
        {
         "vi": "nút",
         "en": "nút"
        }
       ],
       [
        {
         "vi": "antinode",
         "en": "antinode"
        },
        {
         "vi": "/ˈæntinəʊd/",
         "en": "/ˈæntinəʊd/"
        },
        {
         "vi": "bụng",
         "en": "bụng"
        }
       ],
       [
        {
         "vi": "incident wave",
         "en": "incident wave"
        },
        {
         "vi": "/ˈɪnsɪdənt weɪv/",
         "en": "/ˈɪnsɪdənt weɪv/"
        },
        {
         "vi": "sóng tới",
         "en": "sóng tới"
        }
       ],
       [
        {
         "vi": "reflected wave",
         "en": "reflected wave"
        },
        {
         "vi": "/rɪˈflektɪd weɪv/",
         "en": "/rɪˈflektɪd weɪv/"
        },
        {
         "vi": "sóng phản xạ",
         "en": "sóng phản xạ"
        }
       ],
       [
        {
         "vi": "superposition",
         "en": "superposition"
        },
        {
         "vi": "/ˌsuːpəpəˈzɪʃn/",
         "en": "/ˌsuːpəpəˈzɪʃn/"
        },
        {
         "vi": "chồng chất",
         "en": "chồng chất"
        }
       ],
       [
        {
         "vi": "harmonic",
         "en": "harmonic"
        },
        {
         "vi": "/hɑːˈmɒnɪk/",
         "en": "/hɑːˈmɒnɪk/"
        },
        {
         "vi": "hoạ âm",
         "en": "hoạ âm"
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
     "stationary wave (standing wave)",
     "/ˈsteɪʃənri weɪv/ (/ˈstændɪŋ weɪv/)",
     "sóng dừng"
    ],
    [
     "node",
     "/nəʊd/",
     "nút"
    ],
    [
     "antinode",
     "/ˈæntinəʊd/",
     "bụng"
    ],
    [
     "incident wave",
     "/ˈɪnsɪdənt weɪv/",
     "sóng tới"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: sóng dừng trên dây",
    "en": "Real experiment: standing waves on a string"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bộ thí nghiệm sóng dừng trên dây (tiếng Việt)",
       "en": "A standing-wave kit for strings (in Vietnamese)"
      },
      "yt": "Bxb5h24p330",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Xem dây được cần rung kích thích, đầu kia vắt qua ròng rọc treo quả nặng.",
        "en": "Watch the string driven by a vibrator, its other end over a pulley holding a mass."
       },
       {
        "vi": "Khi đổi tần số, số “múi” trên dây thay đổi thế nào?",
        "en": "When the frequency changes, how does the number of “loops” change?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Những điểm trên dây luôn đứng yên gọi là",
       "en": "The points on the string that never move are called"
      },
      "chon": [
       {
        "vi": "nút sóng.",
        "en": "nodes."
       },
       {
        "vi": "bụng sóng.",
        "en": "antinodes."
       },
       {
        "vi": "nguồn sóng.",
        "en": "sources."
       },
       {
        "vi": "đỉnh sóng.",
        "en": "crests."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nút là chỗ sóng tới và sóng phản xạ luôn ngược pha, triệt tiêu nhau. Hôm nay ta tìm khi nào có sóng dừng.",
       "en": "Nodes are where the incident and reflected waves are always in antiphase and cancel. Today we find when standing waves form."
      }
     }
    }
   ],
   "giang": [
    [
     "Count the loops on the string.",
     "Đếm số múi trên dây."
    ]
   ],
   "meo": "Làm thật: buộc một đầu dây thừng vào chân bàn, lắc đầu kia đều tay, tăng dần nhịp để thấy 1, 2, 3 múi."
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
      "vi": "Sóng dừng 1 múi xuất hiện ở tần số f₁. Muốn có 3 múi thì tần số",
      "en": "One loop appears at frequency f₁. To get 3 loops, the frequency must be"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 3f₁.",
       "en": "A. 3f₁."
      },
      {
       "vi": "B. f₁/3.",
       "en": "B. f₁/3."
      },
      {
       "vi": "C. 9f₁.",
       "en": "C. 9f₁."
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
   "meo": "Đáp án A."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Tìm tần số cộng hưởng trên mô phỏng",
    "en": "Find resonant frequencies on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Sóng dừng trên dây (mô phỏng của Góc Lý Tin)",
       "en": "Standing waves on a string (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-song-dung.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; dây L = 1,0 m, μ = 4 g/m, v = √(mg/μ): m = 100 g cho f₁ ≈ 7,8 Hz",
      "ds": [
       {
        "vi": "Đặt m = 100 g. Tăng dần f từ 5 Hz, tìm tần số dây rung mạnh nhất với 1 bụng, rồi 2, 3, 4 bụng. Mỗi lần ghi số đo.",
        "en": "Set m = 100 g. Raise f from 5 Hz and find where the string vibrates most strongly with 1 antinode, then 2, 3, 4. Record each one."
       },
       {
        "vi": "Đổi m = 200 g (lực căng lớn hơn): tần số cho 1 bụng thay đổi thế nào?",
        "en": "Change m to 200 g (more tension): how does the one-antinode frequency change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the frequency slowly until the loops are biggest.",
     "Đổi tần số chậm tới khi các múi to nhất."
    ]
   ],
   "lenh": [
    [
     "Record the frequency for each number of loops.",
     "Ghi tần số cho mỗi số múi."
    ]
   ],
   "meo": "Hướng dẫn chỉnh tinh tần số từng 0,1 Hz quanh chỗ múi to nhất."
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
        "vi": "Số bụng n",
        "en": "Antinodes n"
       },
       {
        "vi": "f (Hz)",
        "en": "f (Hz)"
       },
       {
        "vi": "λ = 2L/n (m)",
        "en": "λ = 2L/n (m)"
       },
       {
        "vi": "v = λf (m/s)",
        "en": "v = λf (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "7,8",
         "en": "7.8"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "15,6",
         "en": "15.6"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "15,6",
         "en": "15.6"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "15,6",
         "en": "15.6"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "23,5",
         "en": "23.5"
        },
        {
         "vi": "0,667",
         "en": "0.667"
        },
        {
         "vi": "15,7",
         "en": "15.7"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "31,3",
         "en": "31.3"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "15,7",
         "en": "15.7"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với m = 100 g, L = 1,0 m. Với m = 200 g, 1 bụng ở khoảng 11,1 Hz.",
      "en": "Sample readings with m = 100 g, L = 1.0 m. With m = 200 g, one antinode appears at about 11.1 Hz."
     }
    }
   ],
   "giang": [
    [
     "Three loops need three times the frequency.",
     "Ba múi cần tần số gấp ba."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính λ và v bằng bảng tính",
    "en": "Work out λ and v in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập n và f; cột λ = 2*1/n; cột v = λ*f.",
       "en": "Enter n and f; column λ = 2*1/n; column v = λ*f."
      },
      {
       "vi": "Vẽ f theo n: đường thẳng qua gốc? Hệ số góc bằng v/(2L).",
       "en": "Plot f against n: a straight line through the origin? The gradient is v/(2L)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cột v cho 15,6; 15,6; 15,7; 15,7 m/s. Kết luận hợp lí?",
       "en": "The v column gives 15.6, 15.6, 15.7, 15.7 m/s. A reasonable conclusion?"
      },
      "chon": [
       {
        "vi": "Tốc độ sóng trên dây không đổi, chỉ phụ thuộc lực căng và dây.",
        "en": "The wave speed is constant; it depends only on the tension and the string."
       },
       {
        "vi": "v tăng theo tần số.",
        "en": "v increases with frequency."
       },
       {
        "vi": "Số liệu sai.",
        "en": "The data are wrong."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lệch 0,1 m/s do làm tròn tần số. Tần số đổi thì λ đổi theo, v giữ nguyên.",
       "en": "The 0.1 m/s gap comes from rounding the frequency. When f changes, λ changes too, and v stays the same."
      }
     }
    }
   ],
   "giang": [
    [
     "The wave speed stays the same.",
     "Tốc độ sóng không đổi."
    ]
   ]
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sóng dừng",
    "en": "Standing waves"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sóng dừng là sóng có các nút và bụng cố định, tạo bởi sự chồng chất của sóng tới và sóng phản xạ.",
       "en": "A standing wave has fixed nodes and antinodes, formed by the incident and reflected waves adding up."
      },
      {
       "vi": "Dây hai đầu cố định có sóng dừng khi L = nλ/2 (n = 1, 2, 3…), tức f_n = n·v/(2L). Số bụng bằng n.",
       "en": "A string fixed at both ends has a standing wave when L = nλ/2 (n = 1, 2, 3…), so f_n = n·v/(2L). There are n antinodes."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Khoảng cách giữa hai nút (hoặc hai bụng) liền kề là λ/2; từ nút đến bụng liền kề là λ/4.",
       "en": "Neighbouring nodes (or antinodes) are λ/2 apart; a node to the next antinode is λ/4."
      },
      {
       "vi": "Tăng lực căng thì v tăng, các tần số sóng dừng tăng.",
       "en": "More tension raises v and all the standing-wave frequencies."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The length of the string is a whole number of half-wavelengths.",
     "Chiều dài dây bằng số nguyên lần nửa bước sóng."
    ]
   ],
   "lenh": [
    [
     "Say the condition in English with your partner.",
     "Nói điều kiện bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "half-wavelength",
     "/hɑːf ˈweɪvleŋθ/",
     "nửa bước sóng"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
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
      "vi": "Dây dài 1,2 m, hai đầu cố định, có sóng dừng với 4 bụng khi tần số 50 Hz. Tính tốc độ sóng trên dây.",
      "en": "A 1.2 m string fixed at both ends shows a standing wave with 4 antinodes at 50 Hz. Find the wave speed."
     }
    },
    {
     "ds": [
      {
       "vi": "L = nλ/2 → λ = 2L/n = 2 · 1,2/4 = 0,60 m.",
       "en": "L = nλ/2 → λ = 2L/n = 2 × 1.2/4 = 0.60 m."
      },
      {
       "vi": "v = λf = 0,60 · 50 = 30 m/s.",
       "en": "v = λf = 0.60 × 50 = 30 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Each loop is half a wavelength.",
     "Mỗi múi là nửa bước sóng."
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
    "vi": "Lời giải này của AI đúng hay sai?",
    "en": "Is this AI solution right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đề: dây 1,0 m có 4 bụng ở 31,3 Hz. Tính v. Chatbot: “Mỗi múi là một bước sóng nên λ = L/4 = 0,25 m, v = λf ≈ 7,8 m/s.”",
      "en": "Problem: a 1.0 m string shows 4 antinodes at 31.3 Hz. Find v. A chatbot: “Each loop is one wavelength, so λ = L/4 = 0.25 m and v = λf ≈ 7.8 m/s.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của AI là gì?",
       "en": "What is the AI's mistake?"
      },
      "chon": [
       {
        "vi": "Mỗi múi chỉ là nửa bước sóng: λ = 2L/4 = 0,50 m.",
        "en": "Each loop is only half a wavelength: λ = 2L/4 = 0.50 m."
       },
       {
        "vi": "Dùng sai tần số.",
        "en": "It used the wrong frequency."
       },
       {
        "vi": "Quên đổi đơn vị.",
        "en": "It forgot to convert units."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 0,50 · 31,3 ≈ 15,6 m/s, khớp bảng số liệu ở mọi số bụng. Đáp số 7,8 m/s mâu thuẫn với các lần đo khác.",
       "en": "v = 0.50 × 31.3 ≈ 15.6 m/s, matching the table for every loop count. 7.8 m/s contradicts the other readings."
      }
     }
    }
   ],
   "giang": [
    [
     "Compare the AI's answer with your own data.",
     "So câu trả lời của AI với số liệu của nhóm."
    ]
   ]
  },
  {
   "phut": 6,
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
       "vi": "Dây đàn có tần số âm cơ bản 110 Hz. Hoạ âm bậc 3 của nó có tần số",
       "en": "A string's fundamental is 110 Hz. Its third harmonic is"
      },
      "chon": [
       {
        "vi": "330 Hz.",
        "en": "330 Hz."
       },
       {
        "vi": "36,7 Hz.",
        "en": "36.7 Hz."
       },
       {
        "vi": "990 Hz.",
        "en": "990 Hz."
       },
       {
        "vi": "113 Hz.",
        "en": "113 Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "f₃ = 3f₁ = 330 Hz (dây có 3 bụng).",
       "en": "f₃ = 3f₁ = 330 Hz (the string has 3 antinodes)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 13 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 13 practice test with solutions on Góc Lý Tin."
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
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Sóng dừng trong nhạc cụ",
    "en": "Standing waves in musical instruments"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đàn guitar, đàn bầu: dây hai đầu cố định, gảy dây tạo sóng dừng; bấm phím làm dây ngắn lại nên nốt cao hơn.",
       "en": "Guitar and đàn bầu: strings fixed at both ends make standing waves; pressing a fret shortens the string and raises the note."
      },
      {
       "vi": "Lên dây (căng dây hơn) làm v tăng, tần số tăng.",
       "en": "Tuning up (more tension) raises v and the frequency."
      },
      {
       "vi": "Sáo, kèn: sóng dừng của cột không khí trong ống.",
       "en": "Flutes and horns use standing waves in an air column."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao dây đàn to, nặng phát ra âm trầm?",
      "en": "Discuss: why do thick, heavy strings play low notes?"
     }
    }
   ],
   "giang": [
    [
     "A shorter string gives a higher note.",
     "Dây ngắn hơn cho nốt cao hơn."
    ]
   ],
   "meo": "Gợi ý: dây nặng (μ lớn) làm v nhỏ nên f nhỏ."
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
        "stationary wave (standing wave)",
        "sóng dừng"
       ],
       [
        "node",
        "nút"
       ],
       [
        "antinode",
        "bụng"
       ],
       [
        "incident wave",
        "sóng tới"
       ],
       [
        "reflected wave",
        "sóng phản xạ"
       ],
       [
        "superposition",
        "chồng chất"
       ],
       [
        "harmonic",
        "hoạ âm"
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
       "vi": "Viết điều kiện sóng dừng trên dây hai đầu cố định bằng tiếng Anh.",
       "en": "Write the standing-wave condition for a string fixed at both ends in English."
      },
      {
       "vi": "Khoảng cách giữa hai nút liền kề bằng bao nhiêu bước sóng?",
       "en": "How many wavelengths apart are neighbouring nodes?"
      },
      {
       "vi": "L = 0,8 m, 2 bụng. Tính λ.",
       "en": "L = 0.8 m, 2 antinodes. Find λ."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: λ = 2 · 0,8/2 = 0,8 m.",
      "en": "Answer to question 3: λ = 2 × 0.8/2 = 0.8 m."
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
      "vi": "Bài sau: thực hành đo tốc độ truyền âm. Về nhà làm đề tự luyện Bài 13 trên Góc Lý Tin.",
      "en": "Next: measuring the speed of sound. At home, do the Lesson 13 practice test on Góc Lý Tin."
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
