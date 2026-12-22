/* Bài giảng song ngữ – Bài 2. Thực hành sử dụng hệ điều hành – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai02.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: File Explorer mở bằng Windows + E; Windows 11 có thanh lệnh gọn New, Cut, Paste… Sửa lỗi đĩa, hợp mảnh: File Explorer, nháy phải ổ đĩa, Properties, Tools; Check kiểm tra và khắc phục lỗi đĩa, Optimize tối ưu hoá, hợp mảnh.
   Bài cũ tin11-bai02 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai02-moi",
 "tomTat": "../tin-hoc/tin11-bai02.html",
 "tieuDe": {
  "vi": "Bài 2. Thực hành sử dụng hệ điều hành (khung Góc Lý Tin)",
  "en": "Lesson 2. Practice: using an operating system (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1–2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính Windows 11, điện thoại; thư mục mẫu chứa ảnh, video bóng đá để sắp xếp.",
     "en": "Windows 11 computers and phones; a sample folder of football photos and videos to organise."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, các lệnh tiếng Anh trên giao diện (New, Rename, Cut, Paste…) và một phần Worksheet 2. Lớp mới làm quen: Mức 1 – chỉ đọc đúng tên lệnh và mẫu câu “Right-click the folder and choose Rename”. Lớp khá: Mức 3 – học sinh hướng dẫn bạn bằng tiếng Anh các bước hợp mảnh đĩa. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English command names on screen (New, Rename, Cut, Paste…) and part of Worksheet 2. New classes: Level 1 – only reading the command names and the frame “Right-click the folder and choose Rename”. Stronger classes: Level 3 – students guide a partner through the defragmenting steps in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 2 và tên lệnh trên giao diện Windows 11 (tài liệu tập huấn của Bộ chưa có bảng từ riêng cho bài này); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "desktop",
     "am": "/ˈdesktɒp/",
     "nghia": "màn hình nền",
     "cau": "Icons of files, folders and apps appear on the desktop."
    },
    {
     "tu": "taskbar",
     "am": "/ˈtɑːskbɑː(r)/",
     "nghia": "thanh công việc",
     "cau": "Pin the apps you use most to the taskbar."
    },
    {
     "tu": "folder",
     "am": "/ˈfəʊldə(r)/",
     "nghia": "thư mục",
     "cau": "Create a new folder for each subject."
    },
    {
     "tu": "right-click",
     "am": "/ˌraɪt ˈklɪk/",
     "nghia": "nháy nút phải chuột",
     "cau": "Right-click a file to see the commands you can use with it."
    },
    {
     "tu": "utility",
     "am": "/juːˈtɪləti/",
     "nghia": "tiện ích",
     "cau": "Disk check is a utility that comes with the operating system."
    },
    {
     "tu": "fragmented",
     "am": "/fræɡˈmentɪd/",
     "nghia": "bị phân mảnh",
     "cau": "A fragmented file is stored in clusters on different tracks."
    },
    {
     "tu": "defragment",
     "am": "/ˌdiːfræɡˈment/",
     "nghia": "hợp mảnh",
     "cau": "Defragmenting a hard disk makes it read files faster."
    },
    {
     "tu": "contacts",
     "am": "/ˈkɒntækts/",
     "nghia": "danh bạ",
     "cau": "You can add, edit, share and delete people in your contacts."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Right-click the folder and choose Rename.",
       "Open File Explorer, then click New and choose Folder."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân biệt hai thao tác",
       "en": "Telling two actions apart"
      },
      "mau": [
       "Copy makes a second copy, but Cut moves the file.",
       "A single click selects an icon, whereas a double-click opens it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân – kết quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "When a file is fragmented, the head has to move more, so reading takes longer.",
       "Defragmenting puts the clusters of a file together."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh đọc và làm theo tên lệnh tiếng Anh trên giao diện, hướng dẫn bạn cùng cặp bằng mẫu câu ra lệnh, đọc kết quả chương trình Python (Before, After, jumps) và đặt tên thư mục, báo thức bằng tiếng Anh.",
     "en": "Ss read and follow the English command names on screen, guide their partners with instruction frames, read the Python output (Before, After, jumps) and name folders and alarms in English."
    }
   },
   "c4": {
    "content": {
     "vi": "Giao diện hệ điều hành; quản lí tệp và thư mục; tiện ích kiểm tra đĩa và hợp mảnh; tiện ích danh bạ, đồng hồ, quản lí ứng dụng trên thiết bị di động.",
     "en": "The OS interface; managing files and folders; the disk check and defragment utilities; contacts, clock and app management on mobile devices."
    },
    "communication": {
     "vi": "Dùng mẫu câu ra lệnh và so sánh ở mục b khi làm việc theo cặp và báo cáo.",
     "en": "Use the instruction and comparison frames in b) during pair work and reports."
    },
    "cognition": {
     "vi": "So sánh Windows – Ubuntu, Cut – Copy; giải thích vì sao phân mảnh làm chậm đĩa; suy luận vì sao không hợp mảnh ổ SSD.",
     "en": "Compare Windows with Ubuntu and Cut with Copy; explain why fragmentation slows a disk; reason why SSDs are not defragmented."
    },
    "culture": {
     "vi": "Sắp xếp tệp ngăn nắp; xoá ứng dụng không cần thiết; tôn trọng thông tin cá nhân khi chia sẻ danh bạ.",
     "en": "Keeping files tidy; removing unneeded apps; respecting personal data when sharing contacts."
    }
   },
   "phieu": {
    "tomTat": [
     "Windows and Ubuntu both have a GUI: icons with names, application windows, a status bar and a place for quick access (taskbar, Start button, the left dock in Ubuntu).",
     "In File Explorer you can create (New → Folder), rename, delete, move (Cut → Paste) and copy (Copy → Paste) files and folders. A double-click opens an item; a right-click shows its commands.",
     "A hard disk stores data on tracks divided into sectors (512 bytes); data is read and written in clusters. A fragmented file is slow to read. Check disk fixes disk errors; Optimize (defragment) puts the clusters of each file together.",
     "Mobile utilities: contacts (add, edit, share, delete), the clock (alarms, timer, stopwatch) and app management (uninstall unneeded apps)."
    ],
    "viDu": {
     "de": "Describe the steps to defragment drive D: in Windows.",
     "buoc": [
      "Step 1 – Open File Explorer, right-click drive D: and choose Properties.",
      "Step 2 – In the Properties window, open the Tools tab.",
      "Step 3 – Click Optimize, choose drive D: and click Optimize again (use Check to fix disk errors)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "You want to move a folder to another place. Which commands do you use?",
      "chon": [
       "Copy, then Paste",
       "Cut, then Paste",
       "Rename",
       "Delete"
      ],
      "dung": 1,
      "dap": "B. Cut, then Paste moves the folder; Copy leaves the old one in place."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "taskbar",
        "thanh công việc"
       ],
       [
        "utility",
        "tiện ích"
       ],
       [
        "defragment",
        "hợp mảnh"
       ],
       [
        "contacts",
        "danh bạ"
       ]
      ],
      "dap": "1 – thanh công việc; 2 – tiện ích; 3 – hợp mảnh; 4 – danh bạ."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A single click on a desktop icon opens it.",
        "dung": false
       },
       {
        "en": "Each sector of a hard disk stores 512 bytes.",
        "dung": true
       },
       {
        "en": "Defragmenting is useful only for magnetic hard disks.",
        "dung": true
       },
       {
        "en": "System apps on Android can always be uninstalled.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: To fix disk errors, open Properties → Tools and click ______. To put the clusters of each file together, click ______.",
      "dap": "Check; Optimize."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in one or two English sentences why a fragmented file takes longer to read.",
      "dap": "Its clusters are on different tracks, so the read/write head has to move many times, and each move takes time."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 2, tr.10–14; trang hỗ trợ Microsoft, Google, Apple."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thực hiện đúng tạo, đổi tên, xoá, di chuyển, sao chép thư mục và tệp.",
      "en": "Creates, renames, deletes, moves and copies folders and files correctly."
     },
     {
      "vi": "Nêu đúng các bước kiểm tra đĩa và hợp mảnh; giải thích được vì sao hợp mảnh làm đĩa nhanh hơn.",
      "en": "Gives the steps to check and defragment a disk and explains why defragmenting speeds it up."
     },
     {
      "vi": "Sử dụng được danh bạ, đồng hồ và quản lí ứng dụng trên điện thoại.",
      "en": "Uses contacts, the clock and app management on a phone."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng và hiểu tên lệnh: New, Rename, Cut, Copy, Paste, Delete, Properties, Optimize.",
      "en": "Reads and understands the command names: New, Rename, Cut, Copy, Paste, Delete, Properties, Optimize."
     },
     {
      "vi": "Hướng dẫn bạn bằng câu ra lệnh tiếng Anh.",
      "en": "Guides a partner with English instructions."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh phân biệt Cut và Copy.",
      "en": "Write one English sentence about the difference between Cut and Copy."
     },
     {
      "vi": "Ghi đường đi đến nút Optimize trong Windows.",
      "en": "Write the path to the Optimize button in Windows."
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
     "vi": "Trang tin-hoc/tin11-bai02.html.",
     "en": "Page tin-hoc/tin11-bai02.html."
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
     "vi": "Kiến thức: sử dụng hệ điều hành và tiện ích",
     "en": "Explain: using the OS and its utilities"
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
    "vi": "Bài 2. Thực hành sử dụng hệ điều hành",
    "en": "Lesson 2. Practice: using an operating system"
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
      "vi": "Thư mục video, ảnh của CLB bóng đá trường lộn xộn, máy tính dựng video chạy chậm → làm theo trang tự học: giao diện đồ hoạ, File Explorer tạo, đổi tên, di chuyển thư mục; tiện ích kiểm tra lỗi đĩa và hợp mảnh; tiện ích trên điện thoại → phản biện câu trả lời của AI nhầm chức năng Check và Optimize",
      "en": "The school football club's video and photo folders are a mess and the editing computer is slow → follow the self-study page: the graphical interface, File Explorer to create, rename and move folders, disk check and optimisation utilities, phone utilities → question an AI that mixes up Check and Optimize"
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
     "Good morning, class. A tidy changing room helps a team; a tidy computer helps a club. Today we organise files and use utilities that keep a computer healthy.",
     "Chào cả lớp. Phòng thay đồ gọn gàng giúp đội bóng, máy tính gọn gàng giúp CLB. Hôm nay ta sắp xếp tệp và dùng tiện ích giữ máy tính khoẻ."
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
     "desktop",
     "/ˈdesktɒp/",
     "màn hình nền"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai02.html. Thực hành trên Windows 11 (trang ghi giao diện Windows 10 trong SGK khác). Nhiệm vụ 1: giao diện, File Explorer (Windows + E). Nhiệm vụ 2: tiện ích, Properties → Tools → Check, Optimize. Nhiệm vụ 3: tiện ích trên điện thoại. Không xoá dữ liệu thật trên máy phòng học; dùng thư mục mẫu. Bài cũ (tin11-bai02) vẫn giữ để so sánh."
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
       "vi": "**Thực hành** một số chức năng cơ bản của hệ điều hành máy tính cá nhân: giao diện, quản lí tệp và thư mục.",
       "en": "**Use** basic PC OS functions: the interface and managing files and folders."
      },
      {
       "vi": "**Sử dụng** một vài tiện ích nâng cao hiệu quả máy tính và tiện ích cơ bản trên thiết bị di động.",
       "en": "**Use** some utilities that improve a PC and basic mobile utilities."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách tổ chức thư mục và bảo trì đĩa.",
       "en": "**Describe in Vietnamese and in English** organising folders and maintaining disks."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm chức năng tiện ích đĩa.",
       "en": "**Judge an AI answer**: spot confused disk utility functions."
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
         "vi": "Kiến thức song ngữ: sử dụng hệ điều hành và tiện ích",
         "en": "Key ideas in two languages: using the OS and its utilities"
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
         "vi": "1.1.NC1c",
         "en": "1.1.NC1c"
        },
        {
         "vi": "Tổ chức, lưu trữ và truy xuất dữ liệu: tạo cây thư mục hợp lí, đặt tên rõ ràng, tìm lại tệp nhanh.",
         "en": "Organise, store and find data: build a sensible folder tree, use clear names and find files quickly."
        }
       ],
       [
        {
         "vi": "AI 11.C3.MR2",
         "en": "AI 11.C3.MR2"
        },
        {
         "vi": "Sử dụng tính năng AI có sẵn trong hệ điều hành (trợ lí ảo, ra lệnh bằng giọng nói) để làm việc nhanh hơn và biết giới hạn của nó.",
         "en": "Use AI features built into the OS (virtual assistant, voice commands) to work faster, and know their limits."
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
         "vi": "desktop",
         "en": "desktop"
        },
        {
         "vi": "/ˈdesktɒp/",
         "en": "/ˈdesktɒp/"
        },
        {
         "vi": "màn hình nền",
         "en": "màn hình nền"
        }
       ],
       [
        {
         "vi": "taskbar",
         "en": "taskbar"
        },
        {
         "vi": "/ˈtɑːskbɑː(r)/",
         "en": "/ˈtɑːskbɑː(r)/"
        },
        {
         "vi": "thanh công việc",
         "en": "thanh công việc"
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
       ],
       [
        {
         "vi": "right-click",
         "en": "right-click"
        },
        {
         "vi": "/ˌraɪt ˈklɪk/",
         "en": "/ˌraɪt ˈklɪk/"
        },
        {
         "vi": "nháy nút phải chuột",
         "en": "nháy nút phải chuột"
        }
       ],
       [
        {
         "vi": "utility",
         "en": "utility"
        },
        {
         "vi": "/juːˈtɪləti/",
         "en": "/juːˈtɪləti/"
        },
        {
         "vi": "tiện ích",
         "en": "tiện ích"
        }
       ],
       [
        {
         "vi": "fragmented",
         "en": "fragmented"
        },
        {
         "vi": "/fræɡˈmentɪd/",
         "en": "/fræɡˈmentɪd/"
        },
        {
         "vi": "bị phân mảnh",
         "en": "bị phân mảnh"
        }
       ],
       [
        {
         "vi": "defragment",
         "en": "defragment"
        },
        {
         "vi": "/ˌdiːfræɡˈment/",
         "en": "/ˌdiːfræɡˈment/"
        },
        {
         "vi": "hợp mảnh",
         "en": "hợp mảnh"
        }
       ],
       [
        {
         "vi": "contacts",
         "en": "contacts"
        },
        {
         "vi": "/ˈkɒntækts/",
         "en": "/ˈkɒntækts/"
        },
        {
         "vi": "danh bạ",
         "en": "danh bạ"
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
     "desktop",
     "/ˈdesktɒp/",
     "màn hình nền"
    ],
    [
     "taskbar",
     "/ˈtɑːskbɑː(r)/",
     "thanh công việc"
    ],
    [
     "folder",
     "/ˈfəʊldə(r)/",
     "thư mục"
    ],
    [
     "right-click",
     "/ˌraɪt ˈklɪk/",
     "nháy nút phải chuột"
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
    "vi": "Tình huống: máy tính của CLB lộn xộn và chậm",
    "en": "Problem: the club computer is messy and slow"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ổ đĩa máy tính CLB có hàng trăm tệp video, ảnh nằm lẫn lộn ngoài màn hình nền; tên tệp kiểu VID_0012.mp4 không biết trận nào. Máy mở video ngày càng chậm, thỉnh thoảng báo lỗi đọc tệp.",
      "en": "The club computer has hundreds of videos and photos scattered on the desktop with names like VID_0012.mp4 that don't say which match. Opening videos keeps getting slower, with occasional read errors."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tiện ích nào của Windows dùng để quản lí tệp và thư mục?",
       "en": "Which Windows utility manages files and folders?"
      },
      "chon": [
       {
        "vi": "File Explorer.",
        "en": "File Explorer."
       },
       {
        "vi": "Thanh trạng thái.",
        "en": "Status bar."
       },
       {
        "vi": "Máy tính bỏ túi.",
        "en": "Calculator."
       },
       {
        "vi": "Bảng màu.",
        "en": "Palette."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mở nhanh bằng Windows + E.",
       "en": "Open it quickly with Windows + E."
      }
     }
    }
   ],
   "giang": [
    [
     "Organise first, then speed up.",
     "Sắp xếp trước, tăng tốc sau."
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
      "vi": "Trong tab Tools của Properties ổ đĩa, nút nào dùng để hợp mảnh, tối ưu hoá đĩa?",
      "en": "In a drive's Properties, Tools tab, which button defragments and optimises?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Check.",
       "en": "A. Check."
      },
      {
       "vi": "B. Optimize.",
       "en": "B. Optimize."
      },
      {
       "vi": "C. Share.",
       "en": "C. Share."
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
       "vi": "Thực hành sử dụng hệ điều hành – trang tự học Tin 11 Bài 2",
       "en": "Using an operating system – Tin 11 Lesson 2 self-study page"
      },
      "url": "../tin-hoc/tin11-bai02.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu Nhiệm vụ 1 (giao diện, File Explorer trên Windows 11), Nhiệm vụ 2 (tiện ích, Check và Optimize) và tiện ích trên điện thoại.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: so sánh màn hình nền Windows và Ubuntu; mở File Explorer (Windows + E).",
        "en": "Task 1: compare the Windows and Ubuntu desktops; open File Explorer (Windows + E)."
       },
       {
        "vi": "Tạo thư mục CLB_BongDa với các thư mục con Video_tran_dau, Anh_doi, Lich_tap; đổi tên tệp theo mẫu 2026-12-20_ChungKet.mp4; dùng Cut, Paste để chuyển tệp vào đúng thư mục.",
        "en": "Create CLB_BongDa with subfolders Video_tran_dau, Anh_doi, Lich_tap; rename files like 2026-12-20_ChungKet.mp4; use Cut and Paste to move them."
       },
       {
        "vi": "Nhiệm vụ 2: nháy phải ổ đĩa, Properties, Tools; đọc chức năng Check và Optimize (giáo viên làm mẫu).",
        "en": "Task 2: right-click the drive, Properties, Tools; read what Check and Optimize do (teacher demonstrates)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Name files so anyone can find the match.",
     "Đặt tên tệp để ai cũng tìm được trận."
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
         "vi": "New → Folder",
         "en": "New → Folder"
        },
        {
         "vi": "có thư mục mới",
         "en": "a new folder"
        }
       ],
       [
        {
         "vi": "Rename tệp video",
         "en": "Rename a video"
        },
        {
         "vi": "tên cho biết ngày, trận",
         "en": "the name shows the date and match"
        }
       ],
       [
        {
         "vi": "Cut rồi Paste",
         "en": "Cut then Paste"
        },
        {
         "vi": "tệp chuyển sang thư mục khác",
         "en": "the file moves folders"
        }
       ],
       [
        {
         "vi": "Properties → Tools",
         "en": "Properties → Tools"
        },
        {
         "vi": "thấy hai nút Check, Optimize",
         "en": "two buttons, Check and Optimize"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A clear folder tree saves time every match day.",
     "Cây thư mục rõ ràng tiết kiệm thời gian mỗi ngày thi đấu."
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
    "vi": "Tiện ích kiểm tra và tối ưu đĩa",
    "en": "Disk check and optimisation"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nút",
        "en": "Button"
       },
       {
        "vi": "Làm gì",
        "en": "What it does"
       },
       {
        "vi": "Khi nào dùng",
        "en": "When to use"
       }
      ],
      "hang": [
       [
        {
         "vi": "Check",
         "en": "Check"
        },
        {
         "vi": "kiểm tra, khắc phục lỗi đĩa: dữ liệu “mồ côi”, chồng chéo, cung hỏng",
         "en": "finds and fixes disk errors: orphan data, overlaps, bad sectors"
        },
        {
         "vi": "máy báo lỗi đọc tệp video",
         "en": "when video files won't read"
        }
       ],
       [
        {
         "vi": "Optimize",
         "en": "Optimize"
        },
        {
         "vi": "tối ưu hoá, hợp mảnh các tệp bị phân tán",
         "en": "optimises and defragments scattered files"
        },
        {
         "vi": "máy mở tệp ngày càng chậm",
         "en": "when files open more and more slowly"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Tiện ích khác của hệ điều hành: máy tính bỏ túi, chụp ảnh màn hình, gõ tiếng Việt…",
      "en": "Other OS utilities: calculator, screenshots, Vietnamese typing…"
     }
    }
   ],
   "giang": [
    [
     "Check fixes errors; Optimize tidies the disk.",
     "Check sửa lỗi, Optimize sắp xếp đĩa."
    ]
   ],
   "meo": "Năng lực số: quản lí dữ liệu, bảo trì thiết bị số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hệ điều hành trong sử dụng hằng ngày",
    "en": "Everyday use of the OS"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Giao diện đồ hoạ của Windows, Ubuntu, điện thoại có điểm chung: biểu tượng có tên, cửa sổ ứng dụng, thanh trạng thái, chỗ truy cập nhanh ứng dụng, quản lí tệp, Cài đặt.",
       "en": "Windows, Ubuntu and phone interfaces share: named icons, app windows, a status bar, quick app access, a file manager and Settings."
      },
      {
       "vi": "File Explorer (Windows + E) quản lí tệp, thư mục: tạo (New → Folder), đổi tên (Rename), sao chép, di chuyển (Copy, Cut, Paste), xoá (Delete).",
       "en": "File Explorer (Windows + E) manages files and folders: New → Folder, Rename, Copy, Cut, Paste, Delete."
      },
      {
       "vi": "Tiện ích đĩa: Properties → Tools → Check (sửa lỗi đĩa), Optimize (tối ưu hoá, hợp mảnh).",
       "en": "Disk utilities: Properties → Tools → Check (fix errors), Optimize (optimise, defragment)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Utilities keep the computer fit, like training keeps players fit.",
     "Tiện ích giữ máy tính khoẻ như tập luyện giữ cầu thủ khoẻ."
    ]
   ],
   "lenh": [
    [
     "Say folder, rename and utility in English.",
     "Nói thư mục, đổi tên, tiện ích bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "utility",
     "/juːˈtɪləti/",
     "tiện ích"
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
    "vi": "Ví dụ: cây thư mục của CLB",
    "en": "Example: the club's folder tree"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "CLB_BongDa → Video_tran_dau → 2026-12-20_ChungKet.mp4",
       "en": "CLB_BongDa → Video_tran_dau → 2026-12-20_ChungKet.mp4"
      },
      {
       "vi": "CLB_BongDa → Anh_doi → 2026-12-20_AnhToanDoi.jpg",
       "en": "CLB_BongDa → Anh_doi → 2026-12-20_AnhToanDoi.jpg"
      },
      {
       "vi": "CLB_BongDa → Lich_tap → LichTap_HK2.docx",
       "en": "CLB_BongDa → Lich_tap → LichTap_HK2.docx"
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Date first, then the match name.",
     "Ngày trước, tên trận sau."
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
      "vi": "Câu hỏi: máy CLB mở video chậm và báo lỗi đọc tệp, dùng tiện ích nào? Chatbot trả lời: Nút Check để làm máy chạy nhanh hơn, nút Optimize để diệt virus.",
      "en": "Question: the club computer opens videos slowly and shows read errors; which utility? The chatbot says: Check makes it faster, Optimize removes viruses."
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
        "vi": "Check kiểm tra, khắc phục lỗi đĩa; Optimize tối ưu hoá, hợp mảnh. Không nút nào diệt virus.",
        "en": "Check finds and fixes disk errors; Optimize optimises and defragments. Neither removes viruses."
       },
       {
        "vi": "Đúng hoàn toàn.",
        "en": "It's completely right."
       },
       {
        "vi": "Sai vì phải xoá hết video.",
        "en": "Wrong because all videos must be deleted."
       },
       {
        "vi": "Sai vì Windows không có tiện ích đĩa.",
        "en": "Wrong because Windows has no disk utilities."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng tiện ích ở Nhiệm vụ 2 trên trang tự học.",
       "en": "Check the utilities table in Task 2 on the self-study page."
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
       "vi": "Tổ hợp phím nào mở nhanh File Explorer?",
       "en": "Which shortcut opens File Explorer?"
      },
      "chon": [
       {
        "vi": "Windows + E.",
        "en": "Windows + E."
       },
       {
        "vi": "Windows + P.",
        "en": "Windows + P."
       },
       {
        "vi": "Ctrl + K.",
        "en": "Ctrl + K."
       },
       {
        "vi": "Alt + Tab.",
        "en": "Alt + Tab."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hoặc chọn biểu tượng trên thanh công việc.",
       "en": "Or click its taskbar icon."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 2 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 2 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sắp xếp dữ liệu bóng đá của em",
    "en": "Organise your football files"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà, tạo cây thư mục cho ảnh, video bóng đá trên máy tính hoặc điện thoại; đặt tên tệp theo ngày.",
       "en": "At home, build a folder tree for football photos and videos on your computer or phone; name files by date."
      },
      {
       "vi": "Trên điện thoại, tìm mục quản lí bộ nhớ, ghi dung lượng còn trống.",
       "en": "On your phone, find storage settings and note the free space."
      },
      {
       "vi": "Viết ba câu tiếng Anh mô tả cây thư mục của em.",
       "en": "Write three English sentences describing your folder tree."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên để mọi tệp trên màn hình nền?",
      "en": "Discuss: why not keep every file on the desktop?"
     }
    }
   ],
   "giang": [
    [
     "Tidy files, faster work.",
     "Tệp gọn gàng, làm việc nhanh."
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
        "desktop",
        "màn hình nền"
       ],
       [
        "taskbar",
        "thanh công việc"
       ],
       [
        "folder",
        "thư mục"
       ],
       [
        "right-click",
        "nháy nút phải chuột"
       ],
       [
        "utility",
        "tiện ích"
       ],
       [
        "fragmented",
        "bị phân mảnh"
       ],
       [
        "defragment",
        "hợp mảnh"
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
       "vi": "Nêu ba thao tác với thư mục trong File Explorer.",
       "en": "Name three folder actions in File Explorer."
      },
      {
       "vi": "Check khác Optimize thế nào?",
       "en": "How does Check differ from Optimize?"
      },
      {
       "vi": "Kể một điểm chung của giao diện máy tính và điện thoại.",
       "en": "Name one thing computer and phone interfaces share."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Check sửa lỗi đĩa; Optimize hợp mảnh, tối ưu đĩa.",
      "en": "Answer to question 2: Check fixes disk errors; Optimize defragments and optimises."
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
      "vi": "Bài sau: phần mềm nguồn mở và phần mềm chạy trên Internet. Về nhà sắp xếp thư mục bóng đá và làm đề tự luyện.",
      "en": "Next lesson: open-source and online software. At home, organise your football folders and do the practice test."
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
