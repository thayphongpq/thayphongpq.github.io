/* Bài giảng song ngữ – Bài 24. Thực hành sao lưu dữ liệu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai24.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: sao lưu là tạo bản sao CSDL (cấu trúc và dữ liệu) cất ra nơi khác; phục hồi là dùng bản sao dựng lại CSDL; HeidiSQL ghi bản sao thành tệp .sql gồm CREATE DATABASE, CREATE TABLE, INSERT INTO…; thiết đặt Drop, Create; Delete + insert; Single .sql file; sao lưu định kì, kiểm tra bản sao phục hồi được.
   Bài cũ tin11-bai24 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai24-moi",
 "tomTat": "../tin-hoc/tin11-bai24.html",
 "tieuDe": {
  "vi": "Bài 24. Thực hành sao lưu dữ liệu (khung Góc Lý Tin)",
  "en": "Lesson 24. Practice: backing up data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có MySQL và HeidiSQL (nếu có); Python (sqlite3); Notepad.",
     "en": "Computers with MySQL and HeidiSQL (if available); Python (sqlite3); Notepad."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của HeidiSQL và một phần Worksheet 24. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh trên giao diện. Lớp khá: Mức 3 – HS trình bày quy trình sao lưu bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, HeidiSQL's English interface and part of Worksheet 24. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss present the backup steps in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 24 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "back up",
     "am": "/bæk ʌp/",
     "nghia": "sao lưu (động từ)",
     "cau": "Back up the database every week."
    },
    {
     "tu": "restore",
     "am": "/rɪˈstɔː(r)/",
     "nghia": "phục hồi",
     "cau": "We restore mymusic from the file."
    },
    {
     "tu": "export",
     "am": "/ɪkˈspɔːt/",
     "nghia": "xuất ra",
     "cau": "Export the database as SQL."
    },
    {
     "tu": "load",
     "am": "/ləʊd/",
     "nghia": "nạp",
     "cau": "Load the SQL file into the Query tab."
    },
    {
     "tu": "drop",
     "am": "/drɒp/",
     "nghia": "xoá bỏ (bảng, CSDL)",
     "cau": "Drop the old table before creating it."
    },
    {
     "tu": "copy",
     "am": "/ˈkɒpi/",
     "nghia": "bản sao",
     "cau": "Keep a copy on a USB drive."
    },
    {
     "tu": "regularly",
     "am": "/ˈreɡjələli/",
     "nghia": "thường xuyên, định kì",
     "cau": "Back up regularly."
    },
    {
     "tu": "incident",
     "am": "/ˈɪnsɪdənt/",
     "nghia": "sự cố",
     "cau": "After an incident, restore the latest backup."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả quy trình",
       "en": "Describing a procedure"
      },
      "mau": [
       "First, select the database. Then choose Tools, Export database as SQL.",
       "Finally, click Export."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu lí do",
       "en": "Giving reasons"
      },
      "mau": [
       "We choose Drop so that old tables are removed first.",
       "Keep a copy elsewhere in case the disk fails."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra kết quả",
       "en": "Checking a result"
      },
      "mau": [
       "The table has nine rows again.",
       "The file contains CREATE TABLE and INSERT statements."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc các tuỳ chọn Drop, Create, Delete + insert, Single .sql file và đọc tệp sao lưu do chương trình tạo.",
     "en": "Ss use English when they read the options Drop, Create, Delete + insert and Single .sql file and read the backup file made by the program."
    }
   },
   "c4": {
    "content": {
     "vi": "Sao lưu CSDL hoặc một số bảng ra tệp .sql bằng Export database as SQL; ý nghĩa các tuỳ chọn; phục hồi bằng Load SQL file và chạy F9; di chuyển CSDL sang máy khác.",
     "en": "Backing up a database or some tables to a .sql file with Export database as SQL; what the options mean; restoring with Load SQL file and F9; moving a database to another computer."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả quy trình, nêu lí do, kiểm tra kết quả.",
     "en": "Use the frames in b) to describe the procedure, give reasons and check results."
    },
    "cognition": {
     "vi": "Dự đoán hậu quả của từng tuỳ chọn; lập kế hoạch sao lưu định kì; đánh giá rủi ro khi phục hồi từ bản cũ.",
     "en": "Predict what each option does; plan regular backups; judge the risk of restoring an old backup."
    },
    "culture": {
     "vi": "Thói quen bảo vệ dữ liệu; trách nhiệm giữ kín tệp sao lưu có dữ liệu riêng tư.",
     "en": "The habit of protecting data; responsibility for keeping backups with private data safe."
    }
   },
   "phieu": {
    "tomTat": [
     "Backing up means making a copy of a database (table structures and data) and storing it elsewhere; restoring means rebuilding the database from that copy.",
     "In HeidiSQL: select the database, Tools, Export database as SQL, tick the tables, choose Drop/Create, Data, Output and Filename, then click Export.",
     "To restore: File, Load SQL file, open the .sql file, run it with F9, then press F5 to refresh.",
     "Back up regularly, name files with the date and keep a copy away from the server."
    ],
    "viDu": {
     "de": "Back up only the table banthuam and test the restore.",
     "buoc": [
      "Step 1 – Export database as SQL, tick only banthuam; untick Drop for the database; Table(s): Drop, Create; Data: Delete + insert.",
      "Step 2 – Run DELETE FROM banthuam WHERE idBanthuam > 5; the table now has 5 rows.",
      "Step 3 – Select mymusic, load banthuam.sql, press F9 and F5: the table has 9 rows again."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which HeidiSQL command creates a backup file?",
      "chon": [
       "Load SQL file",
       "Export database as SQL",
       "Create new table",
       "Refresh (F5)"
      ],
      "dung": 1,
      "dap": "B. Export database as SQL."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "back up",
        "sao lưu"
       ],
       [
        "restore",
        "phục hồi"
       ],
       [
        "export",
        "xuất ra"
       ],
       [
        "incident",
        "sự cố"
       ]
      ],
      "dap": "1 – sao lưu; 2 – phục hồi; 3 – xuất ra; 4 – sự cố."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A .sql backup file is a text file of SQL statements.",
        "dung": true
       },
       {
        "en": "With Data: No data, the file restores all the rows.",
        "dung": false
       },
       {
        "en": "Restoring an old backup with Drop loses later changes.",
        "dung": true
       },
       {
        "en": "Keeping the only backup on the server's disk is safe.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "You delete rows with idBanthuam > 5 from banthuam (9 rows). How many rows are left, and how many after restoring?",
      "dap": "5 rows are left; 9 rows after restoring."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how to move a database to another computer.",
      "dap": "Export it as a .sql file on the old computer, copy the file (USB, network or cloud), then load and run it in HeidiSQL on the new computer and check the tables."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 24, trang 113–115."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Sao lưu được CSDL mymusic và riêng bảng banthuam ra tệp .sql.",
      "en": "Backs up mymusic and the table banthuam to .sql files."
     },
     {
      "vi": "Phục hồi được dữ liệu từ tệp sao lưu và kiểm tra kết quả.",
      "en": "Restores data from a backup file and checks the result."
     },
     {
      "vi": "Giải thích được các tuỳ chọn Drop, Create, Data.",
      "en": "Explains the options Drop, Create and Data."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng first, then, finally khi mô tả quy trình.",
      "en": "Uses first, then and finally to describe a procedure."
     },
     {
      "vi": "Dùng đúng back up, restore, export, load.",
      "en": "Uses back up, restore, export and load correctly."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai việc giúp bản sao lưu an toàn.",
      "en": "Name two things that keep a backup safe."
     },
     {
      "vi": "Chọn Data là No data thì tệp sao lưu thiếu gì?",
      "en": "What is missing from the backup if Data is No data?"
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
     "vi": "Trang tin-hoc/tin11-bai24.html.",
     "en": "Page tin-hoc/tin11-bai24.html."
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
     "vi": "Kiến thức: sao lưu dữ liệu",
     "en": "Explain: backing up data"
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
    "vi": "Bài 24. Thực hành sao lưu dữ liệu",
    "en": "Lesson 24. Practice: backing up data"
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
      "vi": "Máy tính của ban tổ chức bị hỏng ổ cứng giữa mùa giải → làm theo trang tự học: sao lưu và phục hồi là gì, xuất CSDL mymusic thành tệp mymusic.sql trong HeidiSQL, xem trước tệp sao lưu bằng Python + SQLite, mở tệp .sql bằng Notepad, phục hồi từ tệp → phản biện câu trả lời của AI rằng tệp sao lưu chỉ cần cấu trúc bảng",
      "en": "The organisers' disk fails mid-season → follow the self-study page: what backup and restore mean, exporting mymusic to mymusic.sql in HeidiSQL, previewing a backup with Python + SQLite, opening the .sql file in Notepad, restoring from it → question an AI saying a backup needs only the table structure"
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
     "Good morning, class. Every team carries a spare ball. If one goes flat, the match goes on. Today we make spare copies of our database.",
     "Chào cả lớp. Đội nào cũng mang theo bóng dự phòng; một quả xẹp thì trận đấu vẫn tiếp tục. Hôm nay ta làm bản dự phòng cho CSDL."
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
     "back up",
     "/bæk ʌp/",
     "sao lưu (động từ)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai24.html. Thực hành xuất tệp vào một thư mục riêng (ví dụ D:\\SaoLuu); nhấn mạnh cất bản sao ở nơi khác máy chủ. Không thử phục hồi đè lên CSDL thật của trường. Bài cũ (tin11-bai24) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện** sao lưu CSDL thành tệp .sql và phục hồi từ tệp đó.",
       "en": "**Back up** a database to a .sql file and restore from it."
      },
      {
       "vi": "**Giải thích** các thiết đặt khi xuất và nội dung tệp sao lưu.",
       "en": "**Explain** export settings and what the backup file contains."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** quy trình sao lưu và phục hồi.",
       "en": "**Describe in Vietnamese and in English** the backup and restore process."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện bản sao lưu thiếu dữ liệu.",
       "en": "**Judge an AI answer**: spot a backup that lacks data."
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
         "vi": "Kiến thức song ngữ: sao lưu dữ liệu",
         "en": "Key ideas in two languages: backing up data"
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
         "vi": "Bảo vệ dữ liệu: sao lưu, cất giữ, phục hồi; giữ kín tệp có dữ liệu riêng tư.",
         "en": "Protect data: back up, store and restore; keep files with private data safe."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI gợi ý lịch sao lưu và tự đánh giá gợi ý đó.",
         "en": "Ask AI to suggest a backup schedule and judge the suggestion yourself."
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
         "vi": "back up",
         "en": "back up"
        },
        {
         "vi": "/bæk ʌp/",
         "en": "/bæk ʌp/"
        },
        {
         "vi": "sao lưu (động từ)",
         "en": "sao lưu (động từ)"
        }
       ],
       [
        {
         "vi": "restore",
         "en": "restore"
        },
        {
         "vi": "/rɪˈstɔː(r)/",
         "en": "/rɪˈstɔː(r)/"
        },
        {
         "vi": "phục hồi",
         "en": "phục hồi"
        }
       ],
       [
        {
         "vi": "export",
         "en": "export"
        },
        {
         "vi": "/ɪkˈspɔːt/",
         "en": "/ɪkˈspɔːt/"
        },
        {
         "vi": "xuất ra",
         "en": "xuất ra"
        }
       ],
       [
        {
         "vi": "load",
         "en": "load"
        },
        {
         "vi": "/ləʊd/",
         "en": "/ləʊd/"
        },
        {
         "vi": "nạp",
         "en": "nạp"
        }
       ],
       [
        {
         "vi": "drop",
         "en": "drop"
        },
        {
         "vi": "/drɒp/",
         "en": "/drɒp/"
        },
        {
         "vi": "xoá bỏ (bảng, CSDL)",
         "en": "xoá bỏ (bảng, CSDL)"
        }
       ],
       [
        {
         "vi": "copy",
         "en": "copy"
        },
        {
         "vi": "/ˈkɒpi/",
         "en": "/ˈkɒpi/"
        },
        {
         "vi": "bản sao",
         "en": "bản sao"
        }
       ],
       [
        {
         "vi": "regularly",
         "en": "regularly"
        },
        {
         "vi": "/ˈreɡjələli/",
         "en": "/ˈreɡjələli/"
        },
        {
         "vi": "thường xuyên, định kì",
         "en": "thường xuyên, định kì"
        }
       ],
       [
        {
         "vi": "incident",
         "en": "incident"
        },
        {
         "vi": "/ˈɪnsɪdənt/",
         "en": "/ˈɪnsɪdənt/"
        },
        {
         "vi": "sự cố",
         "en": "sự cố"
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
     "back up",
     "/bæk ʌp/",
     "sao lưu (động từ)"
    ],
    [
     "restore",
     "/rɪˈstɔː(r)/",
     "phục hồi"
    ],
    [
     "export",
     "/ɪkˈspɔːt/",
     "xuất ra"
    ],
    [
     "load",
     "/ləʊd/",
     "nạp"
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
    "vi": "Tình huống: ổ cứng hỏng giữa mùa giải",
    "en": "Problem: a disk failure mid-season"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ổ cứng máy chủ của giải đấu hỏng sau vòng 5. Một bạn có tệp sao lưu tuần trước, nhưng khi phục hồi thì các bảng còn nguyên cấu trúc mà không có dòng dữ liệu nào.",
      "en": "The tournament server's disk fails after round 5. Someone has last week's backup, but restoring it gives all the tables with no rows."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tệp sao lưu đó thiếu gì?",
       "en": "What was missing from that backup?"
      },
      "chon": [
       {
        "vi": "Các câu INSERT INTO chứa dữ liệu.",
        "en": "The INSERT INTO statements with the data."
       },
       {
        "vi": "Câu CREATE TABLE.",
        "en": "CREATE TABLE."
       },
       {
        "vi": "Tên CSDL.",
        "en": "The database name."
       },
       {
        "vi": "Bộ mã kí tự.",
        "en": "The character set."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khi xuất phải chọn cả cấu trúc và dữ liệu.",
       "en": "Export both structure and data."
      }
     }
    }
   ],
   "giang": [
    [
     "A backup must hold the data, not just the tables.",
     "Bản sao phải có dữ liệu, không chỉ có bảng."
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
      "vi": "Sao lưu với tuỳ chọn không có dữ liệu thì tệp thiếu loại câu lệnh nào?",
      "en": "With a no-data backup, which statements are missing?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. INSERT INTO",
       "en": "A. INSERT INTO"
      },
      {
       "vi": "B. CREATE TABLE",
       "en": "B. CREATE TABLE"
      },
      {
       "vi": "C. DROP TABLE",
       "en": "C. DROP TABLE"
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
       "vi": "Thực hành sao lưu dữ liệu – trang tự học Tin 11 Bài 24",
       "en": "Backing up data – Tin 11 Lesson 24 self-study page"
      },
      "url": "../tin-hoc/tin11-bai24.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu khái niệm sao lưu, phục hồi, bảng thiết đặt xuất CSDL, chương trình xem trước tệp sao lưu và nội dung tệp mymusic.sql.",
      "ds": [
       {
        "vi": "Xuất CSDL mymusic thành tệp mymusic.sql với các thiết đặt Drop, Create; Delete + insert; Single .sql file.",
        "en": "Export mymusic to mymusic.sql with Drop, Create; Delete + insert; Single .sql file."
       },
       {
        "vi": "Chạy chương trình xem trước tệp sao lưu; gõ all, rồi all nodata, so sánh các loại câu lệnh.",
        "en": "Run the backup preview; type all, then all nodata, and compare statements."
       },
       {
        "vi": "Mở mymusic.sql bằng Notepad, tìm CREATE TABLE và INSERT INTO; phục hồi vào một CSDL thử.",
        "en": "Open mymusic.sql in Notepad, find CREATE TABLE and INSERT INTO; restore into a test database."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Restoring means running the file again.",
     "Phục hồi là chạy lại các câu lệnh trong tệp."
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
        "vi": "Thiết đặt",
        "en": "Setting"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "Database(s): Drop, Create",
         "en": "Database(s): Drop, Create"
        },
        {
         "vi": "xoá CSDL cũ (nếu có) rồi tạo lại",
         "en": "drop the old database, create again"
        }
       ],
       [
        {
         "vi": "Table(s): Drop, Create",
         "en": "Table(s): Drop, Create"
        },
        {
         "vi": "xoá bảng cũ rồi tạo lại đúng cấu trúc",
         "en": "drop old tables, recreate them"
        }
       ],
       [
        {
         "vi": "Data: Delete + insert",
         "en": "Data: Delete + insert"
        },
        {
         "vi": "xoá dữ liệu đang có rồi chèn lại toàn bộ",
         "en": "clear rows, insert everything"
        }
       ],
       [
        {
         "vi": "Output: Single .sql file",
         "en": "Output: Single .sql file"
        },
        {
         "vi": "ghi tất cả vào một tệp",
         "en": "write all into one file"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Know what each setting does.",
     "Hiểu tác dụng từng thiết đặt."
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
    "vi": "Chính sách sao lưu",
    "en": "A backup policy"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Câu trả lời tốt",
        "en": "Good answer"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khi nào sao lưu?",
         "en": "When?"
        },
        {
         "vi": "định kì (hằng ngày, hằng tuần) và sau mỗi lần cập nhật quan trọng",
         "en": "regularly (daily, weekly) and after big updates"
        }
       ],
       [
        {
         "vi": "Sao lưu gì?",
         "en": "What?"
        },
        {
         "vi": "cả cấu trúc và dữ liệu, cả CSDL hoặc các bảng cần thiết",
         "en": "structure and data, the whole database or key tables"
        }
       ],
       [
        {
         "vi": "Cất ở đâu?",
         "en": "Where?"
        },
        {
         "vi": "ở nơi khác máy chủ",
         "en": "away from the server"
        }
       ],
       [
        {
         "vi": "Kiểm tra thế nào?",
         "en": "How to check?"
        },
        {
         "vi": "định kì thử phục hồi bản sao",
         "en": "test-restore copies regularly"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Tệp .sql là tệp văn bản chứa các câu lệnh CREATE DATABASE, CREATE TABLE, INSERT INTO…; đọc được bằng Notepad.",
      "en": "A .sql file is plain text with CREATE DATABASE, CREATE TABLE, INSERT INTO… statements; Notepad can open it."
     }
    }
   ],
   "giang": [
    [
     "A backup you never tested is a hope, not a plan.",
     "Bản sao chưa thử phục hồi chỉ là hi vọng, chưa phải kế hoạch."
    ]
   ],
   "meo": "Năng lực số: sao lưu, phục hồi dữ liệu; lập chính sách an toàn dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sao lưu và phục hồi",
    "en": "Backup and restore"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Sao lưu là tạo bản sao CSDL (cấu trúc các bảng và dữ liệu) cất ra nơi khác; phục hồi là dùng bản sao dựng lại CSDL khi hỏng, xoá nhầm, gặp sự cố.",
       "en": "Backup copies the database (structure and data) somewhere else; restore rebuilds it after damage, mistakes or incidents."
      },
      {
       "vi": "HeidiSQL xuất CSDL MySQL thành tệp .sql gồm các câu lệnh CREATE DATABASE, CREATE TABLE, INSERT INTO; phục hồi là chạy lại các câu lệnh đó.",
       "en": "HeidiSQL exports MySQL to a .sql file of CREATE DATABASE, CREATE TABLE and INSERT INTO statements; restoring runs them again."
      },
      {
       "vi": "Sao lưu định kì, cất bản sao ở nơi khác máy chủ và kiểm tra định kì bản sao phục hồi được.",
       "en": "Back up regularly, store copies away from the server and test-restore them."
      }
     ]
    }
   ],
   "giang": [
    [
     "Back up today, relax tomorrow.",
     "Sao lưu hôm nay, yên tâm ngày mai."
    ]
   ],
   "lenh": [
    [
     "Say back up and restore in English.",
     "Nói sao lưu, phục hồi bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "restore",
     "/rɪˈstɔː(r)/",
     "phục hồi"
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
    "vi": "Ví dụ: chính sách sao lưu của giải đấu",
    "en": "Example: the tournament backup policy"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sao lưu cả CSDL mỗi tối sau khi nhập tỉ số, đặt tên tệp theo ngày (giaidau_2026-12-22.sql).",
       "en": "Back up the whole database each evening after scores are entered, naming files by date (giaidau_2026-12-22.sql)."
      },
      {
       "vi": "Chép tệp lên ổ ngoài và lên Google Drive của ban tổ chức.",
       "en": "Copy files to an external drive and the organisers' Google Drive."
      },
      {
       "vi": "Cuối tuần thử phục hồi vào CSDL thử để chắc chắn tệp dùng được.",
       "en": "At weekends, restore into a test database to be sure the file works."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Name, store, test.",
     "Đặt tên, cất giữ, thử phục hồi."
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
      "vi": "Câu hỏi: sao lưu CSDL giải đấu nên chọn gì cho tệp nhỏ gọn? Chatbot trả lời: Chỉ cần sao lưu cấu trúc bảng (không có dữ liệu), khi phục hồi thì dữ liệu sẽ tự xuất hiện lại.",
      "en": "Question: what should I back up to keep the file small? The chatbot says: Back up only the table structure, no data; the data comes back by itself when you restore."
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
        "vi": "Thiếu các câu INSERT INTO thì phục hồi chỉ ra bảng rỗng; phải sao lưu cả cấu trúc và dữ liệu.",
        "en": "Without INSERT INTO statements, restoring gives empty tables; back up structure and data."
       },
       {
        "vi": "Đúng, dữ liệu tự xuất hiện.",
        "en": "It's right; data reappears."
       },
       {
        "vi": "Sai vì phải sao lưu ảnh chụp màn hình.",
        "en": "Wrong because screenshots are needed."
       },
       {
        "vi": "Sai vì không cần sao lưu.",
        "en": "Wrong because backups aren't needed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử gõ all nodata trong chương trình xem trước trên trang tự học.",
       "en": "Try all nodata in the preview program on the self-study page."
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
       "vi": "Vì sao nên cất bản sao lưu ở nơi khác máy chủ?",
       "en": "Why store backups away from the server?"
      },
      "chon": [
       {
        "vi": "Để không mất cùng lúc khi máy chủ hỏng, cháy nổ, bị tấn công.",
        "en": "So they aren't lost together in a failure, fire or attack."
       },
       {
        "vi": "Để tệp nhỏ hơn.",
        "en": "To make files smaller."
       },
       {
        "vi": "Để chạy nhanh hơn.",
        "en": "To run faster."
       },
       {
        "vi": "Vì máy chủ không lưu được tệp.",
        "en": "Servers can't store files."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu Bài 15 về sự cố.",
       "en": "Recall Lesson 15 on incidents."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 24 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 24 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chính sách sao lưu của CLB",
    "en": "The club's backup policy"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sao lưu CSDL của nhóm thành tệp .sql, mở và chỉ ra các câu lệnh chính.",
       "en": "Back up your database to .sql, open it and point out the main statements."
      },
      {
       "vi": "Viết chính sách sao lưu bốn dòng: khi nào, cái gì, cất ở đâu, kiểm tra thế nào.",
       "en": "Write a four-line policy: when, what, where, how to test."
      },
      {
       "vi": "Trình bày chính sách bằng tiếng Anh.",
       "en": "Present the policy in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: sao lưu bao lâu một lần là hợp lí với giải đấu của trường?",
      "en": "Discuss: how often should the school tournament back up?"
     }
    }
   ],
   "giang": [
    [
     "Share your policy.",
     "Chia sẻ chính sách."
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
        "back up",
        "sao lưu (động từ)"
       ],
       [
        "restore",
        "phục hồi"
       ],
       [
        "export",
        "xuất ra"
       ],
       [
        "load",
        "nạp"
       ],
       [
        "drop",
        "xoá bỏ (bảng, CSDL)"
       ],
       [
        "copy",
        "bản sao"
       ],
       [
        "regularly",
        "thường xuyên, định kì"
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
       "vi": "Sao lưu và phục hồi là gì?",
       "en": "What are backup and restore?"
      },
      {
       "vi": "Tệp .sql chứa những câu lệnh nào?",
       "en": "Which statements does a .sql file contain?"
      },
      {
       "vi": "Nêu hai điều của một chính sách sao lưu tốt.",
       "en": "Give two parts of a good backup policy."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: CREATE DATABASE, CREATE TABLE, INSERT INTO.",
      "en": "Answer to question 2: CREATE DATABASE, CREATE TABLE, INSERT INTO."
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
      "vi": "Bài sau: phần mềm chỉnh sửa ảnh. Về nhà hoàn thành chính sách sao lưu và làm đề tự luyện.",
      "en": "Next lesson: photo editing software. At home, finish the backup policy and do the practice test."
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
