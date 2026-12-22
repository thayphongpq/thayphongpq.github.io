/* Bài giảng song ngữ – Bài 13. Cơ sở dữ liệu quan hệ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai13.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: CSDL quan hệ lưu dữ liệu dưới dạng các bảng có quan hệ với nhau; mỗi hàng là một bản ghi, mỗi cột là một trường; khoá là trường hay nhóm trường có giá trị không trùng, khoá chính thường có ít trường nhất; khoá ngoài là trường của bảng A là khoá chính của bảng B; Bản thu âm có khoá chính (Mid, Sid).
   Bài cũ tin11-bai13 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai13-moi",
 "tomTat": "../tin-hoc/tin11-bai13.html",
 "tieuDe": {
  "vi": "Bài 13. Cơ sở dữ liệu quan hệ (khung Góc Lý Tin)",
  "en": "Lesson 13. Relational databases (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; bảng CSDL âm nhạc trên trang tự học.",
     "en": "Computers with Python; the music database tables on the self-study page."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 13 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và chỉ ra bản ghi, trường trên bảng. Lớp khá: Mức 3 – nhóm giải thích bằng tiếng Anh khoá chính, khoá ngoài của CSDL học tập. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 13 in English. New classes: Level 1 – only the word list and pointing to records and fields. Stronger classes: Level 3 – groups explain the primary and foreign keys of a school database in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 13; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "model",
     "am": "/ˈmɒdl/",
     "nghia": "mô hình",
     "cau": "The relational model organises data into tables."
    },
    {
     "tu": "relational",
     "am": "/rɪˈleɪʃənl/",
     "nghia": "(thuộc) quan hệ",
     "cau": "MySQL is a relational DBMS."
    },
    {
     "tu": "record",
     "am": "/ˈrekɔːd/",
     "nghia": "bản ghi (một hàng)",
     "cau": "Each row of the table is a record."
    },
    {
     "tu": "field",
     "am": "/fiːld/",
     "nghia": "trường (một cột)",
     "cau": "The Composers table has two fields: Aid and name."
    },
    {
     "tu": "primary key",
     "am": "/ˈpraɪməri kiː/",
     "nghia": "khoá chính",
     "cau": "Mid is the primary key of the Songs table."
    },
    {
     "tu": "foreign key",
     "am": "/ˈfɒrən kiː/",
     "nghia": "khoá ngoài",
     "cau": "Aid is a foreign key in the Songs table."
    },
    {
     "tu": "join",
     "am": "/dʒɔɪn/",
     "nghia": "liên kết (ghép nối) dữ liệu",
     "cau": "We join two tables on the same key value."
    },
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "The data type of the Mark field is a decimal number."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "A relational database stores data in tables that are related to each other.",
       "A key is a field whose values are different in every record."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích",
       "en": "Explaining"
      },
      "mau": [
       "Mid is the primary key because every song has its own code.",
       "Song titles cannot be a key because two songs may have the same title."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ",
       "en": "Describing links"
      },
      "mau": [
       "The Songs table is linked to the Composers table through Aid.",
       "Aid in the Songs table refers to the Composers table."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc kết quả chương trình tra cứu, liên kết bảng và kiểm tra khoá ngoài, và khi giải thích lựa chọn khoá chính cho CSDL học tập.",
     "en": "Ss use English when they read the output of programs that look up, join tables and check foreign keys, and when they explain primary key choices for a school database."
    }
   },
   "c4": {
    "content": {
     "vi": "Mô hình và CSDL quan hệ; bản ghi, trường; khoá, khoá chính, khoá ngoài; liên kết dữ liệu; kiểu dữ liệu của trường.",
     "en": "The relational model and relational databases; records and fields; keys, primary keys, foreign keys; joining data; field data types."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để định nghĩa, giải thích lựa chọn khoá, mô tả quan hệ giữa các bảng.",
     "en": "Use the frames in b) to define, explain key choices and describe how tables are linked."
    },
    "cognition": {
     "vi": "Phân tích bảng để tìm khoá; giải thích vì sao không lưu sẵn bảng liên kết; thiết kế khoá cho CSDL học tập, thi tốt nghiệp.",
     "en": "Analyse tables to find keys; explain why joined tables are not stored; design keys for school and exam databases."
    },
    "culture": {
     "vi": "Trân trọng các ca khúc Việt Nam trong CSDL ví dụ; hiểu số CCCD là thông tin cá nhân cần bảo mật.",
     "en": "Value the Vietnamese songs in the example; understand that ID card numbers are personal data to protect."
    }
   },
   "phieu": {
    "tomTat": [
     "A relational database stores data in tables that are related to each other. The model was proposed by Edgar F. Codd in the 1970s.",
     "Each row of a table is a record (one object); each column is a field (one property).",
     "A key is a field or group of fields whose values are never repeated; the primary key is the key we choose, usually the one with the fewest fields.",
     "A foreign key of table A is the primary key of table B; with it we can join the two tables. Each field has a data type, which saves space and stops wrong data."
    ],
    "viDu": {
     "de": "In the Recordings table (Mid, Sid), Mid 0001 and Sid TK each appear more than once. What is the primary key?",
     "buoc": [
      "Step 1 – Mid alone is not a key: 0001 appears twice.",
      "Step 2 – Sid alone is not a key: TK appears twice.",
      "Step 3 – The pair (Mid, Sid) is never repeated, so the primary key is (Mid, Sid)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which field is the best primary key for a Students table?",
      "chon": [
       "Full name",
       "Date of birth",
       "Student number",
       "Address"
      ],
      "dung": 2,
      "dap": "C. Student number (names can be the same)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "record",
        "bản ghi"
       ],
       [
        "field",
        "trường"
       ],
       [
        "primary key",
        "khoá chính"
       ],
       [
        "foreign key",
        "khoá ngoài"
       ]
      ],
      "dap": "1 – bản ghi; 2 – trường; 3 – khoá chính; 4 – khoá ngoài."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Each row of a table is a field.",
        "dung": false
       },
       {
        "en": "A table can have more than one key.",
        "dung": true
       },
       {
        "en": "A foreign key value must exist in the table it refers to.",
        "dung": true
       },
       {
        "en": "We should store the joined table to save time.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "The Songs table has 6 records, and composer Van Cao wrote 2 of them. If we stored the joined table, how many times would his name be stored? How many times in the Composers table?",
      "dap": "2 times in the joined table; only 1 time in the Composers table."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why we choose data types for fields.",
      "dap": "Data types save storage space and stop wrong data, for example letters in a mark field or 31/02 as a date."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 13."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm CSDL quan hệ.",
      "en": "States what a relational database is."
     },
     {
      "vi": "Chỉ ra được bản ghi, trường, khoá chính, khoá ngoài trong bảng cho trước.",
      "en": "Points out records, fields, primary keys and foreign keys in given tables."
     },
     {
      "vi": "Giải thích được liên kết dữ liệu và vai trò của kiểu dữ liệu.",
      "en": "Explains joins and why data types matter."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng record, field, primary key, foreign key, join.",
      "en": "Uses record, field, primary key, foreign key and join correctly."
     },
     {
      "vi": "Giải thích với because / cannot … because.",
      "en": "Explains with because / cannot … because."
     }
    ],
    "exit": [
     {
      "vi": "Viết khoá chính của bảng Bản thu âm và giải thích bằng tiếng Anh.",
      "en": "Write the primary key of the Recordings table and explain it in English."
     },
     {
      "vi": "Nêu một khoá ngoài trong CSDL âm nhạc.",
      "en": "Name one foreign key in the music database."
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
     "vi": "Trang tin-hoc/tin11-bai13.html.",
     "en": "Page tin-hoc/tin11-bai13.html."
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
     "vi": "Kiến thức: cơ sở dữ liệu quan hệ",
     "en": "Explain: relational databases"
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
    "vi": "Bài 13. Cơ sở dữ liệu quan hệ",
    "en": "Lesson 13. Relational databases"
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
      "vi": "CSDL của giải bóng đá cần nối đội, cầu thủ và bàn thắng mà không lặp tên → làm theo trang tự học: CSDL âm nhạc (nhạc sĩ, ca sĩ, bản nhạc, bản thu âm), tra cứu qua nhiều bảng và kiểm tra khoá ngoài bằng Python → bản ghi, trường, khoá, khoá chính, khoá ngoài, kiểu dữ liệu → phản biện câu trả lời của AI rằng tên bản nhạc làm khoá chính được",
      "en": "The tournament database must link teams, players and goals without repeating names → follow the self-study page: the music database (composers, singers, songs, recordings), multi-table lookup and foreign-key checks in Python → records, fields, keys, primary and foreign keys, data types → question an AI saying a song title can be the primary key"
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
     "Good morning, class. Every player has a unique shirt number in a team, so the referee never confuses two players. Databases need unique keys too. Today we learn how.",
     "Chào cả lớp. Mỗi cầu thủ trong đội có một số áo riêng nên trọng tài không nhầm hai người. CSDL cũng cần khoá không trùng. Hôm nay ta tìm hiểu cách làm."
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
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai13.html. Ví dụ CSDL âm nhạc lấy theo SGK (Đỗ Nhuận, Văn Cao, Hoàng Việt, Nguyễn Tài Tuệ…). Mô hình quan hệ do Edgar Frank Codd đề xuất từ những năm 1970. Bài cũ (tin11-bai13) vẫn giữ để so sánh."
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
       "vi": "**Trình bày** khái niệm mô hình dữ liệu quan hệ, CSDL quan hệ, bản ghi, trường.",
       "en": "**Present** the relational model, relational databases, records and fields."
      },
      {
       "vi": "**Xác định** khoá, khoá chính, khoá ngoài và kiểu dữ liệu của các trường trong ví dụ.",
       "en": "**Identify** keys, primary keys, foreign keys and field data types in examples."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao cần khoá.",
       "en": "**Explain in Vietnamese and in English** why keys are needed."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện gợi ý khoá chính sai.",
       "en": "**Judge an AI answer**: spot a wrong primary key suggestion."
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
         "vi": "Kiến thức song ngữ: cơ sở dữ liệu quan hệ",
         "en": "Key ideas in two languages: relational databases"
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
         "vi": "Đọc dữ liệu qua nhiều bảng; tìm khoá; liên kết bảng và kiểm tra khoá ngoài bằng chương trình; chọn kiểu dữ liệu phù hợp.",
         "en": "Read data across tables; find keys; join tables and check foreign keys with programs; choose suitable data types."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI có thể gợi ý thiết kế bảng và khoá, nhưng người thiết kế phải kiểm tra khoá có thật sự không trùng.",
         "en": "Know that AI can suggest tables and keys, but designers must check that the keys are really unique."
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
         "vi": "model",
         "en": "model"
        },
        {
         "vi": "/ˈmɒdl/",
         "en": "/ˈmɒdl/"
        },
        {
         "vi": "mô hình",
         "en": "mô hình"
        }
       ],
       [
        {
         "vi": "relational",
         "en": "relational"
        },
        {
         "vi": "/rɪˈleɪʃənl/",
         "en": "/rɪˈleɪʃənl/"
        },
        {
         "vi": "(thuộc) quan hệ",
         "en": "(thuộc) quan hệ"
        }
       ],
       [
        {
         "vi": "record",
         "en": "record"
        },
        {
         "vi": "/ˈrekɔːd/",
         "en": "/ˈrekɔːd/"
        },
        {
         "vi": "bản ghi (một hàng)",
         "en": "bản ghi (một hàng)"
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
         "vi": "trường (một cột)",
         "en": "trường (một cột)"
        }
       ],
       [
        {
         "vi": "primary key",
         "en": "primary key"
        },
        {
         "vi": "/ˈpraɪməri kiː/",
         "en": "/ˈpraɪməri kiː/"
        },
        {
         "vi": "khoá chính",
         "en": "khoá chính"
        }
       ],
       [
        {
         "vi": "foreign key",
         "en": "foreign key"
        },
        {
         "vi": "/ˈfɒrən kiː/",
         "en": "/ˈfɒrən kiː/"
        },
        {
         "vi": "khoá ngoài",
         "en": "khoá ngoài"
        }
       ],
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
         "vi": "liên kết (ghép nối) dữ liệu",
         "en": "liên kết (ghép nối) dữ liệu"
        }
       ],
       [
        {
         "vi": "data type",
         "en": "data type"
        },
        {
         "vi": "/ˈdeɪtə taɪp/",
         "en": "/ˈdeɪtə taɪp/"
        },
        {
         "vi": "kiểu dữ liệu",
         "en": "kiểu dữ liệu"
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
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "relational",
     "/rɪˈleɪʃənl/",
     "(thuộc) quan hệ"
    ],
    [
     "record",
     "/ˈrekɔːd/",
     "bản ghi (một hàng)"
    ],
    [
     "field",
     "/fiːld/",
     "trường (một cột)"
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
    "vi": "Tình huống: bảng bàn thắng của giải",
    "en": "Problem: the tournament goals table"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bảng bàn thắng ghi đầy đủ họ tên cầu thủ, tên đội, tên trường ở mỗi dòng. Một cầu thủ ghi 6 bàn thì tên trường bị chép 6 lần; một lần gõ sai là bảng xếp hạng sai.",
      "en": "The goals table repeats the player's full name, team and school on every row. A player with 6 goals has the school typed 6 times; one typo spoils the standings."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách tổ chức nào tốt hơn?",
       "en": "Which organisation is better?"
      },
      "chon": [
       {
        "vi": "Tách thành bảng Cầu thủ và bảng Bàn thắng, nối bằng mã cầu thủ.",
        "en": "Split into Players and Goals tables linked by a player ID."
       },
       {
        "vi": "Ghi tất cả vào một bảng thật dài.",
        "en": "Put everything in one long table."
       },
       {
        "vi": "Ghi vào sổ giấy.",
        "en": "Use a paper notebook."
       },
       {
        "vi": "Mỗi trận một tệp riêng.",
        "en": "One file per match."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các bảng có quan hệ qua mã chung.",
       "en": "Tables relate through a shared ID."
      }
     }
    }
   ],
   "giang": [
    [
     "Split the data, link the tables.",
     "Tách dữ liệu, nối các bảng."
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
      "vi": "Trong bảng Bản thu âm, cột Mid và cột Sid đều lặp. Khoá chính là gì?",
      "en": "In Recordings, both Mid and Sid repeat. What is the primary key?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Cặp (Mid, Sid)",
       "en": "A. The pair (Mid, Sid)"
      },
      {
       "vi": "B. Mid",
       "en": "B. Mid"
      },
      {
       "vi": "C. Sid",
       "en": "C. Sid"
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
       "vi": "Cơ sở dữ liệu quan hệ – trang tự học Tin 11 Bài 13",
       "en": "Relational databases – Tin 11 Lesson 13 self-study page"
      },
      "url": "../tin-hoc/tin11-bai13.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng CSDL âm nhạc, hai chương trình Python (tra cứu nhiều bảng; liên kết và kiểm tra khoá ngoài), bảng kiểu dữ liệu.",
      "ds": [
       {
        "vi": "Đọc bốn bảng CSDL âm nhạc; chạy chương trình tra cứu: từ tên bản nhạc tìm ra nhạc sĩ và ca sĩ.",
        "en": "Read the four music tables; run the lookup: from a song title find its composer and singers."
       },
       {
        "vi": "Xác định khoá chính từng bảng; giải thích vì sao TenBN và Aid không làm khoá của bảng Bản nhạc.",
        "en": "Find each table's primary key; explain why TenBN and Aid can't key Songs."
       },
       {
        "vi": "Chạy chương trình liên kết; thử thêm bản nhạc có Aid = 9 và xem khoá ngoài từ chối.",
        "en": "Run the join program; try a song with Aid = 9 and see the foreign key reject it."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "A foreign key must point to a real row.",
     "Khoá ngoài phải trỏ tới một hàng có thật."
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
        "vi": "Bảng",
        "en": "Table"
       },
       {
        "vi": "Khoá chính; khoá ngoài",
        "en": "Primary key; foreign keys"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhạc sĩ",
         "en": "Composers"
        },
        {
         "vi": "Aid; không có",
         "en": "Aid; none"
        }
       ],
       [
        {
         "vi": "Ca sĩ",
         "en": "Singers"
        },
        {
         "vi": "Sid; không có",
         "en": "Sid; none"
        }
       ],
       [
        {
         "vi": "Bản nhạc",
         "en": "Songs"
        },
        {
         "vi": "Mid; Aid",
         "en": "Mid; Aid"
        }
       ],
       [
        {
         "vi": "Bản thu âm",
         "en": "Recordings"
        },
        {
         "vi": "(Mid, Sid); Mid và Sid",
         "en": "(Mid, Sid); Mid and Sid"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Keys connect the tables.",
     "Khoá nối các bảng với nhau."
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
    "vi": "Bản ghi, trường, khoá, kiểu dữ liệu",
    "en": "Records, fields, keys, data types"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Khái niệm",
        "en": "Term"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bản ghi (hàng)",
         "en": "Record (row)"
        },
        {
         "vi": "thông tin về một đối tượng",
         "en": "data about one object"
        }
       ],
       [
        {
         "vi": "Trường (cột)",
         "en": "Field (column)"
        },
        {
         "vi": "một thuộc tính",
         "en": "one attribute"
        }
       ],
       [
        {
         "vi": "Khoá chính",
         "en": "Primary key"
        },
        {
         "vi": "không trùng, xác định duy nhất một bản ghi",
         "en": "unique, identifies one record"
        }
       ],
       [
        {
         "vi": "Khoá ngoài",
         "en": "Foreign key"
        },
        {
         "vi": "trường là khoá chính của bảng khác",
         "en": "a field that is another table's primary key"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mỗi trường có kiểu dữ liệu: số nguyên, xâu kí tự có độ dài tối đa, logic, ngày tháng năm, số thập phân. Kiểu dữ liệu giúp hạn chế lãng phí dung lượng và kiểm soát tính đúng (không nhận chữ trong trường Điểm, không nhận ngày 31/02).",
      "en": "Each field has a type: integer, string with a maximum length, Boolean, date, decimal. Types save space and keep data valid (no letters in Marks, no 31 February)."
     }
    }
   ],
   "giang": [
    [
     "Right type, right data.",
     "Đúng kiểu, đúng dữ liệu."
    ]
   ],
   "meo": "Năng lực số: xác định khoá; liên kết bảng; chọn kiểu dữ liệu phù hợp."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "CSDL quan hệ",
    "en": "Relational databases"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Mô hình dữ liệu quan hệ tổ chức dữ liệu thành các bảng có quan hệ với nhau; CSDL quan hệ lưu dữ liệu theo mô hình này, quản trị bằng hệ QTCSDL quan hệ (MySQL, SQL Server, Oracle…).",
       "en": "The relational model organises data in related tables; relational databases use it and are run by relational DBMSs (MySQL, SQL Server, Oracle…)."
      },
      {
       "vi": "Mỗi hàng là một bản ghi, mỗi cột là một trường; khoá chính không trùng, thường ít trường nhất; khoá ngoài là khoá chính của bảng khác.",
       "en": "Each row is a record, each column a field; the primary key is unique, usually with the fewest fields; a foreign key is another table's primary key."
      },
      {
       "vi": "Giá trị khoá ngoài phải có trong bảng được tham chiếu; bảng liên kết chỉ tạo ra khi cần truy xuất để tránh dư thừa.",
       "en": "Foreign key values must exist in the referenced table; joined tables are built only when needed to avoid redundancy."
      }
     ]
    }
   ],
   "giang": [
    [
     "Unique keys, linked tables.",
     "Khoá không trùng, bảng nối nhau."
    ]
   ],
   "lenh": [
    [
     "Say primary key and foreign key in English.",
     "Nói khoá chính, khoá ngoài bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "primary key",
     "/ˈpraɪməri kiː/",
     "khoá chính"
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
    "vi": "Ví dụ: CSDL giải bóng đá",
    "en": "Example: a tournament database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bảng Đội(MaDoi, TenDoi, Truong): khoá chính MaDoi.",
       "en": "Teams(TeamID, TeamName, School): primary key TeamID."
      },
      {
       "vi": "Bảng Cầu thủ(MaCT, HoTen, SoAo, MaDoi): khoá chính MaCT; MaDoi là khoá ngoài nối với bảng Đội.",
       "en": "Players(PlayerID, Name, ShirtNo, TeamID): primary key PlayerID; TeamID is a foreign key to Teams."
      },
      {
       "vi": "Bảng Bàn thắng(MaTran, MaCT, Phut): khoá chính (MaTran, MaCT, Phut); MaCT là khoá ngoài.",
       "en": "Goals(MatchID, PlayerID, Minute): primary key (MatchID, PlayerID, Minute); PlayerID is a foreign key."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Design the keys before the data.",
     "Thiết kế khoá trước khi nhập dữ liệu."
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
      "vi": "Câu hỏi: trong bảng Bản nhạc, chọn trường nào làm khoá chính? Chatbot trả lời: Chọn TenBN (tên bản nhạc), vì tên bài hát thì không bao giờ trùng, lại dễ nhớ hơn mã Mid.",
      "en": "Question: which field should be the primary key of Songs? The chatbot says: TenBN (the title), because song titles never repeat and are easier to remember than Mid."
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
        "vi": "Hai bản nhạc có thể trùng tên nên TenBN không là khoá; Mid được đặt để không trùng nên là khoá chính.",
        "en": "Two songs can share a title, so TenBN isn't a key; Mid is designed to be unique, so it is the primary key."
       },
       {
        "vi": "Đúng, tên bài hát luôn khác nhau.",
        "en": "It's right; titles are always different."
       },
       {
        "vi": "Sai vì phải chọn Aid.",
        "en": "Wrong because Aid must be chosen."
       },
       {
        "vi": "Sai vì bảng không cần khoá chính.",
        "en": "Wrong because tables need no primary key."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục Khoá và khoá chính trên trang tự học.",
       "en": "Check the Keys section on the self-study page."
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
       "vi": "Trong bảng Bản nhạc, Aid là gì?",
       "en": "In Songs, what is Aid?"
      },
      "chon": [
       {
        "vi": "Khoá ngoài, tham chiếu khoá chính của bảng Nhạc sĩ.",
        "en": "A foreign key referring to Composers' primary key."
       },
       {
        "vi": "Khoá chính của bảng Bản nhạc.",
        "en": "Songs' primary key."
       },
       {
        "vi": "Một bản ghi.",
        "en": "A record."
       },
       {
        "vi": "Kiểu dữ liệu.",
        "en": "A data type."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Aid lặp trong bảng Bản nhạc nên không là khoá của bảng này.",
       "en": "Aid repeats in Songs, so it isn't its key."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 13 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 13 practice test with solutions on Góc Lý Tin."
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
    "vi": "Thiết kế bảng cho giải đấu",
    "en": "Designing tables for the tournament"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hoàn thiện ba bảng Đội, Cầu thủ, Bàn thắng: tên trường, kiểu dữ liệu, khoá chính, khoá ngoài.",
       "en": "Complete Teams, Players and Goals: fields, types, primary and foreign keys."
      },
      {
       "vi": "Nhập vài bản ghi mẫu và chỉ ra một bản ghi vi phạm khoá ngoài.",
       "en": "Enter a few sample records and show one that breaks a foreign key."
      },
      {
       "vi": "Trình bày thiết kế bằng tiếng Anh.",
       "en": "Present the design in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không lưu cố định bảng đã liên kết?",
      "en": "Discuss: why not store the joined table permanently?"
     }
    }
   ],
   "giang": [
    [
     "Share your design.",
     "Chia sẻ thiết kế."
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
        "model",
        "mô hình"
       ],
       [
        "relational",
        "(thuộc) quan hệ"
       ],
       [
        "record",
        "bản ghi (một hàng)"
       ],
       [
        "field",
        "trường (một cột)"
       ],
       [
        "primary key",
        "khoá chính"
       ],
       [
        "foreign key",
        "khoá ngoài"
       ],
       [
        "join",
        "liên kết (ghép nối) dữ liệu"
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
       "vi": "Bản ghi và trường là gì?",
       "en": "What are records and fields?"
      },
      {
       "vi": "Khoá chính khác khoá ngoài thế nào?",
       "en": "How do primary and foreign keys differ?"
      },
      {
       "vi": "Vì sao cần chọn kiểu dữ liệu cho trường?",
       "en": "Why choose data types for fields?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: khoá chính xác định duy nhất bản ghi trong bảng; khoá ngoài là khoá chính của bảng khác, dùng để nối bảng.",
      "en": "Answer to question 2: a primary key identifies a record in its table; a foreign key is another table's primary key used to link tables."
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
      "vi": "Bài sau: SQL, ngôn ngữ truy vấn có cấu trúc. Về nhà hoàn thiện thiết kế bảng và làm đề tự luyện.",
      "en": "Next lesson: SQL, the structured query language. At home, finish the table design and do the practice test."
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
