/* Bài giảng song ngữ – Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai23.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: SELECT … FROM bảng 1 INNER JOIN bảng 2 ON bảng 1.khoá ngoài = bảng 2.khoá chính; INNER JOIN chỉ lấy các cặp dòng thoả điều kiện; kết quả 8 dòng, nhạc sĩ chưa có bài không xuất hiện; bỏ ON thì 8 × 7 = 56 dòng, sai; thứ tự SELECT → FROM … JOIN … ON … → WHERE → ORDER BY; AS đặt bí danh.
   Bài cũ tin11-bai23 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai23-moi",
 "tomTat": "../tin-hoc/tin11-bai23.html",
 "tieuDe": {
  "vi": "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng (khung Góc Lý Tin)",
  "en": "Lesson 23. Practice: retrieving data through linked tables (Góc Lý Tin format)"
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, từ khoá SQL tiếng Anh và một phần Worksheet 23. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc to câu lệnh. Lớp khá: Mức 3 – HS đọc câu truy vấn thành câu tiếng Anh hoàn chỉnh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English SQL keywords and part of Worksheet 23. New classes: Level 1 – only the word list and reading statements aloud. Stronger classes: Level 3 – Ss read a query as a full English sentence. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 23 và từ khoá SQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "join",
     "am": "/dʒɔɪn/",
     "nghia": "ghép, nối (bảng)",
     "cau": "We join bannhac with nhacsi."
    },
    {
     "tu": "inner",
     "am": "/ˈɪnə(r)/",
     "nghia": "bên trong (INNER JOIN: ghép trong)",
     "cau": "INNER JOIN keeps only matching rows."
    },
    {
     "tu": "match",
     "am": "/mætʃ/",
     "nghia": "khớp, tương ứng",
     "cau": "Each song matches one composer."
    },
    {
     "tu": "alias",
     "am": "/ˈeɪliəs/",
     "nghia": "bí danh, tên ngắn",
     "cau": "bt is an alias for banthuam."
    },
    {
     "tu": "ambiguous",
     "am": "/æmˈbɪɡjuəs/",
     "nghia": "mơ hồ, không rõ ràng",
     "cau": "Column idNhacsi is ambiguous."
    },
    {
     "tu": "condition",
     "am": "/kənˈdɪʃn/",
     "nghia": "điều kiện",
     "cau": "The join condition comes after ON."
    },
    {
     "tu": "genre",
     "am": "/ˈʒɒnrə/",
     "nghia": "thể loại",
     "cau": "Tinh ca is in the lyrical genre."
    },
    {
     "tu": "combine",
     "am": "/kəmˈbaɪn/",
     "nghia": "kết hợp",
     "cau": "Combine two conditions with AND."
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
       "Select the title and the composer from bannhac joined with nhacsi on the composer id.",
       "Show only the rows where the singer is Le Dung."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích điều kiện ghép",
       "en": "Explaining a join condition"
      },
      "mau": [
       "The foreign key … must equal the primary key …",
       "Each row of … matches exactly one row of …"
      ]
     },
     {
      "chucNang": {
       "vi": "Sửa lỗi",
       "en": "Fixing an error"
      },
      "mau": [
       "The column is ambiguous, so we add the table name.",
       "Without ON, every row joins every row."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc từ khoá JOIN, ON, AS và khi giải thích kết quả truy vấn trong chương trình chạy trên trang.",
     "en": "Ss use English when they read the keywords JOIN, ON and AS and explain query results in the program on the page."
    }
   },
   "c4": {
    "content": {
     "vi": "Truy xuất dữ liệu từ nhiều bảng bằng SELECT … FROM … INNER JOIN … ON …; điều kiện ghép khoá ngoài = khoá chính; viết tên_bảng.tên_trường, bí danh; kết hợp WHERE, ORDER BY; ghép n bảng cần n − 1 JOIN.",
     "en": "Retrieving data from several tables with SELECT … FROM … INNER JOIN … ON …; the join condition foreign key = primary key; table.field and aliases; combining WHERE and ORDER BY; n tables need n − 1 JOINs."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đọc câu truy vấn, giải thích điều kiện ghép, sửa lỗi.",
     "en": "Use the frames in b) to read queries, explain join conditions and fix errors."
    },
    "cognition": {
     "vi": "Lần theo đường liên kết giữa các bảng; dự đoán kết quả; phát hiện lỗi ghép sai cặp trường hay quên ON.",
     "en": "Follow the links between tables; predict results; spot a wrong join pair or a missing ON."
    },
    "culture": {
     "vi": "Bài hát, ca sĩ, nhạc sĩ Việt Nam; tên tỉnh, quận ở nước ta.",
     "en": "Vietnamese songs, singers and composers; names of our provinces and districts."
    }
   },
   "phieu": {
    "tomTat": [
     "Data in linked tables is retrieved with SELECT … FROM … INNER JOIN … ON …; after ON we write foreign key = the primary key it refers to.",
     "INNER JOIN keeps only pairs of rows that match the condition; joining n tables needs n − 1 JOIN clauses.",
     "A field name found in two tables must be written as table.field; aliases (AS) make statements shorter and results easier to read.",
     "WHERE and ORDER BY are written after the JOIN part, in the order SELECT → FROM … JOIN … ON → WHERE → ORDER BY."
    ],
    "viDu": {
     "de": "List the songs by Van Cao with the composer name, sorted by title.",
     "buoc": [
      "Step 1 – The title is in bannhac, the composer name is in nhacsi.",
      "Step 2 – Join them: FROM bannhac INNER JOIN nhacsi ON bannhac.idNhacsi = nhacsi.idNhacsi.",
      "Step 3 – Add WHERE nhacsi.tenNhacsi = 'Van Cao' (with the accent) and ORDER BY bannhac.tenBannhac: Tien ve Ha Noi, Truong ca song Lo."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "How many JOIN clauses do you need to join banthuam, bannhac and casi?",
      "chon": [
       "1",
       "2",
       "3",
       "4"
      ],
      "dung": 1,
      "dap": "B. Two: three tables need 3 − 1 = 2 JOINs."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "join",
        "ghép bảng"
       ],
       [
        "alias",
        "bí danh"
       ],
       [
        "ambiguous",
        "mơ hồ"
       ],
       [
        "genre",
        "thể loại"
       ]
      ],
      "dap": "1 – ghép bảng; 2 – bí danh; 3 – mơ hồ; 4 – thể loại."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The join condition is usually foreign key = primary key.",
        "dung": true
       },
       {
        "en": "WHERE must be written before INNER JOIN.",
        "dung": false
       },
       {
        "en": "Composers with no songs appear in an INNER JOIN of nhacsi and bannhac.",
        "dung": false
       },
       {
        "en": "After giving banthuam the alias bt, we write bt.idBanthuam.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "If you forget ON when joining bannhac (8 rows) and nhacsi (7 rows), how many rows does MySQL return?",
      "dap": "8 × 7 = 56 rows: every row is joined with every row."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the singer Tan Nhan query returns two rows.",
      "dap": "Tan Nhan has idCasi 3; banthuam has two rows with idCasi 3 (recordings 4 and 8), which match the songs Xa khoi and Tieng hat giua rung Pac Bo."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 23, trang 109–112."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết và chạy được truy vấn INNER JOIN hai bảng trong HeidiSQL.",
      "en": "Writes and runs a two-table INNER JOIN in HeidiSQL."
     },
     {
      "vi": "Ghép được ba bảng trở lên, kết hợp WHERE, ORDER BY.",
      "en": "Joins three or more tables with WHERE and ORDER BY."
     },
     {
      "vi": "Sửa được lỗi tên trường mơ hồ và lỗi thiếu, sai điều kiện ON.",
      "en": "Fixes ambiguous field names and missing or wrong ON conditions."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc được một câu truy vấn thành câu tiếng Anh.",
      "en": "Reads a query as an English sentence."
     },
     {
      "vi": "Dùng đúng join, match, alias, ambiguous.",
      "en": "Uses join, match, alias and ambiguous correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết điều kiện ON để ghép huyen với tinh.",
      "en": "Write the ON condition that joins huyen with tinh."
     },
     {
      "vi": "Vì sao Nguyễn Văn Tí không có trong kết quả Nhiệm vụ 1?",
      "en": "Why is Nguyen Van Ti missing from the Task 1 result?"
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
     "vi": "Trang tin-hoc/tin11-bai23.html.",
     "en": "Page tin-hoc/tin11-bai23.html."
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
     "vi": "Kiến thức: truy xuất dữ liệu qua liên kết các bảng",
     "en": "Explain: retrieving data by joining tables"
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
    "vi": "Bài 23. Thực hành truy xuất dữ liệu qua liên kết các bảng",
    "en": "Lesson 23. Practice: retrieving data through linked tables"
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
      "vi": "Bảng bàn thắng chỉ lưu mã cầu thủ, khán giả muốn xem tên cầu thủ và tên đội → làm theo trang tự học: INNER JOIN … ON …, danh sách bản nhạc kèm tên tác giả, chạy truy vấn JOIN bằng Python + SQLite, thêm WHERE, ORDER BY, AS, ghép ba bảng → phản biện câu trả lời của AI rằng bỏ ON thì kết quả vẫn đúng",
      "en": "The goals table stores only player IDs, but fans want player and team names → follow the self-study page: INNER JOIN … ON …, songs with composer names, running JOIN with Python + SQLite, adding WHERE, ORDER BY, AS, joining three tables → question an AI saying a JOIN without ON still gives the right result"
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
     "Good morning, class. The scoreboard shows names, not ID numbers. Today we teach the database to put the names back by joining tables.",
     "Chào cả lớp. Bảng tỉ số hiện tên người, không hiện mã số. Hôm nay ta dạy CSDL ghép bảng để hiện lại tên."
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
     "join",
     "/dʒɔɪn/",
     "ghép, nối (bảng)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai23.html. Thực hành trên thẻ Truy vấn của HeidiSQL hoặc chương trình SQLite trên trang. INNER JOIN viết gọn là JOIN; trường có ở hai bảng phải viết kèm tên bảng. Bài cũ (tin11-bai23) vẫn giữ để so sánh."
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
       "vi": "**Viết** truy vấn INNER JOIN … ON … ghép hai hoặc ba bảng theo khoá ngoài.",
       "en": "**Write** INNER JOIN … ON … queries joining two or three tables by foreign keys."
      },
      {
       "vi": "**Kết hợp** JOIN với WHERE, ORDER BY, AS.",
       "en": "**Combine** JOIN with WHERE, ORDER BY and AS."
      },
      {
       "vi": "**Đọc truy vấn liên kết bằng tiếng Anh** và giải thích kết quả.",
       "en": "**Read join queries in English** and explain the results."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện truy vấn thiếu điều kiện ghép.",
       "en": "**Judge an AI answer**: spot a join with no condition."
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
         "vi": "Kiến thức song ngữ: truy xuất dữ liệu qua liên kết các bảng",
         "en": "Key ideas in two languages: retrieving data by joining tables"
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
         "vi": "Khai thác dữ liệu nhiều bảng; kiểm tra kết quả với dữ liệu gốc.",
         "en": "Use data from many tables; check results against the source data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI viết câu JOIN rồi tự kiểm tra điều kiện ghép.",
         "en": "Ask AI to write a JOIN, then check the join condition yourself."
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
         "vi": "join",
         "en": "join"
        },
        {
         "vi": "/dʒɔɪn/",
         "en": "/dʒɔɪn/"
        },
        {
         "vi": "ghép, nối (bảng)",
         "en": "ghép, nối (bảng)"
        }
       ],
       [
        {
         "vi": "inner",
         "en": "inner"
        },
        {
         "vi": "/ˈɪnə(r)/",
         "en": "/ˈɪnə(r)/"
        },
        {
         "vi": "bên trong (INNER JOIN: ghép trong)",
         "en": "bên trong (INNER JOIN: ghép trong)"
        }
       ],
       [
        {
         "vi": "match",
         "en": "match"
        },
        {
         "vi": "/mætʃ/",
         "en": "/mætʃ/"
        },
        {
         "vi": "khớp, tương ứng",
         "en": "khớp, tương ứng"
        }
       ],
       [
        {
         "vi": "alias",
         "en": "alias"
        },
        {
         "vi": "/ˈeɪliəs/",
         "en": "/ˈeɪliəs/"
        },
        {
         "vi": "bí danh, tên ngắn",
         "en": "bí danh, tên ngắn"
        }
       ],
       [
        {
         "vi": "ambiguous",
         "en": "ambiguous"
        },
        {
         "vi": "/æmˈbɪɡjuəs/",
         "en": "/æmˈbɪɡjuəs/"
        },
        {
         "vi": "mơ hồ, không rõ ràng",
         "en": "mơ hồ, không rõ ràng"
        }
       ],
       [
        {
         "vi": "condition",
         "en": "condition"
        },
        {
         "vi": "/kənˈdɪʃn/",
         "en": "/kənˈdɪʃn/"
        },
        {
         "vi": "điều kiện",
         "en": "điều kiện"
        }
       ],
       [
        {
         "vi": "genre",
         "en": "genre"
        },
        {
         "vi": "/ˈʒɒnrə/",
         "en": "/ˈʒɒnrə/"
        },
        {
         "vi": "thể loại",
         "en": "thể loại"
        }
       ],
       [
        {
         "vi": "combine",
         "en": "combine"
        },
        {
         "vi": "/kəmˈbaɪn/",
         "en": "/kəmˈbaɪn/"
        },
        {
         "vi": "kết hợp",
         "en": "kết hợp"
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
     "join",
     "/dʒɔɪn/",
     "ghép, nối (bảng)"
    ],
    [
     "inner",
     "/ˈɪnə(r)/",
     "bên trong (INNER JOIN: ghép trong)"
    ],
    [
     "match",
     "/mætʃ/",
     "khớp, tương ứng"
    ],
    [
     "alias",
     "/ˈeɪliəs/",
     "bí danh, tên ngắn"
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
    "vi": "Tình huống: danh sách vua phá lưới",
    "en": "Problem: the top scorers list"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bảng banthang có 40 dòng, mỗi dòng chỉ ghi mã cầu thủ và phút ghi bàn. Ban tổ chức cần in danh sách gồm tên cầu thủ, tên đội, phút ghi bàn để dán lên bảng tin.",
      "en": "The goals table has 40 rows with only player IDs and minutes. Organisers need a printout with player names, team names and minutes for the notice board."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cần làm gì để có tên cầu thủ trong kết quả?",
       "en": "How do we get player names into the result?"
      },
      "chon": [
       {
        "vi": "Ghép banthang với cauthu bằng INNER JOIN theo mã cầu thủ.",
        "en": "Join banthang with cauthu on the player ID."
       },
       {
        "vi": "Thêm cột tên vào banthang.",
        "en": "Add a name column to banthang."
       },
       {
        "vi": "Gõ tên bằng tay.",
        "en": "Type the names by hand."
       },
       {
        "vi": "Xoá bảng cauthu.",
        "en": "Delete cauthu."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thêm cột tên sẽ gây dư thừa.",
       "en": "Adding names causes redundancy."
      }
     }
    }
   ],
   "giang": [
    [
     "Join, don't copy.",
     "Ghép bảng, đừng chép lại."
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
      "vi": "Bỏ phần ON, chỉ viết FROM bannhac JOIN nhacsi (8 bản nhạc, 7 nhạc sĩ). Kết quả có bao nhiêu dòng?",
      "en": "Without ON, FROM bannhac JOIN nhacsi (8 songs, 7 composers) gives how many rows?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 56",
       "en": "A. 56"
      },
      {
       "vi": "B. 8",
       "en": "B. 8"
      },
      {
       "vi": "C. 15",
       "en": "C. 15"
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
       "vi": "Thực hành truy xuất dữ liệu qua liên kết các bảng – trang tự học Tin 11 Bài 23",
       "en": "Retrieving data by joining tables – Tin 11 Lesson 23 self-study page"
      },
      "url": "../tin-hoc/tin11-bai23.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu cú pháp INNER JOIN, truy vấn bản nhạc kèm tác giả, chương trình JOIN và các truy vấn có WHERE, ORDER BY, AS.",
      "ds": [
       {
        "vi": "Soạn và chạy truy vấn bản nhạc kèm tên nhạc sĩ; đếm số dòng và giải thích vì sao ba nhạc sĩ không xuất hiện.",
        "en": "Write and run songs with composer names; count rows and explain why three composers are missing."
       },
       {
        "vi": "Chạy chương trình JOIN bằng SQLite; thử bỏ ON và giải thích con số 56.",
        "en": "Run the SQLite JOIN program; remove ON and explain the 56."
       },
       {
        "vi": "Thêm WHERE nhacsi.tenNhacsi = 'Văn Cao' và ORDER BY; dùng AS đặt bí danh cho hai cột idNhacsi.",
        "en": "Add WHERE nhacsi.tenNhacsi = 'Văn Cao' and ORDER BY; use AS for the two idNhacsi columns."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Foreign key equals primary key.",
     "Khoá ngoài bằng khoá chính."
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
        "vi": "Phần",
        "en": "Part"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       }
      ],
      "hang": [
       [
        {
         "vi": "SELECT",
         "en": "SELECT"
        },
        {
         "vi": "bannhac.tenBannhac, nhacsi.tenNhacsi",
         "en": "bannhac.tenBannhac, nhacsi.tenNhacsi"
        }
       ],
       [
        {
         "vi": "FROM … INNER JOIN …",
         "en": "FROM … INNER JOIN …"
        },
        {
         "vi": "bannhac INNER JOIN nhacsi",
         "en": "bannhac INNER JOIN nhacsi"
        }
       ],
       [
        {
         "vi": "ON …",
         "en": "ON …"
        },
        {
         "vi": "bannhac.idNhacsi = nhacsi.idNhacsi",
         "en": "bannhac.idNhacsi = nhacsi.idNhacsi"
        }
       ],
       [
        {
         "vi": "WHERE … ORDER BY …",
         "en": "WHERE … ORDER BY …"
        },
        {
         "vi": "nhacsi.tenNhacsi = 'Văn Cao' ORDER BY bannhac.tenBannhac",
         "en": "nhacsi.tenNhacsi = 'Văn Cao' ORDER BY bannhac.tenBannhac"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Kết quả: Tiến về Hà Nội; Trường ca sông Lô.",
     "Result: Tiến về Hà Nội; Trường ca sông Lô."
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
    "vi": "Ghép ba bảng",
    "en": "Joining three tables"
   },
   "khoi": [
    {
     "p": {
      "vi": "Danh sách bản thu âm kèm tên bản nhạc và tên ca sĩ: SELECT bannhac.tenBannhac, casi.tenCasi FROM banthuam INNER JOIN bannhac ON banthuam.idBannhac = bannhac.idBannhac INNER JOIN casi ON banthuam.idCasi = casi.idCasi;",
      "en": "Recordings with song and singer names: SELECT bannhac.tenBannhac, casi.tenCasi FROM banthuam INNER JOIN bannhac ON banthuam.idBannhac = bannhac.idBannhac INNER JOIN casi ON banthuam.idCasi = casi.idCasi;"
     }
    },
    {
     "p": {
      "vi": "Mỗi INNER JOIN cần một điều kiện ON. Trường có ở nhiều bảng (idNhacsi, idBannhac) phải viết tên_bảng.tên_trường, nếu không MySQL báo tên trường mơ hồ (ambiguous).",
      "en": "Each INNER JOIN needs an ON condition. Fields in several tables must be written table.field, or MySQL reports an ambiguous column."
     }
    }
   ],
   "giang": [
    [
     "One ON for each JOIN.",
     "Mỗi JOIN một điều kiện ON."
    ]
   ],
   "meo": "Năng lực số: truy xuất dữ liệu nhiều bảng; kiểm tra kết quả hợp lí."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Truy vấn liên kết",
    "en": "Join queries"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "INNER JOIN … ON … ghép bảng có khoá ngoài với bảng được tham chiếu; điều kiện ghép: khoá ngoài = khoá chính.",
       "en": "INNER JOIN … ON … joins a table with a foreign key to the referenced table: foreign key = primary key."
      },
      {
       "vi": "INNER JOIN chỉ lấy các cặp dòng thoả điều kiện; thiếu ON thì mỗi dòng ghép với mọi dòng, kết quả sai.",
       "en": "INNER JOIN keeps only matching pairs; without ON every row pairs with every row, giving wrong results."
      },
      {
       "vi": "Thứ tự: SELECT → FROM … JOIN … ON … → WHERE → ORDER BY; AS đặt bí danh; trường trùng tên phải ghi kèm tên bảng.",
       "en": "Order: SELECT → FROM … JOIN … ON … → WHERE → ORDER BY; AS sets aliases; shared field names need the table name."
      }
     ]
    }
   ],
   "giang": [
    [
     "Joins bring names back.",
     "Ghép bảng để hiện lại tên."
    ]
   ],
   "lenh": [
    [
     "Say join and alias in English.",
     "Nói ghép bảng và bí danh bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "join",
     "/dʒɔɪn/",
     "ghép, nối (bảng)"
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
    "vi": "Ví dụ: danh sách ghi bàn",
    "en": "Example: the scorers list"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "SELECT cauthu.ten, doi.tenDoi, banthang.phut",
       "en": "SELECT cauthu.ten, doi.tenDoi, banthang.phut"
      },
      {
       "vi": "FROM banthang INNER JOIN cauthu ON banthang.idCauthu = cauthu.idCauthu INNER JOIN doi ON cauthu.idDoi = doi.idDoi",
       "en": "FROM banthang INNER JOIN cauthu ON banthang.idCauthu = cauthu.idCauthu INNER JOIN doi ON cauthu.idDoi = doi.idDoi"
      },
      {
       "vi": "ORDER BY banthang.phut;",
       "en": "ORDER BY banthang.phut;"
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Three tables, two ON conditions.",
     "Ba bảng, hai điều kiện ON."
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
      "vi": "Câu hỏi: viết SELECT * FROM bannhac JOIN nhacsi; (không có ON) có được không? Chatbot trả lời: Được, MySQL tự hiểu cần ghép theo idNhacsi nên kết quả vẫn là 8 dòng đúng.",
      "en": "Question: is SELECT * FROM bannhac JOIN nhacsi; (no ON) fine? The chatbot says: Yes, MySQL knows to join on idNhacsi, so you still get the right 8 rows."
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
        "vi": "Thiếu ON thì mỗi dòng bannhac ghép với mọi dòng nhacsi: 8 × 7 = 56 dòng, kết quả sai.",
        "en": "Without ON every song pairs with every composer: 8 × 7 = 56 rows, which is wrong."
       },
       {
        "vi": "Đúng, MySQL tự đoán điều kiện.",
        "en": "It's right; MySQL guesses."
       },
       {
        "vi": "Sai vì câu lệnh luôn báo lỗi.",
        "en": "Wrong because it always errors."
       },
       {
        "vi": "Sai vì kết quả rỗng.",
        "en": "Wrong because the result is empty."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy thử trong chương trình JOIN trên trang tự học.",
       "en": "Try it in the JOIN program on the self-study page."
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
       "vi": "Vì sao Nguyễn Văn Tí không có trong kết quả ghép bannhac với nhacsi?",
       "en": "Why is Nguyễn Văn Tí missing from the bannhac–nhacsi join?"
      },
      "chon": [
       {
        "vi": "Chưa có bản nhạc nào của nhạc sĩ này trong bannhac.",
        "en": "No song of his is in bannhac yet."
       },
       {
        "vi": "Tên quá dài.",
        "en": "The name is too long."
       },
       {
        "vi": "Bị xoá khỏi nhacsi.",
        "en": "He was deleted from nhacsi."
       },
       {
        "vi": "INNER JOIN lấy mọi dòng.",
        "en": "INNER JOIN takes every row."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "INNER JOIN chỉ lấy cặp dòng khớp nhau.",
       "en": "INNER JOIN keeps only matching pairs."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 23 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 23 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bảng tin vua phá lưới",
    "en": "A top scorers notice"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết truy vấn ghép ba bảng của CLB để lấy tên cầu thủ, tên đội, phút ghi bàn.",
       "en": "Write a three-table join for player, team and minute."
      },
      {
       "vi": "Thêm WHERE để chỉ lấy bàn thắng của một đội, ORDER BY theo phút.",
       "en": "Add WHERE for one team and ORDER BY minute."
      },
      {
       "vi": "Đọc truy vấn bằng tiếng Anh và giải thích từng phần.",
       "en": "Read the query in English and explain each part."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao lưu mã rồi ghép khi cần lại tốt hơn lưu sẵn tên?",
      "en": "Discuss: why store IDs and join when needed rather than store names?"
     }
    }
   ],
   "giang": [
    [
     "Share your notice.",
     "Chia sẻ bảng tin."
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
        "join",
        "ghép, nối (bảng)"
       ],
       [
        "inner",
        "bên trong (INNER JOIN: ghép trong)"
       ],
       [
        "match",
        "khớp, tương ứng"
       ],
       [
        "alias",
        "bí danh, tên ngắn"
       ],
       [
        "ambiguous",
        "mơ hồ, không rõ ràng"
       ],
       [
        "condition",
        "điều kiện"
       ],
       [
        "genre",
        "thể loại"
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
       "vi": "Điều kiện ON thường viết thế nào?",
       "en": "How is the ON condition usually written?"
      },
      {
       "vi": "Thiếu ON thì kết quả ra sao?",
       "en": "What happens without ON?"
      },
      {
       "vi": "Vì sao phải viết tên_bảng.tên_trường?",
       "en": "Why write table.field?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: khoá ngoài = khoá chính. Câu 2: mỗi dòng ghép với mọi dòng, kết quả sai.",
      "en": "Answer to question 1: foreign key = primary key. Question 2: every row pairs with every row; wrong."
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
      "vi": "Bài sau: thực hành sao lưu dữ liệu. Về nhà hoàn thành bảng tin và làm đề tự luyện.",
      "en": "Next lesson: backing up data. At home, finish the notice and do the practice test."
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
