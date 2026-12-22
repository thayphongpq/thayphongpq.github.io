/* Bài giảng song ngữ – Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai14.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: SQL là ngôn ngữ định nghĩa, cập nhật, truy xuất dữ liệu trong CSDL quan hệ; ba thành phần DDL (định nghĩa), DML (thao tác), DCL (kiểm soát quyền); SELECT … FROM … WHERE … ORDER BY (DESC để giảm dần); INNER JOIN … ON …; INSERT, UPDATE, DELETE; hàm AVG, COUNT, SUM, MAX, MIN.
   Bài cũ tin11-bai14 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai14-moi",
 "tomTat": "../tin-hoc/tin11-bai14.html",
 "tieuDe": {
  "vi": "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc (khung Góc Lý Tin)",
  "en": "Lesson 14. SQL – Structured Query Language (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể dành tiết 3 cho luyện tập, vận dụng",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python (thư viện sqlite3 có sẵn).",
     "en": "Computers with Python (sqlite3 is built in)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 14 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc to các từ khoá SQL. Lớp khá: Mức 3 – HS đọc một câu truy vấn thành câu tiếng Anh hoàn chỉnh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 14 in English. New classes: Level 1 – only the word list and reading SQL keywords aloud. Stronger classes: Level 3 – Ss read a query aloud as a full English sentence. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 14; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "query",
     "am": "/ˈkwɪəri/",
     "nghia": "truy vấn, câu truy vấn",
     "cau": "A query asks the DBMS for data."
    },
    {
     "tu": "clause",
     "am": "/klɔːz/",
     "nghia": "mệnh đề",
     "cau": "The WHERE clause chooses the rows."
    },
    {
     "tu": "select",
     "am": "/sɪˈlekt/",
     "nghia": "chọn, lấy ra",
     "cau": "SELECT the song titles FROM the table."
    },
    {
     "tu": "insert",
     "am": "/ɪnˈsɜːt/",
     "nghia": "chèn, thêm vào",
     "cau": "INSERT INTO adds new rows."
    },
    {
     "tu": "update",
     "am": "/ʌpˈdeɪt/",
     "nghia": "cập nhật, sửa",
     "cau": "UPDATE changes values in some rows."
    },
    {
     "tu": "delete",
     "am": "/dɪˈliːt/",
     "nghia": "xoá",
     "cau": "Never DELETE without WHERE."
    },
    {
     "tu": "grant",
     "am": "/ɡrɑːnt/",
     "nghia": "cấp (quyền)",
     "cau": "GRANT gives a user a right."
    },
    {
     "tu": "revoke",
     "am": "/rɪˈvəʊk/",
     "nghia": "thu hồi (quyền)",
     "cau": "REVOKE takes a right back."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc câu truy vấn thành lời",
       "en": "Reading a query aloud"
      },
      "mau": [
       "Select the title from the songs table where the composer code is one.",
       "Order the results by title."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "CREATE TABLE belongs to DDL.",
       "GRANT and REVOKE belong to DCL."
      ]
     },
     {
      "chucNang": {
       "vi": "Cảnh báo",
       "en": "Warning"
      },
      "mau": [
       "Don't forget WHERE, or every row will be deleted.",
       "Make sure the key is not repeated, or the row will be rejected."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc từ khoá SQL, đọc câu truy vấn thành câu hoàn chỉnh và đọc thông báo lỗi của hệ QTCSDL khi chạy chương trình.",
     "en": "Ss use English when they read SQL keywords, read queries as full sentences and read DBMS error messages when running programs."
    }
   },
   "c4": {
    "content": {
     "vi": "SQL và ba thành phần DDL, DML, DCL; câu truy vấn khởi tạo, cập nhật, truy xuất dữ liệu và kiểm soát quyền.",
     "en": "SQL and its three parts DDL, DML and DCL; queries to create, update and retrieve data and to control rights."
    },
    "communication": {
     "vi": "Đọc câu truy vấn thành lời, phân loại câu lệnh, cảnh báo lỗi bằng mẫu câu ở mục b.",
     "en": "Read queries aloud, classify statements and give warnings with the frames in b)."
    },
    "cognition": {
     "vi": "So sánh cách lập trình và cách truy vấn; viết câu truy vấn theo yêu cầu; dự đoán kết quả và lỗi.",
     "en": "Compare programming with querying; write queries for a task; predict results and errors."
    },
    "culture": {
     "vi": "Cẩn trọng khi xoá, sửa dữ liệu; chỉ cấp quyền vừa đủ cho người dùng.",
     "en": "Be careful when deleting or changing data; give users only the rights they need."
    }
   },
   "phieu": {
    "tomTat": [
     "SQL (Structured Query Language) is used to define, update and retrieve data in relational databases. Almost every relational DBMS supports it.",
     "SQL has three parts: DDL (CREATE DATABASE, CREATE TABLE, ALTER TABLE, PRIMARY KEY, FOREIGN KEY), DML (SELECT, INSERT, UPDATE, DELETE) and DCL (GRANT, REVOKE).",
     "SELECT … FROM … WHERE … ORDER BY … retrieves rows; INNER JOIN … ON … links tables.",
     "UPDATE and DELETE need WHERE, or they change every row. GRANT gives rights; REVOKE … FROM takes them back."
    ],
    "viDu": {
     "de": "Write a query to get the codes and titles of the songs by composer 2, sorted by title.",
     "buoc": [
      "Step 1 – Data to get: SELECT Mid, TenBN.",
      "Step 2 – Table and condition: FROM bannhac WHERE Aid = 2.",
      "Step 3 – Sorting: ORDER BY TenBN; → SELECT Mid, TenBN FROM bannhac WHERE Aid = 2 ORDER BY TenBN;"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement belongs to DCL?",
      "chon": [
       "CREATE TABLE",
       "SELECT",
       "GRANT",
       "UPDATE"
      ],
      "dung": 2,
      "dap": "C. GRANT."
     },
     {
      "loai": "ghep",
      "de": "Match each keyword with its job.",
      "cap": [
       [
        "INSERT",
        "thêm dòng"
       ],
       [
        "UPDATE",
        "sửa dữ liệu"
       ],
       [
        "DELETE",
        "xoá dòng"
       ],
       [
        "REVOKE",
        "thu hồi quyền"
       ]
      ],
      "dap": "1 – thêm dòng; 2 – sửa dữ liệu; 3 – xoá dòng; 4 – thu hồi quyền."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "SELECT * means all fields.",
        "dung": true
       },
       {
        "en": "DELETE FROM bannhac; deletes only one song.",
        "dung": false
       },
       {
        "en": "VARCHAR(n) has a fixed length of n characters.",
        "dung": false
       },
       {
        "en": "REVOKE uses FROM, not TO.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "Six maths averages are 6.50, 8.00, 7.25, 4.00, 6.25 and 9.75. What does SELECT AVG(DTB_Toan) return?",
      "dap": "41.75 : 6 ≈ 6.96."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English the difference between writing a Python program and writing an SQL query to get data.",
      "dap": "In Python we describe every step and must know how the file is stored; in SQL we only say what data we want and the DBMS decides how to get it."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 14."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được ba thành phần của SQL và vai trò của mỗi thành phần.",
      "en": "Names the three parts of SQL and what each does."
     },
     {
      "vi": "Đọc và viết được câu truy vấn CREATE, ALTER, SELECT, INSERT, UPDATE, DELETE đơn giản.",
      "en": "Reads and writes simple CREATE, ALTER, SELECT, INSERT, UPDATE and DELETE queries."
     },
     {
      "vi": "Đọc được câu GRANT, REVOKE.",
      "en": "Reads GRANT and REVOKE statements."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc câu truy vấn thành câu tiếng Anh hoàn chỉnh.",
      "en": "Reads a query aloud as a full English sentence."
     },
     {
      "vi": "Dùng đúng query, clause, insert, revoke.",
      "en": "Uses query, clause, insert and revoke correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết câu truy vấn lấy tên các bản nhạc của nhạc sĩ có Aid = 2.",
      "en": "Write a query for the titles of the songs by composer 2."
     },
     {
      "vi": "Viết câu thu hồi quyền DELETE trên bảng nhacsi của người dùng mod.",
      "en": "Write a statement to take DELETE on table nhacsi away from user mod."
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
     "vi": "Trang tin-hoc/tin11-bai14.html.",
     "en": "Page tin-hoc/tin11-bai14.html."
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
     "vi": "Kiến thức: SQL, ngôn ngữ truy vấn có cấu trúc",
     "en": "Explain: SQL, the structured query language"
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
    "vi": "Bài 14. SQL – Ngôn ngữ truy vấn có cấu trúc",
    "en": "Lesson 14. SQL – Structured Query Language"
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
      "vi": "Ban tổ chức muốn lấy danh sách cầu thủ của một đội xếp theo số áo, kèm tên đội → làm theo trang tự học: so sánh tự lập trình với truy vấn, ba thành phần DDL, DML, DCL, chạy SQL thật bằng SQLite trong Python (CREATE, SELECT, INSERT, UPDATE, DELETE, INNER JOIN) → phản biện câu trả lời của AI rằng ORDER BY mặc định sắp xếp giảm dần",
      "en": "Organisers want a team's players sorted by shirt number, with the team name → follow the self-study page: programming versus querying, DDL, DML and DCL, real SQL with SQLite in Python (CREATE, SELECT, INSERT, UPDATE, DELETE, INNER JOIN) → question an AI saying ORDER BY sorts descending by default"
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
     "Good morning, class. A captain does not tell each player every step; he says what he wants: ball to the left wing. SQL works the same way. Today we ask databases questions.",
     "Chào cả lớp. Đội trưởng không chỉ từng bước cho đồng đội, chỉ nói điều cần: chuyền sang cánh trái. SQL cũng vậy. Hôm nay ta đặt câu hỏi cho CSDL."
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
     "query",
     "/ˈkwɪəri/",
     "truy vấn, câu truy vấn"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai14.html. Chạy SQL bằng thư viện sqlite3 có sẵn trong Python, không cần cài MySQL. Câu lệnh trên trang theo cú pháp chuẩn; một số hệ QTCSDL khác nhau đôi chút ở kiểu dữ liệu. Bài cũ (tin11-bai14) vẫn giữ để so sánh."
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
       "vi": "**Trình bày** ba thành phần của SQL và các kiểu dữ liệu thường dùng.",
       "en": "**Present** SQL's three parts and common data types."
      },
      {
       "vi": "**Viết và chạy** câu truy vấn SELECT có WHERE, ORDER BY, INNER JOIN và các câu INSERT, UPDATE, DELETE.",
       "en": "**Write and run** SELECT queries with WHERE, ORDER BY, INNER JOIN, and INSERT, UPDATE, DELETE."
      },
      {
       "vi": "**Đọc câu lệnh SQL bằng tiếng Anh** và giải thích bằng tiếng Việt.",
       "en": "**Read SQL statements in English** and explain them in Vietnamese."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện câu lệnh SQL bị giải thích sai.",
       "en": "**Judge an AI answer**: spot a wrongly explained SQL statement."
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
         "vi": "Kiến thức song ngữ: SQL, ngôn ngữ truy vấn có cấu trúc",
         "en": "Key ideas in two languages: SQL, the structured query language"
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
         "vi": "Viết và chạy câu truy vấn SQL trên CSDL thật (SQLite trong trang); đọc thông báo lỗi; cẩn trọng khi xoá, sửa dữ liệu.",
         "en": "Write and run SQL queries on a real database (SQLite in the page); read error messages; be careful when deleting or changing data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI có thể viết câu SQL từ câu hỏi bằng lời; luôn đọc lại, chạy thử trên dữ liệu mẫu trước khi dùng.",
         "en": "Know that AI can write SQL from a spoken question; always read it and test it on sample data before use."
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
         "vi": "query",
         "en": "query"
        },
        {
         "vi": "/ˈkwɪəri/",
         "en": "/ˈkwɪəri/"
        },
        {
         "vi": "truy vấn, câu truy vấn",
         "en": "truy vấn, câu truy vấn"
        }
       ],
       [
        {
         "vi": "clause",
         "en": "clause"
        },
        {
         "vi": "/klɔːz/",
         "en": "/klɔːz/"
        },
        {
         "vi": "mệnh đề",
         "en": "mệnh đề"
        }
       ],
       [
        {
         "vi": "select",
         "en": "select"
        },
        {
         "vi": "/sɪˈlekt/",
         "en": "/sɪˈlekt/"
        },
        {
         "vi": "chọn, lấy ra",
         "en": "chọn, lấy ra"
        }
       ],
       [
        {
         "vi": "insert",
         "en": "insert"
        },
        {
         "vi": "/ɪnˈsɜːt/",
         "en": "/ɪnˈsɜːt/"
        },
        {
         "vi": "chèn, thêm vào",
         "en": "chèn, thêm vào"
        }
       ],
       [
        {
         "vi": "update",
         "en": "update"
        },
        {
         "vi": "/ʌpˈdeɪt/",
         "en": "/ʌpˈdeɪt/"
        },
        {
         "vi": "cập nhật, sửa",
         "en": "cập nhật, sửa"
        }
       ],
       [
        {
         "vi": "delete",
         "en": "delete"
        },
        {
         "vi": "/dɪˈliːt/",
         "en": "/dɪˈliːt/"
        },
        {
         "vi": "xoá",
         "en": "xoá"
        }
       ],
       [
        {
         "vi": "grant",
         "en": "grant"
        },
        {
         "vi": "/ɡrɑːnt/",
         "en": "/ɡrɑːnt/"
        },
        {
         "vi": "cấp (quyền)",
         "en": "cấp (quyền)"
        }
       ],
       [
        {
         "vi": "revoke",
         "en": "revoke"
        },
        {
         "vi": "/rɪˈvəʊk/",
         "en": "/rɪˈvəʊk/"
        },
        {
         "vi": "thu hồi (quyền)",
         "en": "thu hồi (quyền)"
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
     "query",
     "/ˈkwɪəri/",
     "truy vấn, câu truy vấn"
    ],
    [
     "clause",
     "/klɔːz/",
     "mệnh đề"
    ],
    [
     "select",
     "/sɪˈlekt/",
     "chọn, lấy ra"
    ],
    [
     "insert",
     "/ɪnˈsɜːt/",
     "chèn, thêm vào"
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
    "vi": "Tình huống: danh sách cầu thủ một đội",
    "en": "Problem: one team's player list"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trước trận, trọng tài cần danh sách cầu thủ đội 11A xếp theo số áo. Bạn lập trình viên viết 30 dòng Python để đọc tệp, tách trường, lọc, sắp xếp. Thầy nói một câu SQL là đủ.",
      "en": "Before the match, the referee needs 11A's players sorted by shirt number. A student writes 30 lines of Python to read, split, filter and sort. The teacher says one SQL statement is enough."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Viết SQL khác tự lập trình ở điểm nào?",
       "en": "How does SQL differ from writing a program?"
      },
      "chon": [
       {
        "vi": "SQL chỉ nêu cần lấy gì; hệ QTCSDL tự lo cách làm.",
        "en": "SQL says what to get; the DBMS works out how."
       },
       {
        "vi": "SQL phải mở tệp, đọc từng dòng.",
        "en": "SQL must open the file and read each line."
       },
       {
        "vi": "SQL chỉ dùng được trên giấy.",
        "en": "SQL only works on paper."
       },
       {
        "vi": "Không khác gì.",
        "en": "No difference."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tự lập trình phải nêu từng bước cách làm.",
       "en": "Programming spells out every step."
      }
     }
    }
   ],
   "giang": [
    [
     "Say what you want, not how.",
     "Nêu điều cần lấy, không cần nêu cách làm."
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
      "vi": "Muốn sắp xếp tên bản nhạc giảm dần, thêm gì sau ORDER BY TenBN?",
      "en": "To sort song titles descending, what goes after ORDER BY TenBN?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. DESC",
       "en": "A. DESC"
      },
      {
       "vi": "B. ASC",
       "en": "B. ASC"
      },
      {
       "vi": "C. WHERE",
       "en": "C. WHERE"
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
       "vi": "SQL – Ngôn ngữ truy vấn có cấu trúc – trang tự học Tin 11 Bài 14",
       "en": "SQL, the structured query language – Tin 11 Lesson 14 self-study page"
      },
      "url": "../tin-hoc/tin11-bai14.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng ba thành phần, bảng kiểu dữ liệu, bảng mệnh đề truy xuất và hai chương trình Python có SQLite.",
      "ds": [
       {
        "vi": "Đọc bảng DDL, DML, DCL; xếp các lệnh CREATE, SELECT, GRANT vào đúng thành phần.",
        "en": "Read DDL, DML and DCL; place CREATE, SELECT and GRANT in the right part."
       },
       {
        "vi": "Chạy chương trình SQLite thứ nhất; sửa câu truy vấn để sắp xếp giảm dần bằng DESC.",
        "en": "Run the first SQLite program; change the query to sort descending with DESC."
       },
       {
        "vi": "Chạy chương trình thứ hai: thêm, sửa, xoá, tính trung bình; xem vì sao câu INSERT trùng khoá bị từ chối.",
        "en": "Run the second program: insert, update, delete, average; see why a duplicate-key INSERT is rejected."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Run it, read the result, change one thing.",
     "Chạy, đọc kết quả, đổi một chỗ."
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
        "vi": "Mệnh đề hoặc lệnh",
        "en": "Clause or statement"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "SELECT … FROM …",
         "en": "SELECT … FROM …"
        },
        {
         "vi": "lấy trường nào, từ bảng nào",
         "en": "which fields, from which table"
        }
       ],
       [
        {
         "vi": "WHERE …",
         "en": "WHERE …"
        },
        {
         "vi": "chỉ lấy dòng thoả điều kiện",
         "en": "only rows that match"
        }
       ],
       [
        {
         "vi": "ORDER BY … DESC",
         "en": "ORDER BY … DESC"
        },
        {
         "vi": "sắp xếp giảm dần",
         "en": "sort descending"
        }
       ],
       [
        {
         "vi": "INNER JOIN … ON …",
         "en": "INNER JOIN … ON …"
        },
        {
         "vi": "liên kết bảng theo điều kiện",
         "en": "join tables on a condition"
        }
       ],
       [
        {
         "vi": "INSERT, UPDATE, DELETE",
         "en": "INSERT, UPDATE, DELETE"
        },
        {
         "vi": "thêm, sửa, xoá dòng",
         "en": "add, change, remove rows"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "SQL reads almost like English.",
     "SQL đọc gần giống tiếng Anh."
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
    "vi": "Ba thành phần của SQL và kiểu dữ liệu",
    "en": "SQL's three parts and data types"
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
        "vi": "Dùng để",
        "en": "Used to"
       }
      ],
      "hang": [
       [
        {
         "vi": "DDL – định nghĩa dữ liệu",
         "en": "DDL – data definition"
        },
        {
         "vi": "CREATE, ALTER: tạo CSDL, bảng, khoá",
         "en": "CREATE, ALTER: databases, tables, keys"
        }
       ],
       [
        {
         "vi": "DML – thao tác dữ liệu",
         "en": "DML – data manipulation"
        },
        {
         "vi": "SELECT, INSERT, UPDATE, DELETE",
         "en": "SELECT, INSERT, UPDATE, DELETE"
        }
       ],
       [
        {
         "vi": "DCL – kiểm soát dữ liệu",
         "en": "DCL – data control"
        },
        {
         "vi": "GRANT, REVOKE: cấp, thu hồi quyền",
         "en": "GRANT, REVOKE: give and take rights"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kiểu dữ liệu thường dùng: CHAR(n) xâu dài cố định, VARCHAR(n) xâu dài tối đa n, INT số nguyên, REAL số thực, BOOLEAN đúng/sai, DATE ngày 'YYYY-MM-DD', TIME giờ 'HH:MM:SS'.",
      "en": "Common types: CHAR(n) fixed string, VARCHAR(n) string up to n, INT integer, REAL real number, BOOLEAN true/false, DATE 'YYYY-MM-DD', TIME 'HH:MM:SS'."
     }
    }
   ],
   "giang": [
    [
     "Define, manipulate, control.",
     "Định nghĩa, thao tác, kiểm soát."
    ]
   ],
   "meo": "Năng lực số: viết câu truy vấn đơn giản, cập nhật dữ liệu bằng câu lệnh."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "SQL",
    "en": "SQL"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "SQL là ngôn ngữ định nghĩa, cập nhật, truy xuất dữ liệu trong CSDL quan hệ, được hầu hết hệ QTCSDL hỗ trợ.",
       "en": "SQL defines, updates and retrieves data in relational databases and is supported by most DBMSs."
      },
      {
       "vi": "Ba thành phần: DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE).",
       "en": "Three parts: DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE)."
      },
      {
       "vi": "Truy xuất: SELECT … FROM … WHERE … ORDER BY (DESC giảm dần); nối bảng bằng INNER JOIN … ON …, viết tên_bảng.tên_trường.",
       "en": "Retrieval: SELECT … FROM … WHERE … ORDER BY (DESC for descending); join with INNER JOIN … ON …, writing table.field."
      }
     ]
    }
   ],
   "giang": [
    [
     "Ask the database clearly.",
     "Hỏi CSDL thật rõ ràng."
    ]
   ],
   "lenh": [
    [
     "Read a SELECT statement aloud in English.",
     "Đọc to một câu SELECT bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "query",
     "/ˈkwɪəri/",
     "truy vấn"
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
    "vi": "Ví dụ: truy vấn CSDL giải đấu",
    "en": "Example: querying the tournament database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Danh sách đội 11A theo số áo: SELECT HoTen, SoAo FROM cauthu WHERE MaDoi = '11A' ORDER BY SoAo;",
       "en": "11A's players by shirt number: SELECT HoTen, SoAo FROM cauthu WHERE MaDoi = '11A' ORDER BY SoAo;"
      },
      {
       "vi": "Cầu thủ kèm tên đội: SELECT cauthu.HoTen, doi.TenDoi FROM cauthu INNER JOIN doi ON cauthu.MaDoi = doi.MaDoi;",
       "en": "Players with team names: SELECT cauthu.HoTen, doi.TenDoi FROM cauthu INNER JOIN doi ON cauthu.MaDoi = doi.MaDoi;"
      },
      {
       "vi": "Đếm số cầu thủ đội 11A: SELECT COUNT(*) FROM cauthu WHERE MaDoi = '11A';",
       "en": "Count 11A's players: SELECT COUNT(*) FROM cauthu WHERE MaDoi = '11A';"
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "One query replaces many lines.",
     "Một câu truy vấn thay nhiều dòng lệnh."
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
      "vi": "Câu hỏi: câu SELECT TenBN FROM bannhac ORDER BY TenBN; sắp xếp thế nào? Chatbot trả lời: ORDER BY mặc định sắp xếp giảm dần, muốn tăng dần phải thêm DESC.",
      "en": "Question: how does SELECT TenBN FROM bannhac ORDER BY TenBN; sort? The chatbot says: ORDER BY sorts descending by default; add DESC for ascending."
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
        "vi": "ORDER BY mặc định sắp xếp tăng dần (ASC); DESC mới là giảm dần.",
        "en": "ORDER BY sorts ascending (ASC) by default; DESC means descending."
       },
       {
        "vi": "Đúng, mặc định là giảm dần.",
        "en": "It's right; the default is descending."
       },
       {
        "vi": "Sai vì ORDER BY không sắp xếp.",
        "en": "Wrong because ORDER BY doesn't sort."
       },
       {
        "vi": "Sai vì phải dùng WHERE để sắp xếp.",
        "en": "Wrong because WHERE sorts."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy thử hai câu truy vấn có và không có DESC trên trang tự học.",
       "en": "Run the query with and without DESC on the self-study page."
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
       "vi": "Lệnh GRANT thuộc thành phần nào của SQL?",
       "en": "Which part of SQL does GRANT belong to?"
      },
      "chon": [
       {
        "vi": "DCL – kiểm soát dữ liệu.",
        "en": "DCL – data control."
       },
       {
        "vi": "DDL – định nghĩa dữ liệu.",
        "en": "DDL – data definition."
       },
       {
        "vi": "DML – thao tác dữ liệu.",
        "en": "DML – data manipulation."
       },
       {
        "vi": "Không thuộc SQL.",
        "en": "It isn't SQL."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "GRANT, REVOKE cấp và thu hồi quyền.",
       "en": "GRANT and REVOKE give and take rights."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 14 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 14 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bộ câu truy vấn cho ban tổ chức",
    "en": "Queries for the organisers"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo hai bảng doi, cauthu bằng SQLite và nhập vài dòng mẫu.",
       "en": "Create doi and cauthu with SQLite and insert sample rows."
      },
      {
       "vi": "Viết ba câu truy vấn: lọc theo đội, sắp xếp theo số áo, nối tên đội.",
       "en": "Write three queries: filter by team, sort by shirt number, join team names."
      },
      {
       "vi": "Đọc to từng câu truy vấn bằng tiếng Anh và giải thích bằng tiếng Việt.",
       "en": "Read each query aloud in English and explain it in Vietnamese."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao dùng nhiều bảng thì phải viết tên_bảng.tên_trường?",
      "en": "Discuss: why write table.field when using several tables?"
     }
    }
   ],
   "giang": [
    [
     "Share your best query.",
     "Chia sẻ câu truy vấn hay nhất."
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
        "query",
        "truy vấn, câu truy vấn"
       ],
       [
        "clause",
        "mệnh đề"
       ],
       [
        "select",
        "chọn, lấy ra"
       ],
       [
        "insert",
        "chèn, thêm vào"
       ],
       [
        "update",
        "cập nhật, sửa"
       ],
       [
        "delete",
        "xoá"
       ],
       [
        "grant",
        "cấp (quyền)"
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
       "vi": "Kể ba thành phần của SQL.",
       "en": "Name SQL's three parts."
      },
      {
       "vi": "WHERE và ORDER BY dùng để làm gì?",
       "en": "What do WHERE and ORDER BY do?"
      },
      {
       "vi": "Viết câu xoá bản nhạc có Mid = '0005'.",
       "en": "Write the statement deleting the song with Mid = '0005'."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: DELETE FROM bannhac WHERE Mid = '0005';",
      "en": "Answer to question 3: DELETE FROM bannhac WHERE Mid = '0005';"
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
      "vi": "Bài sau: bảo mật và an toàn hệ CSDL. Về nhà hoàn thành bộ câu truy vấn và làm đề tự luyện.",
      "en": "Next lesson: database security and safety. At home, finish the queries and do the practice test."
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
