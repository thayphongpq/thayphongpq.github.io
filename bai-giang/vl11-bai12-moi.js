/* Bài giảng song ngữ – Bài 12. Giao thoa sóng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng v = 30 cm/s → f = 20 Hz: λ = 1,5 cm. S₁S₂ = 5 cm: số cực đại trên S₁S₂ là k = −3…3 → 7 (|k|·1,5 < 5); số cực tiểu (k + 0,5)·1,5 < 5 → 6. Ví dụ M: d₁ = 10 cm, d₂ = 13 cm → d₂ − d₁ = 3 cm = 2λ → cực đại bậc 2 (AI sai: “3 lẻ nên cực tiểu”). Khoảng cách hai cực đại liền kề trên S₁S₂ = λ/2 = 0,75 cm. Young: λ = 0,60 µm, a = 1,0 mm, D = 2,0 m → i = λD/a = 1,2 mm. Tai nghe chống ồn: âm 200 Hz, v = 340 m/s → λ = 1,7 m, lệch nửa chu kì = 1/400 s = 2,5 ms.
   Bài cũ vl11-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai12-moi",
 "tomTat": "../#/bai/bai-12-giao-thoa-song",
 "tieuDe": {
  "vi": "Bài 12. Giao thoa sóng (khung Góc Lý Tin)",
  "en": "Lesson 12. Wave interference (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 13 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Khay nước (chậu nhựa nông), hai đầu bút gắn cùng một thanh rung nhẹ hoặc hai ngón tay chạm đều mặt nước; đèn pin chiếu xiên.",
     "en": "A water tray (a shallow plastic basin), two pen tips fixed to one gently vibrating bar or two fingers tapping the water together; a torch shining at an angle."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh (constructive or destructive?). Lớp khá: Mức 3 – mỗi nhóm vẽ sơ đồ giao thoa bằng công cụ số và thuyết trình 2 phút bằng tiếng Anh “How to see an interference pattern”. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions (constructive or destructive?). Stronger classes: Level 3 – each group draws an interference diagram with a digital tool and gives a 2-minute English talk “How to see an interference pattern”. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12 – Interference, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất (bảng của Bộ có 7 từ). Phiên âm IPA Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "interference",
     "am": "/ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa sóng",
     "cau": "Interference occurs when two coherent waves overlap."
    },
    {
     "tu": "coherent sources",
     "am": "/kəʊˈhɪərənt ˈsɔːsɪz/",
     "nghia": "nguồn kết hợp",
     "cau": "Young's double-slit experiment requires coherent sources."
    },
    {
     "tu": "constructive interference",
     "am": "/kənˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa tăng cường",
     "cau": "Constructive interference forms bright fringes in the interference pattern."
    },
    {
     "tu": "destructive interference",
     "am": "/dɪˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "nghia": "giao thoa triệt tiêu",
     "cau": "Destructive interference produces dark fringes on the screen."
    },
    {
     "tu": "interference pattern",
     "am": "/ˌɪntəˈfɪərəns ˈpætn/",
     "nghia": "hệ vân giao thoa",
     "cau": "The screen showed a clear interference pattern of bright and dark fringes."
    },
    {
     "tu": "fringe",
     "am": "/frɪndʒ/",
     "nghia": "vân",
     "cau": "The central fringe is the brightest fringe in Young's experiment."
    },
    {
     "tu": "central bright fringe",
     "am": "/ˈsentrəl braɪt frɪndʒ/",
     "nghia": "vân sáng trung tâm",
     "cau": "The central bright fringe is located directly opposite the midpoint between the two slits."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, nêu điều kiện",
       "en": "Defining and stating conditions"
      },
      "mau": [
       "Coherent sources are sources that have the same frequency and a constant phase difference.",
       "Interference occurs only if the two sources are coherent."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân – kết quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "The two waves arrive in phase, so they reinforce each other.",
       "Because the waves are out of phase, they cancel each other out."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hình, hệ vân",
       "en": "Describing a pattern"
      },
      "mau": [
       "Bright and dark fringes alternate on the screen.",
       "The fringes are equally spaced; the central fringe is bright."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, dự đoán",
       "en": "Calculating and predicting"
      },
      "mau": [
       "The fringe spacing equals lambda D over a.",
       "If the slit separation doubles, the fringe spacing halves."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả hình giao thoa sóng nước, giải thích điểm dao động mạnh – đứng yên bằng “in phase / out of phase”, mô tả hệ vân ánh sáng, đọc công thức i = λD/a, nêu dự đoán khi đổi a, D, λ trong mô phỏng và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the water-wave pattern, explain strong and still points with “in phase / out of phase”, describe the light fringes, read out i = λD/a, state predictions when a, D or λ changes in the simulation and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Hiện tượng giao thoa của hai sóng mặt nước; giải thích bằng sự gặp nhau đồng pha – ngược pha; điều kiện cực đại d2 − d1 = kλ, cực tiểu d2 − d1 = (k + 1/2)λ (hai nguồn cùng pha); nguồn kết hợp; thí nghiệm Young; i = λD/a, λ = ia/D; vị trí vân sáng, vân tối.",
     "en": "Interference of two water waves; explanation by waves meeting in phase or out of phase; maxima d2 − d1 = kλ, minima d2 − d1 = (k + 1/2)λ (in-phase sources); coherent sources; Young's experiment; i = λD/a, λ = ia/D; positions of bright and dark fringes."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, giải thích, tính toán trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe, explain and calculate in group work, reports and games."
    },
    "cognition": {
     "vi": "Quan sát – mô tả hình giao thoa, suy luận từ sóng nước sang sóng âm, ánh sáng; vận dụng công thức để tính và dự đoán; nhận ra giao thoa là bằng chứng của tính chất sóng; đánh giá kết quả mô phỏng có AI.",
     "en": "Observing and describing interference patterns, reasoning from water waves to sound and light; using formulas to calculate and predict; recognising interference as evidence of wave behaviour; judging the output of AI-assisted simulations."
    },
    "culture": {
     "vi": "Thomas Young (1801) và cuộc tranh luận ánh sáng là hạt hay sóng; tai nghe chống ồn; đo bước sóng bút laze trong lớp học.",
     "en": "Thomas Young (1801) and the debate on whether light is a particle or a wave; noise-cancelling headphones; measuring the wavelength of a laser pointer in class."
    }
   },
   "phieu": {
    "tomTat": [
     "Coherent sources are two sources that have the same frequency and maintain a constant phase difference over time. The waves produced by two coherent sources are called coherent waves.",
     "Interference is the phenomenon that occurs when two coherent waves overlap. Where the two waves are always in phase, constructive interference gives maximum amplitude; where they are always out of phase, destructive interference gives minimum (or zero) amplitude.",
     "For two in-phase sources, a maximum occurs where d2 − d1 = kλ and a minimum where d2 − d1 = (k + 1/2)λ. Neighbouring maxima on the line joining the sources are λ/2 apart.",
     "The wavelength of light can be found from Young's experiment: λ = ia/D, where a is the slit separation, D is the distance from the slits to the screen and i is the fringe spacing."
    ],
    "viDu": {
     "de": "In a Young's double-slit experiment using light from a helium–neon laser, a student obtained these results: width of 12 fringe spacings = 1.80 cm; separation of the slits a = 0.40 mm; distance from the slits to the screen D = 0.95 m. Calculate the wavelength of the light in nm.",
     "buoc": [
      "Step 1 – Calculate the fringe spacing in metres: i = 1.80 cm ÷ 12 = 0.15 cm = 1.5 × 10⁻³ m.",
      "Step 2 – Convert the other values to metres: a = 0.40 mm = 0.40 × 10⁻³ m; D = 0.95 m.",
      "Step 3 – Substitute into λ = ia/D: λ = (1.5 × 10⁻³ × 0.40 × 10⁻³) ÷ 0.95 ≈ 6.32 × 10⁻⁷ m ≈ 632 nm (red light, close to 633 nm for a helium–neon laser)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two sources on a water surface produce a stable interference pattern. Which statement about the two sources must be true?",
      "chon": [
       "They have the same amplitude but any frequencies.",
       "They have the same frequency and a constant phase difference.",
       "They are placed exactly one wavelength apart.",
       "They oscillate with a phase difference that changes with time."
      ],
      "dung": 1,
      "dap": "B. A stable pattern needs coherent sources: the same frequency (and direction of oscillation) and a constant phase difference."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "coherent sources",
        "nguồn kết hợp"
       ],
       [
        "destructive interference",
        "giao thoa triệt tiêu"
       ],
       [
        "fringe",
        "vân"
       ],
       [
        "interference pattern",
        "hệ vân giao thoa"
       ]
      ],
      "dap": "1 – nguồn kết hợp; 2 – giao thoa triệt tiêu; 3 – vân; 4 – hệ vân giao thoa."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Where two waves arrive in ______, they reinforce each other and give ______ interference. Where they arrive out of phase, they cancel and give ______ interference. On a screen these places appear as bright and dark ______.",
      "dap": "phase; constructive; destructive; fringes."
     },
     {
      "loai": "tinh",
      "de": "In the experiment of Figure 12.1, the speed of the water waves is 48 cm s⁻¹ and the vibration source has a frequency of 32 Hz. Calculate the distance between two adjacent points of constructive interference on the line joining the sources.",
      "dap": "λ = v/f = 48/32 = 1.5 cm; adjacent maxima are λ/2 = 0.75 cm apart."
     },
     {
      "loai": "tinh",
      "de": "Green light from a mercury lamp has a wavelength of 546 nm. The slit separation is 0.25 mm and the screen is 1.50 m from the slits. Calculate the separation between adjacent bright fringes.",
      "dap": "i = λD/a = 546 × 10⁻⁹ × 1.50 ÷ (0.25 × 10⁻³) ≈ 3.28 × 10⁻³ m ≈ 3.28 mm."
     },
     {
      "loai": "dungSai",
      "de": "Two coherent point sources, 10.0 cm apart, produce circular water waves of frequency 25.0 Hz. The speed of the waves is 0.80 m/s.",
      "y": [
       {
        "en": "The wavelength of the water waves is 3.2 cm.",
        "dung": true
       },
       {
        "en": "Adjacent antinodes on the line joining the sources are 3.2 cm apart.",
        "dung": false
       },
       {
        "en": "The midpoint of the two sources is a point of constructive interference if the sources are in phase.",
        "dung": true
       },
       {
        "en": "If the frequency of one source changes slightly, the pattern stays stable.",
        "dung": false
       }
      ],
      "dap": "a True: λ = 0.80/25.0 = 0.032 m = 3.2 cm. b False: they are λ/2 = 1.6 cm apart. c True: d2 − d1 = 0 there. d False: the sources would no longer be coherent, so the pattern moves and disappears."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why interference of light is evidence that light behaves as a wave.",
      "dap": "Interference is a characteristic property of waves: only waves can cancel each other (dark fringes) and reinforce each other (bright fringes). Particles would simply add up and could not produce dark fringes where both beams overlap."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 12, Lesson 12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): ví dụ mẫu laze He–Ne (tệp mất số liệu a, D → bài giảng chọn a = 0,40 mm, D = 0,95 m, λ ≈ 632 nm), câu 1 (0,75 cm), câu 4 viết thành đúng/sai (3,2 cm; 1,6 cm), câu 5 (3,28 mm); thêm câu trắc nghiệm, nối cột, điền khuyết và câu giải thích. Câu 2, 3, 6 của Worksheet bị mất số liệu khi đọc tệp nên không dùng (câu 3 SGK có nội dung tương tự – ở slide 16)."
   },
   "docCongThuc": [
    [
     "d₂ − d₁ = kλ",
     "d two minus d one equals k lambda",
     "Condition for a maximum (in-phase sources): the path difference is a whole number of wavelengths."
    ],
    [
     "d₂ − d₁ = (k + ½)λ",
     "d two minus d one equals k plus a half, times lambda",
     "Condition for a minimum: the path difference is an odd number of half wavelengths."
    ],
    [
     "i = λD/a",
     "i equals lambda D over a",
     "The fringe spacing equals the wavelength times the slit–screen distance, divided by the slit separation."
    ],
    [
     "λ = ia/D",
     "lambda equals i a over D",
     "The wavelength found from Young's experiment."
    ],
    [
     "x = ki",
     "x equals k i",
     "Position of the bright fringe of order k, measured from the central bright fringe."
    ],
    [
     "f = c/λ",
     "f equals c over lambda",
     "The frequency of light from its wavelength (c = 3 × 10⁸ m/s)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả được hiện tượng giao thoa của hai sóng mặt nước; nêu được điều kiện để quan sát được hệ vân giao thoa (hai nguồn kết hợp).",
      "en": "Describes the interference of two water waves; states the condition for seeing an interference pattern (two coherent sources)."
     },
     {
      "vi": "Giải thích được điểm dao động cực đại, cực tiểu bằng sự gặp nhau đồng pha, ngược pha; xác định được một điểm là cực đại hay cực tiểu từ d2 − d1.",
      "en": "Explains maxima and minima by waves meeting in phase or out of phase; decides whether a point is a maximum or a minimum from d2 − d1."
     },
     {
      "vi": "Vận dụng được i = λD/a, λ = ia/D, x = ki có đổi đơn vị đúng; biết số khoảng vân = số vân − 1.",
      "en": "Uses i = λD/a, λ = ia/D and x = ki with correct unit conversions; knows that the number of fringe spacings is the number of fringes minus one."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: interference, coherent sources, constructive/destructive interference, fringe, interference pattern.",
      "en": "Uses the key words correctly: interference, coherent sources, constructive/destructive interference, fringe, interference pattern."
     },
     {
      "vi": "Nói được câu nguyên nhân – kết quả (…in phase, so…) và câu dự đoán (If…, the fringe spacing…) bằng tiếng Anh.",
      "en": "Says cause–effect sentences (…in phase, so…) and prediction sentences (If…, the fringe spacing…) in English."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai điều kiện để hai nguồn là nguồn kết hợp. (Trả lời bằng tiếng Anh.)",
      "en": "State the two conditions for two sources to be coherent. (Answer in English.)"
     },
     {
      "vi": "Thí nghiệm Young: a = 0,5 mm, D = 1 m, λ = 0,5 μm. Tính khoảng vân. (Đáp số: 1 mm)",
      "en": "Young's experiment: a = 0.5 mm, D = 1 m, λ = 0.5 μm. Find the fringe spacing. (Answer: 1 mm)"
     },
     {
      "vi": "Viết nghĩa của constructive interference và destructive interference.",
      "en": "Give the meaning of constructive interference and destructive interference."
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
     "vi": "Gợi tò mò về hệ vân giao thoa; nêu dự đoán.",
     "en": "Spark curiosity about interference patterns; make a prediction."
    },
    "noiDung": {
     "vi": "Video khay sóng hai nguồn; câu hỏi dự đoán.",
     "en": "Two-source ripple tank video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi chỗ nào mặt nước đứng yên, yêu cầu dự đoán A, B hay C.",
      "en": "T sets the task (slides 1–6): show the video, ask where the water stays still and ask for prediction A, B or C.",
      "noi": [
       [
        "Look at the still lines.",
        "Nhìn các đường đứng yên."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS xem, thảo luận nhóm, ghi dự đoán.",
      "en": "Ss watch, discuss and write a prediction.",
      "noi": [
       [
        "Discuss in your group.",
        "Thảo luận nhóm."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán.",
      "en": "2–3 groups give their prediction.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi dự đoán lên bảng, chưa kết luận.",
      "en": "T writes the predictions on the board without judging.",
      "noi": [
       [
        "We will check with data.",
        "Ta sẽ kiểm tra bằng số liệu."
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
     "vi": "Đo d₁, d₂ của các điểm trên vân, tính (d₂ − d₁)/λ.",
     "en": "Measure d₁ and d₂ for points on fringes and work out (d₂ − d₁)/λ."
    },
    "noiDung": {
     "vi": "Mô phỏng 3D vl11-giao-thoa; bảng số liệu.",
     "en": "3D simulation vl11-giao-thoa; data table."
    },
    "sanPham": {
     "vi": "Bảng 5 điểm có d₁, d₂, (d₂ − d₁)/λ.",
     "en": "A table of 5 points with d₁, d₂ and (d₂ − d₁)/λ."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn đặt S₁S₂ = 5 cm, f = 20 Hz, chạm điểm, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set S₁S₂ = 5 cm, f = 20 Hz, tap points and record.",
      "noi": [
       [
        "Tap a point on a bright line.",
        "Chạm một điểm trên vân sáng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo 3 điểm cực đại, 2 điểm đứng yên.",
      "en": "Groups measure 3 maxima and 2 still points.",
      "noi": [
       [
        "Record five points.",
        "Ghi năm điểm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "The ratio is two.",
        "Tỉ số bằng hai."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: cực đại cho số nguyên, đứng yên cho số bán nguyên.",
      "en": "T concludes: maxima give whole numbers, still points give halves.",
      "noi": [
       [
        "Still points give half numbers.",
        "Điểm đứng yên cho số bán nguyên."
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
     "vi": "Dùng bảng tính chung phân loại điểm, đánh giá sai số.",
     "en": "Use a shared spreadsheet to sort points and judge uncertainty."
    },
    "noiDung": {
     "vi": "Cột (d₂ − d₁)/λ, hàm ROUND, lọc; câu hỏi sai số.",
     "en": "Column (d₂ − d₁)/λ, ROUND, filter; uncertainty question."
    },
    "sanPham": {
     "vi": "Bảng tính của lớp và kết luận.",
     "en": "The class spreadsheet and a conclusion."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập số liệu vào bảng tính chung, thêm cột, lọc.",
      "en": "T sets the task (slides 9–9): ask Ss to enter data into the shared sheet, add columns and filter.",
      "noi": [
       [
        "Add a column with ROUND.",
        "Thêm một cột dùng ROUND."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc tính tay.",
      "en": "Groups work on devices or by hand.",
      "noi": [
       [
        "Filter the whole numbers.",
        "Lọc các số nguyên."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày quy luật tìm được.",
      "en": "Groups present the rule they found.",
      "noi": [
       [
        "It is a whole number within the uncertainty.",
        "Trong phạm vi sai số là số nguyên."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: quy luật đúng trong phạm vi sai số.",
      "en": "T concludes: the rule holds within the uncertainty.",
      "noi": [
       [
        "The rule works for every group.",
        "Quy luật đúng với mọi nhóm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: điều kiện cực đại, cực tiểu giao thoa",
     "en": "Explain: conditions for interference maxima and minima"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu điều kiện giao thoa song ngữ; tính khoảng vân Young.",
     "en": "State the interference conditions in both languages; calculate Young's fringe spacing."
    },
    "noiDung": {
     "vi": "Điều kiện cực đại, cực tiểu; nguồn kết hợp; i = λD/a.",
     "en": "Conditions for maxima and minima; coherent sources; i = λD/a."
    },
    "sanPham": {
     "vi": "Vở ghi và ví dụ i = 1,2 mm.",
     "en": "Notes and the example i = 1.2 mm."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS phát biểu điều kiện từ số liệu, xem video hai khe.",
      "en": "T sets the task (slides 10–11): ask Ss to state the conditions from their data and watch the double-slit video.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state them, say them in English in pairs and solve the example.",
      "noi": [
       [
        "Say the conditions in English.",
        "Nói các điều kiện bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state them in English; 1 S solves on the board.",
      "noi": [
       [
        "The path difference is a whole number of wavelengths.",
        "Hiệu đường đi bằng số nguyên lần bước sóng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt điều kiện và công thức khoảng vân.",
      "en": "T sums up the conditions and the fringe-spacing formula.",
      "noi": [
       [
        "Change every length to metres first.",
        "Đổi mọi độ dài sang mét trước."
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
     "vi": "Đánh giá, sửa lời giải sai của AI.",
     "en": "Judge and correct a wrong AI solution."
    },
    "noiDung": {
     "vi": "Lời giải AI xét “số lẻ” sai.",
     "en": "An AI solution that wrongly uses “odd”."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa, câu lệnh mới.",
     "en": "The mistake named, the corrected solution and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu lời giải AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI solution and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm tra bằng mô phỏng, viết câu lệnh.",
      "en": "Groups find the mistake, check on the simulation and write a prompt.",
      "noi": [
       [
        "Divide by the wavelength.",
        "Chia cho bước sóng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "The AI looked at the number of centimetres.",
        "AI xét số xentimét."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: luôn so hiệu đường đi với λ.",
      "en": "T concludes: always compare the path difference with λ.",
      "noi": [
       [
        "We check AI with experiments.",
        "Ta kiểm tra AI bằng thí nghiệm."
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
     "vi": "Luyện tập, vận dụng vào tai nghe chống ồn; củng cố từ vựng.",
     "en": "Practise and apply to noise-cancelling headphones; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài tai nghe, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, headphones problem, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice, the application, the game and the exit ticket.",
      "noi": [
       [
        "Try on your own first.",
        "Tự làm trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân, thảo luận cặp, chơi theo đội.",
      "en": "Ss work alone, discuss in pairs and play in teams.",
      "noi": [
       [
        "Why is it quiet here?",
        "Vì sao chỗ này yên lặng?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "The waves cancel each other.",
        "Hai sóng triệt tiêu nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket.",
        "Nộp phiếu ra lớp."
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
    "vi": "Bài 12. Giao thoa sóng",
    "en": "Lesson 12. Wave interference"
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
      "vi": "Khay sóng thật → đo d₁, d₂ trên mặt nước 3D → tự rút ra điều kiện cực đại, cực tiểu → kiểm chứng, phản biện cùng AI",
      "en": "Real ripple tank → measure d₁ and d₂ on a 3D water surface → find the conditions for maxima and minima yourself → check and question them with AI"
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
     "Good morning, class. Today two waves meet. What happens when they overlap?",
     "Chào cả lớp. Hôm nay hai sóng gặp nhau. Khi chồng lên nhau thì điều gì xảy ra?"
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
     "interference",
     "/ˌɪntəˈfɪərəns/",
     "giao thoa sóng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-giao-thoa (tốc độ sóng 30 cm/s, chạm để đặt điểm M, bảng tự tính (d₂ − d₁)/λ). Bài cũ (vl11-bai12) vẫn giữ để so sánh."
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
       "vi": "**Quan sát và mô tả** hệ vân giao thoa của hai nguồn sóng kết hợp.",
       "en": "**Observe and describe** the interference pattern of two coherent sources."
      },
      {
       "vi": "**Đo d₁, d₂ trên mô phỏng**, tính (d₂ − d₁)/λ, tự rút ra điều kiện cực đại, cực tiểu.",
       "en": "**Measure d₁ and d₂ on the simulation**, work out (d₂ − d₁)/λ and find the conditions for maxima and minima yourself."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** điều kiện giao thoa; dùng i = λD/a cho ánh sáng.",
       "en": "**State the interference conditions in Vietnamese and in English**; use i = λD/a for light."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, sửa lại, nói được vì sao.",
       "en": "**Judge a solution written by AI**: find the mistake, correct it and say why."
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
         "vi": "Xem khay sóng thật; dự đoán",
         "en": "Watch a real ripple tank; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đặt điểm M, đo d₁, d₂ trên mặt nước 3D",
         "en": "Place point M and measure d₁, d₂ on the 3D water surface"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: (d₂ − d₁)/λ, phân loại điểm",
         "en": "Spreadsheet: (d₂ − d₁)/λ, sort the points"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điều kiện giao thoa song ngữ, thí nghiệm Young",
         "en": "Interference conditions in two languages, Young's experiment"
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
         "vi": "Đề có lời giải trên trang, tai nghe chống ồn",
         "en": "Practice test with solutions on the site, noise-cancelling headphones"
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
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác số (Google Docs, Padlet) để nhóm cùng thảo luận, viết báo cáo về điều kiện quan sát được hệ vân giao thoa.",
         "en": "Suggest online tools (Google Docs, Padlet) for the group to discuss and write a report on the conditions for seeing an interference pattern."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng giao thoa (sóng nước, ánh sáng qua hai khe) để thấy hệ vân thay đổi khi đổi bước sóng hoặc khoảng cách hai nguồn.",
         "en": "Use an interference simulation (water waves, light through two slits) to see how the pattern changes when the wavelength or the source separation changes."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Vẽ sơ đồ giao thoa, biểu diễn vị trí cực đại, cực tiểu bằng công cụ đồ hoạ trên máy tính (hoặc slide).",
         "en": "Draw an interference diagram showing the maxima and minima with a computer graphics tool (or slides)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ mô phỏng có thuật toán thông minh để dự đoán khoảng vân khi đổi bước sóng, khoảng cách khe; hiểu sơ lược cách máy xử lí dữ liệu vào để xuất hình hệ vân.",
         "en": "Use a simulation tool with smart algorithms to predict the fringe spacing when the wavelength or slit separation changes; outline how the computer turns input data into a fringe pattern."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc đơn giản của hệ thống mô phỏng giao thoa: dữ liệu nguồn sóng → mô hình toán học chồng chất sóng → hình ảnh hệ vân.",
         "en": "Describe the simple structure of an interference simulation system: wave-source data → mathematical superposition model → image of the fringes."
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
         "vi": "interference",
         "en": "interference"
        },
        {
         "vi": "/ˌɪntəˈfɪərəns/",
         "en": "/ˌɪntəˈfɪərəns/"
        },
        {
         "vi": "giao thoa sóng",
         "en": "giao thoa sóng"
        }
       ],
       [
        {
         "vi": "coherent sources",
         "en": "coherent sources"
        },
        {
         "vi": "/kəʊˈhɪərənt ˈsɔːsɪz/",
         "en": "/kəʊˈhɪərənt ˈsɔːsɪz/"
        },
        {
         "vi": "nguồn kết hợp",
         "en": "nguồn kết hợp"
        }
       ],
       [
        {
         "vi": "constructive interference",
         "en": "constructive interference"
        },
        {
         "vi": "/kənˈstrʌktɪv ˌɪntəˈfɪərəns/",
         "en": "/kənˈstrʌktɪv ˌɪntəˈfɪərəns/"
        },
        {
         "vi": "giao thoa tăng cường",
         "en": "giao thoa tăng cường"
        }
       ],
       [
        {
         "vi": "destructive interference",
         "en": "destructive interference"
        },
        {
         "vi": "/dɪˈstrʌktɪv ˌɪntəˈfɪərəns/",
         "en": "/dɪˈstrʌktɪv ˌɪntəˈfɪərəns/"
        },
        {
         "vi": "giao thoa triệt tiêu",
         "en": "giao thoa triệt tiêu"
        }
       ],
       [
        {
         "vi": "interference pattern",
         "en": "interference pattern"
        },
        {
         "vi": "/ˌɪntəˈfɪərəns ˈpætn/",
         "en": "/ˌɪntəˈfɪərəns ˈpætn/"
        },
        {
         "vi": "hệ vân giao thoa",
         "en": "hệ vân giao thoa"
        }
       ],
       [
        {
         "vi": "fringe",
         "en": "fringe"
        },
        {
         "vi": "/frɪndʒ/",
         "en": "/frɪndʒ/"
        },
        {
         "vi": "vân",
         "en": "vân"
        }
       ],
       [
        {
         "vi": "central bright fringe",
         "en": "central bright fringe"
        },
        {
         "vi": "/ˈsentrəl braɪt frɪndʒ/",
         "en": "/ˈsentrəl braɪt frɪndʒ/"
        },
        {
         "vi": "vân sáng trung tâm",
         "en": "vân sáng trung tâm"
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
     "interference",
     "/ˌɪntəˈfɪərəns/",
     "giao thoa sóng"
    ],
    [
     "coherent sources",
     "/kəʊˈhɪərənt ˈsɔːsɪz/",
     "nguồn kết hợp"
    ],
    [
     "constructive interference",
     "/kənˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "giao thoa tăng cường"
    ],
    [
     "destructive interference",
     "/dɪˈstrʌktɪv ˌɪntəˈfɪərəns/",
     "giao thoa triệt tiêu"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: khay sóng hai nguồn",
    "en": "Real experiment: a ripple tank with two sources"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Khay sóng: giao thoa của hai nguồn điểm",
       "en": "Ripple tank: interference of two point sources"
      },
      "yt": "UMkAXvWIRY4",
      "nguon": "YouTube – MIT Physics Instructional Resources Lab, miễn phí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem video. Hai mũi nhọn dao động cùng nhịp chạm mặt nước.",
        "en": "Watch the video. Two points vibrate in step on the water surface."
       },
       {
        "vi": "Tìm những đường mặt nước gần như đứng yên giữa các vùng dao động mạnh.",
        "en": "Look for lines where the water hardly moves between areas that move strongly."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở những đường mặt nước đứng yên, hai sóng tới",
       "en": "On the lines where the water stays still, the two arriving waves"
      },
      "chon": [
       {
        "vi": "ngược pha nhau nên triệt tiêu.",
        "en": "are in antiphase, so they cancel."
       },
       {
        "vi": "cùng pha nhau nên tăng cường.",
        "en": "are in phase, so they add up."
       },
       {
        "vi": "không gặp nhau.",
        "en": "do not meet."
       },
       {
        "vi": "có tần số khác nhau.",
        "en": "have different frequencies."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một sóng đẩy mặt nước lên đúng lúc sóng kia kéo xuống, nên hai dao động triệt tiêu. Hôm nay ta tìm xem những điểm ấy nằm ở đâu.",
       "en": "One wave pushes the water up just as the other pulls it down, so they cancel. Today we find out where those points are."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the still lines between the moving water.",
     "Các em nhìn những đường đứng yên xen giữa vùng nước dao động."
    ]
   ],
   "hoiGV": [
    [
     "Why do we need two sources vibrating in step?",
     "Vì sao cần hai nguồn dao động cùng nhịp?",
     "Để hệ vân đứng yên, quan sát được (nguồn kết hợp)."
    ]
   ],
   "meo": "Không có mạng: chạm hai ngón tay đều vào chậu nước nông, chiếu đèn pin xiên để thấy vân trên đáy chậu."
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
      "vi": "Điểm M cách nguồn S₁ một khoảng d₁, cách S₂ một khoảng d₂. Điều gì quyết định M dao động mạnh nhất hay đứng yên?",
      "en": "Point M is d₁ from source S₁ and d₂ from S₂. What decides whether M vibrates most strongly or stays still?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Tổng d₁ + d₂.",
       "en": "A. The sum d₁ + d₂."
      },
      {
       "vi": "B. Hiệu d₂ − d₁ so với bước sóng λ.",
       "en": "B. The difference d₂ − d₁ compared with the wavelength λ."
      },
      {
       "vi": "C. M càng gần nguồn thì càng dao động mạnh.",
       "en": "C. The closer M is to a source, the stronger it vibrates."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ghi dự đoán vào phiếu. Bước 2 sẽ cho biết nhóm nào đúng.",
      "en": "Write your prediction on the worksheet. Step 2 will show which group is right."
     }
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm một phút."
    ]
   ],
   "meo": "Đáp án B. Để số liệu ở bước 2–3 tự trả lời."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo trên mặt nước 3D",
    "en": "Measure on the 3D water surface"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Giao thoa sóng nước (mô phỏng 3D của Góc Lý Tin)",
       "en": "Water-wave interference (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl11-giao-thoa.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; v = 30 cm/s, f = 20 Hz cho λ = 1,5 cm; bảng tính (d₂ − d₁)/λ khớp tính tay",
      "ds": [
       {
        "vi": "Đặt S₁S₂ = 5,0 cm, f = 20 Hz. Bảng hiện λ = 1,5 cm.",
        "en": "Set S₁S₂ = 5.0 cm and f = 20 Hz. The table shows λ = 1.5 cm."
       },
       {
        "vi": "Chạm vào một điểm trên đường dao động mạnh, bấm Ghi điểm M. Làm với 3 đường khác nhau.",
        "en": "Tap a point on a strongly vibrating line and press Record point M. Do this on 3 different lines."
       },
       {
        "vi": "Chạm vào 2 điểm trên đường đứng yên, ghi số đo.",
        "en": "Tap 2 points on still lines and record."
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
       "vi": "Giao thoa ánh sáng – thí nghiệm Young, đo bước sóng laser (mô phỏng của Góc Lý Tin)",
       "en": "Light interference – Young's experiment, measuring a laser's wavelength (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-khe-young.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "28/12/2026: mở thử trên trang; laser đỏ, a = 0,20 mm, D = 1,20 m cho i = 3,90 mm, λ = 650 nm",
      "ds": [
       {
        "vi": "Chọn laser đỏ, a = 0,20 mm, D = 1,20 m. Quan sát vân sáng, vân tối xen kẽ, cách đều.",
        "en": "Choose the red laser, a = 0.20 mm, D = 1.20 m. See bright and dark fringes alternating at equal spacing."
       },
       {
        "vi": "Đo khoảng cách 5 khoảng vân trên thước, bấm Ghi số đo. Đổi D, đo thêm 3 lần.",
        "en": "Measure across 5 spacings on the ruler and press Record reading. Change D and measure 3 more times."
       },
       {
        "vi": "Tính i = L/n và λ = a.i/D; so sánh với 650 nm.",
        "en": "Work out i = L/n and λ = a.i/D; compare with 650 nm."
       },
       {
        "vi": "Đổi sang laser lục: khoảng vân lớn hơn hay nhỏ hơn? Vì sao?",
        "en": "Switch to the green laser: is the spacing wider or narrower? Why?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Tap a point on a bright line, then record it.",
     "Chạm vào một điểm trên vân dao động mạnh rồi ghi lại."
    ]
   ],
   "lenh": [
    [
     "Record five points, please.",
     "Các em ghi năm điểm."
    ]
   ],
   "meo": "Nhắc học sinh chọn điểm cả ở hai phía đường trung trực để thấy k âm, k dương."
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
        "vi": "Điểm",
        "en": "Point"
       },
       {
        "vi": "d₁ (cm)",
        "en": "d₁ (cm)"
       },
       {
        "vi": "d₂ (cm)",
        "en": "d₂ (cm)"
       },
       {
        "vi": "d₂ − d₁ (cm)",
        "en": "d₂ − d₁ (cm)"
       },
       {
        "vi": "(d₂ − d₁)/λ",
        "en": "(d₂ − d₁)/λ"
       },
       {
        "vi": "Quan sát",
        "en": "Observation"
       }
      ],
      "hang": [
       [
        {
         "vi": "M₁",
         "en": "M₁"
        },
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "4,0",
         "en": "4.0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "mạnh",
         "en": "strong"
        }
       ],
       [
        {
         "vi": "M₂",
         "en": "M₂"
        },
        {
         "vi": "3,5",
         "en": "3.5"
        },
        {
         "vi": "5,0",
         "en": "5.0"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "mạnh",
         "en": "strong"
        }
       ],
       [
        {
         "vi": "M₃",
         "en": "M₃"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "6,0",
         "en": "6.0"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "mạnh",
         "en": "strong"
        }
       ],
       [
        {
         "vi": "M₄",
         "en": "M₄"
        },
        {
         "vi": "4,5",
         "en": "4.5"
        },
        {
         "vi": "5,25",
         "en": "5.25"
        },
        {
         "vi": "0,75",
         "en": "0.75"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "đứng yên",
         "en": "still"
        }
       ],
       [
        {
         "vi": "M₅",
         "en": "M₅"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "4,75",
         "en": "4.75"
        },
        {
         "vi": "2,25",
         "en": "2.25"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "đứng yên",
         "en": "still"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với λ = 1,5 cm (sai số đọc khoảng ± 0,1 cm).",
      "en": "Sample readings with λ = 1.5 cm (reading uncertainty about ± 0.1 cm)."
     }
    }
   ],
   "giang": [
    [
     "Look at the fifth column. What numbers do you see?",
     "Các em nhìn cột năm. Các em thấy những số nào?"
    ]
   ],
   "hoiGV": [
    [
     "Which points have whole numbers?",
     "Điểm nào cho số nguyên?",
     "Các điểm dao động mạnh; điểm đứng yên cho số bán nguyên."
    ]
   ],
   "meo": "Tổng d₁ + d₂ thay đổi lung tung, nên dự đoán A sai."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Phân loại điểm bằng bảng tính",
    "en": "Sort the points with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập d₁, d₂ của cả lớp vào Google Trang tính chung.",
       "en": "Enter the whole class's d₁ and d₂ into one shared Google Sheet."
      },
      {
       "vi": "Thêm cột (d₂ − d₁)/λ và cột “gần số nguyên nhất” bằng hàm ROUND.",
       "en": "Add a column (d₂ − d₁)/λ and a column “nearest whole number” with ROUND."
      },
      {
       "vi": "Lọc: điểm nào cho số nguyên, điểm nào cho số bán nguyên (0,5; 1,5…)?",
       "en": "Filter: which points give whole numbers and which give halves (0.5, 1.5…)?"
      },
      {
       "vi": "So với cột Quan sát: quy luật có đúng cho mọi nhóm không?",
       "en": "Compare with the Observation column: does the rule hold for every group?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một điểm cho (d₂ − d₁)/λ = 1,96. Kết luận hợp lí nhất?",
       "en": "A point gives (d₂ − d₁)/λ = 1.96. What is the most reasonable conclusion?"
      },
      "chon": [
       {
        "vi": "Là cực đại bậc 2; lệch 0,04 do sai số đọc.",
        "en": "It is a second-order maximum; the 0.04 gap is reading uncertainty."
       },
       {
        "vi": "Là cực tiểu.",
        "en": "It is a minimum."
       },
       {
        "vi": "Không thuộc vân nào.",
        "en": "It is on no fringe."
       },
       {
        "vi": "Số liệu sai, phải bỏ.",
        "en": "The data are wrong and must be thrown away."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sai số ± 0,1 cm ở mỗi khoảng cách làm (d₂ − d₁)/λ lệch tới khoảng ± 0,13, nên 1,96 vẫn là 2.",
       "en": "An uncertainty of ± 0.1 cm in each distance shifts (d₂ − d₁)/λ by up to about ± 0.13, so 1.96 is still 2."
      }
     }
    }
   ],
   "giang": [
    [
     "Within the uncertainty, it is a whole number.",
     "Trong phạm vi sai số, đó là số nguyên."
    ]
   ],
   "meo": "Năng lực số 2.4.NC1a (bảng tính chung), 5.2.NC1b (đánh giá dữ liệu), 3.1.NC1a."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điều kiện giao thoa",
    "en": "Conditions for interference"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hai nguồn kết hợp cùng pha: điểm M dao động với biên độ cực đại khi d₂ − d₁ = kλ; đứng yên (cực tiểu) khi d₂ − d₁ = (k + 1/2)λ, với k = 0, ±1, ±2…",
       "en": "Two coherent sources in phase: point M has maximum amplitude when d₂ − d₁ = kλ and stays still (minimum) when d₂ − d₁ = (k + 1/2)λ, with k = 0, ±1, ±2…"
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Nguồn kết hợp: cùng tần số, hiệu số pha không đổi theo thời gian.",
       "en": "Coherent sources have the same frequency and a constant phase difference."
      },
      {
       "vi": "Cực đại: hai sóng tới cùng pha, tăng cường nhau. Cực tiểu: ngược pha, triệt tiêu nhau.",
       "en": "Maximum: the waves arrive in phase and add up. Minimum: they arrive in antiphase and cancel."
      },
      {
       "vi": "Trên đoạn S₁S₂, hai cực đại (hoặc hai cực tiểu) liền kề cách nhau λ/2.",
       "en": "On the line S₁S₂, two neighbouring maxima (or minima) are λ/2 apart."
      },
      {
       "vi": "Các vân là những đường hypebol nhận S₁, S₂ làm tiêu điểm; đường trung trực là cực đại bậc 0.",
       "en": "The fringes are hyperbolas with foci S₁ and S₂; the perpendicular bisector is the zero-order maximum."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "If the path difference is a whole number of wavelengths, the waves add up.",
     "Nếu hiệu đường đi bằng số nguyên lần bước sóng thì hai sóng tăng cường."
    ]
   ],
   "lenh": [
    [
     "Say the two conditions in English with your partner.",
     "Nói hai điều kiện bằng tiếng Anh với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "path difference",
     "/pɑːθ ˈdɪfrəns/",
     "hiệu đường đi"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "cùng pha"
    ]
   ],
   "meo": "Nhắc lại dự đoán ở bước 1: đáp án B đúng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Giao thoa ánh sáng: thí nghiệm Young",
    "en": "Light interference: Young's experiment"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Laze qua hai khe hẹp",
       "en": "Laser through two slits"
      },
      "yt": "x_0TWhJ1nh4",
      "nguon": "YouTube – MIT OpenCourseWare, miễn phí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem các vân sáng, vân tối xen kẽ trên màn.",
        "en": "Look at the bright and dark fringes on the screen."
       },
       {
        "vi": "Hai khe đóng vai trò hai nguồn kết hợp như S₁, S₂ trên mặt nước.",
        "en": "The two slits act as two coherent sources, like S₁ and S₂ on the water."
       }
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Khoảng vân i = λD/a (a: khoảng cách hai khe, D: khoảng cách từ hai khe đến màn).",
       "en": "Fringe spacing i = λD/a (a: slit separation, D: distance from the slits to the screen)."
      }
     ]
    },
    {
     "p": {
      "vi": "Ví dụ: λ = 0,60 µm, a = 1,0 mm, D = 2,0 m → i = 0,60·10⁻⁶ · 2,0 / 1,0·10⁻³ = 1,2·10⁻³ m = 1,2 mm.",
      "en": "Example: λ = 0.60 µm, a = 1.0 mm, D = 2.0 m → i = 0.60·10⁻⁶ × 2.0 / 1.0·10⁻³ = 1.2·10⁻³ m = 1.2 mm."
     }
    }
   ],
   "giang": [
    [
     "Light can interfere too. This shows that light is a wave.",
     "Ánh sáng cũng giao thoa. Điều đó cho thấy ánh sáng là sóng."
    ]
   ],
   "tu": [
    [
     "fringe spacing",
     "/frɪndʒ ˈspeɪsɪŋ/",
     "khoảng vân"
    ]
   ],
   "meo": "Đổi hết sang mét trước khi thay số."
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
      "vi": "Đề: hai nguồn kết hợp cùng pha, f = 20 Hz, v = 30 cm/s. Điểm M có d₁ = 10 cm, d₂ = 13 cm. M dao động thế nào? Chatbot trả lời: “λ = v/f = 1,5 cm. d₂ − d₁ = 3 cm là số lẻ nên M là cực tiểu, đứng yên.”",
      "en": "Problem: two coherent in-phase sources, f = 20 Hz, v = 30 cm/s. Point M has d₁ = 10 cm and d₂ = 13 cm. How does M vibrate? A chatbot said: “λ = v/f = 1.5 cm. d₂ − d₁ = 3 cm is odd, so M is a minimum and stays still.”"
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
        "vi": "Xét số lẻ của d₂ − d₁ (cm) thay vì so với λ.",
        "en": "It looked at whether d₂ − d₁ in cm is odd instead of comparing it with λ."
       },
       {
        "vi": "Tính sai bước sóng.",
        "en": "It got the wavelength wrong."
       },
       {
        "vi": "Dùng sai công thức v = λf.",
        "en": "It used v = λf wrongly."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "(d₂ − d₁)/λ = 3/1,5 = 2, số nguyên, nên M là cực đại bậc 2. “Số lẻ” chỉ có nghĩa khi so với λ/2: d₂ − d₁ = 4·(λ/2), số chẵn lần nửa bước sóng.",
       "en": "(d₂ − d₁)/λ = 3/1.5 = 2, a whole number, so M is a second-order maximum. “Odd” only matters compared with λ/2: d₂ − d₁ = 4 × (λ/2), an even number of half-wavelengths."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: trên mô phỏng, chạm một điểm có d₂ − d₁ = 3 cm (vân dao động mạnh thứ hai kể từ đường trung trực) để kiểm tra, rồi viết câu lệnh giúp AI tự sửa.",
      "en": "Task: on the simulation, tap a point with d₂ − d₁ = 3 cm (the second strong fringe from the bisector) to check, then write a prompt that helps the AI correct itself."
     }
    }
   ],
   "giang": [
    [
     "Always divide the path difference by the wavelength.",
     "Luôn chia hiệu đường đi cho bước sóng."
    ]
   ],
   "meo": "AI NLc, NLd: kiểm chứng câu trả lời AI bằng thí nghiệm và kiến thức."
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
       "vi": "S₁S₂ = 5,0 cm, λ = 1,5 cm. Trên đoạn S₁S₂ có bao nhiêu điểm dao động cực đại?",
       "en": "S₁S₂ = 5.0 cm and λ = 1.5 cm. How many maxima are there on the segment S₁S₂?"
      },
      "chon": [
       {
        "vi": "7",
        "en": "7"
       },
       {
        "vi": "6",
        "en": "6"
       },
       {
        "vi": "3",
        "en": "3"
       },
       {
        "vi": "4",
        "en": "4"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cần −5 < kλ < 5 → −3,33 < k < 3,33 → k = −3…3: 7 cực đại. Kiểm tra trên mô phỏng: đếm vân dao động mạnh cắt đoạn S₁S₂.",
       "en": "We need −5 < kλ < 5 → −3.33 < k < 3.33 → k = −3…3: 7 maxima. Check on the simulation by counting the strong fringes crossing S₁S₂."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thí nghiệm Young: a = 0,5 mm, D = 1,5 m, khoảng vân 1,8 mm. Bước sóng ánh sáng là",
       "en": "Young's experiment: a = 0.5 mm, D = 1.5 m, fringe spacing 1.8 mm. The wavelength is"
      },
      "chon": [
       {
        "vi": "0,60 µm.",
        "en": "0.60 µm."
       },
       {
        "vi": "0,54 µm.",
        "en": "0.54 µm."
       },
       {
        "vi": "6,0 µm.",
        "en": "6.0 µm."
       },
       {
        "vi": "0,45 µm.",
        "en": "0.45 µm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ = ia/D = 1,8·10⁻³ · 0,5·10⁻³ / 1,5 = 6,0·10⁻⁷ m = 0,60 µm (ánh sáng cam).",
       "en": "λ = ia/D = 1.8·10⁻³ × 0.5·10⁻³ / 1.5 = 6.0·10⁻⁷ m = 0.60 µm (orange light)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 12 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ],
   "meo": "Đề tự luyện trên trang có chấm điểm và lời giải từng câu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Tai nghe chống ồn hoạt động thế nào?",
    "en": "How do noise-cancelling headphones work?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Micrô trong tai nghe thu tiếng ồn, mạch điện tạo ra sóng âm ngược pha phát vào tai. Hai sóng gặp nhau tại tai và triệt tiêu: đây là giao thoa cực tiểu.",
      "en": "A microphone in the headphones picks up the noise and a circuit plays a sound wave in antiphase into the ear. The two waves meet at the ear and cancel: destructive interference."
     }
    },
    {
     "ds": [
      {
       "vi": "Tiếng ù động cơ 200 Hz, v = 340 m/s → λ = 1,7 m. Sóng chống ồn phải lệch nửa chu kì, tức 1/400 s = 2,5 ms.",
       "en": "An engine hum at 200 Hz, v = 340 m/s → λ = 1.7 m. The anti-noise must be half a period behind, that is 1/400 s = 2.5 ms."
      },
      {
       "vi": "Âm trầm có bước sóng dài nên triệt tiêu dễ; tiếng nói, tiếng cao khó triệt tiêu hơn.",
       "en": "Low sounds have long wavelengths and are easy to cancel; speech and high sounds are harder."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao trong hội trường có những chỗ nghe loa nhỏ hẳn đi?",
      "en": "Discuss: why are there places in a hall where the loudspeakers sound much quieter?"
     }
    }
   ],
   "giang": [
    [
     "The anti-noise wave is in antiphase with the noise.",
     "Sóng chống ồn ngược pha với tiếng ồn."
    ]
   ],
   "hoiGV": [
    [
     "Where in the hall is the sound quiet?",
     "Chỗ nào trong hội trường âm nhỏ?",
     "Chỗ hiệu đường đi từ hai loa bằng số bán nguyên lần bước sóng."
    ]
   ],
   "meo": "Có thể cho học sinh thử với hai loa điện thoại phát cùng một tần số 500 Hz, đi ngang trước loa nghe to nhỏ."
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
        "interference",
        "giao thoa sóng"
       ],
       [
        "coherent sources",
        "nguồn kết hợp"
       ],
       [
        "constructive interference",
        "giao thoa tăng cường"
       ],
       [
        "destructive interference",
        "giao thoa triệt tiêu"
       ],
       [
        "interference pattern",
        "hệ vân giao thoa"
       ],
       [
        "fringe",
        "vân"
       ],
       [
        "central bright fringe",
        "vân sáng trung tâm"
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
       "vi": "Viết điều kiện cực đại giao thoa bằng tiếng Anh.",
       "en": "Write the condition for an interference maximum in English."
      },
      {
       "vi": "Vì sao hai nguồn phải là nguồn kết hợp?",
       "en": "Why must the two sources be coherent?"
      },
      {
       "vi": "λ = 2 cm, d₁ = 7 cm, d₂ = 10 cm. M là cực đại hay cực tiểu?",
       "en": "λ = 2 cm, d₁ = 7 cm, d₂ = 10 cm. Is M a maximum or a minimum?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: (d₂ − d₁)/λ = 1,5 nên M là cực tiểu.",
      "en": "Answer to question 3: (d₂ − d₁)/λ = 1.5, so M is a minimum."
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
      "vi": "Bài sau: sóng dừng. Về nhà làm đề tự luyện Bài 12 trên Góc Lý Tin.",
      "en": "Next lesson: standing waves. At home, do the Lesson 12 practice test on Góc Lý Tin."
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
