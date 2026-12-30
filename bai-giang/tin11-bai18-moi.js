/* Bài giảng song ngữ – Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: năm bước: xem xét bài toán, tạo lập bảng, tổ chức lại (tách bảng hạn chế dư thừa), các loại khoá, kiểu dữ liệu; bốn bảng nhacsi, casi, bannhac, banthuam; khoá cấm trùng lặp là cặp (tenBannhac, idNhacsi); khoá chính kiểu INT AUTO_INCREMENT, khoá ngoài cùng kiểu INT.
   Bài cũ tin11-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai18-moi",
 "tomTat": "../tin-hoc/tin11-bai18.html",
 "tieuDe": {
  "vi": "Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá (khung Góc Lý Tin)",
  "en": "Lesson 18. Practice: deciding table structures and key fields (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python (sqlite3).",
     "en": "Computers with Python (sqlite3)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 18 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên ba loại khoá. Lớp khá: Mức 3 – nhóm trình bày thiết kế CSDL của mình bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 18 in English. New classes: Level 1 – only the word list and the names of the three key types. Stronger classes: Level 3 – groups present their database design in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 18; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "redundancy",
     "am": "/rɪˈdʌndənsi/",
     "nghia": "sự dư thừa (dữ liệu)",
     "cau": "Writing Van Cao four times is redundancy."
    },
    {
     "tu": "consistent",
     "am": "/kənˈsɪstənt/",
     "nghia": "nhất quán",
     "cau": "Data stays consistent when each name is stored once."
    },
    {
     "tu": "primary key",
     "am": "/ˈpraɪməri kiː/",
     "nghia": "khoá chính",
     "cau": "idNhacsi is the primary key of nhacsi."
    },
    {
     "tu": "foreign key",
     "am": "/ˈfɒrən kiː/",
     "nghia": "khoá ngoài",
     "cau": "idNhacsi in bannhac is a foreign key."
    },
    {
     "tu": "reference",
     "am": "/ˈrefrəns/",
     "nghia": "tham chiếu",
     "cau": "A foreign key references the primary key of another table."
    },
    {
     "tu": "unique",
     "am": "/juˈniːk/",
     "nghia": "duy nhất, cấm trùng lặp",
     "cau": "The pair (title, composer) must be unique."
    },
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "The data type of tenNhacsi is VARCHAR(255)."
    },
    {
     "tu": "auto-increment",
     "am": "/ˌɔːtəʊ ˈɪŋkrəmənt/",
     "nghia": "tự động tăng",
     "cau": "With AUTO_INCREMENT, the DBMS numbers new rows 1, 2, 3…"
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu trúc bảng",
       "en": "Describing a table"
      },
      "mau": [
       "The table nhacsi has two fields: idNhacsi and tenNhacsi.",
       "idBannhac is an INT with AUTO_INCREMENT."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lí do",
       "en": "Giving reasons"
      },
      "mau": [
       "We split the table because composer names are repeated.",
       "tenNhacsi cannot be the primary key because two composers may have the same name."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả liên kết",
       "en": "Describing links"
      },
      "mau": [
       "idCasi in banthuam references idCasi in casi.",
       "Each song belongs to one composer."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc kết quả chương trình đếm dư thừa và chương trình kiểm tra khoá, khi trình bày thiết kế bảng của nhóm.",
     "en": "Ss use English when they read the output of the redundancy program and the key-check program, and when they present their group's table design."
    }
   },
   "c4": {
    "content": {
     "vi": "Năm bước thiết kế CSDL: xem xét bài toán, tạo lập bảng, tách bảng, xác định khoá, xác định kiểu dữ liệu; ba loại khoá; AUTO_INCREMENT.",
     "en": "Five design steps: study the problem, make a table, split tables, decide keys, decide data types; three kinds of key; AUTO_INCREMENT."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả bảng, giải thích lí do tách bảng và chọn khoá, mô tả liên kết.",
     "en": "Use the frames in b) to describe tables, explain why we split tables and choose keys, and describe links."
    },
    "cognition": {
     "vi": "Phân tích dư thừa; đánh giá trường nào làm được khoá; thiết kế CSDL cho bài toán mới.",
     "en": "Analyse redundancy; judge which fields can be keys; design a database for a new problem."
    },
    "culture": {
     "vi": "Trân trọng âm nhạc cách mạng Việt Nam qua dữ liệu ví dụ; cẩn thận, chính xác khi thiết kế dữ liệu.",
     "en": "Appreciate Vietnamese revolutionary songs through the sample data; be careful and accurate when designing data."
    }
   },
   "phieu": {
    "tomTat": [
     "Designing a database has five steps: study the problem, make a first table and choose a primary key, split the table to reduce redundancy, decide the keys, and decide the data types.",
     "Splitting the recordings list gives four tables: nhacsi(idNhacsi, tenNhacsi), casi(idCasi, tenCasi), bannhac(idBannhac, tenBannhac, idNhacsi) and banthuam(idBanthuam, idBannhac, idCasi).",
     "A primary key identifies each row; a foreign key references the primary key of another table; a unique key stops repeated values in a field or group of fields that is not the primary key.",
     "Primary keys use INT with AUTO_INCREMENT; foreign keys use INT without AUTO_INCREMENT; names use VARCHAR(255)."
    ],
    "viDu": {
     "de": "Why is the unique key of bannhac the pair (tenBannhac, idNhacsi) and not tenBannhac alone?",
     "buoc": [
      "Step 1 – Two different composers may write songs with the same title, so tenBannhac alone may repeat.",
      "Step 2 – One composer does not write two songs with the same title, so the pair must not repeat.",
      "Step 3 – UNIQUE (tenBannhac, idNhacsi) stops us entering the same song twice but still allows equal titles by different composers."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which field is a foreign key in banthuam?",
      "chon": [
       "idBanthuam",
       "idCasi",
       "tenCasi",
       "tenBannhac"
      ],
      "dung": 1,
      "dap": "B. idCasi (it references casi)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "redundancy",
        "dư thừa"
       ],
       [
        "consistent",
        "nhất quán"
       ],
       [
        "reference",
        "tham chiếu"
       ],
       [
        "unique",
        "cấm trùng lặp"
       ]
      ],
      "dap": "1 – dư thừa; 2 – nhất quán; 3 – tham chiếu; 4 – cấm trùng lặp."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "tenNhacsi is a good primary key for nhacsi.",
        "dung": false
       },
       {
        "en": "A foreign key should not use AUTO_INCREMENT.",
        "dung": true
       },
       {
        "en": "nhacsi must be created before bannhac.",
        "dung": true
       },
       {
        "en": "VARCHAR(255) holds text of exactly 255 characters.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "In the 10-row recordings list, Van Cao appears 4 times and each other composer twice. After splitting, each name is stored once. How many composer names do we store before and after?",
      "dap": "Before: 4 + 2 + 2 + 2 = 10 names; after: 4 names (one per composer)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why we add the field idBanthuam to the first table.",
      "dap": "None of the other fields has values that never repeat (a title, a composer or a singer can appear many times), so we need a number that is different for every recording to be the primary key."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 18; dữ liệu ví dụ theo bài giảng trên lớp."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Trình bày được năm bước xác định cấu trúc bảng.",
      "en": "Explains the five steps for deciding table structures."
     },
     {
      "vi": "Tách được bảng để hạn chế dư thừa; xác định đúng khoá chính, khoá ngoài, khoá cấm trùng lặp.",
      "en": "Splits tables to reduce redundancy; finds the primary, foreign and unique keys correctly."
     },
     {
      "vi": "Chọn được kiểu dữ liệu phù hợp cho từng trường.",
      "en": "Chooses a suitable data type for each field."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng because, references, belongs to để giải thích thiết kế.",
      "en": "Uses “because”, “references” and “belongs to” to explain a design."
     },
     {
      "vi": "Dùng đúng redundancy, primary key, foreign key, unique.",
      "en": "Uses redundancy, primary key, foreign key and unique correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết cấu trúc hai bảng tinh và huyen, chỉ rõ khoá.",
      "en": "Write the structure of tables tinh and huyen and mark the keys."
     },
     {
      "vi": "Vì sao không đặt AUTO_INCREMENT cho khoá ngoài?",
      "en": "Why don't we use AUTO_INCREMENT for a foreign key?"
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
     "vi": "Trang tin-hoc/tin11-bai18.html.",
     "en": "Page tin-hoc/tin11-bai18.html."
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
     "vi": "Kiến thức: xác định cấu trúc bảng và các trường khoá",
     "en": "Explain: designing tables and key fields"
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
    "vi": "Bài 18. Thực hành xác định cấu trúc bảng và các trường khoá",
    "en": "Lesson 18. Practice: deciding table structures and key fields"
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
      "vi": "Ban tổ chức có một danh sách dài các bàn thắng ghi lặp tên cầu thủ, tên đội → làm theo trang tự học: năm bước thiết kế CSDL website âm nhạc, chương trình cho thấy dư thừa gây phiền, tách thành bốn bảng, khoá chính, khoá ngoài, khoá cấm trùng lặp (UNIQUE), thử các khoá với SQLite, chọn kiểu dữ liệu → phản biện câu trả lời của AI rằng tên bản nhạc phải đặt UNIQUE",
      "en": "Organisers keep one long goals list repeating player and team names → follow the self-study page: five design steps for the music website, a program showing redundancy trouble, splitting into four tables, primary, foreign and UNIQUE keys, testing keys in SQLite, choosing types → question an AI saying song titles must be UNIQUE"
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
     "Good morning, class. Before a match, the coach draws the formation: who plays where, who links with whom. Today we draw the formation of a database.",
     "Chào cả lớp. Trước trận, huấn luyện viên vẽ sơ đồ chiến thuật: ai đá vị trí nào, ai phối hợp với ai. Hôm nay ta vẽ sơ đồ cho một CSDL."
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
     "redundancy",
     "/rɪˈdʌndənsi/",
     "sự dư thừa (dữ liệu)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai18.html. Tên bảng, tên trường viết không dấu, không khoảng trắng (nhacsi, tenNhacsi). Dữ liệu ví dụ là các bản thu âm trong SGK. Bài cũ (tin11-bai18) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện** các bước thiết kế: từ danh sách đến các bảng tách riêng.",
       "en": "**Carry out** the design steps: from one list to separate tables."
      },
      {
       "vi": "**Xác định** khoá chính, khoá ngoài, khoá cấm trùng lặp và kiểu dữ liệu từng trường.",
       "en": "**Identify** primary, foreign and UNIQUE keys and each field's type."
      },
      {
       "vi": "**Trình bày thiết kế bằng tiếng Việt và tiếng Anh**.",
       "en": "**Present the design in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện đặt khoá cấm trùng lặp sai.",
       "en": "**Judge an AI answer**: spot a wrong UNIQUE key."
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
         "vi": "Kiến thức song ngữ: xác định cấu trúc bảng và các trường khoá",
         "en": "Key ideas in two languages: designing tables and key fields"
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
         "vi": "Phân tích dữ liệu thực tế, tổ chức thành các bảng; thử khoá và ràng buộc trên CSDL SQLite trong trang.",
         "en": "Analyse real data and organise it into tables; test keys and constraints on an SQLite database in the page."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI gợi ý thiết kế bảng, rồi tự kiểm tra dư thừa và khoá.",
         "en": "Ask AI to suggest a table design, then check redundancy and keys yourself."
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
         "vi": "redundancy",
         "en": "redundancy"
        },
        {
         "vi": "/rɪˈdʌndənsi/",
         "en": "/rɪˈdʌndənsi/"
        },
        {
         "vi": "sự dư thừa (dữ liệu)",
         "en": "sự dư thừa (dữ liệu)"
        }
       ],
       [
        {
         "vi": "consistent",
         "en": "consistent"
        },
        {
         "vi": "/kənˈsɪstənt/",
         "en": "/kənˈsɪstənt/"
        },
        {
         "vi": "nhất quán",
         "en": "nhất quán"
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
         "vi": "reference",
         "en": "reference"
        },
        {
         "vi": "/ˈrefrəns/",
         "en": "/ˈrefrəns/"
        },
        {
         "vi": "tham chiếu",
         "en": "tham chiếu"
        }
       ],
       [
        {
         "vi": "unique",
         "en": "unique"
        },
        {
         "vi": "/juˈniːk/",
         "en": "/juˈniːk/"
        },
        {
         "vi": "duy nhất, cấm trùng lặp",
         "en": "duy nhất, cấm trùng lặp"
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
       ],
       [
        {
         "vi": "auto-increment",
         "en": "auto-increment"
        },
        {
         "vi": "/ˌɔːtəʊ ˈɪŋkrəmənt/",
         "en": "/ˌɔːtəʊ ˈɪŋkrəmənt/"
        },
        {
         "vi": "tự động tăng",
         "en": "tự động tăng"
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
     "redundancy",
     "/rɪˈdʌndənsi/",
     "sự dư thừa (dữ liệu)"
    ],
    [
     "consistent",
     "/kənˈsɪstənt/",
     "nhất quán"
    ],
    [
     "primary key",
     "/ˈpraɪməri kiː/",
     "khoá chính"
    ],
    [
     "foreign key",
     "/ˈfɒrən kiː/",
     "khoá ngoài"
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
    "vi": "Tình huống: một bảng thu âm dài",
    "en": "Problem: one long recordings list"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bảng banthuam ghi tên bản nhạc, tên nhạc sĩ, tên ca sĩ ở mỗi dòng. “Văn Cao” xuất hiện 4 lần. Có người sửa tên ở 3 dòng, quên dòng thứ tư.",
      "en": "The recordings list stores song, composer and singer names on every row. “Văn Cao” appears 4 times. Someone fixes 3 rows and forgets the fourth."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hậu quả là gì?",
       "en": "What is the result?"
      },
      "chon": [
       {
        "vi": "Dữ liệu không nhất quán: một người hai tên.",
        "en": "Inconsistent data: one person, two names."
       },
       {
        "vi": "Bảng bị xoá.",
        "en": "The table is deleted."
       },
       {
        "vi": "Không có hậu quả.",
        "en": "No effect."
       },
       {
        "vi": "Máy tính hỏng.",
        "en": "The computer breaks."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là tác hại của dư thừa dữ liệu.",
       "en": "That is the harm of redundancy."
      }
     }
    }
   ],
   "giang": [
    [
     "Write each fact once.",
     "Mỗi dữ kiện chỉ ghi một lần."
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
      "vi": "Bảng banthuam ban đầu không trường nào có giá trị không trùng. Cần làm gì?",
      "en": "No field in the original recordings table is unique. What do we do?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Thêm trường idBanthuam làm khoá chính",
       "en": "A. Add idBanthuam as the primary key"
      },
      {
       "vi": "B. Chọn tenCasi làm khoá chính",
       "en": "B. Make tenCasi the primary key"
      },
      {
       "vi": "C. Không cần khoá chính",
       "en": "C. No primary key needed"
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
       "vi": "Thực hành xác định cấu trúc bảng và các trường khoá – trang tự học Tin 11 Bài 18",
       "en": "Designing tables and key fields – Tin 11 Lesson 18 self-study page"
      },
      "url": "../tin-hoc/tin11-bai18.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu năm bước thiết kế, bảng thu âm ban đầu, bốn bảng sau khi tách, bảng các loại khoá và kiểu dữ liệu, hai chương trình Python.",
      "ds": [
       {
        "vi": "Đọc bảng 10 bản thu âm; chạy chương trình dư thừa và trả lời câu hỏi về “Văn Cao”.",
        "en": "Read the 10 recordings; run the redundancy program and answer the “Văn Cao” question."
       },
       {
        "vi": "Tách thành bốn bảng nhacsi, casi, bannhac, banthuam; đọc bản thu âm số 9 qua các mã.",
        "en": "Split into nhacsi, casi, bannhac, banthuam; read recording 9 through its IDs."
       },
       {
        "vi": "Chạy chương trình thử khoá với SQLite: nhập Tình ca;2, rồi một cặp đã có, rồi mã nhạc sĩ không có.",
        "en": "Run the SQLite key test: enter Tình ca;2, then an existing pair, then a missing composer ID."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Split, then link with keys.",
     "Tách bảng, rồi nối bằng khoá."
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
        "en": "Primary; foreign keys"
       }
      ],
      "hang": [
       [
        {
         "vi": "nhacsi",
         "en": "nhacsi"
        },
        {
         "vi": "idNhacsi; không có",
         "en": "idNhacsi; none"
        }
       ],
       [
        {
         "vi": "casi",
         "en": "casi"
        },
        {
         "vi": "idCasi; không có",
         "en": "idCasi; none"
        }
       ],
       [
        {
         "vi": "bannhac",
         "en": "bannhac"
        },
        {
         "vi": "idBannhac; idNhacsi",
         "en": "idBannhac; idNhacsi"
        }
       ],
       [
        {
         "vi": "banthuam",
         "en": "banthuam"
        },
        {
         "vi": "idBanthuam; idBannhac, idCasi",
         "en": "idBanthuam; idBannhac, idCasi"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Now “Văn Cao” is written only once.",
     "Giờ “Văn Cao” chỉ ghi một lần."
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
    "vi": "Ba loại khoá và kiểu dữ liệu",
    "en": "Three kinds of keys and types"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Loại khoá",
        "en": "Key"
       },
       {
        "vi": "Trong CSDL âm nhạc",
        "en": "In the music database"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khoá chính: không trùng, không trống",
         "en": "Primary: unique, not empty"
        },
        {
         "vi": "idNhacsi, idCasi, idBannhac, idBanthuam",
         "en": "idNhacsi, idCasi, idBannhac, idBanthuam"
        }
       ],
       [
        {
         "vi": "Khoá ngoài: tham chiếu khoá chính bảng khác",
         "en": "Foreign: refers to another primary key"
        },
        {
         "vi": "idNhacsi trong bannhac; idBannhac, idCasi trong banthuam",
         "en": "idNhacsi in bannhac; idBannhac, idCasi in banthuam"
        }
       ],
       [
        {
         "vi": "Khoá cấm trùng lặp (UNIQUE)",
         "en": "UNIQUE key"
        },
        {
         "vi": "cặp (tenBannhac, idNhacsi) của bannhac",
         "en": "the pair (tenBannhac, idNhacsi) in bannhac"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Khoá chính kiểu INT, AUTO_INCREMENT (tự tăng, không cần nhập); khoá ngoài kiểu INT, cùng kiểu với khoá chính được tham chiếu; tên dùng VARCHAR(255).",
      "en": "Primary keys are INT AUTO_INCREMENT (auto-numbered); foreign keys are INT, matching the referenced key; names are VARCHAR(255)."
     }
    }
   ],
   "giang": [
    [
     "A pair can be unique even if each part repeats.",
     "Cặp có thể không trùng dù từng phần lặp lại."
    ]
   ],
   "meo": "Năng lực số: thiết kế bảng hạn chế dư thừa; chọn khoá và kiểu dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thiết kế bảng và khoá",
    "en": "Designing tables and keys"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thiết kế CSDL theo năm bước: xem xét bài toán, tạo lập bảng, tổ chức lại (tách bảng hạn chế dư thừa), xác định các loại khoá, chọn kiểu dữ liệu.",
       "en": "Design in five steps: study the problem, make tables, reorganise (split to cut redundancy), set keys, choose types."
      },
      {
       "vi": "Khoá chính không trùng, không trống; khoá ngoài tham chiếu khoá chính bảng khác; khoá cấm trùng lặp (UNIQUE) ngăn trùng một trường hay một cặp trường.",
       "en": "Primary keys are unique and not empty; foreign keys refer to another table's primary key; UNIQUE stops duplicates of a field or a pair."
      },
      {
       "vi": "Khoá chính thường dùng INT AUTO_INCREMENT; khoá ngoài cùng kiểu với khoá được tham chiếu.",
       "en": "Primary keys are usually INT AUTO_INCREMENT; foreign keys match the type they refer to."
      }
     ]
    }
   ],
   "giang": [
    [
     "Good design prevents bad data.",
     "Thiết kế tốt ngăn dữ liệu xấu."
    ]
   ],
   "lenh": [
    [
     "Say unique and auto-increment in English.",
     "Nói cấm trùng lặp và tự tăng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "unique",
     "/juˈniːk/",
     "duy nhất, cấm trùng lặp"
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
    "vi": "Ví dụ: thiết kế CSDL bàn thắng",
    "en": "Example: designing a goals database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "doi(idDoi, tenDoi): khoá chính idDoi; tenDoi UNIQUE.",
       "en": "doi(idDoi, tenDoi): primary key idDoi; tenDoi UNIQUE."
      },
      {
       "vi": "cauthu(idCauthu, tenCauthu, soAo, idDoi): khoá ngoài idDoi; cặp (soAo, idDoi) UNIQUE vì một đội không có hai số áo trùng.",
       "en": "cauthu(idCauthu, tenCauthu, soAo, idDoi): foreign key idDoi; pair (soAo, idDoi) UNIQUE since a team can't repeat a shirt number."
      },
      {
       "vi": "banthang(idBanthang, idCauthu, phut): khoá ngoài idCauthu.",
       "en": "banthang(idBanthang, idCauthu, phut): foreign key idCauthu."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Same idea, new data.",
     "Cùng cách nghĩ, dữ liệu mới."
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
      "vi": "Câu hỏi: trong bảng bannhac, nên đặt UNIQUE cho trường nào? Chatbot trả lời: Đặt UNIQUE riêng cho tenBannhac, vì không thể có hai bản nhạc trùng tên trong cả CSDL.",
      "en": "Question: which field in bannhac should be UNIQUE? The chatbot says: Make tenBannhac UNIQUE on its own, since no two songs in the database can share a title."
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
        "vi": "Hai nhạc sĩ có thể đặt tên bài giống nhau, nên chỉ cặp (tenBannhac, idNhacsi) mới cấm trùng.",
        "en": "Two composers can use the same title, so only the pair (tenBannhac, idNhacsi) must be unique."
       },
       {
        "vi": "Đúng, tên bài luôn khác nhau.",
        "en": "It's right; titles are always different."
       },
       {
        "vi": "Sai vì không cần UNIQUE.",
        "en": "Wrong because UNIQUE isn't needed."
       },
       {
        "vi": "Sai vì phải đặt UNIQUE cho idNhacsi.",
        "en": "Wrong because idNhacsi must be UNIQUE."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng các loại khoá trên trang tự học.",
       "en": "Check the keys table on the self-study page."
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
       "vi": "Vì sao khoá ngoài idNhacsi của bannhac phải kiểu INT?",
       "en": "Why must bannhac's foreign key idNhacsi be INT?"
      },
      "chon": [
       {
        "vi": "Để cùng kiểu với khoá chính idNhacsi của nhacsi.",
        "en": "To match nhacsi's primary key idNhacsi."
       },
       {
        "vi": "Để tự tăng.",
        "en": "So it auto-increments."
       },
       {
        "vi": "Để chứa tên nhạc sĩ.",
        "en": "To hold names."
       },
       {
        "vi": "Vì INT ngắn hơn.",
        "en": "Because INT is shorter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khác kiểu thì không tạo được khoá ngoài.",
       "en": "Different types can't form a foreign key."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 18 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 18 practice test with solutions on Góc Lý Tin."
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
    "vi": "Thiết kế CSDL của CLB",
    "en": "Designing the club database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Áp dụng năm bước để thiết kế CSDL đội, cầu thủ, bàn thắng.",
       "en": "Use the five steps to design teams, players and goals."
      },
      {
       "vi": "Ghi rõ khoá chính, khoá ngoài, UNIQUE và kiểu dữ liệu từng trường.",
       "en": "Mark primary, foreign and UNIQUE keys and each field's type."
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
      "vi": "Thảo luận: khi nào nên dùng một cặp trường làm khoá cấm trùng lặp?",
      "en": "Discuss: when should a pair of fields be UNIQUE?"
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
        "redundancy",
        "sự dư thừa (dữ liệu)"
       ],
       [
        "consistent",
        "nhất quán"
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
        "reference",
        "tham chiếu"
       ],
       [
        "unique",
        "duy nhất, cấm trùng lặp"
       ],
       [
        "data type",
        "kiểu dữ liệu"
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
       "vi": "Kể năm bước thiết kế CSDL.",
       "en": "Name the five design steps."
      },
      {
       "vi": "Khoá cấm trùng lặp của bannhac là gì?",
       "en": "What is bannhac's UNIQUE key?"
      },
      {
       "vi": "Vì sao khoá chính hay dùng AUTO_INCREMENT?",
       "en": "Why do primary keys often use AUTO_INCREMENT?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: cặp (tenBannhac, idNhacsi). Câu 3: tự tăng, không cần nhập, luôn không trùng.",
      "en": "Answer to question 2: the pair (tenBannhac, idNhacsi). Question 3: it numbers itself and never repeats."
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
      "vi": "Bài sau: thực hành tạo lập CSDL và các bảng. Về nhà hoàn thiện thiết kế và làm đề tự luyện.",
      "en": "Next lesson: creating the database and tables. At home, finish the design and do the practice test."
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
