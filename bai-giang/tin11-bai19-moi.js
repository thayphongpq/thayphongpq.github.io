/* Bài giảng song ngữ – Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai19.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: CREATE DATABASE mymusic CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci; utf8mb4 là Unicode tối đa 4 byte mỗi kí tự, _ci so sánh không phân biệt hoa thường; bảng nhacsi: idNhacsi INT NOT NULL AUTO_INCREMENT, tenNhacsi VARCHAR(255) NOT NULL, PRIMARY KEY (idNhacsi); trường AUTO_INCREMENT phải là một khoá; quên nháy Lưu thì bảng chưa được tạo.
   Bài cũ tin11-bai19 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai19-moi",
 "tomTat": "../tin-hoc/tin11-bai19.html",
 "tieuDe": {
  "vi": "Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng (khung Góc Lý Tin)",
  "en": "Lesson 19. Practice: creating a database and its tables (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có MySQL và HeidiSQL (nếu có); Python.",
     "en": "Computers with MySQL and HeidiSQL (if available); Python."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên mục tiếng Anh trên HeidiSQL và một phần Worksheet 19 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nút. Lớp khá: Mức 3 – HS đọc to từng bước thao tác bằng tiếng Anh khi làm mẫu. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English menu names in HeidiSQL and part of Worksheet 19 in English. New classes: Level 1 – only the word list and the button names. Stronger classes: Level 3 – Ss read each step aloud in English while they demonstrate. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 19 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "collation",
     "am": "/kəˈleɪʃn/",
     "nghia": "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)",
     "cau": "We choose the collation utf8mb4_general_ci."
    },
    {
     "tu": "character set",
     "am": "/ˈkærəktə set/",
     "nghia": "bộ mã kí tự",
     "cau": "The character set utf8mb4 stores Vietnamese letters correctly."
    },
    {
     "tu": "column",
     "am": "/ˈkɒləm/",
     "nghia": "cột (trường của bảng)",
     "cau": "Click Add to add a new column."
    },
    {
     "tu": "field",
     "am": "/fiːld/",
     "nghia": "trường",
     "cau": "The table nhacsi has two fields."
    },
    {
     "tu": "length",
     "am": "/leŋθ/",
     "nghia": "độ dài",
     "cau": "The length of tenNhacsi is 255."
    },
    {
     "tu": "index",
     "am": "/ˈɪndeks/",
     "nghia": "chỉ mục",
     "cau": "Right-click the field and choose Create new index."
    },
    {
     "tu": "NULL",
     "am": "/nʌl/",
     "nghia": "giá trị rỗng (trống)",
     "cau": "A primary key cannot be NULL."
    },
    {
     "tu": "save",
     "am": "/seɪv/",
     "nghia": "lưu",
     "cau": "Click Save to create the table."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả thao tác",
       "en": "Describing steps"
      },
      "mau": [
       "First, right-click the session and choose Create new.",
       "Then type the name mymusic and click OK."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả trường",
       "en": "Describing a field"
      },
      "mau": [
       "idNhacsi is an INT with AUTO_INCREMENT.",
       "tenNhacsi is a VARCHAR with length 255."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining an error"
      },
      "mau": [
       "The table was not created because I did not click Save.",
       "MySQL shows an error because the auto-increment field is not a key."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên mục trong HeidiSQL, đọc kết quả hai chương trình mô phỏng và khi kể lại các bước tạo bảng casi.",
     "en": "Ss use English when they read the HeidiSQL menus, read the output of the two simulations and retell the steps for making the table casi."
    }
   },
   "c4": {
    "content": {
     "vi": "Tạo CSDL (tên, bộ mã utf8mb4); tạo bảng: tên, trường, kiểu dữ liệu, thuộc tính, khoá chính (PRIMARY), khoá cấm trùng lặp (UNIQUE), lưu.",
     "en": "Creating a database (name, utf8mb4); creating a table: name, fields, data types, options, the primary key (PRIMARY), unique keys (UNIQUE), saving."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả thao tác, mô tả trường và giải thích lỗi.",
     "en": "Use the frames in b) to describe steps and fields and explain errors."
    },
    "cognition": {
     "vi": "Liên hệ thiết kế (Bài 18) với thao tác; dự đoán và sửa lỗi khi tạo bảng.",
     "en": "Link the design (Lesson 18) to the steps; predict and fix errors when making tables."
    },
    "culture": {
     "vi": "Giữ đúng chữ tiếng Việt có dấu trong dữ liệu; làm việc cẩn thận, có thứ tự.",
     "en": "Keep Vietnamese letters correct in data; work carefully and in order."
    }
   },
   "phieu": {
    "tomTat": [
     "To create a database in HeidiSQL, right-click the session, choose Create new, then Database, type the name and choose the collation utf8mb4_general_ci.",
     "To create a table, right-click the database, choose Create new, then Table, type the table name and click Add for each field.",
     "For each field, choose the data type, the length (for VARCHAR), whether NULL is allowed and the default (AUTO_INCREMENT for the primary key).",
     "Right-click the key field, choose Create new index, then PRIMARY (or UNIQUE), and finally click Save."
    ],
    "viDu": {
     "de": "Describe how to declare the fields of the table casi(idCasi, tenCasi).",
     "buoc": [
      "Step 1 – Click Add; name idCasi, type INT, do not tick Allow NULL, default AUTO_INCREMENT.",
      "Step 2 – Click Add; name tenCasi, type VARCHAR, length 255, do not tick Allow NULL.",
      "Step 3 – Right-click idCasi, choose Create new index, then PRIMARY, and click Save."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which collation stores Vietnamese letters correctly?",
      "chon": [
       "latin1_swedish_ci",
       "utf8mb4_general_ci",
       "ascii_general_ci",
       "binary"
      ],
      "dung": 1,
      "dap": "B. utf8mb4_general_ci."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "collation",
        "kiểu đối chiếu"
       ],
       [
        "index",
        "chỉ mục"
       ],
       [
        "length",
        "độ dài"
       ],
       [
        "save",
        "lưu"
       ]
      ],
      "dap": "1 – kiểu đối chiếu; 2 – chỉ mục; 3 – độ dài; 4 – lưu."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "We create bannhac before nhacsi.",
        "dung": false
       },
       {
        "en": "An AUTO_INCREMENT field must be a key.",
        "dung": true
       },
       {
        "en": "The table is created as soon as we add the fields.",
        "dung": false
       },
       {
        "en": "UNIQUE is chosen in the same menu as PRIMARY.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "In utf8mb4, the letter a uses 1 byte and the letter ă uses 2 bytes. How many bytes does the name Văn use?",
      "dap": "V (1) + ă (2) + n (1) = 4 bytes."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why we create nhacsi and casi in this lesson but bannhac and banthuam in Lesson 20.",
      "dap": "bannhac and banthuam have foreign keys that reference nhacsi and casi, so the referenced tables must exist first."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 19; giao diện HeidiSQL."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tạo được CSDL mymusic với bộ mã utf8mb4.",
      "en": "Creates the database mymusic with utf8mb4."
     },
     {
      "vi": "Tạo được bảng nhacsi, casi với đúng trường, kiểu dữ liệu và khoá chính.",
      "en": "Creates nhacsi and casi with the right fields, data types and primary keys."
     },
     {
      "vi": "Khai báo được khoá cấm trùng lặp; nhận ra và sửa lỗi thường gặp.",
      "en": "Declares a unique key; spots and fixes common errors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng first, then, finally để kể các bước.",
      "en": "Uses first, then and finally to tell the steps."
     },
     {
      "vi": "Dùng đúng collation, column, index, NULL.",
      "en": "Uses collation, column, index and NULL correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết câu CREATE TABLE cho bảng tinh(idTinh, tenTinh) có UNIQUE cho tenTinh.",
      "en": "Write CREATE TABLE for tinh(idTinh, tenTinh) with UNIQUE on tenTinh."
     },
     {
      "vi": "Vì sao phải nháy Lưu?",
      "en": "Why must we click Save?"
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
     "vi": "Trang tin-hoc/tin11-bai19.html.",
     "en": "Page tin-hoc/tin11-bai19.html."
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
     "vi": "Kiến thức: tạo lập CSDL và các bảng",
     "en": "Explain: creating a database and tables"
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
    "vi": "Bài 19. Thực hành tạo lập cơ sở dữ liệu và các bảng",
    "en": "Lesson 19. Practice: creating a database and its tables"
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
      "vi": "Thiết kế CSDL của CLB đã xong trên giấy, cần đưa vào máy → làm theo trang tự học: tạo CSDL mymusic với bộ mã utf8mb4 trong HeidiSQL, chương trình cho thấy vì sao chọn utf8mb4, khai báo bảng nhacsi, khoá chính, mô phỏng nút Lưu, lỗi thường gặp, tạo bảng casi và bảng tinh → phản biện câu trả lời của AI rằng bộ mã latin1 vẫn lưu đúng tiếng Việt",
      "en": "The club database is designed on paper and must go into the computer → follow the self-study page: create mymusic with utf8mb4 in HeidiSQL, a program showing why utf8mb4, declare nhacsi and its primary key, a Save simulator, common errors, create casi and tinh → question an AI saying latin1 keeps Vietnamese correctly"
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
     "Good morning, class. The formation is drawn; now the players step onto the pitch. Today our database design becomes real tables.",
     "Chào cả lớp. Sơ đồ chiến thuật đã vẽ xong, giờ cầu thủ bước ra sân. Hôm nay thiết kế CSDL trở thành các bảng thật."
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
     "collation",
     "/kəˈleɪʃn/",
     "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai19.html. Thực hành trên HeidiSQL kết nối MySQL; nếu phòng máy chưa cài, dùng các chương trình mô phỏng bằng Python trên trang. Luôn chọn utf8mb4 khi tạo CSDL để lưu đúng chữ tiếng Việt. Bài cũ (tin11-bai19) vẫn giữ để so sánh."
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
       "vi": "**Tạo lập** CSDL với bộ mã kí tự phù hợp.",
       "en": "**Create** a database with a suitable character set."
      },
      {
       "vi": "**Khai báo** bảng: tên trường, kiểu dữ liệu, độ dài, NULL, AUTO_INCREMENT, khoá chính, UNIQUE; lưu bảng.",
       "en": "**Declare** tables: fields, types, length, NULL, AUTO_INCREMENT, primary key, UNIQUE; save."
      },
      {
       "vi": "**Đọc câu lệnh CREATE bằng tiếng Anh** và giải thích bằng tiếng Việt.",
       "en": "**Read CREATE statements in English** and explain them in Vietnamese."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện chọn bộ mã kí tự sai.",
       "en": "**Judge an AI answer**: spot a wrong character set."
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
         "vi": "Kiến thức song ngữ: tạo lập CSDL và các bảng",
         "en": "Key ideas in two languages: creating a database and tables"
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
         "vi": "Dùng phần mềm quản trị CSDL; chọn bộ mã để giữ đúng chữ tiếng Việt.",
         "en": "Use a database tool; choose a character set that keeps Vietnamese letters correct."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "So sánh câu CREATE TABLE do AI viết với mã HeidiSQL sinh ra.",
         "en": "Compare a CREATE TABLE written by AI with the code HeidiSQL makes."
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
         "vi": "collation",
         "en": "collation"
        },
        {
         "vi": "/kəˈleɪʃn/",
         "en": "/kəˈleɪʃn/"
        },
        {
         "vi": "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)",
         "en": "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)"
        }
       ],
       [
        {
         "vi": "character set",
         "en": "character set"
        },
        {
         "vi": "/ˈkærəktə set/",
         "en": "/ˈkærəktə set/"
        },
        {
         "vi": "bộ mã kí tự",
         "en": "bộ mã kí tự"
        }
       ],
       [
        {
         "vi": "column",
         "en": "column"
        },
        {
         "vi": "/ˈkɒləm/",
         "en": "/ˈkɒləm/"
        },
        {
         "vi": "cột (trường của bảng)",
         "en": "cột (trường của bảng)"
        }
       ],
       [
        {
         "vi": "field",
         "en": "field"
        },
        {
         "vi": "/fiːld/",
         "en": "/fiːld/"
        },
        {
         "vi": "trường",
         "en": "trường"
        }
       ],
       [
        {
         "vi": "length",
         "en": "length"
        },
        {
         "vi": "/leŋθ/",
         "en": "/leŋθ/"
        },
        {
         "vi": "độ dài",
         "en": "độ dài"
        }
       ],
       [
        {
         "vi": "index",
         "en": "index"
        },
        {
         "vi": "/ˈɪndeks/",
         "en": "/ˈɪndeks/"
        },
        {
         "vi": "chỉ mục",
         "en": "chỉ mục"
        }
       ],
       [
        {
         "vi": "NULL",
         "en": "NULL"
        },
        {
         "vi": "/nʌl/",
         "en": "/nʌl/"
        },
        {
         "vi": "giá trị rỗng (trống)",
         "en": "giá trị rỗng (trống)"
        }
       ],
       [
        {
         "vi": "save",
         "en": "save"
        },
        {
         "vi": "/seɪv/",
         "en": "/seɪv/"
        },
        {
         "vi": "lưu",
         "en": "lưu"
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
     "collation",
     "/kəˈleɪʃn/",
     "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)"
    ],
    [
     "character set",
     "/ˈkærəktə set/",
     "bộ mã kí tự"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột (trường của bảng)"
    ],
    [
     "field",
     "/fiːld/",
     "trường"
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
    "vi": "Tình huống: tên nhạc sĩ thành dấu hỏi",
    "en": "Problem: names turning into question marks"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một nhóm tạo CSDL với bộ mã mặc định latin1, nhập “Đỗ Nhuận” và nhận lại “?? Nhu?n”. Nhóm khác quên nháy Lưu, tưởng đã có bảng.",
      "en": "One group creates a database with the default latin1, types “Đỗ Nhuận” and gets back “?? Nhu?n”. Another group forgets to click Save and thinks the table exists."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao chữ có dấu thành dấu hỏi?",
       "en": "Why do accented letters become question marks?"
      },
      "chon": [
       {
        "vi": "latin1 không có các chữ Đ, ỗ, ậ.",
        "en": "latin1 has no Đ, ỗ or ậ."
       },
       {
        "vi": "Máy tính hỏng bàn phím.",
        "en": "A broken keyboard."
       },
       {
        "vi": "Tên quá dài.",
        "en": "The name is too long."
       },
       {
        "vi": "Thiếu khoá chính.",
        "en": "No primary key."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chọn utf8mb4 ngay khi tạo CSDL.",
       "en": "Choose utf8mb4 when creating the database."
      }
     }
    }
   ],
   "giang": [
    [
     "Pick the right character set first.",
     "Chọn đúng bộ mã ngay từ đầu."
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
      "vi": "Trường idNhacsi có AUTO_INCREMENT nhưng chưa là khoá. Khi lưu, MySQL làm gì?",
      "en": "idNhacsi is AUTO_INCREMENT but not a key. What does MySQL do on save?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Báo lỗi",
       "en": "A. Reports an error"
      },
      {
       "vi": "B. Lưu bình thường",
       "en": "B. Saves normally"
      },
      {
       "vi": "C. Tự đổi tên bảng",
       "en": "C. Renames the table"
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
       "vi": "Thực hành tạo lập cơ sở dữ liệu và các bảng – trang tự học Tin 11 Bài 19",
       "en": "Creating a database and tables – Tin 11 Lesson 19 self-study page"
      },
      "url": "../tin-hoc/tin11-bai19.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu các bước tạo CSDL mymusic và bảng nhacsi, hai chương trình Python (bộ mã; nút Lưu) và bảng lỗi thường gặp.",
      "ds": [
       {
        "vi": "Tạo CSDL mymusic với utf8mb4 (trong HeidiSQL hoặc đọc câu lệnh CREATE DATABASE); chạy chương trình so sánh latin1 và utf8mb4.",
        "en": "Create mymusic with utf8mb4 (in HeidiSQL or by reading CREATE DATABASE); run the latin1 versus utf8mb4 program."
       },
       {
        "vi": "Khai báo bảng nhacsi: idNhacsi INT AUTO_INCREMENT khoá chính, tenNhacsi VARCHAR(255); nháy Lưu.",
        "en": "Declare nhacsi: idNhacsi INT AUTO_INCREMENT primary key, tenNhacsi VARCHAR(255); click Save."
       },
       {
        "vi": "Chạy mô phỏng nút Lưu; bỏ PK ở idCasi rồi chạy lại; tạo bảng casi và bảng tinh (tenTinh UNIQUE).",
        "en": "Run the Save simulator; drop the PK on idCasi and run again; create casi and tinh (tenTinh UNIQUE)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Declare, check, save.",
     "Khai báo, kiểm tra, lưu."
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
        "vi": "Lỗi thường gặp",
        "en": "Common error"
       },
       {
        "vi": "Cách sửa",
        "en": "Fix"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quên nháy Lưu",
         "en": "Forgot to Save"
        },
        {
         "vi": "nháy Lưu; bảng mới được tạo",
         "en": "click Save; then the table exists"
        }
       ],
       [
        {
         "vi": "AUTO_INCREMENT cho trường chưa là khoá",
         "en": "AUTO_INCREMENT on a non-key"
        },
        {
         "vi": "khai báo PRIMARY rồi lưu lại",
         "en": "declare PRIMARY, save again"
        }
       ],
       [
        {
         "vi": "Bộ mã latin1",
         "en": "latin1 character set"
        },
        {
         "vi": "chọn utf8mb4 khi tạo CSDL",
         "en": "choose utf8mb4 when creating"
        }
       ],
       [
        {
         "vi": "Tên có dấu, khoảng trắng",
         "en": "Names with accents or spaces"
        },
        {
         "vi": "dùng nhacsi, tenNhacsi",
         "en": "use nhacsi, tenNhacsi"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Most errors are small and fixable.",
     "Phần lớn lỗi nhỏ và sửa được."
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
    "vi": "Câu lệnh tạo CSDL và bảng",
    "en": "Statements for databases and tables"
   },
   "khoi": [
    {
     "p": {
      "vi": "CREATE DATABASE mymusic CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;",
      "en": "CREATE DATABASE mymusic CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
     }
    },
    {
     "p": {
      "vi": "CREATE TABLE nhacsi (idNhacsi INT NOT NULL AUTO_INCREMENT, tenNhacsi VARCHAR(255) NOT NULL, PRIMARY KEY (idNhacsi));",
      "en": "CREATE TABLE nhacsi (idNhacsi INT NOT NULL AUTO_INCREMENT, tenNhacsi VARCHAR(255) NOT NULL, PRIMARY KEY (idNhacsi));"
     }
    },
    {
     "p": {
      "vi": "utf8mb4: Unicode tối đa 4 byte mỗi kí tự; _ci: so sánh không phân biệt chữ hoa, chữ thường; NOT NULL: không được để trống.",
      "en": "utf8mb4: Unicode, up to 4 bytes per character; _ci: case-insensitive comparison; NOT NULL: may not be empty."
     }
    }
   ],
   "giang": [
    [
     "Read the statement word by word.",
     "Đọc câu lệnh từng từ một."
    ]
   ],
   "meo": "Năng lực số: tạo lập CSDL, khai báo bảng và khoá đúng quy cách."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tạo lập CSDL và bảng",
    "en": "Creating databases and tables"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tạo CSDL mới, đặt tên và chọn bộ mã utf8mb4 để lưu đúng chữ tiếng Việt.",
       "en": "Create a database, name it and choose utf8mb4 so Vietnamese is stored correctly."
      },
      {
       "vi": "Khai báo bảng: tên bảng, các trường, kiểu dữ liệu, độ dài, NULL, AUTO_INCREMENT; khai báo khoá chính (PRIMARY), khoá cấm trùng lặp (UNIQUE) rồi nháy Lưu.",
       "en": "Declare a table: name, fields, types, length, NULL, AUTO_INCREMENT; set PRIMARY and UNIQUE keys, then Save."
      },
      {
       "vi": "Trường AUTO_INCREMENT phải là một khoá; tên bảng, tên trường viết không dấu, không khoảng trắng.",
       "en": "An AUTO_INCREMENT field must be a key; table and field names have no accents or spaces."
      }
     ]
    }
   ],
   "giang": [
    [
     "Design on paper, build on the machine.",
     "Thiết kế trên giấy, xây trên máy."
    ]
   ],
   "lenh": [
    [
     "Say character set and NULL in English.",
     "Nói bộ mã kí tự và giá trị rỗng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "character set",
     "/ˈkærəktə set/",
     "bộ mã kí tự"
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
    "vi": "Ví dụ: bảng doi của CLB",
    "en": "Example: the club's doi table"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "CREATE DATABASE myclub CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;",
       "en": "CREATE DATABASE myclub CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;"
      },
      {
       "vi": "CREATE TABLE doi (idDoi INT NOT NULL AUTO_INCREMENT, tenDoi VARCHAR(255) NOT NULL, PRIMARY KEY (idDoi), UNIQUE (tenDoi));",
       "en": "CREATE TABLE doi (idDoi INT NOT NULL AUTO_INCREMENT, tenDoi VARCHAR(255) NOT NULL, PRIMARY KEY (idDoi), UNIQUE (tenDoi));"
      },
      {
       "vi": "tenDoi UNIQUE vì hai đội không trùng tên; tên “Đội 11A” lưu đúng nhờ utf8mb4.",
       "en": "tenDoi is UNIQUE because no two teams share a name; “Đội 11A” is stored correctly thanks to utf8mb4."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Build your own table.",
     "Tự tạo bảng của em."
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
      "vi": "Câu hỏi: tạo CSDL cho dữ liệu tiếng Việt nên chọn bộ mã nào? Chatbot trả lời: Cứ để mặc định latin1, MySQL tự hiểu chữ có dấu nên tên “Đỗ Nhuận” vẫn lưu đúng.",
      "en": "Question: which character set for Vietnamese data? The chatbot says: Keep the default latin1; MySQL understands accents, so “Đỗ Nhuận” is stored correctly."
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
        "vi": "latin1 không có Đ, ỗ, ậ nên chúng thành dấu ?; phải chọn utf8mb4 ngay khi tạo CSDL.",
        "en": "latin1 lacks Đ, ỗ, ậ, so they become ?; choose utf8mb4 when creating the database."
       },
       {
        "vi": "Đúng, latin1 lưu được mọi chữ.",
        "en": "It's right; latin1 stores everything."
       },
       {
        "vi": "Sai vì phải chọn ASCII.",
        "en": "Wrong because ASCII is required."
       },
       {
        "vi": "Sai vì CSDL không lưu được chữ.",
        "en": "Wrong because databases can't store text."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy chương trình so sánh bộ mã trên trang tự học.",
       "en": "Run the character set program on the self-study page."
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
       "vi": "NOT NULL ở trường tenNhacsi có nghĩa gì?",
       "en": "What does NOT NULL on tenNhacsi mean?"
      },
      "chon": [
       {
        "vi": "Không được để trống tên nhạc sĩ.",
        "en": "The composer name can't be empty."
       },
       {
        "vi": "Tên phải là số.",
        "en": "The name must be a number."
       },
       {
        "vi": "Tên tự tăng.",
        "en": "The name auto-increments."
       },
       {
        "vi": "Tên được trùng.",
        "en": "Names may repeat."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "NULL là giá trị rỗng.",
       "en": "NULL means empty."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 19 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 19 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tạo bảng cho CSDL của CLB",
    "en": "Creating the club tables"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo CSDL myclub (utf8mb4) và bảng doi theo ví dụ.",
       "en": "Create myclub (utf8mb4) and the doi table from the example."
      },
      {
       "vi": "Tạo thêm bảng chưa có khoá ngoài theo thiết kế Bài 18 của nhóm.",
       "en": "Create the group's other tables without foreign keys, from the Lesson 18 design."
      },
      {
       "vi": "Đọc câu lệnh CREATE TABLE của nhóm bằng tiếng Anh.",
       "en": "Read your CREATE TABLE statements aloud in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao nên đặt tên bảng, tên trường không dấu?",
      "en": "Discuss: why use unaccented table and field names?"
     }
    }
   ],
   "giang": [
    [
     "Share your tables.",
     "Chia sẻ các bảng."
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
        "collation",
        "kiểu đối chiếu (quy tắc so sánh, sắp xếp chữ)"
       ],
       [
        "character set",
        "bộ mã kí tự"
       ],
       [
        "column",
        "cột (trường của bảng)"
       ],
       [
        "field",
        "trường"
       ],
       [
        "length",
        "độ dài"
       ],
       [
        "index",
        "chỉ mục"
       ],
       [
        "NULL",
        "giá trị rỗng (trống)"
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
       "vi": "Vì sao chọn utf8mb4?",
       "en": "Why choose utf8mb4?"
      },
      {
       "vi": "AUTO_INCREMENT là gì?",
       "en": "What is AUTO_INCREMENT?"
      },
      {
       "vi": "Quên nháy Lưu thì sao?",
       "en": "What if you forget to Save?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: để lưu đúng chữ tiếng Việt có dấu. Câu 3: bảng chưa được tạo.",
      "en": "Answer to question 1: to store Vietnamese letters correctly. Question 3: the table isn't created."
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
      "vi": "Bài sau: thực hành tạo lập các bảng có khoá ngoài. Về nhà tạo xong các bảng và làm đề tự luyện.",
      "en": "Next lesson: creating tables with foreign keys. At home, finish the tables and do the practice test."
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
