/* Bài giảng song ngữ – Bài 7. Thực hành sử dụng thiết bị số thông dụng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai07.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Kết nối không phổ biến trên PDA hiện nay là hồng ngoại. Điện thoại thông minh khác điện thoại thường ở chỗ có hệ điều hành và chạy được ứng dụng. Ảnh chụp thường ở Bộ nhớ trong → DCIM → Camera. Sao chép giữ tệp cũ; di chuyển thì chỗ cũ không còn tệp; muốn chọn tệp phải chạm và giữ.
   Bài cũ tin10-bai07 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai07-moi",
 "tieuDe": {
  "vi": "Bài 7. Thực hành sử dụng thiết bị số thông dụng (khung Góc Lý Tin)",
  "en": "Lesson 7. Practice using common digital devices (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Điện thoại thông minh hoặc máy tính bảng (mỗi nhóm ít nhất một máy), cáp USB nối với máy tính.",
     "en": "Smartphones or tablets (at least one per group) and a USB cable to a computer."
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
    "vi": "Mức 2: học sinh làm theo các lệnh tiếng Anh của GV trên điện thoại (Teacher says), dùng bảng từ (slide 3) và Worksheet 7. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các lệnh tap, swipe, open.",
    "en": "Level 2: students follow the teacher's English instructions on the phone (Teacher says), use the word list (slide 3) and Worksheet 7. Beginner classes: Level 1 – only the word list and the commands tap, swipe, open."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "Personal Digital Assistant (PDA)",
     "am": "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
     "nghia": "thiết bị số hỗ trợ cá nhân",
     "cau": "A smartphone is a modern PDA."
    },
    {
     "tu": "home screen",
     "am": "/həʊm skriːn/",
     "nghia": "màn hình chính",
     "cau": "The home screen shows the app icons."
    },
    {
     "tu": "icon",
     "am": "/ˈaɪkɒn/",
     "nghia": "biểu tượng",
     "cau": "Tap the camera icon to open the camera."
    },
    {
     "tu": "tap",
     "am": "/tæp/",
     "nghia": "chạm nhẹ",
     "cau": "Tap the icon once to open the app."
    },
    {
     "tu": "swipe",
     "am": "/swaɪp/",
     "nghia": "vuốt",
     "cau": "Swipe up to see all the apps."
    },
    {
     "tu": "install",
     "am": "/ɪnˈstɔːl/",
     "nghia": "cài đặt",
     "cau": "You can install apps from the app store."
    },
    {
     "tu": "file manager",
     "am": "/faɪl ˈmænɪdʒə(r)/",
     "nghia": "trình quản lí tệp",
     "cau": "Open the file manager to find your photos."
    },
    {
     "tu": "folder",
     "am": "/ˈfəʊldə(r)/",
     "nghia": "thư mục",
     "cau": "Photos are saved in the DCIM folder."
    },
    {
     "tu": "upload",
     "am": "/ˌʌpˈləʊd/",
     "nghia": "tải lên",
     "cau": "Upload your photos to the cloud."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Ra lệnh thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Press the side button to unlock the phone.",
       "Swipe up and tap the Settings icon."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chức năng",
       "en": "Describing functions"
      },
      "mau": [
       "The file manager lets you copy, move and delete files.",
       "A PDA helps us manage our calendar and contacts."
      ]
     },
     {
      "chucNang": {
       "vi": "Kể các bước",
       "en": "Sequencing steps"
      },
      "mau": [
       "First, open the camera. Then, take a photo. Finally, find it in the gallery.",
       "After that, touch and hold the photo to delete it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giới thiệu thiết bị",
       "en": "Introducing a device"
      },
      "mau": [
       "My phone runs Android. I use it to study online.",
       "My favourite app is the dictionary."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói tiếng Anh khi giới thiệu thiết bị của mình, khi làm theo và ra lệnh “Teacher says”, khi kể các bước tìm ảnh vừa chụp và khi chơi trò chơi ôn tập.",
     "en": "Students speak English when they introduce their devices, follow and give “Teacher says” instructions, describe the steps to find a new photo and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Thiết bị số hỗ trợ cá nhân (PDA); nút bấm, màn hình chính, ứng dụng, trình quản lí tệp; chép ảnh sang máy tính, lên đám mây, gửi qua Zoom.",
     "en": "Personal Digital Assistants; buttons, the home screen, apps and the file manager; copying photos to a computer, to the cloud and through Zoom."
    },
    "communication": {
     "vi": "Dùng câu mệnh lệnh, mô tả chức năng, kể các bước, giới thiệu thiết bị.",
     "en": "Use instructions, describe functions, sequence steps and introduce devices."
    },
    "cognition": {
     "vi": "Phân loại ứng dụng có sẵn và cài thêm; lựa chọn cách lưu, chia sẻ ảnh phù hợp.",
     "en": "Sort built-in and installed apps; choose a suitable way to store and share photos."
    },
    "culture": {
     "vi": "Dùng điện thoại có trách nhiệm; bảo vệ dữ liệu cá nhân, xin phép trước khi chụp hay chia sẻ ảnh người khác.",
     "en": "Use phones responsibly; protect personal data and ask before taking or sharing photos of others."
    }
   },
   "phieu": {
    "tomTat": [
     "A Personal Digital Assistant (PDA), such as a smartphone or tablet, helps us manage calendars, contacts, notes and connects to networks.",
     "Buttons: the side (lock) button turns the screen on or off; the volume buttons change the sound.",
     "The home screen has the status bar, app icons and the navigation bar. We tap, swipe, and touch and hold.",
     "Apps can be built-in (camera, gallery, alarm) or installed from the app store.",
     "The file manager shows folders in internal storage and on the memory card; we can open, copy, move, share and delete files."
    ],
    "viDu": {
     "de": "Find the photo you have just taken and delete it.",
     "buoc": [
      "Step 1 – Open the file manager (or the gallery) and go to the DCIM/Camera folder.",
      "Step 2 – Sort by date: the newest photo is at the top. Tap it to view it.",
      "Step 3 – Touch and hold the photo, then tap Delete and confirm."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which action means “touch the screen and move your finger quickly”?",
      "chon": [
       "tap",
       "swipe",
       "install",
       "upload"
      ],
      "dung": 1,
      "dap": "B. swipe."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "home screen",
        "màn hình chính"
       ],
       [
        "icon",
        "biểu tượng"
       ],
       [
        "folder",
        "thư mục"
       ],
       [
        "install",
        "cài đặt"
       ]
      ],
      "dap": "1 – màn hình chính; 2 – biểu tượng; 3 – thư mục; 4 – cài đặt."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The camera is a built-in app.",
        "dung": true
       },
       {
        "en": "A file manager cannot delete files.",
        "dung": false
       },
       {
        "en": "We can copy photos to a computer with a USB cable.",
        "dung": true
       },
       {
        "en": "It is fine to share a friend's photo without asking.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: First, ______ the camera. Then, take a photo. Finally, find it in the ______.",
      "dap": "open; gallery (or the DCIM folder)."
     },
     {
      "loai": "giaiThich",
      "de": "Introduce your phone or tablet in two English sentences: its operating system and one app you use to study.",
      "dap": "Example: My phone runs Android. I use the dictionary app to look up new English words."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 7 (Thực hành sử dụng thiết bị số thông dụng)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thao tác được nút bấm, màn hình chính, mở và cài ứng dụng.",
      "en": "Uses the buttons and home screen, opens and installs apps."
     },
     {
      "vi": "Dùng được trình quản lí tệp để tìm, xem, xoá ảnh.",
      "en": "Uses the file manager to find, view and delete photos."
     },
     {
      "vi": "Chép hoặc chia sẻ được ảnh sang máy tính, đám mây.",
      "en": "Copies or shares photos to a computer or the cloud."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Làm đúng theo lệnh tiếng Anh: tap, swipe, open, touch and hold.",
      "en": "Follows English instructions correctly: tap, swipe, open, touch and hold."
     },
     {
      "vi": "Kể được các bước bằng First, Then, Finally.",
      "en": "Describes steps with First, Then, Finally."
     }
    ],
    "exit": [
     {
      "vi": "Viết ba bước để chụp và tìm lại một ảnh, bằng tiếng Anh.",
      "en": "Write three English steps to take a photo and find it again."
     },
     {
      "vi": "Nêu một cách bảo vệ dữ liệu cá nhân trên điện thoại.",
      "en": "Give one way to protect personal data on your phone."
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
     5
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống ảnh buổi tập lẫn trong điện thoại; dự đoán ảnh chụp nằm ở thư mục nào.",
     "en": "Set the scattered training photos problem; predict which folder holds the photos."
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
      "vi": "GV giao nhiệm vụ (slide 1–5): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–5): present a real-life situation or puzzle and ask groups to predict the result.",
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
     6,
     7
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Làm Nhiệm vụ 1–4 trên điện thoại theo trang tự học: nút bấm, màn hình, biểu tượng, ứng dụng quản lí tệp; chụp và xoá ảnh thử.",
     "en": "Do Tasks 1–4 on a phone with the self-study page: buttons, screen, icons, the file manager; take and delete a test photo."
    },
    "noiDung": {
     "vi": "Điện thoại; trang tin-hoc/tin10-bai07.html; bảng nhận xét.",
     "en": "Phones; page tin-hoc/tin10-bai07.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng thao tác – kết quả.",
     "en": "An action–result table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, do its activities and questions and note the findings.",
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
     8,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "So sánh kết quả của sao chép, di chuyển, chia sẻ, xoá tệp; nhóm ứng dụng theo ba loại.",
     "en": "Compare the results of copy, move, share and delete; sort apps into three groups."
    },
    "noiDung": {
     "vi": "Bảng so sánh.",
     "en": "Comparison table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 8–8): ask Ss to compare their prediction with the result and try another example.",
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
     "vi": "Kiến thức: thực hành sử dụng thiết bị số thông dụng",
     "en": "Explain: using common digital devices"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu PDA, hệ điều hành, các nhóm ứng dụng, cấu trúc thư mục trên điện thoại song ngữ.",
     "en": "State PDAs, operating systems, app groups and the phone's folder structure in both languages."
    },
    "noiDung": {
     "vi": "PDA; iOS, Android; DCIM → Camera; chạm và giữ để chọn.",
     "en": "PDA; iOS, Android; DCIM → Camera; touch and hold to select."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 9–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện hướng dẫn AI: di chuyển ảnh sang thư mục Đội bóng thì ảnh vẫn còn trong Camera.",
     "en": "Question the AI claim that moving photos to the Đội bóng folder leaves them in Camera."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, điện thoại.",
     "en": "The AI instructions and a phone."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, hướng dẫn đúng.",
     "en": "The error named and the right steps."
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập nhận biết điện thoại thông minh; sao lưu ảnh lên máy tính, đám mây; củng cố từ vựng.",
     "en": "Practise recognising smartphones; back up photos to a computer and the cloud; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 7. Thực hành sử dụng thiết bị số thông dụng",
    "en": "Lesson 7. Practice using common digital devices"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Ảnh buổi tập nằm lẫn trong điện thoại, cần gom vào một thư mục và gửi cho cả đội → làm bốn nhiệm vụ với điện thoại theo trang tự học → so sánh sao chép, di chuyển, chia sẻ, xoá tệp → phản biện hướng dẫn của AI nhầm di chuyển với sao chép",
      "en": "Training photos are scattered on a phone and need to go in one folder and out to the team → do the four phone tasks on the self-study page → compare copying, moving, sharing and deleting files → question AI instructions that confuse moving with copying"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết thực hành (90 phút)",
      "en": "Time: 2 periods thực hành"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. After training your phone is full of photos. Today we learn to find, sort and share them like a pro.",
     "Chào cả lớp. Sau buổi tập, điện thoại đầy ảnh. Hôm nay ta học cách tìm, sắp xếp và chia sẻ chúng thành thạo."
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
     "Personal Digital Assistant (PDA)",
     "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
     "thiết bị số hỗ trợ cá nhân"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai07.html (Hoạt động 1 trợ thủ số cá nhân, Nhiệm vụ 1–4 nút bấm, màn hình, biểu tượng ứng dụng, ứng dụng quản lí tệp, câu hỏi có đáp án). Học sinh cần điện thoại hoặc máy tính bảng; nhóm nào không có thì dùng máy của giáo viên trên máy chiếu. Nhắc học sinh chỉ xoá ảnh vừa chụp thử. Bài cũ (tin10-bai07) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** trợ thủ số cá nhân (PDA), hệ điều hành iOS, Android và các chức năng, ứng dụng tiêu biểu.",
       "en": "**Recognise** personal digital assistants (PDAs), iOS and Android, and their typical functions and apps."
      },
      {
       "vi": "**Thực hành** các nút bấm, màn hình, ứng dụng và quản lí tệp trên điện thoại theo trang tự học.",
       "en": "**Practise** the buttons, screen, apps and file management on a phone with the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** cách sao chép, di chuyển, chia sẻ, xoá tệp.",
       "en": "**Explain in Vietnamese and in English** how to copy, move, share and delete files."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện nhầm di chuyển với sao chép.",
       "en": "**Judge AI instructions**: spot moving confused with copying."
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
         "vi": "Tình huống ảnh buổi tập; dự đoán",
         "en": "Training photos; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Bốn nhiệm vụ với điện thoại theo trang tự học",
         "en": "The four phone tasks with the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh thao tác với tệp",
         "en": "Compare file operations"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thiết bị số cá nhân song ngữ",
         "en": "Personal digital devices in two languages"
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
         "vi": "Personal Digital Assistant (PDA)",
         "en": "Personal Digital Assistant (PDA)"
        },
        {
         "vi": "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
         "en": "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/"
        },
        {
         "vi": "thiết bị số hỗ trợ cá nhân",
         "en": "thiết bị số hỗ trợ cá nhân"
        }
       ],
       [
        {
         "vi": "home screen",
         "en": "home screen"
        },
        {
         "vi": "/həʊm skriːn/",
         "en": "/həʊm skriːn/"
        },
        {
         "vi": "màn hình chính",
         "en": "màn hình chính"
        }
       ],
       [
        {
         "vi": "icon",
         "en": "icon"
        },
        {
         "vi": "/ˈaɪkɒn/",
         "en": "/ˈaɪkɒn/"
        },
        {
         "vi": "biểu tượng",
         "en": "biểu tượng"
        }
       ],
       [
        {
         "vi": "tap",
         "en": "tap"
        },
        {
         "vi": "/tæp/",
         "en": "/tæp/"
        },
        {
         "vi": "chạm nhẹ",
         "en": "chạm nhẹ"
        }
       ],
       [
        {
         "vi": "swipe",
         "en": "swipe"
        },
        {
         "vi": "/swaɪp/",
         "en": "/swaɪp/"
        },
        {
         "vi": "vuốt",
         "en": "vuốt"
        }
       ],
       [
        {
         "vi": "install",
         "en": "install"
        },
        {
         "vi": "/ɪnˈstɔːl/",
         "en": "/ɪnˈstɔːl/"
        },
        {
         "vi": "cài đặt",
         "en": "cài đặt"
        }
       ],
       [
        {
         "vi": "file manager",
         "en": "file manager"
        },
        {
         "vi": "/faɪl ˈmænɪdʒə(r)/",
         "en": "/faɪl ˈmænɪdʒə(r)/"
        },
        {
         "vi": "trình quản lí tệp",
         "en": "trình quản lí tệp"
        }
       ],
       [
        {
         "vi": "folder",
         "en": "folder"
        },
        {
         "vi": "/ˈfəʊldə(r)/",
         "en": "/ˈfəʊldə(r)/"
        },
        {
         "vi": "thư mục",
         "en": "thư mục"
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
     "Personal Digital Assistant (PDA)",
     "/ˈpɜːsənl ˈdɪdʒɪtl əˈsɪstənt/",
     "thiết bị số hỗ trợ cá nhân"
    ],
    [
     "home screen",
     "/həʊm skriːn/",
     "màn hình chính"
    ],
    [
     "icon",
     "/ˈaɪkɒn/",
     "biểu tượng"
    ],
    [
     "tap",
     "/tæp/",
     "chạm nhẹ"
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
    "vi": "Tình huống: ảnh buổi tập",
    "en": "Problem: training photos"
   },
   "khoi": [
    {
     "p": {
      "vi": "Sau buổi tập, em chụp 40 ảnh đội bóng. Ảnh nằm lẫn với ảnh gia đình trong điện thoại. Thầy cần em gom ảnh đội vào thư mục Đội bóng, gửi cho cả đội và sao lưu lên máy tính.",
      "en": "After training you took 40 team photos. They are mixed with family photos on your phone. The coach wants them in a Đội bóng folder, sent to the team and backed up on a computer."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc cần làm",
        "en": "Job"
       },
       {
        "vi": "Công cụ trên điện thoại",
        "en": "Tool on the phone"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tìm ảnh",
         "en": "Find the photos"
        },
        {
         "vi": "ứng dụng quản lí tệp (Files, My Files…)",
         "en": "a file manager app (Files, My Files…)"
        }
       ],
       [
        {
         "vi": "Gom vào một thư mục",
         "en": "Gather them in one folder"
        },
        {
         "vi": "chạm và giữ → Di chuyển",
         "en": "touch and hold → Move"
        }
       ],
       [
        {
         "vi": "Gửi cho đội",
         "en": "Send to the team"
        },
        {
         "vi": "Chia sẻ qua Zalo, Zoom…",
         "en": "Share via Zalo, Zoom…"
        }
       ],
       [
        {
         "vi": "Sao lưu",
         "en": "Back up"
        },
        {
         "vi": "cáp USB hoặc Google Drive, OneDrive",
         "en": "USB cable or Google Drive, OneDrive"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trợ thủ số cá nhân (PDA) có đặc điểm quan trọng nào?",
       "en": "What is a key feature of a personal digital assistant (PDA)?"
      },
      "chon": [
       {
        "vi": "Nhỏ gọn, tích hợp nhiều chức năng và kết nối được mạng.",
        "en": "Small, with many functions, and able to connect to a network."
       },
       {
        "vi": "Chỉ dùng để gọi điện.",
        "en": "Only for calls."
       },
       {
        "vi": "Phải cắm điện liên tục.",
        "en": "Always plugged in."
       },
       {
        "vi": "Không có hệ điều hành.",
        "en": "No operating system."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Điện thoại thông minh, máy tính bảng, đồng hồ thông minh, máy đọc sách là PDA.",
       "en": "Smartphones, tablets, smartwatches and e-readers are PDAs."
      }
     }
    }
   ],
   "giang": [
    [
     "Your phone is a personal digital assistant.",
     "Điện thoại của em là một trợ thủ số cá nhân."
    ]
   ],
   "meo": "Nhắc học sinh không xoá ảnh, tệp quan trọng khi thực hành."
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
      "vi": "Mở ứng dụng quản lí tệp, ảnh em vừa chụp bằng ứng dụng Máy ảnh thường nằm ở thư mục nào?",
      "en": "In the file manager, where are photos taken with the Camera app usually kept?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Bộ nhớ trong → Download",
       "en": "A. Internal storage → Download"
      },
      {
       "vi": "B. Bộ nhớ trong → DCIM → Camera",
       "en": "B. Internal storage → DCIM → Camera"
      },
      {
       "vi": "C. Bộ nhớ trong → Music",
       "en": "C. Internal storage → Music"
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
    "vi": "Thực hành với điện thoại",
    "en": "Practice with a phone"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành sử dụng thiết bị số thông dụng – trang tự học Tin 10 Bài 7",
       "en": "Using common digital devices – Tin 10 Lesson 7 self-study page"
      },
      "url": "../tin-hoc/tin10-bai07.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hướng dẫn từng bước, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, Nhiệm vụ 1–4 và câu hỏi có đáp án trên trang.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1–2: nhận biết nút khoá, nút âm lượng; xem thanh trạng thái và hệ điều hành của máy (iOS hay Android).",
        "en": "Tasks 1–2: find the lock and volume buttons; read the status bar and the phone's operating system (iOS or Android)."
       },
       {
        "vi": "Nhiệm vụ 3: xếp các biểu tượng trên máy vào ba nhóm: chức năng thiết yếu, ứng dụng có sẵn, ứng dụng cài thêm.",
        "en": "Task 3: sort the icons on the phone into three groups: essential functions, built-in apps and installed apps."
       },
       {
        "vi": "Nhiệm vụ 4: mở ứng dụng quản lí tệp, vào DCIM → Camera, mở một ảnh thử rồi chạm và giữ để xoá ảnh đó.",
        "en": "Task 4: open the file manager, go to DCIM → Camera, open a test photo, then touch and hold to delete it."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Touch and hold to select a file.",
     "Chạm và giữ để chọn tệp."
    ]
   ],
   "lenh": [
    [
     "Predict before you open the answer.",
     "Dự đoán trước khi mở đáp án."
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
         "vi": "Bấm nút khoá",
         "en": "Press the lock button"
        },
        {
         "vi": "bật máy hoặc tắt màn hình",
         "en": "turns on the phone or the screen off"
        }
       ],
       [
        {
         "vi": "Thanh trạng thái",
         "en": "Status bar"
        },
        {
         "vi": "giờ, kết nối, % pin",
         "en": "time, connection, battery %"
        }
       ],
       [
        {
         "vi": "Chạm nhanh vào tệp",
         "en": "Tap a file"
        },
        {
         "vi": "mở tệp",
         "en": "opens it"
        }
       ],
       [
        {
         "vi": "Chạm và giữ tệp",
         "en": "Touch and hold a file"
        },
        {
         "vi": "hiện nút sao chép, di chuyển, chia sẻ, xoá",
         "en": "shows copy, move, share and delete"
        }
       ],
       [
        {
         "vi": "Mở DCIM → Camera",
         "en": "Open DCIM → Camera"
        },
        {
         "vi": "thấy ảnh vừa chụp",
         "en": "the new photo"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A tap opens, a long press selects.",
     "Chạm nhanh để mở, chạm giữ để chọn."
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
    "vi": "Bốn thao tác với ảnh đội bóng",
    "en": "Four actions on the team photos"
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
        "vi": "Ở thư mục Camera",
        "en": "In Camera"
       },
       {
        "vi": "Ở nơi mới",
        "en": "At the new place"
       }
      ],
      "hang": [
       [
        {
         "vi": "Sao chép sang Đội bóng",
         "en": "Copy to Đội bóng"
        },
        {
         "vi": "vẫn còn ảnh",
         "en": "photo still there"
        },
        {
         "vi": "thêm một bản",
         "en": "a new copy"
        }
       ],
       [
        {
         "vi": "Di chuyển sang Đội bóng",
         "en": "Move to Đội bóng"
        },
        {
         "vi": "không còn ảnh",
         "en": "photo gone"
        },
        {
         "vi": "có ảnh",
         "en": "photo there"
        }
       ],
       [
        {
         "vi": "Chia sẻ qua Zalo",
         "en": "Share via Zalo"
        },
        {
         "vi": "vẫn còn ảnh",
         "en": "photo still there"
        },
        {
         "vi": "bạn nhận một bản",
         "en": "a friend gets a copy"
        }
       ],
       [
        {
         "vi": "Xoá",
         "en": "Delete"
        },
        {
         "vi": "không còn ảnh",
         "en": "photo gone"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: muốn gom ảnh mà không tốn thêm bộ nhớ thì di chuyển; muốn giữ bản gốc thì sao chép; hệ thống tệp trên điện thoại phân cấp giống máy tính.",
      "en": "Conclusion: move photos to gather them without using extra space; copy them to keep the originals; a phone's file system is a hierarchy like a computer's."
     }
    }
   ],
   "giang": [
    [
     "Copy keeps the original; move does not.",
     "Sao chép giữ bản gốc; di chuyển thì không."
    ]
   ],
   "meo": "Năng lực số: sắp xếp, sao lưu dữ liệu cá nhân."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thiết bị số cá nhân",
    "en": "Personal digital devices"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trợ thủ số cá nhân (PDA) là thiết bị số nhỏ gọn, tích hợp nhiều chức năng và kết nối mạng: điện thoại thông minh, máy tính bảng, đồng hồ thông minh, máy đọc sách. Kết nối phổ biến: USB, thẻ nhớ, bluetooth, wifi.",
       "en": "A personal digital assistant (PDA) is a small digital device with many functions and network access: smartphones, tablets, smartwatches and e-readers. Common connections: USB, memory cards, bluetooth, wifi."
      },
      {
       "vi": "Hai hệ điều hành phổ biến: iOS (Apple) và Android (Google). Ứng dụng gồm chức năng thiết yếu, ứng dụng có sẵn và ứng dụng cài thêm từ chợ phần mềm.",
       "en": "Two common operating systems: iOS (Apple) and Android (Google). Apps include essential functions, built-in apps and apps installed from an app store."
      },
      {
       "vi": "Ứng dụng quản lí tệp tổ chức tệp phân cấp như máy tính; chạm và giữ để chọn tệp rồi sao chép, di chuyển, chia sẻ, xoá.",
       "en": "A file manager organises files in a hierarchy like a computer; touch and hold to select, then copy, move, share or delete."
      }
     ]
    }
   ],
   "giang": [
    [
     "Android and iOS are the two main systems.",
     "Android và iOS là hai hệ điều hành chính."
    ]
   ],
   "lenh": [
    [
     "Say copy, move, share and delete in English.",
     "Nói sao chép, di chuyển, chia sẻ, xoá bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "file manager",
     "/faɪl ˈmænɪdʒə/",
     "ứng dụng quản lí tệp"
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
    "vi": "Ví dụ: sao lưu ảnh đội bóng",
    "en": "Example: backing up the team photos"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nối điện thoại với máy tính bằng cáp USB, chọn chế độ cho phép truyền tệp trên điện thoại.",
       "en": "Connect the phone to a computer by USB and allow file transfer on the phone."
      },
      {
       "vi": "Trên máy tính mở ổ đĩa của điện thoại, vào DCIM → Camera, chọn ảnh rồi sao chép sang thư mục Doi_bong.",
       "en": "On the computer open the phone's drive, go to DCIM → Camera, select the photos and copy them to a Doi_bong folder."
      },
      {
       "vi": "Hoặc mở Google Drive, OneDrive trên điện thoại, chọn Tải lên để ảnh lưu trên đám mây, xem được từ thiết bị khác.",
       "en": "Or open Google Drive or OneDrive on the phone and Upload so the photos are in the cloud and viewable elsewhere."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Back up before you delete.",
     "Sao lưu trước khi xoá."
    ]
   ],
   "meo": "Có thể làm mẫu trên máy chiếu."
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
      "vi": "Câu hỏi: em muốn đưa ảnh đội bóng vào thư mục mới nhưng vẫn giữ ảnh trong Camera. Chatbot hướng dẫn: Chạm và giữ các ảnh, chọn Di chuyển sang thư mục Đội bóng; ảnh vẫn còn trong Camera.",
      "en": "Question: you want the team photos in a new folder but also kept in Camera. A chatbot says: Touch and hold the photos, choose Move to the Đội bóng folder; they will still be in Camera."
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
        "vi": "Di chuyển làm ảnh không còn ở Camera; muốn giữ ảnh ở cả hai nơi phải chọn Sao chép.",
        "en": "Moving removes the photos from Camera; to keep them in both places, choose Copy."
       },
       {
        "vi": "Đúng, di chuyển giữ ảnh ở cả hai nơi.",
        "en": "It's right; moving keeps them in both."
       },
       {
        "vi": "Phải chọn Xoá.",
        "en": "Choose Delete."
       },
       {
        "vi": "Phải chạm nhanh, không chạm giữ.",
        "en": "Tap, don't touch and hold."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử với một ảnh chụp thử: Di chuyển rồi mở lại thư mục Camera để kiểm tra.",
       "en": "Try it with a test photo: Move it, then reopen Camera to check."
      }
     }
    }
   ],
   "giang": [
    [
     "Check AI steps on a test file first.",
     "Thử các bước của AI trên tệp thử trước."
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
       "vi": "Điện thoại thông minh khác điện thoại di động thường ở điểm nào?",
       "en": "How does a smartphone differ from an ordinary mobile phone?"
      },
      "chon": [
       {
        "vi": "Có hệ điều hành và chạy được các ứng dụng.",
        "en": "It has an operating system and runs apps."
       },
       {
        "vi": "Có danh bạ.",
        "en": "It has contacts."
       },
       {
        "vi": "Nhắn tin được.",
        "en": "It can text."
       },
       {
        "vi": "Gọi điện được.",
        "en": "It can call."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Điện thoại thường cũng có danh bạ, nhắn tin, gọi điện.",
       "en": "Ordinary phones also have contacts, texts and calls."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 7 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 7 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sắp xếp kho ảnh của đội",
    "en": "Organise the team's photo library"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: tạo thư mục Đội bóng, sao chép ảnh buổi tập vào đó và sao lưu lên máy tính hoặc Google Drive.",
       "en": "At home: create a Đội bóng folder, copy the training photos into it and back them up to a computer or Google Drive."
      },
      {
       "vi": "Gửi một ảnh cho thầy qua ứng dụng học trực tuyến (khung Chat của Zoom hoặc Meet).",
       "en": "Send one photo to the coach through an online class app (the Zoom or Meet chat)."
      },
      {
       "vi": "Ghi lại tên ứng dụng quản lí tệp và hệ điều hành trên điện thoại của em.",
       "en": "Note your phone's file manager app and operating system."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: trước khi chia sẻ ảnh có bạn bè, em cần làm gì?",
      "en": "Discuss: what should you do before sharing photos of friends?"
     }
    }
   ],
   "giang": [
    [
     "Ask before you share.",
     "Xin phép trước khi chia sẻ."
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
        "Personal Digital Assistant (PDA)",
        "thiết bị số hỗ trợ cá nhân"
       ],
       [
        "home screen",
        "màn hình chính"
       ],
       [
        "icon",
        "biểu tượng"
       ],
       [
        "tap",
        "chạm nhẹ"
       ],
       [
        "swipe",
        "vuốt"
       ],
       [
        "install",
        "cài đặt"
       ],
       [
        "file manager",
        "trình quản lí tệp"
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
       "vi": "Kể hai hệ điều hành phổ biến trên điện thoại.",
       "en": "Name two common phone operating systems."
      },
      {
       "vi": "Sao chép và di chuyển tệp khác nhau thế nào?",
       "en": "How do copying and moving a file differ?"
      },
      {
       "vi": "Ảnh chụp thường nằm ở thư mục nào?",
       "en": "Where are photos usually stored?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: iOS, Android. Câu 2: sao chép giữ tệp cũ, di chuyển thì chỗ cũ không còn. Câu 3: DCIM → Camera.",
      "en": "Answer to question 1: iOS, Android. Question 2: copying keeps the original; moving removes it. Question 3: DCIM → Camera."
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
      "vi": "Bài sau: mạng máy tính trong cuộc sống hiện đại. Về nhà sắp xếp, sao lưu ảnh và làm đề tự luyện.",
      "en": "Next lesson: computer networks in modern life. At home, organise and back up your photos and do the practice test."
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
