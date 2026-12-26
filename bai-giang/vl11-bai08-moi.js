/* Bài giảng song ngữ – Bài 8. Mô tả sóng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai08.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: λ = v/f = vT. v = 20 cm/s: f = 1 Hz → λ = 20 cm; f = 2 Hz → λ = 10 cm; f = 4 Hz → λ = 5 cm. v = 40 cm/s, f = 1 Hz → λ = 40 cm. λ·f luôn bằng v. AI sai: tăng tần số thì sóng truyền nhanh hơn (tốc độ do môi trường quyết định).
   Bài cũ vl11-bai08 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai08-moi",
 "tomTat": "../#/bai/bai-8-mo-ta-song",
 "tieuDe": {
  "vi": "Bài 8. Mô tả sóng (khung Góc Lý Tin)",
  "en": "Lesson 8. Describing waves (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 9 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một lò xo ống (slinky) hoặc sợi dây dài, chậu nước nhỏ và nút chai.",
     "en": "A slinky or a long rope, a small basin of water and a cork."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày 2 phút bằng tiếng Anh cách đo chu kì, bước sóng, tốc độ sóng trên mặt hồ (slide 20) và làm toàn bộ Worksheet 8. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – each group gives a 2-minute English talk on how to measure the period, wavelength and wave speed on a lake (slide 20) and does the whole Worksheet 8. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 8 – Describing waves, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hàng wave speed bị lệch cột và kí hiệu λ bị mất trong tài liệu đã được ghép lại; phiên âm do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "wave",
     "am": "/weɪv/",
     "nghia": "sóng",
     "cau": "Water waves transfer energy across the surface of the water."
    },
    {
     "tu": "mechanical wave",
     "am": "/məˈkænɪkl weɪv/",
     "nghia": "sóng cơ",
     "cau": "Sound is an example of a mechanical wave."
    },
    {
     "tu": "medium",
     "am": "/ˈmiːdiəm/",
     "nghia": "môi trường",
     "cau": "Water is the medium through which water waves propagate."
    },
    {
     "tu": "propagation",
     "am": "/ˌprɒpəˈɡeɪʃn/",
     "nghia": "lan truyền",
     "cau": "The propagation of the wave can be observed across the water surface."
    },
    {
     "tu": "crest",
     "am": "/krest/",
     "nghia": "đỉnh sóng",
     "cau": "The distance between two consecutive crests is one wavelength."
    },
    {
     "tu": "trough",
     "am": "/trɒf/",
     "nghia": "hõm sóng (đáy sóng)",
     "cau": "The trough is halfway between two neighbouring crests."
    },
    {
     "tu": "wavelength (λ)",
     "am": "/ˈweɪvleŋθ/",
     "nghia": "bước sóng",
     "cau": "The wavelength is measured from one crest to the next crest."
    },
    {
     "tu": "period (T)",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The wave has a period of 0.20 s."
    },
    {
     "tu": "wave speed (v)",
     "am": "/weɪv spiːd/",
     "nghia": "tốc độ truyền sóng",
     "cau": "The wave speed depends on the properties of the medium."
    },
    {
     "tu": "wave intensity",
     "am": "/weɪv ɪnˈtensəti/",
     "nghia": "cường độ sóng",
     "cau": "The wave intensity decreases as the wave spreads out from the source."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "Two points one wavelength apart have zero phase difference and oscillate in phase."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "The wavelength is the distance the wave travels in one period.",
       "Wave intensity is the energy carried per unit time through a unit area perpendicular to the direction of travel."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hiện tượng quan sát được",
       "en": "Describing what we observe"
      },
      "mau": [
       "The cork only bobs up and down; it does not move away with the wave.",
       "The ripples spread out from the source."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc đồ thị u – x",
       "en": "Reading a u–x graph"
      },
      "mau": [
       "The amplitude is the maximum displacement from the equilibrium position.",
       "The distance between two neighbouring crests is one wavelength."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "Lambda equals v times T, so the wavelength is … metres.",
       "The wave speed is … metres per second."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi mô tả miếng xốp trong thí nghiệm, nêu định nghĩa sóng cơ, đọc đồ thị u – x, đọc công thức λ = vT, báo cáo số đo trong mô phỏng, giải thích cách đo sóng trên mặt hồ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the cork in the experiment, define a mechanical wave, read a u–x graph, read the formula lambda equals v T, report their simulation readings, explain how to measure waves on a lake and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sóng cơ; nguồn sóng, môi trường, phương truyền sóng; hai nguyên nhân tạo sóng; sự lệch pha giữa các phần tử; đồ thị (u – x); biên độ, chu kì, tần số, tốc độ truyền sóng, bước sóng, cường độ sóng; λ = vT = v/f; I = E/(S·Δt).",
     "en": "Mechanical waves; the source, the medium and the direction of travel; two causes of a wave; the phase difference between particles; the u–x graph; amplitude, period, frequency, wave speed, wavelength, intensity; λ = vT = v/f; I = E/(SΔt)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc đồ thị, định nghĩa đại lượng và báo cáo kết quả trong làm việc nhóm, mô phỏng và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe the experiment, read graphs, define quantities and report results in group work, the simulation and the games."
    },
    "cognition": {
     "vi": "Từ quan sát (miếng xốp chỉ nhấp nhô) đến khái quát định nghĩa; suy luận độ lệch pha theo khoảng cách (λ/4 → π/2); rút ra λ = vT từ định nghĩa tốc độ; thiết kế phương án đo sóng trên mặt hồ; so sánh cách AI tìm đỉnh sóng với đọc đồ thị thủ công.",
     "en": "From observation (the cork only bobs) to a general definition; reasoning about the phase difference from distance (λ/4 gives π/2); deriving λ = vT from the definition of speed; planning how to measure waves on a lake; comparing how AI finds crests with reading a graph by hand."
    },
    "culture": {
     "vi": "Sóng biển, sóng trên mặt hồ, phao câu cá; sóng âm của đàn guitar; sóng thần và hệ thống cảnh báo sớm – gần gũi với học sinh vùng biển Phú Quốc.",
     "en": "Sea waves, ripples on a lake, fishing floats; sound waves from a guitar; tsunamis and early-warning systems – familiar to students living by the sea in Phu Quoc."
    }
   },
   "phieu": {
    "tomTat": [
     "A mechanical wave is a mechanical disturbance (oscillation) that travels through an elastic medium. The particles of the medium only oscillate about their equilibrium positions; the wave carries energy, not matter.",
     "The wave speed is the speed at which the disturbance propagates through the medium. It depends on the properties of the medium.",
     "The relationship between wavelength λ, period T, frequency f and wave speed v is: λ = vT = v/f.",
     "The phase difference between particles oscillating along the direction of wave propagation determines the shape of the wave. Two points one wavelength apart oscillate in phase."
    ],
    "viDu": {
     "de": "An oscillator is used to generate a transverse wave on a stretched string. The wavelength of the wave is 8.0 cm when the frequency of the oscillator is 25 Hz. Calculate: a) the period of the wave; b) the speed of the wave.",
     "buoc": [
      "Step 1 – Write the known values: λ = 8.0 cm = 0.080 m (convert to SI units), f = 25 Hz. Unknown: T and v.",
      "Step 2 – a) The period is the reciprocal of the frequency: T = 1/f = 1/25 = 0.040 s.",
      "Step 3 – b) The wave speed is given by v = λf = 0.080 × 25 = 2.0 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement about a mechanical wave travelling on water is correct?",
      "chon": [
       "The water particles move away from the source with the wave.",
       "The water particles only oscillate about their equilibrium positions.",
       "The wave can travel through a vacuum.",
       "The wave carries matter but not energy."
      ],
      "dung": 1,
      "dap": "B. The particles only oscillate in place; the wave carries energy (and the state of oscillation), not matter."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "crest",
        "đỉnh sóng"
       ],
       [
        "trough",
        "hõm sóng"
       ],
       [
        "wavelength",
        "bước sóng"
       ],
       [
        "medium",
        "môi trường"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ]
      ],
      "dap": "1 – đỉnh sóng; 2 – hõm sóng; 3 – bước sóng; 4 – môi trường; 5 – độ lệch pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The wavelength is the distance the wave travels in one ______. Two neighbouring crests are separated by one ______. The wave speed depends on the properties of the ______.",
      "dap": "period; wavelength; medium."
     },
     {
      "loai": "tinh",
      "de": "Sound is a mechanical wave that can be transmitted through a solid. Calculate the frequency of a sound wave with a wavelength of 0.40 m travelling through aluminium at a speed of 6400 m/s.",
      "dap": "f = v/λ = 6400/0.40 = 16 000 Hz."
     },
     {
      "loai": "tinh",
      "de": "A guitar string vibrates with a frequency of 80 Hz. Calculate the speed of the transverse waves on the guitar string if the wavelength is 1.20 m.",
      "dap": "v = λf = 1.20 × 80 = 96 m/s."
     },
     {
      "loai": "tinh",
      "de": "On a calm lake, a person rocks a boat to generate water waves. The boat completes 24 oscillations in 40 s. Each oscillation produces a wave crest that is 12 cm above the undisturbed water surface. A wave crest reaches the shore, which is 10 m from the boat, after 5 s. Determine: a) the period of the boat's oscillation; b) the speed of the wave; c) the wavelength; d) the amplitude.",
      "dap": "a) T = 40/24 ≈ 1.67 s. b) v = 10/5 = 2 m/s. c) λ = vT = 2 × 1.67 ≈ 3.33 m. d) A = 12 cm."
     },
     {
      "loai": "tinh",
      "de": "A wave generator produces 30 oscillations in 15 s. The waves travel along the surface of water at a speed of 2.4 m/s. Calculate: a) the frequency; b) the period; c) the wavelength of the waves.",
      "dap": "a) f = 30/15 = 2.0 Hz. b) T = 1/f = 0.50 s. c) λ = v/f = 2.4/2.0 = 1.2 m."
     },
     {
      "loai": "tinh",
      "de": "A vibrating source produces water waves with an amplitude of 5.0 cm. The source oscillates at a frequency of 4.0 Hz, and the waves have a wavelength of 0.60 m. Calculate: a) the period; b) the wave speed; c) the maximum displacement of a particle from its equilibrium position; d) the distance travelled by the wave during one period.",
      "dap": "a) T = 1/4.0 = 0.25 s. b) v = λf = 0.60 × 4.0 = 2.4 m/s. c) 5.0 cm (the amplitude). d) 0.60 m (one wavelength)."
     },
     {
      "loai": "dungSai",
      "de": "A sine wave on water has a frequency of 2.0 Hz and a wavelength of 0.50 m.",
      "y": [
       {
        "en": "The period of the wave is 0.50 s.",
        "dung": true
       },
       {
        "en": "The wave speed is 4.0 m/s.",
        "dung": false
       },
       {
        "en": "Two points 0.25 m apart along the direction of travel oscillate in antiphase.",
        "dung": true
       },
       {
        "en": "If the source frequency is doubled in the same medium, the wave speed doubles.",
        "dung": false
       }
      ],
      "dap": "a True: T = 1/f = 0.50 s. b False: v = λf = 0.50 × 2.0 = 1.0 m/s. c True: 0.25 m = λ/2, so the phase difference is π. d False: the wave speed depends only on the medium; the wavelength halves instead."
     },
     {
      "loai": "giaiThich",
      "de": "A fishing float bobs up and down as waves pass, but it does not drift towards the shore. Explain why, using the idea of a mechanical wave.",
      "dap": "In a mechanical wave, only the oscillation (the state of motion and the energy) travels through the medium. Each water particle, and the float on it, only oscillates about its equilibrium position, so the float moves up and down in place."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 8, Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu (dựng lại công thức bị mất: T = 0.040 s, v = 2.0 m/s) và 5 bài của tài liệu (đã tính lại: 16 000 Hz; 96 m/s; 1.67 s – 2 m/s – 3.33 m – 12 cm; 2.0 Hz – 0.50 s – 1.2 m; 0.25 s – 2.4 m/s – 5.0 cm – 0.60 m); thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích."
   },
   "docCongThuc": [
    [
     "λ = vT",
     "lambda equals v times T",
     "The wavelength is the distance the wave travels in one period."
    ],
    [
     "λ = v/f",
     "lambda equals v over f",
     "The wavelength equals the wave speed divided by the frequency."
    ],
    [
     "v = λf",
     "v equals lambda times f",
     "The wave speed equals the wavelength times the frequency."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "The frequency is the reciprocal of the period."
    ],
    [
     "I = E/(SΔt)",
     "I equals E over S delta t",
     "Wave intensity: the energy per unit area per unit time, in watts per square metre."
    ],
    [
     "Δφ = 2πd/λ",
     "delta phi equals two pi d over lambda",
     "The phase difference between two points a distance d apart along the direction of travel."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được định nghĩa sóng cơ, nguồn sóng, môi trường, phương truyền sóng; giải thích được vì sao miếng xốp chỉ dao động tại chỗ.",
      "en": "States the definition of a mechanical wave, the source, the medium and the direction of travel; explains why the cork only oscillates in place."
     },
     {
      "vi": "Đọc được biên độ, bước sóng từ đồ thị (u – x); xác định được hai điểm cùng pha, ngược pha, vuông pha.",
      "en": "Reads the amplitude and the wavelength from a u–x graph; identifies points in phase, in antiphase and with a phase difference of π/2."
     },
     {
      "vi": "Vận dụng λ = vT = v/f và I = E/(S·Δt) giải bài tập, có đơn vị; đề xuất được cách đo chu kì, bước sóng, tốc độ sóng.",
      "en": "Uses λ = vT = v/f and I = E/(SΔt) to solve problems with units; suggests how to measure the period, wavelength and wave speed."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: mechanical wave, medium, crest, trough, wavelength, wave speed, wave intensity, phase difference.",
      "en": "Uses the key words correctly: mechanical wave, medium, crest, trough, wavelength, wave speed, wave intensity, phase difference."
     },
     {
      "vi": "Đọc công thức “lambda equals v times T” và nêu định nghĩa bước sóng bằng tiếng Anh.",
      "en": "Reads “lambda equals v times T” and defines the wavelength in English."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Định nghĩa bước sóng bằng tiếng Anh.",
      "en": "Define the wavelength in English."
     },
     {
      "vi": "Sóng có tần số 50 Hz, tốc độ 20 m/s. Tính bước sóng. (Đáp số: 0,4 m)",
      "en": "A wave has a frequency of 50 Hz and a speed of 20 m/s. Find its wavelength. (Answer: 0.4 m)"
     },
     {
      "vi": "Khi sóng truyền qua, phao câu cá có trôi theo sóng không? Trả lời bằng một câu tiếng Anh.",
      "en": "When a wave passes, does a fishing float move along with it? Answer in one English sentence."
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
     "vi": "Gợi tò mò: sóng truyền đi nhưng phần tử không đi theo; dự đoán.",
     "en": "Spark curiosity: the wave travels but the particles stay; predict."
    },
    "noiDung": {
     "vi": "Video sóng trên lò xo ống; câu dự đoán.",
     "en": "Slinky video; prediction question."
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
     "vi": "Đo λ khi đổi f, v; đổi sóng ngang, sóng dọc.",
     "en": "Measure λ while changing f and v; switch between transverse and longitudinal."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-song-co; bảng số liệu.",
     "en": "Simulation vl11-song-co; data table."
    },
    "sanPham": {
     "vi": "Bảng f, v, λ.",
     "en": "A table of f, v, λ."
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
     "vi": "Vẽ λ theo 1/f, kiểm tra λ·f = v.",
     "en": "Plot λ against 1/f and check λ·f = v."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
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
     "vi": "Kiến thức: các đại lượng mô tả sóng",
     "en": "Explain: the quantities that describe a wave"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các đại lượng của sóng và v = λf song ngữ; giải ví dụ.",
     "en": "State the wave quantities and v = λf in both languages; solve an example."
    },
    "noiDung": {
     "vi": "λ: khoảng cách hai đỉnh liền kề; T = 1/f; v = λ/T = λf.",
     "en": "λ: distance between neighbouring crests; T = 1/f; v = λ/T = λf."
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
     "vi": "Phản biện lời giải AI nói tăng f làm sóng truyền nhanh hơn.",
     "en": "Question an AI claim that a higher f makes the wave travel faster."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đo.",
     "en": "The mistake shown with readings."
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
     "vi": "Luyện tập, vận dụng vào sóng biển, động đất; củng cố từ vựng.",
     "en": "Practise and apply to sea waves and earthquakes; review vocabulary."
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
    "vi": "Bài 8. Mô tả sóng",
    "en": "Lesson 8. Describing waves"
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
      "vi": "Sóng trên lò xo ống → đo bước sóng khi đổi tần số, tốc độ trên mô phỏng → tự rút ra v = λf → kiểm chứng, phản biện cùng AI",
      "en": "Waves on a slinky → measure wavelength while changing frequency and speed on the simulation → find v = λf yourself → check and question it with AI"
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
     "Good morning, class. When a stadium crowd does a Mexican wave, do the people travel around the stadium?",
     "Chào cả lớp. Khi khán giả trên sân làm sóng người, mọi người có chạy vòng quanh sân không?"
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
     "wave",
     "/weɪv/",
     "sóng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-song-co (sóng ngang hoặc dọc trên dây dài 60 cm; f 0,5–4 Hz, v 5–40 cm/s, A 0,5–2 cm; bảng f, v, λ, λ·f). Bài cũ (vl11-bai08) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** sóng cơ, sự lan truyền, đỉnh sóng, hõm sóng, biên độ, bước sóng, chu kì, tần số, tốc độ.",
       "en": "**Recognise** mechanical waves, propagation, crests, troughs, amplitude, wavelength, period, frequency and speed."
      },
      {
       "vi": "**Đo bước sóng trên mô phỏng** khi đổi tần số và tốc độ, xử lí bằng bảng tính.",
       "en": "**Measure wavelength on the simulation** while changing frequency and speed and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức v = λf = λ/T.",
       "en": "**State v = λf = λ/T in Vietnamese and in English**."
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
         "vi": "Xem sóng trên lò xo ống; dự đoán",
         "en": "Watch waves on a slinky; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo bước sóng trên mô phỏng",
         "en": "Measure wavelength on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: λ theo f",
         "en": "Spreadsheet: λ against f"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Các đại lượng của sóng song ngữ",
         "en": "Wave quantities in two languages"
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
         "vi": "Đề có lời giải trên trang, sóng biển, động đất",
         "en": "Practice test with solutions on the site, sea waves, earthquakes"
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
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp số liệu bước sóng, biên độ, tần số (từ mô phỏng, bảng đo) thành bảng có cấu trúc.",
         "en": "Organise data on wavelength, amplitude and frequency (from simulations and tables) into a structured table."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo nội dung số: vẽ đồ thị hình sin u – x trên bảng tính, sơ đồ sóng.",
         "en": "Create digital content: plot a sine u–x graph in a spreadsheet and draw a wave diagram."
        }
       ],
       [
        {
         "vi": "5.2.NC1c",
         "en": "5.2.NC1c"
        },
        {
         "vi": "Tuỳ chỉnh thông số trong phần mềm mô phỏng sóng (tần số, biên độ, độ căng) để thấy mối liên hệ giữa các đại lượng.",
         "en": "Adjust settings in a wave simulation (frequency, amplitude, tension) to see how the quantities are related."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ có thuật toán để tự xác định bước sóng, biên độ từ dữ liệu số; so sánh với đọc đồ thị thủ công.",
         "en": "Use a tool with an algorithm to find the wavelength and amplitude from data; compare it with reading the graph by hand."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống AI mô phỏng sóng: đầu vào (tần số, tốc độ) → mô hình toán học → hiển thị hình dạng sóng.",
         "en": "Describe a wave-simulating AI system: input (frequency, speed) → mathematical model → display of the wave shape."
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
         "vi": "wave",
         "en": "wave"
        },
        {
         "vi": "/weɪv/",
         "en": "/weɪv/"
        },
        {
         "vi": "sóng",
         "en": "sóng"
        }
       ],
       [
        {
         "vi": "mechanical wave",
         "en": "mechanical wave"
        },
        {
         "vi": "/məˈkænɪkl weɪv/",
         "en": "/məˈkænɪkl weɪv/"
        },
        {
         "vi": "sóng cơ",
         "en": "sóng cơ"
        }
       ],
       [
        {
         "vi": "medium",
         "en": "medium"
        },
        {
         "vi": "/ˈmiːdiəm/",
         "en": "/ˈmiːdiəm/"
        },
        {
         "vi": "môi trường",
         "en": "môi trường"
        }
       ],
       [
        {
         "vi": "propagation",
         "en": "propagation"
        },
        {
         "vi": "/ˌprɒpəˈɡeɪʃn/",
         "en": "/ˌprɒpəˈɡeɪʃn/"
        },
        {
         "vi": "lan truyền",
         "en": "lan truyền"
        }
       ],
       [
        {
         "vi": "crest",
         "en": "crest"
        },
        {
         "vi": "/krest/",
         "en": "/krest/"
        },
        {
         "vi": "đỉnh sóng",
         "en": "đỉnh sóng"
        }
       ],
       [
        {
         "vi": "trough",
         "en": "trough"
        },
        {
         "vi": "/trɒf/",
         "en": "/trɒf/"
        },
        {
         "vi": "hõm sóng (đáy sóng)",
         "en": "hõm sóng (đáy sóng)"
        }
       ],
       [
        {
         "vi": "wavelength (λ)",
         "en": "wavelength (λ)"
        },
        {
         "vi": "/ˈweɪvleŋθ/",
         "en": "/ˈweɪvleŋθ/"
        },
        {
         "vi": "bước sóng",
         "en": "bước sóng"
        }
       ],
       [
        {
         "vi": "period (T)",
         "en": "period (T)"
        },
        {
         "vi": "/ˈpɪəriəd/",
         "en": "/ˈpɪəriəd/"
        },
        {
         "vi": "chu kì",
         "en": "chu kì"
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
     "wave",
     "/weɪv/",
     "sóng"
    ],
    [
     "mechanical wave",
     "/məˈkænɪkl weɪv/",
     "sóng cơ"
    ],
    [
     "medium",
     "/ˈmiːdiəm/",
     "môi trường"
    ],
    [
     "propagation",
     "/ˌprɒpəˈɡeɪʃn/",
     "lan truyền"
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
    "vi": "Thí nghiệm thật: sóng trên lò xo ống",
    "en": "Real experiment: waves on a slinky"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Sóng dọc và sóng ngang trên lò xo ống",
       "en": "Longitudinal and transverse waves on a slinky"
      },
      "yt": "sRbSQ9wGA1I",
      "nguon": "YouTube – kênh Ed Reeves, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một đầu lò xo ống được rung lên xuống, rồi đẩy kéo dọc theo lò xo.",
        "en": "One end of a slinky is shaken side to side, then pushed and pulled along its length."
       },
       {
        "vi": "Một vòng lò xo được đánh dấu: nó có đi theo sóng không?",
        "en": "One coil is marked: does it travel with the wave?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vòng đánh dấu chỉ dao động tại chỗ, chứng tỏ sóng",
       "en": "The marked coil only oscillates in place, showing that a wave"
      },
      "chon": [
       {
        "vi": "truyền năng lượng chứ không truyền vật chất đi theo.",
        "en": "carries energy, not the material itself."
       },
       {
        "vi": "mang lò xo đi xa.",
        "en": "carries the slinky away."
       },
       {
        "vi": "không có năng lượng.",
        "en": "has no energy."
       },
       {
        "vi": "chỉ có ở lò xo.",
        "en": "only exists in slinkies."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các phần tử dao động quanh vị trí cân bằng; dạng sóng và năng lượng truyền đi.",
       "en": "Particles oscillate about their positions; the wave shape and energy move on."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the marked coil, not the wave.",
     "Nhìn vòng đánh dấu, đừng nhìn sóng."
    ]
   ],
   "meo": "Làm thật: thả nút chai vào chậu nước, gõ nhẹ mặt nước, nút chai chỉ nhấp nhô tại chỗ."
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
      "vi": "Rung đầu dây nhanh gấp đôi (tốc độ truyền không đổi) thì bước sóng",
      "en": "Shaking the end twice as fast (same wave speed), the wavelength"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. giảm một nửa.",
       "en": "B. halves."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Sóng cơ trên dây (mô phỏng của Góc Lý Tin)",
       "en": "Mechanical waves on a string (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-song-co.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; v = 20 cm/s, f = 1 Hz cho λ = 20 cm",
      "ds": [
       {
        "vi": "Chọn sóng ngang, v = 20 cm/s. Đổi f = 1; 2; 4 Hz, dừng hình và đo bước sóng λ (khoảng cách hai đỉnh liền kề).",
        "en": "Choose transverse, v = 20 cm/s. Try f = 1, 2, 4 Hz; freeze and measure λ (the distance between neighbouring crests)."
       },
       {
        "vi": "Giữ f = 1 Hz, đổi v = 40 cm/s.",
        "en": "Keep f = 1 Hz and set v = 40 cm/s."
       },
       {
        "vi": "Chuyển sang sóng dọc: chỗ nén và chỗ giãn nằm ở đâu?",
        "en": "Switch to longitudinal: where are the compressions and rarefactions?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Measure from one crest to the next.",
     "Đo từ đỉnh này đến đỉnh kế tiếp."
    ]
   ],
   "lenh": [
    [
     "Multiply the wavelength by the frequency.",
     "Nhân bước sóng với tần số."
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
        "vi": "v (cm/s)",
        "en": "v (cm/s)"
       },
       {
        "vi": "λ (cm)",
        "en": "λ (cm)"
       },
       {
        "vi": "λ·f (cm/s)",
        "en": "λ·f (cm/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "40",
         "en": "40"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Wavelength times frequency always gives the speed.",
     "Bước sóng nhân tần số luôn bằng tốc độ."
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
    "vi": "Đồ thị bằng bảng tính",
    "en": "Graph in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm cột T = 1/f và cột λ·f.",
       "en": "Add columns T = 1/f and λ·f."
      },
      {
       "vi": "Vẽ λ theo T với v = 20 cm/s, thêm đường xu hướng qua gốc.",
       "en": "Plot λ against T for v = 20 cm/s with a trendline through the origin."
      },
      {
       "vi": "Hệ số góc bằng đại lượng nào?",
       "en": "What quantity is the slope?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: λ tỉ lệ thuận với T, hệ số góc 20 cm/s = v; λ·f không đổi.",
      "en": "Sample result: λ is proportional to T with slope 20 cm/s = v; λ·f is constant."
     }
    }
   ],
   "giang": [
    [
     "The slope is the wave speed.",
     "Hệ số góc là tốc độ truyền sóng."
    ]
   ],
   "meo": "Năng lực số: biến đổi dữ liệu (f → 1/f), đường xu hướng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Các đại lượng mô tả sóng",
    "en": "Wave quantities"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sóng cơ là dao động cơ lan truyền trong môi trường; sóng truyền năng lượng, không truyền vật chất.",
       "en": "A mechanical wave is an oscillation spreading through a medium; it carries energy, not matter."
      },
      {
       "vi": "Biên độ A; chu kì T, tần số f = 1/T (bằng chu kì, tần số của nguồn); bước sóng λ: quãng đường sóng truyền trong một chu kì, bằng khoảng cách hai đỉnh liền kề.",
       "en": "Amplitude A; period T and frequency f = 1/T (the same as the source's); wavelength λ: the distance the wave travels in one period, equal to the gap between neighbouring crests."
      },
      {
       "vi": "Tốc độ truyền sóng v = λ/T = λf, do môi trường quyết định.",
       "en": "Wave speed v = λ/T = λf, set by the medium."
      }
     ]
    }
   ],
   "giang": [
    [
     "The speed depends on the medium, not on the source.",
     "Tốc độ phụ thuộc môi trường, không phụ thuộc nguồn."
    ]
   ],
   "lenh": [
    [
     "Point to a crest and a trough.",
     "Chỉ một đỉnh sóng và một hõm sóng."
    ]
   ],
   "tu": [
    [
     "wavelength",
     "/ˈweɪvleŋθ/",
     "bước sóng"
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
      "vi": "Người quan sát thấy một cái phao nhô lên 10 lần trong 18 s, khoảng cách giữa 3 đỉnh sóng liên tiếp là 12 m. Tìm tốc độ sóng biển.",
      "en": "An observer sees a buoy rise 10 times in 18 s, and 3 neighbouring crests span 12 m. Find the speed of the sea waves."
     }
    },
    {
     "ds": [
      {
       "vi": "10 lần nhô lên ứng với 9 chu kì: T = 18/9 = 2 s.",
       "en": "10 rises means 9 periods: T = 18/9 = 2 s."
      },
      {
       "vi": "3 đỉnh liên tiếp cách nhau 2λ: λ = 6 m.",
       "en": "3 neighbouring crests span 2λ: λ = 6 m."
      },
      {
       "vi": "v = λ/T = 3 m/s.",
       "en": "v = λ/T = 3 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Count the gaps, not the crests.",
     "Đếm khoảng cách, không đếm số đỉnh."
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
      "vi": "Câu hỏi: rung đầu dây nhanh hơn thì sóng truyền nhanh hơn không? Chatbot: “Có. v = λf, nên f gấp đôi thì v gấp đôi.”",
      "en": "Question: does shaking the string faster make the wave travel faster? A chatbot: “Yes. v = λf, so doubling f doubles v.”"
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
        "vi": "Tốc độ do môi trường quyết định; f gấp đôi thì λ giảm một nửa, v không đổi.",
        "en": "The speed is set by the medium; doubling f halves λ and v stays the same."
       },
       {
        "vi": "v tỉ lệ nghịch với f.",
        "en": "v is inversely proportional to f."
       },
       {
        "vi": "λ không đổi.",
        "en": "λ stays the same."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bảng số liệu: v = 20 cm/s ở cả 1, 2, 4 Hz.",
       "en": "The data table: v = 20 cm/s at 1, 2 and 4 Hz."
      }
     }
    }
   ],
   "giang": [
    [
     "A formula alone does not tell you what changes.",
     "Chỉ công thức thì chưa cho biết đại lượng nào thay đổi."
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
       "vi": "Sóng âm trong không khí có tốc độ 340 m/s, tần số 680 Hz. Bước sóng là",
       "en": "A sound wave in air has speed 340 m/s and frequency 680 Hz. Its wavelength is"
      },
      "chon": [
       {
        "vi": "0,5 m.",
        "en": "0.5 m."
       },
       {
        "vi": "2 m.",
        "en": "2 m."
       },
       {
        "vi": "231 200 m.",
        "en": "231,200 m."
       },
       {
        "vi": "0,05 m.",
        "en": "0.05 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ = v/f = 340/680 = 0,5 m.",
       "en": "λ = v/f = 340/680 = 0.5 m."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 8 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 8 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sóng quanh ta",
    "en": "Waves around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sóng biển đưa năng lượng gió từ ngoài khơi vào bờ.",
       "en": "Sea waves carry wind energy from the open sea to the shore."
      },
      {
       "vi": "Động đất tạo sóng dọc (sóng P) truyền nhanh và sóng ngang (sóng S) truyền chậm hơn; trạm đo dựa vào chênh lệch thời gian để tính khoảng cách tâm chấn.",
       "en": "Earthquakes make longitudinal P-waves that arrive first and slower transverse S-waves; stations use the time gap to work out the distance to the epicentre."
      },
      {
       "vi": "Sóng người trên khán đài: người chỉ đứng lên ngồi xuống, sóng chạy quanh sân.",
       "en": "A stadium wave: people only stand and sit, but the wave runs round the stadium."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao trạm đo động đất nhận sóng P trước sóng S?",
      "en": "Discuss: why do seismic stations receive P-waves before S-waves?"
     }
    }
   ],
   "giang": [
    [
     "The wave moves on; the people stay in their seats.",
     "Sóng đi tiếp, còn người vẫn ngồi tại chỗ."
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
        "wave",
        "sóng"
       ],
       [
        "mechanical wave",
        "sóng cơ"
       ],
       [
        "medium",
        "môi trường"
       ],
       [
        "propagation",
        "lan truyền"
       ],
       [
        "crest",
        "đỉnh sóng"
       ],
       [
        "trough",
        "hõm sóng (đáy sóng)"
       ],
       [
        "wavelength (λ)",
        "bước sóng"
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
       "vi": "Viết công thức liên hệ v, λ, f, đọc bằng tiếng Anh.",
       "en": "Write the relation between v, λ and f and read it in English."
      },
      {
       "vi": "Sóng truyền năng lượng hay vật chất?",
       "en": "Does a wave carry energy or matter?"
      },
      {
       "vi": "v = 2 m/s, f = 4 Hz. Tính λ.",
       "en": "v = 2 m/s, f = 4 Hz. Find λ."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: λ = 0,5 m.",
      "en": "Answer to question 3: λ = 0.5 m."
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
      "vi": "Bài sau: sóng ngang, sóng dọc, sự truyền năng lượng của sóng. Về nhà làm đề tự luyện Bài 8 trên Góc Lý Tin.",
      "en": "Next lesson: transverse and longitudinal waves. At home, do the Lesson 8 practice test on Góc Lý Tin."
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
