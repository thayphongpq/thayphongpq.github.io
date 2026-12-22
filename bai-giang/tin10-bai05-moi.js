/* Bài giảng song ngữ – Bài 5. Dữ liệu lôgic – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai05.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Bảng chân lí: p AND q chỉ đúng khi cả hai đúng; p OR q chỉ sai khi cả hai sai; p XOR q sai khi p, q như nhau; NOT p ngược với p. 1 OR 1 = 1 còn 1 XOR 1 = 0. Với p = 1, q = 0, r = 1: p AND (q OR r) = 1. Dãy bit 10010011 và 00100010: OR = 10110011, AND = 00000010, XOR = 10110001, NOT 10010011 = 01101100.
   Bài cũ tin10-bai05 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai05-moi",
 "tieuDe": {
  "vi": "Bài 5. Dữ liệu lôgic (khung Góc Lý Tin)",
  "en": "Lesson 5. Logical data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Thẻ Đúng/Sai (1/0) cho mỗi học sinh để giơ khi trả lời.",
     "en": "True/False (1/0) cards for each student to hold up."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 5 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “p AND q is true when …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 5 in English. Beginner classes: Level 1 – only the word list and the frame “p AND q is true when …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "proposition",
     "am": "/ˌprɒpəˈzɪʃn/",
     "nghia": "mệnh đề",
     "cau": "“Hà Nội is the capital of Việt Nam” is a true proposition."
    },
    {
     "tu": "truth value",
     "am": "/truːθ ˈvæljuː/",
     "nghia": "giá trị chân lí",
     "cau": "The truth value of a proposition is true or false."
    },
    {
     "tu": "logical operation",
     "am": "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
     "nghia": "phép toán lôgic",
     "cau": "AND, OR, XOR and NOT are logical operations."
    },
    {
     "tu": "truth table",
     "am": "/truːθ ˈteɪbl/",
     "nghia": "bảng chân trị",
     "cau": "A truth table shows all the results of an operation."
    },
    {
     "tu": "expression",
     "am": "/ɪkˈspreʃn/",
     "nghia": "biểu thức",
     "cau": "(p AND q) OR r is a logical expression."
    },
    {
     "tu": "condition",
     "am": "/kənˈdɪʃn/",
     "nghia": "điều kiện",
     "cau": "The if statement checks a condition."
    },
    {
     "tu": "bit string",
     "am": "/bɪt strɪŋ/",
     "nghia": "xâu bit",
     "cau": "We can apply AND to two bit strings."
    },
    {
     "tu": "series circuit",
     "am": "/ˈsɪəriːz ˈsɜːkɪt/",
     "nghia": "mạch nối tiếp",
     "cau": "In a series circuit, the lamp is on only when both switches are closed."
    },
    {
     "tu": "parallel circuit",
     "am": "/ˈpærəlel ˈsɜːkɪt/",
     "nghia": "mạch song song",
     "cau": "In a parallel circuit, one closed switch is enough."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu điều kiện đúng sai",
       "en": "Stating when something is true"
      },
      "mau": [
       "p AND q is true only when both p and q are true.",
       "p OR q is false only when both are false."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc biểu thức",
       "en": "Reading expressions"
      },
      "mau": [
       "NOT p is the opposite of p.",
       "We do NOT first, then AND, then OR."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng ví dụ",
       "en": "Explaining with examples"
      },
      "mau": [
       "A student passes when the mark is at least 5 AND the attendance is good.",
       "The lamp is on when switch A is closed OR switch B is closed."
      ]
     },
     {
      "chucNang": {
       "vi": "Kết luận",
       "en": "Concluding"
      },
      "mau": [
       "p AND NOT p is always false.",
       "p OR NOT p is always true."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi đọc bảng chân trị, khi giải thích mệnh đề và mạch điện, khi đọc kết quả ô Python và khi chơi trò chơi ôn tập.",
     "en": "Students use English when they solve the crossword, read truth tables, explain propositions and circuits, read the Python output and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Mệnh đề, giá trị chân lí; phép AND, OR, XOR, NOT; biểu thức lôgic; dữ liệu lôgic biểu diễn bằng 1 bit; mạch nối tiếp, song song.",
     "en": "Propositions and truth values; AND, OR, XOR, NOT; logical expressions; logical data stored in 1 bit; series and parallel circuits."
    },
    "communication": {
     "vi": "Dùng mẫu câu nêu điều kiện, đọc biểu thức, giải thích và kết luận.",
     "en": "Use frames to state conditions, read expressions, explain and conclude."
    },
    "cognition": {
     "vi": "Lập bảng chân trị; tính biểu thức theo thứ tự ưu tiên; mô hình hoá mạch điện bằng phép lôgic.",
     "en": "Build truth tables; evaluate expressions in order; model circuits with logical operations."
    },
    "culture": {
     "vi": "Liên hệ lôgic với đời sống và môn Vật lí; kiểm tra lời giải thích của AI.",
     "en": "Connect logic with daily life and physics; check AI explanations."
    }
   },
   "phieu": {
    "tomTat": [
     "A proposition is a statement that is either true or false.",
     "Basic logical operations: AND (true when both are true), OR (false when both are false), XOR (true when exactly one is true), NOT (the opposite).",
     "Order of operations: brackets, then NOT, then AND, then OR/XOR, from left to right.",
     "Logical data has two values (true/false) and needs only 1 bit: 1 = true, 0 = false.",
     "Logical operations work bit by bit on bit strings; a series circuit works like AND, a parallel circuit like OR."
    ],
    "viDu": {
     "de": "p = True, q = False, r = True. Find (p AND q) OR NOT r.",
     "buoc": [
      "Step 1 – Brackets first: p AND q = True AND False = False.",
      "Step 2 – NOT r = NOT True = False.",
      "Step 3 – False OR False = False. The expression is false."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "When is p OR q false?",
      "chon": [
       "when p is true",
       "when q is true",
       "when both are false",
       "when both are true"
      ],
      "dung": 2,
      "dap": "C. when both are false."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "proposition",
        "mệnh đề"
       ],
       [
        "truth table",
        "bảng chân trị"
       ],
       [
        "condition",
        "điều kiện"
       ],
       [
        "series circuit",
        "mạch nối tiếp"
       ]
      ],
      "dap": "1 – mệnh đề; 2 – bảng chân trị; 3 – điều kiện; 4 – mạch nối tiếp."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "1 XOR 1 = 1.",
        "dung": false
       },
       {
        "en": "p AND NOT p is always false.",
        "dung": true
       },
       {
        "en": "Logical data needs one byte.",
        "dung": false
       },
       {
        "en": "A parallel circuit works like OR.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: 1100 AND 1010 = ______; 1100 OR 1010 = ______.",
      "dap": "1000; 1110."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in one or two English sentences why a series circuit works like AND.",
      "dap": "Example: The lamp is on only when switch A is closed and switch B is closed, so it works like AND."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 5 (Dữ liệu lôgic)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được giá trị của các phép AND, OR, XOR, NOT.",
      "en": "Gives the results of AND, OR, XOR and NOT."
     },
     {
      "vi": "Tính được giá trị biểu thức lôgic và phép toán trên xâu bit.",
      "en": "Evaluates logical expressions and operations on bit strings."
     },
     {
      "vi": "Giải thích được mạch nối tiếp, song song bằng phép lôgic.",
      "en": "Explains series and parallel circuits with logical operations."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: proposition, truth value, truth table, condition.",
      "en": "Uses the key words correctly: proposition, truth value, truth table, condition."
     },
     {
      "vi": "Nói được câu “… is true when …”.",
      "en": "Says “… is true when …” sentences."
     }
    ],
    "exit": [
     {
      "vi": "Tính 1011 XOR 0110.",
      "en": "Calculate 1011 XOR 0110."
     },
     {
      "vi": "Viết một câu tiếng Anh nói khi nào p AND q đúng.",
      "en": "Write one English sentence about when p AND q is true."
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
     5
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống điều lệ giải bóng đá; dự đoán giá trị của mệnh đề ghép bằng “hoặc”.",
     "en": "Set the league rules problem; predict the value of an “or” statement."
    },
    "noiDung": {
     "vi": "Tình huống; thẻ Đúng/Sai; câu dự đoán.",
     "en": "The problem; True/False cards; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–5): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–5): present a real-life situation or puzzle and ask groups to predict the result.",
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
     6,
     7
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Làm Hoạt động 1, đọc Bảng 5.2, thử ví dụ p AND (q OR r) và phép toán trên dãy bit trên trang tự học.",
     "en": "Do Activity 1, read Table 5.2, try p AND (q OR r) and the bit-string operations on the self-study page."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai05.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai05.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng câu trả lời.",
     "en": "An answer table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, do its activities and questions and note the findings.",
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
     8,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Tính giá trị các điều kiện của giải đấu cho bốn đội; so sánh OR và XOR.",
     "en": "Evaluate the league conditions for four teams; compare OR and XOR."
    },
    "noiDung": {
     "vi": "Bảng kết quả trận đấu.",
     "en": "Match results table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 8–8): ask Ss to compare their prediction with the result and try another example.",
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
     "vi": "Kiến thức: dữ liệu lôgic",
     "en": "Explain: logical data"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu mệnh đề, giá trị chân lí, bốn phép toán, thứ tự thực hiện, phép toán trên bit song ngữ.",
     "en": "State propositions, truth values, the four operations, their order and bitwise operations in both languages."
    },
    "noiDung": {
     "vi": "Bảng 5.2; ngoặc → NOT → AND, OR từ trái sang phải.",
     "en": "Table 5.2; brackets → NOT → AND, OR left to right."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 9–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI cho rằng p OR q sai khi cả hai đều đúng.",
     "en": "Question the AI claim that p OR q is false when both are true."
    },
    "noiDung": {
     "vi": "Lời giải của AI, Bảng 5.2.",
     "en": "The AI solution and Table 5.2."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải đúng.",
     "en": "The error named and the right solution."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập tính biểu thức lôgic; viết điều lệ giải đấu bằng phép toán lôgic; củng cố từ vựng.",
     "en": "Practise evaluating expressions; write league rules with logical operations; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 5. Dữ liệu lôgic",
    "en": "Lesson 5. Logical data"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Điều lệ giải bóng đá viết bằng “và”, “hoặc”, “không” → lập bảng chân lí trên trang tự học → tính biểu thức lôgic cho các trận đấu, phép toán trên dãy bit → phản biện lời giải của AI nhầm OR với XOR",
      "en": "Football league rules written with “and”, “or” and “not” → build truth tables on the self-study page → evaluate logical expressions for matches and bitwise operations → question an AI solution that mixes up OR and XOR"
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
     "Good morning, class. A team reaches the final if it wins AND has the better goal difference. Today we learn the logic computers use to decide true or false.",
     "Chào cả lớp. Một đội vào chung kết nếu thắng VÀ có hiệu số tốt hơn. Hôm nay ta học lôgic mà máy tính dùng để quyết định đúng hay sai."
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
     "proposition",
     "/ˌprɒpəˈzɪʃn/",
     "mệnh đề"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai05.html (Hoạt động 1 dự báo thời tiết, Bảng 5.2 chân lí AND, OR, XOR, NOT, thứ tự thực hiện, phép toán trên dãy bit, câu hỏi có đáp án). Bài cũ (tin10-bai05) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** mệnh đề, giá trị chân lí và bốn phép toán lôgic AND, OR, XOR, NOT.",
       "en": "**Recognise** propositions, truth values and the four logical operations AND, OR, XOR and NOT."
      },
      {
       "vi": "**Lập bảng chân lí, tính biểu thức lôgic** và phép toán trên dãy bit trên trang tự học.",
       "en": "**Build truth tables and evaluate logical expressions** and bitwise operations on the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** thứ tự thực hiện phép toán lôgic và sự khác nhau giữa OR và XOR.",
       "en": "**Explain in Vietnamese and in English** the order of logical operations and how OR differs from XOR."
      },
      {
       "vi": "**Đánh giá lời giải của AI**: phát hiện nhầm OR với XOR.",
       "en": "**Judge an AI solution**: spot OR confused with XOR."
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
         "vi": "Tình huống điều lệ giải đấu; dự đoán",
         "en": "League rules; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Bảng chân lí trên trang tự học",
         "en": "Truth tables on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Biểu thức lôgic cho trận đấu; dãy bit",
         "en": "Logical expressions for matches; bit strings"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Mệnh đề, phép toán lôgic song ngữ",
         "en": "Propositions and logical operations in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải của AI",
         "en": "Fix the AI solution"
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
         "vi": "proposition",
         "en": "proposition"
        },
        {
         "vi": "/ˌprɒpəˈzɪʃn/",
         "en": "/ˌprɒpəˈzɪʃn/"
        },
        {
         "vi": "mệnh đề",
         "en": "mệnh đề"
        }
       ],
       [
        {
         "vi": "truth value",
         "en": "truth value"
        },
        {
         "vi": "/truːθ ˈvæljuː/",
         "en": "/truːθ ˈvæljuː/"
        },
        {
         "vi": "giá trị chân lí",
         "en": "giá trị chân lí"
        }
       ],
       [
        {
         "vi": "logical operation",
         "en": "logical operation"
        },
        {
         "vi": "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
         "en": "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/"
        },
        {
         "vi": "phép toán lôgic",
         "en": "phép toán lôgic"
        }
       ],
       [
        {
         "vi": "truth table",
         "en": "truth table"
        },
        {
         "vi": "/truːθ ˈteɪbl/",
         "en": "/truːθ ˈteɪbl/"
        },
        {
         "vi": "bảng chân trị",
         "en": "bảng chân trị"
        }
       ],
       [
        {
         "vi": "expression",
         "en": "expression"
        },
        {
         "vi": "/ɪkˈspreʃn/",
         "en": "/ɪkˈspreʃn/"
        },
        {
         "vi": "biểu thức",
         "en": "biểu thức"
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
         "vi": "bit string",
         "en": "bit string"
        },
        {
         "vi": "/bɪt strɪŋ/",
         "en": "/bɪt strɪŋ/"
        },
        {
         "vi": "xâu bit",
         "en": "xâu bit"
        }
       ],
       [
        {
         "vi": "series circuit",
         "en": "series circuit"
        },
        {
         "vi": "/ˈsɪəriːz ˈsɜːkɪt/",
         "en": "/ˈsɪəriːz ˈsɜːkɪt/"
        },
        {
         "vi": "mạch nối tiếp",
         "en": "mạch nối tiếp"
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
     "proposition",
     "/ˌprɒpəˈzɪʃn/",
     "mệnh đề"
    ],
    [
     "truth value",
     "/truːθ ˈvæljuː/",
     "giá trị chân lí"
    ],
    [
     "logical operation",
     "/ˈlɒdʒɪkl ˌɒpəˈreɪʃn/",
     "phép toán lôgic"
    ],
    [
     "truth table",
     "/truːθ ˈteɪbl/",
     "bảng chân trị"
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
    "vi": "Tình huống: điều lệ giải bóng đá",
    "en": "Problem: the league rules"
   },
   "khoi": [
    {
     "p": {
      "vi": "Điều lệ giải bóng đá của trường: đội vào chung kết nếu thắng bán kết VÀ không bị xử thua vì đến muộn. Trận đấu vẫn diễn ra nếu sân khô HOẶC có nhà thi đấu.",
      "en": "The school league rules: a team reaches the final if it wins the semi-final AND is not penalised for being late. A match goes ahead if the pitch is dry OR the sports hall is free."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu trong điều lệ",
        "en": "Rule"
       },
       {
        "vi": "Phép toán lôgic",
        "en": "Logical operation"
       }
      ],
      "hang": [
       [
        {
         "vi": "thắng VÀ không bị xử thua",
         "en": "wins AND not penalised"
        },
        {
         "vi": "p AND (NOT q)",
         "en": "p AND (NOT q)"
        }
       ],
       [
        {
         "vi": "sân khô HOẶC có nhà thi đấu",
         "en": "dry pitch OR hall free"
        },
        {
         "vi": "p OR q",
         "en": "p OR q"
        }
       ],
       [
        {
         "vi": "đúng một trong hai đội thắng (không hoà)",
         "en": "exactly one team wins (no draw)"
        },
        {
         "vi": "p XOR q",
         "en": "p XOR q"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mệnh đề là gì?",
       "en": "What is a proposition?"
      },
      "chon": [
       {
        "vi": "Một khẳng định hoặc đúng hoặc sai.",
        "en": "A statement that is either true or false."
       },
       {
        "vi": "Một câu hỏi.",
        "en": "A question."
       },
       {
        "vi": "Một câu ra lệnh.",
        "en": "A command."
       },
       {
        "vi": "Một con số.",
        "en": "A number."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "“Đội A thắng” là mệnh đề; “Mấy giờ đá?” thì không.",
       "en": "“Team A won” is a proposition; “What time is kick-off?” is not."
      }
     }
    }
   ],
   "giang": [
    [
     "Computers decide with true and false.",
     "Máy tính quyết định bằng đúng và sai."
    ]
   ],
   "meo": "Phát thẻ Đúng/Sai cho học sinh giơ khi trả lời."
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
      "vi": "Hôm nay sân khô (p đúng) và nhà thi đấu cũng trống (q đúng). Mệnh đề “sân khô HOẶC có nhà thi đấu” (p OR q) có giá trị gì?",
      "en": "Today the pitch is dry (p true) and the hall is free (q true). What is the value of “dry pitch OR hall free” (p OR q)?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Sai, vì “hoặc” chỉ đúng khi có đúng một điều đúng.",
       "en": "A. False, because “or” is true only when exactly one part is true."
      },
      {
       "vi": "B. Đúng, vì OR chỉ sai khi cả hai đều sai.",
       "en": "B. True, because OR is false only when both are false."
      },
      {
       "vi": "C. Không xác định.",
       "en": "C. Undefined."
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
   "meo": "Đáp án B: 1 OR 1 = 1."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Hoạt động trên trang tự học",
    "en": "Activities on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Dữ liệu lôgic – trang tự học Tin 10 Bài 5",
       "en": "Logical data – Tin 10 Lesson 5 self-study page"
      },
      "url": "../tin-hoc/tin10-bai05.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, Bảng 5.2, thứ tự thực hiện và bảng phép toán trên dãy bit trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: điền cột Dự báo của Bảng 5.1 (trời lạnh VÀ có mưa) rồi mở Đáp án.",
        "en": "Activity 1: fill the Forecast column of Table 5.1 (cold AND rainy), then open the answer."
       },
       {
        "vi": "Đọc Bảng 5.2; tự tính p AND (q OR r) và p AND NOT q với p = 1, q = 0, r = 1 trước khi xem ví dụ.",
        "en": "Read Table 5.2; work out p AND (q OR r) and p AND NOT q for p = 1, q = 0, r = 1 before reading the example."
       },
       {
        "vi": "Tính OR, AND, XOR của hai dãy bit 10010011 và 00100010, so với bảng trên trang.",
        "en": "Work out OR, AND and XOR of the bit strings 10010011 and 00100010 and compare with the table on the page."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Fill in the truth table row by row.",
     "Điền bảng chân lí từng hàng."
    ]
   ],
   "lenh": [
    [
     "Predict before you open the answer.",
     "Dự đoán trước khi mở đáp án."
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
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cột Dự báo (Bảng 5.1)",
         "en": "Forecast column (Table 5.1)"
        },
        {
         "vi": "Đúng, Sai, Sai, Sai",
         "en": "True, False, False, False"
        }
       ],
       [
        {
         "vi": "p AND (q OR r)",
         "en": "p AND (q OR r)"
        },
        {
         "vi": "1 AND 1 = 1",
         "en": "1 AND 1 = 1"
        }
       ],
       [
        {
         "vi": "p AND NOT q",
         "en": "p AND NOT q"
        },
        {
         "vi": "1 AND 1 = 1",
         "en": "1 AND 1 = 1"
        }
       ],
       [
        {
         "vi": "10010011 OR 00100010",
         "en": "10010011 OR 00100010"
        },
        {
         "vi": "10110011",
         "en": "10110011"
        }
       ],
       [
        {
         "vi": "10010011 XOR 00100010",
         "en": "10010011 XOR 00100010"
        },
        {
         "vi": "10110001",
         "en": "10110001"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "AND is true only when both are true.",
     "AND chỉ đúng khi cả hai cùng đúng."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Điều lệ giải đấu cho bốn đội",
    "en": "League rules for four teams"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đội",
        "en": "Team"
       },
       {
        "vi": "Thắng bán kết (p)",
        "en": "Won semi (p)"
       },
       {
        "vi": "Bị xử thua (q)",
        "en": "Penalised (q)"
       },
       {
        "vi": "p AND NOT q: vào chung kết?",
        "en": "p AND NOT q: into the final?"
       }
      ],
      "hang": [
       [
        {
         "vi": "10A",
         "en": "10A"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "10B",
         "en": "10B"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "10C",
         "en": "10C"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "10D",
         "en": "10D"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: AND đúng khi cả hai đúng; OR sai khi cả hai sai; XOR sai khi hai vế như nhau; NOT đổi đúng thành sai. Phép toán trên dãy bit tính riêng từng cột, không có nhớ.",
      "en": "Conclusion: AND is true when both are true; OR is false only when both are false; XOR is false when both sides match; NOT flips true and false. Bitwise operations work column by column with no carry."
     }
    }
   ],
   "giang": [
    [
     "Only team 10A reaches the final.",
     "Chỉ đội 10A vào chung kết."
    ]
   ],
   "meo": "Năng lực số: viết điều kiện rõ ràng, tránh hiểu nhầm khi dùng “và”, “hoặc”."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Mệnh đề và phép toán lôgic",
    "en": "Propositions and logical operations"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Mệnh đề là khẳng định hoặc đúng hoặc sai; Đúng, Sai là giá trị chân lí, viết là 1 và 0. George Boole xây dựng đại số lôgic.",
       "en": "A proposition is a statement that is true or false; True and False are truth values, written 1 and 0. George Boole built logical algebra."
      },
      {
       "vi": "Bốn phép toán: AND (nhân lôgic), OR (cộng lôgic), XOR (cộng loại trừ), NOT (phủ định). Thứ tự: trong ngoặc trước, rồi NOT, rồi AND, OR ngang nhau từ trái sang phải (quy ước SGK; khi viết nên dùng ngoặc).",
       "en": "Four operations: AND (logical multiply), OR (logical add), XOR (exclusive or), NOT (negation). Order: brackets, then NOT, then AND and OR equally from left to right (the textbook rule; use brackets when writing)."
      },
      {
       "vi": "Phép toán lôgic áp dụng được cho từng bit và cho dãy bit; OR khác phép cộng số học: 1 OR 1 = 1, còn 1 + 1 = 10₂.",
       "en": "Logical operations work on single bits and bit strings; OR differs from arithmetic: 1 OR 1 = 1, while 1 + 1 = 10₂."
      }
     ]
    }
   ],
   "giang": [
    [
     "OR is true if at least one is true.",
     "OR đúng nếu ít nhất một vế đúng."
    ]
   ],
   "lenh": [
    [
     "Read the truth table aloud in English.",
     "Đọc to bảng chân lí bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "truth table",
     "/ˈtruːθ ˌteɪbl/",
     "bảng chân lí"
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
    "vi": "Ví dụ: kết quả một trận đấu",
    "en": "Example: a match result"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đội A thắng (p)",
        "en": "A wins (p)"
       },
       {
        "vi": "Đội B thắng (q)",
        "en": "B wins (q)"
       },
       {
        "vi": "p XOR q",
        "en": "p XOR q"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "có đội thắng",
         "en": "there is a winner"
        }
       ],
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "có đội thắng",
         "en": "there is a winner"
        }
       ],
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "hoà",
         "en": "draw"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Trường hợp p = 1 và q = 1 không xảy ra trong một trận đấu; nếu có, XOR cho 0. Vì vậy “có đội thắng” viết đúng là p XOR q.",
      "en": "p = 1 and q = 1 can't happen in one match; if it did, XOR would give 0. So “there is a winner” is written p XOR q."
     }
    }
   ],
   "giang": [
    [
     "XOR means exactly one.",
     "XOR nghĩa là đúng một."
    ]
   ],
   "meo": "Cho học sinh tự lập thêm hàng p = 1, q = 1."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải này của AI đúng hay sai?",
    "en": "Is this AI solution right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: sân khô (p = 1) và nhà thi đấu trống (q = 1), trận đấu có diễn ra không theo điều kiện p OR q? Chatbot trả lời: Không, vì p OR q = 0 khi cả hai đều đúng.",
      "en": "Question: the pitch is dry (p = 1) and the hall is free (q = 1); does the match go ahead under the rule p OR q? A chatbot answers: No, because p OR q = 0 when both are true."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời giải sai ở đâu?",
       "en": "What is wrong with the solution?"
      },
      "chon": [
       {
        "vi": "AI nhầm OR với XOR: 1 OR 1 = 1 nên trận đấu vẫn diễn ra; chỉ 1 XOR 1 mới bằng 0.",
        "en": "The AI confused OR with XOR: 1 OR 1 = 1, so the match goes ahead; only 1 XOR 1 is 0."
       },
       {
        "vi": "Đúng, trận đấu bị hoãn.",
        "en": "It's right; the match is off."
       },
       {
        "vi": "Sai vì phải dùng NOT.",
        "en": "Wrong because it needs NOT."
       },
       {
        "vi": "Sai vì p, q không phải mệnh đề.",
        "en": "Wrong because p and q aren't propositions."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu hàng đầu của Bảng 5.2 trên trang tự học.",
       "en": "Check the first row of Table 5.2 on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Check every row of the truth table.",
     "Kiểm tra từng hàng của bảng chân lí."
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
       "vi": "Với p = 0, q = 1, biểu thức NOT p AND q có giá trị gì?",
       "en": "For p = 0, q = 1, what is NOT p AND q?"
      },
      "chon": [
       {
        "vi": "1",
        "en": "1"
       },
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "10",
        "en": "10"
       },
       {
        "vi": "Không xác định",
        "en": "Undefined"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "NOT 0 = 1; 1 AND 1 = 1.",
       "en": "NOT 0 = 1; 1 AND 1 = 1."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 5 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 5 practice test with solutions on Góc Lý Tin."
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
    "vi": "Viết điều lệ bằng lôgic",
    "en": "Rules in logic"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: viết ba điều kiện của giải bóng đá lớp em bằng các mệnh đề p, q, r và phép toán AND, OR, NOT.",
       "en": "At home: write three of your class league's conditions with propositions p, q, r and AND, OR, NOT."
      },
      {
       "vi": "Lập bảng chân lí cho một điều kiện có ba mệnh đề (8 hàng).",
       "en": "Build an 8-row truth table for a condition with three propositions."
      },
      {
       "vi": "Tìm một câu trong đời sống dùng “hoặc” theo nghĩa XOR.",
       "en": "Find an everyday sentence where “or” means XOR."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao khi viết điều kiện có cả AND và OR nên dùng dấu ngoặc?",
      "en": "Discuss: why use brackets when a condition has both AND and OR?"
     }
    }
   ],
   "giang": [
    [
     "Brackets avoid misunderstandings.",
     "Dấu ngoặc tránh hiểu nhầm."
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
        "proposition",
        "mệnh đề"
       ],
       [
        "truth value",
        "giá trị chân lí"
       ],
       [
        "logical operation",
        "phép toán lôgic"
       ],
       [
        "truth table",
        "bảng chân trị"
       ],
       [
        "expression",
        "biểu thức"
       ],
       [
        "condition",
        "điều kiện"
       ],
       [
        "bit string",
        "xâu bit"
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
       "vi": "Tính 1 XOR 1 và 1 OR 1.",
       "en": "Work out 1 XOR 1 and 1 OR 1."
      },
      {
       "vi": "Câu “Mấy giờ đá?” có phải mệnh đề không?",
       "en": "Is “What time is kick-off?” a proposition?"
      },
      {
       "vi": "Nêu thứ tự thực hiện phép toán lôgic.",
       "en": "Give the order of logical operations."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: 0 và 1. Câu 2: không. Câu 3: ngoặc, NOT, rồi AND, OR từ trái sang phải.",
      "en": "Answer to question 1: 0 and 1. Question 2: no. Question 3: brackets, NOT, then AND and OR left to right."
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
      "vi": "Bài sau: dữ liệu âm thanh và hình ảnh. Về nhà viết điều lệ giải bằng lôgic và làm đề tự luyện.",
      "en": "Next lesson: sound and image data. At home, write the league rules in logic and do the practice test."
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
