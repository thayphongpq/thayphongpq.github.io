/* Bài giảng song ngữ – Bài 17. Quản trị cơ sở dữ liệu trên máy tính – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai17.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: CSDL trên máy tính nhanh chóng, kịp thời, chính xác, tiện lợi dùng chung, an toàn bảo mật; MySQL là hệ QTCSDL quan hệ, dùng SQL, nguồn mở, miễn phí, chạy trên Windows, Linux, macOS, Unix; phần mềm chủ (mysqld) chạy thường trực, lưu CSDL và thực hiện truy vấn, phần mềm khách gửi truy vấn và nhận kết quả.
   Bài cũ tin11-bai17 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai17-moi",
 "tomTat": "../tin-hoc/tin11-bai17.html",
 "tieuDe": {
  "vi": "Bài 17. Quản trị cơ sở dữ liệu trên máy tính (khung Góc Lý Tin)",
  "en": "Lesson 17. Managing a database on the computer (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python (sqlite3); MySQL và phần mềm khách nếu phòng máy có.",
     "en": "Computers with Python (sqlite3); MySQL and a client if available."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 17 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nút trong HeidiSQL. Lớp khá: Mức 3 – HS hướng dẫn bạn kết nối HeidiSQL bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en, để giao diện HeidiSQL bằng tiếng Anh.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 17 in English. New classes: Level 1 – only the word list and the button names in HeidiSQL. Stronger classes: Level 3 – Ss guide a partner through connecting HeidiSQL in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column, with HeidiSQL in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 17; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "manual",
     "am": "/ˈmænjuəl/",
     "nghia": "thủ công (bằng tay)",
     "cau": "Manual record keeping on paper is slow."
    },
    {
     "tu": "server",
     "am": "/ˈsɜːvə(r)/",
     "nghia": "máy chủ, phần mềm chủ",
     "cau": "The MySQL server stores the databases."
    },
    {
     "tu": "client",
     "am": "/ˈklaɪənt/",
     "nghia": "phần mềm khách",
     "cau": "HeidiSQL is a client that sends queries to the server."
    },
    {
     "tu": "open-source",
     "am": "/ˌəʊpən ˈsɔːs/",
     "nghia": "nguồn mở",
     "cau": "MySQL is free and open-source."
    },
    {
     "tu": "connect",
     "am": "/kəˈnekt/",
     "nghia": "kết nối",
     "cau": "Connect to 127.0.0.1 on port 3306."
    },
    {
     "tu": "session",
     "am": "/ˈseʃn/",
     "nghia": "phiên (làm việc)",
     "cau": "Click New to create a session."
    },
    {
     "tu": "port",
     "am": "/pɔːt/",
     "nghia": "cổng (mạng)",
     "cau": "MySQL listens on port 3306."
    },
    {
     "tu": "command line",
     "am": "/kəˈmɑːnd laɪn/",
     "nghia": "dòng lệnh",
     "cau": "mysql.exe is a command-line client."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Searching on a computer is much faster than turning pages by hand.",
       "HeidiSQL is easier to use than the command line."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn từng bước",
       "en": "Giving instructions"
      },
      "mau": [
       "First, click New. Then type 127.0.0.1 as the host.",
       "Enter the user name root and your password, then click Open."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả phần mềm",
       "en": "Describing software"
      },
      "mau": [
       "MySQL is a free, open-source relational DBMS.",
       "HeidiSQL is a client with a graphical interface."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gõ và đọc kết quả câu lệnh trong cửa sổ mô phỏng phần mềm khách, khi đọc các nút, thẻ của HeidiSQL và khi hướng dẫn bạn kết nối.",
     "en": "Ss use English when they type commands and read results in the simulated command-line client, when they read HeidiSQL buttons and tabs and when they guide a partner to connect."
    }
   },
   "c4": {
    "content": {
     "vi": "Lợi ích của quản trị CSDL trên máy tính; hệ QTCSDL MySQL và mô hình khách – chủ; phần mềm khách mysql.exe và HeidiSQL; cài đặt, kết nối.",
     "en": "Benefits of managing databases on computers; the MySQL DBMS and the client–server model; the clients mysql.exe and HeidiSQL; installing and connecting."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để so sánh, hướng dẫn từng bước, mô tả phần mềm.",
     "en": "Use the frames in b) to compare, give step-by-step instructions and describe software."
    },
    "cognition": {
     "vi": "So sánh quản lí thủ công với quản lí trên máy tính; phân biệt phần mềm chủ và phần mềm khách; chọn hệ QTCSDL theo tiêu chí.",
     "en": "Compare manual and computer management; tell server and client software apart; choose a DBMS by criteria."
    },
    "culture": {
     "vi": "Trân trọng phần mềm nguồn mở và cộng đồng chia sẻ; tải phần mềm từ trang chính thức; giữ kín mật khẩu root.",
     "en": "Value open-source software and its community; download software from official sites; keep the root password secret."
    }
   },
   "phieu": {
    "tomTat": [
     "Managing a database on a computer is fast, accurate, convenient and safe: data can be updated and searched quickly, the DBMS checks data types and keys, many people can share it, and there are accounts, rights and backups.",
     "MySQL is a free, open-source relational DBMS that uses SQL. It is light and fast, suits small and large problems and runs on Windows, Linux, macOS and Unix.",
     "MySQL works in a client–server model: the server (mysqld) runs as a service, stores the databases and runs queries; a client such as mysql.exe sends queries and shows the results.",
     "HeidiSQL is a free, open-source client with a graphical interface. To connect, create a session with host 127.0.0.1, port 3306, user root and the password set during installation."
    ],
    "viDu": {
     "de": "Write the commands to read the whole nhacsi table in the mymusic database from the MySQL command line.",
     "buoc": [
      "Step 1 – Log in: mysql -u root -p, then type the password.",
      "Step 2 – Choose the database: USE mymusic;",
      "Step 3 – Read the table: SELECT * FROM nhacsi; (or, without USE: SELECT * FROM mymusic.nhacsi;)"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which program is the MySQL server?",
      "chon": [
       "mysql.exe",
       "HeidiSQL",
       "mysqld",
       "Notepad"
      ],
      "dung": 2,
      "dap": "C. mysqld."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "server",
        "phần mềm chủ"
       ],
       [
        "client",
        "phần mềm khách"
       ],
       [
        "session",
        "phiên"
       ],
       [
        "port",
        "cổng"
       ]
      ],
      "dap": "1 – phần mềm chủ; 2 – phần mềm khách; 3 – phiên; 4 – cổng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "HeidiSQL can store databases without a MySQL server.",
        "dung": false
       },
       {
        "en": "MySQL is free and open-source.",
        "dung": true
       },
       {
        "en": "127.0.0.1 means the computer you are using.",
        "dung": true
       },
       {
        "en": "In mysql.exe, a command can end without a semicolon.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A school has 1 200 students. A clerk needs about 30 seconds to find one student's card by hand. How long would it take to look up all students by hand, in hours?",
      "dap": "1 200 × 30 = 36 000 seconds = 10 hours (a query takes well under a second)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why HeidiSQL cannot open a connection if the MySQL server is not running.",
      "dap": "HeidiSQL is only a client: it does not store any databases. It sends queries to the server, so if no server is running, there is nothing to connect to."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 17."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được lợi ích của quản trị CSDL trên máy tính so với quản lí thủ công.",
      "en": "Explains the benefits of computer database management over manual work."
     },
     {
      "vi": "Nêu được đặc điểm của MySQL, mô hình khách – chủ; phân biệt mysql.exe với HeidiSQL.",
      "en": "Describes MySQL and the client–server model; tells mysql.exe and HeidiSQL apart."
     },
     {
      "vi": "Cài đặt (hoặc kết nối) được HeidiSQL tới máy chủ MySQL.",
      "en": "Installs (or connects) HeidiSQL to a MySQL server."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng First, Then, Finally để hướng dẫn các bước kết nối.",
      "en": "Uses First, Then and Finally to give the connection steps."
     },
     {
      "vi": "Dùng đúng server, client, connect, session.",
      "en": "Uses server, client, connect and session correctly."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai lợi ích của quản trị CSDL trên máy tính.",
      "en": "Give two benefits of managing a database on a computer."
     },
     {
      "vi": "Viết câu lệnh đọc toàn bộ bảng nhacsi của CSDL mymusic.",
      "en": "Write a command to read the whole nhacsi table of mymusic."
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
     "vi": "Trang tin-hoc/tin11-bai17.html.",
     "en": "Page tin-hoc/tin11-bai17.html."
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
     "vi": "Kiến thức: quản trị CSDL trên máy tính",
     "en": "Explain: managing databases on a computer"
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
    "vi": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
    "en": "Topic 4. Introduction to database systems"
   },
   "tieu": {
    "vi": "Bài 17. Quản trị cơ sở dữ liệu trên máy tính",
    "en": "Lesson 17. Managing a database on the computer"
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
      "vi": "Thư viện trường vẫn tìm học sinh mượn sách bằng cách lật hàng chục nghìn thẻ giấy → làm theo trang tự học: so sánh thủ công với CSDL trên máy tính, chương trình lật sổ hay truy vấn (Python + SQLite), các hệ QTCSDL phổ biến, MySQL và mô hình khách – chủ → phản biện câu trả lời của AI rằng phần mềm khách lưu dữ liệu, phần mềm chủ chỉ hiển thị",
      "en": "The school library still finds borrowers by flipping tens of thousands of paper cards → follow the self-study page: manual work versus a computer database, a flip-or-query program (Python + SQLite), popular DBMSs, MySQL and the client–server model → question an AI saying the client stores data and the server only displays it"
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
     "Good morning, class. Imagine checking every ticket at a stadium by hand. Computers do it in seconds. Today we see why managers moved their records onto databases.",
     "Chào cả lớp. Thử tưởng tượng soát từng vé ở sân vận động bằng tay. Máy tính làm việc đó trong vài giây. Hôm nay ta xem vì sao người quản lí chuyển sổ sách sang CSDL."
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
     "manual",
     "/ˈmænjuəl/",
     "thủ công (bằng tay)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai17.html. MySQL, PostgreSQL, MariaDB, SQLite là nguồn mở, miễn phí; Oracle, SQL Server, IBM DB2 là thương mại. Nếu phòng máy chưa cài MySQL, dùng chương trình SQLite trên trang để thực hành. Bài cũ (tin11-bai17) vẫn giữ để so sánh."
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
       "vi": "**So sánh** quản lí dữ liệu thủ công với quản trị CSDL trên máy tính.",
       "en": "**Compare** manual record keeping with a computer database."
      },
      {
       "vi": "**Nêu** một số hệ QTCSDL phổ biến; trình bày mô hình khách – chủ của MySQL.",
       "en": "**Name** popular DBMSs; present MySQL's client–server model."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vai trò phần mềm chủ, phần mềm khách.",
       "en": "**Explain in Vietnamese and in English** the server and client roles."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm vai trò khách – chủ.",
       "en": "**Judge an AI answer**: spot mixed-up client and server roles."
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
         "vi": "Kiến thức song ngữ: quản trị CSDL trên máy tính",
         "en": "Key ideas in two languages: managing databases on a computer"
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
         "vi": "Tải phần mềm từ trang chính thức, cài đặt, kết nối phần mềm khách tới máy chủ; giữ an toàn mật khẩu root.",
         "en": "Download software from official sites, install it, connect a client to a server; keep the root password safe."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Dùng AI để đọc hiểu thông báo lỗi kết nối, nhưng không đưa mật khẩu cho AI.",
         "en": "Use AI to understand connection error messages, but never give AI your password."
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
         "vi": "manual",
         "en": "manual"
        },
        {
         "vi": "/ˈmænjuəl/",
         "en": "/ˈmænjuəl/"
        },
        {
         "vi": "thủ công (bằng tay)",
         "en": "thủ công (bằng tay)"
        }
       ],
       [
        {
         "vi": "server",
         "en": "server"
        },
        {
         "vi": "/ˈsɜːvə(r)/",
         "en": "/ˈsɜːvə(r)/"
        },
        {
         "vi": "máy chủ, phần mềm chủ",
         "en": "máy chủ, phần mềm chủ"
        }
       ],
       [
        {
         "vi": "client",
         "en": "client"
        },
        {
         "vi": "/ˈklaɪənt/",
         "en": "/ˈklaɪənt/"
        },
        {
         "vi": "phần mềm khách",
         "en": "phần mềm khách"
        }
       ],
       [
        {
         "vi": "open-source",
         "en": "open-source"
        },
        {
         "vi": "/ˌəʊpən ˈsɔːs/",
         "en": "/ˌəʊpən ˈsɔːs/"
        },
        {
         "vi": "nguồn mở",
         "en": "nguồn mở"
        }
       ],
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
         "vi": "session",
         "en": "session"
        },
        {
         "vi": "/ˈseʃn/",
         "en": "/ˈseʃn/"
        },
        {
         "vi": "phiên (làm việc)",
         "en": "phiên (làm việc)"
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
         "vi": "cổng (mạng)",
         "en": "cổng (mạng)"
        }
       ],
       [
        {
         "vi": "command line",
         "en": "command line"
        },
        {
         "vi": "/kəˈmɑːnd laɪn/",
         "en": "/kəˈmɑːnd laɪn/"
        },
        {
         "vi": "dòng lệnh",
         "en": "dòng lệnh"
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
     "manual",
     "/ˈmænjuəl/",
     "thủ công (bằng tay)"
    ],
    [
     "server",
     "/ˈsɜːvə(r)/",
     "máy chủ, phần mềm chủ"
    ],
    [
     "client",
     "/ˈklaɪənt/",
     "phần mềm khách"
    ],
    [
     "open-source",
     "/ˌəʊpən ˈsɔːs/",
     "nguồn mở"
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
    "vi": "Tình huống: tìm thẻ mượn sách",
    "en": "Problem: finding a library card"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thư viện có khoảng 37 nghìn thẻ mượn sách giấy. Cần tìm thẻ có mã HS37421 để nhắc trả sách trước kì nghỉ. Mỗi thẻ xem mất khoảng 2 giây.",
      "en": "The library has about 37,000 paper cards. It needs card HS37421 to remind a student before the holiday. Each card takes about 2 seconds to check."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tìm bằng tay mất khoảng bao lâu nếu thẻ nằm cuối?",
       "en": "How long by hand if the card is near the end?"
      },
      "chon": [
       {
        "vi": "Khoảng 21 giờ.",
        "en": "About 21 hours."
       },
       {
        "vi": "Khoảng 2 phút.",
        "en": "About 2 minutes."
       },
       {
        "vi": "Khoảng 2 ngày liền không nghỉ.",
        "en": "About 2 days non-stop."
       },
       {
        "vi": "Vài giây.",
        "en": "A few seconds."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "37 421 × 2 = 74 842 giây ≈ 20,8 giờ.",
       "en": "37,421 × 2 = 74,842 seconds ≈ 20.8 hours."
      }
     }
    }
   ],
   "giang": [
    [
     "Machines search, people decide.",
     "Máy tìm kiếm, người ra quyết định."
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
      "vi": "Hệ QTCSDL nào sau đây là nguồn mở, miễn phí?",
      "en": "Which DBMS is open-source and free?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. MySQL",
       "en": "A. MySQL"
      },
      {
       "vi": "B. Oracle",
       "en": "B. Oracle"
      },
      {
       "vi": "C. SQL Server",
       "en": "C. SQL Server"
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
   "meo": "Đáp án A."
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
       "vi": "Quản trị cơ sở dữ liệu trên máy tính – trang tự học Tin 11 Bài 17",
       "en": "Managing databases on a computer – Tin 11 Lesson 17 self-study page"
      },
      "url": "../tin-hoc/tin11-bai17.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng so sánh thủ công và CSDL, chương trình lật sổ hay truy vấn, danh sách hệ QTCSDL và sơ đồ khách – chủ.",
      "ds": [
       {
        "vi": "Đọc bảng so sánh thủ công và CSDL trên máy tính; thêm một ví dụ ở trường em.",
        "en": "Read the manual versus computer table; add an example from your school."
       },
       {
        "vi": "Chạy chương trình lật sổ hay truy vấn; so sánh thời gian ước tính và thời gian máy tìm.",
        "en": "Run the flip-or-query program; compare the estimated and actual search times."
       },
       {
        "vi": "Tìm “hệ quản trị CSDL phổ biến”; chọn hệ QTCSDL cho bài toán nhiều người dùng, miễn phí.",
        "en": "Search “popular database management systems”; choose one for many users at no cost."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Seconds instead of hours.",
     "Vài giây thay cho nhiều giờ."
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
        "vi": "Tiêu chí",
        "en": "Criterion"
       },
       {
        "vi": "Thủ công",
        "en": "Manual"
       },
       {
        "vi": "CSDL trên máy tính",
        "en": "Computer database"
       }
      ],
      "hang": [
       [
        {
         "vi": "Sửa dữ liệu",
         "en": "Edit"
        },
        {
         "vi": "sửa mọi chỗ",
         "en": "fix every copy"
        },
        {
         "vi": "sửa một lần",
         "en": "fix once"
        }
       ],
       [
        {
         "vi": "Tìm kiếm",
         "en": "Search"
        },
        {
         "vi": "lật từng trang",
         "en": "page by page"
        },
        {
         "vi": "gần như tức thì",
         "en": "almost instant"
        }
       ],
       [
        {
         "vi": "An toàn",
         "en": "Safety"
        },
        {
         "vi": "dễ rách, mất",
         "en": "easily torn or lost"
        },
        {
         "vi": "phân quyền, sao lưu",
         "en": "rights, backups"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Faster, more accurate, safer.",
     "Nhanh hơn, chính xác hơn, an toàn hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "MySQL và mô hình khách – chủ",
    "en": "MySQL and the client–server model"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành phần",
        "en": "Part"
       },
       {
        "vi": "Vai trò",
        "en": "Role"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phần mềm chủ (mysqld)",
         "en": "Server (mysqld)"
        },
        {
         "vi": "chạy thường trực, lưu CSDL, thực hiện truy vấn",
         "en": "always running, stores data, runs queries"
        }
       ],
       [
        {
         "vi": "Phần mềm khách",
         "en": "Client"
        },
        {
         "vi": "gửi truy vấn, nhận và hiển thị kết quả",
         "en": "sends queries, shows results"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "MySQL là hệ QTCSDL quan hệ, dùng SQL, nguồn mở, miễn phí, gọn nhẹ, nhanh, chạy trên Windows, Linux, macOS, Unix; hợp với cả bài toán nhỏ, lớn và ứng dụng Internet.",
      "en": "MySQL is a relational, SQL-based, open-source, free DBMS; light and fast; runs on Windows, Linux, macOS and Unix; fits small, large and Internet applications."
     }
    }
   ],
   "giang": [
    [
     "Server stores, client asks.",
     "Máy chủ lưu, máy khách hỏi."
    ]
   ],
   "meo": "Năng lực số: chọn công cụ phù hợp; hiểu mô hình khách – chủ."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quản trị CSDL trên máy tính",
    "en": "Databases on computers"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "CSDL trên máy tính giúp quản lí nhanh chóng, kịp thời, chính xác, tiện lợi dùng chung (kể cả từ xa), an toàn và bảo mật.",
       "en": "Computer databases make management fast, accurate, shareable (even remotely), safe and secure."
      },
      {
       "vi": "Hệ QTCSDL phổ biến: thương mại (Oracle, SQL Server, IBM DB2) và nguồn mở, miễn phí (MySQL, PostgreSQL, MariaDB, SQLite).",
       "en": "Popular DBMSs: commercial (Oracle, SQL Server, IBM DB2) and free open-source (MySQL, PostgreSQL, MariaDB, SQLite)."
      },
      {
       "vi": "MySQL làm việc theo mô hình khách – chủ: phần mềm chủ lưu CSDL và thực hiện truy vấn, phần mềm khách gửi truy vấn và nhận kết quả.",
       "en": "MySQL is client–server: the server stores data and runs queries; the client sends queries and gets results."
      }
     ]
    }
   ],
   "giang": [
    [
     "Choose the right tool.",
     "Chọn đúng công cụ."
    ]
   ],
   "lenh": [
    [
     "Say client and server in English.",
     "Nói khách và chủ bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "server",
     "/ˈsɜːvə(r)/",
     "máy chủ, phần mềm chủ"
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
    "vi": "Ví dụ: hệ thống đặt sân bóng",
    "en": "Example: a pitch booking system"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Máy chủ đặt ở văn phòng chạy MySQL, lưu lịch đặt sân.",
       "en": "A server in the office runs MySQL and stores bookings."
      },
      {
       "vi": "Điện thoại của các đội là phần mềm khách: gửi truy vấn xem giờ trống, đặt sân.",
       "en": "Teams' phones are clients: they query free slots and book."
      },
      {
       "vi": "Hai đội cùng đặt một giờ, hệ QTCSDL chỉ nhận đơn đến trước, dữ liệu vẫn nhất quán.",
       "en": "If two teams book the same slot, the DBMS accepts the first only, keeping data consistent."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Many clients, one server.",
     "Nhiều máy khách, một máy chủ."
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
      "vi": "Câu hỏi: trong MySQL, phần mềm khách và phần mềm chủ làm gì? Chatbot trả lời: Phần mềm khách lưu toàn bộ CSDL trên máy người dùng, còn phần mềm chủ chỉ hiển thị kết quả cho đẹp.",
      "en": "Question: what do MySQL's client and server do? The chatbot says: The client stores the whole database on the user's machine, and the server only makes the results look nice."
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
        "vi": "Ngược lại: phần mềm chủ lưu CSDL và thực hiện truy vấn; phần mềm khách gửi truy vấn, nhận và hiển thị kết quả.",
        "en": "It's reversed: the server stores data and runs queries; the client sends queries and shows results."
       },
       {
        "vi": "Đúng, máy khách lưu dữ liệu.",
        "en": "It's right; clients store data."
       },
       {
        "vi": "Sai vì MySQL không có máy chủ.",
        "en": "Wrong because MySQL has no server."
       },
       {
        "vi": "Sai vì MySQL chỉ chạy trên điện thoại.",
        "en": "Wrong because MySQL runs only on phones."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục mô hình khách – chủ trên trang tự học.",
       "en": "Check the client–server section on the self-study page."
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
       "vi": "Ưu điểm nào giúp ngân hàng phục vụ khách ở ATM từ xa?",
       "en": "Which advantage lets a bank serve customers at ATMs remotely?"
      },
      "chon": [
       {
        "vi": "Tiện lợi, nhiều người dùng chung, kể cả từ xa.",
        "en": "Convenient sharing, even remotely."
       },
       {
        "vi": "Dễ rách, dễ mất.",
        "en": "Easily torn or lost."
       },
       {
        "vi": "Phải lật từng trang.",
        "en": "Page-by-page searching."
       },
       {
        "vi": "Không cần bảo mật.",
        "en": "No need for security."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "CSDL trên máy tính cho phép khai thác từ xa.",
       "en": "Computer databases allow remote access."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 17 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 17 practice test with solutions on Góc Lý Tin."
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
    "vi": "Đề xuất chuyển sổ sách lên CSDL",
    "en": "A proposal to digitise records"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một sổ sách ở trường (thư viện, thiết bị, CLB) và nêu ba lợi ích khi chuyển lên CSDL.",
       "en": "Pick a school record book (library, equipment, club) and give three benefits of a database."
      },
      {
       "vi": "Chọn hệ QTCSDL phù hợp và giải thích lí do.",
       "en": "Choose a suitable DBMS and explain why."
      },
      {
       "vi": "Trình bày đề xuất bằng tiếng Anh trong một phút.",
       "en": "Present the proposal in English in one minute."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào nên dùng SQLite, khi nào nên dùng MySQL?",
      "en": "Discuss: when is SQLite enough, and when do you need MySQL?"
     }
    }
   ],
   "giang": [
    [
     "Share your proposal.",
     "Chia sẻ đề xuất."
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
        "manual",
        "thủ công (bằng tay)"
       ],
       [
        "server",
        "máy chủ, phần mềm chủ"
       ],
       [
        "client",
        "phần mềm khách"
       ],
       [
        "open-source",
        "nguồn mở"
       ],
       [
        "connect",
        "kết nối"
       ],
       [
        "session",
        "phiên (làm việc)"
       ],
       [
        "port",
        "cổng (mạng)"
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
       "vi": "Nêu hai ưu điểm của CSDL trên máy tính so với sổ sách.",
       "en": "Give two advantages of computer databases over paper."
      },
      {
       "vi": "Kể hai hệ QTCSDL nguồn mở, miễn phí.",
       "en": "Name two free open-source DBMSs."
      },
      {
       "vi": "Phần mềm chủ của MySQL làm gì?",
       "en": "What does MySQL's server do?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: lưu CSDL và thực hiện truy vấn, chạy thường trực như một dịch vụ.",
      "en": "Answer to question 3: it stores the database and runs queries, always running as a service."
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
      "vi": "Bài sau: thực hành xác định cấu trúc bảng và các trường khoá. Về nhà hoàn thành đề xuất và làm đề tự luyện.",
      "en": "Next lesson: practising table structures and key fields. At home, finish the proposal and do the practice test."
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
