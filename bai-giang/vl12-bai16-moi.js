/* Bài giảng song ngữ – Bài 16. Từ thông. Hiện tượng cảm ứng điện từ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai16.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng cảm ứng: |e|max = 337 mV với N = 500, m = 1,0 A·m², v = 0,50 m/s; v = 1,0 m/s → 674 mV; N = 1000 → 674 mV; m = 2,0 → 674 mV; N = 200 → 135 mV (tính lại bằng chính công thức trong vl12-cam-ung-dien-tu.js). Ví dụ: 100 vòng, S = 50 cm² = 5,0·10⁻³ m², B ⊥ mặt khung giảm 0,20 T → 0 trong 0,10 s: ΔΦ một vòng = 1,0·10⁻³ Wb, |e| = 100·1,0·10⁻³/0,10 = 1,0 V. AI: B = 0,40 T, S = 0,010 m², B hợp mặt khung 30° → α = 60°, Φ = 2,0·10⁻³ Wb (AI dùng cos 30° → 3,5·10⁻³ Wb). Luyện: B = 0,50 T, S = 20 cm², α = 0 → Φ = 1,0·10⁻³ Wb.
   Bài cũ vl12-bai16 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai16-moi",
 "tomTat": "../#/bai/bai-16-tu-thong-hien-tuong-cam-ung-dien-tu",
 "tieuDe": {
  "vi": "Bài 16. Từ thông. Hiện tượng cảm ứng điện từ (khung Góc Lý Tin)",
  "en": "Lesson 16. Magnetic flux. Electromagnetic induction (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 21–22 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Cuộn dây nhiều vòng (hoặc cuộn dây của biến áp học tập), thanh nam châm, điện kế (hoặc micro-ampe kế), dây nối.",
     "en": "A coil with many turns (or a school transformer coil), a bar magnet, a galvanometer (or microammeter), leads."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; có thể giao nhóm trình bày ngắn bằng tiếng Anh (3–5 phút) “How does a wireless charger (or an induction cooker) work?” từ slide 24. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic fields chapter; groups can give a short English presentation (3–5 minutes) “How does a wireless charger (or an induction cooker) work?” based on slide 24. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.16, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "electromagnetic induction",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "nghia": "hiện tượng cảm ứng điện từ",
     "cau": "Electromagnetic induction occurs when a changing magnetic flux through a circuit induces an e.m.f. in it."
    },
    {
     "tu": "cross-sectional area",
     "am": "/ˌkrɒs ˈsekʃənl ˈeəriə/",
     "nghia": "diện tích (tiết diện)",
     "cau": "The coil has a cross-sectional area of 0.05 m² perpendicular to the field."
    },
    {
     "tu": "induced e.m.f.",
     "am": "/ɪnˈdjuːst ˌiː em ˈef/",
     "nghia": "suất điện động cảm ứng",
     "cau": "The induced e.m.f. causes a current to flow in the closed circuit."
    },
    {
     "tu": "induced current",
     "am": "/ɪnˈdjuːst ˈkʌrənt/",
     "nghia": "dòng điện cảm ứng",
     "cau": "The direction of the induced current can be determined using Lenz's law."
    },
    {
     "tu": "Faraday's law",
     "am": "/ˈfærədeɪz lɔː/",
     "nghia": "định luật Faraday",
     "cau": "Faraday's law relates the induced e.m.f. to the rate of change of magnetic flux."
    },
    {
     "tu": "Lenz's law",
     "am": "/ˈlentsɪz lɔː/",
     "nghia": "định luật Lenz",
     "cau": "Lenz's law states that the induced e.m.f. acts to oppose the change producing it."
    },
    {
     "tu": "magnetic flux linkage",
     "am": "/mæɡˈnetɪk flʌks ˈlɪŋkɪdʒ/",
     "nghia": "từ thông móc vòng",
     "cau": "The total magnetic flux linkage depends on the number of turns in the coil."
    },
    {
     "tu": "weber",
     "am": "/ˈveɪbə(r)/",
     "nghia": "vê-be (đơn vị từ thông)",
     "cau": "The SI unit of magnetic flux is the weber, denoted by Wb."
    },
    {
     "tu": "permanent magnet",
     "am": "/ˈpɜːmənənt ˈmæɡnət/",
     "nghia": "nam châm vĩnh cửu",
     "cau": "The permanent magnet produces a steady magnetic field around it."
    },
    {
     "tu": "electromagnet",
     "am": "/ɪˈlektrəʊmæɡnət/",
     "nghia": "nam châm điện",
     "cau": "The strength of the electromagnet can be adjusted by changing the current."
    },
    {
     "tu": "galvanometer",
     "am": "/ˌɡælvəˈnɒmɪtə(r)/",
     "nghia": "điện kế",
     "cau": "The galvanometer needle deflects, indicating the presence of an electric current."
    },
    {
     "tu": "normal vector",
     "am": "/ˈnɔːml ˈvektə(r)/",
     "nghia": "vectơ pháp tuyến",
     "cau": "The angle is measured between the magnetic field lines and the normal vector of the surface."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, hiện tượng",
       "en": "Defining a quantity or a phenomenon"
      },
      "mau": [
       "Magnetic flux is the product of the magnetic flux density, the area and the cosine of the angle between B and the normal vector.",
       "Electromagnetic induction occurs when the magnetic flux through a closed circuit changes."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả kết quả thí nghiệm",
       "en": "Describing observations"
      },
      "mau": [
       "When the magnet moves towards the coil, the galvanometer needle deflects to the left.",
       "When the magnet is still, the needle stays at zero."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích chiều dòng điện cảm ứng",
       "en": "Explaining the direction of the induced current"
      },
      "mau": [
       "The flux increases, so the induced magnetic field is opposite to the external field.",
       "The induced current flows in such a direction that its magnetic field opposes the change in flux."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The change in magnetic flux is … webers.",
       "The magnitude of the induced e.m.f. is … volts."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo kết quả thí nghiệm nam châm – cuộn dây, viết báo cáo nhóm về định luật Lenz, giải thích ứng dụng (sạc không dây, bếp từ) và sửa câu sai trong trò Đúng hay sai.",
     "en": "Ss produce English sentences when they report the magnet–coil experiment, write the group report on Lenz's law, explain uses (wireless chargers, induction cookers) and correct the false statements in the True or false game."
    }
   },
   "c4": {
    "content": {
     "vi": "Từ thông Φ = BScosα, đơn vị Wb (1 Wb = 1 T·m²); hiện tượng cảm ứng điện từ; định luật Lenz (chiều dòng điện cảm ứng); định luật Faraday e_c = −N·ΔΦ/Δt; ứng dụng.",
     "en": "Magnetic flux Φ = BS cos α, unit Wb (1 Wb = 1 T·m²); electromagnetic induction; Lenz's law (direction of the induced current); Faraday's law e_c = −N·ΔΦ/Δt; uses."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả kết quả thí nghiệm, giải thích chiều dòng điện cảm ứng, nêu kết quả tính có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to describe observations, explain the direction of the induced current and give results with units."
    },
    "cognition": {
     "vi": "Dự đoán – quan sát – giải thích thí nghiệm; lập luận theo 4 bước của định luật Lenz; tính từ thông và suất điện động; đọc độ dốc đồ thị Φ – t; đánh giá câu trả lời của chatbot.",
     "en": "Predict, observe and explain experiments; reason with the four steps of Lenz's law; calculate flux and e.m.f.; read the gradient of a Φ–t graph; evaluate a chatbot's answer."
    },
    "culture": {
     "vi": "Điện gió, thuỷ điện ở Việt Nam đều dựa trên cảm ứng điện từ; bếp từ, sạc không dây trong gia đình; dùng điện tiết kiệm và AI cho năng lượng sạch.",
     "en": "Wind and hydro power in Vietnam both rely on electromagnetic induction; induction cookers and wireless chargers at home; saving electricity and AI for clean energy."
    }
   },
   "phieu": {
    "tomTat": [
     "Magnetic flux through a flat surface of area S in a uniform field B is Φ = BS cos α, where α is the angle between B and the normal vector of the surface (many English books write Φ = BA cos θ). The SI unit of magnetic flux is the weber (Wb): 1 Wb = 1 T·m². For a coil of N turns, the magnetic flux linkage is NΦ.",
     "Electromagnetic induction: when the magnetic flux through a closed circuit changes, an induced e.m.f. and an induced current appear in it.",
     "Faraday's law: the magnitude of the induced e.m.f. is directly proportional to the rate of change of magnetic flux linkage: e_c = −N·ΔΦ/Δt.",
     "Lenz's law: the induced current flows in such a direction that its magnetic field opposes the change in flux producing it. The minus sign in Faraday's law represents Lenz's law."
    ],
    "viDu": {
     "de": "A flat circular coil of 50 turns has a cross-sectional area of 0.020 m². It is placed in a uniform magnetic field so that the field is perpendicular to the plane of the coil. The magnetic flux density decreases uniformly from 0.50 T to 0.10 T in 0.40 s. Calculate the magnitude of the average induced e.m.f. in the coil.",
     "buoc": [
      "Step 1 – Identify the known values: N = 50, S = 0.020 m², B₁ = 0.50 T, B₂ = 0.10 T, Δt = 0.40 s. The field is perpendicular to the plane of the coil, so the angle between B and the normal vector is α = 0° and cos α = 1.",
      "Step 2 – Write the formulas: ΔΦ = (B₂ − B₁)·S·cos α for one turn; |e_c| = N·|ΔΦ|/Δt.",
      "Step 3 – Substitute and conclude: ΔΦ = (0.10 − 0.50) × 0.020 × 1 = −0.008 Wb; |e_c| = 50 × 0.008/0.40 = 1.0 V. The average induced e.m.f. is 1.0 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A flat loop is placed in a uniform magnetic field. The magnetic flux through the loop is zero when",
      "chon": [
       "the plane of the loop is perpendicular to the field lines.",
       "the plane of the loop is parallel to the field lines.",
       "the normal vector of the loop is parallel to the field lines.",
       "the magnetic flux density is doubled."
      ],
      "dung": 1,
      "dap": "B. When the plane is parallel to the field lines, the normal vector is perpendicular to B, so α = 90°, cos α = 0 and Φ = 0."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "induced current",
        "dòng điện cảm ứng"
       ],
       [
        "galvanometer",
        "điện kế"
       ],
       [
        "normal vector",
        "vectơ pháp tuyến"
       ],
       [
        "magnetic flux linkage",
        "từ thông móc vòng"
       ]
      ],
      "dap": "1 – dòng điện cảm ứng; 2 – điện kế; 3 – vectơ pháp tuyến; 4 – từ thông móc vòng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of magnetic flux is the ______ (Wb), and 1 Wb = 1 ______ square metre. According to ______'s law, the induced current opposes the change in flux that produces it.",
      "dap": "weber; tesla; Lenz."
     },
     {
      "loai": "tinh",
      "de": "A single square loop of wire with side length 0.15 m is placed in a uniform magnetic field of 0.25 T. The plane of the loop makes an angle of 30° with the magnetic field lines. Calculate the magnetic flux through the loop.",
      "dap": "S = 0.15² = 0.0225 m². The plane makes 30° with B, so the normal makes α = 90° − 30° = 60° with B. Φ = BS cos α = 0.25 × 0.0225 × cos 60° = 0.25 × 0.0225 × 0.5 ≈ 2.8 × 10⁻³ Wb."
     },
     {
      "loai": "dungSai",
      "de": "A rectangular coil of 80 turns and cross-sectional area 0.050 m² is completely inside a uniform magnetic field of 0.60 T, with its plane perpendicular to the field. The coil is quickly pulled out of the field in 0.20 s.",
      "y": [
       {
        "en": "The initial magnetic flux through one turn is 0.030 Wb.",
        "dung": true
       },
       {
        "en": "The magnetic flux linkage of the coil changes by 2.4 Wb.",
        "dung": true
       },
       {
        "en": "The average induced e.m.f. is 12 V.",
        "dung": true
       },
       {
        "en": "If the coil were pulled out in 0.10 s, the induced e.m.f. would be halved.",
        "dung": false
       }
      ],
      "dap": "a True: Φ = BS = 0.60 × 0.050 = 0.030 Wb. b True: NΔΦ = 80 × 0.030 = 2.4 Wb (the flux falls to zero). c True: |e_c| = 2.4/0.20 = 12 V. d False: a shorter time gives a larger rate of change, so the e.m.f. doubles to 24 V."
     },
     {
      "loai": "tinh",
      "de": "A coil of 100 turns has a cross-sectional area of 40 cm². Its axis is parallel to a uniform magnetic field. The magnetic flux density increases uniformly from 0.10 T to 0.50 T in 0.080 s. (a) Calculate the magnitude of the induced e.m.f. (b) The coil is connected in a closed circuit of total resistance 2.0 Ω. Calculate the induced current.",
      "dap": "(a) S = 40 cm² = 4.0 × 10⁻³ m²; α = 0°. ΔΦ = (0.50 − 0.10) × 4.0 × 10⁻³ = 1.6 × 10⁻³ Wb for one turn. |e_c| = N·|ΔΦ|/Δt = 100 × 1.6 × 10⁻³/0.080 = 2.0 V. (b) I = |e_c|/R = 2.0/2.0 = 1.0 A."
     },
     {
      "loai": "giaiThich",
      "de": "A student connects a sensitive galvanometer to a coil. When a bar magnet is dropped completely through the coil, the galvanometer needle first deflects to the right, returns to zero, and then deflects to the left. Use Faraday's law and Lenz's law to explain these observations.",
      "dap": "As the magnet falls towards the coil, the flux through the coil increases, so an e.m.f. is induced (Faraday's law) and the needle deflects; the induced current makes the top of the coil repel the approaching pole (Lenz's law). When the magnet is in the middle of the coil, the flux is at its maximum and momentarily not changing, so the e.m.f. is zero and the needle returns to zero. As the magnet leaves, the flux decreases, so the induced current reverses to oppose the decrease (the coil attracts the leaving magnet) and the needle deflects the other way. The second deflection is usually larger because the magnet is moving faster, so the flux changes faster."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 16 (Lesson 12.16), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (câu 4, 5, 7; câu 5 chuyển thành dạng Đúng/Sai); kí hiệu viết theo SGK (S, α, e_c thay cho A, θ, E của tài liệu); thêm câu chọn đáp án, nối cột, điền khuyết và câu tính cuộn 100 vòng. Đã tính lại mọi đáp số (1,0 V; 2,8·10⁻³ Wb; 12 V; 2,0 V và 1,0 A) – số liệu của tài liệu đúng, không phải chỉnh."
   },
   "docCongThuc": [
    [
     "Φ = BS cos α",
     "phi equals B S cos alpha",
     "Magnetic flux equals the magnetic flux density times the area times the cosine of the angle between B and the normal vector."
    ],
    [
     "1 Wb = 1 T·m²",
     "one weber equals one tesla square metre",
     "The SI unit of magnetic flux."
    ],
    [
     "e_c = −N·ΔΦ/Δt",
     "e c equals minus N delta phi over delta t",
     "The induced e.m.f. equals minus the number of turns times the rate of change of magnetic flux; the minus sign shows Lenz's law."
    ],
    [
     "|e_c| = Bvℓ",
     "the magnitude of e c equals B v l",
     "For a rod sliding on rails, the induced e.m.f. equals the flux density times the speed times the length of the rod."
    ],
    [
     "1 V = 1 Wb/s",
     "one volt equals one weber per second",
     "A flux change of one weber every second induces one volt."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng từ thông Φ = BScosα, xác định đúng góc α giữa B⃗ và pháp tuyến, đổi cm² ra m².",
      "en": "Calculates Φ = BS cos α correctly, finds the right angle α between B⃗ and the normal and converts cm² to m²."
     },
     {
      "vi": "Xác định đúng chiều dòng điện cảm ứng bằng định luật Lenz (Φ tăng hay giảm → chiều B⃗c → quy tắc nắm tay phải).",
      "en": "Finds the direction of the induced current with Lenz's law (Φ increases or decreases → direction of B⃗c → right-hand grip rule)."
     },
     {
      "vi": "Vận dụng định luật Faraday tính độ lớn suất điện động cảm ứng, có đơn vị V.",
      "en": "Uses Faraday's law to calculate the size of the induced e.m.f. with the unit V."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electromagnetic induction, induced current, induced e.m.f., Lenz's law, galvanometer.",
      "en": "Uses the key words correctly: electromagnetic induction, induced current, induced e.m.f., Lenz's law, galvanometer."
     },
     {
      "vi": "Đọc đúng công thức và đơn vị (“phi equals B S cos alpha”, “webers”, “volts”), mô tả kết quả thí nghiệm bằng câu theo mẫu.",
      "en": "Reads formulas and units correctly (“phi equals B S cos alpha”, “webers”, “volts”) and describes observations with a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức từ thông và đơn vị của từ thông (đọc bằng tiếng Anh).",
      "en": "Write the formula for magnetic flux and its unit, and say them in English."
     },
     {
      "vi": "Cực Bắc nam châm ra xa một vòng dây kín. Mặt vòng dây đối diện nam châm là cực gì? Vì sao?",
      "en": "The N pole of a magnet moves away from a closed loop. Which pole is the near face of the loop? Why?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: induced current, galvanometer, Lenz's law.",
      "en": "Write the Vietnamese meaning of: induced current, galvanometer, Lenz's law."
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
     "vi": "Gợi tò mò về tạo ra điện không cần pin; nêu dự đoán.",
     "en": "Spark curiosity about making electricity without a battery; make a prediction."
    },
    "noiDung": {
     "vi": "Video nam châm, cuộn dây, điện kế; câu hỏi dự đoán.",
     "en": "Magnet, coil and galvanometer video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video (hoặc làm thật), hỏi khi nào kim lệch, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): show the video (or do it live), ask when the needle moves and ask for a prediction.",
      "noi": [
       [
        "Watch the needle.",
        "Xem kim."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận, ghi dự đoán.",
      "en": "Ss observe, discuss and write a prediction.",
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
        "We will test your ideas.",
        "Ta sẽ thử ý tưởng của các em."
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
     "vi": "Đo |e|max khi đổi N, v, độ mạnh nam châm; kiểm soát biến.",
     "en": "Measure |e|max while changing N, v and magnet strength; control variables."
    },
    "noiDung": {
     "vi": "Mô phỏng 3D vl12-cam-ung-dien-tu; bảng số liệu.",
     "en": "3D simulation vl12-cam-ung-dien-tu; data table."
    },
    "sanPham": {
     "vi": "Bảng 5 lần đo.",
     "en": "A table of 5 trials."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn đặt thông số, mỗi lần gấp đôi một đại lượng.",
      "en": "T sets the task (slides 7–8): show how to set the values and double one quantity at a time.",
      "noi": [
       [
        "Change only one thing at a time.",
        "Mỗi lần đổi một đại lượng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, ghi bảng, thử kéo ngược lại.",
      "en": "Groups measure, fill in the table and try pulling back.",
      "noi": [
       [
        "Record the peak e.m.f.",
        "Ghi suất điện động lớn nhất."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "Doubling the speed doubles the e.m.f.",
        "Gấp đôi tốc độ thì e gấp đôi."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: gấp đôi N, v hoặc độ mạnh thì e gấp đôi.",
      "en": "T concludes: doubling N, v or strength doubles e.",
      "noi": [
       [
        "Pulling back reverses the current.",
        "Kéo ra thì dòng điện đổi chiều."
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
     "vi": "Dùng bảng tính chung tìm quy luật e tỉ lệ N và tốc độ biến thiên từ thông; đánh giá sai số.",
     "en": "Use a shared spreadsheet to find that e is proportional to N and the rate of flux change; judge uncertainty."
    },
    "noiDung": {
     "vi": "Cột e/(N·v·m), đồ thị e – N; câu hỏi sai số.",
     "en": "Column e/(N·v·m), e – N graph; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập bảng chung, vẽ đồ thị, xét cột tỉ số.",
      "en": "T sets the task (slides 9–9): ask Ss to fill in the shared sheet, plot and check the ratio column.",
      "noi": [
       [
        "Add a column for the ratio.",
        "Thêm cột tỉ số."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc tính tay.",
      "en": "Groups work on devices or by hand.",
      "noi": [
       [
        "Is the ratio constant?",
        "Tỉ số có không đổi không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày quy luật.",
      "en": "Groups present the rule.",
      "noi": [
       [
        "The e.m.f. is proportional to the number of turns.",
        "e tỉ lệ với số vòng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật, chỉ ra nguồn sai số khi đo thật.",
      "en": "T sums up the rule and points out error sources in real measurements.",
      "noi": [
       [
        "Hand speed is not steady.",
        "Tốc độ tay không đều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: từ thông, định luật Faraday và định luật Lenz",
     "en": "Explain: magnetic flux, Faraday's law and Lenz's law"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu từ thông, định luật Faraday, Lenz song ngữ; giải bài ví dụ.",
     "en": "State flux, Faraday's and Lenz's laws in both languages; solve a worked example."
    },
    "noiDung": {
     "vi": "Φ = BS cosα, |e| = N|ΔΦ/Δt|, định luật Lenz; ví dụ 1,0 V.",
     "en": "Φ = BS cosα, |e| = N|ΔΦ/Δt|, Lenz's law; the 1.0 V example."
    },
    "sanPham": {
     "vi": "Vở ghi và lời giải ví dụ.",
     "en": "Notes and the worked example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu phát biểu quy luật từ số liệu, đối chiếu SGK, kiểm tra Lenz trên mô phỏng.",
      "en": "T sets the task (slides 10–11): ask Ss to state the rule from their data, compare with the textbook and check Lenz on the simulation.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say Lenz's law in English.",
        "Nói định luật Lenz bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "The induced current opposes the change.",
        "Dòng cảm ứng chống lại sự biến thiên."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt, nhấn mạnh góc α và đổi cm² sang m².",
      "en": "T sums up, stressing angle α and converting cm² to m².",
      "noi": [
       [
        "One square centimetre is ten to the minus four square metres.",
        "1 cm² = 10⁻⁴ m²."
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
     "vi": "Đánh giá, sửa lời giải sai của AI về góc α.",
     "en": "Judge and correct a wrong AI solution about angle α."
    },
    "noiDung": {
     "vi": "Lời giải AI dùng góc với mặt phẳng khung.",
     "en": "An AI solution using the angle with the plane."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa (2,0·10⁻³ Wb), câu lệnh mới.",
     "en": "The mistake named, the corrected answer (2.0·10⁻³ Wb) and a new prompt."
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
      "vi": "Nhóm vẽ hình, tìm lỗi, viết câu lệnh.",
      "en": "Groups sketch, find the mistake and write a prompt.",
      "noi": [
       [
        "Draw the normal first.",
        "Vẽ pháp tuyến trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "Alpha is measured from the normal.",
        "Alpha đo từ pháp tuyến."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm tra định nghĩa góc, thử trường hợp đặc biệt.",
      "en": "T concludes: check how the angle is defined and test special cases.",
      "noi": [
       [
        "We test a special case.",
        "Ta thử một trường hợp đặc biệt."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào máy phát điện, bếp từ; củng cố từ vựng.",
     "en": "Practise and apply to generators and induction cookers; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, mô phỏng máy phát điện, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, generator simulation, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, mở mô phỏng máy phát điện, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice, open the generator simulation, the game and the exit ticket.",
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
        "Why does the lamp get brighter?",
        "Vì sao đèn sáng hơn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "The flux changes faster.",
        "Từ thông biến thiên nhanh hơn."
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
    "vi": "Bài 16. Từ thông. Hiện tượng cảm ứng điện từ",
    "en": "Lesson 16. Magnetic flux. Electromagnetic induction"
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
      "vi": "Thí nghiệm thật với cuộn dây và điện kế → đo suất điện động cảm ứng trên mô phỏng 3D → tự rút ra định luật Faraday, Lenz → kiểm chứng, phản biện cùng AI",
      "en": "A real coil-and-galvanometer experiment → measure the induced e.m.f. on a 3D simulation → find Faraday's and Lenz's laws yourself → check and question them with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we make electricity with a magnet and a coil, without a battery.",
     "Chào cả lớp. Hôm nay ta tạo ra điện bằng nam châm và cuộn dây, không cần pin."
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
     "electromagnetic induction",
     "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "hiện tượng cảm ứng điện từ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-cam-ung-dien-tu (cuộn dây bán kính 2 cm, điện trở 10 Ω; e tỉ lệ N, độ mạnh nam châm và tốc độ) và vl12-may-phat-dien cho phần vận dụng. Bài cũ (vl12-bai16) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện, mô tả** thí nghiệm tạo ra dòng điện cảm ứng bằng nam châm và cuộn dây.",
       "en": "**Carry out and describe** an experiment that produces an induced current with a magnet and a coil."
      },
      {
       "vi": "**Đo suất điện động cảm ứng trên mô phỏng** khi đổi số vòng, tốc độ, độ mạnh nam châm; xử lí bằng bảng tính.",
       "en": "**Measure the induced e.m.f. on the simulation** while changing the number of turns, speed and magnet strength; analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** khái niệm từ thông Φ = BS cosα, định luật Faraday, định luật Lenz.",
       "en": "**State in Vietnamese and in English** magnetic flux Φ = BS cosα, Faraday's law and Lenz's law."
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
         "vi": "Xem nam châm, cuộn dây, điện kế; dự đoán",
         "en": "Watch a magnet, coil and galvanometer; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo e trên mô phỏng 3D của trang",
         "en": "Measure e on the site's 3D simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: e theo N, v, độ mạnh nam châm",
         "en": "Spreadsheet: e against N, v and magnet strength"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Từ thông, Faraday, Lenz song ngữ",
         "en": "Flux, Faraday and Lenz in two languages"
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
         "vi": "Đề có lời giải trên trang, máy phát điện, bếp từ",
         "en": "Practice test with solutions on the site, generators, induction cookers"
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
         "vi": "Tìm kiếm, lọc mô phỏng thí nghiệm (như PhET) về nam châm chuyển động qua cuộn dây làm xuất hiện dòng điện cảm ứng.",
         "en": "Search for and filter simulations (such as PhET) of a magnet moving through a coil and making an induced current."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ dữ liệu số (từ thông, suất điện động) để tính toán và kiểm chứng định luật Faraday.",
         "en": "Organise and store digital data (flux, emf) to calculate and check Faraday's law."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến (Padlet, Google Docs) để nhóm cùng viết báo cáo về chiều dòng điện cảm ứng theo định luật Lenz.",
         "en": "Suggest online tools (Padlet, Google Docs) so the group can write a report together on the direction of the induced current (Lenz's law)."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đề xuất giải pháp AI (mô hình lí thuyết) giúp tối ưu sản xuất điện từ năng lượng tái tạo, giảm lãng phí, vì lợi ích cộng đồng.",
         "en": "Suggest an AI solution (a theoretical model) to make renewable electricity production better, cut waste and help the community."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Cải tiến câu lệnh (prompt) để chatbot AI giải thích bài toán biến thiên từ thông; đánh giá tính bền vững, hiệu quả của sạc không dây tích hợp AI.",
         "en": "Improve prompts so an AI chatbot explains problems on changing flux; judge how sustainable and efficient AI wireless chargers are."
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
         "vi": "electromagnetic induction",
         "en": "electromagnetic induction"
        },
        {
         "vi": "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
         "en": "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/"
        },
        {
         "vi": "hiện tượng cảm ứng điện từ",
         "en": "hiện tượng cảm ứng điện từ"
        }
       ],
       [
        {
         "vi": "cross-sectional area",
         "en": "cross-sectional area"
        },
        {
         "vi": "/ˌkrɒs ˈsekʃənl ˈeəriə/",
         "en": "/ˌkrɒs ˈsekʃənl ˈeəriə/"
        },
        {
         "vi": "diện tích (tiết diện)",
         "en": "diện tích (tiết diện)"
        }
       ],
       [
        {
         "vi": "induced e.m.f.",
         "en": "induced e.m.f."
        },
        {
         "vi": "/ɪnˈdjuːst ˌiː em ˈef/",
         "en": "/ɪnˈdjuːst ˌiː em ˈef/"
        },
        {
         "vi": "suất điện động cảm ứng",
         "en": "suất điện động cảm ứng"
        }
       ],
       [
        {
         "vi": "induced current",
         "en": "induced current"
        },
        {
         "vi": "/ɪnˈdjuːst ˈkʌrənt/",
         "en": "/ɪnˈdjuːst ˈkʌrənt/"
        },
        {
         "vi": "dòng điện cảm ứng",
         "en": "dòng điện cảm ứng"
        }
       ],
       [
        {
         "vi": "Faraday's law",
         "en": "Faraday's law"
        },
        {
         "vi": "/ˈfærədeɪz lɔː/",
         "en": "/ˈfærədeɪz lɔː/"
        },
        {
         "vi": "định luật Faraday",
         "en": "định luật Faraday"
        }
       ],
       [
        {
         "vi": "Lenz's law",
         "en": "Lenz's law"
        },
        {
         "vi": "/ˈlentsɪz lɔː/",
         "en": "/ˈlentsɪz lɔː/"
        },
        {
         "vi": "định luật Lenz",
         "en": "định luật Lenz"
        }
       ],
       [
        {
         "vi": "magnetic flux linkage",
         "en": "magnetic flux linkage"
        },
        {
         "vi": "/mæɡˈnetɪk flʌks ˈlɪŋkɪdʒ/",
         "en": "/mæɡˈnetɪk flʌks ˈlɪŋkɪdʒ/"
        },
        {
         "vi": "từ thông móc vòng",
         "en": "từ thông móc vòng"
        }
       ],
       [
        {
         "vi": "weber",
         "en": "weber"
        },
        {
         "vi": "/ˈveɪbə(r)/",
         "en": "/ˈveɪbə(r)/"
        },
        {
         "vi": "vê-be (đơn vị từ thông)",
         "en": "vê-be (đơn vị từ thông)"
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
     "electromagnetic induction",
     "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "hiện tượng cảm ứng điện từ"
    ],
    [
     "cross-sectional area",
     "/ˌkrɒs ˈsekʃənl ˈeəriə/",
     "diện tích (tiết diện)"
    ],
    [
     "induced e.m.f.",
     "/ɪnˈdjuːst ˌiː em ˈef/",
     "suất điện động cảm ứng"
    ],
    [
     "induced current",
     "/ɪnˈdjuːst ˈkʌrənt/",
     "dòng điện cảm ứng"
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
    "vi": "Thí nghiệm thật: nam châm, cuộn dây và điện kế",
    "en": "Real experiment: a magnet, a coil and a galvanometer"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Nam châm, cuộn dây và điện kế – thí nghiệm quan sát",
       "en": "Magnet, coil and galvanometer – an observational experiment"
      },
      "yt": "AAD_aHLrbFQ",
      "nguon": "YouTube – kênh ISLE Physics, miễn phí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem kim điện kế khi nam châm đứng yên trong cuộn dây và khi nam châm chuyển động.",
        "en": "Watch the galvanometer needle when the magnet is still inside the coil and when it moves."
       },
       {
        "vi": "Kim lệch sang trái hay phải khi đưa nam châm vào và khi rút ra?",
        "en": "Does the needle swing left or right when the magnet goes in and when it comes out?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kim điện kế chỉ lệch khi",
       "en": "The galvanometer needle moves only when"
      },
      "chon": [
       {
        "vi": "nam châm chuyển động so với cuộn dây.",
        "en": "the magnet moves relative to the coil."
       },
       {
        "vi": "nam châm đứng yên trong cuộn dây.",
        "en": "the magnet stays still inside the coil."
       },
       {
        "vi": "cuộn dây có nhiều vòng.",
        "en": "the coil has many turns."
       },
       {
        "vi": "nam châm rất mạnh.",
        "en": "the magnet is very strong."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chỉ khi từ trường qua cuộn dây thay đổi mới có dòng điện. Hôm nay ta đo xem dòng điện ấy lớn nhỏ ra sao.",
       "en": "There is a current only when the magnetic field through the coil changes. Today we measure how big it is."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the needle. Nothing happens when the magnet stops.",
     "Các em xem kim. Nam châm dừng thì không có gì xảy ra."
    ]
   ],
   "hoiGV": [
    [
     "What changes when the magnet moves?",
     "Khi nam châm chuyển động, điều gì thay đổi?",
     "Số đường sức từ xuyên qua cuộn dây (từ thông)."
    ]
   ],
   "meo": "Có dụng cụ thì làm thật với cuộn dây biến áp học tập và micro-ampe kế, cho học sinh tự đưa nam châm ra vào."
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
      "vi": "Muốn kim điện kế lệch nhiều hơn, nhóm em sẽ làm gì? Chọn tất cả cách em nghĩ là đúng.",
      "en": "What would your group do to make the needle swing further? Choose every way you think works."
     }
    },
    {
     "ds": [
      {
       "vi": "A. Đưa nam châm vào nhanh hơn.",
       "en": "A. Push the magnet in faster."
      },
      {
       "vi": "B. Dùng cuộn dây nhiều vòng hơn.",
       "en": "B. Use a coil with more turns."
      },
      {
       "vi": "C. Dùng nam châm mạnh hơn.",
       "en": "C. Use a stronger magnet."
      },
      {
       "vi": "D. Giữ nam châm thật lâu trong cuộn dây.",
       "en": "D. Keep the magnet inside the coil for a long time."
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
   "meo": "Đáp án A, B, C. D sai vì nam châm đứng yên thì không có dòng điện."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo suất điện động cảm ứng trên mô phỏng 3D",
    "en": "Measure the induced e.m.f. on the 3D simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Cảm ứng điện từ (mô phỏng 3D của Góc Lý Tin)",
       "en": "Electromagnetic induction (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl12-cam-ung-dien-tu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; N = 500, nam châm 1,0 A·m², v = 0,50 m/s cho |e|max ≈ 337 mV, gấp đôi khi gấp đôi N, v hoặc độ mạnh nam châm",
      "ds": [
       {
        "vi": "Đặt N = 500 vòng, độ mạnh nam châm 1,0 A·m², v = 0,50 m/s. Bấm Đẩy nam châm qua cuộn dây, rồi Ghi số đo.",
        "en": "Set N = 500 turns, magnet strength 1.0 A·m², v = 0.50 m/s. Press Push the magnet through, then Record reading."
       },
       {
        "vi": "Lần lượt gấp đôi một đại lượng: v = 1,0 m/s; rồi N = 1000; rồi độ mạnh 2,0 A·m². Mỗi lần ghi |e|max.",
        "en": "Double one quantity at a time: v = 1.0 m/s, then N = 1000, then strength 2.0 A·m². Record |e|max each time."
       },
       {
        "vi": "Bấm Kéo ngược lại: chiều dòng điện đổi thế nào? Bật kim nam châm thử để xem đường sức.",
        "en": "Press Pull it back: how does the current's direction change? Tick test compasses to see the field lines."
       },
       {
        "vi": "Chọn tốc độ chạy 0,1× để quan sát kĩ. Máy yếu: bấm Xem 2D.",
        "en": "Choose 0.1× playback to watch closely. Slow device: press 2D view."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Double one thing at a time and record the peak e.m.f.",
     "Mỗi lần gấp đôi một đại lượng và ghi suất điện động lớn nhất."
    ]
   ],
   "lenh": [
    [
     "Change only one thing at a time.",
     "Mỗi lần chỉ đổi một đại lượng."
    ]
   ],
   "meo": "Nhấn mạnh phương pháp kiểm soát biến: mỗi lần chỉ đổi một đại lượng."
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
        "vi": "N (vòng)",
        "en": "N (turns)"
       },
       {
        "vi": "Nam châm (A·m²)",
        "en": "Magnet (A·m²)"
       },
       {
        "vi": "v (m/s)",
        "en": "v (m/s)"
       },
       {
        "vi": "|e|max (mV)",
        "en": "|e|max (mV)"
       }
      ],
      "hang": [
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "337",
         "en": "337"
        }
       ],
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "1,00",
         "en": "1.00"
        },
        {
         "vi": "674",
         "en": "674"
        }
       ],
       [
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "674",
         "en": "674"
        }
       ],
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "674",
         "en": "674"
        }
       ],
       [
        {
         "vi": "200",
         "en": "200"
        },
        {
         "vi": "1,0",
         "en": "1.0"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "135",
         "en": "135"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu đọc trên mô phỏng. Đẩy vào và kéo ra cho e ngược dấu.",
      "en": "Sample readings from the simulation. Pushing in and pulling out give e of opposite sign."
     }
    }
   ],
   "giang": [
    [
     "Doubling the speed doubles the e.m.f.",
     "Gấp đôi tốc độ thì suất điện động gấp đôi."
    ]
   ],
   "hoiGV": [
    [
     "What do faster speed, more turns and a stronger magnet have in common?",
     "Tốc độ lớn hơn, nhiều vòng hơn, nam châm mạnh hơn có điểm gì chung?",
     "Đều làm từ thông qua cuộn dây biến thiên nhanh hơn (hoặc qua nhiều vòng hơn)."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A, B, C đều đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tìm quy luật bằng bảng tính",
    "en": "Find the rule with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập bảng vào Google Trang tính chung của lớp. Thêm cột e/(N·v·m).",
       "en": "Enter the table into the class's shared Google Sheet. Add a column e/(N·v·m)."
      },
      {
       "vi": "Ghi thêm số đo với N = 100…1000 (giữ v, m). Vẽ e theo N, thêm đường xu hướng.",
       "en": "Add readings for N = 100…1000 (keeping v and m). Plot e against N and add a trendline."
      },
      {
       "vi": "Cột e/(N·v·m) có không đổi không?",
       "en": "Is the column e/(N·v·m) constant?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: e/(N·v·m) ≈ 1,35 mV cho mọi lần đo; đồ thị e – N là đường thẳng qua gốc. Vậy e tỉ lệ với N và với tốc độ biến thiên của từ thông.",
      "en": "Sample result: e/(N·v·m) ≈ 1.35 mV in every trial; the e – N graph is a straight line through the origin. So e is proportional to N and to how fast the flux changes."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật với điện kế, một nhóm được e lệch 5–8 % so với mô phỏng. Nguyên nhân hợp lí nhất?",
       "en": "Measuring for real with a galvanometer, a group's e differs by 5–8 % from the simulation. The most likely reason?"
      },
      "chon": [
       {
        "vi": "Tay đẩy nam châm không đều tốc độ, đọc kim khó chính xác.",
        "en": "Pushing by hand is not at a steady speed and the needle is hard to read exactly."
       },
       {
        "vi": "Định luật Faraday sai.",
        "en": "Faraday's law is wrong."
       },
       {
        "vi": "Cuộn dây hết điện.",
        "en": "The coil has run out of electricity."
       },
       {
        "vi": "Nam châm mất từ tính hoàn toàn.",
        "en": "The magnet has lost all its magnetism."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tốc độ tay không đều và đọc kim lệch là sai số thường gặp; mô phỏng giữ tốc độ không đổi nên số đo ổn định hơn.",
       "en": "An uneven hand speed and needle-reading errors are common; the simulation keeps the speed steady, so its readings are more stable."
      }
     }
    }
   ],
   "giang": [
    [
     "The e.m.f. is proportional to the number of turns.",
     "Suất điện động tỉ lệ với số vòng dây."
    ]
   ],
   "meo": "Năng lực số 1.1.NC1b, 1.3.NC1a, 2.4.NC1a (bảng tính chung)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Từ thông và hiện tượng cảm ứng điện từ",
    "en": "Magnetic flux and electromagnetic induction"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Từ thông qua diện tích S: Φ = BS cosα, α là góc giữa vectơ cảm ứng từ B và pháp tuyến n của mặt S. Đơn vị: vêbe (Wb), 1 Wb = 1 T·m².",
       "en": "Magnetic flux through area S: Φ = BS cosα, where α is the angle between B and the normal n to S. Unit: weber (Wb), 1 Wb = 1 T·m²."
      },
      {
       "vi": "Định luật Faraday: |e| = N·|ΔΦ/Δt|. Định luật Lenz: dòng điện cảm ứng có chiều sao cho từ trường của nó chống lại sự biến thiên từ thông sinh ra nó.",
       "en": "Faraday's law: |e| = N·|ΔΦ/Δt|. Lenz's law: the induced current flows in a direction whose magnetic field opposes the change in flux that caused it."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Hiện tượng cảm ứng điện từ: khi từ thông qua mạch kín biến thiên, trong mạch xuất hiện dòng điện cảm ứng.",
       "en": "Electromagnetic induction: when the flux through a closed circuit changes, an induced current flows in it."
      },
      {
       "vi": "Từ thông biến thiên khi B, S hoặc α thay đổi: đưa nam châm lại gần, bóp méo khung, quay khung.",
       "en": "The flux changes when B, S or α changes: moving a magnet closer, squeezing the loop, or turning it."
      },
      {
       "vi": "Đưa cực Bắc lại gần: cuộn dây tạo cực Bắc ở đầu đó để đẩy nam châm ra. Rút ra: tạo cực Nam để giữ lại.",
       "en": "Bring a north pole closer: the coil makes a north pole at that end to push it away. Pull it out: it makes a south pole to hold it back."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The induced current always opposes the change.",
     "Dòng điện cảm ứng luôn chống lại sự biến thiên."
    ]
   ],
   "lenh": [
    [
     "Say Lenz's law in English with your partner.",
     "Nói định luật Lenz bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "magnetic flux",
     "/mæɡˈnetɪk flʌks/",
     "từ thông"
    ],
    [
     "oppose",
     "/əˈpəʊz/",
     "chống lại"
    ]
   ],
   "meo": "Cho học sinh kiểm tra định luật Lenz trên mô phỏng bằng kim nam châm thử ở đầu cuộn dây."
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
      "vi": "Khung dây 100 vòng, diện tích mỗi vòng 50 cm², đặt vuông góc với từ trường đều. Cảm ứng từ giảm đều từ 0,20 T về 0 trong 0,10 s. Tính suất điện động cảm ứng.",
      "en": "A 100-turn coil, each turn 50 cm² in area, is perpendicular to a uniform field. The field falls steadily from 0.20 T to 0 in 0.10 s. Find the induced e.m.f."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi: S = 50 cm² = 5,0·10⁻³ m². Mặt khung vuông góc với B nên pháp tuyến song song B: α = 0, cosα = 1.",
       "en": "Convert: S = 50 cm² = 5.0·10⁻³ m². The coil is perpendicular to B, so its normal is parallel to B: α = 0, cosα = 1."
      },
      {
       "vi": "ΔΦ một vòng = 0,20 · 5,0·10⁻³ = 1,0·10⁻³ Wb.",
       "en": "ΔΦ per turn = 0.20 × 5.0·10⁻³ = 1.0·10⁻³ Wb."
      },
      {
       "vi": "|e| = N·ΔΦ/Δt = 100 · 1,0·10⁻³ / 0,10 = 1,0 V.",
       "en": "|e| = N·ΔΦ/Δt = 100 × 1.0·10⁻³ / 0.10 = 1.0 V."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Remember: one square centimetre is ten to the minus four square metres.",
     "Nhớ: 1 cm² bằng 10⁻⁴ m²."
    ]
   ],
   "meo": "Lỗi hay gặp: đổi cm² sang m² nhầm thành 10⁻²."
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
      "vi": "Đề: khung dây diện tích 0,010 m² trong từ trường đều B = 0,40 T; đường sức hợp với mặt phẳng khung góc 30°. Tính từ thông. Chatbot trả lời: “Φ = BS cos 30° = 0,40 · 0,010 · 0,866 ≈ 3,5·10⁻³ Wb.”",
      "en": "Problem: a loop of area 0.010 m² in a uniform field B = 0.40 T; the field lines make 30° with the plane of the loop. Find the flux. A chatbot answered: “Φ = BS cos 30° = 0.40 × 0.010 × 0.866 ≈ 3.5·10⁻³ Wb.”"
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
        "vi": "Lấy góc giữa B và mặt phẳng khung thay cho góc giữa B và pháp tuyến.",
        "en": "It used the angle between B and the plane instead of the angle between B and the normal."
       },
       {
        "vi": "Không đổi đơn vị diện tích.",
        "en": "It did not convert the area."
       },
       {
        "vi": "Dùng sai đơn vị Wb.",
        "en": "It used the wrong unit."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Góc với pháp tuyến α = 90° − 30° = 60°, nên Φ = 0,40 · 0,010 · 0,5 = 2,0·10⁻³ Wb. Kiểm tra: nếu đường sức nằm sát mặt khung (0°) thì không xuyên qua khung, Φ phải bằng 0, nhưng công thức của AI lại cho giá trị lớn nhất.",
       "en": "The angle to the normal is α = 90° − 30° = 60°, so Φ = 0.40 × 0.010 × 0.5 = 2.0·10⁻³ Wb. Check: field lines lying flat along the loop (0°) do not pass through it, so Φ must be 0, but the AI's formula gives its largest value."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: vẽ hình khung dây, pháp tuyến và đường sức; viết câu lệnh yêu cầu AI vẽ mô tả góc α trước khi tính.",
      "en": "Task: sketch the loop, its normal and the field lines; write a prompt asking the AI to describe angle α before calculating."
     }
    }
   ],
   "giang": [
    [
     "Alpha is the angle between B and the normal, not the plane.",
     "Alpha là góc giữa B và pháp tuyến, không phải mặt phẳng."
    ]
   ],
   "meo": "AI NLa, NLc: dùng trường hợp đặc biệt để kiểm chứng."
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
       "vi": "Vòng dây diện tích 20 cm² đặt vuông góc với từ trường đều B = 0,50 T. Từ thông qua vòng dây là",
       "en": "A loop of area 20 cm² is perpendicular to a uniform field B = 0.50 T. The flux through it is"
      },
      "chon": [
       {
        "vi": "1,0·10⁻³ Wb.",
        "en": "1.0·10⁻³ Wb."
       },
       {
        "vi": "10 Wb.",
        "en": "10 Wb."
       },
       {
        "vi": "1,0·10⁻² Wb.",
        "en": "1.0·10⁻² Wb."
       },
       {
        "vi": "0 Wb.",
        "en": "0 Wb."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Φ = BS = 0,50 · 20·10⁻⁴ = 1,0·10⁻³ Wb.",
       "en": "Φ = BS = 0.50 × 20·10⁻⁴ = 1.0·10⁻³ Wb."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đưa cực Nam của nam châm lại gần một đầu cuộn dây kín. Đầu đó của cuộn dây trở thành",
       "en": "A magnet's south pole is brought towards one end of a closed coil. That end of the coil becomes"
      },
      "chon": [
       {
        "vi": "cực Nam, đẩy nam châm.",
        "en": "a south pole, pushing the magnet away."
       },
       {
        "vi": "cực Bắc, hút nam châm.",
        "en": "a north pole, pulling the magnet in."
       },
       {
        "vi": "không có cực nào.",
        "en": "no pole at all."
       },
       {
        "vi": "lúc Nam lúc Bắc.",
        "en": "south and north in turn."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Theo định luật Lenz, cuộn dây chống lại việc nam châm lại gần nên tạo cực cùng tên để đẩy ra. Kiểm tra trên mô phỏng bằng kim nam châm thử.",
       "en": "By Lenz's law the coil opposes the magnet coming closer, so it makes a like pole to push it away. Check on the simulation with test compasses."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 16 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 16 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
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
   "phut": 6,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Máy phát điện và bếp từ",
    "en": "Generators and induction cookers"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Máy phát điện xoay chiều (mô phỏng 3D của Góc Lý Tin)",
       "en": "AC generator (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl12-may-phat-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; khung quay làm góc α đổi liên tục, đèn sáng theo suất điện động",
      "ds": [
       {
        "vi": "Quan sát khung dây quay trong từ trường: góc α giữa pháp tuyến và B thay đổi nên từ thông biến thiên.",
        "en": "Watch the coil turn in the field: the angle α between its normal and B keeps changing, so the flux changes."
       },
       {
        "vi": "Quay nhanh hơn thì đèn sáng thế nào? Giải thích bằng định luật Faraday.",
        "en": "How does the lamp change when the coil turns faster? Explain with Faraday's law."
       }
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Bếp từ: dòng điện xoay chiều trong cuộn dây dưới mặt bếp tạo từ trường biến thiên, sinh dòng điện cảm ứng (dòng Foucault) làm đáy nồi kim loại nóng lên.",
       "en": "Induction cooker: alternating current in a coil under the hob makes a changing field, which induces eddy currents that heat the metal pan."
      },
      {
       "vi": "Thảo luận: vì sao nồi nhôm mỏng hoặc nồi đất không dùng được trên bếp từ?",
       "en": "Discuss: why do thin aluminium pots and clay pots not work on an induction cooker?"
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "A generator turns a coil in a magnetic field to make electricity.",
     "Máy phát điện quay khung dây trong từ trường để tạo ra điện."
    ]
   ],
   "hoiGV": [
    [
     "Why does a clay pot not heat up?",
     "Vì sao nồi đất không nóng?",
     "Đất không dẫn điện nên không có dòng điện cảm ứng; nhôm mỏng dẫn điện quá tốt, không từ tính nên nóng rất kém."
    ]
   ],
   "meo": "Nối với bài sau về dòng điện xoay chiều."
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
        "electromagnetic induction",
        "hiện tượng cảm ứng điện từ"
       ],
       [
        "cross-sectional area",
        "diện tích (tiết diện)"
       ],
       [
        "induced e.m.f.",
        "suất điện động cảm ứng"
       ],
       [
        "induced current",
        "dòng điện cảm ứng"
       ],
       [
        "Faraday's law",
        "định luật Faraday"
       ],
       [
        "Lenz's law",
        "định luật Lenz"
       ],
       [
        "magnetic flux linkage",
        "từ thông móc vòng"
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
       "vi": "Viết định luật Lenz bằng tiếng Anh trong một câu.",
       "en": "Write Lenz's law in English in one sentence."
      },
      {
       "vi": "Nêu ba cách làm từ thông qua một khung dây biến thiên.",
       "en": "Give three ways to change the flux through a loop."
      },
      {
       "vi": "Từ thông qua cuộn 200 vòng giảm 2,0·10⁻³ Wb mỗi vòng trong 0,05 s. Tính |e|.",
       "en": "The flux through each turn of a 200-turn coil falls by 2.0·10⁻³ Wb in 0.05 s. Find |e|."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: |e| = 200 · 2,0·10⁻³ / 0,05 = 8,0 V.",
      "en": "Answer to question 3: |e| = 200 × 2.0·10⁻³ / 0.05 = 8.0 V."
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
      "vi": "Bài sau: dòng điện xoay chiều. Về nhà làm đề tự luyện Bài 16 trên Góc Lý Tin.",
      "en": "Next lesson: alternating current. At home, do the Lesson 16 practice test on Góc Lý Tin."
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
