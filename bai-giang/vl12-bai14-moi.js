/* Bài giảng song ngữ – Bài 14. Từ trường – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai14.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng dây thẳng B = 2·10⁻⁷·I/r: I = 5 A, r = 1; 2; 4; 5 cm → 100; 50; 25; 20 μT, B·r = 100 μT·cm; I = 10 A, r = 2 cm → 100 μT (B·r/I = 20 μT·cm/A). Dòng điện hướng ra phía người xem, kim dò ở bên phải dây → cực Bắc chỉ lên trên (đường sức ngược chiều kim đồng hồ). Ống dây mặc định (hàng trên ⊗, hàng dưới ⊙): bên trong từ trường hướng sang trái, đầu trái là cực Bắc. Đo thật: B·r = 98; 103; 101; 97 μT·cm → trung bình 100, lệch ≤ 3 %. Luyện tập: 60 μT ở 2 cm → ở 6 cm còn 20 μT.
   Bài cũ vl12-bai14 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai14-moi",
 "tomTat": "../#/bai/bai-14-tu-truong",
 "tieuDe": {
  "vi": "Bài 14. Từ trường (khung Góc Lý Tin)",
  "en": "Lesson 14. Magnetic fields (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 19 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Nam châm thẳng, vài kim nam châm thử, mạt sắt, tấm nhựa trong; đoạn dây đồng thẳng và ống dây, pin hoặc nguồn một chiều, khoá K.",
     "en": "A bar magnet, a few plotting compasses, iron filings, a clear plastic sheet; a straight copper wire and a coil, a cell or DC supply, a switch."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; thay bằng báo cáo nhóm ngắn bằng tiếng Anh (ảnh từ phổ, sơ đồ đường sức và 3–5 câu mô tả theo mẫu câu của bài). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic field chapter, so groups write a short English report (a photo of the field pattern, a field-line diagram and 3–5 sentences using the lesson's sentence frames). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.14, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "magnetic field",
     "am": "/mæɡˈnetɪk fiːld/",
     "nghia": "từ trường",
     "cau": "A magnetic field is an example of a field of force produced either by moving charges or by permanent magnets."
    },
    {
     "tu": "magnetic field line",
     "am": "/mæɡˈnetɪk fiːld laɪn/",
     "nghia": "đường sức từ",
     "cau": "We represent a magnetic field by drawing magnetic field lines that show its direction and strength."
    },
    {
     "tu": "permanent magnet",
     "am": "/ˈpɜːmənənt ˈmæɡnət/",
     "nghia": "nam châm vĩnh cửu",
     "cau": "A permanent magnet, such as a bar magnet, produces a magnetic field without any electric current."
    },
    {
     "tu": "electric current",
     "am": "/ɪˈlektrɪk ˈkʌrənt/",
     "nghia": "dòng điện",
     "cau": "An electric current is a flow of charge carriers that can generate a magnetic field in the surrounding space."
    },
    {
     "tu": "straight wire",
     "am": "/streɪt ˈwaɪə(r)/",
     "nghia": "dây dẫn thẳng",
     "cau": "You can sketch magnetic field patterns due to the current in a long straight wire."
    },
    {
     "tu": "circular coil",
     "am": "/ˈsɜːkjələ kɔɪl/",
     "nghia": "cuộn dây tròn",
     "cau": "A flat circular coil carrying a current produces a concentrated magnetic field pattern at its centre."
    },
    {
     "tu": "solenoid",
     "am": "/ˈsəʊlənɔɪd/",
     "nghia": "ống dây",
     "cau": "The magnetic field due to the current in a solenoid is increased by an iron core."
    },
    {
     "tu": "magnetic flux density",
     "am": "/mæɡˈnetɪk flʌks ˈdensəti/",
     "nghia": "cảm ứng từ",
     "cau": "Magnetic flux density is a vector quantity, often denoted by B, that describes the magnitude and direction of the magnetic field at a point."
    },
    {
     "tu": "right-hand grip rule",
     "am": "/ˌraɪt hænd ˈɡrɪp ruːl/",
     "nghia": "quy tắc nắm bàn tay phải",
     "cau": "The right-hand grip rule is a practical method used to determine the direction of the magnetic field around a current-carrying conductor."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, nêu nguồn gốc",
       "en": "Defining and naming sources"
      },
      "mau": [
       "A magnetic field is a field of force around a magnet or an electric current.",
       "A magnetic field is produced by permanent magnets or by electric currents."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hình dạng từ phổ, đường sức",
       "en": "Describing field patterns and field lines"
      },
      "mau": [
       "The filings are dense near the poles, so the field is strong there.",
       "Around a straight wire, the field lines are concentric circles."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định chiều bằng quy tắc",
       "en": "Finding a direction with a rule"
      },
      "mau": [
       "Point your thumb in the direction of the current; your fingers curl in the direction of the field lines.",
       "Using the right-hand grip rule, the left end of the solenoid is the north pole."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán và kiểm chứng",
       "en": "Predicting and checking"
      },
      "mau": [
       "I predict that the needle will turn because there is a magnetic field around the wire.",
       "The result agrees with / does not agree with my prediction."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đoán ô chữ, mô tả ảnh từ phổ của nhóm, giải thích đáp án luyện tập bằng quy tắc nắm bàn tay phải, sửa câu sai trong trò chơi đúng – sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they solve the crossword, describe their group's photo of the field pattern, explain practice answers with the right-hand grip rule, correct the false statements in the true–false game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Tương tác từ; khái niệm và biểu hiện của từ trường; hướng của từ trường; đường sức từ và tính chất; từ trường của dòng điện thẳng dài và ống dây; quy tắc nắm bàn tay phải.",
     "en": "Magnetic interactions; what a magnetic field is and how it shows itself; the field direction; field lines and their properties; the fields of a long straight current and a solenoid; the right-hand grip rule."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả từ phổ, nêu chiều đường sức và báo cáo kết quả thí nghiệm.",
     "en": "Use the key words and the sentence frames in b) to define, describe field patterns, state the direction of field lines and report experimental results."
    },
    "cognition": {
     "vi": "Quan sát, so sánh từ phổ; suy luận chiều đường sức từ kim nam châm thử; vận dụng quy tắc nắm bàn tay phải; kiểm chứng hình ảnh của AI bằng tính chất đường sức.",
     "en": "Observe and compare field patterns; infer the direction of field lines from a test needle; apply the right-hand grip rule; check AI-made pictures against the properties of field lines."
    },
    "culture": {
     "vi": "La bàn và từ trường Trái Đất trong đi biển của ngư dân; nam châm điện, tàu đệm từ; giữ thẻ từ, thiết bị điện tử xa nam châm mạnh.",
     "en": "The compass and the Earth's magnetic field in fishermen's navigation; electromagnets and maglev trains; keeping magnetic cards and electronic devices away from strong magnets."
    }
   },
   "phieu": {
    "tomTat": [
     "A magnetic field is a field of force produced either by moving charges (electric currents) or by permanent magnets.",
     "We represent a magnetic field by field lines. The direction of a field line at any point is the direction of the magnetic flux density vector at that point; outside a magnet, field lines point from the north pole to the south pole. Field lines never cross; they are closer together where the field is stronger.",
     "The right-hand grip rule gives the direction of the magnetic field produced by a current. It helps us sketch the field patterns of a long straight wire (concentric circles), a flat circular coil and a long solenoid (nearly uniform inside, like a bar magnet outside)."
    ],
    "viDu": {
     "de": "A long straight wire carries a direct current vertically upwards. A small compass is placed on a horizontal plane directly to the east of the wire. In which direction does the north pole of the compass needle point because of the current? (Ignore the Earth's magnetic field.)",
     "buoc": [
      "Step 1 – Identify the known values: the current flows vertically upwards; the compass is due east of the wire; we need the direction of the magnetic field at that point.",
      "Step 2 – Apply the rule: right-hand grip rule – point your right thumb upwards along the current and curl your fingers around the wire; the fingers show the circular field lines (anticlockwise when viewed from above).",
      "Step 3 – Conclude: at the point due east of the wire, the curled fingers point horizontally towards the north, so the magnetic field there is directed north and the north pole of the needle points north."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "magnetic field line",
        "đường sức từ"
       ],
       [
        "permanent magnet",
        "nam châm vĩnh cửu"
       ],
       [
        "solenoid",
        "ống dây"
       ],
       [
        "magnetic flux density",
        "cảm ứng từ"
       ],
       [
        "right-hand grip rule",
        "quy tắc nắm bàn tay phải"
       ]
      ],
      "dap": "1 – đường sức từ; 2 – nam châm vĩnh cửu; 3 – ống dây; 4 – cảm ứng từ; 5 – quy tắc nắm bàn tay phải."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A magnetic field is produced by permanent ______ or by electric ______. Outside a magnet, field lines point from the ______ pole to the ______ pole.",
      "dap": "magnets; currents; north; south."
     },
     {
      "loai": "giaiThich",
      "de": "Define a magnetic field and state two sources that can produce it.",
      "dap": "A magnetic field is a field of force (a form of matter) around magnets and electric currents; it exerts a magnetic force on a magnet or a current placed in it. Two sources: permanent magnets and electric currents (moving charges)."
     },
     {
      "loai": "chon",
      "de": "Which statement about magnetic field lines is correct?",
      "chon": [
       "Two field lines can cross near a pole.",
       "Field lines are closed curves; outside a magnet they go from the north pole to the south pole.",
       "Field lines are further apart where the field is stronger.",
       "Field lines start on positive charges at rest."
      ],
      "dung": 1,
      "dap": "B. Field lines never cross, are closer where the field is stronger and are closed curves; a charge at rest has no magnetic field."
     },
     {
      "loai": "chon",
      "de": "A long straight wire carries a current into the page. What do the magnetic field lines around it look like, seen from the front?",
      "chon": [
       "Concentric circles, clockwise",
       "Concentric circles, anticlockwise",
       "Straight lines parallel to the wire",
       "Straight lines going out from the wire"
      ],
      "dung": 0,
      "dap": "A. Point the right thumb into the page: the fingers curl clockwise, so the field lines are clockwise concentric circles."
     },
     {
      "loai": "dungSai",
      "de": "A long vertical straight wire carries a current upwards. Some small compasses are placed on a horizontal card around the wire.",
      "y": [
       {
        "en": "The magnetic field lines are concentric circles centred on the wire.",
        "dung": true
       },
       {
        "en": "Viewed from above, the field lines go clockwise.",
        "dung": false
       },
       {
        "en": "The magnetic field is stronger closer to the wire.",
        "dung": true
       },
       {
        "en": "If the current is reversed, all the compass needles turn round to point the opposite way.",
        "dung": true
       }
      ],
      "dap": "a True. b False: thumb upwards, fingers curl anticlockwise when viewed from above. c True: the field lines are closer together near the wire. d True: reversing the current reverses the field (ignoring the Earth's field)."
     },
     {
      "loai": "giaiThich",
      "de": "A current flows clockwise in a flat circular coil when viewed from above. Use the right-hand grip rule to decide whether the top face of the coil acts as a north pole or a south pole.",
      "dap": "Curl the fingers of the right hand clockwise (as seen from above) in the direction of the current: the thumb points downwards, so the field inside the coil points down and leaves through the bottom face. Field lines leave a north pole, so the bottom face is a north pole and the top face acts as a south pole."
     },
     {
      "loai": "giaiThich",
      "de": "Two bar magnets are placed in a straight line with their north poles facing each other. Describe the magnetic interaction between them and the field pattern in the region between the two poles.",
      "dap": "Like poles repel, so the magnets push each other apart. Between the poles the field lines from each north pole curve away sideways and do not cross; at the midpoint there is a neutral point where the two fields cancel and there are no field lines."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 14 (Lesson 12.14), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); ví dụ mẫu đã thêm “bỏ qua từ trường Trái Đất” (tại điểm phía Đông, từ trường của dòng điện cũng hướng Bắc như từ trường Trái Đất, nên nếu không nói rõ thì kim chỉ Bắc không chứng tỏ được gì); câu 2 và câu 4 của tài liệu (vẽ từ phổ) chuyển thành câu trắc nghiệm, đúng/sai và câu mô tả; thêm câu nối cột, điền khuyết và câu về tính chất đường sức. Đã kiểm tra lại mọi đáp án (cuộn dây dòng điện cùng chiều kim đồng hồ nhìn từ trên: mặt trên là cực Nam)."
   },
   "docCongThuc": [
    [
     "B⃗",
     "vector B / B vector",
     "The magnetic flux density: it shows the direction and strength of the magnetic field at a point (its size and unit, the tesla, come in Lesson 15)."
    ],
    [
     "N → S",
     "from north to south",
     "Outside a magnet, field lines go from the north pole to the south pole."
    ],
    [
     "S → N",
     "from south to north",
     "The direction of the field at a point is the south-to-north direction of a test compass needle at rest there."
    ],
    [
     "⊙ / ⊗",
     "a dot: current out of the page; a cross: current into the page",
     "Symbols for a current perpendicular to the page."
    ],
    [
     "I ↑ ⇒ anticlockwise",
     "current upwards, so the field lines go anticlockwise (seen from above)",
     "The right-hand grip rule for a vertical straight wire."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng khái niệm, nguồn gốc và biểu hiện của từ trường; hướng của từ trường theo kim nam châm thử.",
      "en": "States correctly what a magnetic field is, its sources and how it shows itself; gives the field direction using a test needle."
     },
     {
      "vi": "Mô tả, vẽ đúng đường sức từ của nam châm thẳng, dòng điện thẳng dài, ống dây và nêu được tính chất đường sức.",
      "en": "Describes and draws the field lines of a bar magnet, a long straight current and a solenoid correctly and gives the properties of field lines."
     },
     {
      "vi": "Dùng đúng quy tắc nắm bàn tay phải để xác định chiều đường sức và cực của ống dây, cuộn dây.",
      "en": "Uses the right-hand grip rule correctly to find the direction of field lines and the poles of a solenoid or coil."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: magnetic field, magnetic field line, solenoid, right-hand grip rule.",
      "en": "Uses the key words correctly: magnetic field, magnetic field line, solenoid, right-hand grip rule."
     },
     {
      "vi": "Mô tả được từ phổ và chiều đường sức bằng câu theo mẫu (“Outside the magnet, the field lines go from …”).",
      "en": "Describes field patterns and field-line directions with the sentence frames (“Outside the magnet, the field lines go from …”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai nguồn tạo ra từ trường (nói bằng tiếng Anh).",
      "en": "Name two sources of a magnetic field, in English."
     },
     {
      "vi": "Dây dẫn thẳng có dòng điện hướng ra khỏi mặt phẳng hình vẽ. Đường sức từ có chiều nào?",
      "en": "A straight wire carries a current out of the page. In which direction do the field lines go?"
     },
     {
      "vi": "Ghép đúng nghĩa: solenoid, magnetic field line, right-hand grip rule; viết một câu tiếng Anh dùng từ “solenoid”.",
      "en": "Give the meanings of solenoid, magnetic field line and right-hand grip rule; write one English sentence with the word “solenoid”."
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
     "vi": "Gợi tò mò về từ trường của dòng điện; dự đoán.",
     "en": "Spark curiosity about the field of a current; predict."
    },
    "noiDung": {
     "vi": "Video mạt sắt quanh dây thẳng; câu dự đoán hướng kim.",
     "en": "Iron-filings video; compass prediction question."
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
     "vi": "Dò từ trường bằng kim nam châm trên mô phỏng.",
     "en": "Probe the field with a compass on the simulation."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-tu-truong: nam châm, dây thẳng, ống dây.",
     "en": "The vl12-tu-truong simulation: magnet, wire, solenoid."
    },
    "sanPham": {
     "vi": "Bảng số liệu của nhóm.",
     "en": "Each group's data table."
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
     "vi": "Xử lí số liệu: số chỉ tỉ lệ nghịch với r.",
     "en": "Analyse: the reading is inversely proportional to r."
    },
    "noiDung": {
     "vi": "Bảng tính B·r, đồ thị số chỉ – 1/r; câu hỏi sai số.",
     "en": "Spreadsheet B·r, reading against 1/r; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận có sai số.",
     "en": "The graph and a conclusion with uncertainty."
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
     "vi": "Kiến thức: từ trường, đường sức từ và quy tắc nắm tay phải",
     "en": "Explain: magnetic fields, field lines and the right-hand grip rule"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm từ trường, đường sức, quy tắc nắm tay phải song ngữ.",
     "en": "State the field, field lines and the grip rule in both languages."
    },
    "noiDung": {
     "vi": "Khái niệm, tính chất đường sức; nắm tay phải cho dây thẳng và ống dây.",
     "en": "Definitions, properties of field lines; the grip rule for a wire and a solenoid."
    },
    "sanPham": {
     "vi": "Vở ghi, hình từ phổ.",
     "en": "Notes and field-pattern pictures."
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
     "vi": "Đánh giá, sửa lời giải sai của AI.",
     "en": "Judge and correct a wrong AI solution."
    },
    "noiDung": {
     "vi": "Lời giải AI dùng nhầm cách nắm tay của ống dây cho dây thẳng.",
     "en": "An AI answer that uses the solenoid grip for a straight wire."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa, câu lệnh mới.",
     "en": "The mistake named, the corrected answer and a new prompt."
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
     "vi": "Luyện tập, vận dụng vào nam châm điện, la bàn; củng cố từ vựng.",
     "en": "Practise and apply to electromagnets and compasses; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, nam châm điện, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, electromagnets, card game, exit ticket."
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
    "vi": "Chương III. Từ trường",
    "en": "Chapter III. Magnetic fields"
   },
   "tieu": {
    "vi": "Bài 14. Từ trường",
    "en": "Lesson 14. Magnetic fields"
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
      "vi": "Video mạt sắt quanh dây dẫn thật → dò từ trường bằng kim nam châm trên mô phỏng của trang → bảng số liệu, đồ thị → đường sức từ và quy tắc nắm tay phải → phản biện AI",
      "en": "Iron filings around a real wire → probe the field with a compass on the site's simulation → data table and graph → field lines and the right-hand grip rule → question the AI"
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
     "Good morning, class. Today we will look for something we cannot see: the magnetic field.",
     "Chào cả lớp. Hôm nay ta đi tìm một thứ không nhìn thấy được: từ trường."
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
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-tu-truong (mô phỏng mới viết 22/12/2026: nam châm thẳng, dòng điện thẳng, ống dây; kim thử, kim dò kéo được, cảm biến đọc μT theo B = 2·10⁻⁷I/r). Độ lớn cảm ứng từ và tesla để sang Bài 15 như Phụ lục I; bước 3 chỉ dùng số chỉ cảm biến để thấy từ trường yếu dần khi ra xa dây. Bài cũ (vl12-bai14) vẫn giữ để so sánh."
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
       "vi": "**Quan sát** từ phổ và dùng kim nam châm thử để tìm hướng của từ trường.",
       "en": "**Observe** field patterns and use test compasses to find the direction of a magnetic field."
      },
      {
       "vi": "**Dò từ trường trên mô phỏng** của nam châm thẳng, dòng điện thẳng và ống dây; ghi bảng số liệu.",
       "en": "**Probe the field on the simulation** for a bar magnet, a straight wire and a solenoid; record a data table."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** khái niệm từ trường, đường sức từ và quy tắc nắm tay phải.",
       "en": "**State in Vietnamese and in English** what a magnetic field and field lines are, and the right-hand grip rule."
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
         "vi": "Xem mạt sắt quanh dây thật; dự đoán",
         "en": "Watch iron filings round a real wire; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Dò từ trường bằng kim trên mô phỏng của trang",
         "en": "Probe the field with a compass on the site's simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: B·r, đồ thị số chỉ – 1/r",
         "en": "Spreadsheet: B·r, reading against 1/r"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Từ trường, đường sức, nắm tay phải",
         "en": "Magnetic field, field lines, grip rule"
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
         "vi": "Đề có lời giải trên trang, nam châm điện",
         "en": "Practice test with solutions on the site, electromagnets"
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
         "vi": "Tìm kiếm, lọc mô phỏng 3D và hình ảnh từ phổ của các loại nam châm và dòng điện.",
         "en": "Search for and filter 3D simulations and pictures of the field patterns of magnets and currents."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Dùng phần mềm đồ hoạ vẽ sơ đồ đường sức từ, biểu diễn hướng của từ trường tại các điểm.",
         "en": "Use graphics software to draw field-line diagrams and show the field direction at some points."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến để nhóm cùng làm báo cáo thí nghiệm từ phổ bằng mạt sắt.",
         "en": "Suggest online tools so your group can write the iron-filing experiment report together."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI hoặc mô phỏng 3D nhận diện mẫu hình từ phổ trong ảnh thí nghiệm; so sánh hình ảnh từ trường do AI tạo ra với thực nghiệm.",
         "en": "Use AI tools or 3D simulations to recognise field patterns in experiment photos; compare AI-made pictures of fields with the experiment."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng từ trường: dữ liệu nguồn từ → thuật toán vẽ đường sức → hiển thị đồ hoạ.",
         "en": "Describe a field-simulation system: data about the sources → line-drawing algorithm → graphic display."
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
         "vi": "magnetic field",
         "en": "magnetic field"
        },
        {
         "vi": "/mæɡˈnetɪk fiːld/",
         "en": "/mæɡˈnetɪk fiːld/"
        },
        {
         "vi": "từ trường",
         "en": "từ trường"
        }
       ],
       [
        {
         "vi": "magnetic field line",
         "en": "magnetic field line"
        },
        {
         "vi": "/mæɡˈnetɪk fiːld laɪn/",
         "en": "/mæɡˈnetɪk fiːld laɪn/"
        },
        {
         "vi": "đường sức từ",
         "en": "đường sức từ"
        }
       ],
       [
        {
         "vi": "permanent magnet",
         "en": "permanent magnet"
        },
        {
         "vi": "/ˈpɜːmənənt ˈmæɡnət/",
         "en": "/ˈpɜːmənənt ˈmæɡnət/"
        },
        {
         "vi": "nam châm vĩnh cửu",
         "en": "nam châm vĩnh cửu"
        }
       ],
       [
        {
         "vi": "electric current",
         "en": "electric current"
        },
        {
         "vi": "/ɪˈlektrɪk ˈkʌrənt/",
         "en": "/ɪˈlektrɪk ˈkʌrənt/"
        },
        {
         "vi": "dòng điện",
         "en": "dòng điện"
        }
       ],
       [
        {
         "vi": "straight wire",
         "en": "straight wire"
        },
        {
         "vi": "/streɪt ˈwaɪə(r)/",
         "en": "/streɪt ˈwaɪə(r)/"
        },
        {
         "vi": "dây dẫn thẳng",
         "en": "dây dẫn thẳng"
        }
       ],
       [
        {
         "vi": "circular coil",
         "en": "circular coil"
        },
        {
         "vi": "/ˈsɜːkjələ kɔɪl/",
         "en": "/ˈsɜːkjələ kɔɪl/"
        },
        {
         "vi": "cuộn dây tròn",
         "en": "cuộn dây tròn"
        }
       ],
       [
        {
         "vi": "solenoid",
         "en": "solenoid"
        },
        {
         "vi": "/ˈsəʊlənɔɪd/",
         "en": "/ˈsəʊlənɔɪd/"
        },
        {
         "vi": "ống dây",
         "en": "ống dây"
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
         "vi": "cảm ứng từ",
         "en": "cảm ứng từ"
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
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ],
    [
     "magnetic field line",
     "/mæɡˈnetɪk fiːld laɪn/",
     "đường sức từ"
    ],
    [
     "permanent magnet",
     "/ˈpɜːmənənt ˈmæɡnət/",
     "nam châm vĩnh cửu"
    ],
    [
     "electric current",
     "/ɪˈlektrɪk ˈkʌrənt/",
     "dòng điện"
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
    "vi": "Thí nghiệm thật: mạt sắt quanh dây dẫn",
    "en": "Real experiment: iron filings around a wire"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Từ phổ của dòng điện thẳng bằng mạt sắt",
       "en": "Iron filings around a current-carrying wire"
      },
      "yt": "eUdDIdnqTtE",
      "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một dây dẫn thẳng đứng xuyên qua tấm bìa có rắc mạt sắt.",
        "en": "A vertical wire goes through a card sprinkled with iron filings."
       },
       {
        "vi": "Cho dòng điện lớn chạy qua dây, gõ nhẹ tấm bìa. Mạt sắt xếp thành hình gì?",
        "en": "A large current flows in the wire and the card is tapped. What shape do the filings make?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mạt sắt xếp thành những vòng tròn quanh dây vì",
       "en": "The filings line up in circles around the wire because"
      },
      "chon": [
       {
        "vi": "dòng điện tạo ra từ trường quanh dây.",
        "en": "the current makes a magnetic field around the wire."
       },
       {
        "vi": "dây nóng lên đẩy mạt sắt ra.",
        "en": "the hot wire pushes the filings away."
       },
       {
        "vi": "tấm bìa bị nhiễm điện.",
        "en": "the card becomes charged."
       },
       {
        "vi": "mạt sắt bị dây hút thẳng vào.",
        "en": "the wire pulls the filings straight in."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dòng điện sinh ra từ trường; mỗi mạt sắt thành một kim nam châm nhỏ, xếp theo đường sức từ. Hôm nay ta tìm hình dạng và chiều của các đường ấy.",
       "en": "A current makes a magnetic field; each filing becomes a tiny magnet and lines up along a field line. Today we find the shape and direction of those lines."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch how the filings move when the card is tapped.",
     "Các em xem mạt sắt chuyển động khi gõ nhẹ tấm bìa."
    ]
   ],
   "hoiGV": [
    [
     "What would a compass do near this wire?",
     "Một kim nam châm đặt gần dây này sẽ thế nào?",
     "Kim quay, nằm theo tiếp tuyến của vòng tròn quanh dây."
    ]
   ],
   "meo": "Không có mạng: làm thí nghiệm Ơ-xtét, đặt kim nam châm dưới dây đồng nằm theo hướng Bắc – Nam, nối pin chạm nhanh, kim quay."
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
      "vi": "Nhìn dây dẫn từ một đầu: dòng điện hướng ra phía em. Một kim nam châm đặt bên phải dây. Cực Bắc của kim sẽ chỉ",
      "en": "Look along the wire from one end: the current comes towards you. A compass sits to the right of the wire. Its north end will point"
     }
    },
    {
     "ds": [
      {
       "vi": "A. ra xa dây, sang phải.",
       "en": "A. away from the wire, to the right."
      },
      {
       "vi": "B. lên trên, vuông góc với đường nối kim và dây.",
       "en": "B. upwards, at right angles to the line from the wire."
      },
      {
       "vi": "C. về phía dây, sang trái.",
       "en": "C. towards the wire, to the left."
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
    "vi": "Dò từ trường trên mô phỏng",
    "en": "Probe the field on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Từ trường của nam châm, dòng điện thẳng và ống dây (mô phỏng của Góc Lý Tin)",
       "en": "Magnetic fields of a magnet, a straight wire and a solenoid (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-tu-truong.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "22/12/2026: chạy thử; I = 5 A, r = 2 cm cho 50 μT, kim chỉ lên trên, khớp B = 2·10⁻⁷I/r và quy tắc nắm tay phải",
      "ds": [
       {
        "vi": "Chọn Nam châm thẳng, bật Hiện kim nam châm thử. Đường sức đi ra từ cực nào, vào cực nào?",
        "en": "Choose Bar magnet and turn on the test compasses. Which pole do the lines leave, and which do they enter?"
       },
       {
        "vi": "Chọn Dòng điện thẳng, kéo kim dò đi một vòng quanh dây. Kiểm tra dự đoán ở bước 1. Đổi chiều dòng điện.",
        "en": "Choose Straight wire and drag the probe once round the wire. Check your prediction from step 1. Reverse the current."
       },
       {
        "vi": "Giữ I = 5 A, đặt kim dò ở r = 1; 2; 4; 5 cm, bấm Ghi số đo. Rồi I = 10 A ở r = 2 cm.",
        "en": "Keep I = 5 A, put the probe at r = 1, 2, 4 and 5 cm and press Record reading. Then I = 10 A at r = 2 cm."
       },
       {
        "vi": "Chọn Ống dây: đầu nào là cực Bắc? Đổi chiều dòng điện thì sao?",
        "en": "Choose Solenoid: which end is the north pole? What happens when you reverse the current?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Move the compass slowly round the wire. Watch its north end.",
     "Kéo kim từ từ quanh dây. Các em nhìn cực Bắc của kim."
    ]
   ],
   "lenh": [
    [
     "Record five readings, please.",
     "Các em ghi năm số đo."
    ]
   ],
   "meo": "Kim dò lớn kéo được bằng chuột hoặc ngón tay; thanh trượt r đặt kim đúng khoảng cách cho nhanh."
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
        "vi": "r (cm)",
        "en": "r (cm)"
       },
       {
        "vi": "Hướng kim",
        "en": "Compass points"
       },
       {
        "vi": "Số chỉ (μT)",
        "en": "Reading (μT)"
       },
       {
        "vi": "B·r (μT·cm)",
        "en": "B·r (μT·cm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "lên trên",
         "en": "upwards"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "100",
         "en": "100"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "lên trên",
         "en": "upwards"
        },
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "100",
         "en": "100"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "lên trên",
         "en": "upwards"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "100",
         "en": "100"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "lên trên",
         "en": "upwards"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "100",
         "en": "100"
        }
       ],
       [
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "lên trên",
         "en": "upwards"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "200",
         "en": "200"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu, kim dò ở bên phải dây, dòng điện hướng ra phía người xem. Ống dây (mặc định): bên trong từ trường hướng sang trái, đầu trái là cực Bắc.",
      "en": "Sample readings with the probe to the right of the wire and the current towards the viewer. Solenoid (default): inside, the field points left, so the left end is north."
     }
    }
   ],
   "giang": [
    [
     "Twice as far from the wire, the reading is half.",
     "Xa dây gấp đôi thì số chỉ còn một nửa."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the compass when the current is reversed?",
     "Đổi chiều dòng điện thì kim thế nào?",
     "Kim quay ngược lại 180°: đường sức đổi chiều."
    ]
   ],
   "meo": "Hàng đầu tiên trả lời dự đoán: cực Bắc chỉ lên trên (đáp án B)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Từ trường yếu dần khi ra xa dây",
    "en": "The field gets weaker away from the wire"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập I, r và số chỉ vào bảng tính. Thêm cột B·r và cột 1/r.",
       "en": "Enter I, r and the reading in a spreadsheet. Add a column B·r and a column 1/r."
      },
      {
       "vi": "Vẽ số chỉ theo 1/r (I = 5 A): có phải đường thẳng qua gốc?",
       "en": "Plot the reading against 1/r (I = 5 A): is it a straight line through the origin?"
      },
      {
       "vi": "So sánh hai hàng r = 2 cm: I tăng gấp đôi thì số chỉ thế nào?",
       "en": "Compare the two rows at r = 2 cm: when I doubles, what happens to the reading?"
      },
      {
       "vi": "Đường sức vẽ mau ở gần dây, thưa ở xa dây. Điều đó khớp với số chỉ không?",
       "en": "Field lines are drawn close together near the wire and far apart further out. Does that match the readings?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: B·r = 100 μT·cm ở mọi khoảng cách (I = 5 A), nên số chỉ tỉ lệ nghịch với r và tỉ lệ thuận với I.",
      "en": "Sample result: B·r = 100 μT·cm at every distance (I = 5 A), so the reading is inversely proportional to r and proportional to I."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một nhóm đo thật bằng cảm biến từ của điện thoại được B·r = 98; 103; 101; 97 μT·cm. Kết luận?",
       "en": "A group measuring for real with a phone's magnetic sensor got B·r = 98, 103, 101 and 97 μT·cm. Conclusion?"
      },
      "chon": [
       {
        "vi": "B·r ≈ 100 μT·cm, không đổi trong phạm vi sai số khoảng ± 3 %.",
        "en": "B·r ≈ 100 μT·cm, constant within an uncertainty of about ± 3 %."
       },
       {
        "vi": "Từ trường mạnh lên khi ra xa dây.",
        "en": "The field gets stronger away from the wire."
       },
       {
        "vi": "Số chỉ không phụ thuộc r.",
        "en": "The reading does not depend on r."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các giá trị dao động quanh 100 không theo một chiều: đó là sai số đo (có cả từ trường Trái Đất khoảng 50 μT).",
       "en": "The values scatter around 100 with no trend: that is measurement uncertainty (the Earth's field of about 50 μT is there too)."
      }
     }
    }
   ],
   "giang": [
    [
     "The closer the field lines, the stronger the field.",
     "Đường sức càng mau thì từ trường càng mạnh."
    ]
   ],
   "meo": "Năng lực số 1.1.NC1b, 3.1.NC1a. Độ lớn cảm ứng từ và tesla học ở Bài 15; ở đây chỉ dùng số chỉ cảm biến để so sánh mạnh, yếu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Từ trường và đường sức từ",
    "en": "Magnetic fields and field lines"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Từ trường là trường lực tồn tại xung quanh nam châm và dòng điện; nó tác dụng lực từ lên nam châm hoặc dòng điện khác đặt trong nó.",
       "en": "A magnetic field is a field of force around magnets and currents; it exerts a magnetic force on another magnet or current placed in it."
      },
      {
       "vi": "Hướng của từ trường tại một điểm là hướng Nam – Bắc của kim nam châm thử nằm cân bằng tại điểm đó.",
       "en": "The direction of the field at a point is the south-to-north direction of a test compass resting there."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Đường sức từ là những đường vẽ sao cho tiếp tuyến tại mỗi điểm trùng với hướng của từ trường tại điểm đó.",
       "en": "Field lines are drawn so that the tangent at each point lies along the field there."
      },
      {
       "vi": "Các đường sức từ không cắt nhau; là những đường cong khép kín; ở ngoài nam châm đi ra từ cực Bắc, đi vào cực Nam.",
       "en": "Field lines never cross; they are closed curves; outside a magnet they leave the north pole and enter the south pole."
      },
      {
       "vi": "Chỗ từ trường mạnh, đường sức vẽ mau; chỗ yếu vẽ thưa.",
       "en": "Where the field is strong the lines are close together; where it is weak they are far apart."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Field lines leave the north pole and enter the south pole.",
     "Đường sức đi ra từ cực Bắc, đi vào cực Nam."
    ]
   ],
   "hoiGV": [
    [
     "Why can two field lines never cross?",
     "Vì sao hai đường sức không thể cắt nhau?",
     "Tại giao điểm kim nam châm sẽ có hai hướng cùng lúc, điều đó không thể xảy ra."
    ]
   ],
   "tu": [
    [
     "field line",
     "/ˈfiːld laɪn/",
     "đường sức"
    ],
    [
     "compass",
     "/ˈkʌmpəs/",
     "kim nam châm, la bàn"
    ]
   ],
   "meo": "Cho học sinh chụp từ phổ trên mô phỏng (bật đường sức và kim thử) dán vào vở."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quy tắc nắm tay phải",
    "en": "The right-hand grip rule"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dòng điện thẳng dài: đường sức là những đường tròn đồng tâm nằm trong mặt phẳng vuông góc với dây, tâm nằm trên dây. Nắm tay phải sao cho ngón cái chỉ chiều dòng điện, các ngón kia khum lại chỉ chiều đường sức.",
       "en": "Long straight wire: the field lines are circles centred on the wire, in planes at right angles to it. Grip the wire with your right hand, thumb along the current; your curled fingers show the field lines."
      },
      {
       "vi": "Ống dây: bên trong, đường sức là những đường thẳng song song (từ trường gần như đều); bên ngoài giống từ trường của nam châm thẳng. Nắm tay phải sao cho các ngón khum theo chiều dòng điện trong các vòng dây, ngón cái choãi ra chỉ chiều đường sức bên trong ống, tức là chỉ cực Bắc.",
       "en": "Solenoid: inside, the field lines are parallel straight lines (an almost uniform field); outside, the field looks like a bar magnet's. Curl the fingers of your right hand along the current in the turns; your thumb shows the field inside, pointing to the north end."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Ví dụ: nhìn từ đầu dây, dòng điện hướng ra phía người xem → đường sức ngược chiều kim đồng hồ, nên kim bên phải dây chỉ lên trên. Kiểm tra lại trên mô phỏng.",
      "en": "Example: looking along the wire, the current comes towards you → the field lines go anticlockwise, so a compass to the right of the wire points up. Check it on the simulation."
     }
    }
   ],
   "giang": [
    [
     "Thumb along the current, fingers show the field.",
     "Ngón cái theo dòng điện, các ngón kia chỉ đường sức."
    ]
   ],
   "lenh": [
    [
     "Show me your right hand. Grip an imaginary wire.",
     "Giơ bàn tay phải. Nắm một sợi dây tưởng tượng."
    ]
   ],
   "tu": [
    [
     "right-hand grip rule",
     "/ˌraɪt hænd ˈɡrɪp ruːl/",
     "quy tắc nắm tay phải"
    ],
    [
     "solenoid",
     "/ˈsəʊlənɔɪd/",
     "ống dây"
    ]
   ],
   "meo": "Nhắc lại dự đoán bước 1: đáp án B. Cho cả lớp làm động tác nắm tay phải với hình trên mô phỏng."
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
      "vi": "Đề: dây dẫn thẳng đứng, dòng điện chạy từ dưới lên. Nhìn từ trên xuống, đường sức từ có chiều nào? Chatbot trả lời: “Theo quy tắc nắm tay phải, các ngón tay khum theo chiều dòng điện, ngón cái chỉ chiều đường sức, nên đường sức là những đường thẳng song song với dây, hướng lên.”",
      "en": "Problem: a vertical wire carries a current upwards. Seen from above, which way do the field lines go? A chatbot answered: “By the right-hand grip rule, the fingers curl along the current and the thumb shows the field, so the field lines are straight lines parallel to the wire, pointing up.”"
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
        "vi": "Dùng cách cầm tay của ống dây cho dây thẳng: với dây thẳng, ngón cái chỉ dòng điện, các ngón khum chỉ đường sức.",
        "en": "It used the solenoid version for a straight wire: for a straight wire the thumb shows the current and the curled fingers show the field."
       },
       {
        "vi": "Phải dùng bàn tay trái.",
        "en": "It should use the left hand."
       },
       {
        "vi": "Đường sức hướng xuống chứ không hướng lên.",
        "en": "The lines point down, not up."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dòng điện đi lên, tức là hướng về phía người nhìn từ trên xuống → đường sức là những đường tròn quanh dây, ngược chiều kim đồng hồ. Mạt sắt trong video xếp thành vòng tròn, không thành đường thẳng.",
       "en": "The current goes up, towards someone looking down → the field lines are circles round the wire, going anticlockwise. The filings in the video make circles, not straight lines."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: kiểm tra bằng mô phỏng (chế độ Dòng điện thẳng), rồi viết câu lệnh yêu cầu AI phân biệt cách nắm tay phải cho dây thẳng và cho ống dây.",
      "en": "Task: check on the simulation (Straight wire), then write a prompt asking the AI to explain the difference between the grip rule for a straight wire and for a solenoid."
     }
    }
   ],
   "giang": [
    [
     "Compare the answer with the iron filings. Do they agree?",
     "So câu trả lời với mạt sắt. Có khớp không?"
    ]
   ],
   "meo": "AI NLc, NLd: đối chiếu câu trả lời của AI với thí nghiệm thật (video mạt sắt) và mô phỏng."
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
       "vi": "Cảm biến đặt cách dây dẫn thẳng dài 2 cm đọc được 60 μT. Giữ nguyên dòng điện, đặt cảm biến cách dây 6 cm thì đọc được",
       "en": "A sensor 2 cm from a long straight wire reads 60 μT. With the same current, at 6 cm from the wire it reads"
      },
      "chon": [
       {
        "vi": "20 μT.",
        "en": "20 μT."
       },
       {
        "vi": "180 μT.",
        "en": "180 μT."
       },
       {
        "vi": "60 μT.",
        "en": "60 μT."
       },
       {
        "vi": "30 μT.",
        "en": "30 μT."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Số chỉ tỉ lệ nghịch với r: r tăng 3 lần thì số chỉ giảm 3 lần, 60 : 3 = 20 μT. Kiểm tra trên mô phỏng với I = 6 A.",
       "en": "The reading is inversely proportional to r: 3 times as far gives a third, 60 ÷ 3 = 20 μT. Check on the simulation with I = 6 A."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bên trong một ống dây dài có dòng điện, các đường sức từ là",
       "en": "Inside a long solenoid carrying a current, the field lines are"
      },
      "chon": [
       {
        "vi": "những đường thẳng song song, cách đều nhau.",
        "en": "parallel straight lines, evenly spaced."
       },
       {
        "vi": "những đường tròn đồng tâm.",
        "en": "circles with a common centre."
       },
       {
        "vi": "những đường cong đi ra từ thành ống.",
        "en": "curves coming out of the wall of the tube."
       },
       {
        "vi": "không có, vì từ trường bên trong bằng 0.",
        "en": "absent, because the field inside is zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bên trong ống dây dài, từ trường gần như đều nên đường sức là những đường thẳng song song cách đều.",
       "en": "Inside a long solenoid the field is almost uniform, so the lines are parallel and evenly spaced."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 14 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 14 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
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
    "vi": "Nam châm điện và la bàn",
    "en": "Electromagnets and compasses"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nam châm điện: ống dây có lõi sắt. Đóng mạch thì hút mạnh, ngắt mạch thì nhả ra; dùng ở cần cẩu nhấc sắt thép, chuông điện, rơ-le.",
       "en": "Electromagnet: a coil with an iron core. Switch on and it pulls strongly; switch off and it lets go. Used in scrap-metal cranes, electric bells and relays."
      },
      {
       "vi": "La bàn: Trái Đất có từ trường, kim la bàn nằm theo đường sức từ Trái Đất nên chỉ hướng Bắc – Nam.",
       "en": "Compass: the Earth has a magnetic field, so a compass needle lines up with it and points north–south."
      },
      {
       "vi": "Đặt la bàn sát dây điện có dòng điện lớn thì la bàn chỉ sai hướng.",
       "en": "A compass close to a wire with a large current points the wrong way."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: muốn nam châm điện hút mạnh hơn thì có thể làm gì?",
      "en": "Discuss: how could you make an electromagnet pull more strongly?"
     }
    }
   ],
   "giang": [
    [
     "An electromagnet is a solenoid with an iron core.",
     "Nam châm điện là ống dây có lõi sắt."
    ]
   ],
   "hoiGV": [
    [
     "Name two ways to make an electromagnet stronger.",
     "Nêu hai cách làm nam châm điện mạnh hơn.",
     "Tăng cường độ dòng điện, quấn thêm vòng dây, dùng lõi sắt non."
    ]
   ],
   "meo": "Nếu có pin và đinh sắt quấn dây, cho học sinh thử nhấc kẹp giấy."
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
        "magnetic field",
        "từ trường"
       ],
       [
        "magnetic field line",
        "đường sức từ"
       ],
       [
        "permanent magnet",
        "nam châm vĩnh cửu"
       ],
       [
        "electric current",
        "dòng điện"
       ],
       [
        "straight wire",
        "dây dẫn thẳng"
       ],
       [
        "circular coil",
        "cuộn dây tròn"
       ],
       [
        "solenoid",
        "ống dây"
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
       "vi": "Nói bằng tiếng Anh: đường sức từ ở ngoài nam châm đi ra từ cực nào, vào cực nào?",
       "en": "Say in English: outside a magnet, which pole do field lines leave and which do they enter?"
      },
      {
       "vi": "Dòng điện thẳng đi vào trong trang giấy. Đường sức có chiều nào?",
       "en": "A straight current goes into the page. Which way do the field lines go?"
      },
      {
       "vi": "Một ống dây có dòng điện: làm sao biết đầu nào là cực Bắc?",
       "en": "A solenoid carries a current: how do you find which end is north?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: đường tròn quanh dây, theo chiều kim đồng hồ.",
      "en": "Answer to question 2: circles round the wire, going clockwise."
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
      "vi": "Bài sau: lực từ tác dụng lên dây dẫn mang dòng điện và cảm ứng từ. Về nhà làm đề tự luyện Bài 14 trên Góc Lý Tin.",
      "en": "Next: the magnetic force on a current-carrying wire and magnetic flux density. At home, do the Lesson 14 practice test on Góc Lý Tin."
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
