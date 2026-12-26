/* Bài giảng song ngữ – Bài 6. Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai06.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: f₀ = 1 Hz; A = A₀·k/√((k − mω²)² + (bω)²), A₀ = 1 cm, k = 4π² N/m. b = 0,6 kg/s: f = 0,6 → 1,56 cm; 0,8 → 2,72; 1,0 → 10,5; 1,2 → 2,20; 1,5 → 0,79 cm. b = 1,5: f = 1,0 → 4,19 cm. b = 3,0: f = 1,0 → 2,09 cm (cực đại hơi lệch về 0,95 Hz, 2,16 cm). AI sai: lực cản càng lớn thì cộng hưởng càng mạnh.
   Bài cũ vl11-bai06 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai06-moi",
 "tomTat": "../#/bai/bai-6-dao-dong-tat-dan-dao-dong-cuong-buc-hien-tuong-cong-huong",
 "tieuDe": {
  "vi": "Bài 6. Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng (khung Góc Lý Tin)",
  "en": "Lesson 6. Damped oscillation. Forced oscillation. Resonance (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 6–7 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một sợi dây căng ngang buộc 3–4 con lắc dài ngắn khác nhau, một con lắc nặng làm con lắc kích thích (con lắc Barton tự làm).",
     "en": "A string stretched across with 3–4 pendulums of different lengths and one heavy driver pendulum (a home-made Barton's pendulum)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – theo gợi ý dự án của tài liệu, nhóm trình bày 3 phút bằng tiếng Anh về một ví dụ cộng hưởng (toà nhà khi động đất, máy giặt lúc vắt, cốc thuỷ tinh vỡ) kèm đồ thị li độ – thời gian của dao động tự do và tắt dần, đồ thị cộng hưởng khi lực cản tăng. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – following the project idea in the guide, each group gives a 3-minute English talk on one example of resonance (a building in an earthquake, a washing machine at spin-up, a wine glass breaking) with displacement–time graphs of free and damped oscillations and the resonance curve for more damping. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 6 – Damped and forced oscillations. Resonance, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất (bảng của Bộ có 6 từ).",
   "tuVung": [
    {
     "tu": "damped oscillation",
     "am": "/dæmpt ˌɒsɪˈleɪʃn/",
     "nghia": "dao động tắt dần",
     "cau": "The swinging pendulum eventually stops because it undergoes damped oscillation."
    },
    {
     "tu": "forced oscillation",
     "am": "/fɔːst ˌɒsɪˈleɪʃn/",
     "nghia": "dao động cưỡng bức",
     "cau": "A forced oscillation is maintained by a continuously applied external periodic force."
    },
    {
     "tu": "driving force",
     "am": "/ˈdraɪvɪŋ fɔːs/",
     "nghia": "lực cưỡng bức",
     "cau": "The driving force is an external periodic force that causes or maintains a forced oscillation."
    },
    {
     "tu": "driving frequency",
     "am": "/ˈdraɪvɪŋ ˈfriːkwənsi/",
     "nghia": "tần số của lực cưỡng bức",
     "cau": "The driving frequency is the frequency of the external periodic force acting on an oscillating system."
    },
    {
     "tu": "natural frequency",
     "am": "/ˈnætʃrəl ˈfriːkwənsi/",
     "nghia": "tần số riêng của hệ",
     "cau": "The natural frequency of an object is the frequency at which it oscillates freely after being disturbed."
    },
    {
     "tu": "resonance",
     "am": "/ˈrezənəns/",
     "nghia": "cộng hưởng",
     "cau": "Resonance occurs when the driving frequency equals the natural frequency, so the amplitude of the forced oscillation is a maximum."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, phân loại dao động",
       "en": "Defining and classifying oscillations"
      },
      "mau": [
       "An oscillation whose amplitude gradually decreases with time is called a damped oscillation.",
       "This is a forced oscillation because a periodic external force acts on the system."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguyên nhân – kết quả",
       "en": "Giving causes and effects"
      },
      "mau": [
       "The amplitude decreases because friction and air resistance turn mechanical energy into thermal energy.",
       "If the driving frequency equals the natural frequency, the amplitude becomes a maximum."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, mô tả đồ thị",
       "en": "Comparing and describing graphs"
      },
      "mau": [
       "The smaller the damping, the sharper the resonance curve.",
       "As the driving frequency approaches the natural frequency, the amplitude increases."
      ]
     },
     {
      "chucNang": {
       "vi": "Đánh giá lợi – hại",
       "en": "Evaluating advantages and disadvantages"
      },
      "mau": [
       "Resonance is useful in a guitar body because it makes the sound louder.",
       "Resonance is harmful for bridges because they may vibrate strongly and collapse."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi mô tả xích đu và con lắc tắt dần, dự đoán con lắc nào dao động mạnh nhất, đọc đồ thị cộng hưởng, phân loại ví dụ có lợi – có hại trên Padlet, tranh luận về AI dừng hệ thống, giải bài toán con lắc trong toa tàu và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe a swing and a damped pendulum, predict which pendulum swings most, read the resonance curve, sort useful and harmful examples on Padlet, debate letting AI stop a system, solve the train pendulum problem and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Dao động tự do, dao động tắt dần (nguyên nhân, ứng dụng giảm xóc); dao động cưỡng bức (tần số bằng tần số lực cưỡng bức, biên độ phụ thuộc F₀, lực cản, |f − f₀|); cộng hưởng (f = f₀, A cực đại, đồ thị, giải thích, lợi – hại).",
     "en": "Free oscillation, damped oscillation (causes, shock absorbers); forced oscillation (frequency equals the driving frequency; amplitude depends on F₀, damping and |f − f₀|); resonance (f = f₀, maximum amplitude, the curve, the explanation, useful and harmful effects)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc đồ thị cộng hưởng, giải thích hiện tượng và đánh giá lợi – hại khi làm việc nhóm, báo cáo và chơi trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe experiments, read the resonance curve, explain phenomena and evaluate advantages and disadvantages in group work, reports and games."
    },
    "cognition": {
     "vi": "Quan sát – dự đoán – kiểm chứng (thí nghiệm con lắc Đ); giải thích bằng năng lượng (vì sao tắt dần, vì sao cộng hưởng); phân tích đồ thị theo lực cản; đánh giá lợi – hại và vai trò, giới hạn của AI giám sát rung.",
     "en": "Observe – predict – test (the driver pendulum experiment); explain with energy (why oscillations die away, why resonance happens); analyse the curve for different damping; evaluate useful and harmful effects and the role and limits of AI vibration monitoring."
    },
    "culture": {
     "vi": "Xích đu ở sân nhà, giảm xóc xe máy trên đường đất; gánh nước bằng đòn gánh; đàn ghi-ta, đàn bầu; cầu Fontanka (Nga), cầu Tacoma (Mỹ); cầu và nhà cao tầng ở Phú Quốc trước gió mùa.",
     "en": "A swing in the yard, motorbike shock absorbers on dirt roads; carrying water on a shoulder pole; the guitar and the Vietnamese monochord; the Fontanka bridge (Russia), the Tacoma Narrows Bridge (USA); bridges and tall buildings in Phu Quoc in the monsoon wind."
    }
   },
   "phieu": {
    "tomTat": [
     "An oscillation whose amplitude gradually decreases with time is called a damped oscillation.",
     "Damped oscillations are caused by friction and resistive forces from the surrounding environment.",
     "An oscillation that occurs under the action of a periodic external driving force is called a forced oscillation. A forced oscillation has a constant amplitude and a frequency equal to the driving frequency (in the steady state). Resonance occurs when the driving frequency equals the natural frequency of the system; the amplitude of the forced oscillation is then a maximum."
    ],
    "viDu": {
     "de": "Give an example of a situation where resonance is useful and a second example when resonance is a problem. In each example, state what the oscillating system is, what forces it to resonate and explain why it is useful or is a problem.",
     "buoc": [
      "Step 1 – Choose the examples and name the oscillating systems: (a) a microwave oven – the oscillating system is the water molecules in the food; (b) a building in an earthquake – the oscillating system is the building.",
      "Step 2 – Name what forces each system to resonate: (a) the microwaves force the water molecules to oscillate; (b) the seismic waves force the building to oscillate.",
      "Step 3 – Explain: (a) useful – the oscillations increase the molecules' kinetic energy through collisions, so electromagnetic energy becomes thermal energy and the food is heated quickly; (b) a problem – if the frequency of the seismic waves is close to the natural frequency of the building, the amplitude becomes very large and the building may be damaged."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In the steady state, the frequency of a forced oscillation is equal to",
      "chon": [
       "the natural frequency of the system.",
       "the frequency of the driving force.",
       "half the driving frequency.",
       "zero."
      ],
      "dung": 1,
      "dap": "B. A forced oscillation has the same frequency as the driving force."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "damped oscillation",
        "dao động tắt dần"
       ],
       [
        "driving force",
        "lực cưỡng bức"
       ],
       [
        "natural frequency",
        "tần số riêng của hệ"
       ],
       [
        "resonance",
        "cộng hưởng"
       ]
      ],
      "dap": "1 – dao động tắt dần; 2 – lực cưỡng bức; 3 – tần số riêng của hệ; 4 – cộng hưởng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Resonance occurs when the ______ frequency equals the ______ frequency of the system; the amplitude is then a ______.",
      "dap": "driving; natural; maximum."
     },
     {
      "loai": "dungSai",
      "de": "A spring–mass system has a natural frequency of 4.5 Hz. A periodic force of constant amplitude drives it, and the driving frequency is slowly increased from 2.0 Hz to 7.0 Hz.",
      "y": [
       {
        "en": "The amplitude is largest when the driving frequency is about 4.5 Hz.",
        "dung": true
       },
       {
        "en": "At 6.0 Hz, the system oscillates with a frequency of 4.5 Hz.",
        "dung": false
       },
       {
        "en": "Above 4.5 Hz, the amplitude decreases as the driving frequency increases.",
        "dung": true
       },
       {
        "en": "With heavier damping, the peak of the resonance curve becomes higher and sharper.",
        "dung": false
       }
      ],
      "dap": "a True: resonance, f = f₀ = 4.5 Hz. b False: in the steady state it oscillates at the driving frequency, 6.0 Hz. c True: |f − f₀| grows, so the amplitude falls. d False: heavier damping gives a lower, flatter peak."
     },
     {
      "loai": "tinh",
      "de": "A damped pendulum loses 3% of its amplitude in each cycle. What fraction of its energy is lost in one oscillation?",
      "dap": "W ∝ A². A' = 0.97A → W'/W = 0.97² = 0.9409. Energy lost: 1 − 0.9409 = 0.0591 ≈ 6% per oscillation."
     },
     {
      "loai": "tinh",
      "de": "A pendulum 44 cm long hangs from the ceiling of a train carriage. It gets a jolt each time the wheels pass a joint between two rails, 12.5 m apart. At what speed does the pendulum swing most strongly? Take g = 9.8 m/s².",
      "dap": "T = 2π√(l/g) = 2π√(0.44/9.8) ≈ 1.33 s. Resonance when the time between jolts equals T: v = 12.5/1.33 ≈ 9.4 m/s ≈ 34 km/h."
     },
     {
      "loai": "giaiThich",
      "de": "A pendulum is displaced from its equilibrium position and released. Its amplitude decreases steadily until it comes to rest. (a) Explain why the amplitude decreases. (b) What happens to its total mechanical energy, and into what form is it transformed?",
      "dap": "(a) Friction at the pivot and air resistance act on the pendulum and do negative work. (b) The total mechanical energy decreases; it is gradually transformed into thermal energy (internal energy of the pendulum, the pivot and the air), so the amplitude falls to zero."
     },
     {
      "loai": "giaiThich",
      "de": "Three identical spring–mass systems have negligible, light and heavy damping. Compare how fast each loses energy and give one practical use of heavy damping.",
      "dap": "Negligible damping: almost no energy lost, the amplitude stays nearly constant. Light damping: energy is lost slowly, the amplitude falls gradually. Heavy damping: energy is lost quickly, the oscillation dies away after very few swings. Use: shock absorbers in motorbikes and cars (also automatic door closers)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 6, Lesson 6, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu (lò vi sóng – toà nhà khi động đất) và ý của câu 2, 3, 4; câu yêu cầu phác đồ thị viết thành câu đúng/sai và câu so sánh để làm trên phiếu in; thêm câu chọn, nối cột, điền khuyết và 2 câu tính theo câu hỏi 2, 3 cuối bài SGK (đáp số đã tính lại: ≈ 6%; ≈ 9,4 m/s). Tài liệu không có số liệu sai cần sửa."
   },
   "docCongThuc": [
    [
     "f = f₀",
     "f equals f nought",
     "The condition for resonance: the driving frequency equals the natural frequency."
    ],
    [
     "F = F₀ cos(2πft)",
     "F equals F nought cos two pi f t",
     "A periodic driving force with amplitude F₀ and frequency f (ω = 2πf)."
    ],
    [
     "W ∝ A²",
     "W is proportional to A squared",
     "The energy of an oscillation is proportional to the square of its amplitude."
    ],
    [
     "ΔW/W = 1 − (A'/A)²",
     "delta W over W equals one minus A prime over A, all squared",
     "The fraction of energy lost when the amplitude falls from A to A'."
    ],
    [
     "T = 2π√(l/g)",
     "T equals two pi root l over g",
     "The period of a simple pendulum."
    ],
    [
     "f₀ = (1/2π)√(k/m)",
     "f nought equals one over two pi, root k over m",
     "The natural frequency of a spring–mass system."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được dao động tắt dần là gì, nguyên nhân (ma sát, lực cản) và ứng dụng (giảm xóc).",
      "en": "States what a damped oscillation is, its causes (friction, resistance) and an application (shock absorbers)."
     },
     {
      "vi": "Nêu được đặc điểm của dao động cưỡng bức: tần số bằng tần số lực cưỡng bức; biên độ không đổi, phụ thuộc F₀, lực cản và |f − f₀|.",
      "en": "States the features of a forced oscillation: frequency equal to the driving frequency; constant amplitude depending on F₀, damping and |f − f₀|."
     },
     {
      "vi": "Nêu được hiện tượng cộng hưởng, điều kiện f = f₀, giải thích bằng năng lượng; lấy được ví dụ có lợi, có hại; giải được bài tập đơn giản (năng lượng mất, tốc độ gây cộng hưởng).",
      "en": "Describes resonance, the condition f = f₀ and the energy explanation; gives useful and harmful examples; solves simple problems (energy lost, the speed that causes resonance)."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: damped oscillation, forced oscillation, driving force, driving frequency, natural frequency, resonance.",
      "en": "Uses the key words correctly: damped oscillation, forced oscillation, driving force, driving frequency, natural frequency, resonance."
     },
     {
      "vi": "Đọc được “f equals f nought”; nói được câu nguyên nhân – kết quả với because, if…then; so sánh với the smaller…, the sharper….",
      "en": "Reads “f equals f nought”; makes cause–effect sentences with because and if…then; compares with “the smaller…, the sharper…”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết bằng tiếng Anh điều kiện xảy ra cộng hưởng.",
      "en": "Write the condition for resonance in English."
     },
     {
      "vi": "Một con lắc có biên độ giảm 1% sau mỗi chu kì. Năng lượng mất đi sau mỗi chu kì khoảng bao nhiêu phần trăm? (Đáp số: 1 − 0,99² ≈ 2%)",
      "en": "A pendulum loses 1% of its amplitude in each cycle. About what percentage of its energy is lost per cycle? (Answer: 1 − 0.99² ≈ 2%)"
     },
     {
      "vi": "Nêu một ví dụ cộng hưởng có lợi và một ví dụ có hại.",
      "en": "Give one useful and one harmful example of resonance."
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
     "vi": "Gợi tò mò về cộng hưởng; dự đoán.",
     "en": "Spark curiosity about resonance; predict."
    },
    "noiDung": {
     "vi": "Video con lắc Barton; câu dự đoán.",
     "en": "Barton's pendulum video; prediction question."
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
     "vi": "Tắt lực cưỡng bức, quan sát tắt dần; bật lực cưỡng bức, đo A theo f với hai giá trị b.",
     "en": "With no driving, watch the damping; then drive it and measure A against f for two values of b."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-cong-huong; bảng số liệu.",
     "en": "Simulation vl11-cong-huong; data table."
    },
    "sanPham": {
     "vi": "Bảng b, f, A.",
     "en": "A table of b, f, A."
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
     "vi": "Vẽ A theo f cho hai giá trị b, tìm tần số cộng hưởng.",
     "en": "Plot A against f for two values of b and find the resonant frequency."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ đường.",
     "en": "Spreadsheet, line chart."
    },
    "sanPham": {
     "vi": "Hai đường cộng hưởng và kết luận.",
     "en": "Two resonance curves and conclusion."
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
     "vi": "Kiến thức: dao động tắt dần, dao động cưỡng bức và cộng hưởng",
     "en": "Explain: damped and forced oscillations and resonance"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ba loại dao động và điều kiện cộng hưởng song ngữ.",
     "en": "State the three kinds of oscillation and the condition for resonance in both languages."
    },
    "noiDung": {
     "vi": "Tắt dần do lực cản; cưỡng bức có tần số bằng tần số lực; cộng hưởng khi f = f₀.",
     "en": "Damping comes from resistance; forced oscillation follows the driving frequency; resonance when f = f₀."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
     "vi": "Phản biện lời giải AI nói lực cản lớn làm cộng hưởng mạnh hơn.",
     "en": "Question an AI claim that more damping gives stronger resonance."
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
     "vi": "Luyện tập, vận dụng vào cầu, giảm xóc, lò vi sóng; củng cố từ vựng.",
     "en": "Practise and apply to bridges, shock absorbers, microwave ovens; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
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
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 6. Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng",
    "en": "Lesson 6. Damped oscillation. Forced oscillation. Resonance"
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
      "vi": "Con lắc Barton: chỉ con lắc cùng chiều dài dao động mạnh → đo biên độ theo tần số trên mô phỏng → tự vẽ đường cộng hưởng → kiểm chứng, phản biện cùng AI",
      "en": "Barton's pendulums: only the one of matching length swings strongly → measure amplitude against frequency on the simulation → plot the resonance curve yourself → check and question it with AI"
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
     "Good morning, class. Why should a group not march in step across a suspension bridge?",
     "Chào cả lớp. Vì sao đoàn người đi qua cầu treo không nên bước đều theo nhịp?"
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
     "damped oscillation",
     "/dæmpt ˌɒsɪˈleɪʃn/",
     "dao động tắt dần"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-cong-huong (con lắc lò xo m = 1 kg, tần số riêng f₀ = 1 Hz; giá treo rung biên độ 1 cm; f 0,2–2 Hz, b 0,2–3 kg/s; bảng b, f, A). Bài cũ (vl11-bai06) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** dao động tắt dần, dao động cưỡng bức, hiện tượng cộng hưởng.",
       "en": "**Recognise** damped oscillation, forced oscillation and resonance."
      },
      {
       "vi": "**Đo biên độ dao động cưỡng bức theo tần số trên mô phỏng**, vẽ đường cộng hưởng bằng bảng tính.",
       "en": "**Measure forced amplitude against frequency on the simulation** and plot the resonance curve in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** điều kiện cộng hưởng và ảnh hưởng của lực cản.",
       "en": "**State the condition for resonance and the effect of damping in Vietnamese and in English**."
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
         "vi": "Xem con lắc Barton; dự đoán",
         "en": "Watch Barton's pendulums; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo biên độ theo tần số",
         "en": "Measure amplitude against frequency"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đường cộng hưởng",
         "en": "Spreadsheet: resonance curve"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tắt dần, cưỡng bức, cộng hưởng song ngữ",
         "en": "Damped, forced, resonance in two languages"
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
         "vi": "Đề có lời giải trên trang, cầu, giảm xóc",
         "en": "Practice test with solutions on the site, bridges, shock absorbers"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm trên môi trường số video, hình ảnh về dao động tắt dần (bộ giảm xóc) và ví dụ cộng hưởng trong đời sống, kĩ thuật.",
         "en": "Search online for videos and pictures of damped oscillations (shock absorbers) and examples of resonance in life and technology."
        }
       ],
       [
        {
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu từ mô phỏng, video để kiểm tra điều kiện xảy ra cộng hưởng và sự thay đổi biên độ theo tần số lực cưỡng bức.",
         "en": "Evaluate data from simulations and videos to check the condition for resonance and how the amplitude changes with the driving frequency."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Dùng Padlet, Google Docs để cả nhóm thảo luận, đánh giá mặt lợi và hại của cộng hưởng.",
         "en": "Use Padlet or Google Docs so the group can discuss and judge the useful and harmful sides of resonance."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số thiết kế mô hình minh hoạ hoặc báo cáo đa phương tiện giải thích dao động cưỡng bức và cách kiểm soát cộng hưởng.",
         "en": "Use digital tools to make a model or a multimedia report that explains forced oscillation and how to control resonance."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích vai trò của AI trong hệ thống cảnh báo sớm cộng hưởng ở cầu, toà nhà; giải pháp bền vững cho hạ tầng giao thông.",
         "en": "Analyse the role of AI in early-warning systems for resonance in bridges and buildings; sustainable solutions for transport infrastructure."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá rủi ro pháp lí, đạo đức khi để AI toàn quyền quyết định dừng hệ thống công nghiệp khi có dấu hiệu cộng hưởng.",
         "en": "Evaluate the legal and ethical risks of letting AI alone decide to stop industrial systems when resonance appears."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Nêu ý tưởng đưa dữ liệu thực nghiệm về dao động tắt dần vào mô hình AI có sẵn để dự báo tuổi thọ bộ giảm xóc.",
         "en": "Suggest feeding experimental damping data into an existing AI model to predict how long a shock absorber will last."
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
         "vi": "damped oscillation",
         "en": "damped oscillation"
        },
        {
         "vi": "/dæmpt ˌɒsɪˈleɪʃn/",
         "en": "/dæmpt ˌɒsɪˈleɪʃn/"
        },
        {
         "vi": "dao động tắt dần",
         "en": "dao động tắt dần"
        }
       ],
       [
        {
         "vi": "forced oscillation",
         "en": "forced oscillation"
        },
        {
         "vi": "/fɔːst ˌɒsɪˈleɪʃn/",
         "en": "/fɔːst ˌɒsɪˈleɪʃn/"
        },
        {
         "vi": "dao động cưỡng bức",
         "en": "dao động cưỡng bức"
        }
       ],
       [
        {
         "vi": "driving force",
         "en": "driving force"
        },
        {
         "vi": "/ˈdraɪvɪŋ fɔːs/",
         "en": "/ˈdraɪvɪŋ fɔːs/"
        },
        {
         "vi": "lực cưỡng bức",
         "en": "lực cưỡng bức"
        }
       ],
       [
        {
         "vi": "driving frequency",
         "en": "driving frequency"
        },
        {
         "vi": "/ˈdraɪvɪŋ ˈfriːkwənsi/",
         "en": "/ˈdraɪvɪŋ ˈfriːkwənsi/"
        },
        {
         "vi": "tần số của lực cưỡng bức",
         "en": "tần số của lực cưỡng bức"
        }
       ],
       [
        {
         "vi": "natural frequency",
         "en": "natural frequency"
        },
        {
         "vi": "/ˈnætʃrəl ˈfriːkwənsi/",
         "en": "/ˈnætʃrəl ˈfriːkwənsi/"
        },
        {
         "vi": "tần số riêng của hệ",
         "en": "tần số riêng của hệ"
        }
       ],
       [
        {
         "vi": "resonance",
         "en": "resonance"
        },
        {
         "vi": "/ˈrezənəns/",
         "en": "/ˈrezənəns/"
        },
        {
         "vi": "cộng hưởng",
         "en": "cộng hưởng"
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
     "damped oscillation",
     "/dæmpt ˌɒsɪˈleɪʃn/",
     "dao động tắt dần"
    ],
    [
     "forced oscillation",
     "/fɔːst ˌɒsɪˈleɪʃn/",
     "dao động cưỡng bức"
    ],
    [
     "driving force",
     "/ˈdraɪvɪŋ fɔːs/",
     "lực cưỡng bức"
    ],
    [
     "driving frequency",
     "/ˈdraɪvɪŋ ˈfriːkwənsi/",
     "tần số của lực cưỡng bức"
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
    "vi": "Thí nghiệm thật: con lắc Barton",
    "en": "Real experiment: Barton's pendulums"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Con lắc Barton – cộng hưởng của các con lắc",
       "en": "Driven mechanical resonance: Barton's pendula"
      },
      "yt": "EyUxpkdAt00",
      "nguon": "YouTube – kênh Viranga Perera, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một con lắc nặng được kéo ra rồi thả, làm rung sợi dây treo nhiều con lắc nhẹ dài ngắn khác nhau.",
        "en": "A heavy pendulum is released and shakes a string holding many light pendulums of different lengths."
       },
       {
        "vi": "Con lắc nhẹ nào dao động mạnh nhất?",
        "en": "Which light pendulum swings most?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Con lắc dao động mạnh nhất là con lắc",
       "en": "The pendulum that swings most is the one"
      },
      "chon": [
       {
        "vi": "có chiều dài bằng con lắc kích thích.",
        "en": "with the same length as the driver."
       },
       {
        "vi": "ngắn nhất.",
        "en": "that is shortest."
       },
       {
        "vi": "dài nhất.",
        "en": "that is longest."
       },
       {
        "vi": "nặng nhất.",
        "en": "that is heaviest."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cùng chiều dài thì cùng tần số riêng, bằng tần số của lực kích thích: đó là cộng hưởng.",
       "en": "Same length means the same natural frequency as the driver: that is resonance."
      }
     }
    }
   ],
   "giang": [
    [
     "Which pendulum swings the most?",
     "Con lắc nào dao động mạnh nhất?"
    ]
   ],
   "meo": "Làm thật: con lắc Barton tự làm bằng dây và đai ốc, 5 phút là xong."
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
      "vi": "Tăng lực cản (ví dụ nhúng con lắc vào dầu) thì khi cộng hưởng, biên độ sẽ",
      "en": "If we increase damping (for example, swing the pendulum in oil), at resonance the amplitude will"
     }
    },
    {
     "ds": [
      {
       "vi": "A. lớn hơn.",
       "en": "A. be larger."
      },
      {
       "vi": "B. nhỏ hơn.",
       "en": "B. be smaller."
      },
      {
       "vi": "C. không đổi.",
       "en": "C. stay the same."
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
    "vi": "Đo biên độ theo tần số",
    "en": "Measure amplitude against frequency"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Dao động cưỡng bức và cộng hưởng (mô phỏng của Góc Lý Tin)",
       "en": "Forced oscillation and resonance (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-cong-huong.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; tần số riêng 1 Hz; b = 0,6 kg/s, f = 1,0 Hz cho A ≈ 10,5 cm",
      "ds": [
       {
        "vi": "Tắt lực cưỡng bức, kéo con lắc rồi thả: biên độ thay đổi thế nào?",
        "en": "Turn the driving off, pull and release: how does the amplitude change?"
       },
       {
        "vi": "Bật lực cưỡng bức, b = 0,6 kg/s. Đặt f = 0,6; 0,8; 1,0; 1,2; 1,5 Hz, chờ ổn định rồi ghi A.",
        "en": "Turn the driving on, b = 0.6 kg/s. Set f = 0.6, 0.8, 1.0, 1.2, 1.5 Hz, wait until steady and record A."
       },
       {
        "vi": "Lặp lại với b = 1,5 kg/s.",
        "en": "Repeat with b = 1.5 kg/s."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Wait until the amplitude is steady before you read it.",
     "Chờ biên độ ổn định rồi mới đọc."
    ]
   ],
   "lenh": [
    [
     "Find the frequency with the largest amplitude.",
     "Tìm tần số cho biên độ lớn nhất."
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
        "vi": "A khi b = 0,6 kg/s (cm)",
        "en": "A at b = 0.6 kg/s (cm)"
       },
       {
        "vi": "A khi b = 1,5 kg/s (cm)",
        "en": "A at b = 1.5 kg/s (cm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,6",
         "en": "0.6"
        },
        {
         "vi": "1,6",
         "en": "1.6"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        }
       ],
       [
        {
         "vi": "0,8",
         "en": "0.8"
        },
        {
         "vi": "2,7",
         "en": "2.7"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        }
       ],
       [
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "10,5",
         "en": "10.5"
        },
        {
         "vi": "4,2",
         "en": "4.2"
        }
       ],
       [
        {
         "vi": "1,2",
         "en": "1.2"
        },
        {
         "vi": "2,2",
         "en": "2.2"
        },
        {
         "vi": "1,9",
         "en": "1.9"
        }
       ],
       [
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "0,8",
         "en": "0.8"
        },
        {
         "vi": "0,8",
         "en": "0.8"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The amplitude peaks at one hertz.",
     "Biên độ lớn nhất ở 1 Hz."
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
    "vi": "Đường cộng hưởng bằng bảng tính",
    "en": "Resonance curves in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập ba cột f, A₁ (b = 0,6), A₂ (b = 1,5).",
       "en": "Enter three columns: f, A₁ (b = 0.6), A₂ (b = 1.5)."
      },
      {
       "vi": "Vẽ hai đường A theo f trên cùng một biểu đồ.",
       "en": "Plot both curves of A against f on one chart."
      },
      {
       "vi": "So độ cao và độ nhọn của hai đỉnh; tần số đỉnh có trùng tần số riêng không?",
       "en": "Compare the height and sharpness of the two peaks; is the peak at the natural frequency?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: cả hai đỉnh ở gần 1 Hz; lực cản nhỏ cho đỉnh cao và nhọn, lực cản lớn cho đỉnh thấp và tù.",
      "en": "Sample result: both peaks are near 1 Hz; low damping gives a tall sharp peak, high damping a low broad one."
     }
    }
   ],
   "giang": [
    [
     "Less damping gives a sharper peak.",
     "Lực cản nhỏ cho đỉnh nhọn hơn."
    ]
   ],
   "meo": "Năng lực số: nhập số liệu, biểu đồ nhiều chuỗi."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ba loại dao động",
    "en": "Three kinds of oscillation"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dao động tắt dần: biên độ giảm dần theo thời gian do lực cản; cơ năng chuyển thành nhiệt.",
       "en": "Damped oscillation: the amplitude falls over time because of resistance; mechanical energy turns into heat."
      },
      {
       "vi": "Dao động cưỡng bức: dao động dưới tác dụng của ngoại lực tuần hoàn; khi ổn định, tần số bằng tần số của lực cưỡng bức.",
       "en": "Forced oscillation: driven by a periodic external force; once steady, it has the driving frequency."
      },
      {
       "vi": "Cộng hưởng: biên độ dao động cưỡng bức lớn nhất khi tần số lực cưỡng bức bằng tần số riêng của hệ (f = f₀). Lực cản càng nhỏ, cộng hưởng càng rõ.",
       "en": "Resonance: the forced amplitude is largest when the driving frequency equals the natural frequency (f = f₀). The smaller the damping, the stronger the resonance."
      }
     ]
    }
   ],
   "giang": [
    [
     "Resonance happens when the driving frequency matches the natural frequency.",
     "Cộng hưởng xảy ra khi tần số lực cưỡng bức bằng tần số riêng."
    ]
   ],
   "lenh": [
    [
     "Give one example of each kind.",
     "Cho một ví dụ mỗi loại."
    ]
   ],
   "tu": [
    [
     "natural frequency",
     "/ˈnætʃrəl ˈfriːkwənsi/",
     "tần số riêng"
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
      "vi": "Một người xách xô nước, bước đi mỗi bước 0,5 s. Nước trong xô dao động với chu kì riêng 0,5 s. Nước có sóng sánh mạnh không? Vì sao?",
      "en": "A person carries a bucket of water, taking one step every 0.5 s. The water has a natural period of 0.5 s. Does it slosh a lot? Why?"
     }
    },
    {
     "ds": [
      {
       "vi": "Tần số bước chân f = 1/0,5 = 2 Hz; tần số riêng của nước f₀ = 2 Hz.",
       "en": "Step frequency f = 1/0.5 = 2 Hz; the water's natural frequency f₀ = 2 Hz."
      },
      {
       "vi": "f = f₀ nên xảy ra cộng hưởng: nước sóng sánh mạnh, dễ đổ ra ngoài.",
       "en": "f = f₀, so resonance happens: the water sloshes strongly and may spill."
      },
      {
       "vi": "Cách tránh: đổi nhịp bước.",
       "en": "To avoid it: change your stepping rhythm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Compare the two frequencies first.",
     "So hai tần số trước."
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
      "vi": "Câu hỏi: lực cản ảnh hưởng thế nào đến cộng hưởng? Chatbot: “Lực cản càng lớn thì hệ nhận càng nhiều năng lượng, nên biên độ cộng hưởng càng lớn.”",
      "en": "Question: how does damping affect resonance? A chatbot: “The more damping, the more energy the system takes in, so the resonant amplitude is larger.”"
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
        "vi": "Ngược lại: lực cản làm mất năng lượng, lực cản càng lớn thì biên độ cộng hưởng càng nhỏ.",
        "en": "The opposite: damping removes energy, so more damping gives a smaller resonant amplitude."
       },
       {
        "vi": "Lực cản không ảnh hưởng gì.",
        "en": "Damping has no effect."
       },
       {
        "vi": "Lực cản làm đổi tần số lực.",
        "en": "Damping changes the driving frequency."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trên mô phỏng, f = 1 Hz: b = 0,6 kg/s cho A ≈ 10,5 cm, b = 1,5 kg/s chỉ còn ≈ 4,2 cm.",
       "en": "On the simulation at f = 1 Hz: b = 0.6 kg/s gives A ≈ 10.5 cm, b = 1.5 kg/s only ≈ 4.2 cm."
      }
     }
    }
   ],
   "giang": [
    [
     "Use your data to answer.",
     "Dùng số liệu của nhóm để trả lời."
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
       "vi": "Con lắc có tần số riêng 2 Hz chịu lực cưỡng bức tần số 5 Hz. Khi ổn định, con lắc dao động với tần số",
       "en": "A pendulum with natural frequency 2 Hz is driven at 5 Hz. Once steady, it oscillates at"
      },
      "chon": [
       {
        "vi": "5 Hz.",
        "en": "5 Hz."
       },
       {
        "vi": "2 Hz.",
        "en": "2 Hz."
       },
       {
        "vi": "3 Hz.",
        "en": "3 Hz."
       },
       {
        "vi": "7 Hz.",
        "en": "7 Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dao động cưỡng bức có tần số bằng tần số của lực cưỡng bức.",
       "en": "A forced oscillation has the driving frequency."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 6 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 6 practice test with solutions on Góc Lý Tin."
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
    "vi": "Cộng hưởng quanh ta: có lợi và có hại",
    "en": "Resonance around us: useful and harmful"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Có hại: cầu, nhà cao tầng có thể rung mạnh khi gió hoặc bước chân trùng tần số riêng, nên khi thiết kế phải tránh và thêm bộ giảm chấn.",
       "en": "Harmful: bridges and tall buildings can shake hard when wind or footsteps match their natural frequency, so designers avoid it and add dampers."
      },
      {
       "vi": "Giảm xóc xe máy dùng dầu để dao động tắt nhanh.",
       "en": "Motorbike shock absorbers use oil so the bouncing dies out quickly."
      },
      {
       "vi": "Có lợi: hộp đàn ghi-ta cộng hưởng làm tiếng đàn to; mạch thu sóng radio chọn đài nhờ cộng hưởng.",
       "en": "Useful: a guitar body resonates to make the sound louder; a radio tunes to a station by resonance."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em gặp cộng hưởng ở đâu trong đời sống?",
      "en": "Discuss: where do you meet resonance in daily life?"
     }
    }
   ],
   "giang": [
    [
     "Resonance can be useful or harmful.",
     "Cộng hưởng có thể có lợi hoặc có hại."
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
        "damped oscillation",
        "dao động tắt dần"
       ],
       [
        "forced oscillation",
        "dao động cưỡng bức"
       ],
       [
        "driving force",
        "lực cưỡng bức"
       ],
       [
        "driving frequency",
        "tần số của lực cưỡng bức"
       ],
       [
        "natural frequency",
        "tần số riêng của hệ"
       ],
       [
        "resonance",
        "cộng hưởng"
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
       "vi": "Nêu điều kiện xảy ra cộng hưởng bằng tiếng Việt và tiếng Anh.",
       "en": "State the condition for resonance in Vietnamese and in English."
      },
      {
       "vi": "Lực cản ảnh hưởng thế nào đến biên độ cộng hưởng?",
       "en": "How does damping affect the resonant amplitude?"
      },
      {
       "vi": "Kể một ví dụ cộng hưởng có lợi và một ví dụ có hại.",
       "en": "Give one useful and one harmful example of resonance."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Gợi ý câu 2: lực cản càng nhỏ, biên độ cộng hưởng càng lớn.",
      "en": "Hint for question 2: the smaller the damping, the larger the resonant amplitude."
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
      "vi": "Bài sau: ôn tập chương Dao động. Về nhà làm đề tự luyện Bài 6 trên Góc Lý Tin.",
      "en": "Next lesson: Oscillations review. At home, do the Lesson 6 practice test on Góc Lý Tin."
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
