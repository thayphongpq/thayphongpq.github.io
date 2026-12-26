/* Bài giảng song ngữ – Bài 15. Thực hành: Đo tốc độ truyền âm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: v = 331,3·√(1 + t/273,15). 25 °C: v ≈ 346 m/s. f = 500 Hz: λ ≈ 69,2 cm; cộng hưởng ở l₁ ≈ 16,1 cm, l₂ ≈ 50,7 cm; l₂ − l₁ ≈ 34,6 cm → v = 2·0,346·500 ≈ 346 m/s. f = 800 Hz: l₁ ≈ 9,6 cm, l₂ ≈ 31,3 cm. 10 °C → v ≈ 337 m/s; 40 °C → 355 m/s. AI sai: λ = 4l₁ (bỏ qua hiệu chỉnh đầu ống) cho v ≈ 322 m/s.
   Bài cũ vl11-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai15-moi",
 "tomTat": "../#/bai/bai-15-thuc-hanh-do-toc-do-truyen-am",
 "tieuDe": {
  "vi": "Bài 15. Thực hành: Đo tốc độ truyền âm (khung Góc Lý Tin)",
  "en": "Lesson 15. Practical: measuring the speed of sound (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 16, 17 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Bộ ống cộng hưởng của trường (ống có pit-tông, loa, máy phát tần số) hoặc ống nhựa nhúng trong xô nước và âm thoa.",
     "en": "The school resonance tube kit (tube with piston, loudspeaker, signal generator) or a plastic pipe in a bucket of water with a tuning fork."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2), câu lệnh thí nghiệm bằng tiếng Anh (theo bản tiếng Anh Lesson 15 của Bộ) và một phần phiếu bài tập tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài lệnh thí nghiệm tiếng Anh. Lớp khá: Mức 3 – nhóm đọc các bước bằng tiếng Anh, viết phần nhận xét của báo cáo bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2), lab instructions in English (from the English version of Lesson 15) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English lab instructions. Stronger classes: Level 3 – groups read the steps in English and write the evaluation of the lab report in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 2 – Lớp 11); Lesson 15 trong tài liệu không có bảng từ, các từ lấy từ bản tiếng Anh của bài (acrylic tube, piston, string and pulley, signal generator, loudspeaker, air column, maximum loudness…) và Bài 13 (standing wave, node, antinode).",
   "tuVung": [
    {
     "tu": "speed of sound",
     "am": "/spiːd əv saʊnd/",
     "nghia": "tốc độ truyền âm",
     "cau": "The speed of sound in air is about 340 metres per second."
    },
    {
     "tu": "air column",
     "am": "/eə ˈkɒləm/",
     "nghia": "cột không khí",
     "cau": "Measure the length of the air column when the sound is loudest."
    },
    {
     "tu": "piston",
     "am": "/ˈpɪstən/",
     "nghia": "pit-tông",
     "cau": "Pull the string to move the piston slowly along the tube."
    },
    {
     "tu": "signal generator",
     "am": "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/",
     "nghia": "máy phát tần số",
     "cau": "Set the frequency of the signal generator to 500 Hz."
    },
    {
     "tu": "loudspeaker",
     "am": "/ˌlaʊdˈspiːkə(r)/",
     "nghia": "loa",
     "cau": "The loudspeaker is placed at the open end of the tube."
    },
    {
     "tu": "standing wave",
     "am": "/ˈstændɪŋ weɪv/",
     "nghia": "sóng dừng",
     "cau": "A standing wave forms when the reflected wave meets the incoming wave."
    },
    {
     "tu": "node",
     "am": "/nəʊd/",
     "nghia": "nút sóng",
     "cau": "There is always a node at the surface of the piston."
    },
    {
     "tu": "antinode",
     "am": "/ˈæntinəʊd/",
     "nghia": "bụng sóng",
     "cau": "There is an antinode near the open end of the tube."
    },
    {
     "tu": "resonance",
     "am": "/ˈrezənəns/",
     "nghia": "cộng hưởng",
     "cau": "At resonance the air column vibrates strongly and the sound is loudest."
    },
    {
     "tu": "wavelength",
     "am": "/ˈweɪvleŋθ/",
     "nghia": "bước sóng",
     "cau": "Two successive loudest positions are half a wavelength apart."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đưa và làm theo lệnh thí nghiệm (trình tự các bước)",
       "en": "Giving and following lab instructions (sequencing)"
      },
      "mau": [
       "First, set the signal generator to 500 Hz. Next, pull the string slowly. Then stop when the sound is loudest.",
       "Read the position of the marker line at eye level and record it in Table 15.1."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hiện tượng và giải thích bằng sóng dừng",
       "en": "Describing what happens and explaining it with standing waves"
      },
      "mau": [
       "As the piston moves, the sound gets louder and quieter in turn.",
       "The sound is loudest because a standing wave forms in the air column."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả đo có đơn vị và sai số",
       "en": "Reporting a measurement with its unit and uncertainty"
      },
      "mau": [
       "The mean length of the first air column is … millimetres.",
       "The speed of sound is … plus or minus … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đánh giá kết quả và giải thích sai số",
       "en": "Comparing, evaluating and explaining errors"
      },
      "mau": [
       "Our value is close to 340 metres per second.",
       "We used the difference l₂ − l₁ because the antinode is slightly outside the tube."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, đọc các bước cho nhóm, mô tả “louder – quieter”, đọc vị trí pit-tông, đọc kết quả v ± Δv, nêu nguồn sai số và cách khắc phục sự cố, trả lời phiếu ra lớp.",
     "en": "Ss use English when they name the apparatus, read the steps to their group, describe “louder – quieter”, read the piston positions, read out v ± Δv, give sources of error and ways to fix problems, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sóng dừng trong cột khí một đầu kín (nút ở pit-tông), một đầu hở (bụng gần loa): l = (2n + 1)λ/4; hai vị trí âm to nhất liên tiếp cách nhau d = λ/2; v = λf = 2df; sai số δv = δd + δf.",
     "en": "Standing waves in an air column closed at one end (node at the piston) and open at the other (antinode near the loudspeaker): l = (2n + 1)λ/4; two successive loudest positions are d = λ/2 apart; v = λf = 2df; δv = δd + δf."
    },
    "communication": {
     "vi": "Dùng từ khoá và lệnh thí nghiệm tiếng Anh khi làm việc nhóm; đọc kết quả có đơn vị và sai số; trình bày phương án theo mẫu câu.",
     "en": "Use the key words and English lab instructions in group work; read results with units and uncertainties; present the method with the sentence frames."
    },
    "cognition": {
     "vi": "Liên hệ độ to của âm với sóng dừng, suy ra cách đo bước sóng; vận hành thiết bị, xử lí số liệu, giải thích vì sao dùng hiệu l₂ − l₁; đánh giá độ tin cậy, khắc phục sự cố.",
     "en": "Link the loudness to standing waves and work out how to measure the wavelength; operate the equipment, process data, explain why l₂ − l₁ is used; judge reliability and fix problems."
    },
    "culture": {
     "vi": "Trung thực với số liệu, bảo quản thiết bị dùng chung; nhạc cụ hơi dân tộc (đàn K'lông pút của Tây Nguyên), tốc độ âm trong các môi trường.",
     "en": "Honesty with data and care of shared equipment; Vietnamese wind instruments (the K'long put of the Central Highlands) and the speed of sound in different media."
    }
   },
   "phieu": {
    "tomTat": [
     "A loudspeaker sends sound into a tube. The sound is reflected at the piston and a standing wave can form in the air column.",
     "The piston is a closed end (a node); the end near the loudspeaker is open (an antinode). The sound is loudest when l = (2n + 1)λ/4.",
     "Two successive loudest positions of the piston are half a wavelength apart: d = l₂ − l₁ = λ/2, so λ = 2d and v = λf = 2df.",
     "Take three readings of each position, find the means and the errors: Δd = Δl₁ + Δl₂, δv = δd + δf, Δv = δv · v̄. Write v = v̄ ± Δv."
    ],
    "viDu": {
     "de": "A signal generator is set to 600 ± 1 Hz. The first loudest position is read as 14.0, 14.2 and 14.1 cm; the second as 42.6, 42.8 and 42.7 cm. Find the speed of sound and its uncertainty (ignore the instrument error of the scale).",
     "buoc": [
      "Step 1 – Means and errors: l̄₁ = 14.1 cm, Δl₁ = (0.1 + 0.1 + 0)/3 ≈ 0.07 cm; l̄₂ = 42.7 cm, Δl₂ ≈ 0.07 cm.",
      "Step 2 – Distance and speed: d = 42.7 − 14.1 = 28.6 cm = 0.286 m; λ = 2d = 0.572 m; v̄ = λf = 0.572 × 600 ≈ 343 m/s.",
      "Step 3 – Uncertainty: Δd ≈ 0.13 cm, δd = 0.13/28.6 ≈ 0.47%; δf = 1/600 ≈ 0.17%; δv ≈ 0.64%; Δv ≈ 0.0064 × 343 ≈ 2 m/s. So v = 343 ± 2 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In the resonance tube, what is there at the surface of the piston?",
      "chon": [
       "An antinode",
       "A node",
       "A compression only",
       "No wave at all"
      ],
      "dung": 1,
      "dap": "B. The piston is a closed end, so the air cannot move there: it is a node."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "air column",
        "cột không khí"
       ],
       [
        "signal generator",
        "máy phát tần số"
       ],
       [
        "antinode",
        "bụng sóng"
       ],
       [
        "resonance",
        "cộng hưởng"
       ]
      ],
      "dap": "1 – cột không khí; 2 – máy phát tần số; 3 – bụng sóng; 4 – cộng hưởng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with pull, set or record: First, ______ the signal generator to 500 Hz. Then ______ the string slowly until the sound is loudest. Finally, ______ the length of the air column in Table 15.1.",
      "dap": "set; pull; record."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "As the piston moves away from the loudspeaker, the sound gets louder and quieter in turn.",
        "dung": true
       },
       {
        "en": "Two successive loudest positions of the piston are one wavelength apart.",
        "dung": false
       },
       {
        "en": "If the frequency is increased, the distance between two loudest positions becomes smaller.",
        "dung": true
       },
       {
        "en": "The first loudest length l₁ is exactly equal to a quarter of the wavelength.",
        "dung": false
       }
      ],
      "dap": "a True. b False: they are half a wavelength apart. c True: d = v/(2f). d False: the antinode is slightly outside the open end, so l₁ is a little shorter than λ/4."
     },
     {
      "loai": "tinh",
      "de": "A 440 Hz tuning fork is used (ignore the error of f). l₁ = 18.6, 18.8, 18.7 cm and l₂ = 57.8, 58.0, 57.9 cm. Find the speed of sound and its uncertainty.",
      "dap": "l̄₁ = 18.7 cm, l̄₂ = 57.9 cm, d = 39.2 cm, v̄ = 2df = 2 × 0.392 × 440 ≈ 345 m/s. Δl₁ = Δl₂ ≈ 0.067 cm, Δd ≈ 0.13 cm, δv = δd ≈ 0.34%, Δv ≈ 1 m/s. v = 345 ± 1 m/s."
     },
     {
      "loai": "tinh",
      "de": "In a resonance-tube experiment with a 512 Hz tuning fork, the first two loudest positions are at air-column lengths of 16.0 cm and 49.5 cm. Calculate the speed of sound and the end correction.",
      "dap": "λ/2 = 49.5 − 16.0 = 33.5 cm, λ = 67.0 cm, v = λf = 0.670 × 512 ≈ 343 m/s. λ/4 = 16.75 cm, so the end correction is 16.75 − 16.0 ≈ 0.8 cm."
     },
     {
      "loai": "giaiThich",
      "de": "A student calculates the speed of sound from l₁ alone, using v = 4l₁f, and gets a value that is too small. Explain why, and say how the textbook method avoids this error.",
      "dap": "The antinode near the open end is slightly outside the tube, so the real quarter wavelength is l₁ + e, longer than l₁; using l₁ alone gives λ and v too small. In l₂ − l₁ the same end correction e appears in both lengths and cancels, so d = λ/2 exactly."
     }
    ],
    "nguon": "Phiếu do tổ soạn theo mẫu Worksheet trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Summary – Worked example – Questions); câu tính 512 Hz theo bài E3 của tài liệu; mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "l = (2n + 1)λ/4",
     "l equals two n plus one, times lambda over four",
     "The length of the air column when the sound is loudest (closed at one end)."
    ],
    [
     "d = l₂ − l₁ = λ/2",
     "d equals l two minus l one, which equals lambda over two",
     "Two successive loudest positions are half a wavelength apart."
    ],
    [
     "v = λf = 2df",
     "v equals lambda f, which equals two d f",
     "The speed of sound is the wavelength times the frequency."
    ],
    [
     "Δd = Δl₁ + Δl₂",
     "delta d equals delta l one plus delta l two",
     "The error of a difference is the sum of the errors."
    ],
    [
     "δv = δd + δf",
     "delta v equals delta d plus delta f",
     "The relative error of a product is the sum of the relative errors."
    ],
    [
     "342 ± 2 m/s",
     "three hundred and forty-two plus or minus two metres per second",
     "How to read a measured speed with its uncertainty."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được vì sao âm to nhất ở một số vị trí của pit-tông (sóng dừng: nút ở pit-tông, bụng ở đầu hở); nêu được d = λ/2.",
      "en": "Explains why the sound is loudest at certain piston positions (standing wave: node at the piston, antinode at the open end); states d = λ/2."
     },
     {
      "vi": "Lắp và vận hành đúng bộ thí nghiệm, đọc đúng vị trí pit-tông; tính đúng l̄₁, l̄₂, d, v̄, Δv và ghi v = v̄ ± Δv; so sánh với khoảng 340 m/s.",
      "en": "Sets up and runs the apparatus correctly, reads the piston positions correctly; calculates l̄₁, l̄₂, d, v̄ and Δv and writes v = v̄ ± Δv; compares it with about 340 m/s."
     },
     {
      "vi": "Giải thích được vì sao dùng hiệu l₂ − l₁; nêu được nguồn sai số và cách khắc phục sự cố.",
      "en": "Explains why the difference l₂ − l₁ is used; gives sources of error and ways to fix problems."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ: tube, piston, string, pulley, signal generator, loudspeaker, stand.",
      "en": "Names the apparatus correctly: tube, piston, string, pulley, signal generator, loudspeaker, stand."
     },
     {
      "vi": "Đọc đúng “The sound is loudest because…”, “v equals … plus or minus … metres per second”.",
      "en": "Reads “The sound is loudest because…” and “v equals … plus or minus … metres per second” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "f = 500 Hz, hai vị trí âm to nhất liên tiếp cách nhau 35 cm. Tính λ và v.",
      "en": "f = 500 Hz and two successive loudest positions are 35 cm apart. Find λ and v."
     },
     {
      "vi": "Vì sao không tính tốc độ âm từ riêng l₁?",
      "en": "Why do we not calculate the speed of sound from l₁ alone?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: air column, node, antinode.",
      "en": "Write the Vietnamese meaning of three words: air column, node, antinode."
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
     "vi": "Giới thiệu ống cộng hưởng qua video thật; dự đoán.",
     "en": "Introduce the resonance tube through a real video; predict."
    },
    "noiDung": {
     "vi": "Video ống cộng hưởng; câu dự đoán.",
     "en": "Resonance tube video; prediction question."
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
     "vi": "Tìm l₁, l₂ với hai tần số và hai nhiệt độ.",
     "en": "Find l₁ and l₂ at two frequencies and two temperatures."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-toc-do-am; bảng số liệu.",
     "en": "Simulation vl11-toc-do-am; data table."
    },
    "sanPham": {
     "vi": "Bảng f, t, l₁, l₂.",
     "en": "A table of f, t, l₁, l₂."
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
     "vi": "Tính λ = 2(l₂ − l₁), v = λf, trung bình và sai số.",
     "en": "Work out λ = 2(l₂ − l₁), v = λf, the mean and the error."
    },
    "noiDung": {
     "vi": "Bảng tính.",
     "en": "Spreadsheet."
    },
    "sanPham": {
     "vi": "Kết quả v ± Δv.",
     "en": "Result v ± Δv."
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
     "vi": "Kiến thức: đo tốc độ truyền âm",
     "en": "Explain: measuring the speed of sound"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nguyên tắc ống cộng hưởng, v = λf song ngữ.",
     "en": "State the resonance tube principle and v = λf in both languages."
    },
    "noiDung": {
     "vi": "Cộng hưởng khi l + e = (2k + 1)λ/4; l₂ − l₁ = λ/2.",
     "en": "Resonance when l + e = (2k + 1)λ/4; l₂ − l₁ = λ/2."
    },
    "sanPham": {
     "vi": "Vở ghi, báo cáo thực hành.",
     "en": "Notes and practical report."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI dùng λ = 4l₁.",
     "en": "Question an AI solution that uses λ = 4l₁."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào sấm sét, siêu âm; củng cố từ vựng.",
     "en": "Practise and apply to thunder and ultrasound; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thực tế, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, examples, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Bài 15. Thực hành: Đo tốc độ truyền âm",
    "en": "Lesson 15. Practical: measuring the speed of sound"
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
      "vi": "Ống cộng hưởng âm thật → dịch pit-tông tìm hai vị trí âm to nhất trên mô phỏng → tự tính λ = 2(l₂ − l₁) và v = λf → kiểm chứng, phản biện cùng AI",
      "en": "A real resonance tube → move the piston to find two loudest positions on the simulation → work out λ = 2(l₂ − l₁) and v = λf yourself → check and question it with AI"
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
     "Good morning, class. In a thunderstorm, you see the lightning before you hear the thunder. What does that tell you?",
     "Chào cả lớp. Khi giông, ta thấy chớp trước rồi mới nghe sấm. Điều đó cho biết gì?"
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
     "speed of sound",
     "/spiːd əv saʊnd/",
     "tốc độ truyền âm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-toc-do-am (ống bán kính 2 cm, loa ở miệng ống, pit-tông 0–100 cm; f 300–1000 Hz, nhiệt độ 10–40 °C; v = 331,3·√(1 + t/273,15) m/s; hiệu chỉnh đầu ống 0,6r). Bài cũ (vl11-bai15) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** dụng cụ và nguyên tắc đo tốc độ truyền âm bằng ống cộng hưởng.",
       "en": "**Recognise** the equipment and principle of measuring the speed of sound with a resonance tube."
      },
      {
       "vi": "**Tìm vị trí cộng hưởng trên mô phỏng**, tính λ, v và sai số bằng bảng tính.",
       "en": "**Find the resonance positions on the simulation** and work out λ, v and the error in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** điều kiện cộng hưởng trong ống và công thức v = λf.",
       "en": "**State the resonance condition in the tube and v = λf in Vietnamese and in English**."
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
         "vi": "Xem ống cộng hưởng thật; dự đoán",
         "en": "Watch a real resonance tube; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Tìm l₁, l₂ trên mô phỏng",
         "en": "Find l₁ and l₂ on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: λ, v, sai số",
         "en": "Spreadsheet: λ, v and error"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Đo tốc độ âm song ngữ",
         "en": "Measuring the speed of sound in two languages"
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
         "vi": "Đề có lời giải trên trang, sấm sét, sóng siêu âm",
         "en": "Practice test with solutions on the site, thunder, ultrasound"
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
         "vi": "Tổ chức, lưu trữ số liệu (tần số, chiều dài cột khí, bước sóng) trên bảng tính hoặc bảng giấy để tính tốc độ truyền âm một cách hệ thống.",
         "en": "Organise and save the data (frequency, air-column lengths, wavelength) in a spreadsheet or a paper table to calculate the speed of sound step by step."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra vấn đề kĩ thuật khi vận hành thiết bị (tiếng ồn, loa rè, máy phát tần số không ổn định, pit-tông kẹt) và tìm cách khắc phục.",
         "en": "Spot technical problems with the equipment (noise, a buzzing loudspeaker, an unstable signal generator, a stuck piston) and fix them."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng thiết bị thực hành hiện đại, ứng dụng phát tần số và bảng tính để thu thập số liệu, tính sai số thay cho cách làm thủ công.",
         "en": "Use modern lab equipment, tone-generator apps and spreadsheets to collect data and calculate errors instead of doing it by hand."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình của ứng dụng đo tốc độ âm: micro thu tín hiệu → thuật toán tìm thời gian trễ → xuất kết quả vận tốc.",
         "en": "Explain how a speed-of-sound app works: microphones record the signal → an algorithm finds the time delay → the app shows the speed."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số đầu vào (khoảng cách nguồn âm – micro) để kết quả chính xác nhất.",
         "en": "Test the app and adjust the input setting (the distance between the source and the microphone) to get the most accurate result."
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
         "vi": "speed of sound",
         "en": "speed of sound"
        },
        {
         "vi": "/spiːd əv saʊnd/",
         "en": "/spiːd əv saʊnd/"
        },
        {
         "vi": "tốc độ truyền âm",
         "en": "tốc độ truyền âm"
        }
       ],
       [
        {
         "vi": "air column",
         "en": "air column"
        },
        {
         "vi": "/eə ˈkɒləm/",
         "en": "/eə ˈkɒləm/"
        },
        {
         "vi": "cột không khí",
         "en": "cột không khí"
        }
       ],
       [
        {
         "vi": "piston",
         "en": "piston"
        },
        {
         "vi": "/ˈpɪstən/",
         "en": "/ˈpɪstən/"
        },
        {
         "vi": "pit-tông",
         "en": "pit-tông"
        }
       ],
       [
        {
         "vi": "signal generator",
         "en": "signal generator"
        },
        {
         "vi": "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/",
         "en": "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/"
        },
        {
         "vi": "máy phát tần số",
         "en": "máy phát tần số"
        }
       ],
       [
        {
         "vi": "loudspeaker",
         "en": "loudspeaker"
        },
        {
         "vi": "/ˌlaʊdˈspiːkə(r)/",
         "en": "/ˌlaʊdˈspiːkə(r)/"
        },
        {
         "vi": "loa",
         "en": "loa"
        }
       ],
       [
        {
         "vi": "standing wave",
         "en": "standing wave"
        },
        {
         "vi": "/ˈstændɪŋ weɪv/",
         "en": "/ˈstændɪŋ weɪv/"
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
         "vi": "nút sóng",
         "en": "nút sóng"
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
         "vi": "bụng sóng",
         "en": "bụng sóng"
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
     "speed of sound",
     "/spiːd əv saʊnd/",
     "tốc độ truyền âm"
    ],
    [
     "air column",
     "/eə ˈkɒləm/",
     "cột không khí"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "signal generator",
     "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/",
     "máy phát tần số"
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
    "vi": "Thí nghiệm thật: ống cộng hưởng âm",
    "en": "Real experiment: a sound resonance tube"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Ống cộng hưởng âm – đo tốc độ âm",
       "en": "Sound resonance tube – calculating the speed of sound"
      },
      "yt": "cthCLX_9rRQ",
      "nguon": "YouTube – kênh UniServeScienceVIDEO, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Âm thoa rung trên miệng ống; mực nước trong ống được nâng hạ.",
        "en": "A tuning fork vibrates over the tube; the water level inside is raised and lowered."
       },
       {
        "vi": "Ở vài vị trí, âm nghe to hẳn lên.",
        "en": "At some positions the sound becomes much louder."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Âm to hẳn lên ở một số chiều dài cột khí vì",
       "en": "The sound gets much louder at certain air column lengths because"
      },
      "chon": [
       {
        "vi": "trong ống hình thành sóng dừng, cột khí cộng hưởng với âm thoa.",
        "en": "a standing wave forms and the air column resonates with the fork."
       },
       {
        "vi": "âm thoa rung mạnh hơn.",
        "en": "the fork vibrates harder."
       },
       {
        "vi": "nước phát ra âm.",
        "en": "the water makes sound."
       },
       {
        "vi": "ống bị nóng.",
        "en": "the tube warms up."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai vị trí cộng hưởng liên tiếp cách nhau nửa bước sóng.",
       "en": "Two neighbouring resonance positions are half a wavelength apart."
      }
     }
    }
   ],
   "giang": [
    [
     "Listen for the loudest sound.",
     "Lắng nghe chỗ âm to nhất."
    ]
   ],
   "meo": "Làm thật bằng ống nhựa nhúng trong xô nước và âm thoa nếu trường không có bộ ống cộng hưởng."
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
      "vi": "Tăng tần số âm từ 500 Hz lên 800 Hz thì khoảng cách giữa hai vị trí cộng hưởng",
      "en": "Raising the frequency from 500 Hz to 800 Hz, the gap between two resonance positions"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng.",
       "en": "A. grows."
      },
      {
       "vi": "B. giảm.",
       "en": "B. shrinks."
      },
      {
       "vi": "C. không đổi.",
       "en": "C. stays the same."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Tìm vị trí cộng hưởng trên mô phỏng",
    "en": "Find resonance on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo tốc độ truyền âm bằng ống cộng hưởng (mô phỏng của Góc Lý Tin)",
       "en": "Speed of sound with a resonance tube (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-toc-do-am.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; 25 °C, 500 Hz cho cộng hưởng ở l₁ ≈ 16,1 cm, l₂ ≈ 50,7 cm",
      "ds": [
       {
        "vi": "Đặt t = 25 °C, f = 500 Hz. Kéo pit-tông từ 0 ra, tìm vị trí âm to nhất thứ nhất l₁ và thứ hai l₂.",
        "en": "Set t = 25 °C, f = 500 Hz. Pull the piston out from 0; find the first loudest position l₁ and the second l₂."
       },
       {
        "vi": "Lặp lại với f = 800 Hz.",
        "en": "Repeat with f = 800 Hz."
       },
       {
        "vi": "Đổi nhiệt độ phòng sang 10 °C và 40 °C với f = 500 Hz.",
        "en": "Change the room temperature to 10 °C and 40 °C at f = 500 Hz."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Move the piston slowly near the loud spot.",
     "Kéo pit-tông chậm lại gần chỗ âm to."
    ]
   ],
   "lenh": [
    [
     "Measure the gap between the two loud positions.",
     "Đo khoảng cách giữa hai vị trí âm to."
    ]
   ]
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
        "vi": "f (Hz)",
        "en": "f (Hz)"
       },
       {
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "l₁ (cm)",
        "en": "l₁ (cm)"
       },
       {
        "vi": "l₂ (cm)",
        "en": "l₂ (cm)"
       },
       {
        "vi": "l₂ − l₁ (cm)",
        "en": "l₂ − l₁ (cm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "16,1",
         "en": "16.1"
        },
        {
         "vi": "50,7",
         "en": "50.7"
        },
        {
         "vi": "34,6",
         "en": "34.6"
        }
       ],
       [
        {
         "vi": "800",
         "en": "800"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "9,6",
         "en": "9.6"
        },
        {
         "vi": "31,3",
         "en": "31.3"
        },
        {
         "vi": "21,6",
         "en": "21.6"
        }
       ],
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "15,7",
         "en": "15.7"
        },
        {
         "vi": "49,4",
         "en": "49.4"
        },
        {
         "vi": "33,7",
         "en": "33.7"
        }
       ],
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "16,5",
         "en": "16.5"
        },
        {
         "vi": "52,0",
         "en": "52.0"
        },
        {
         "vi": "35,5",
         "en": "35.5"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Higher frequency, closer resonances.",
     "Tần số cao hơn, các vị trí cộng hưởng gần nhau hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính tốc độ âm bằng bảng tính",
    "en": "Work out the speed of sound in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột λ = 2*(l₂ − l₁)/100 (m), cột v = λ*f.",
       "en": "Column λ = 2*(l₂ − l₁)/100 (m), column v = λ*f."
      },
      {
       "vi": "Tính v trung bình ở 25 °C từ hai tần số và sai số Δv.",
       "en": "Work out the mean v at 25 °C from both frequencies and the error Δv."
      },
      {
       "vi": "So v ở 10 °C, 25 °C, 40 °C.",
       "en": "Compare v at 10 °C, 25 °C and 40 °C."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: ở 25 °C, v ≈ 346 m/s (cả 500 và 800 Hz); 10 °C: ≈ 337 m/s; 40 °C: ≈ 355 m/s.",
      "en": "Sample result: at 25 °C, v ≈ 346 m/s (both 500 and 800 Hz); 10 °C: ≈ 337 m/s; 40 °C: ≈ 355 m/s."
     }
    }
   ],
   "giang": [
    [
     "Sound travels faster in warmer air.",
     "Âm truyền nhanh hơn trong không khí ấm."
    ]
   ],
   "meo": "Năng lực số: công thức đổi đơn vị, so sánh theo nhóm điều kiện."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đo tốc độ âm bằng ống cộng hưởng",
    "en": "Speed of sound with a resonance tube"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ống một đầu kín (pit-tông), một đầu hở (loa): âm to nhất khi trong ống có sóng dừng với nút ở pit-tông, bụng gần miệng ống.",
       "en": "A tube closed at the piston and open at the speaker: the sound is loudest when a standing wave forms with a node at the piston and an antinode near the mouth."
      },
      {
       "vi": "Hai vị trí cộng hưởng liên tiếp cách nhau λ/2: λ = 2(l₂ − l₁). Cách này loại bỏ được hiệu chỉnh đầu ống.",
       "en": "Two neighbouring resonance positions are λ/2 apart: λ = 2(l₂ − l₁). This cancels the end correction."
      },
      {
       "vi": "Tốc độ truyền âm v = λf. Trong không khí khoảng 340 m/s, tăng theo nhiệt độ.",
       "en": "Speed of sound v = λf. In air it is about 340 m/s and rises with temperature."
      }
     ]
    }
   ],
   "giang": [
    [
     "The gap between resonances is half a wavelength.",
     "Khoảng cách giữa hai vị trí cộng hưởng là nửa bước sóng."
    ]
   ],
   "lenh": [
    [
     "Explain why we use the difference l₂ minus l₁.",
     "Giải thích vì sao dùng hiệu l₂ − l₁."
    ]
   ],
   "tu": [
    [
     "resonance tube",
     "/ˈrezənəns tjuːb/",
     "ống cộng hưởng"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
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
      "vi": "Đề: cộng hưởng lần đầu ở l₁ = 16,1 cm với f = 500 Hz. Tìm v. Chatbot: “λ = 4l₁ = 64,4 cm, nên v = 0,644·500 = 322 m/s.”",
      "en": "Problem: the first resonance is at l₁ = 16.1 cm with f = 500 Hz. Find v. A chatbot: “λ = 4l₁ = 64.4 cm, so v = 0.644 × 500 = 322 m/s.”"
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
        "vi": "Bụng sóng nằm hơi ngoài miệng ống (hiệu chỉnh đầu ống), nên 4l₁ nhỏ hơn λ. Dùng λ = 2(l₂ − l₁) cho v ≈ 346 m/s.",
        "en": "The antinode sits just outside the mouth (end correction), so 4l₁ is less than λ. Using λ = 2(l₂ − l₁) gives v ≈ 346 m/s."
       },
       {
        "vi": "Phải nhân 2l₁.",
        "en": "It should use 2l₁."
       },
       {
        "vi": "Sai tần số.",
        "en": "Wrong frequency."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: l₂ − l₁ ≈ 34,6 cm, v ≈ 346 m/s, khớp với nhiệt độ phòng 25 °C.",
       "en": "Simulation: l₂ − l₁ ≈ 34.6 cm, v ≈ 346 m/s, matching a 25 °C room."
      }
     }
    }
   ],
   "giang": [
    [
     "Using two positions removes the end correction.",
     "Dùng hai vị trí giúp loại bỏ hiệu chỉnh đầu ống."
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
       "vi": "Với f = 680 Hz, hai vị trí cộng hưởng liên tiếp cách nhau 25 cm. Tốc độ âm là",
       "en": "At f = 680 Hz, two neighbouring resonances are 25 cm apart. The speed of sound is"
      },
      "chon": [
       {
        "vi": "340 m/s.",
        "en": "340 m/s."
       },
       {
        "vi": "170 m/s.",
        "en": "170 m/s."
       },
       {
        "vi": "680 m/s.",
        "en": "680 m/s."
       },
       {
        "vi": "17 000 m/s.",
        "en": "17,000 m/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ = 2·0,25 = 0,5 m; v = 0,5·680 = 340 m/s.",
       "en": "λ = 2 × 0.25 = 0.5 m; v = 0.5 × 680 = 340 m/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 15 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tốc độ âm quanh ta",
    "en": "The speed of sound around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đếm số giây từ lúc thấy chớp đến lúc nghe sấm, nhân 340 m sẽ ra khoảng cách tới tia sét.",
       "en": "Count the seconds from flash to thunder and multiply by 340 m to estimate the distance to the lightning."
      },
      {
       "vi": "Máy siêu âm, máy đo độ sâu đáy biển tính khoảng cách từ thời gian tiếng vọng.",
       "en": "Ultrasound scanners and depth sounders work out distance from echo time."
      },
      {
       "vi": "Nhạc cụ hơi như sáo hoạt động nhờ cộng hưởng cột khí.",
       "en": "Wind instruments like the flute work by air column resonance."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thấy chớp, 3 giây sau nghe sấm. Tia sét cách em bao xa?",
      "en": "Discuss: you hear thunder 3 s after the flash. How far away is the lightning?"
     }
    }
   ],
   "giang": [
    [
     "About one kilometre every three seconds.",
     "Khoảng một kilômét cho mỗi ba giây."
    ]
   ]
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
        "speed of sound",
        "tốc độ truyền âm"
       ],
       [
        "air column",
        "cột không khí"
       ],
       [
        "piston",
        "pit-tông"
       ],
       [
        "signal generator",
        "máy phát tần số"
       ],
       [
        "loudspeaker",
        "loa"
       ],
       [
        "standing wave",
        "sóng dừng"
       ],
       [
        "node",
        "nút sóng"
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
       "vi": "Viết công thức tính bước sóng từ hai vị trí cộng hưởng, đọc bằng tiếng Anh.",
       "en": "Write how to find the wavelength from two resonance positions and read it in English."
      },
      {
       "vi": "Vì sao tốc độ âm đo được thay đổi theo nhiệt độ phòng?",
       "en": "Why does the measured speed of sound change with room temperature?"
      },
      {
       "vi": "f = 500 Hz, l₂ − l₁ = 34 cm. Tính v.",
       "en": "f = 500 Hz, l₂ − l₁ = 34 cm. Find v."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: v = 340 m/s.",
      "en": "Answer to question 3: v = 340 m/s."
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
      "vi": "Bài sau: ôn tập chương Sóng. Về nhà hoàn thành báo cáo thực hành và đề tự luyện Bài 15 trên Góc Lý Tin.",
      "en": "Next lesson: Waves review. At home, finish the practical report and the Lesson 15 practice test on Góc Lý Tin."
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
