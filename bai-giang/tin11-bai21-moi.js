/* Bài giảng song ngữ – Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: thêm, sửa, xoá là cập nhật; xem, sắp xếp, lọc là truy xuất; INSERT INTO, UPDATE … SET … WHERE, DELETE FROM … WHERE; UPDATE không có WHERE thì sửa mọi dòng; sắp xếp bằng nháy tên trường; Quick Filter tạo điều kiện giống WHERE, ví dụ tenNhacsi LIKE '%Văn%'.
   Bài cũ tin11-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai21-moi",
 "tomTat": "../tin-hoc/tin11-bai21.html",
 "tieuDe": {
  "vi": "Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng (khung Góc Lý Tin)",
  "en": "Lesson 21. Practice: updating and retrieving table data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có MySQL và HeidiSQL (nếu có); Python (sqlite3).",
     "en": "Computers with MySQL and HeidiSQL (if available); Python (sqlite3)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, câu lệnh SQL (vốn là tiếng Anh) và một phần Worksheet 21. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc nghĩa các từ khoá SQL. Lớp khá: Mức 3 – HS đọc câu truy vấn thành câu tiếng Anh tự nhiên. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, SQL statements (which are English) and part of Worksheet 21. New classes: Level 1 – only the word list and the meaning of SQL keywords. Stronger classes: Level 3 – Ss read queries as natural English sentences. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 21 và cú pháp SQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "insert",
     "am": "/ɪnˈsɜːt/",
     "nghia": "chèn, thêm",
     "cau": "Right-click and choose Insert row."
    },
    {
     "tu": "update",
     "am": "/ʌpˈdeɪt/",
     "nghia": "cập nhật, sửa",
     "cau": "UPDATE changes data that is already in the table."
    },
    {
     "tu": "retrieve",
     "am": "/rɪˈtriːv/",
     "nghia": "truy xuất, lấy ra",
     "cau": "SELECT retrieves rows from a table."
    },
    {
     "tu": "query",
     "am": "/ˈkwɪəri/",
     "nghia": "câu truy vấn",
     "cau": "Type the query on the Query tab and press F9."
    },
    {
     "tu": "filter",
     "am": "/ˈfɪltə/",
     "nghia": "lọc",
     "cau": "Quick Filter shows only the matching rows."
    },
    {
     "tu": "ascending",
     "am": "/əˈsendɪŋ/",
     "nghia": "tăng dần",
     "cau": "ASC means ascending order."
    },
    {
     "tu": "descending",
     "am": "/dɪˈsendɪŋ/",
     "nghia": "giảm dần",
     "cau": "ORDER BY idNhacsi DESC shows 7, 6, 5…"
    },
    {
     "tu": "pattern",
     "am": "/ˈpætn/",
     "nghia": "mẫu",
     "cau": "LIKE 'P%' is a pattern: names starting with P."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc câu truy vấn",
       "en": "Reading a query"
      },
      "mau": [
       "Select the names from nhacsi where the id is greater than 5.",
       "Order the result by name in descending order."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thao tác cập nhật",
       "en": "Describing updates"
      },
      "mau": [
       "I inserted a new row for Phan Nhan.",
       "Double-click the cell to edit it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích kết quả",
       "en": "Explaining results"
      },
      "mau": [
       "Phan Huynh Dieu comes first because H comes before N.",
       "No rows match because neither name starts with P."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc câu SQL thành lời, đọc kết quả hai chương trình và giải thích vì sao có (hoặc không có) dòng thoả mãn.",
     "en": "Ss use English when they read SQL aloud, read the output of the two programs and explain why rows do or do not match."
    }
   },
   "c4": {
    "content": {
     "vi": "Thêm, sửa, xoá trên thẻ Dữ liệu; sắp xếp, Quick Filter; câu truy vấn SELECT … FROM … WHERE … ORDER BY; LIKE, IN, AND, OR.",
     "en": "Insert, edit and delete on the Data tab; sorting and Quick Filter; SELECT … FROM … WHERE … ORDER BY; LIKE, IN, AND, OR."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đọc truy vấn, mô tả thao tác và giải thích kết quả.",
     "en": "Use the frames in b) to read queries, describe updates and explain results."
    },
    "cognition": {
     "vi": "Viết điều kiện lọc từ yêu cầu bằng lời; dự đoán kết quả truy vấn; phát hiện lỗi cú pháp.",
     "en": "Turn a spoken request into a condition; predict query results; spot syntax errors."
    },
    "culture": {
     "vi": "Tên nhạc sĩ, ca sĩ Việt Nam; cập nhật dữ liệu tỉnh theo thực tế 2025.",
     "en": "Vietnamese composers and singers; updating province data to match 2025."
    }
   },
   "phieu": {
    "tomTat": [
     "On the Data tab of HeidiSQL, Insert row adds a row, double-clicking a cell edits it and Delete row removes the selected rows.",
     "Clicking a field name in the header sorts the rows; Quick Filter shows only the rows that match a condition.",
     "A query has the form SELECT fields FROM table WHERE condition ORDER BY field ASC or DESC; run it on the Query tab with F9.",
     "In LIKE, % stands for any run of characters and _ for exactly one character; text in SQL goes between straight single quotes."
    ],
    "viDu": {
     "de": "Write a query for the names of composers with ids 2 to 4, largest id first.",
     "buoc": [
      "Step 1 – Fields and table: SELECT tenNhacsi FROM nhacsi.",
      "Step 2 – Condition: WHERE idNhacsi >= 2 AND idNhacsi <= 4.",
      "Step 3 – Order: ORDER BY idNhacsi DESC. Result: Nguyen Tai Tue, Hoang Viet, Van Cao."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which condition finds names that contain Van?",
      "chon": [
       "tenNhacsi = 'Van'",
       "tenNhacsi LIKE 'Van'",
       "tenNhacsi LIKE '%Van%'",
       "tenNhacsi IN ('Van')"
      ],
      "dung": 2,
      "dap": "C. LIKE '%Van%'."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "retrieve",
        "truy xuất"
       ],
       [
        "filter",
        "lọc"
       ],
       [
        "descending",
        "giảm dần"
       ],
       [
        "pattern",
        "mẫu"
       ]
      ],
      "dap": "1 – truy xuất; 2 – lọc; 3 – giảm dần; 4 – mẫu."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "ASC is the default order.",
        "dung": true
       },
       {
        "en": "WHERE name = 'P%' finds names starting with P.",
        "dung": false
       },
       {
        "en": "After deleting id 5, a new auto-increment row gets id 5 again.",
        "dung": false
       },
       {
        "en": "Ctrl+Z brings back deleted rows.",
        "dung": false
       }
      ],
      "dap": "T – F – F – F."
     },
     {
      "loai": "tinh",
      "de": "The table nhacsi has ids 1 to 7. How many rows does WHERE idNhacsi > 5 OR idNhacsi = 1 return?",
      "dap": "3 rows: ids 1, 6 and 7."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why WHERE tenNhacsi LIKE 'P%' AND (idNhacsi = 1 OR idNhacsi = 2) returns no rows.",
      "dap": "The composers with ids 1 and 2 are Do Nhuan and Van Cao, and neither name starts with P, so no row meets both conditions."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 21; dữ liệu ví dụ theo bài giảng trên lớp."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thêm, sửa, xoá được dữ liệu bảng nhacsi, casi trên thẻ Dữ liệu.",
      "en": "Inserts, edits and deletes data in nhacsi and casi on the Data tab."
     },
     {
      "vi": "Sắp xếp và lọc được dữ liệu trên giao diện.",
      "en": "Sorts and filters data in the interface."
     },
     {
      "vi": "Viết và chạy đúng câu truy vấn SELECT có WHERE, ORDER BY.",
      "en": "Writes and runs correct SELECT queries with WHERE and ORDER BY."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc được câu truy vấn thành câu tiếng Anh.",
      "en": "Reads a query as an English sentence."
     },
     {
      "vi": "Dùng đúng query, filter, ascending, descending.",
      "en": "Uses query, filter, ascending and descending correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết câu truy vấn lấy các ca sĩ có tên bắt đầu bằng T, sắp xếp theo tên.",
      "en": "Write a query for singers whose names start with T, ordered by name."
     },
     {
      "vi": "Vì sao không dùng dấu = với mẫu 'P%'?",
      "en": "Why can't we use = with the pattern 'P%'?"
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
     "vi": "Trang tin-hoc/tin11-bai21.html.",
     "en": "Page tin-hoc/tin11-bai21.html."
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
     "vi": "Kiến thức: cập nhật và truy xuất dữ liệu các bảng",
     "en": "Explain: updating and retrieving table data"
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
    "vi": "Bài 21. Thực hành cập nhật và truy xuất dữ liệu các bảng",
    "en": "Lesson 21. Practice: updating and retrieving table data"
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
      "vi": "Thư kí CLB cần nhập danh sách cầu thủ, sửa tên viết sai và tìm nhanh các bạn họ Nguyễn → làm theo trang tự học: thêm, sửa, xoá dữ liệu bảng nhacsi trong HeidiSQL, chạy INSERT, UPDATE, DELETE bằng Python + SQLite, sắp xếp và lọc (Quick Filter), SELECT … WHERE … LIKE … ORDER BY → phản biện câu trả lời của AI rằng UPDATE không có WHERE chỉ sửa dòng đầu",
      "en": "The club secretary must enter players, fix misspelt names and quickly find everyone named Nguyễn → follow the self-study page: add, edit and delete rows of nhacsi in HeidiSQL, run INSERT, UPDATE, DELETE with Python + SQLite, sort and filter (Quick Filter), SELECT … WHERE … LIKE … ORDER BY → question an AI saying UPDATE without WHERE changes only the first row"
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
     "Good morning, class. A team sheet changes every week: new players join, names get corrected, someone leaves. Today we keep a table up to date and ask it questions.",
     "Chào cả lớp. Danh sách đội thay đổi mỗi tuần: có bạn mới vào, tên được sửa, có bạn rời đội. Hôm nay ta cập nhật bảng và đặt câu hỏi cho nó."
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
     "insert",
     "/ɪnˈsɜːt/",
     "chèn, thêm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai21.html. Trước khi xoá dòng, kiểm tra kĩ dòng đang chọn vì Ctrl+Z không lấy lại được. Mã tự tăng không dùng lại số đã xoá. Bài cũ (tin11-bai21) vẫn giữ để so sánh."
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
       "vi": "**Thêm, sửa, xoá** dữ liệu trong bảng bằng giao diện và bằng câu lệnh SQL.",
       "en": "**Insert, edit and delete** table data through the interface and with SQL."
      },
      {
       "vi": "**Xem, sắp xếp, lọc** dữ liệu; viết SELECT có WHERE, LIKE, ORDER BY.",
       "en": "**View, sort and filter** data; write SELECT with WHERE, LIKE, ORDER BY."
      },
      {
       "vi": "**Đọc câu lệnh cập nhật bằng tiếng Anh** và giải thích bằng tiếng Việt.",
       "en": "**Read update statements in English** and explain them in Vietnamese."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai về UPDATE không có WHERE.",
       "en": "**Judge an AI answer**: spot a wrong idea about UPDATE without WHERE."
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
         "vi": "Kiến thức song ngữ: cập nhật và truy xuất dữ liệu các bảng",
         "en": "Key ideas in two languages: updating and retrieving table data"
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
         "vi": "Nhập, sửa, xoá dữ liệu cẩn thận; lọc, tìm thông tin bằng truy vấn.",
         "en": "Enter, edit and delete data carefully; filter and find information with queries."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI chuyển câu hỏi bằng lời thành SQL, rồi chạy thử để kiểm tra.",
         "en": "Ask AI to turn a spoken question into SQL, then run it to check."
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
         "vi": "insert",
         "en": "insert"
        },
        {
         "vi": "/ɪnˈsɜːt/",
         "en": "/ɪnˈsɜːt/"
        },
        {
         "vi": "chèn, thêm",
         "en": "chèn, thêm"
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
         "vi": "retrieve",
         "en": "retrieve"
        },
        {
         "vi": "/rɪˈtriːv/",
         "en": "/rɪˈtriːv/"
        },
        {
         "vi": "truy xuất, lấy ra",
         "en": "truy xuất, lấy ra"
        }
       ],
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
         "vi": "câu truy vấn",
         "en": "câu truy vấn"
        }
       ],
       [
        {
         "vi": "filter",
         "en": "filter"
        },
        {
         "vi": "/ˈfɪltə/",
         "en": "/ˈfɪltə/"
        },
        {
         "vi": "lọc",
         "en": "lọc"
        }
       ],
       [
        {
         "vi": "ascending",
         "en": "ascending"
        },
        {
         "vi": "/əˈsendɪŋ/",
         "en": "/əˈsendɪŋ/"
        },
        {
         "vi": "tăng dần",
         "en": "tăng dần"
        }
       ],
       [
        {
         "vi": "descending",
         "en": "descending"
        },
        {
         "vi": "/dɪˈsendɪŋ/",
         "en": "/dɪˈsendɪŋ/"
        },
        {
         "vi": "giảm dần",
         "en": "giảm dần"
        }
       ],
       [
        {
         "vi": "pattern",
         "en": "pattern"
        },
        {
         "vi": "/ˈpætn/",
         "en": "/ˈpætn/"
        },
        {
         "vi": "mẫu",
         "en": "mẫu"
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
     "insert",
     "/ɪnˈsɜːt/",
     "chèn, thêm"
    ],
    [
     "update",
     "/ʌpˈdeɪt/",
     "cập nhật, sửa"
    ],
    [
     "retrieve",
     "/rɪˈtriːv/",
     "truy xuất, lấy ra"
    ],
    [
     "query",
     "/ˈkwɪəri/",
     "câu truy vấn"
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
    "vi": "Tình huống: sửa tên một cầu thủ",
    "en": "Problem: fixing one player's name"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thư kí muốn sửa tên cầu thủ số 3 thành “Hoàng Vân” nhưng gõ UPDATE cauthu SET ten = 'Hoàng Vân'; mà quên WHERE. Bấm chạy xong, cả đội đều tên Hoàng Vân.",
      "en": "The secretary wants to rename player 3 to “Hoàng Vân” but runs UPDATE cauthu SET ten = 'Hoàng Vân'; without WHERE. Now the whole team is called Hoàng Vân."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lẽ ra phải viết thêm gì?",
       "en": "What was missing?"
      },
      "chon": [
       {
        "vi": "WHERE idCauthu = 3",
        "en": "WHERE idCauthu = 3"
       },
       {
        "vi": "ORDER BY ten",
        "en": "ORDER BY ten"
       },
       {
        "vi": "DESC",
        "en": "DESC"
       },
       {
        "vi": "LIKE '%Vân%'",
        "en": "LIKE '%Vân%'"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không có WHERE thì UPDATE áp dụng cho mọi dòng.",
       "en": "Without WHERE, UPDATE hits every row."
      }
     }
    }
   ],
   "giang": [
    [
     "WHERE decides which rows change.",
     "WHERE quyết định dòng nào bị đổi."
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
      "vi": "Câu nào thêm nhạc sĩ Phan Nhân vào bảng nhacsi?",
      "en": "Which statement adds composer Phan Nhân?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. INSERT INTO nhacsi (tenNhacsi) VALUES ('Phan Nhân');",
       "en": "A. INSERT INTO nhacsi (tenNhacsi) VALUES ('Phan Nhân');"
      },
      {
       "vi": "B. SELECT 'Phan Nhân' FROM nhacsi;",
       "en": "B. SELECT 'Phan Nhân' FROM nhacsi;"
      },
      {
       "vi": "C. DELETE FROM nhacsi WHERE tenNhacsi = 'Phan Nhân';",
       "en": "C. DELETE FROM nhacsi WHERE tenNhacsi = 'Phan Nhân';"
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
       "vi": "Thực hành cập nhật và truy xuất dữ liệu các bảng – trang tự học Tin 11 Bài 21",
       "en": "Updating and retrieving table data – Tin 11 Lesson 21 self-study page"
      },
      "url": "../tin-hoc/tin11-bai21.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu thao tác thêm, sửa, xoá trong HeidiSQL, chương trình INSERT, UPDATE, DELETE, bảng xem, sắp xếp, lọc và các câu SELECT.",
      "ds": [
       {
        "vi": "Nhập bốn nhạc sĩ vào bảng nhacsi; sửa Hoàng Việt thành Hoàng Vân rồi sửa lại; thêm và xoá một dòng nháp “Thử”.",
        "en": "Enter four composers into nhacsi; change Hoàng Việt to Hoàng Vân and back; add and delete a draft row “Thử”."
       },
       {
        "vi": "Chạy chương trình INSERT, UPDATE, DELETE bằng SQLite; thử thêm UPDATE không có WHERE và quan sát.",
        "en": "Run the INSERT, UPDATE, DELETE program in SQLite; try UPDATE without WHERE and watch."
       },
       {
        "vi": "Sắp xếp theo tên; dùng Quick Filter tìm tên chứa “Văn”; viết lại điều kiện bằng SELECT … WHERE … LIKE.",
        "en": "Sort by name; use Quick Filter for names containing “Văn”; rewrite it as SELECT … WHERE … LIKE."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Check the row before you delete.",
     "Kiểm tra dòng trước khi xoá."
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
        "vi": "Việc",
        "en": "Job"
       },
       {
        "vi": "Câu lệnh SQL",
        "en": "SQL statement"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thêm",
         "en": "Insert"
        },
        {
         "vi": "INSERT INTO nhacsi (tenNhacsi) VALUES ('Đỗ Nhuận');",
         "en": "INSERT INTO nhacsi (tenNhacsi) VALUES ('Đỗ Nhuận');"
        }
       ],
       [
        {
         "vi": "Sửa",
         "en": "Update"
        },
        {
         "vi": "UPDATE nhacsi SET tenNhacsi = 'Hoàng Vân' WHERE idNhacsi = 3;",
         "en": "UPDATE nhacsi SET tenNhacsi = 'Hoàng Vân' WHERE idNhacsi = 3;"
        }
       ],
       [
        {
         "vi": "Xoá",
         "en": "Delete"
        },
        {
         "vi": "DELETE FROM nhacsi WHERE idNhacsi = 5;",
         "en": "DELETE FROM nhacsi WHERE idNhacsi = 5;"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Three statements change data.",
     "Ba câu lệnh làm thay đổi dữ liệu."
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
    "vi": "Xem, sắp xếp, lọc dữ liệu",
    "en": "Viewing, sorting and filtering"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc",
        "en": "Job"
       },
       {
        "vi": "Trong HeidiSQL",
        "en": "In HeidiSQL"
       },
       {
        "vi": "Bằng SQL",
        "en": "In SQL"
       }
      ],
      "hang": [
       [
        {
         "vi": "Sắp xếp",
         "en": "Sort"
        },
        {
         "vi": "nháy tên trường; mũi tên lên tăng, xuống giảm",
         "en": "click the field name; up ascending, down descending"
        },
        {
         "vi": "ORDER BY tenNhacsi (DESC)",
         "en": "ORDER BY tenNhacsi (DESC)"
        }
       ],
       [
        {
         "vi": "Lọc",
         "en": "Filter"
        },
        {
         "vi": "chuột phải → Quick Filter",
         "en": "right-click → Quick Filter"
        },
        {
         "vi": "WHERE tenNhacsi LIKE '%Văn%'",
         "en": "WHERE tenNhacsi LIKE '%Văn%'"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Trong mẫu LIKE, dấu % thay cho một dãy kí tự bất kì: '%Văn%' là tên có chứa “Văn”, 'Phan%' là tên bắt đầu bằng “Phan”.",
      "en": "In LIKE patterns, % stands for any characters: '%Văn%' contains “Văn”, 'Phan%' starts with “Phan”."
     }
    }
   ],
   "giang": [
    [
     "% matches anything.",
     "% khớp với mọi dãy kí tự."
    ]
   ],
   "meo": "Năng lực số: cập nhật, truy xuất dữ liệu bằng giao diện và câu lệnh."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Cập nhật và truy xuất",
    "en": "Updating and retrieving"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Cập nhật gồm thêm (INSERT), sửa (UPDATE … SET … WHERE), xoá (DELETE FROM … WHERE); thiếu WHERE thì mọi dòng bị sửa hoặc xoá.",
       "en": "Updating is INSERT, UPDATE … SET … WHERE and DELETE FROM … WHERE; without WHERE every row changes."
      },
      {
       "vi": "Truy xuất gồm xem, sắp xếp (ORDER BY, DESC giảm dần), lọc (WHERE, LIKE với %).",
       "en": "Retrieval is viewing, sorting (ORDER BY, DESC) and filtering (WHERE, LIKE with %)."
      },
      {
       "vi": "Mã tự tăng không dùng lại số đã xoá; kiểm tra dòng trước khi xoá vì không hoàn tác được.",
       "en": "Auto-increment never reuses deleted numbers; check the row before deleting, there's no undo."
      }
     ]
    }
   ],
   "giang": [
    [
     "Change carefully, ask clearly.",
     "Sửa cẩn thận, hỏi rõ ràng."
    ]
   ],
   "lenh": [
    [
     "Say insert, update and delete in English.",
     "Nói thêm, sửa, xoá bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "filter",
     "/ˈfɪltə(r)/",
     "lọc"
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
    "vi": "Ví dụ: bảng cauthu của CLB",
    "en": "Example: the club's cauthu table"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm cầu thủ: INSERT INTO cauthu (ten, soAo) VALUES ('Nguyễn Minh', 10);",
       "en": "Add a player: INSERT INTO cauthu (ten, soAo) VALUES ('Nguyễn Minh', 10);"
      },
      {
       "vi": "Các bạn họ Nguyễn, theo số áo: SELECT ten, soAo FROM cauthu WHERE ten LIKE 'Nguyễn%' ORDER BY soAo;",
       "en": "Players surnamed Nguyễn by shirt number: SELECT ten, soAo FROM cauthu WHERE ten LIKE 'Nguyễn%' ORDER BY soAo;"
      },
      {
       "vi": "Bạn số áo 99 rời đội: DELETE FROM cauthu WHERE soAo = 99;",
       "en": "Number 99 leaves: DELETE FROM cauthu WHERE soAo = 99;"
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Always ask: which rows?",
     "Luôn tự hỏi: những dòng nào?"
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
      "vi": "Câu hỏi: nếu chạy UPDATE nhacsi SET tenNhacsi = 'X'; mà không có WHERE thì sao? Chatbot trả lời: Không sao, khi thiếu WHERE thì MySQL chỉ sửa dòng đầu tiên của bảng.",
      "en": "Question: what if I run UPDATE nhacsi SET tenNhacsi = 'X'; without WHERE? The chatbot says: No problem; without WHERE MySQL only changes the first row."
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
        "vi": "Không có WHERE thì UPDATE áp dụng cho tất cả các dòng: mọi tên đều thành X.",
        "en": "Without WHERE, UPDATE applies to every row: every name becomes X."
       },
       {
        "vi": "Đúng, chỉ dòng đầu bị sửa.",
        "en": "It's right; only the first row changes."
       },
       {
        "vi": "Sai vì câu lệnh báo lỗi.",
        "en": "Wrong because it raises an error."
       },
       {
        "vi": "Sai vì UPDATE dùng để xoá.",
        "en": "Wrong because UPDATE deletes."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử ngay trong chương trình SQLite trên trang tự học.",
       "en": "Try it in the SQLite program on the self-study page."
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
       "vi": "Viết điều kiện lọc tên bắt đầu bằng “Phan”.",
       "en": "Write a filter for names starting with “Phan”."
      },
      "chon": [
       {
        "vi": "tenNhacsi LIKE 'Phan%'",
        "en": "tenNhacsi LIKE 'Phan%'"
       },
       {
        "vi": "tenNhacsi LIKE '%Phan'",
        "en": "tenNhacsi LIKE '%Phan'"
       },
       {
        "vi": "tenNhacsi = 'Phan'",
        "en": "tenNhacsi = 'Phan'"
       },
       {
        "vi": "ORDER BY Phan",
        "en": "ORDER BY Phan"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "% đặt sau chữ Phan.",
       "en": "% goes after Phan."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 21 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 21 practice test with solutions on Góc Lý Tin."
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
    "vi": "Quản lí danh sách đội bằng SQL",
    "en": "Managing the team list with SQL"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập 8 cầu thủ vào bảng cauthu của nhóm.",
       "en": "Enter 8 players into your cauthu table."
      },
      {
       "vi": "Viết câu sửa tên một bạn, xoá một bạn rời đội, lọc theo họ, sắp xếp theo số áo.",
       "en": "Write statements to rename one, delete one who left, filter by surname and sort by shirt number."
      },
      {
       "vi": "Đọc to các câu lệnh bằng tiếng Anh.",
       "en": "Read the statements aloud in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao nên chạy SELECT với cùng điều kiện WHERE trước khi UPDATE hay DELETE?",
      "en": "Discuss: why run a SELECT with the same WHERE before an UPDATE or DELETE?"
     }
    }
   ],
   "giang": [
    [
     "Share your statements.",
     "Chia sẻ các câu lệnh."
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
        "insert",
        "chèn, thêm"
       ],
       [
        "update",
        "cập nhật, sửa"
       ],
       [
        "retrieve",
        "truy xuất, lấy ra"
       ],
       [
        "query",
        "câu truy vấn"
       ],
       [
        "filter",
        "lọc"
       ],
       [
        "ascending",
        "tăng dần"
       ],
       [
        "descending",
        "giảm dần"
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
       "vi": "Kể ba câu lệnh cập nhật dữ liệu.",
       "en": "Name three update statements."
      },
      {
       "vi": "UPDATE không có WHERE thì sao?",
       "en": "What does UPDATE without WHERE do?"
      },
      {
       "vi": "Dấu % trong LIKE có nghĩa gì?",
       "en": "What does % mean in LIKE?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: sửa mọi dòng. Câu 3: thay cho một dãy kí tự bất kì.",
      "en": "Answer to question 2: it changes every row. Question 3: any sequence of characters."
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
      "vi": "Bài sau: thực hành cập nhật bảng dữ liệu có tham chiếu. Về nhà hoàn thành danh sách đội và làm đề tự luyện.",
      "en": "Next lesson: updating tables with references. At home, finish the team list and do the practice test."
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
