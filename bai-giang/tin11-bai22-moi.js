/* Bài giảng song ngữ – Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai22.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: ô khoá ngoài hiện danh sách thả xuống từ bảng tham chiếu; thêm bài với idNhacsi = 9 báo lỗi 1452; xoá Văn Cao báo lỗi 1451 vì bài 2 và 6 còn tham chiếu; sửa mã 2 thành 20 báo lỗi 1451; xoá Phan Nhân (mã 6) được vì chưa có bài tham chiếu; thêm lại Xa khơi mã 4 báo lỗi 1062; hệ QTCSDL chỉ kiểm tra mã có tồn tại, chọn nhầm nhạc sĩ khác thì không báo lỗi.
   Bài cũ tin11-bai22 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai22-moi",
 "tomTat": "../tin-hoc/tin11-bai22.html",
 "tieuDe": {
  "vi": "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu (khung Góc Lý Tin)",
  "en": "Lesson 22. Practice: updating tables that reference other tables (Góc Lý Tin format)"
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, đọc thông báo lỗi tiếng Anh của MySQL và một phần Worksheet 22. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và đọc từ khoá trong thông báo lỗi. Lớp khá: Mức 3 – HS giải thích thông báo lỗi bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, reading MySQL's English error messages and part of Worksheet 22. New classes: Level 1 – only the word list and the keywords in the error messages. Stronger classes: Level 3 – Ss explain error messages in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 22 và thông báo lỗi MySQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "parent row",
     "am": "/ˈpeərənt rəʊ/",
     "nghia": "dòng ở bảng cha (bảng được tham chiếu)",
     "cau": "Van Cao is a parent row for two songs."
    },
    {
     "tu": "child row",
     "am": "/tʃaɪld rəʊ/",
     "nghia": "dòng ở bảng con (bảng có khoá ngoài)",
     "cau": "Each song is a child row of a composer."
    },
    {
     "tu": "integrity",
     "am": "/ɪnˈteɡrəti/",
     "nghia": "tính toàn vẹn",
     "cau": "Foreign keys protect referential integrity."
    },
    {
     "tu": "fail",
     "am": "/feɪl/",
     "nghia": "thất bại, không đạt",
     "cau": "A foreign key constraint fails."
    },
    {
     "tu": "drop-down list",
     "am": "/ˈdrɒp daʊn lɪst/",
     "nghia": "danh sách thả xuống",
     "cau": "Choose the composer from the drop-down list."
    },
    {
     "tu": "duplicate",
     "am": "/ˈdjuːplɪkət/",
     "nghia": "bản trùng, trùng lặp",
     "cau": "Error 1062 means a duplicate entry."
    },
    {
     "tu": "entry",
     "am": "/ˈentri/",
     "nghia": "mục nhập, giá trị nhập",
     "cau": "The entry Xa khoi 4 already exists."
    },
    {
     "tu": "protect",
     "am": "/prəˈtekt/",
     "nghia": "bảo vệ",
     "cau": "The DBMS protects our data."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc thông báo lỗi",
       "en": "Reading an error"
      },
      "mau": [
       "Cannot add a child row: there is no composer with id 9.",
       "Cannot delete a parent row: two songs still refer to it."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguyên nhân – cách sửa",
       "en": "Cause and fix"
      },
      "mau": [
       "It failed because… so we must first…",
       "Delete the child rows first, then the parent row."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả nhập liệu",
       "en": "Describing data entry"
      },
      "mau": [
       "I chose Van Cao from the drop-down list.",
       "The cell stores the composer's id, not the name."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc và giải thích các thông báo lỗi 1452, 1451, 1062 trong chương trình thử nghiệm và trên HeidiSQL.",
     "en": "Ss use English when they read and explain errors 1452, 1451 and 1062 in the test program and in HeidiSQL."
    }
   },
   "c4": {
    "content": {
     "vi": "Nhập dữ liệu bảng có khoá ngoài bằng danh sách thả xuống; hệ QTCSDL từ chối giá trị không tồn tại (1452), xoá/sửa dòng đang được tham chiếu (1451), trùng UNIQUE (1062); truy xuất bảng bannhac, banthuam.",
     "en": "Entering data into tables with foreign keys via drop-down lists; the DBMS rejects missing values (1452), deleting or changing referenced rows (1451) and UNIQUE duplicates (1062); retrieving bannhac and banthuam."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đọc lỗi, nêu nguyên nhân và cách sửa, mô tả nhập liệu.",
     "en": "Use the frames in b) to read errors, give causes and fixes, and describe data entry."
    },
    "cognition": {
     "vi": "Dự đoán kết quả thử nghiệm; suy ra thứ tự xoá ngược thứ tự tạo; nhận ra lỗi mà hệ QTCSDL không phát hiện được (chọn nhầm nhạc sĩ).",
     "en": "Predict test results; work out that deleting goes in reverse order; notice errors the DBMS cannot catch (choosing the wrong composer)."
    },
    "culture": {
     "vi": "Bài hát Việt Nam trong dữ liệu; thái độ cẩn thận khi nhập liệu.",
     "en": "Vietnamese songs in the data; care when entering data."
    }
   },
   "phieu": {
    "tomTat": [
     "A foreign key cell must hold a value that already exists in the referenced field; HeidiSQL offers a drop-down list taken from the reference table.",
     "MySQL rejects a child row whose foreign key value does not exist (error 1452) and a delete or id change of a parent row that is still referenced (error 1451).",
     "Data is entered in creation order (nhacsi, casi, bannhac, banthuam) and deleted in reverse order.",
     "The DBMS only checks that the id exists; if you choose the wrong composer, no error appears, so enter data carefully."
    ],
    "viDu": {
     "de": "Why can't we delete Van Cao (idNhacsi = 2) from nhacsi?",
     "buoc": [
      "Step 1 – In bannhac, songs 2 and 6 have idNhacsi = 2.",
      "Step 2 – The foreign key uses ON DELETE RESTRICT, so MySQL shows error 1451.",
      "Step 3 – To delete him, first delete or change songs 2 and 6 (and any recordings of them in banthuam)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Adding a song with idNhacsi = 9 (no such composer) gives which error?",
      "chon": [
       "1062",
       "1451",
       "1452",
       "No error"
      ],
      "dung": 2,
      "dap": "C. 1452: cannot add a child row."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "parent row",
        "dòng bảng cha"
       ],
       [
        "integrity",
        "tính toàn vẹn"
       ],
       [
        "duplicate",
        "trùng lặp"
       ],
       [
        "drop-down list",
        "danh sách thả xuống"
       ]
      ],
      "dap": "1 – dòng bảng cha; 2 – tính toàn vẹn; 3 – trùng lặp; 4 – danh sách thả xuống."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "We can delete Phan Nhan (id 6) because no song refers to him.",
        "dung": true
       },
       {
        "en": "MySQL warns us if we choose the wrong composer for a song.",
        "dung": false
       },
       {
        "en": "We may type the name Van Cao in the idNhacsi cell.",
        "dung": false
       },
       {
        "en": "We delete from banthuam before bannhac.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "Using the sample banthuam data, how many recordings does song 4 (Xa khoi) have?",
      "dap": "Two: rows 4 (Tan Nhan) and 9 (Quoc Huong)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why adding Xa khoi with idNhacsi = 4 again gives error 1062.",
      "dap": "bannhac has a unique key on (tenBannhac, idNhacsi); the pair (Xa khoi, 4) is already in the table, so it is a duplicate entry."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 22; dữ liệu ví dụ theo bài giảng trên lớp."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhập đúng dữ liệu bảng bannhac, banthuam bằng danh sách thả xuống.",
      "en": "Enters bannhac and banthuam correctly using drop-down lists."
     },
     {
      "vi": "Giải thích được các lỗi 1452, 1451, 1062 và cách xử lí.",
      "en": "Explains errors 1452, 1451 and 1062 and how to deal with them."
     },
     {
      "vi": "Truy xuất được dữ liệu bảng có khoá ngoài.",
      "en": "Retrieves data from tables with foreign keys."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng because, so, first… then để nêu nguyên nhân và cách sửa.",
      "en": "Uses because, so and first… then for causes and fixes."
     },
     {
      "vi": "Dùng đúng parent row, child row, duplicate, integrity.",
      "en": "Uses parent row, child row, duplicate and integrity correctly."
     }
    ],
    "exit": [
     {
      "vi": "Muốn xoá tỉnh Hà Nội khỏi bảng tinh, phải làm gì trước?",
      "en": "What must you do before deleting Ha Noi from tinh?"
     },
     {
      "vi": "Nêu một lỗi nhập liệu mà hệ QTCSDL không phát hiện được.",
      "en": "Name one data-entry mistake the DBMS cannot detect."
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
     "vi": "Trang tin-hoc/tin11-bai22.html.",
     "en": "Page tin-hoc/tin11-bai22.html."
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
     "vi": "Kiến thức: cập nhật bảng dữ liệu có tham chiếu",
     "en": "Explain: updating tables with references"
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
    "vi": "Bài 22. Thực hành cập nhật bảng dữ liệu có tham chiếu",
    "en": "Lesson 22. Practice: updating tables that reference other tables"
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
      "vi": "Thư kí nhập cầu thủ vào đội chưa có, xoá một đội còn cầu thủ → làm theo trang tự học: nhập khoá ngoài bằng danh sách thả xuống, nhập tám bản nhạc, thử vi phạm ràng buộc bằng Python + SQLite (thêm mã nhạc sĩ không có, xoá Văn Cao, sửa mã, thêm trùng UNIQUE), truy vấn bảng có khoá ngoài → phản biện câu trả lời của AI rằng hệ QTCSDL phát hiện cả việc chọn nhầm nhạc sĩ",
      "en": "The secretary adds players to a missing team and deletes a team that still has players → follow the self-study page: foreign keys via drop-down lists, entering eight songs, breaking constraints in Python + SQLite (a missing composer ID, deleting Văn Cao, changing an ID, a UNIQUE duplicate), querying tables with foreign keys → question an AI saying the DBMS also catches picking the wrong composer"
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
     "Good morning, class. A referee checks that every substitute is on the team sheet. Today we watch the database do the same checks, and see what it cannot check for us.",
     "Chào cả lớp. Trọng tài kiểm tra cầu thủ dự bị có trong danh sách đội không. Hôm nay ta xem CSDL tự kiểm tra như vậy, và cả những điều nó không kiểm tra thay ta được."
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
     "parent row",
     "/ˈpeərənt rəʊ/",
     "dòng ở bảng cha (bảng được tham chiếu)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai22.html. Mã lỗi MySQL trên trang: 1452 (không thêm được dòng con), 1451 (dòng cha còn được tham chiếu), 1062 (trùng khoá UNIQUE). Sau thử nghiệm xoá Phan Nhân, thêm lại để dùng cho bài sau. Bài cũ (tin11-bai22) vẫn giữ để so sánh."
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
       "vi": "**Nhập** dữ liệu cho bảng có khoá ngoài bằng danh sách thả xuống.",
       "en": "**Enter** data into a table with a foreign key using a drop-down list."
      },
      {
       "vi": "**Giải thích** các lỗi khi vi phạm khoá ngoài, RESTRICT và UNIQUE; truy vấn bảng có khoá ngoài.",
       "en": "**Explain** errors from breaking foreign keys, RESTRICT and UNIQUE; query such tables."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách CSDL giữ tính toàn vẹn.",
       "en": "**Describe in Vietnamese and in English** how a database keeps integrity."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện kì vọng sai vào ràng buộc.",
       "en": "**Judge an AI answer**: spot false trust in constraints."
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
         "vi": "Kiến thức song ngữ: cập nhật bảng dữ liệu có tham chiếu",
         "en": "Key ideas in two languages: updating tables with references"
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
         "vi": "Nhập liệu chính xác; đọc hiểu thông báo lỗi và tự xử lí.",
         "en": "Enter data accurately; read error messages and fix problems yourself."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI giải thích mã lỗi MySQL, đối chiếu với điều quan sát được.",
         "en": "Ask AI to explain MySQL error codes and compare with what you see."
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
         "vi": "parent row",
         "en": "parent row"
        },
        {
         "vi": "/ˈpeərənt rəʊ/",
         "en": "/ˈpeərənt rəʊ/"
        },
        {
         "vi": "dòng ở bảng cha (bảng được tham chiếu)",
         "en": "dòng ở bảng cha (bảng được tham chiếu)"
        }
       ],
       [
        {
         "vi": "child row",
         "en": "child row"
        },
        {
         "vi": "/tʃaɪld rəʊ/",
         "en": "/tʃaɪld rəʊ/"
        },
        {
         "vi": "dòng ở bảng con (bảng có khoá ngoài)",
         "en": "dòng ở bảng con (bảng có khoá ngoài)"
        }
       ],
       [
        {
         "vi": "integrity",
         "en": "integrity"
        },
        {
         "vi": "/ɪnˈteɡrəti/",
         "en": "/ɪnˈteɡrəti/"
        },
        {
         "vi": "tính toàn vẹn",
         "en": "tính toàn vẹn"
        }
       ],
       [
        {
         "vi": "fail",
         "en": "fail"
        },
        {
         "vi": "/feɪl/",
         "en": "/feɪl/"
        },
        {
         "vi": "thất bại, không đạt",
         "en": "thất bại, không đạt"
        }
       ],
       [
        {
         "vi": "drop-down list",
         "en": "drop-down list"
        },
        {
         "vi": "/ˈdrɒp daʊn lɪst/",
         "en": "/ˈdrɒp daʊn lɪst/"
        },
        {
         "vi": "danh sách thả xuống",
         "en": "danh sách thả xuống"
        }
       ],
       [
        {
         "vi": "duplicate",
         "en": "duplicate"
        },
        {
         "vi": "/ˈdjuːplɪkət/",
         "en": "/ˈdjuːplɪkət/"
        },
        {
         "vi": "bản trùng, trùng lặp",
         "en": "bản trùng, trùng lặp"
        }
       ],
       [
        {
         "vi": "entry",
         "en": "entry"
        },
        {
         "vi": "/ˈentri/",
         "en": "/ˈentri/"
        },
        {
         "vi": "mục nhập, giá trị nhập",
         "en": "mục nhập, giá trị nhập"
        }
       ],
       [
        {
         "vi": "protect",
         "en": "protect"
        },
        {
         "vi": "/prəˈtekt/",
         "en": "/prəˈtekt/"
        },
        {
         "vi": "bảo vệ",
         "en": "bảo vệ"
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
     "parent row",
     "/ˈpeərənt rəʊ/",
     "dòng ở bảng cha (bảng được tham chiếu)"
    ],
    [
     "child row",
     "/tʃaɪld rəʊ/",
     "dòng ở bảng con (bảng có khoá ngoài)"
    ],
    [
     "integrity",
     "/ɪnˈteɡrəti/",
     "tính toàn vẹn"
    ],
    [
     "fail",
     "/feɪl/",
     "thất bại, không đạt"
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
    "vi": "Tình huống: cầu thủ của đội không có",
    "en": "Problem: a player in a team that doesn't exist"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thư kí gõ tay mã đội 9 cho một cầu thủ mới, trong khi giải chỉ có 8 đội. Hôm sau, thư kí thử xoá đội 2 dù đội này còn 15 cầu thủ.",
      "en": "The secretary types team ID 9 for a new player, though there are only 8 teams. Next day she tries deleting team 2, which still has 15 players."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "CSDL có khoá ngoài với RESTRICT sẽ làm gì?",
       "en": "What does a database with RESTRICT foreign keys do?"
      },
      "chon": [
       {
        "vi": "Báo lỗi cả hai lần, không ghi dữ liệu sai.",
        "en": "Refuse both times and store nothing wrong."
       },
       {
        "vi": "Ghi bình thường.",
        "en": "Save normally."
       },
       {
        "vi": "Tự tạo đội 9.",
        "en": "Create team 9 by itself."
       },
       {
        "vi": "Xoá cả 15 cầu thủ.",
        "en": "Delete the 15 players."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đây là tính toàn vẹn tham chiếu.",
       "en": "This is referential integrity."
      }
     }
    }
   ],
   "giang": [
    [
     "Constraints say no to bad data.",
     "Ràng buộc nói không với dữ liệu sai."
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
      "vi": "Vì sao xoá được Phan Nhân (mã 6) mà không xoá được Văn Cao (mã 2)?",
      "en": "Why can Phan Nhân (ID 6) be deleted but not Văn Cao (ID 2)?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chưa bản nhạc nào tham chiếu tới mã 6",
       "en": "A. No song refers to ID 6"
      },
      {
       "vi": "B. Mã 6 lớn hơn",
       "en": "B. ID 6 is larger"
      },
      {
       "vi": "C. RESTRICT bị tắt với mã 6",
       "en": "C. RESTRICT is off for ID 6"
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
       "vi": "Thực hành cập nhật bảng dữ liệu có tham chiếu – trang tự học Tin 11 Bài 22",
       "en": "Updating tables with references – Tin 11 Lesson 22 self-study page"
      },
      "url": "../tin-hoc/tin11-bai22.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng tám bản nhạc, chương trình thử vi phạm ràng buộc, bảng kết quả các thử nghiệm và các câu truy vấn bảng có khoá ngoài.",
      "ds": [
       {
        "vi": "Nhập tám bản nhạc vào bannhac, chọn idNhacsi trong danh sách thả xuống; đối chiếu với cột tên nhạc sĩ.",
        "en": "Enter the eight songs into bannhac, picking idNhacsi from the drop-down; check against the composer names."
       },
       {
        "vi": "Chạy chương trình thử vi phạm ràng buộc: a) mã 9, b) xoá Văn Cao, c) sửa mã 2 thành 20, d) xoá Phan Nhân, e) thêm lại Xa khơi; ghi kết quả.",
        "en": "Run the constraint tests: a) ID 9, b) delete Văn Cao, c) change 2 to 20, d) delete Phan Nhân, e) re-add Xa khơi; note results."
       },
       {
        "vi": "Chạy truy vấn bannhac theo idNhacsi và theo IN (1, 3); nhận xét vì sao kết quả chỉ có mã nhạc sĩ.",
        "en": "Run queries on bannhac by idNhacsi and IN (1, 3); note why only composer IDs appear."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Delete children before parents.",
     "Xoá dòng con trước dòng cha."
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
        "vi": "Thử nghiệm",
        "en": "Test"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thêm bài với idNhacsi = 9",
         "en": "Add a song with idNhacsi = 9"
        },
        {
         "vi": "lỗi 1452: không thêm được dòng con",
         "en": "error 1452: can't add the child row"
        }
       ],
       [
        {
         "vi": "Xoá Văn Cao (mã 2)",
         "en": "Delete Văn Cao (ID 2)"
        },
        {
         "vi": "lỗi 1451: bài 2 và 6 còn tham chiếu",
         "en": "error 1451: songs 2 and 6 still refer"
        }
       ],
       [
        {
         "vi": "Xoá Phan Nhân (mã 6)",
         "en": "Delete Phan Nhân (ID 6)"
        },
        {
         "vi": "xoá được",
         "en": "deleted"
        }
       ],
       [
        {
         "vi": "Thêm lại Xa khơi, mã 4",
         "en": "Re-add Xa khơi, ID 4"
        },
        {
         "vi": "lỗi 1062: trùng khoá UNIQUE",
         "en": "error 1062: UNIQUE duplicate"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each error protects the data.",
     "Mỗi lỗi là một lần dữ liệu được bảo vệ."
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
    "vi": "Điều hệ QTCSDL không kiểm tra được",
    "en": "What the DBMS cannot check"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hệ QTCSDL chỉ kiểm tra mã khoá ngoài có tồn tại. Nếu chọn nhầm Xa khơi sang mã 2 (Văn Cao) thay vì mã 4 (Nguyễn Tài Tuệ), máy vẫn nhận vì mã 2 có thật, nhưng dữ liệu đã sai.",
      "en": "The DBMS only checks that the foreign key exists. If Xa khơi is given ID 2 (Văn Cao) instead of 4 (Nguyễn Tài Tuệ), it is accepted because ID 2 exists, but the data is wrong."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Truy vấn",
        "en": "Query"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "SELECT * FROM bannhac WHERE idNhacsi = 2;",
         "en": "SELECT * FROM bannhac WHERE idNhacsi = 2;"
        },
        {
         "vi": "Trường ca sông Lô; Tiến về Hà Nội",
         "en": "Trường ca sông Lô; Tiến về Hà Nội"
        }
       ],
       [
        {
         "vi": "… WHERE idNhacsi IN (1, 3) ORDER BY tenBannhac;",
         "en": "… WHERE idNhacsi IN (1, 3) ORDER BY tenBannhac;"
        },
        {
         "vi": "Du kích sông Thao, Nhạc rừng, Tình ca, Việt Nam quê hương tôi",
         "en": "Du kích sông Thao, Nhạc rừng, Tình ca, Việt Nam quê hương tôi"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Machines check rules; people check meaning.",
     "Máy kiểm tra luật, người kiểm tra ý nghĩa."
    ]
   ],
   "meo": "Năng lực số: giữ tính toàn vẹn dữ liệu; tự kiểm tra dữ liệu nhập."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Cập nhật bảng có tham chiếu",
    "en": "Updating referenced tables"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khoá ngoài chỉ nhận giá trị đã có trong bảng tham chiếu; HeidiSQL hiện danh sách thả xuống để chọn.",
       "en": "A foreign key accepts only values in the referenced table; HeidiSQL shows a drop-down list."
      },
      {
       "vi": "RESTRICT không cho xoá hay sửa mã dòng cha khi còn dòng con tham chiếu; UNIQUE không cho thêm trùng; xoá theo thứ tự ngược thứ tự tạo.",
       "en": "RESTRICT blocks deleting or changing a parent ID with children; UNIQUE blocks duplicates; delete in reverse creation order."
      },
      {
       "vi": "Hệ QTCSDL chỉ kiểm tra mã có tồn tại, không biết mã có đúng ý người nhập; người nhập phải tự đối chiếu.",
       "en": "The DBMS checks only that an ID exists, not that it's the intended one; the person entering data must check."
      }
     ]
    }
   ],
   "giang": [
    [
     "Rules plus care give clean data.",
     "Luật cộng cẩn thận cho dữ liệu sạch."
    ]
   ],
   "lenh": [
    [
     "Say parent row and child row in English.",
     "Nói dòng cha, dòng con bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "integrity",
     "/ɪnˈteɡrəti/",
     "tính toàn vẹn"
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
    "vi": "Ví dụ: CSDL giải đấu",
    "en": "Example: the tournament database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm cầu thủ vào đội 9 không có: báo lỗi, không ghi.",
       "en": "Adding a player to missing team 9: refused."
      },
      {
       "vi": "Xoá đội 2 còn cầu thủ: báo lỗi; phải chuyển hoặc xoá cầu thủ trước.",
       "en": "Deleting team 2 with players: refused; move or delete them first."
      },
      {
       "vi": "Chọn nhầm đội 3 thay vì đội 4: máy vẫn nhận, nên phải đọc lại danh sách sau khi nhập.",
       "en": "Picking team 3 instead of 4: accepted, so reread the list after entering."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Reread what you entered.",
     "Đọc lại điều mình đã nhập."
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
      "vi": "Câu hỏi: nếu em chọn nhầm mã nhạc sĩ cho một bản nhạc thì sao? Chatbot trả lời: Không sao, khoá ngoài sẽ phát hiện em chọn nhầm người và báo lỗi ngay.",
      "en": "Question: what if I pick the wrong composer ID for a song? The chatbot says: Fine; the foreign key will notice the wrong person and raise an error at once."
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
        "vi": "Khoá ngoài chỉ kiểm tra mã có tồn tại; chọn nhầm sang một nhạc sĩ có thật thì không báo lỗi, dữ liệu vẫn sai.",
        "en": "A foreign key only checks that the ID exists; a wrong but real composer raises no error, and the data is wrong."
       },
       {
        "vi": "Đúng, khoá ngoài hiểu ý người nhập.",
        "en": "It's right; foreign keys know what you meant."
       },
       {
        "vi": "Sai vì khoá ngoài không có thật.",
        "en": "Wrong because foreign keys don't exist."
       },
       {
        "vi": "Sai vì phải xoá cả bảng.",
        "en": "Wrong because the table must be deleted."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu lưu ý sau bảng tám bản nhạc trên trang tự học.",
       "en": "Check the note after the eight songs on the self-study page."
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
       "vi": "Thêm lại bài Xa khơi với mã nhạc sĩ 4 báo lỗi gì?",
       "en": "Re-adding Xa khơi with composer 4 gives which error?"
      },
      "chon": [
       {
        "vi": "Trùng khoá UNIQUE (lỗi 1062).",
        "en": "UNIQUE duplicate (error 1062)."
       },
       {
        "vi": "Không thêm được dòng con (lỗi 1452).",
        "en": "Can't add child row (1452)."
       },
       {
        "vi": "Dòng cha còn tham chiếu (lỗi 1451).",
        "en": "Parent still referenced (1451)."
       },
       {
        "vi": "Không có lỗi.",
        "en": "No error."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cặp (tenBannhac, idNhacsi) đã có.",
       "en": "The pair (tenBannhac, idNhacsi) already exists."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 22 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 22 practice test with solutions on Góc Lý Tin."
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
    "vi": "Kiểm thử CSDL của CLB",
    "en": "Testing the club database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập dữ liệu vào các bảng có khoá ngoài của nhóm.",
       "en": "Enter data into your tables with foreign keys."
      },
      {
       "vi": "Thiết kế bốn thử nghiệm vi phạm ràng buộc và dự đoán kết quả trước khi chạy.",
       "en": "Design four constraint-breaking tests and predict results before running them."
      },
      {
       "vi": "Báo cáo kết quả bằng tiếng Anh.",
       "en": "Report the results in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: làm thế nào để giảm lỗi chọn nhầm mã khi nhập liệu?",
      "en": "Discuss: how can we reduce picking the wrong ID?"
     }
    }
   ],
   "giang": [
    [
     "Share your tests.",
     "Chia sẻ các thử nghiệm."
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
        "parent row",
        "dòng ở bảng cha (bảng được tham chiếu)"
       ],
       [
        "child row",
        "dòng ở bảng con (bảng có khoá ngoài)"
       ],
       [
        "integrity",
        "tính toàn vẹn"
       ],
       [
        "fail",
        "thất bại, không đạt"
       ],
       [
        "drop-down list",
        "danh sách thả xuống"
       ],
       [
        "duplicate",
        "bản trùng, trùng lặp"
       ],
       [
        "entry",
        "mục nhập, giá trị nhập"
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
       "vi": "Vì sao không thêm được bài có idNhacsi = 9?",
       "en": "Why can't a song with idNhacsi = 9 be added?"
      },
      {
       "vi": "Muốn xoá một nhạc sĩ còn bài hát thì làm gì trước?",
       "en": "What must you do before deleting a composer who has songs?"
      },
      {
       "vi": "Hệ QTCSDL có phát hiện chọn nhầm nhạc sĩ có thật không?",
       "en": "Does the DBMS catch a wrong but real composer?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: mã 9 chưa có trong nhacsi. Câu 3: không.",
      "en": "Answer to question 1: ID 9 isn't in nhacsi. Question 3: no."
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
      "vi": "Bài sau: thực hành truy xuất dữ liệu qua liên kết các bảng. Về nhà hoàn thành kiểm thử và làm đề tự luyện.",
      "en": "Next lesson: retrieving data by joining tables. At home, finish the tests and do the practice test."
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
