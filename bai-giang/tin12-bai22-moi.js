/* Bài giảng song ngữ – Bài 22. Thực hành kết nối các thiết bị số – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai22.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: HDMI truyền hình ảnh và âm thanh số; VGA truyền hình ảnh tương tự, không truyền âm thanh (cần nối thêm cáp âm thanh tới loa). Bluetooth khoảng cách gần (khoảng 10 m), truyền tệp dung lượng nhỏ. Windows + P có bốn chế độ: PC screen only, Duplicate, Extend, Second screen only. Windows + K kết nối màn hình không dây. Chỉ ghép nối với thiết bị tin cậy.
   Bài cũ tin12-bai22 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai22-moi",
 "tomTat": "../tin-hoc/tin12-bai22.html",
 "tieuDe": {
  "vi": "Bài 22. Thực hành kết nối các thiết bị số (khung Góc Lý Tin)",
  "en": "Lesson 22. Practice: connecting digital devices (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 các cách kết nối và nối máy tính với máy chiếu; tiết 2 Bluetooth và nhà thông minh (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính xách tay có Bluetooth, máy chiếu hoặc ti vi, cáp HDMI, cáp VGA, cáp âm thanh, loa; điện thoại thông minh.",
     "en": "Laptops with Bluetooth, a projector or TV, HDMI and VGA cables, an audio cable, speakers; smartphones."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu; mạng Internet để mở trang tự học Tin của Góc Lý Tin.",
     "en": "Computer, TV or projector; Internet for the Góc Lý Tin self-study page."
    }
   ],
   "hs": [
    {
     "vi": "SGK, vở; mỗi nhóm một máy tính hoặc điện thoại có trình duyệt.",
     "en": "Textbook, notebook; one computer or phone with a browser per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 3: HS dùng tiếng Anh cho tên cổng, cáp, chế độ hiển thị, các nút trong Windows (Duplicate, Extend, Send a File) và mẫu câu hướng dẫn từng bước; bảng từ (slide 4), Worksheet 22. Lớp mới làm quen: Mức 2 – đọc tên nút bằng tiếng Anh, giải thích bằng tiếng Việt. Lớp chuyên sâu: Mức 4 – HS hướng dẫn bạn cả quy trình bằng tiếng Anh.",
    "en": "Level 3: Ss use English for port, cable and display-mode names, Windows buttons (Duplicate, Extend, Send a File) and step-by-step instructions; word list (slide 4), Worksheet 22. New classes: Level 2 – read the button names in English, explain in Vietnamese. Advanced classes: Level 4 – Ss guide a partner through the whole process in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 22; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "connect",
     "am": "/kəˈnekt/",
     "nghia": "kết nối",
     "cau": "Connect the laptop to the projector."
    },
    {
     "tu": "cable",
     "am": "/ˈkeɪbl/",
     "nghia": "cáp, dây cáp",
     "cau": "An HDMI cable carries picture and sound."
    },
    {
     "tu": "port",
     "am": "/pɔːt/",
     "nghia": "cổng (kết nối)",
     "cau": "This laptop has two USB-C ports."
    },
    {
     "tu": "projector",
     "am": "/prəˈdʒektə/",
     "nghia": "máy chiếu",
     "cau": "Turn on the projector and press Source."
    },
    {
     "tu": "display mode",
     "am": "/dɪˈspleɪ məʊd/",
     "nghia": "chế độ hiển thị",
     "cau": "Press Windows + P to choose a display mode."
    },
    {
     "tu": "duplicate",
     "am": "/ˈdjuːplɪkeɪt/",
     "nghia": "nhân bản (hai màn hình giống nhau)",
     "cau": "Duplicate shows the same picture on both screens."
    },
    {
     "tu": "extend",
     "am": "/ɪkˈstend/",
     "nghia": "mở rộng",
     "cau": "Extend lets you see your notes on the laptop."
    },
    {
     "tu": "pair",
     "am": "/peə/",
     "nghia": "ghép đôi",
     "cau": "Pair your phone with the computer by Bluetooth."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn từng bước",
       "en": "Giving step-by-step instructions"
      },
      "mau": [
       "First, plug the HDMI cable into the laptop.",
       "Then press Source on the projector."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu lỗi và cách sửa",
       "en": "Describing a problem and a fix"
      },
      "mau": [
       "The projector says No signal.",
       "Check the cable and choose the right input."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên dùng an toàn",
       "en": "Giving safety advice"
      },
      "mau": [
       "Only pair with devices you know.",
       "Use a strong password for the smart home app."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc nút trên Windows, Android và khi hướng dẫn bạn cùng nhóm làm từng bước.",
     "en": "Ss use English to read Windows and Android buttons and to guide their partners step by step."
    }
   },
   "c4": {
    "content": {
     "vi": "Kết nối có dây (USB, HDMI, VGA, DisplayPort, Ethernet), không dây (Bluetooth, Wi-Fi) và từ xa qua Internet; nối máy tính với máy chiếu, bốn chế độ hiển thị; ghép đôi Bluetooth, gửi nhận tệp; điều khiển thiết bị nhà thông minh.",
     "en": "Wired links (USB, HDMI, VGA, DisplayPort, Ethernet), wireless links (Bluetooth, Wi-Fi) and remote links over the Internet; laptop to projector, four display modes; Bluetooth pairing and file transfer; controlling smart home devices."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để hướng dẫn, nêu lỗi và khuyên dùng an toàn.",
     "en": "Use the frames in b) to give instructions, describe problems and give safety advice."
    },
    "cognition": {
     "vi": "Chọn cáp phù hợp với cổng; chọn chế độ hiển thị theo tình huống; chẩn đoán lỗi “No signal”.",
     "en": "Match cables to ports; choose a display mode for each situation; diagnose “No signal”."
    },
    "culture": {
     "vi": "Chỉ ghép đôi với thiết bị tin cậy; bảo vệ tài khoản; an toàn điện; giữ gìn thiết bị chung của lớp.",
     "en": "Pair only with trusted devices; protect accounts; electrical safety; take care of shared class equipment."
    }
   },
   "phieu": {
    "tomTat": [
     "Wired: USB, HDMI, VGA, DisplayPort, Ethernet. Wireless: Bluetooth (close), Wi-Fi (local network), the Internet (far away).",
     "Projector: plug in the cable, press Source, then Windows + P to choose a display mode.",
     "Four modes: PC screen only, Duplicate, Extend, Second screen only.",
     "Bluetooth: turn it on, find the device, check the PIN, then Send a File or Receive a File."
    ],
    "viDu": {
     "de": "Your laptop has HDMI. The old projector has only VGA. You want to show a video with sound.",
     "buoc": [
      "Step 1 – Use an HDMI to VGA adapter.",
      "Step 2 – VGA has no sound, so add an audio cable to the speakers.",
      "Step 3 – Press Source, choose VGA, then Windows + P and choose Duplicate."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which cable carries no sound?",
      "chon": [
       "HDMI",
       "VGA",
       "DisplayPort",
       "USB-C"
      ],
      "dung": 1,
      "dap": "B. VGA."
     },
     {
      "loai": "ghep",
      "de": "Match each display mode with its use.",
      "cap": [
       [
        "Duplicate",
        "everyone sees the same screen"
       ],
       [
        "Extend",
        "slides on the projector, notes on the laptop"
       ],
       [
        "PC screen only",
        "pause the show"
       ],
       [
        "Second screen only",
        "use only the big screen"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Windows + P opens the display mode menu.",
        "dung": true
       },
       {
        "en": "You can accept pairing even if the two PINs are different.",
        "dung": false
       },
       {
        "en": "Bluetooth is good for sending large videos quickly.",
        "dung": false
       },
       {
        "en": "Smart home devices registered to the cloud can be controlled from far away.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "A garden valve opens at 06:00 for 10 minutes and again at 17:30 for 15 minutes. How many minutes of watering per day?",
      "dap": "10 + 15 = 25 minutes."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the projector says “No signal” and how to fix it.",
      "dap": "The wrong input is selected or the cable is loose. Press Source to choose the right port and plug the cable in again."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 22; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nối được máy tính với máy chiếu, chọn đúng chế độ hiển thị.",
      "en": "Connects a computer to a projector and picks the right display mode."
     },
     {
      "vi": "Ghép đôi và gửi được tệp qua Bluetooth.",
      "en": "Pairs devices and sends a file by Bluetooth."
     },
     {
      "vi": "Nêu được các bước điều khiển thiết bị nhà thông minh và lưu ý an toàn.",
      "en": "States the steps to control smart home devices and the safety points."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Hướng dẫn bạn 3 bước bằng tiếng Anh (First, Then, Finally).",
      "en": "Guides a partner through 3 steps in English (First, Then, Finally)."
     },
     {
      "vi": "Gọi đúng tên 4 chế độ hiển thị bằng tiếng Anh.",
      "en": "Names the 4 display modes in English."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba loại cáp nối máy tính với thiết bị hiển thị.",
      "en": "Name three cables that connect a computer to a display."
     },
     {
      "vi": "Vì sao phải so mã PIN khi ghép đôi Bluetooth?",
      "en": "Why must you compare the PINs when pairing by Bluetooth?"
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Khởi động: tình huống thực tế và dự đoán",
     "en": "Engage: a real-life situation and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống họp chiến thuật; dự đoán chế độ hiển thị phù hợp.",
     "en": "Set the tactics meeting problem; predict the right display mode."
    },
    "noiDung": {
     "vi": "Tình huống; câu dự đoán.",
     "en": "The problem; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–6): present a real-life situation or puzzle and ask groups to predict the result.",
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
     "vi": "Khám phá: thực hành chạy mã trên trang tự học",
     "en": "Explore: running code on the self-study page"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Làm Nhiệm vụ 1 (nối máy chiếu, chọn nguồn vào, Windows + P) và Nhiệm vụ 2 (ghép nối Bluetooth, gửi tệp đội hình).",
     "en": "Do Task 1 (projector, input, Windows + P) and Task 2 (Bluetooth pairing, send the line-up file)."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai22.html; máy chiếu, cáp, điện thoại.",
     "en": "Page tin-hoc/tin12-bai22.html; projector, cables, phones."
    },
    "sanPham": {
     "vi": "Bảng thao tác – kết quả.",
     "en": "An action–result table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 7–8): show how to open the self-study page, do its activities and questions and note the findings.",
      "noi": [
       [
        "Read the task carefully.",
        "Đọc kĩ yêu cầu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc điện thoại, ghi kết quả vào bảng.",
      "en": "Groups work on a computer or phone and fill in the table.",
      "noi": [
       [
        "Record your answers in the table.",
        "Ghi câu trả lời vào bảng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc kết quả; các nhóm khác so sánh.",
      "en": "One group reads its output; the others compare.",
      "noi": [
       [
        "Our result is…",
        "Kết quả của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt điều rút ra từ hoạt động.",
      "en": "T points out what the activity shows.",
      "noi": [
       [
        "What rule do you see?",
        "Các em thấy quy tắc gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Phân tích kết quả, kiểm thử chương trình",
     "en": "Analyse the output and test the program"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Chọn chế độ hiển thị cho từng tình huống; rút ra lưu ý kết nối an toàn.",
     "en": "Pick a display mode per situation; draw safety rules."
    },
    "noiDung": {
     "vi": "Bảng bốn chế độ.",
     "en": "The four modes table."
    },
    "sanPham": {
     "vi": "Bảng chọn chế độ, lưu ý.",
     "en": "A mode table and rules."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 9–9): ask Ss to compare their prediction with the result and try another example.",
      "noi": [
       [
        "Predict before you check.",
        "Dự đoán trước khi kiểm tra."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lập bảng dự đoán – kết quả, tìm trường hợp ngoại lệ.",
      "en": "Groups make a prediction–result table and look for exceptions.",
      "noi": [
       [
        "Try another example.",
        "Thử một ví dụ khác."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày bảng và giải thích chỗ khác nhau.",
      "en": "Groups present the table and explain any differences.",
      "noi": [
       [
        "The result matches our prediction.",
        "Kết quả khớp với dự đoán."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm tra với nhiều ví dụ, kể cả trường hợp đặc biệt.",
      "en": "T concludes: check with many examples, including special cases.",
      "noi": [
       [
        "Always test special cases.",
        "Luôn thử các trường hợp đặc biệt."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: kết nối các thiết bị số",
     "en": "Explain: connecting digital devices"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các cách kết nối, bốn chế độ hiển thị, các bước Bluetooth, kết nối từ xa.",
     "en": "State the connection types, four display modes, Bluetooth steps and remote connections."
    },
    "noiDung": {
     "vi": "Bảng trên trang tự học.",
     "en": "Tables on the self-study page."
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
        "Read the example step by step.",
        "Đọc ví dụ từng bước."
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
     "vi": "Phản biện hướng dẫn dùng VGA mà vẫn có tiếng.",
     "en": "Question steps expecting sound through VGA."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, trang tự học.",
     "en": "The AI steps and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách sửa.",
     "en": "The error named and the fix."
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
      "vi": "Nhóm tìm lỗi, đối chiếu với SGK và trang tự học, viết câu lệnh mới cho AI.",
      "en": "Groups find the mistake, check it against the textbook and the self-study page and write a new prompt.",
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
      "vi": "GV chốt: AI có thể sai, luôn đối chiếu với nguồn tin cậy.",
      "en": "T concludes: AI can be wrong, so always check it against reliable sources.",
      "noi": [
       [
        "We check AI answers before we use them.",
        "Ta kiểm tra câu trả lời của AI trước khi dùng."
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
     "vi": "Luyện tập; kế hoạch thiết bị cho buổi chiếu phim đội bóng; củng cố từ vựng.",
     "en": "Practise; plan the equipment for a team film night; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Kế hoạch, phiếu ra lớp.",
     "en": "A plan and exit tickets."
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
    "vi": "Chủ đề 6. Máy tính và xã hội tri thức",
    "en": "Topic 6. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 22. Thực hành kết nối các thiết bị số",
    "en": "Lesson 22. Practice: connecting digital devices"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Buổi họp chiến thuật của đội bóng trường: chiếu video trận đấu lên máy chiếu cho cả đội xem, huấn luyện viên xem ghi chú riêng trên máy tính, gửi tệp đội hình sang điện thoại đội trưởng → làm theo trang tự học: chọn cáp, chọn nguồn vào, Windows + P, ghép nối Bluetooth và gửi tệp → chọn chế độ hiển thị phù hợp, rút ra lưu ý kết nối an toàn → phản biện hướng dẫn của AI dùng cáp VGA mà vẫn có tiếng bình luận",
      "en": "The school team's tactics meeting: show match video on the projector for the squad, keep the coach's notes on the laptop, send the line-up file to the captain's phone → follow the self-study page: choose a cable, select the input, Windows + P, pair by Bluetooth and send a file → choose the right display mode and safety rules → question AI steps that expect commentary sound through a VGA cable"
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
     "Good morning, class. Before a big match, the coach shows video on the big screen and sends the line-up to the captain. Today we connect laptops to projectors and phones to computers, safely.",
     "Chào cả lớp. Trước trận lớn, huấn luyện viên chiếu video lên màn hình lớn và gửi đội hình cho đội trưởng. Hôm nay ta kết nối máy tính với máy chiếu, điện thoại với máy tính, một cách an toàn."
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
     "connect",
     "/kəˈnekt/",
     "kết nối"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai22.html (bảng cách kết nối, Nhiệm vụ 1 máy chiếu và Windows + P, Nhiệm vụ 2 Bluetooth, Nhiệm vụ 3 nhà thông minh, lưu ý an toàn). Chuẩn bị máy chiếu, cáp HDMI và VGA, loa ngoài, máy tính có Bluetooth. Video trận đấu dùng bản của đội trường hoặc bản được phép. Bài cũ (tin12-bai22) vẫn giữ để so sánh."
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
       "vi": "**Kết nối được** máy tính với máy chiếu, ti vi và chọn chế độ hiển thị phù hợp.",
       "en": "**Connect** a computer to a projector or TV and choose a suitable display mode."
      },
      {
       "vi": "**Kết nối được** điện thoại với máy tính qua Bluetooth để truyền tệp; biết điều khiển thiết bị nhà thông minh.",
       "en": "**Pair** a phone with a computer by Bluetooth to send files; know how to control smart home devices."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** cách chọn cáp, chế độ hiển thị, kết nối an toàn.",
       "en": "**Explain in Vietnamese and in English** how to choose cables and display modes and connect safely."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện sai về cáp VGA.",
       "en": "**Judge AI instructions**: spot a VGA mistake."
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
         "vi": "Tình huống họp chiến thuật; dự đoán",
         "en": "The tactics meeting; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Làm nhiệm vụ theo trang tự học",
         "en": "Do the tasks on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Chọn chế độ hiển thị, lưu ý an toàn",
         "en": "Choose display modes and safety rules"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Kết nối thiết bị số song ngữ",
         "en": "Connecting devices in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hướng dẫn của AI",
         "en": "Fix the AI instructions"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Câu luyện tập, bài vận dụng",
         "en": "Practice questions and applications"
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
        "vi": "Năng lực",
        "en": "Skill"
       },
       {
        "vi": "Mã PPCT",
        "en": "Syllabus code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Năng lực số",
         "en": "Digital skills"
        },
        "—",
        {
         "vi": "Kết nối thiết bị, xử lí lỗi kết nối, truyền tệp, ghép nối an toàn.",
         "en": "Connect devices, fix connection problems, transfer files, pair safely."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Thiết bị nhà thông minh dùng trợ lí giọng nói, kịch bản tự động; em tìm hiểu lợi ích và rủi ro.",
         "en": "Smart home devices use voice assistants and automatic routines; you look at their benefits and risks."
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
         "vi": "connect",
         "en": "connect"
        },
        {
         "vi": "/kəˈnekt/",
         "en": "/kəˈnekt/"
        },
        {
         "vi": "kết nối",
         "en": "kết nối"
        }
       ],
       [
        {
         "vi": "cable",
         "en": "cable"
        },
        {
         "vi": "/ˈkeɪbl/",
         "en": "/ˈkeɪbl/"
        },
        {
         "vi": "cáp, dây cáp",
         "en": "cáp, dây cáp"
        }
       ],
       [
        {
         "vi": "port",
         "en": "port"
        },
        {
         "vi": "/pɔːt/",
         "en": "/pɔːt/"
        },
        {
         "vi": "cổng (kết nối)",
         "en": "cổng (kết nối)"
        }
       ],
       [
        {
         "vi": "projector",
         "en": "projector"
        },
        {
         "vi": "/prəˈdʒektə/",
         "en": "/prəˈdʒektə/"
        },
        {
         "vi": "máy chiếu",
         "en": "máy chiếu"
        }
       ],
       [
        {
         "vi": "display mode",
         "en": "display mode"
        },
        {
         "vi": "/dɪˈspleɪ məʊd/",
         "en": "/dɪˈspleɪ məʊd/"
        },
        {
         "vi": "chế độ hiển thị",
         "en": "chế độ hiển thị"
        }
       ],
       [
        {
         "vi": "duplicate",
         "en": "duplicate"
        },
        {
         "vi": "/ˈdjuːplɪkeɪt/",
         "en": "/ˈdjuːplɪkeɪt/"
        },
        {
         "vi": "nhân bản (hai màn hình giống nhau)",
         "en": "nhân bản (hai màn hình giống nhau)"
        }
       ],
       [
        {
         "vi": "extend",
         "en": "extend"
        },
        {
         "vi": "/ɪkˈstend/",
         "en": "/ɪkˈstend/"
        },
        {
         "vi": "mở rộng",
         "en": "mở rộng"
        }
       ],
       [
        {
         "vi": "pair",
         "en": "pair"
        },
        {
         "vi": "/peə/",
         "en": "/peə/"
        },
        {
         "vi": "ghép đôi",
         "en": "ghép đôi"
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
     "connect",
     "/kəˈnekt/",
     "kết nối"
    ],
    [
     "cable",
     "/ˈkeɪbl/",
     "cáp, dây cáp"
    ],
    [
     "port",
     "/pɔːt/",
     "cổng (kết nối)"
    ],
    [
     "projector",
     "/prəˈdʒektə/",
     "máy chiếu"
    ]
   ],
   "meo": "Bảng từ lấy từ bài cũ, theo tài liệu tập huấn dạy học bằng tiếng Anh, để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Tình huống: buổi họp chiến thuật",
    "en": "Problem: the tactics meeting"
   },
   "khoi": [
    {
     "p": {
      "vi": "Huấn luyện viên đội bóng trường muốn: chiếu video trận bán kết có tiếng bình luận lên máy chiếu cho cả đội; tự xem ghi chú chiến thuật trên máy tính mà đội không thấy; gửi tệp đội hình sang điện thoại đội trưởng không cần Internet.",
      "en": "The school team's coach wants to: show the semi-final video with commentary on the projector; read private tactics notes on the laptop; send the line-up file to the captain's phone without Internet."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc",
        "en": "Job"
       },
       {
        "vi": "Cách kết nối",
        "en": "Connection"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hình và tiếng tới máy chiếu",
         "en": "Picture and sound to the projector"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "Ghi chú riêng trên máy tính",
         "en": "Private notes on the laptop"
        },
        {
         "vi": "chế độ hiển thị ?",
         "en": "display mode ?"
        }
       ],
       [
        {
         "vi": "Gửi tệp sang điện thoại",
         "en": "Send a file to the phone"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The right cable and mode make the meeting smooth.",
     "Đúng cáp, đúng chế độ thì buổi họp trôi chảy."
    ]
   ],
   "meo": "Chuẩn bị máy chiếu và các loại cáp."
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
      "vi": "Máy chiếu chiếu video cho đội, màn hình máy tính hiện ghi chú khác. Chọn chế độ nào khi nhấn Windows + P?",
      "en": "The projector shows video for the squad while the laptop shows different notes. Which Windows + P mode?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Duplicate (Nhân bản).",
       "en": "A. Duplicate."
      },
      {
       "vi": "B. Extend (Mở rộng).",
       "en": "B. Extend."
      },
      {
       "vi": "C. PC screen only.",
       "en": "C. PC screen only."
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
   "phut": 15,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thực hành theo trang tự học",
    "en": "Practice with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành kết nối các thiết bị số – trang tự học Tin 12 Bài 22",
       "en": "Connecting digital devices – Tin 12 Lesson 22 self-study page"
      },
      "url": "../tin-hoc/tin12-bai22.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng cách kết nối, sơ đồ bốn chế độ hiển thị, các bước ghép nối Bluetooth, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu bảng cách kết nối, Nhiệm vụ 1 (máy chiếu, Windows + P, độ phân giải, chiếu không dây), Nhiệm vụ 2 (ghép đôi Bluetooth, gửi tệp) và lưu ý an toàn.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: nối máy tính với máy chiếu bằng HDMI, nhấn Source chọn HDMI, nhấn Windows + P thử cả bốn chế độ; ghi điều thấy được.",
        "en": "Task 1: connect the laptop by HDMI, press Source to choose HDMI, press Windows + P and try all four modes; record what you see."
       },
       {
        "vi": "Đổi sang cáp VGA, phát video: có tiếng qua máy chiếu không? Nối thêm cáp âm thanh tới loa.",
        "en": "Switch to VGA and play the video: is there sound from the projector? Add an audio cable to the speakers."
       },
       {
        "vi": "Nhiệm vụ 2: bật Bluetooth, ghép đôi điện thoại với máy tính (kiểm tra mã ghép nối trùng nhau), gửi tệp doi_hinh.docx sang điện thoại.",
        "en": "Task 2: turn on Bluetooth, pair the phone and laptop (check the codes match) and send doi_hinh.docx to the phone."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Check the codes match before you pair.",
     "Kiểm tra mã trùng nhau trước khi ghép nối."
    ]
   ],
   "lenh": [
    [
     "Try each mode and say its name in English.",
     "Thử từng chế độ và nói tên bằng tiếng Anh."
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
    "vi": "Bảng nhận xét của nhóm",
    "en": "Your group's observations"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thao tác",
        "en": "Action"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cáp HDMI, phát video",
         "en": "HDMI, play video"
        },
        {
         "vi": "có hình và tiếng",
         "en": "picture and sound"
        }
       ],
       [
        {
         "vi": "Cáp VGA, phát video",
         "en": "VGA, play video"
        },
        {
         "vi": "có hình, không có tiếng qua máy chiếu",
         "en": "picture, no sound through the projector"
        }
       ],
       [
        {
         "vi": "Windows + P, Extend",
         "en": "Windows + P, Extend"
        },
        {
         "vi": "hai màn hình nội dung khác nhau",
         "en": "different content on each screen"
        }
       ],
       [
        {
         "vi": "Gửi tệp qua Bluetooth",
         "en": "Send by Bluetooth"
        },
        {
         "vi": "điện thoại hỏi chấp nhận, nhận tệp",
         "en": "the phone asks to accept and receives it"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "HDMI carries sound; VGA doesn't.",
     "HDMI có tiếng, VGA thì không."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Chọn chế độ hiển thị và kết nối an toàn",
    "en": "Choosing modes and connecting safely"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Chế độ",
        "en": "Mode"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cả đội xem video, huấn luyện viên vẫn nhìn được màn hình máy tính",
         "en": "Squad watches; coach sees the same on the laptop"
        },
        {
         "vi": "Duplicate",
         "en": "Duplicate"
        }
       ],
       [
        {
         "vi": "Video trên máy chiếu, ghi chú riêng trên máy tính",
         "en": "Video on the projector, private notes on the laptop"
        },
        {
         "vi": "Extend",
         "en": "Extend"
        }
       ],
       [
        {
         "vi": "Tạm dừng chiếu để chuẩn bị nội dung",
         "en": "Pause to prepare content"
        },
        {
         "vi": "PC screen only",
         "en": "PC screen only"
        }
       ],
       [
        {
         "vi": "Dùng ti vi lớn thay hẳn màn hình máy tính",
         "en": "Use a big TV instead of the laptop screen"
        },
        {
         "vi": "Second screen only",
         "en": "Second screen only"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "An toàn: chỉ ghép nối Bluetooth với thiết bị tin cậy, từ chối yêu cầu lạ, tắt Bluetooth khi không dùng; thiết bị nhà thông minh dùng mật khẩu mạnh, cấp quyền cẩn thận.",
      "en": "Safety: pair only with trusted devices, reject unknown requests, turn Bluetooth off when unused; use strong passwords and careful permissions for smart home devices."
     }
    }
   ],
   "giang": [
    [
     "Extend gives you two different screens.",
     "Extend cho hai màn hình khác nhau."
    ]
   ],
   "meo": "Năng lực số: kết nối, sử dụng thiết bị số an toàn."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Kết nối thiết bị số",
    "en": "Connecting digital devices"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Có dây: USB (dữ liệu, sạc), HDMI (hình và âm thanh số), VGA (hình tương tự, không âm thanh), DisplayPort, Ethernet. Không dây: Bluetooth (gần, khoảng 10 m, tệp nhỏ), Wi-Fi (mạng cục bộ, Internet). Kết nối từ xa qua Internet: điều khiển từ xa, lưu trữ đám mây, nhà thông minh.",
       "en": "Wired: USB (data, charging), HDMI (digital picture and sound), VGA (analogue picture, no sound), DisplayPort, Ethernet. Wireless: Bluetooth (short range, about 10 m, small files), Wi-Fi (LAN, Internet). Remote via Internet: remote control, cloud storage, smart home."
      },
      {
       "vi": "Nối máy chiếu: chọn cáp, cắm, nhấn Source chọn nguồn vào, nhấn Windows + P chọn chế độ, chỉnh độ phân giải nếu cần.",
       "en": "Projector: choose a cable, plug in, press Source to choose the input, press Windows + P for the mode, adjust resolution if needed."
      },
      {
       "vi": "Bluetooth: bật trên hai thiết bị, Add device, chọn thiết bị, kiểm tra mã ghép nối trùng nhau, rồi gửi, nhận tệp.",
       "en": "Bluetooth: turn on both, Add device, choose the device, check the pairing codes match, then send and receive files."
      }
     ]
    }
   ],
   "giang": [
    [
     "Pick the connection that fits the job.",
     "Chọn cách kết nối phù hợp với việc."
    ]
   ],
   "lenh": [
    [
     "Say duplicate and extend in English.",
     "Nói nhân bản, mở rộng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "pairing",
     "/ˈpeərɪŋ/",
     "ghép nối"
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
    "vi": "Ví dụ: điều khiển đèn sân bằng điện thoại",
    "en": "Example: pitch lights from a phone"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cài ứng dụng của nhà sản xuất công tắc thông minh, đăng nhập tài khoản.",
       "en": "Install the smart switch maker's app and sign in."
      },
      {
       "vi": "Ghép nối công tắc đèn sân tập vào tài khoản qua Wi-Fi của trường.",
       "en": "Pair the training pitch light switch to the account over the school Wi-Fi."
      },
      {
       "vi": "Bật, tắt đèn từ điện thoại kể cả khi ở xa; đặt mật khẩu mạnh, không chia sẻ tài khoản.",
       "en": "Switch the lights from the phone even when away; use a strong password and don't share the account."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Smart devices need smart security.",
     "Thiết bị thông minh cần bảo mật cẩn thận."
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
    "vi": "Hướng dẫn này của AI đúng hay sai?",
    "en": "Are these AI instructions right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: máy chiếu phòng họp chỉ có cổng VGA, làm sao chiếu video trận đấu có tiếng bình luận? Chatbot hướng dẫn: Cắm cáp VGA từ máy tính vào máy chiếu là đủ, cả hình và tiếng sẽ phát qua máy chiếu.",
      "en": "Question: the meeting room projector only has VGA; how do I show match video with commentary? The chatbot says: Plug the VGA cable in; both picture and sound will play through the projector."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hướng dẫn sai ở đâu?",
       "en": "What is wrong with the instructions?"
      },
      "chon": [
       {
        "vi": "Cáp VGA chỉ truyền hình ảnh, không truyền âm thanh; cần nối thêm cáp âm thanh từ máy tính tới loa.",
        "en": "VGA carries only the picture, not sound; add an audio cable from the laptop to speakers."
       },
       {
        "vi": "Đúng, VGA có cả hình và tiếng.",
        "en": "It's right; VGA carries both."
       },
       {
        "vi": "Phải dùng Bluetooth cho hình ảnh.",
        "en": "Use Bluetooth for the picture."
       },
       {
        "vi": "Không thể chiếu video qua VGA.",
        "en": "Video can't go over VGA."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng cách kết nối và Bước 2 Nhiệm vụ 1 trên trang tự học.",
       "en": "Check the connections table and Task 1 Step 2 on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the sound before the meeting starts.",
     "Thử tiếng trước khi họp."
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
       "vi": "Tổ hợp phím nào mở bảng chọn chế độ hiển thị trên Windows?",
       "en": "Which shortcut opens the display mode menu in Windows?"
      },
      "chon": [
       {
        "vi": "Windows + P.",
        "en": "Windows + P."
       },
       {
        "vi": "Windows + R.",
        "en": "Windows + R."
       },
       {
        "vi": "Ctrl + S.",
        "en": "Ctrl + S."
       },
       {
        "vi": "Alt + F4.",
        "en": "Alt + F4."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Windows + K kết nối màn hình không dây.",
       "en": "Windows + K connects a wireless display."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 22 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 22 practice test with solutions on Góc Lý Tin."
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
    "vi": "Kế hoạch thiết bị cho buổi chiếu phim của đội",
    "en": "Equipment plan for a team film night"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập danh sách thiết bị, cáp, bộ chuyển đổi cho buổi chiếu phim bóng đá ở phòng đa năng, dựa vào cổng của máy chiếu.",
       "en": "List the devices, cables and adapters for a football film night in the hall, based on the projector's ports."
      },
      {
       "vi": "Ghi các bước kiểm tra trước buổi chiếu: nguồn vào, chế độ hiển thị, âm thanh, độ phân giải.",
       "en": "Write the pre-show checks: input, display mode, sound, resolution."
      },
      {
       "vi": "Viết ba quy tắc kết nối Bluetooth an toàn bằng tiếng Anh.",
       "en": "Write three safe Bluetooth rules in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào nên dùng Duplicate, khi nào nên dùng Extend?",
      "en": "Discuss: when is Duplicate better, and when Extend?"
     }
    }
   ],
   "giang": [
    [
     "Check everything before the audience arrives.",
     "Kiểm tra mọi thứ trước khi khán giả tới."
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
        "connect",
        "kết nối"
       ],
       [
        "cable",
        "cáp, dây cáp"
       ],
       [
        "port",
        "cổng (kết nối)"
       ],
       [
        "projector",
        "máy chiếu"
       ],
       [
        "display mode",
        "chế độ hiển thị"
       ],
       [
        "duplicate",
        "nhân bản (hai màn hình giống nhau)"
       ],
       [
        "extend",
        "mở rộng"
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
       "vi": "Cáp nào truyền cả hình và âm thanh số?",
       "en": "Which cable carries digital picture and sound?"
      },
      {
       "vi": "Kể bốn chế độ hiển thị khi nhấn Windows + P.",
       "en": "Name the four Windows + P modes."
      },
      {
       "vi": "Nêu một lưu ý khi ghép nối Bluetooth.",
       "en": "Give one Bluetooth pairing safety rule."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: HDMI. Câu 2: PC screen only, Duplicate, Extend, Second screen only.",
      "en": "Answer to question 1: HDMI. Question 2: PC screen only, Duplicate, Extend, Second screen only."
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
      "vi": "Bài sau: chuẩn bị xây dựng trang web. Về nhà hoàn thành kế hoạch thiết bị và làm đề tự luyện.",
      "en": "Next lesson: preparing to build a website. At home, finish the equipment plan and do the practice test."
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
