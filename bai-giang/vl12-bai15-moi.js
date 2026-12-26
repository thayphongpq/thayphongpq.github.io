/* Bài giảng song ngữ – Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng F = B·I·L·sinθ: B = 0,10 T, L = 8 cm, θ = 90° → I = 1; 2; 3; 4 A cho F = 8; 16; 24; 32 mN; F/(IL) = 0,10 T. θ = 30°, I = 2 A → 8 mN. Ví dụ: L = 20 cm, I = 5,0 A, B = 0,040 T, θ = 90° → F = 0,040 N. AI: L = 10 cm, I = 4,0 A, B = 0,50 T, θ = 30° → đúng 0,50·4,0·0,10·0,5 = 0,10 N (AI dùng cos: 0,17 N). Luyện: F = 0,06 N, I = 3 A, L = 0,1 m vuông góc → B = 0,2 T. Loa: B = 1,0 T, dây cuộn 5 m, I = 0,4 A → F = 2,0 N.
   Bài cũ vl12-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai15-moi",
 "tomTat": "../#/bai/bai-15-luc-tu-tac-dung-len-day-dan-mang-dong-dien-cam-ung-tu",
 "tieuDe": {
  "vi": "Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ (khung Góc Lý Tin)",
  "en": "Lesson 15. Magnetic force on a current-carrying wire. Magnetic flux density (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Nam châm chữ U, đoạn dây đồng, pin 1,5 V hoặc nguồn một chiều có biến trở, khoá K (nếu có: cân điện tử).",
     "en": "A U-shaped magnet, a piece of copper wire, a 1.5 V cell or a DC supply with a rheostat, a switch (if available: an electronic balance)."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về lực từ lên dòng điện; nêu dự đoán.",
     "en": "Spark curiosity about the force on a current; make a prediction."
    },
    "noiDung": {
     "vi": "Video cân điện tử đo lực từ; câu hỏi dự đoán.",
     "en": "Balance video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi vì sao số chỉ cân đổi, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): show the video, ask why the reading changes and ask for a prediction.",
      "noi": [
       [
        "Watch the balance reading.",
        "Xem số chỉ của cân."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS xem, thảo luận, ghi dự đoán.",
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
      "vi": "GV ghi dự đoán, chưa kết luận.",
      "en": "T writes the predictions without judging.",
      "noi": [
       [
        "We will measure it.",
        "Ta sẽ đo."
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
     "vi": "Đo F theo I và θ trên mô phỏng.",
     "en": "Measure F against I and θ on the simulation."
    },
    "noiDung": {
     "vi": "Mô phỏng 3D vl12-luc-tu; bảng số liệu.",
     "en": "3D simulation vl12-luc-tu; data table."
    },
    "sanPham": {
     "vi": "Bảng số đo F theo I, θ.",
     "en": "A table of F against I and θ."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn đặt B, L, đổi I rồi đổi θ, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set B and L, change I then θ, and record.",
      "noi": [
       [
        "Change the current and read the force.",
        "Đổi dòng điện và đọc lực."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, ghi bảng, tính F/(IL sinθ).",
      "en": "Groups measure, fill in the table and work out F/(IL sinθ).",
      "noi": [
       [
        "Record eight readings.",
        "Ghi tám số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "At zero degrees the force is zero.",
        "Ở 0 độ lực bằng 0."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: F tỉ lệ với I và sinθ; F/(IL sinθ) không đổi.",
      "en": "T concludes: F is proportional to I and sinθ; F/(IL sinθ) is constant.",
      "noi": [
       [
        "The last column equals B.",
        "Cột cuối bằng B."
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
     "vi": "Vẽ đồ thị F – I, F – sinθ; tìm B từ hệ số góc; đánh giá sai số.",
     "en": "Plot F – I and F – sinθ; find B from the gradient; judge uncertainty."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm SIN, đường xu hướng; câu hỏi sai số.",
     "en": "Spreadsheet, SIN function, trendline; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị và giá trị B = 0,10 T.",
     "en": "Graphs and B = 0.10 T."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu vẽ hai đồ thị, đọc hệ số góc.",
      "en": "T sets the task (slides 9–9): ask Ss to plot two graphs and read the gradient.",
      "noi": [
       [
        "Add a column for sine theta.",
        "Thêm cột sin θ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc tính tay.",
      "en": "Groups work on devices or by hand.",
      "noi": [
       [
        "Read the gradient.",
        "Đọc hệ số góc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày giá trị B tìm được.",
      "en": "Groups present the value of B they found.",
      "noi": [
       [
        "Divide by the length.",
        "Chia cho chiều dài."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: B tìm được khớp giá trị đặt, trong phạm vi sai số.",
      "en": "T concludes: the B found matches the setting within the uncertainty.",
      "noi": [
       [
        "The values scatter around zero point one.",
        "Các giá trị dao động quanh 0,1."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: lực từ F = BIL sinθ và cảm ứng từ",
     "en": "Explain: the magnetic force F = BIL sinθ and flux density"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu F = BIL sinθ, định nghĩa B, quy tắc bàn tay trái song ngữ.",
     "en": "State F = BIL sinθ, the definition of B and the left-hand rule in both languages."
    },
    "noiDung": {
     "vi": "Công thức, đơn vị tesla, quy tắc bàn tay trái; ví dụ 0,040 N.",
     "en": "Formula, the tesla, the left-hand rule; the 0.040 N example."
    },
    "sanPham": {
     "vi": "Vở ghi và ví dụ.",
     "en": "Notes and the worked example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu phát biểu công thức từ số liệu, thực hành quy tắc bàn tay trái.",
      "en": "T sets the task (slides 10–11): ask Ss to state the formula from their data and practise the left-hand rule.",
      "noi": [
       [
        "What is the formula from your data?",
        "Từ số liệu, công thức là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Show me your left hand.",
        "Giơ bàn tay trái."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "The force is largest when the wire is perpendicular.",
        "Lực lớn nhất khi dây vuông góc."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức.",
      "en": "T sums up.",
      "noi": [
       [
        "Change centimetres to metres.",
        "Đổi cm sang m."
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
     "vi": "Lời giải AI dùng cosθ.",
     "en": "An AI solution using cosθ."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa (0,10 N), câu lệnh mới.",
     "en": "The mistake named, the corrected answer (0.10 N) and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu lời giải AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI solution and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, thử trường hợp θ = 0°, viết câu lệnh.",
      "en": "Groups find the mistake, test θ = 0° and write a prompt.",
      "noi": [
       [
        "Test it at zero degrees.",
        "Thử ở 0 độ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "The AI used cosine instead of sine.",
        "AI dùng cos thay cho sin."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: thử trường hợp đặc biệt để kiểm tra công thức.",
      "en": "T concludes: test special cases to check a formula.",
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
     "vi": "Luyện tập, vận dụng vào loa, động cơ; củng cố từ vựng.",
     "en": "Practise and apply to loudspeakers and motors; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ loa, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, loudspeaker example, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, câu thảo luận, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice, the discussion, the game and the exit ticket.",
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
        "How can we make the speaker louder?",
        "Làm sao cho loa to hơn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "Increase the current.",
        "Tăng dòng điện."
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
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Thí nghiệm cân điện tử thật → đo lực từ trên mô phỏng 3D → tự rút ra F = BIL sinθ → kiểm chứng, phản biện cùng AI",
      "en": "A real balance experiment → measure the magnetic force on a 3D simulation → find F = BIL sinθ yourself → check and question it with AI"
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
     "Good morning, class. Today a magnet pushes a wire. We will find out how strong the push is.",
     "Chào cả lớp. Hôm nay nam châm đẩy một dây dẫn. Ta sẽ tìm xem lực đẩy mạnh đến đâu."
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
     "current-carrying conductor",
     "/ˈkʌrənt ˌkæriɪŋ kənˈdʌktə(r)/",
     "dây dẫn mang dòng điện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-luc-tu (F = BIL sinθ, có quy tắc bàn tay trái, xoay 3D). Bài cũ (vl12-bai15) vẫn giữ để so sánh."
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
       "vi": "**Quan sát** lực từ tác dụng lên đoạn dây dẫn mang dòng điện đặt trong từ trường.",
       "en": "**Observe** the magnetic force on a current-carrying wire in a magnetic field."
      },
      {
       "vi": "**Đo F theo I và theo θ trên mô phỏng**, tính F/(IL sinθ), vẽ đồ thị F – I bằng bảng tính.",
       "en": "**Measure F against I and against θ on the simulation**, work out F/(IL sinθ) and plot F – I in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức F = BIL sinθ, định nghĩa cảm ứng từ, quy tắc bàn tay trái.",
       "en": "**State in Vietnamese and in English** F = BIL sinθ, the definition of magnetic flux density and Fleming's left-hand rule."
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
         "vi": "Xem thí nghiệm cân điện tử; dự đoán",
         "en": "Watch a balance experiment; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo F theo I, θ trên mô phỏng 3D của trang",
         "en": "Measure F against I and θ on the site's 3D simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: F/(IL sinθ), đồ thị F – I",
         "en": "Spreadsheet: F/(IL sinθ), F – I graph"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "F = BIL sinθ, cảm ứng từ, bàn tay trái",
         "en": "F = BIL sinθ, flux density, left-hand rule"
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
         "vi": "Đề có lời giải trên trang, loa điện, động cơ",
         "en": "Practice test with solutions on the site, loudspeakers, motors"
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
         "vi": "current-carrying conductor",
         "en": "current-carrying conductor"
        },
        {
         "vi": "/ˈkʌrənt ˌkæriɪŋ kənˈdʌktə(r)/",
         "en": "/ˈkʌrənt ˌkæriɪŋ kənˈdʌktə(r)/"
        },
        {
         "vi": "dây dẫn mang dòng điện",
         "en": "dây dẫn mang dòng điện"
        }
       ],
       [
        {
         "vi": "magnetic force",
         "en": "magnetic force"
        },
        {
         "vi": "/mæɡˈnetɪk fɔːs/",
         "en": "/mæɡˈnetɪk fɔːs/"
        },
        {
         "vi": "lực từ",
         "en": "lực từ"
        }
       ],
       [
        {
         "vi": "magnetic flux density",
         "en": "magnetic flux density"
        },
        {
         "vi": "/mæɡˈnetɪk flʌks ˈdensəti/",
         "en": "/mæɡˈnetɪk flʌks ˈdensəti/"
        },
        {
         "vi": "độ lớn cảm ứng từ / cảm ứng từ",
         "en": "độ lớn cảm ứng từ / cảm ứng từ"
        }
       ],
       [
        {
         "vi": "tesla",
         "en": "tesla"
        },
        {
         "vi": "/ˈteslə/",
         "en": "/ˈteslə/"
        },
        {
         "vi": "tesla (đơn vị đo cảm ứng từ)",
         "en": "tesla (đơn vị đo cảm ứng từ)"
        }
       ],
       [
        {
         "vi": "Fleming's left-hand rule",
         "en": "Fleming's left-hand rule"
        },
        {
         "vi": "/ˈflemɪŋz ˌleft hænd ˈruːl/",
         "en": "/ˈflemɪŋz ˌleft hænd ˈruːl/"
        },
        {
         "vi": "quy tắc bàn tay trái",
         "en": "quy tắc bàn tay trái"
        }
       ],
       [
        {
         "vi": "perpendicular",
         "en": "perpendicular"
        },
        {
         "vi": "/ˌpɜːpənˈdɪkjələ(r)/",
         "en": "/ˌpɜːpənˈdɪkjələ(r)/"
        },
        {
         "vi": "vuông góc",
         "en": "vuông góc"
        }
       ],
       [
        {
         "vi": "parallel",
         "en": "parallel"
        },
        {
         "vi": "/ˈpærəlel/",
         "en": "/ˈpærəlel/"
        },
        {
         "vi": "song song",
         "en": "song song"
        }
       ],
       [
        {
         "vi": "direct current (DC)",
         "en": "direct current (DC)"
        },
        {
         "vi": "/dəˌrekt ˈkʌrənt/",
         "en": "/dəˌrekt ˈkʌrənt/"
        },
        {
         "vi": "dòng điện một chiều",
         "en": "dòng điện một chiều"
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
     "current-carrying conductor",
     "/ˈkʌrənt ˌkæriɪŋ kənˈdʌktə(r)/",
     "dây dẫn mang dòng điện"
    ],
    [
     "magnetic force",
     "/mæɡˈnetɪk fɔːs/",
     "lực từ"
    ],
    [
     "magnetic flux density",
     "/mæɡˈnetɪk flʌks ˈdensəti/",
     "độ lớn cảm ứng từ / cảm ứng từ"
    ],
    [
     "tesla",
     "/ˈteslə/",
     "tesla (đơn vị đo cảm ứng từ)"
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
    "vi": "Thí nghiệm thật: cân điện tử đo lực từ",
    "en": "Real experiment: measuring the magnetic force with a balance"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo lực từ F = BIL bằng cân điện tử",
       "en": "Measuring the motor-effect force F = BIL with a balance"
      },
      "yt": "X31bjQpjb9s",
      "nguon": "YouTube – kênh Malmesbury Education, miễn phí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Nam châm đặt trên cân, một đoạn dây cố định nằm giữa hai cực.",
        "en": "A magnet sits on a balance and a fixed wire lies between its poles."
       },
       {
        "vi": "Bật dòng điện: số chỉ của cân thay đổi. Tăng dòng điện thì sao?",
        "en": "Switch the current on: the balance reading changes. What happens when the current goes up?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Số chỉ của cân thay đổi khi có dòng điện chạy qua dây vì",
       "en": "The balance reading changes when current flows in the wire because"
      },
      "chon": [
       {
        "vi": "dây và nam châm tác dụng lực từ lên nhau.",
        "en": "the wire and the magnet exert magnetic forces on each other."
       },
       {
        "vi": "dây nóng lên làm cân giãn nở.",
        "en": "the wire heats up and expands the balance."
       },
       {
        "vi": "dòng điện làm nam châm nặng thêm.",
        "en": "the current makes the magnet heavier."
       },
       {
        "vi": "không khí bị ion hoá.",
        "en": "the air is ionised."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nam châm đẩy dây; theo định luật III Newton dây đẩy ngược lại nam châm nên số chỉ cân đổi. Hôm nay ta tìm xem lực ấy phụ thuộc gì.",
       "en": "The magnet pushes the wire; by Newton's third law the wire pushes back on the magnet, so the reading changes. Today we find out what the force depends on."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the reading on the balance when the current is switched on.",
     "Các em xem số chỉ của cân khi bật dòng điện."
    ]
   ],
   "hoiGV": [
    [
     "What happens if the current is reversed?",
     "Đổi chiều dòng điện thì sao?",
     "Lực đổi chiều, số chỉ thay đổi theo chiều ngược lại."
    ]
   ],
   "meo": "Không có mạng: đặt dây đồng nằm giữa hai cực nam châm chữ U, nối pin chạm nhanh, dây bật lên hoặc xuống."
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
      "vi": "Dây dẫn mang dòng điện đặt trong từ trường. Khi dây song song với đường sức từ (θ = 0°), lực từ",
      "en": "A current-carrying wire is in a magnetic field. When the wire is parallel to the field lines (θ = 0°), the magnetic force"
     }
    },
    {
     "ds": [
      {
       "vi": "A. lớn nhất.",
       "en": "A. is largest."
      },
      {
       "vi": "B. bằng 0.",
       "en": "B. is zero."
      },
      {
       "vi": "C. bằng một nửa giá trị lớn nhất.",
       "en": "C. is half the largest value."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo lực từ trên mô phỏng 3D",
    "en": "Measure the magnetic force on the 3D simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lực từ tác dụng lên dây dẫn mang dòng điện (mô phỏng 3D của Góc Lý Tin)",
       "en": "Magnetic force on a current-carrying wire (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl12-luc-tu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
    }
   ],
   "giang": [
    [
     "Change the current and read the force.",
     "Đổi cường độ dòng điện và đọc lực."
    ]
   ],
   "lenh": [
    [
     "Record eight readings, please.",
     "Các em ghi tám số đo."
    ]
   ],
   "meo": "Xoay hình 3D cho học sinh thấy góc θ giữa dây và đường sức từ."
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
        "vi": "I (A)",
        "en": "I (A)"
       },
       {
        "vi": "θ (°)",
        "en": "θ (°)"
       },
       {
        "vi": "F (mN)",
        "en": "F (mN)"
       },
       {
        "vi": "F/(IL sinθ) (T)",
        "en": "F/(IL sinθ) (T)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "16",
         "en": "16"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "24",
         "en": "24"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "32",
         "en": "32"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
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
         "vi": "—",
         "en": "—"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với B = 0,10 T, L = 0,08 m.",
      "en": "Sample readings with B = 0.10 T, L = 0.08 m."
     }
    }
   ],
   "giang": [
    [
     "Look at the last column. It equals the value of B.",
     "Các em nhìn cột cuối. Nó bằng giá trị của B."
    ]
   ],
   "hoiGV": [
    [
     "Why is the last row empty?",
     "Vì sao hàng cuối để trống?",
     "sin 0° = 0, F = 0: không chia được, nhưng vẫn đúng F = BIL sinθ."
    ]
   ],
   "meo": "Hàng θ = 0° trả lời dự đoán: lực bằng 0."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị F – I và F – sinθ",
    "en": "Plot F – I and F – sinθ"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập I, θ, F vào bảng tính. Thêm cột sinθ (hàm SIN(RADIANS(θ))) và cột F/(IL sinθ).",
       "en": "Enter I, θ and F in a spreadsheet. Add a column sinθ (SIN(RADIANS(θ))) and a column F/(IL sinθ)."
      },
      {
       "vi": "Vẽ F theo I (θ = 90°): đường thẳng qua gốc? Đọc hệ số góc.",
       "en": "Plot F against I (θ = 90°): a straight line through the origin? Read the gradient."
      },
      {
       "vi": "Vẽ F theo sinθ (I = 2 A): có phải đường thẳng qua gốc?",
       "en": "Plot F against sinθ (I = 2 A): is it a straight line through the origin?"
      },
      {
       "vi": "Hệ số góc của F – I chia cho L cho ta đại lượng gì?",
       "en": "The gradient of F – I divided by L gives which quantity?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: F = 8 mN/A · I → hệ số góc 0,008 N/A; chia cho L = 0,08 m được 0,10 T = B.",
      "en": "Sample result: F = 8 mN/A × I → gradient 0.008 N/A; divided by L = 0.08 m gives 0.10 T = B."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một nhóm đo thật được F/(IL) = 0,098; 0,103; 0,101; 0,097 T. Kết luận?",
       "en": "A group measuring for real got F/(IL) = 0.098, 0.103, 0.101 and 0.097 T. Conclusion?"
      },
      "chon": [
       {
        "vi": "B ≈ 0,10 T, không đổi trong phạm vi sai số khoảng ± 3 %.",
        "en": "B ≈ 0.10 T, constant within an uncertainty of about ± 3 %."
       },
       {
        "vi": "B tăng theo dòng điện.",
        "en": "B increases with the current."
       },
       {
        "vi": "Công thức sai.",
        "en": "The formula is wrong."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các giá trị dao động quanh 0,10 T không theo một chiều: đó là sai số đo.",
       "en": "The values scatter around 0.10 T with no trend: that is measurement uncertainty."
      }
     }
    }
   ],
   "giang": [
    [
     "The gradient divided by L gives the flux density.",
     "Hệ số góc chia cho L cho ta cảm ứng từ."
    ]
   ],
   "meo": "Năng lực số 1.3.NC1a, 5.2.NC1b. Không có máy: tính tay với máy tính cầm tay."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lực từ và cảm ứng từ",
    "en": "Magnetic force and flux density"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực từ tác dụng lên đoạn dây dài L mang dòng điện I đặt trong từ trường đều: F = BIL sinθ, θ là góc giữa dây và đường sức từ.",
       "en": "The magnetic force on a length L of wire carrying current I in a uniform field: F = BIL sinθ, where θ is the angle between the wire and the field lines."
      },
      {
       "vi": "Cảm ứng từ B = F/(IL) khi dây vuông góc với đường sức; đơn vị tesla: 1 T = 1 N/(A·m).",
       "en": "Magnetic flux density B = F/(IL) when the wire is perpendicular to the field; unit tesla: 1 T = 1 N/(A·m)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Quy tắc bàn tay trái: đặt bàn tay trái để đường sức từ hướng vào lòng bàn tay, chiều từ cổ tay đến ngón giữa là chiều dòng điện, ngón cái choãi ra 90° chỉ chiều lực từ.",
       "en": "Fleming's left-hand rule: hold your left hand so the field lines go into the palm and the fingers point along the current; the thumb, at 90°, shows the force."
      },
      {
       "vi": "θ = 90°: lực lớn nhất F = BIL. θ = 0°: dây song song đường sức, F = 0.",
       "en": "θ = 90°: largest force F = BIL. θ = 0°: wire parallel to the field, F = 0."
      },
      {
       "vi": "Đổi chiều dòng điện hoặc chiều từ trường thì lực từ đổi chiều.",
       "en": "Reversing the current or the field reverses the force."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The force is largest when the wire is perpendicular to the field.",
     "Lực lớn nhất khi dây vuông góc với từ trường."
    ]
   ],
   "lenh": [
    [
     "Show me your left hand. Field into the palm.",
     "Giơ bàn tay trái lên. Đường sức vào lòng bàn tay."
    ]
   ],
   "tu": [
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ/",
     "vuông góc"
    ],
    [
     "tesla",
     "/ˈteslə/",
     "tesla"
    ]
   ],
   "meo": "Nhắc lại dự đoán bước 1: đáp án B. Cho cả lớp giơ tay trái làm quy tắc với hình trên mô phỏng 3D."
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
      "vi": "Đoạn dây dài 20 cm mang dòng điện 5,0 A đặt vuông góc với đường sức của từ trường đều B = 0,040 T. Tính lực từ.",
      "en": "A 20 cm wire carrying 5.0 A is perpendicular to a uniform field B = 0.040 T. Find the magnetic force."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi đơn vị: L = 0,20 m; θ = 90° nên sinθ = 1.",
       "en": "Convert: L = 0.20 m; θ = 90° so sinθ = 1."
      },
      {
       "vi": "F = BIL sinθ = 0,040 · 5,0 · 0,20 · 1 = 0,040 N.",
       "en": "F = BIL sinθ = 0.040 × 5.0 × 0.20 × 1 = 0.040 N."
      },
      {
       "vi": "Kiểm tra trên mô phỏng: B = 0,04 T, I = 5 A, L = 10 cm cho 20 mN; gấp đôi L được 40 mN = 0,040 N.",
       "en": "Check on the simulation: B = 0.04 T, I = 5 A, L = 10 cm gives 20 mN; doubling L gives 40 mN = 0.040 N."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Change centimetres to metres before you multiply.",
     "Đổi cm sang m trước khi nhân."
    ]
   ],
   "meo": "Mô phỏng cho L tối đa 10 cm nên kiểm tra bằng cách nhân đôi kết quả."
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
      "vi": "Đề: dây dài 10 cm, I = 4,0 A, B = 0,50 T, dây hợp với đường sức góc 30°. Chatbot trả lời: “F = BIL cosθ = 0,50 · 4,0 · 0,10 · cos 30° ≈ 0,17 N.”",
      "en": "Problem: a 10 cm wire, I = 4.0 A, B = 0.50 T, at 30° to the field lines. A chatbot answered: “F = BIL cosθ = 0.50 × 4.0 × 0.10 × cos 30° ≈ 0.17 N.”"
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
        "vi": "Dùng cosθ thay cho sinθ.",
        "en": "It used cosθ instead of sinθ."
       },
       {
        "vi": "Không đổi cm sang m.",
        "en": "It did not change cm to m."
       },
       {
        "vi": "Dùng sai giá trị B.",
        "en": "It used the wrong value of B."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F = BIL sinθ = 0,50 · 4,0 · 0,10 · 0,5 = 0,10 N. Kiểm tra: nếu dùng cos thì θ = 0° (dây song song) lại cho lực lớn nhất, trái với thí nghiệm.",
       "en": "F = BIL sinθ = 0.50 × 4.0 × 0.10 × 0.5 = 0.10 N. Check: with cos, θ = 0° (wire parallel) would give the largest force, which the experiment shows is wrong."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: kiểm tra bằng mô phỏng với θ = 30° và θ = 0°, rồi viết câu lệnh yêu cầu AI giải thích góc θ là góc giữa hai đại lượng nào.",
      "en": "Task: check on the simulation with θ = 30° and θ = 0°, then write a prompt asking the AI to explain which two directions θ is measured between."
     }
    }
   ],
   "giang": [
    [
     "Test the formula at zero degrees. Does it agree with the experiment?",
     "Thử công thức ở 0 độ. Có khớp với thí nghiệm không?"
    ]
   ],
   "meo": "AI NLc, NLd: dùng trường hợp đặc biệt (θ = 0°) để kiểm chứng câu trả lời AI."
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
       "vi": "Dây dài 10 cm mang dòng 3,0 A đặt vuông góc với đường sức, chịu lực từ 0,060 N. Cảm ứng từ là",
       "en": "A 10 cm wire carrying 3.0 A perpendicular to the field feels a force of 0.060 N. The flux density is"
      },
      "chon": [
       {
        "vi": "0,20 T.",
        "en": "0.20 T."
       },
       {
        "vi": "0,018 T.",
        "en": "0.018 T."
       },
       {
        "vi": "2,0 T.",
        "en": "2.0 T."
       },
       {
        "vi": "0,50 T.",
        "en": "0.50 T."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "B = F/(IL) = 0,060/(3,0 · 0,10) = 0,20 T.",
       "en": "B = F/(IL) = 0.060/(3.0 × 0.10) = 0.20 T."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ nguyên B, I, L. Muốn lực từ giảm còn một nửa giá trị lớn nhất, đặt dây hợp với đường sức góc",
       "en": "Keep B, I and L the same. To halve the largest force, the wire should be at an angle to the field of"
      },
      "chon": [
       {
        "vi": "30°.",
        "en": "30°."
       },
       {
        "vi": "45°.",
        "en": "45°."
       },
       {
        "vi": "60°.",
        "en": "60°."
       },
       {
        "vi": "0°.",
        "en": "0°."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "sinθ = 0,5 → θ = 30°. Kiểm tra trên mô phỏng: θ = 30° cho F bằng nửa F ở 90°.",
       "en": "sinθ = 0.5 → θ = 30°. Check on the simulation: θ = 30° gives half the force at 90°."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 15 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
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
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Loa điện và động cơ điện",
    "en": "Loudspeakers and electric motors"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Loa điện: cuộn dây gắn màng loa nằm trong khe nam châm. Dòng điện xoay chiều của tín hiệu âm làm lực từ đổi chiều liên tục, màng loa rung phát ra âm.",
       "en": "Loudspeaker: a coil attached to the cone sits in a magnet's gap. The alternating signal current makes the force change direction again and again, so the cone vibrates and makes sound."
      },
      {
       "vi": "Ví dụ: B = 1,0 T, tổng chiều dài dây cuộn 5,0 m, I = 0,40 A → F = BIL = 2,0 N.",
       "en": "Example: B = 1.0 T, total coil length 5.0 m, I = 0.40 A → F = BIL = 2.0 N."
      },
      {
       "vi": "Động cơ điện: hai cạnh khung dây chịu hai lực từ ngược chiều, tạo ngẫu lực làm khung quay.",
       "en": "Electric motor: two sides of the coil feel opposite forces, making a couple that turns the coil."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: muốn loa kêu to hơn thì có thể thay đổi những đại lượng nào?",
      "en": "Discuss: which quantities could you change to make a loudspeaker louder?"
     }
    }
   ],
   "giang": [
    [
     "The force makes the speaker cone move back and forth.",
     "Lực từ làm màng loa chuyển động qua lại."
    ]
   ],
   "hoiGV": [
    [
     "Name two ways to make the force larger.",
     "Nêu hai cách làm lực lớn hơn.",
     "Tăng I (âm lượng), dùng nam châm mạnh hơn (B lớn), quấn nhiều vòng dây hơn (L lớn)."
    ]
   ],
   "meo": "Mang một loa cũ tháo màng cho học sinh xem cuộn dây và nam châm."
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
        "current-carrying conductor",
        "dây dẫn mang dòng điện"
       ],
       [
        "magnetic force",
        "lực từ"
       ],
       [
        "magnetic flux density",
        "độ lớn cảm ứng từ / cảm ứng từ"
       ],
       [
        "tesla",
        "tesla (đơn vị đo cảm ứng từ)"
       ],
       [
        "Fleming's left-hand rule",
        "quy tắc bàn tay trái"
       ],
       [
        "perpendicular",
        "vuông góc"
       ],
       [
        "parallel",
        "song song"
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
       "vi": "Viết công thức lực từ và nói bằng tiếng Anh θ là góc giữa hai đại lượng nào.",
       "en": "Write the formula for the magnetic force and say in English what θ is the angle between."
      },
      {
       "vi": "Khi nào lực từ lên dây dẫn bằng 0?",
       "en": "When is the magnetic force on a wire zero?"
      },
      {
       "vi": "B = 0,5 T, I = 2 A, L = 0,3 m, θ = 90°. Tính F.",
       "en": "B = 0.5 T, I = 2 A, L = 0.3 m, θ = 90°. Find F."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: F = 0,5 · 2 · 0,3 = 0,30 N.",
      "en": "Answer to question 3: F = 0.5 × 2 × 0.3 = 0.30 N."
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
      "vi": "Bài sau: thực hành đo cảm ứng từ, rồi từ thông và cảm ứng điện từ. Về nhà làm đề tự luyện Bài 15 trên Góc Lý Tin.",
      "en": "Next: measuring flux density in the lab, then magnetic flux and induction. At home, do the Lesson 15 practice test on Góc Lý Tin."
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
