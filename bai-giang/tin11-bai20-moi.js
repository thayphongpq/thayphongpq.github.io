/* Bài giảng song ngữ – Bài 20. Thực hành tạo lập các bảng có khoá ngoài – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai20.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: khai báo khoá ngoài cần biết trường nào là khoá ngoài, tham chiếu tới bảng nào, trường nào; hai trường cùng kiểu, bảng tham chiếu phải có sẵn; thứ tự tạo: nhacsi, casi → bannhac → banthuam; CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi) ON UPDATE RESTRICT ON DELETE RESTRICT; không đặt AUTO_INCREMENT cho khoá ngoài.
   Bài cũ tin11-bai20 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai20-moi",
 "tomTat": "../tin-hoc/tin11-bai20.html",
 "tieuDe": {
  "vi": "Bài 20. Thực hành tạo lập các bảng có khoá ngoài (khung Góc Lý Tin)",
  "en": "Lesson 20. Practice: creating tables with foreign keys (Góc Lý Tin format)"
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên thẻ và cột tiếng Anh trên HeidiSQL, một phần Worksheet 20. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên ba cột của thẻ Foreign keys. Lớp khá: Mức 3 – HS đọc to câu CREATE TABLE và giải thích bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the English tab and column names in HeidiSQL and part of Worksheet 20. New classes: Level 1 – only the word list and the three column names on the Foreign keys tab. Stronger classes: Level 3 – Ss read CREATE TABLE aloud and explain it in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 20 và giao diện HeidiSQL; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "foreign key",
     "am": "/ˈfɒrən kiː/",
     "nghia": "khoá ngoài",
     "cau": "idNhacsi is a foreign key in bannhac."
    },
    {
     "tu": "reference table",
     "am": "/ˈrefrəns ˈteɪbl/",
     "nghia": "bảng tham chiếu",
     "cau": "The reference table of idNhacsi is nhacsi."
    },
    {
     "tu": "constraint",
     "am": "/kənˈstreɪnt/",
     "nghia": "ràng buộc",
     "cau": "FK_nhacsi is the name of the constraint."
    },
    {
     "tu": "restrict",
     "am": "/rɪˈstrɪkt/",
     "nghia": "ngăn chặn, hạn chế",
     "cau": "RESTRICT stops us deleting a composer who still has songs."
    },
    {
     "tu": "match",
     "am": "/mætʃ/",
     "nghia": "khớp, trùng khớp",
     "cau": "The foreign key type must match the referenced type."
    },
    {
     "tu": "order",
     "am": "/ˈɔːdə/",
     "nghia": "thứ tự",
     "cau": "The order is nhacsi, casi, bannhac, banthuam."
    },
    {
     "tu": "link",
     "am": "/lɪŋk/",
     "nghia": "liên kết",
     "cau": "A foreign key links two tables."
    },
    {
     "tu": "delete",
     "am": "/dɪˈliːt/",
     "nghia": "xoá",
     "cau": "We cannot delete composer 2 because songs refer to him."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả khoá ngoài",
       "en": "Describing a foreign key"
      },
      "mau": [
       "idNhacsi in bannhac references idNhacsi in nhacsi.",
       "banthuam has two foreign keys."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu thứ tự và lí do",
       "en": "Giving an order and a reason"
      },
      "mau": [
       "We must create nhacsi before bannhac because bannhac refers to it.",
       "The referenced table must exist first."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thao tác",
       "en": "Describing steps"
      },
      "mau": [
       "On the Foreign keys tab, click Add.",
       "In Reference table, choose nhacsi."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc kết quả hai chương trình mô phỏng (thứ tự tạo bảng, RESTRICT) và khi trình bày bảng banthuam, huyen.",
     "en": "Ss use English when they read the output of the two simulations (table order, RESTRICT) and present the tables banthuam and huyen."
    }
   },
   "c4": {
    "content": {
     "vi": "Thứ tự tạo bảng; khai báo khoá chính, UNIQUE cho cặp trường, khoá ngoài ở thẻ Foreign keys; cùng kiểu dữ liệu; RESTRICT.",
     "en": "The order of creating tables; declaring the primary key, UNIQUE on a pair of fields and foreign keys on the Foreign keys tab; matching types; RESTRICT."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả khoá ngoài, nêu thứ tự và mô tả thao tác.",
     "en": "Use the frames in b) to describe foreign keys, give the order and describe steps."
    },
    "cognition": {
     "vi": "Suy luận thứ tự tạo bảng từ các quan hệ tham chiếu; dự đoán tác dụng của RESTRICT; phát hiện lỗi khai báo.",
     "en": "Work out the order from the references; predict what RESTRICT does; find mistakes in declarations."
    },
    "culture": {
     "vi": "Âm nhạc Việt Nam trong dữ liệu ví dụ; cập nhật thực tế chính quyền địa phương hai cấp.",
     "en": "Vietnamese music in the sample data; the real change to two levels of local government."
    }
   },
   "phieu": {
    "tomTat": [
     "A table with a foreign key can only be created after the table it references, so the order is nhacsi, casi, then bannhac, then banthuam.",
     "A foreign key field must have the same data type as the referenced field (INT here) and must not use AUTO_INCREMENT.",
     "In HeidiSQL, PRIMARY and UNIQUE keys use Create new index; a foreign key is declared on the Foreign keys tab with Columns, Reference table and Foreign columns.",
     "The default RESTRICT stops us changing or deleting a row that other rows still reference."
    ],
    "viDu": {
     "de": "Declare the foreign key of bannhac on the Foreign keys tab.",
     "buoc": [
      "Step 1 – Open the Foreign keys tab and click Add.",
      "Step 2 – Columns: idNhacsi; Reference table: nhacsi; Foreign columns: idNhacsi.",
      "Step 3 – Leave On UPDATE and On DELETE as RESTRICT, then click Save."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which table must exist before banthuam?",
      "chon": [
       "Only nhacsi",
       "bannhac and casi",
       "Only banthuam",
       "No table"
      ],
      "dung": 1,
      "dap": "B. bannhac and casi (its two foreign keys reference them)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "constraint",
        "ràng buộc"
       ],
       [
        "restrict",
        "ngăn chặn"
       ],
       [
        "match",
        "khớp"
       ],
       [
        "link",
        "liên kết"
       ]
      ],
      "dap": "1 – ràng buộc; 2 – ngăn chặn; 3 – khớp; 4 – liên kết."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "idNhacsi in bannhac can be VARCHAR while idNhacsi in nhacsi is INT.",
        "dung": false
       },
       {
        "en": "A foreign key should not use AUTO_INCREMENT.",
        "dung": true
       },
       {
        "en": "Columns lists fields of the reference table.",
        "dung": false
       },
       {
        "en": "banthuam has two foreign keys.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "In the sample data, how many songs in bannhac reference composer 2 (Van Cao)?",
      "dap": "Two songs: Truong ca song Lo (2) and Tien ve Ha Noi (6)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the unique key of bannhac is the pair (tenBannhac, idNhacsi).",
      "dap": "Two composers may write songs with the same title, but one composer has no two songs with the same title, so only the pair must not repeat."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 20; dữ liệu ví dụ theo bài giảng trên lớp."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng thứ tự tạo bảng và lí do.",
      "en": "States the right order of tables and the reason."
     },
     {
      "vi": "Tạo được bảng bannhac với khoá chính, UNIQUE cho cặp trường và khoá ngoài.",
      "en": "Creates bannhac with the primary key, UNIQUE on a pair and the foreign key."
     },
     {
      "vi": "Tạo được bảng banthuam có hai khoá ngoài.",
      "en": "Creates banthuam with two foreign keys."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng references, before, because để giải thích.",
      "en": "Uses references, before and because to explain."
     },
     {
      "vi": "Dùng đúng foreign key, reference table, constraint, restrict.",
      "en": "Uses foreign key, reference table, constraint and restrict correctly."
     }
    ],
    "exit": [
     {
      "vi": "Ghi ba giá trị Columns, Reference table, Foreign columns cho khoá ngoài idCasi của banthuam.",
      "en": "Write Columns, Reference table and Foreign columns for the foreign key idCasi of banthuam."
     },
     {
      "vi": "Vì sao idNhacsi của bannhac phải là INT?",
      "en": "Why must idNhacsi in bannhac be INT?"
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
     "vi": "Trang tin-hoc/tin11-bai20.html.",
     "en": "Page tin-hoc/tin11-bai20.html."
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
     "vi": "Kiến thức: tạo lập các bảng có khoá ngoài",
     "en": "Explain: creating tables with foreign keys"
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
    "vi": "Bài 20. Thực hành tạo lập các bảng có khoá ngoài",
    "en": "Lesson 20. Practice: creating tables with foreign keys"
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
      "vi": "Bảng cầu thủ của CLB phải nối với bảng đội, và không được xoá một đội khi còn cầu thủ → làm theo trang tự học: bốn bảng và quan hệ tham chiếu, thứ tự tạo bảng, tạo bảng bannhac có khoá chính, UNIQUE cho cặp trường, khoá ngoài với RESTRICT, chương trình kiểm tra thứ tự và RESTRICT → phản biện câu trả lời của AI rằng khoá ngoài nên đặt AUTO_INCREMENT",
      "en": "The club's players table must link to teams, and a team can't be deleted while it has players → follow the self-study page: four tables and references, creation order, bannhac with primary key, UNIQUE pair and RESTRICT foreign key, programs checking order and RESTRICT → question an AI saying foreign keys should be AUTO_INCREMENT"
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
     "Good morning, class. A player must belong to a real team, or the referee will not accept him. Foreign keys make the database check that too. Today we build them.",
     "Chào cả lớp. Cầu thủ phải thuộc một đội có thật thì trọng tài mới chấp nhận. Khoá ngoài bắt CSDL kiểm tra điều đó. Hôm nay ta tạo khoá ngoài."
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
     "foreign key",
     "/ˈfɒrən kiː/",
     "khoá ngoài"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai20.html. Thực hành trên HeidiSQL (thẻ Foreign keys) hoặc các chương trình mô phỏng bằng Python trên trang. Dữ liệu bản nhạc sẽ nhập ở Bài 22. Bài cũ (tin11-bai20) vẫn giữ để so sánh."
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
       "vi": "**Xác định** thứ tự tạo bảng theo quan hệ tham chiếu.",
       "en": "**Work out** the creation order from the references."
      },
      {
       "vi": "**Khai báo** khoá chính, UNIQUE cho cặp trường và khoá ngoài với RESTRICT.",
       "en": "**Declare** primary keys, UNIQUE pairs and foreign keys with RESTRICT."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** tác dụng của RESTRICT.",
       "en": "**Explain in Vietnamese and in English** what RESTRICT does."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện khai báo khoá ngoài sai.",
       "en": "**Judge an AI answer**: spot a wrong foreign key declaration."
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
         "vi": "Kiến thức song ngữ: tạo lập các bảng có khoá ngoài",
         "en": "Key ideas in two languages: creating tables with foreign keys"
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
         "vi": "Tạo liên kết giữa các bảng; hiểu ràng buộc bảo vệ dữ liệu.",
         "en": "Link tables; understand how constraints protect data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhờ AI giải thích một thông báo lỗi khoá ngoài, rồi tự kiểm tra.",
         "en": "Ask AI to explain a foreign key error, then check it yourself."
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
         "vi": "reference table",
         "en": "reference table"
        },
        {
         "vi": "/ˈrefrəns ˈteɪbl/",
         "en": "/ˈrefrəns ˈteɪbl/"
        },
        {
         "vi": "bảng tham chiếu",
         "en": "bảng tham chiếu"
        }
       ],
       [
        {
         "vi": "constraint",
         "en": "constraint"
        },
        {
         "vi": "/kənˈstreɪnt/",
         "en": "/kənˈstreɪnt/"
        },
        {
         "vi": "ràng buộc",
         "en": "ràng buộc"
        }
       ],
       [
        {
         "vi": "restrict",
         "en": "restrict"
        },
        {
         "vi": "/rɪˈstrɪkt/",
         "en": "/rɪˈstrɪkt/"
        },
        {
         "vi": "ngăn chặn, hạn chế",
         "en": "ngăn chặn, hạn chế"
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
         "vi": "khớp, trùng khớp",
         "en": "khớp, trùng khớp"
        }
       ],
       [
        {
         "vi": "order",
         "en": "order"
        },
        {
         "vi": "/ˈɔːdə/",
         "en": "/ˈɔːdə/"
        },
        {
         "vi": "thứ tự",
         "en": "thứ tự"
        }
       ],
       [
        {
         "vi": "link",
         "en": "link"
        },
        {
         "vi": "/lɪŋk/",
         "en": "/lɪŋk/"
        },
        {
         "vi": "liên kết",
         "en": "liên kết"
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
     "foreign key",
     "/ˈfɒrən kiː/",
     "khoá ngoài"
    ],
    [
     "reference table",
     "/ˈrefrəns ˈteɪbl/",
     "bảng tham chiếu"
    ],
    [
     "constraint",
     "/kənˈstreɪnt/",
     "ràng buộc"
    ],
    [
     "restrict",
     "/rɪˈstrɪkt/",
     "ngăn chặn, hạn chế"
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
    "vi": "Tình huống: xoá một đội còn cầu thủ",
    "en": "Problem: deleting a team that still has players"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội 11B rút khỏi giải. Thư kí xoá đội 11B trong bảng đội, nhưng 15 cầu thủ trong bảng cầu thủ vẫn ghi mã đội 11B, giờ trỏ tới một đội không còn tồn tại.",
      "en": "Team 11B withdraws. The secretary deletes it from the teams table, but 15 players still carry team 11B's ID, now pointing at nothing."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khai báo nào ngăn được tình huống này?",
       "en": "Which declaration prevents this?"
      },
      "chon": [
       {
        "vi": "Khoá ngoài với ON DELETE RESTRICT.",
        "en": "A foreign key with ON DELETE RESTRICT."
       },
       {
        "vi": "Khoá chính AUTO_INCREMENT.",
        "en": "An AUTO_INCREMENT primary key."
       },
       {
        "vi": "Bộ mã utf8mb4.",
        "en": "utf8mb4."
       },
       {
        "vi": "Trường VARCHAR.",
        "en": "A VARCHAR field."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "RESTRICT không cho xoá khi còn bản ghi tham chiếu tới.",
       "en": "RESTRICT blocks deletion while records still refer to it."
      }
     }
    }
   ],
   "giang": [
    [
     "No orphan records.",
     "Không để bản ghi mồ côi."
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
      "vi": "Thứ tự tạo bảng nào đúng?",
      "en": "Which creation order is correct?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. casi, nhacsi, bannhac, banthuam",
       "en": "A. casi, nhacsi, bannhac, banthuam"
      },
      {
       "vi": "B. bannhac, nhacsi, casi, banthuam",
       "en": "B. bannhac, nhacsi, casi, banthuam"
      },
      {
       "vi": "C. nhacsi, bannhac, banthuam, casi",
       "en": "C. nhacsi, bannhac, banthuam, casi"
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
       "vi": "Thực hành tạo lập các bảng có khoá ngoài – trang tự học Tin 11 Bài 20",
       "en": "Creating tables with foreign keys – Tin 11 Lesson 20 self-study page"
      },
      "url": "../tin-hoc/tin11-bai20.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng quan hệ tham chiếu, chương trình kiểm tra thứ tự, các bước tạo bannhac, câu lệnh CONSTRAINT và chương trình RESTRICT.",
      "ds": [
       {
        "vi": "Đọc bảng bốn bảng và quan hệ tham chiếu; chạy chương trình kiểm tra thứ tự tạo bảng với vài thứ tự khác nhau.",
        "en": "Read the four tables and references; run the order checker with several orders."
       },
       {
        "vi": "Tạo bảng bannhac: idBannhac khoá chính tự tăng, cặp (tenBannhac, idNhacsi) UNIQUE, idNhacsi khoá ngoài tới nhacsi.",
        "en": "Create bannhac: auto-increment idBannhac, UNIQUE pair (tenBannhac, idNhacsi), foreign key idNhacsi to nhacsi."
       },
       {
        "vi": "Chạy chương trình RESTRICT: thử xoá Văn Cao khi còn bản nhạc tham chiếu; tạo tiếp bảng banthuam.",
        "en": "Run the RESTRICT program: try deleting Văn Cao while songs refer to him; then create banthuam."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Referenced tables first.",
     "Bảng được tham chiếu tạo trước."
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
        "vi": "Khoá ngoài tham chiếu tới",
        "en": "Foreign keys refer to"
       }
      ],
      "hang": [
       [
        {
         "vi": "nhacsi, casi",
         "en": "nhacsi, casi"
        },
        {
         "vi": "không có",
         "en": "none"
        }
       ],
       [
        {
         "vi": "bannhac",
         "en": "bannhac"
        },
        {
         "vi": "nhacsi(idNhacsi)",
         "en": "nhacsi(idNhacsi)"
        }
       ],
       [
        {
         "vi": "banthuam",
         "en": "banthuam"
        },
        {
         "vi": "bannhac(idBannhac), casi(idCasi)",
         "en": "bannhac(idBannhac), casi(idCasi)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Follow the arrows to find the order.",
     "Theo mũi tên tham chiếu để tìm thứ tự."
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
    "vi": "Khai báo khoá ngoài và lỗi thường gặp",
    "en": "Declaring foreign keys and common errors"
   },
   "khoi": [
    {
     "p": {
      "vi": "CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi) ON UPDATE RESTRICT ON DELETE RESTRICT",
      "en": "CONSTRAINT FK_nhacsi FOREIGN KEY (idNhacsi) REFERENCES nhacsi (idNhacsi) ON UPDATE RESTRICT ON DELETE RESTRICT"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lỗi",
        "en": "Error"
       },
       {
        "vi": "Vì sao sai",
        "en": "Why it's wrong"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khoá ngoài khác kiểu (VARCHAR, BIGINT)",
         "en": "Foreign key of another type"
        },
        {
         "vi": "MySQL không tạo được khoá ngoài",
         "en": "MySQL can't create the key"
        }
       ],
       [
        {
         "vi": "AUTO_INCREMENT cho khoá ngoài",
         "en": "AUTO_INCREMENT on a foreign key"
        },
        {
         "vi": "giá trị phải lấy theo mã đã có",
         "en": "values must match existing IDs"
        }
       ],
       [
        {
         "vi": "Tạo bảng tham chiếu sau",
         "en": "Referenced table created later"
        },
        {
         "vi": "bảng được tham chiếu phải có trước",
         "en": "the referenced table must exist first"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Same type, existing table, no auto-increment.",
     "Cùng kiểu, bảng có sẵn, không tự tăng."
    ]
   ],
   "meo": "Năng lực số: khai báo ràng buộc để giữ dữ liệu nhất quán."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Bảng có khoá ngoài",
    "en": "Tables with foreign keys"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khai báo khoá ngoài: trường nào là khoá ngoài, tham chiếu tới bảng nào, trường nào; hai trường cùng kiểu dữ liệu.",
       "en": "A foreign key states which field, which table and which field it refers to; both have the same type."
      },
      {
       "vi": "Bảng được tham chiếu phải tạo trước: nhacsi, casi → bannhac → banthuam.",
       "en": "Referenced tables come first: nhacsi, casi → bannhac → banthuam."
      },
      {
       "vi": "RESTRICT không cho sửa, xoá bản ghi đang được tham chiếu, giữ dữ liệu nhất quán.",
       "en": "RESTRICT blocks changing or deleting referenced records, keeping data consistent."
      }
     ]
    }
   ],
   "giang": [
    [
     "Links that protect your data.",
     "Liên kết bảo vệ dữ liệu."
    ]
   ],
   "lenh": [
    [
     "Say foreign key and restrict in English.",
     "Nói khoá ngoài và hạn chế bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "restrict",
     "/rɪˈstrɪkt/",
     "ngăn chặn, hạn chế"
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
       "vi": "Tạo bảng doi trước, rồi mới tạo cauthu.",
       "en": "Create doi first, then cauthu."
      },
      {
       "vi": "cauthu: idCauthu INT AUTO_INCREMENT khoá chính; idDoi INT khoá ngoài REFERENCES doi(idDoi) ON DELETE RESTRICT.",
       "en": "cauthu: idCauthu INT AUTO_INCREMENT primary key; idDoi INT foreign key REFERENCES doi(idDoi) ON DELETE RESTRICT."
      },
      {
       "vi": "Xoá đội 11B khi còn cầu thủ: MySQL từ chối, phải chuyển hoặc xoá cầu thủ trước.",
       "en": "Deleting 11B with players left: MySQL refuses; move or delete the players first."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The database guards the rules for you.",
     "CSDL giữ luật thay em."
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
      "vi": "Câu hỏi: khai báo trường idNhacsi trong bảng bannhac thế nào? Chatbot trả lời: Đặt idNhacsi là khoá ngoài, kiểu VARCHAR(255) và bật AUTO_INCREMENT để máy tự điền mã nhạc sĩ.",
      "en": "Question: how do I declare idNhacsi in bannhac? The chatbot says: Make idNhacsi a foreign key of type VARCHAR(255) with AUTO_INCREMENT so the computer fills in composer IDs."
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
        "vi": "Khoá ngoài phải cùng kiểu INT với idNhacsi của nhacsi và không tự tăng, vì giá trị phải lấy theo mã nhạc sĩ đã có.",
        "en": "The foreign key must be INT like nhacsi's idNhacsi and must not auto-increment, since values must match existing composer IDs."
       },
       {
        "vi": "Đúng, VARCHAR và tự tăng là tốt nhất.",
        "en": "It's right; VARCHAR and auto-increment are best."
       },
       {
        "vi": "Sai vì bannhac không cần khoá ngoài.",
        "en": "Wrong because bannhac needs no foreign key."
       },
       {
        "vi": "Sai vì phải dùng utf8mb4 cho khoá ngoài.",
        "en": "Wrong because the key must use utf8mb4."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng lỗi thường gặp trên trang tự học.",
       "en": "Check the common errors table on the self-study page."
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
       "vi": "Không có RESTRICT mà vẫn xoá Văn Cao thì sao?",
       "en": "Without RESTRICT, what if Văn Cao is deleted?"
      },
      "chon": [
       {
        "vi": "Hai bản nhạc trỏ tới nhạc sĩ không còn tồn tại.",
        "en": "Two songs point to a composer who no longer exists."
       },
       {
        "vi": "Không sao.",
        "en": "Nothing."
       },
       {
        "vi": "Bảng bannhac bị xoá.",
        "en": "bannhac is deleted."
       },
       {
        "vi": "Tên đổi thành dấu hỏi.",
        "en": "Names turn into question marks."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "RESTRICT giữ cho dữ liệu nhất quán.",
       "en": "RESTRICT keeps data consistent."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 20 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 20 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hoàn thiện CSDL của CLB",
    "en": "Completing the club database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xác định thứ tự tạo các bảng trong thiết kế của nhóm.",
       "en": "Find the creation order for your group's design."
      },
      {
       "vi": "Tạo các bảng có khoá ngoài với RESTRICT.",
       "en": "Create the tables with foreign keys and RESTRICT."
      },
      {
       "vi": "Giải thích bằng tiếng Anh vì sao không xoá được một đội còn cầu thủ.",
       "en": "Explain in English why a team with players can't be deleted."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: muốn xoá đội 11B đúng cách thì làm thế nào?",
      "en": "Discuss: how do you delete team 11B properly?"
     }
    }
   ],
   "giang": [
    [
     "Share your database.",
     "Chia sẻ CSDL của nhóm."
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
        "foreign key",
        "khoá ngoài"
       ],
       [
        "reference table",
        "bảng tham chiếu"
       ],
       [
        "constraint",
        "ràng buộc"
       ],
       [
        "restrict",
        "ngăn chặn, hạn chế"
       ],
       [
        "match",
        "khớp, trùng khớp"
       ],
       [
        "order",
        "thứ tự"
       ],
       [
        "link",
        "liên kết"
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
       "vi": "Khai báo khoá ngoài cần biết những gì?",
       "en": "What must a foreign key declaration state?"
      },
      {
       "vi": "Vì sao bảng tham chiếu phải có trước?",
       "en": "Why must the referenced table exist first?"
      },
      {
       "vi": "RESTRICT có tác dụng gì?",
       "en": "What does RESTRICT do?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: không cho sửa, xoá bản ghi đang được tham chiếu.",
      "en": "Answer to question 3: it blocks changing or deleting referenced records."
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
      "vi": "Bài sau: thực hành cập nhật và truy xuất dữ liệu các bảng. Về nhà hoàn thiện CSDL và làm đề tự luyện.",
      "en": "Next lesson: updating and retrieving table data. At home, finish the database and do the practice test."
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
