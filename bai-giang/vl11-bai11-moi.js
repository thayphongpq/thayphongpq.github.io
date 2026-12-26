/* Bài giảng song ngữ – Bài 11. Sóng điện từ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai11.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: f = c/λ, c = 3·10⁸ m/s. Laser đỏ 650 nm → f ≈ 4,6·10¹⁴ Hz; điều khiển ti vi 940 nm → ≈ 3,2·10¹⁴ Hz (hồng ngoại); đèn tử ngoại 365 nm → ≈ 8,2·10¹⁴ Hz; Wi-Fi 2,4 GHz → λ = 0,125 m; FM 100 MHz → 3 m; AM 702 kHz → ≈ 427 m; X quang 50 pm → 6·10¹⁸ Hz. λ·f luôn bằng 3·10⁸ m/s. AI sai: sóng điện từ cần không khí để truyền, như âm.
   Bài cũ vl11-bai11 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai11-moi",
 "tomTat": "../#/bai/bai-11-song-dien-tu",
 "tieuDe": {
  "vi": "Bài 11. Sóng điện từ (khung Góc Lý Tin)",
  "en": "Lesson 11. Electromagnetic waves (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 12 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Điều khiển ti vi và điện thoại có camera (camera trước thường thấy hồng ngoại rõ hơn).",
     "en": "A TV remote and a phone camera (the front camera usually shows infrared better)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – mỗi nhóm trình bày vùng sóng của mình bằng tiếng Anh 2 phút (Name – Wavelength – Source – Uses – Dangers) và làm áp phích/sơ đồ tư duy song ngữ. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – each group gives a 2-minute English talk on its region (Name – Wavelength – Source – Uses – Dangers) and makes a bilingual poster or mind map. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 11 – Electromagnetic waves, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất; phiên âm bổ sung theo từ điển Anh–Anh.",
   "tuVung": [
    {
     "tu": "electromagnetic waves",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk weɪvz/",
     "nghia": "sóng điện từ",
     "cau": "Light, radio waves and X-rays are all examples of electromagnetic waves."
    },
    {
     "tu": "electromagnetic spectrum",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/",
     "nghia": "thang sóng điện từ",
     "cau": "Visible light is only a small part of the electromagnetic spectrum."
    },
    {
     "tu": "radio waves",
     "am": "/ˈreɪdiəʊ weɪvz/",
     "nghia": "sóng vô tuyến",
     "cau": "Radio waves are used to transmit television and radio signals."
    },
    {
     "tu": "microwaves",
     "am": "/ˈmaɪkrəweɪvz/",
     "nghia": "vi sóng (vi ba)",
     "cau": "Microwaves are commonly used to heat food in microwave ovens."
    },
    {
     "tu": "infrared radiation",
     "am": "/ˌɪnfrəˈred ˌreɪdiˈeɪʃn/",
     "nghia": "tia hồng ngoại",
     "cau": "Infrared radiation is used in thermal imaging cameras."
    },
    {
     "tu": "visible light",
     "am": "/ˈvɪzəbl laɪt/",
     "nghia": "ánh sáng nhìn thấy",
     "cau": "A prism separates visible light into different colours."
    },
    {
     "tu": "ultraviolet",
     "am": "/ˌʌltrəˈvaɪələt/",
     "nghia": "tia tử ngoại",
     "cau": "Excessive exposure to ultraviolet radiation can damage the skin."
    },
    {
     "tu": "X-rays",
     "am": "/ˈeks reɪz/",
     "nghia": "tia X (tia Rơn-ghen)",
     "cau": "Doctors use X-rays to examine broken bones."
    },
    {
     "tu": "gamma rays",
     "am": "/ˈɡæmə reɪz/",
     "nghia": "tia gamma",
     "cau": "Gamma rays are used to destroy cancer cells during radiotherapy."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, nêu đặc điểm",
       "en": "Defining and describing properties"
      },
      "mau": [
       "An electromagnetic wave is an electromagnetic field that travels through space.",
       "Electromagnetic waves are transverse waves. They can travel through a vacuum."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, sắp xếp theo thứ tự",
       "en": "Comparing and ordering"
      },
      "mau": [
       "Gamma rays have a shorter wavelength than X-rays.",
       "In order of increasing wavelength: gamma rays, X-rays, ultraviolet, visible light, infrared, microwaves, radio waves.",
       "Radio waves have the lowest frequency, whereas gamma rays have the highest."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu ứng dụng và tác hại",
       "en": "Describing uses and dangers"
      },
      "mau": [
       "Infrared radiation is used in remote controls.",
       "Too much ultraviolet radiation can damage the skin and the eyes."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán và kết luận vùng bức xạ",
       "en": "Calculating and identifying the region"
      },
      "mau": [
       "Using λ = c/f, the wavelength is … metres.",
       "This wavelength lies between … and …, so it belongs to the … region."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết bằng tiếng Anh khi trình bày vùng sóng của nhóm (tên, bước sóng, nguồn, ứng dụng, tác hại), sắp xếp các vùng theo bước sóng, đọc công thức λ = c/f, giải thích vì sao thợ hàn đeo mặt nạ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they present their group's region (name, wavelength, source, uses, dangers), order the regions by wavelength, read the formula λ = c/f, explain why welders wear masks and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sóng điện từ là điện từ trường lan truyền trong không gian; sóng ngang (E⃗ ⊥ B⃗ ⊥ phương truyền); truyền được trong chân không với tốc độ c = 3.10⁸ m/s; λ = c/f; thang sóng điện từ: vô tuyến, vi ba, hồng ngoại, nhìn thấy, tử ngoại, tia X, tia gamma – bước sóng, nguồn phát, tính chất, ứng dụng.",
     "en": "An electromagnetic wave is an electromagnetic field travelling through space; it is transverse (E⃗ ⊥ B⃗ ⊥ direction of travel); it travels through a vacuum at c = 3 × 10⁸ m/s; λ = c/f; the spectrum: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays – wavelengths, sources, properties and uses."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, so sánh các vùng sóng, trình bày sản phẩm nhóm, giải thích hiện tượng thực tế và chơi trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe and compare the regions, present the group product, explain real-life situations and play the games."
    },
    "cognition": {
     "vi": "Phân loại, sắp xếp theo bước sóng/tần số; tính λ, f để nhận biết vùng bức xạ; suy luận (vì sao vi ba dùng cho vệ tinh, vì sao tầng ozone bảo vệ sự sống); đánh giá độ tin cậy của thông tin về tác hại của sóng điện từ.",
     "en": "Classify and order by wavelength or frequency; calculate λ and f to identify a region; reason (why microwaves are used for satellites, why the ozone layer protects life); judge how reliable information about the dangers of electromagnetic waves is."
    },
    "culture": {
     "vi": "Điện thoại, wifi, truyền hình vệ tinh; đèn UV khử khuẩn, chụp X-quang; chống nắng ở biển Phú Quốc (tia tử ngoại); các nhà khoa học Faraday, Maxwell; tin đồn “sóng 5G gây bệnh”.",
     "en": "Phones, wifi, satellite TV; UV sterilising lamps, X-ray imaging; sun protection on the beaches of Phu Quoc (ultraviolet); the scientists Faraday and Maxwell; the rumour that “5G waves cause illness”."
    }
   },
   "phieu": {
    "tomTat": [
     "Electromagnetic waves are oscillating electric and magnetic fields that propagate through space. They are transverse waves.",
     "Electromagnetic waves travel through a vacuum at the speed of light, c = 3.0 × 10⁸ m/s, and λ = c/f.",
     "The electromagnetic spectrum consists of electromagnetic waves with a wide range of wavelengths and frequencies: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays."
    ],
    "viDu": {
     "de": "An electromagnetic wave has a wavelength of 1.5 × 10⁻⁶ m in a vacuum. (a) Calculate the frequency of the wave. (b) Identify the region of the electromagnetic spectrum to which it belongs. (c) State one application of this type of electromagnetic wave.",
     "buoc": [
      "Step 1 – Write down the known values and the formula: λ = 1.5 × 10⁻⁶ m, c = 3.0 × 10⁸ m/s; c = λf, so f = c/λ.",
      "Step 2 – Substitute: f = (3.0 × 10⁸)/(1.5 × 10⁻⁶) = 2.0 × 10¹⁴ Hz.",
      "Step 3 – Identify and conclude: 1.5 × 10⁻⁶ m = 1.5 μm lies between 0.76 μm and 1 mm, just beyond the red end of visible light, so the wave is infrared. Infrared radiation is used in thermal imaging, remote controls and optical-fibre communication."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which list of regions of the electromagnetic spectrum is in order of increasing wavelength from left to right?",
      "chon": [
       "gamma-ray → ultraviolet → infrared",
       "infrared → microwave → ultraviolet",
       "microwave → X-ray → infrared",
       "X-ray → ultraviolet → gamma-ray"
      ],
      "dung": 0,
      "dap": "A. Wavelength increases from gamma rays to ultraviolet to infrared."
     },
     {
      "loai": "ghep",
      "de": "Match each type of radiation with one use.",
      "cap": [
       [
        "radio waves",
        "television and radio signals"
       ],
       [
        "infrared radiation",
        "TV remote controls"
       ],
       [
        "ultraviolet",
        "sterilising medical tools"
       ],
       [
        "X-rays",
        "examining broken bones"
       ]
      ],
      "dap": "1 – television and radio signals; 2 – TV remote controls; 3 – sterilising medical tools; 4 – examining broken bones."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Electromagnetic waves are ______ waves. In a vacuum, all electromagnetic waves travel at the same speed of ______ m/s.",
      "dap": "transverse; 3.0 × 10⁸."
     },
     {
      "loai": "tinh",
      "de": "An electromagnetic wave has a wavelength of 20 nm. (a) Calculate its frequency. (b) Identify its region. (c) State one practical application.",
      "dap": "(a) f = c/λ = (3.0 × 10⁸)/(20 × 10⁻⁹) = 1.5 × 10¹⁶ Hz. (b) 20 nm lies between 1 nm and 380 nm: ultraviolet. (c) Killing bacteria, sterilising food and medical tools."
     },
     {
      "loai": "tinh",
      "de": "A satellite TV signal has a frequency of 12 GHz. (a) Calculate its wavelength. (b) Which region does it belong to? (c) Explain why this type of wave is suitable for satellite communication.",
      "dap": "(a) λ = c/f = (3.0 × 10⁸)/(12 × 10⁹) = 0.025 m = 2.5 cm. (b) Microwaves (about a few centimetres). (c) Microwaves travel in straight lines and pass through the ionosphere instead of being reflected, so they can reach a satellite and come back down."
     },
     {
      "loai": "tinh",
      "de": "Wave P has a wavelength of 600 nm, while wave Q has a frequency of 2.0 × 10¹⁸ Hz. (a) Calculate the frequency of P. (b) Calculate the wavelength of Q. (c) Which wave has the higher frequency? (d) Which wave has the shorter wavelength?",
      "dap": "(a) f = (3.0 × 10⁸)/(600 × 10⁻⁹) = 5.0 × 10¹⁴ Hz (visible light). (b) λ = (3.0 × 10⁸)/(2.0 × 10¹⁸) = 1.5 × 10⁻¹⁰ m = 0.15 nm (X-rays). (c) Q. (d) Q."
     },
     {
      "loai": "tinh",
      "de": "A space probe near Mars sends signals with a wavelength of 0.12 m. The probe is 2.25 × 10¹¹ m from Earth. (a) Calculate the frequency. (b) Calculate the time for the signal to reach Earth (c = 3.0 × 10⁸ m/s). (c) Explain why electromagnetic waves, not sound waves, are used.",
      "dap": "(a) f = (3.0 × 10⁸)/0.12 = 2.5 × 10⁹ Hz. (b) t = (2.25 × 10¹¹)/(3.0 × 10⁸) = 750 s = 12.5 minutes. (c) Space is almost a vacuum; sound needs a medium, but electromagnetic waves can travel through a vacuum."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement about electromagnetic waves is true or false.",
      "y": [
       {
        "en": "Electromagnetic waves can travel through a vacuum.",
        "dung": true
       },
       {
        "en": "In a vacuum, gamma rays travel faster than radio waves.",
        "dung": false
       },
       {
        "en": "Violet light has a higher frequency than red light.",
        "dung": true
       },
       {
        "en": "Electromagnetic waves are longitudinal waves.",
        "dung": false
       }
      ],
      "dap": "a True. b False: all electromagnetic waves travel at c in a vacuum. c True: violet has a shorter wavelength, so a higher frequency (about 7.9 × 10¹⁴ Hz compared with 3.9 × 10¹⁴ Hz). d False: they are transverse."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why a welder must wear a mask when using an electric arc.",
      "dap": "The electric arc is very hot and gives out strong ultraviolet radiation (and very bright light). Ultraviolet can burn the skin and damage the eyes, so the mask with a dark filter protects the face and the eyes."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 11, Lesson 11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ cấu trúc ví dụ mẫu và 5 câu của tài liệu; các số liệu trong tài liệu bị mất khi đọc (công thức dạng ảnh) nên bài giảng tự chọn số liệu (1,5 μm; 20 nm; 12 GHz; 600 nm và 2,0.10¹⁸ Hz; 0,12 m và 2,25.10¹¹ m) và đã tính lại; thêm câu nối cột, điền khuyết, đúng/sai và câu giải thích (theo SGK tr.46)."
   },
   "docCongThuc": [
    [
     "c = 3.0 × 10⁸ m/s",
     "c equals three point oh times ten to the eight metres per second",
     "The speed of all electromagnetic waves in a vacuum."
    ],
    [
     "λ = c/f",
     "lambda equals c over f",
     "The wavelength equals the speed of light divided by the frequency."
    ],
    [
     "f = c/λ",
     "f equals c over lambda",
     "A shorter wavelength means a higher frequency."
    ],
    [
     "0.38 μm – 0.76 μm",
     "from nought point three eight to nought point seven six micrometres",
     "The wavelength range of visible light."
    ],
    [
     "2.4 GHz",
     "two point four gigahertz",
     "A common wifi frequency: 2.4 × 10⁹ hertz."
    ],
    [
     "E⃗ ⊥ B⃗",
     "E is perpendicular to B",
     "The electric field and the magnetic field are at right angles."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được sóng điện từ là gì, là sóng ngang, truyền được trong chân không với cùng tốc độ c = 3.10⁸ m/s.",
      "en": "States what an electromagnetic wave is, that it is transverse and that all electromagnetic waves travel through a vacuum at the same speed c = 3 × 10⁸ m/s."
     },
     {
      "vi": "Liệt kê đúng thứ tự và bậc độ lớn bước sóng của các vùng trong thang sóng điện từ; nêu nguồn phát, ứng dụng chính.",
      "en": "Lists the regions of the spectrum in the right order with the order of magnitude of their wavelengths; gives their main sources and uses."
     },
     {
      "vi": "Dùng λ = c/f để tính và nhận biết vùng bức xạ, có đơn vị.",
      "en": "Uses λ = c/f to calculate and identify the region, with units."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electromagnetic spectrum, radio waves, microwaves, infrared radiation, ultraviolet, X-rays, gamma rays.",
      "en": "Uses the key words correctly: electromagnetic spectrum, radio waves, microwaves, infrared radiation, ultraviolet, X-rays, gamma rays."
     },
     {
      "vi": "So sánh bằng shorter/longer, higher/lower, whereas; đọc đúng “lambda equals c over f”.",
      "en": "Compares with shorter/longer, higher/lower, whereas; reads “lambda equals c over f” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Kể tên 7 vùng của thang sóng điện từ theo thứ tự bước sóng giảm dần (bằng tiếng Anh).",
      "en": "Name the 7 regions of the spectrum in order of decreasing wavelength (in English)."
     },
     {
      "vi": "Đài FM phát sóng tần số 100 MHz. Tính bước sóng. (Đáp số: 3 m)",
      "en": "An FM station broadcasts at 100 MHz. Calculate the wavelength. (Answer: 3 m)"
     },
     {
      "vi": "Nêu một ứng dụng và một tác hại của tia tử ngoại.",
      "en": "Give one use and one danger of ultraviolet radiation."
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
     "vi": "Thí nghiệm nhìn tia hồng ngoại; dự đoán.",
     "en": "See infrared in class; predict."
    },
    "noiDung": {
     "vi": "Điều khiển ti vi, camera điện thoại; câu dự đoán.",
     "en": "TV remote and phone camera; prediction question."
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
     "vi": "Chọn từng nguồn, ghi λ, f, miền.",
     "en": "Choose each source and record λ, f and band."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-thang-song-dien-tu; bảng số liệu.",
     "en": "Simulation vl11-thang-song-dien-tu; data table."
    },
    "sanPham": {
     "vi": "Bảng λ, f, miền.",
     "en": "A table of λ, f, band."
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
     "vi": "Tính λ·f, sắp xếp các miền theo λ.",
     "en": "Work out λ·f and order the bands by λ."
    },
    "noiDung": {
     "vi": "Bảng tính, số mũ, trục lôgarit.",
     "en": "Spreadsheet, scientific notation, log axis."
    },
    "sanPham": {
     "vi": "Bảng và kết luận.",
     "en": "Table and conclusion."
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
     "vi": "Kiến thức: sóng điện từ và thang sóng điện từ",
     "en": "Explain: electromagnetic waves and the EM spectrum"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu tính chất sóng điện từ, thang sóng song ngữ.",
     "en": "State the properties of EM waves and the spectrum in both languages."
    },
    "noiDung": {
     "vi": "Sóng ngang, truyền được trong chân không với c = 3·10⁸ m/s; c = λf.",
     "en": "Transverse, travel in a vacuum at c = 3 × 10⁸ m/s; c = λf."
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
     "vi": "Phản biện lời giải AI nói sóng điện từ cần môi trường.",
     "en": "Question an AI claim that EM waves need a medium."
    },
    "noiDung": {
     "vi": "Lời giải AI, ví dụ thực tế.",
     "en": "The AI solution and real examples."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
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
     "vi": "Luyện tập, vận dụng vào Wi-Fi, X quang, an toàn tia tử ngoại; củng cố từ vựng.",
     "en": "Practise and apply to Wi-Fi, X-rays and UV safety; review vocabulary."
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
    "vi": "Bài 11. Sóng điện từ",
    "en": "Lesson 11. Electromagnetic waves"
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
      "vi": "Nhìn tia hồng ngoại của điều khiển ti vi qua camera điện thoại → đọc bước sóng, tần số các nguồn trên thang sóng điện từ mô phỏng → tự kiểm chứng λf = c → kiểm chứng, phản biện cùng AI",
      "en": "See a TV remote's infrared through a phone camera → read wavelength and frequency of sources on the simulated spectrum → check λf = c yourself → check and question it with AI"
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
     "Good morning, class. Your phone, the microwave oven and the X-ray machine all use the same kind of wave. Which one?",
     "Chào cả lớp. Điện thoại, lò vi sóng và máy chụp X quang cùng dùng một loại sóng. Đó là sóng gì?"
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
     "electromagnetic waves",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪvz/",
     "sóng điện từ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-thang-song-dien-tu (thanh trượt bước sóng thang lôgarit 10⁻¹³–10⁵ m, các nguồn chọn sẵn: côban-60, X quang, đèn tử ngoại, laser đỏ 650 nm, điều khiển ti vi 940 nm, lò vi sóng 2,45 GHz, Wi-Fi 2,4 GHz, FM 100 MHz, AM 702 kHz; c = 3·10⁸ m/s). Bài cũ (vl11-bai11) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** sóng điện từ và các miền của thang sóng điện từ.",
       "en": "**Recognise** electromagnetic waves and the bands of the electromagnetic spectrum."
      },
      {
       "vi": "**Đọc bước sóng, tần số các nguồn trên mô phỏng**, dùng bảng tính kiểm tra λf = c.",
       "en": "**Read wavelength and frequency of sources on the simulation** and use a spreadsheet to check λf = c."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** tính chất của sóng điện từ và thứ tự các miền.",
       "en": "**State the properties of EM waves and the order of the bands in Vietnamese and in English**."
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
         "vi": "Nhìn hồng ngoại qua camera; dự đoán",
         "en": "See infrared through a camera; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc λ, f trên mô phỏng",
         "en": "Read λ and f on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: λ·f, thang lôgarit",
         "en": "Spreadsheet: λ·f, log scale"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thang sóng điện từ song ngữ",
         "en": "The EM spectrum in two languages"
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
         "vi": "Đề có lời giải trên trang, Wi-Fi, X quang",
         "en": "Practice test with solutions on the site, Wi-Fi, X-rays"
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
         "vi": "Tìm kiếm, lọc thông tin trên môi trường số về bậc độ lớn bước sóng của các bức xạ (từ sóng vô tuyến đến tia gamma) và ứng dụng của chúng.",
         "en": "Search for and filter digital information on the wavelengths of the radiations (from radio waves to gamma rays) and their uses."
        }
       ],
       [
        {
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu, nội dung số về tính chất của sóng điện từ (phản xạ, khúc xạ, giao thoa) để hiểu bản chất sóng ngang.",
         "en": "Judge digital data and content on the properties of electromagnetic waves (reflection, refraction, interference) to understand that they are transverse."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sơ đồ tư duy số hoặc bài trình chiếu hệ thống hoá thang sóng điện từ và tốc độ truyền sóng trong chân không.",
         "en": "Make a digital mind map or slideshow that organises the spectrum and the speed of the waves in a vacuum."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đề xuất giải pháp AI tối ưu vùng phủ sóng, giảm điện năng tiêu thụ của trạm phát sóng vì lợi ích cộng đồng.",
         "en": "Suggest AI solutions that optimise network coverage and cut the energy used by base stations, for the good of the community."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI hỗ trợ học tập để tìm kiếm, hệ thống hoá thông tin về thang sóng; cải tiến câu lệnh (prompt) để hỏi sâu về ứng dụng trong y tế, kĩ thuật.",
         "en": "Use AI learning tools to find and organise information about the spectrum; improve your prompts to ask more deeply about uses in medicine and engineering."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Có trách nhiệm, an toàn khi tiếp cận thông tin về tác động của sóng điện từ đến sức khoẻ; phân biệt dữ liệu khoa học với tin giả do AI tạo ra.",
         "en": "Be responsible and safe with information about the health effects of electromagnetic waves; tell scientific evidence from fake news made by AI."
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
         "vi": "electromagnetic waves",
         "en": "electromagnetic waves"
        },
        {
         "vi": "/ɪˌlektrəʊmæɡˈnetɪk weɪvz/",
         "en": "/ɪˌlektrəʊmæɡˈnetɪk weɪvz/"
        },
        {
         "vi": "sóng điện từ",
         "en": "sóng điện từ"
        }
       ],
       [
        {
         "vi": "electromagnetic spectrum",
         "en": "electromagnetic spectrum"
        },
        {
         "vi": "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/",
         "en": "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/"
        },
        {
         "vi": "thang sóng điện từ",
         "en": "thang sóng điện từ"
        }
       ],
       [
        {
         "vi": "radio waves",
         "en": "radio waves"
        },
        {
         "vi": "/ˈreɪdiəʊ weɪvz/",
         "en": "/ˈreɪdiəʊ weɪvz/"
        },
        {
         "vi": "sóng vô tuyến",
         "en": "sóng vô tuyến"
        }
       ],
       [
        {
         "vi": "microwaves",
         "en": "microwaves"
        },
        {
         "vi": "/ˈmaɪkrəweɪvz/",
         "en": "/ˈmaɪkrəweɪvz/"
        },
        {
         "vi": "vi sóng (vi ba)",
         "en": "vi sóng (vi ba)"
        }
       ],
       [
        {
         "vi": "infrared radiation",
         "en": "infrared radiation"
        },
        {
         "vi": "/ˌɪnfrəˈred ˌreɪdiˈeɪʃn/",
         "en": "/ˌɪnfrəˈred ˌreɪdiˈeɪʃn/"
        },
        {
         "vi": "tia hồng ngoại",
         "en": "tia hồng ngoại"
        }
       ],
       [
        {
         "vi": "visible light",
         "en": "visible light"
        },
        {
         "vi": "/ˈvɪzəbl laɪt/",
         "en": "/ˈvɪzəbl laɪt/"
        },
        {
         "vi": "ánh sáng nhìn thấy",
         "en": "ánh sáng nhìn thấy"
        }
       ],
       [
        {
         "vi": "ultraviolet",
         "en": "ultraviolet"
        },
        {
         "vi": "/ˌʌltrəˈvaɪələt/",
         "en": "/ˌʌltrəˈvaɪələt/"
        },
        {
         "vi": "tia tử ngoại",
         "en": "tia tử ngoại"
        }
       ],
       [
        {
         "vi": "X-rays",
         "en": "X-rays"
        },
        {
         "vi": "/ˈeks reɪz/",
         "en": "/ˈeks reɪz/"
        },
        {
         "vi": "tia X (tia Rơn-ghen)",
         "en": "tia X (tia Rơn-ghen)"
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
     "electromagnetic waves",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪvz/",
     "sóng điện từ"
    ],
    [
     "electromagnetic spectrum",
     "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/",
     "thang sóng điện từ"
    ],
    [
     "radio waves",
     "/ˈreɪdiəʊ weɪvz/",
     "sóng vô tuyến"
    ],
    [
     "microwaves",
     "/ˈmaɪkrəweɪvz/",
     "vi sóng (vi ba)"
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
    "vi": "Thí nghiệm thật tại lớp: nhìn thấy tia hồng ngoại",
    "en": "Real experiment in class: seeing infrared"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhìn thẳng vào đầu điều khiển ti vi và bấm nút: mắt có thấy ánh sáng không?",
       "en": "Look at the end of a TV remote and press a button: can your eyes see any light?"
      },
      {
       "vi": "Mở camera điện thoại, hướng vào đầu điều khiển và bấm nút.",
       "en": "Open your phone camera, point it at the remote and press a button."
      },
      {
       "vi": "So sánh điều em thấy.",
       "en": "Compare what you see."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Camera thấy đèn nhấp nháy nhưng mắt không thấy vì",
       "en": "The camera sees a flashing light but your eyes don't because"
      },
      "chon": [
       {
        "vi": "điều khiển phát tia hồng ngoại, mắt không cảm nhận được nhưng cảm biến camera thì có.",
        "en": "the remote sends infrared, which our eyes can't detect but the camera sensor can."
       },
       {
        "vi": "điều khiển hết pin.",
        "en": "the remote's battery is flat."
       },
       {
        "vi": "camera tạo ra ánh sáng.",
        "en": "the camera makes the light."
       },
       {
        "vi": "đó là sóng âm.",
        "en": "it is a sound wave."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hồng ngoại là sóng điện từ có bước sóng dài hơn ánh sáng đỏ.",
       "en": "Infrared is an EM wave with a longer wavelength than red light."
      }
     }
    }
   ],
   "giang": [
    [
     "Our eyes see only a small part of the spectrum.",
     "Mắt ta chỉ thấy một phần nhỏ của thang sóng."
    ]
   ],
   "meo": "Một số camera sau có kính lọc hồng ngoại; nếu không thấy, thử camera trước."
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
      "vi": "Sóng Wi-Fi và ánh sáng đỏ, sóng nào có bước sóng dài hơn?",
      "en": "Wi-Fi waves or red light: which has the longer wavelength?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Wi-Fi.",
       "en": "A. Wi-Fi."
      },
      {
       "vi": "B. Ánh sáng đỏ.",
       "en": "B. Red light."
      },
      {
       "vi": "C. Bằng nhau.",
       "en": "C. They are the same."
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
   "meo": "Đáp án A (12,5 cm so với 650 nm)."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc thang sóng điện từ trên mô phỏng",
    "en": "Read the EM spectrum on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thang sóng điện từ (mô phỏng của Góc Lý Tin)",
       "en": "The electromagnetic spectrum (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-thang-song-dien-tu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; laser đỏ 650 nm cho f ≈ 4,6·10¹⁴ Hz",
      "ds": [
       {
        "vi": "Chọn lần lượt: X quang, đèn tử ngoại, laser đỏ, điều khiển ti vi, Wi-Fi, đài FM, đài AM. Ghi λ, f, miền sóng.",
        "en": "Choose in turn: X-ray, UV lamp, red laser, TV remote, Wi-Fi, FM radio, AM radio. Record λ, f and band."
       },
       {
        "vi": "Kéo thanh trượt qua vùng ánh sáng nhìn thấy: từ màu nào đến màu nào?",
        "en": "Drag the slider through visible light: from which colour to which?"
       },
       {
        "vi": "Quan sát cột λ·f.",
        "en": "Look at the λ·f column."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Longer wavelength means lower frequency.",
     "Bước sóng dài hơn thì tần số thấp hơn."
    ]
   ],
   "lenh": [
    [
     "Put the sources in order of wavelength.",
     "Sắp xếp các nguồn theo bước sóng."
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
        "vi": "Nguồn",
        "en": "Source"
       },
       {
        "vi": "λ",
        "en": "λ"
       },
       {
        "vi": "f (Hz)",
        "en": "f (Hz)"
       },
       {
        "vi": "Miền",
        "en": "Band"
       }
      ],
      "hang": [
       [
        {
         "vi": "X quang",
         "en": "Medical X-ray"
        },
        {
         "vi": "50 pm",
         "en": "50 pm"
        },
        {
         "vi": "6·10¹⁸",
         "en": "6·10¹⁸"
        },
        {
         "vi": "tia X",
         "en": "X-rays"
        }
       ],
       [
        {
         "vi": "Đèn soi tiền",
         "en": "UV lamp"
        },
        {
         "vi": "365 nm",
         "en": "365 nm"
        },
        {
         "vi": "8,2·10¹⁴",
         "en": "8.2 × 10¹⁴"
        },
        {
         "vi": "tử ngoại",
         "en": "ultraviolet"
        }
       ],
       [
        {
         "vi": "Laser đỏ",
         "en": "Red laser"
        },
        {
         "vi": "650 nm",
         "en": "650 nm"
        },
        {
         "vi": "4,6·10¹⁴",
         "en": "4.6 × 10¹⁴"
        },
        {
         "vi": "nhìn thấy",
         "en": "visible"
        }
       ],
       [
        {
         "vi": "Điều khiển ti vi",
         "en": "TV remote"
        },
        {
         "vi": "940 nm",
         "en": "940 nm"
        },
        {
         "vi": "3,2·10¹⁴",
         "en": "3.2 × 10¹⁴"
        },
        {
         "vi": "hồng ngoại",
         "en": "infrared"
        }
       ],
       [
        {
         "vi": "Wi-Fi",
         "en": "Wi-Fi"
        },
        {
         "vi": "12,5 cm",
         "en": "12.5 cm"
        },
        {
         "vi": "2,4·10⁹",
         "en": "2.4 × 10⁹"
        },
        {
         "vi": "vi sóng",
         "en": "microwaves"
        }
       ],
       [
        {
         "vi": "Đài AM",
         "en": "AM radio"
        },
        {
         "vi": "427 m",
         "en": "427 m"
        },
        {
         "vi": "7,0·10⁵",
         "en": "7.0 × 10⁵"
        },
        {
         "vi": "vô tuyến",
         "en": "radio"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "All of them travel at the speed of light.",
     "Tất cả đều truyền với tốc độ ánh sáng."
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
    "vi": "Kiểm tra λf = c bằng bảng tính",
    "en": "Check λf = c in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập λ (m) và f (Hz) dạng số mũ, ví dụ 6,5E-7 và 4,6E14.",
       "en": "Enter λ (m) and f (Hz) in scientific form, e.g. 6.5E-7 and 4.6E14."
      },
      {
       "vi": "Cột λ·f: giá trị có giống nhau không?",
       "en": "Column λ·f: are the values the same?"
      },
      {
       "vi": "Vẽ f theo λ với hai trục thang lôgarit.",
       "en": "Plot f against λ with both axes on a log scale."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: λ·f ≈ 3·10⁸ m/s với mọi nguồn; trên trục lôgarit, các điểm nằm trên một đường thẳng dốc xuống.",
      "en": "Sample result: λ·f ≈ 3 × 10⁸ m/s for every source; on log axes the points lie on a straight line sloping down."
     }
    }
   ],
   "giang": [
    [
     "A log scale fits a huge range on one graph.",
     "Thang lôgarit chứa được khoảng giá trị rất rộng trên một đồ thị."
    ]
   ],
   "meo": "Năng lực số: số mũ khoa học, trục lôgarit."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sóng điện từ",
    "en": "Electromagnetic waves"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sóng điện từ là điện từ trường lan truyền trong không gian; là sóng ngang, điện trường và từ trường dao động vuông góc với nhau và với phương truyền.",
       "en": "An EM wave is an electromagnetic field spreading through space; it is transverse, with the electric and magnetic fields at right angles to each other and to the direction of travel."
      },
      {
       "vi": "Truyền được trong chân không với tốc độ c = 3·10⁸ m/s; c = λf.",
       "en": "It travels in a vacuum at c = 3 × 10⁸ m/s; c = λf."
      },
      {
       "vi": "Thang sóng điện từ theo bước sóng giảm dần: sóng vô tuyến, vi sóng, hồng ngoại, ánh sáng nhìn thấy (đỏ → tím), tử ngoại, tia X, tia gamma.",
       "en": "The spectrum in order of decreasing wavelength: radio, microwaves, infrared, visible (red → violet), ultraviolet, X-rays, gamma rays."
      }
     ]
    }
   ],
   "giang": [
    [
     "Electromagnetic waves need no medium.",
     "Sóng điện từ không cần môi trường."
    ]
   ],
   "lenh": [
    [
     "Name the bands from longest to shortest wavelength.",
     "Kể các miền từ bước sóng dài nhất đến ngắn nhất."
    ]
   ],
   "tu": [
    [
     "electromagnetic spectrum",
     "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/",
     "thang sóng điện từ"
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
      "vi": "Một đài phát thanh FM phát ở tần số 99,9 MHz. Tính bước sóng.",
      "en": "An FM station broadcasts at 99.9 MHz. Find its wavelength."
     }
    },
    {
     "ds": [
      {
       "vi": "λ = c/f = 3·10⁸/(99,9·10⁶) ≈ 3,0 m.",
       "en": "λ = c/f = 3 × 10⁸/(99.9 × 10⁶) ≈ 3.0 m."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Mega means a million.",
     "Mega nghĩa là một triệu."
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
      "vi": "Câu hỏi: sóng điện từ có truyền được trong chân không không? Chatbot: “Không. Giống sóng âm, sóng điện từ cần không khí để truyền.”",
      "en": "Question: can EM waves travel through a vacuum? A chatbot: “No. Like sound, EM waves need air to travel.”"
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
        "vi": "Sóng điện từ truyền được trong chân không; ánh sáng Mặt Trời và tín hiệu vệ tinh đi qua khoảng không vũ trụ tới Trái Đất.",
        "en": "EM waves travel through a vacuum; sunlight and satellite signals cross empty space to reach Earth."
       },
       {
        "vi": "Sóng điện từ là sóng dọc.",
        "en": "EM waves are longitudinal."
       },
       {
        "vi": "Sóng âm truyền trong chân không.",
        "en": "Sound travels in a vacuum."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bằng chứng: ta vẫn thấy Mặt Trời và nhận được tín hiệu GPS.",
       "en": "Evidence: we see the Sun and receive GPS signals."
      }
     }
    }
   ],
   "giang": [
    [
     "Light from the Sun crosses empty space.",
     "Ánh sáng Mặt Trời đi qua khoảng không trống."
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
       "vi": "Sóng điện từ có bước sóng 0,1 nm thuộc miền",
       "en": "An EM wave with a wavelength of 0.1 nm is"
      },
      "chon": [
       {
        "vi": "tia X.",
        "en": "an X-ray."
       },
       {
        "vi": "sóng vô tuyến.",
        "en": "a radio wave."
       },
       {
        "vi": "hồng ngoại.",
        "en": "infrared."
       },
       {
        "vi": "ánh sáng nhìn thấy.",
        "en": "visible light."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "0,1 nm = 10⁻¹⁰ m, nằm trong miền tia X.",
       "en": "0.1 nm = 10⁻¹⁰ m, in the X-ray band."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 11 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sóng điện từ quanh ta",
    "en": "EM waves around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Điện thoại, Wi-Fi, Bluetooth dùng vi sóng; radio dùng sóng vô tuyến.",
       "en": "Phones, Wi-Fi and Bluetooth use microwaves; radio uses radio waves."
      },
      {
       "vi": "Tia tử ngoại từ Mặt Trời gây cháy nắng: nên đội mũ, bôi kem chống nắng buổi trưa.",
       "en": "Ultraviolet from the Sun causes sunburn: wear a hat and sunscreen at midday."
      },
      {
       "vi": "Tia X dùng chụp xương; nhân viên phải mặc áo chì để bảo vệ.",
       "en": "X-rays image bones; staff wear lead aprons for protection."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: miền sóng nào dùng trong camera đo thân nhiệt?",
      "en": "Discuss: which band do body-temperature cameras use?"
     }
    }
   ],
   "giang": [
    [
     "Different bands, different uses.",
     "Mỗi miền sóng có ứng dụng riêng."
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
        "electromagnetic waves",
        "sóng điện từ"
       ],
       [
        "electromagnetic spectrum",
        "thang sóng điện từ"
       ],
       [
        "radio waves",
        "sóng vô tuyến"
       ],
       [
        "microwaves",
        "vi sóng (vi ba)"
       ],
       [
        "infrared radiation",
        "tia hồng ngoại"
       ],
       [
        "visible light",
        "ánh sáng nhìn thấy"
       ],
       [
        "ultraviolet",
        "tia tử ngoại"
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
       "vi": "Kể các miền sóng điện từ theo thứ tự bước sóng giảm dần, bằng tiếng Anh.",
       "en": "List the EM bands in order of decreasing wavelength, in English."
      },
      {
       "vi": "Viết công thức liên hệ c, λ, f.",
       "en": "Write the relation between c, λ and f."
      },
      {
       "vi": "f = 6·10¹⁴ Hz. Tính λ.",
       "en": "f = 6 × 10¹⁴ Hz. Find λ."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: λ = 5·10⁻⁷ m = 500 nm.",
      "en": "Answer to question 3: λ = 5 × 10⁻⁷ m = 500 nm."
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
      "vi": "Bài sau: giao thoa sóng. Về nhà làm đề tự luyện Bài 11 trên Góc Lý Tin.",
      "en": "Next lesson: wave interference. At home, do the Lesson 11 practice test on Góc Lý Tin."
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
