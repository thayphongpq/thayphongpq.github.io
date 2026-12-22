/* Bài giảng song ngữ – Bài 5. Kết nối máy tính với các thiết bị số – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai05.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: Full HD 1920 × 1080; màu 24 bit khoảng 16,7 triệu màu (kiểm: 2^24 = 16 777 216); máy in nhiệt in hoá đơn; máy in phun hợp in ảnh màu, phông bạt khổ lớn; máy in laser vài chục trang một phút; độ phân giải laser, phun 300–600 dpi hoặc hơn. Tuỳ chỉnh chuột: Mouse pointer speed, Primary mouse button.
   Bài cũ tin11-bai05 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai05-moi",
 "tomTat": "../tin-hoc/tin11-bai05.html",
 "tieuDe": {
  "vi": "Bài 5. Kết nối máy tính với các thiết bị số (khung Góc Lý Tin)",
  "en": "Lesson 5. Connecting a computer to digital devices (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính Windows 11, chuột; tờ thông số của một màn hình và một máy in.",
     "en": "Windows 11 computers and mice; a spec sheet for a monitor and a printer."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 5 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên tiếng Anh trên giao diện Windows (Settings, Bluetooth & devices, Add device). Lớp khá: Mức 3 – nhóm đọc và giải thích bằng tiếng Anh thông số một màn hình hoặc máy in thật. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 5 in English. New classes: Level 1 – only the word list and the English names on the Windows screens (Settings, Bluetooth & devices, Add device). Stronger classes: Level 3 – groups read and explain the specifications of a real monitor or printer in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 5 (SGK có sẵn các từ tiếng Anh dpi, pointing device, plug & play, pairing, Mass Storage) và giao diện Windows 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "peripheral device",
     "am": "/pəˈrɪfərəl dɪˈvaɪs/",
     "nghia": "thiết bị ngoại vi",
     "cau": "Printers and scanners are peripheral devices."
    },
    {
     "tu": "resolution",
     "am": "/ˌrezəˈluːʃn/",
     "nghia": "độ phân giải",
     "cau": "A Full HD screen has a resolution of 1920 by 1080 pixels."
    },
    {
     "tu": "refresh rate",
     "am": "/rɪˈfreʃ reɪt/",
     "nghia": "tần số quét",
     "cau": "A higher refresh rate makes moving pictures smoother."
    },
    {
     "tu": "response time",
     "am": "/rɪˈspɒns taɪm/",
     "nghia": "thời gian phản hồi",
     "cau": "Good monitors have a response time of one millisecond."
    },
    {
     "tu": "port",
     "am": "/pɔːt/",
     "nghia": "cổng kết nối",
     "cau": "Plug the projector cable into the HDMI port."
    },
    {
     "tu": "driver",
     "am": "/ˈdraɪvə(r)/",
     "nghia": "trình điều khiển",
     "cau": "Some printers need a driver before you can use them."
    },
    {
     "tu": "plug and play",
     "am": "/ˌplʌɡ ən ˈpleɪ/",
     "nghia": "cắm là chạy",
     "cau": "Thanks to plug and play, a USB mouse works at once."
    },
    {
     "tu": "pair",
     "am": "/peə(r)/",
     "nghia": "ghép đôi",
     "cau": "You must pair the speaker with your phone first."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc và giải thích thông số",
       "en": "Reading and explaining specifications"
      },
      "mau": [
       "This monitor is twenty-four inches, Full HD, with a refresh rate of seventy-five hertz.",
       "The printer prints thirty pages per minute at six hundred dpi."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn từng bước",
       "en": "Giving step-by-step instructions"
      },
      "mau": [
       "First, turn on Bluetooth. Then, click Add device. Finally, choose the speaker.",
       "Plug in the cable, open File Explorer and open the DCIM folder."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai lựa chọn",
       "en": "Comparing two options"
      },
      "mau": [
       "HDMI carries both sound and pictures, while VGA carries only pictures.",
       "A laser printer is faster than an inkjet printer."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc thông số thiết bị thật, khi hướng dẫn bạn ghép đôi loa bluetooth, khi sửa câu sai và khi đọc kết quả chương trình tính số điểm ảnh.",
     "en": "Ss speak and write English when they read real device specifications, guide a partner to pair a Bluetooth speaker, correct false statements and read the output of the pixel program."
    }
   },
   "c4": {
    "content": {
     "vi": "Thiết bị vào – ra thông dụng và thông số của chúng; cổng kết nối VGA, HDMI, USB, cổng mạng; kết nối qua cáp, plug & play, ghép đôi bluetooth.",
     "en": "Common input and output devices and their specifications; VGA, HDMI, USB and network ports; connecting by cable, plug and play, Bluetooth pairing."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đọc thông số, hướng dẫn từng bước và so sánh.",
     "en": "Use the frames in b) to read specifications, give instructions and compare."
    },
    "cognition": {
     "vi": "Phân loại thiết bị vào/ra; giải thích ý nghĩa thông số; chọn cổng và cách kết nối phù hợp cho một thiết bị.",
     "en": "Classify input and output devices; explain what specifications mean; choose the right port and connection for a device."
    },
    "culture": {
     "vi": "Đọc tài liệu kĩ thuật trước khi kết nối; tháo thiết bị an toàn; chỉnh độ sáng, tốc độ chuột để bảo vệ mắt và làm việc hiệu quả; tôn trọng quy định dùng điện thoại ở trường.",
     "en": "Read the manual before connecting; eject devices safely; adjust brightness and mouse speed to protect your eyes and work well; follow school rules on phones."
    }
   },
   "phieu": {
    "tomTat": [
     "Input devices (keyboard, mouse, scanner, camera) send data into the computer; output devices (monitor, printer, projector) send information out; USB storage works both ways.",
     "Mouse: connection type and resolution (dpi); speed can be adjusted. Monitor: size (inches), resolution, colour depth, refresh rate (Hz), response time (ms). Printer: resolution (dpi), paper size, speed (pages per minute), colour, connection.",
     "VGA sends analogue pictures only; HDMI sends digital sound and pictures; USB is a serial, multi-purpose port; the network port connects devices over a network.",
     "Many devices work at once thanks to plug and play; some need a driver, connection settings or Bluetooth pairing. Always read the device manual."
    ],
    "viDu": {
     "de": "Explain the monitor specification “24 inch, 1920 × 1080, 75 Hz, 1 ms”.",
     "buoc": [
      "Step 1 – 24 inch is the length of the diagonal of the screen.",
      "Step 2 – 1920 × 1080 (Full HD) is the number of pixels across and down: more than two million pixels.",
      "Step 3 – 75 Hz: the picture is redrawn 75 times a second; 1 ms: a pixel changes colour in one millisecond, so moving pictures look smooth."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which port sends both sound and pictures as a digital signal?",
      "chon": [
       "VGA",
       "HDMI",
       "PS/2",
       "COM"
      ],
      "dung": 1,
      "dap": "B. HDMI."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "driver",
        "trình điều khiển"
       ],
       [
        "refresh rate",
        "tần số quét"
       ],
       [
        "pair",
        "ghép đôi"
       ],
       [
        "port",
        "cổng kết nối"
       ]
      ],
      "dap": "1 – trình điều khiển; 2 – tần số quét; 3 – ghép đôi; 4 – cổng kết nối."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A USB flash drive can be both an input and an output device.",
        "dung": true
       },
       {
        "en": "VGA carries sound and pictures.",
        "dung": false
       },
       {
        "en": "A thermal printer is often used for shop receipts.",
        "dung": true
       },
       {
        "en": "Bluetooth works over a distance of hundreds of metres.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F (Bluetooth: under about 10 m)."
     },
     {
      "loai": "tinh",
      "de": "How many pixels does a 1920 × 1080 screen have? How many colours can 24-bit colour show?",
      "dap": "2 073 600 pixels; 2^24 = 16 777 216 colours (about 16.7 million)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how to get photos from a camera to a computer with a USB cable.",
      "dap": "Plug in the cable, choose USB Mode Mass Storage, open File Explorer, open the camera drive and the DCIM folder, then copy the photos."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 5, tr.27–31."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thông số cơ bản của chuột, màn hình, máy in và giải thích ý nghĩa.",
      "en": "States the basic specifications of a mouse, monitor and printer and explains them."
     },
     {
      "vi": "Nhận biết cổng VGA, HDMI, USB, cổng mạng và chọn đúng cổng.",
      "en": "Recognises VGA, HDMI, USB and network ports and chooses the right one."
     },
     {
      "vi": "Kết nối được thiết bị qua cáp USB hoặc bluetooth và tuỳ chỉnh được chuột, độ sáng màn hình.",
      "en": "Connects a device by USB cable or Bluetooth and adjusts the mouse and screen brightness."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng thông số (inch, pixel, Hz, ms, dpi, pages per minute).",
      "en": "Reads specifications correctly (inches, pixels, Hz, ms, dpi, pages per minute)."
     },
     {
      "vi": "Hướng dẫn được từng bước bằng First, Then, Finally.",
      "en": "Gives step-by-step instructions with First, Then, Finally."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh so sánh HDMI và VGA.",
      "en": "Write one English sentence comparing HDMI and VGA."
     },
     {
      "vi": "Nêu hai thông số của máy in.",
      "en": "Name two printer specifications."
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
     "vi": "Đặt tình huống; học sinh dự đoán.",
     "en": "Set the problem; students predict."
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
     "vi": "Làm các bước trên trang tự học, ghi bảng nhận xét.",
     "en": "Follow the steps on the self-study page and fill in the observation table."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin11-bai05.html.",
     "en": "Page tin-hoc/tin11-bai05.html."
    },
    "sanPham": {
     "vi": "Bảng nhận xét.",
     "en": "An observation table."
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
     "vi": "Phân tích, so sánh kết quả, rút ra kết luận.",
     "en": "Analyse and compare results and draw conclusions."
    },
    "noiDung": {
     "vi": "Bảng phân tích.",
     "en": "Analysis table."
    },
    "sanPham": {
     "vi": "Kết luận của nhóm.",
     "en": "The group's conclusion."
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
     "vi": "Kiến thức: thiết bị vào – ra và thông số",
     "en": "Explain: input–output devices and their figures"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu kiến thức trọng tâm bằng tiếng Việt và tiếng Anh.",
     "en": "State the key ideas in Vietnamese and English."
    },
    "noiDung": {
     "vi": "Khung ghi nhớ.",
     "en": "Summary box."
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
     "vi": "Phản biện câu trả lời của AI, đối chiếu trang tự học.",
     "en": "Question the AI answer against the self-study page."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI.",
     "en": "The AI answer."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, câu trả lời đúng.",
     "en": "The error named and the right answer."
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
     "vi": "Luyện tập, vận dụng; củng cố từ vựng.",
     "en": "Practise and apply; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Sản phẩm vận dụng, phiếu ra lớp.",
     "en": "An applied product and exit tickets."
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 5. Kết nối máy tính với các thiết bị số",
    "en": "Lesson 5. Connecting a computer to digital devices"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "CLB bóng đá cần màn hình xem lại trận đấu, máy in vé, in băng rôn cổ động và chỉnh chuột cho bạn thuận tay trái → đọc trang tự học về thiết bị vào – ra, thông số (dpi, độ phân giải, tần số quét, thời gian phản hồi, tốc độ in) và tuỳ chỉnh trên Windows 11 → chọn thiết bị theo thông số → phản biện lời khuyên của AI dùng máy in nhiệt in băng rôn",
      "en": "The football club needs a monitor for match replays, a ticket printer, a supporters' banner and a mouse set up for a left-handed student → read the self-study page on input–output devices, their figures (dpi, resolution, refresh rate, response time, print speed) and Windows 11 settings → choose devices by their figures → question AI advice to print a banner on a thermal printer"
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
     "Good morning, class. A screen for replays, a printer for tickets, a mouse that fits your hand: today we read device specifications and set them up properly.",
     "Chào cả lớp. Màn hình xem lại trận đấu, máy in vé, chuột vừa tay: hôm nay ta đọc thông số thiết bị và tuỳ chỉnh cho đúng."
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
     "peripheral device",
     "/pəˈrɪfərəl dɪˈvaɪs/",
     "thiết bị ngoại vi"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai05.html. Nội dung: thiết bị vào (bàn phím, chuột, dpi, tốc độ), tuỳ chỉnh chuột Windows 11 (Settings → Bluetooth & devices → Mouse), thiết bị ra (màn hình: kích thước, độ phân giải, màu 24 bit, tần số quét, thời gian phản hồi), máy in (kim, laser, phun, nhiệt; dpi, khổ giấy, tốc độ, màu), kết nối. Bài cũ (tin11-bai05) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chức năng, thông số cơ bản của thiết bị vào – ra thông dụng và cách kết nối.",
       "en": "**Recognise** common input–output devices, their basic figures and how to connect them."
      },
      {
       "vi": "**Tuỳ chỉnh** một vài chức năng cơ bản (chuột, màn hình) để dùng hiệu quả hơn.",
       "en": "**Adjust** basic settings (mouse, screen) for better use."
      },
      {
       "vi": "**Đọc, giải thích bằng tiếng Việt và tiếng Anh** thông số trong tài liệu thiết bị.",
       "en": "**Read and explain in Vietnamese and in English** the figures in device documents."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện chọn sai loại máy in.",
       "en": "**Judge an AI answer**: spot the wrong choice of printer."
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
         "vi": "Tình huống bóng đá; dự đoán",
         "en": "A football problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động theo trang tự học",
         "en": "Activities on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Phân tích kết quả",
         "en": "Analyse the results"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Kiến thức song ngữ: thiết bị vào – ra và thông số",
         "en": "Key ideas in two languages: input–output devices and their figures"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa câu trả lời của AI",
         "en": "Fix the AI answer"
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
        {
         "vi": "Kết nối, tuỳ chỉnh và tháo an toàn thiết bị số; đọc tài liệu kĩ thuật để xử lí sự cố kết nối.",
         "en": "Connect, adjust and safely eject digital devices; read manuals to solve connection problems."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Hỏi trợ lí AI cách kết nối một thiết bị, rồi đối chiếu với tài liệu của hãng trước khi làm.",
         "en": "Ask an AI assistant how to connect a device, then check it against the maker's manual before you do it."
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
         "vi": "peripheral device",
         "en": "peripheral device"
        },
        {
         "vi": "/pəˈrɪfərəl dɪˈvaɪs/",
         "en": "/pəˈrɪfərəl dɪˈvaɪs/"
        },
        {
         "vi": "thiết bị ngoại vi",
         "en": "thiết bị ngoại vi"
        }
       ],
       [
        {
         "vi": "resolution",
         "en": "resolution"
        },
        {
         "vi": "/ˌrezəˈluːʃn/",
         "en": "/ˌrezəˈluːʃn/"
        },
        {
         "vi": "độ phân giải",
         "en": "độ phân giải"
        }
       ],
       [
        {
         "vi": "refresh rate",
         "en": "refresh rate"
        },
        {
         "vi": "/rɪˈfreʃ reɪt/",
         "en": "/rɪˈfreʃ reɪt/"
        },
        {
         "vi": "tần số quét",
         "en": "tần số quét"
        }
       ],
       [
        {
         "vi": "response time",
         "en": "response time"
        },
        {
         "vi": "/rɪˈspɒns taɪm/",
         "en": "/rɪˈspɒns taɪm/"
        },
        {
         "vi": "thời gian phản hồi",
         "en": "thời gian phản hồi"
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
         "vi": "cổng kết nối",
         "en": "cổng kết nối"
        }
       ],
       [
        {
         "vi": "driver",
         "en": "driver"
        },
        {
         "vi": "/ˈdraɪvə(r)/",
         "en": "/ˈdraɪvə(r)/"
        },
        {
         "vi": "trình điều khiển",
         "en": "trình điều khiển"
        }
       ],
       [
        {
         "vi": "plug and play",
         "en": "plug and play"
        },
        {
         "vi": "/ˌplʌɡ ən ˈpleɪ/",
         "en": "/ˌplʌɡ ən ˈpleɪ/"
        },
        {
         "vi": "cắm là chạy",
         "en": "cắm là chạy"
        }
       ],
       [
        {
         "vi": "pair",
         "en": "pair"
        },
        {
         "vi": "/peə(r)/",
         "en": "/peə(r)/"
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
     "peripheral device",
     "/pəˈrɪfərəl dɪˈvaɪs/",
     "thiết bị ngoại vi"
    ],
    [
     "resolution",
     "/ˌrezəˈluːʃn/",
     "độ phân giải"
    ],
    [
     "refresh rate",
     "/rɪˈfreʃ reɪt/",
     "tần số quét"
    ],
    [
     "response time",
     "/rɪˈspɒns taɪm/",
     "thời gian phản hồi"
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
    "vi": "Tình huống: thiết bị cho CLB",
    "en": "Problem: devices for the club"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB cần: màn hình xem lại các pha bóng nhanh không bị nhoè; máy in vé tại cổng sân; in băng rôn cổ động dài 3 m; một bạn thủ môn thuận tay trái thấy khó dùng chuột.",
      "en": "The club needs: a monitor that shows fast play without blur; a ticket printer at the gate; a 3 m supporters' banner; and a left-handed goalkeeper finds the mouse awkward."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Độ phân giải Full HD là bao nhiêu điểm ảnh?",
       "en": "What resolution is Full HD?"
      },
      "chon": [
       {
        "vi": "1920 × 1080.",
        "en": "1920 × 1080."
       },
       {
        "vi": "640 × 480.",
        "en": "640 × 480."
       },
       {
        "vi": "300 dpi.",
        "en": "300 dpi."
       },
       {
        "vi": "16,7 triệu.",
        "en": "16.7 million."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "640 × 480 là độ phân giải VGA.",
       "en": "640 × 480 is VGA."
      }
     }
    }
   ],
   "giang": [
    [
     "Every job needs the right device and settings.",
     "Mỗi việc cần đúng thiết bị và tuỳ chỉnh."
    ]
   ],
   "meo": "Nêu tình huống, cho nhóm thảo luận 2 phút."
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
      "vi": "In băng rôn cổ động màu khổ lớn, chi phí thấp nên dùng loại máy in nào?",
      "en": "Which printer suits a large, low-cost colour banner?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Máy in nhiệt.",
       "en": "A. Thermal."
      },
      {
       "vi": "B. Máy in phun.",
       "en": "B. Inkjet."
      },
      {
       "vi": "C. Máy in kim.",
       "en": "C. Dot matrix."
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
    "vi": "Theo trang tự học",
    "en": "With the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Kết nối máy tính với các thiết bị số – trang tự học Tin 11 Bài 5",
       "en": "Connecting computers to digital devices – Tin 11 Lesson 5 self-study page"
      },
      "url": "../tin-hoc/tin11-bai05.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu thiết bị vào (chuột, dpi, tuỳ chỉnh Windows 11), màn hình, máy in và các thông số.",
      "ds": [
       {
        "vi": "Đọc phần chuột: mở Settings → Bluetooth & devices → Mouse, chỉnh Mouse pointer speed; đổi Primary mouse button sang Right cho bạn thuận tay trái, rồi đổi lại.",
        "en": "Read the mouse part: open Settings → Bluetooth & devices → Mouse, adjust Mouse pointer speed; set Primary mouse button to Right for a left-hander, then change it back."
       },
       {
        "vi": "Đọc phần màn hình: chọn thông số cần cho màn hình xem lại pha bóng nhanh.",
        "en": "Read the monitor part: choose the figures that matter for fast replays."
       },
       {
        "vi": "Đọc phần máy in: chọn máy in cho vé và cho băng rôn, giải thích.",
        "en": "Read the printer part: choose printers for tickets and the banner, with reasons."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one setting, then test it.",
     "Đổi một tuỳ chỉnh rồi thử ngay."
    ]
   ],
   "lenh": [
    [
     "Predict first, then check on the page.",
     "Dự đoán trước, rồi kiểm tra trên trang."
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
        "vi": "Nhu cầu",
        "en": "Need"
       },
       {
        "vi": "Thiết bị, thông số",
        "en": "Device and figure"
       }
      ],
      "hang": [
       [
        {
         "vi": "Pha bóng nhanh không nhoè",
         "en": "Fast play without blur"
        },
        {
         "vi": "màn hình tần số quét cao, thời gian phản hồi ngắn",
         "en": "monitor with high refresh rate, short response time"
        }
       ],
       [
        {
         "vi": "In vé ở cổng",
         "en": "Gate tickets"
        },
        {
         "vi": "máy in nhiệt",
         "en": "thermal printer"
        }
       ],
       [
        {
         "vi": "Băng rôn 3 m",
         "en": "3 m banner"
        },
        {
         "vi": "máy in phun khổ lớn",
         "en": "large-format inkjet"
        }
       ],
       [
        {
         "vi": "Bạn thuận tay trái",
         "en": "Left-handed user"
        },
        {
         "vi": "Primary mouse button: Right",
         "en": "Primary mouse button: Right"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match the figure to the need.",
     "Ghép thông số với nhu cầu."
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
    "vi": "Đọc thông số thiết bị",
    "en": "Reading device figures"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Thông số chính",
        "en": "Key figures"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chuột",
         "en": "Mouse"
        },
        {
         "vi": "kết nối (có dây, không dây), độ phân giải dpi, tốc độ",
         "en": "connection, resolution (dpi), speed"
        }
       ],
       [
        {
         "vi": "Màn hình",
         "en": "Monitor"
        },
        {
         "vi": "kích thước (inch), độ phân giải, khả năng thể hiện màu, tần số quét, thời gian phản hồi",
         "en": "size (inches), resolution, colour depth, refresh rate, response time"
        }
       ],
       [
        {
         "vi": "Máy in",
         "en": "Printer"
        },
        {
         "vi": "độ phân giải dpi, khổ giấy, tốc độ in (trang/phút), in màu",
         "en": "dpi, paper size, pages per minute, colour"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Màu 24 bit thể hiện 2^24 = 16 777 216, khoảng 16,7 triệu màu.",
      "en": "24-bit colour shows 2^24 = 16,777,216, about 16.7 million colours."
     }
    }
   ],
   "giang": [
    [
     "Numbers on the box tell you what a device can do.",
     "Con số trên hộp cho biết thiết bị làm được gì."
    ]
   ],
   "meo": "Năng lực số: lựa chọn, kết nối, tuỳ chỉnh thiết bị số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thiết bị vào – ra",
    "en": "Input–output devices"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thiết bị vào: bàn phím, chuột, máy quét, máy đọc mã vạch, camera… Chuột: kết nối, dpi, tốc độ; tuỳ chỉnh ở Settings → Bluetooth & devices → Mouse.",
       "en": "Input: keyboard, mouse, scanner, barcode reader, camera… Mouse: connection, dpi, speed; adjust in Settings → Bluetooth & devices → Mouse."
      },
      {
       "vi": "Màn hình: kích thước (inch), độ phân giải (Full HD 1920 × 1080), màu (24 bit khoảng 16,7 triệu màu), tần số quét, thời gian phản hồi.",
       "en": "Monitor: size (inches), resolution (Full HD 1920 × 1080), colour (24-bit about 16.7 million), refresh rate, response time."
      },
      {
       "vi": "Máy in: kim, laser (nhanh, văn bản), phun (ảnh màu, phông bạt khổ lớn), nhiệt (hoá đơn); thông số dpi, khổ giấy, tốc độ, in màu.",
       "en": "Printers: dot matrix, laser (fast, text), inkjet (colour photos, large banners), thermal (receipts); figures: dpi, paper size, speed, colour."
      }
     ]
    }
   ],
   "giang": [
    [
     "Know the figures before you buy.",
     "Hiểu thông số trước khi mua."
    ]
   ],
   "lenh": [
    [
     "Say resolution and refresh rate in English.",
     "Nói độ phân giải, tần số quét bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "resolution",
     "/ˌrezəˈluːʃn/",
     "độ phân giải"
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
    "vi": "Ví dụ: đọc tờ thông số màn hình",
    "en": "Example: reading a monitor spec sheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "24 inch: đường chéo màn hình 24 inch.",
       "en": "24 inch: a 24-inch diagonal."
      },
      {
       "vi": "1920 × 1080: Full HD.",
       "en": "1920 × 1080: Full HD."
      },
      {
       "vi": "144 Hz, 1 ms: tần số quét cao, thời gian phản hồi ngắn, hợp xem pha bóng nhanh.",
       "en": "144 Hz, 1 ms: high refresh rate and short response time, good for fast play."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Each number has a meaning.",
     "Mỗi con số có ý nghĩa."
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
    "vi": "Câu trả lời này của AI đúng hay sai?",
    "en": "Is this AI answer right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: in băng rôn cổ động màu dài 3 m nên dùng máy in nào? Chatbot trả lời: Dùng máy in nhiệt của quầy bán vé, vì nó in nhanh và rẻ.",
      "en": "Question: which printer for a 3 m colour supporters' banner? The chatbot says: Use the ticket desk's thermal printer, it's fast and cheap."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu trả lời sai ở đâu?",
       "en": "What is wrong with the answer?"
      },
      "chon": [
       {
        "vi": "Máy in nhiệt dùng giấy cảm nhiệt để in hoá đơn; băng rôn màu khổ lớn nên in bằng máy in phun khổ lớn.",
        "en": "Thermal printers use heat paper for receipts; a large colour banner needs a large-format inkjet."
       },
       {
        "vi": "Đúng, máy in nhiệt in mọi thứ.",
        "en": "It's right; thermal printers print anything."
       },
       {
        "vi": "Sai vì phải in bằng máy in kim.",
        "en": "Wrong because it needs a dot matrix."
       },
       {
        "vi": "Sai vì băng rôn không in được.",
        "en": "Wrong because banners can't be printed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu phần các loại máy in trên trang tự học.",
       "en": "Check the printer types on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the AI against your source.",
     "Đối chiếu AI với nguồn."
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
       "vi": "Thông số nào cho biết số lần hiển thị lại hình ảnh trong một giây?",
       "en": "Which figure is the number of screen redraws per second?"
      },
      "chon": [
       {
        "vi": "Tần số quét.",
        "en": "Refresh rate."
       },
       {
        "vi": "Độ phân giải.",
        "en": "Resolution."
       },
       {
        "vi": "Kích thước.",
        "en": "Size."
       },
       {
        "vi": "dpi.",
        "en": "dpi."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thời gian phản hồi là thời gian đổi màu một điểm ảnh.",
       "en": "Response time is the time to change a pixel's colour."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 5 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 5 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chọn thiết bị cho phòng phân tích trận đấu",
    "en": "Equip the match analysis room"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tìm tờ thông số một màn hình, một máy in trên trang chính thức của hãng; giải thích từng con số.",
       "en": "Find a monitor's and a printer's spec sheet on the maker's site and explain each figure."
      },
      {
       "vi": "Đề xuất thiết bị cho phòng phân tích trận đấu của CLB kèm lí do.",
       "en": "Propose devices for the club's analysis room with reasons."
      },
      {
       "vi": "Viết ba câu tiếng Anh mô tả màn hình em chọn.",
       "en": "Write three English sentences describing your chosen monitor."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: chuột dpi cao có luôn tốt hơn không?",
      "en": "Discuss: is a higher-dpi mouse always better?"
     }
    }
   ],
   "giang": [
    [
     "Read specs, then decide.",
     "Đọc thông số rồi mới quyết định."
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
        "peripheral device",
        "thiết bị ngoại vi"
       ],
       [
        "resolution",
        "độ phân giải"
       ],
       [
        "refresh rate",
        "tần số quét"
       ],
       [
        "response time",
        "thời gian phản hồi"
       ],
       [
        "port",
        "cổng kết nối"
       ],
       [
        "driver",
        "trình điều khiển"
       ],
       [
        "plug and play",
        "cắm là chạy"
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
       "vi": "Kể ba thông số của màn hình.",
       "en": "Name three monitor figures."
      },
      {
       "vi": "Máy in nhiệt thường dùng để in gì?",
       "en": "What are thermal printers used for?"
      },
      {
       "vi": "Đổi nút chuột chính cho người thuận tay trái ở đâu?",
       "en": "Where do you swap the main mouse button for a left-hander?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: hoá đơn bán hàng. Câu 3: Settings → Bluetooth & devices → Mouse → Primary mouse button.",
      "en": "Answer to question 2: sales receipts. Question 3: Settings → Bluetooth & devices → Mouse → Primary mouse button."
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
      "vi": "Bài sau: lưu trữ và chia sẻ tệp tin trên Internet. Về nhà đọc tờ thông số thiết bị và làm đề tự luyện.",
      "en": "Next lesson: storing and sharing files online. At home, read a device spec sheet and do the practice test."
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
