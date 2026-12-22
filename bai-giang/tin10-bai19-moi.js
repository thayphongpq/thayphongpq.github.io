/* Bài giảng song ngữ – Bài 19. Câu lệnh rẽ nhánh if – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai19.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: n = 17 → số lẻ; n = 0 → số chẵn. Năm nhuận (n % 400 == 0 or (n % 4 == 0 and n % 100 != 0)): 2024 nhuận, 2023 không, 2000 nhuận, 1900 không, 2100 không. Mua cam: 7,5 kg × 10 000 = 75 000 đồng; 4 kg × 12 000 = 48 000 đồng. Điểm bóng đá: bàn thắng 2 – bàn thua 1 → 3 điểm; 1 – 1 → 1; 0 – 2 → 0. AI sai: chỉ xét n % 4 == 0 nên cho 1900 và 2100 là năm nhuận.
   Bài cũ tin10-bai19 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin10-bai19-moi",
 "hienTungPhan": true,
 "tieuDe": {
  "vi": "Bài 19. Câu lệnh rẽ nhánh if (khung Góc Lý Tin)",
  "en": "Lesson 19. The if statement (branching) (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng điểm một giải bóng đá (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A football league table (printed or projected) for the opening problem."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu; mạng Internet để mở trang tự học Tin có ô chạy Python (lần đầu bấm Chạy cần vài giây để tải Python).",
     "en": "Computer, TV or projector; Internet for the Tin self-study page with Python cells (the first Run takes a few seconds to load Python)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc lệnh if thành câu tiếng Anh, ô “Try it” và Worksheet 19. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “If …, … Otherwise, …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading if statements as English sentences, the “Try it” cells and Worksheet 19. Beginner classes: Level 1 – only the word list and the frame “If …, … Otherwise, …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "condition",
     "am": "/kənˈdɪʃn/",
     "nghia": "điều kiện",
     "cau": "The condition n % 2 == 0 checks for even numbers."
    },
    {
     "tu": "logical expression",
     "am": "/ˈlɒdʒɪkl ɪkˈspreʃn/",
     "nghia": "biểu thức lôgic",
     "cau": "A logical expression is either True or False."
    },
    {
     "tu": "Boolean",
     "am": "/ˈbuːliən/",
     "nghia": "kiểu lôgic (True/False)",
     "cau": "True and False are Boolean values."
    },
    {
     "tu": "comparison operator",
     "am": "/kəmˈpærɪsn ˈɒpəreɪtə(r)/",
     "nghia": "phép so sánh",
     "cau": "== and != are comparison operators."
    },
    {
     "tu": "conditional statement",
     "am": "/kənˈdɪʃənl ˈsteɪtmənt/",
     "nghia": "câu lệnh rẽ nhánh",
     "cau": "if is a conditional statement."
    },
    {
     "tu": "flowchart",
     "am": "/ˈfləʊtʃɑːt/",
     "nghia": "sơ đồ khối",
     "cau": "A diamond in a flowchart shows a condition."
    },
    {
     "tu": "indent",
     "am": "/ɪnˈdent/",
     "nghia": "thụt lề",
     "cau": "Indent the block of code under if."
    },
    {
     "tu": "otherwise",
     "am": "/ˈʌðəwaɪz/",
     "nghia": "nếu không thì",
     "cau": "If n is even, print Even; otherwise, print Odd."
    },
    {
     "tu": "leap year",
     "am": "/liːp jɪə(r)/",
     "nghia": "năm nhuận",
     "cau": "A leap year has 29 days in February."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc lệnh if",
       "en": "Reading an if statement"
      },
      "mau": [
       "If n is divisible by 2, the program prints Even.",
       "Otherwise, it prints Odd."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán giá trị lôgic",
       "en": "Predicting truth values"
      },
      "mau": [
       "I think 5 > 3 and 2 > 4 is False.",
       "x != 0 is True because x is 7."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sơ đồ khối",
       "en": "Describing a flowchart"
      },
      "mau": [
       "The diamond shows the condition.",
       "If the condition is True, the program follows the Yes arrow."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "There is a syntax error because the colon is missing.",
       "The indentation is wrong, so Python shows an IndentationError."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh if thành câu “If …, … Otherwise, …”, khi dự đoán giá trị biểu thức lôgic và khi giải thích lỗi thiếu dấu hai chấm, sai thụt lề.",
     "en": "Students use English when they read if statements as “If …, … Otherwise, …” sentences, predict truth values and explain missing colons and wrong indentation."
    }
   },
   "c4": {
    "content": {
     "vi": "Biểu thức lôgic; phép so sánh; and, or, not; câu lệnh if dạng thiếu và đủ; sơ đồ khối; thụt lề; bài toán chẵn lẻ, tiền điện bậc thang, mua cam, năm nhuận.",
     "en": "Logical expressions; comparison operators; and, or, not; short and full if; flowcharts; indentation; even/odd, tiered electricity bills, buying oranges, leap years."
    },
    "communication": {
     "vi": "Đọc lệnh if, dự đoán giá trị lôgic, mô tả sơ đồ khối, giải thích lỗi.",
     "en": "Read if statements, predict truth values, describe flowcharts, explain errors."
    },
    "cognition": {
     "vi": "Lập điều kiện cho bài toán thực tế; chọn dữ liệu kiểm thử đủ các nhánh.",
     "en": "Write conditions for real problems; choose test data for every branch."
    },
    "culture": {
     "vi": "Tính tiền điện bậc thang, tiết kiệm điện; dùng AI có trách nhiệm.",
     "en": "Calculate tiered electricity bills, save electricity; use AI responsibly."
    }
   },
   "phieu": {
    "tomTat": [
     "A logical expression has a Boolean value: True or False. Comparison operators: == != > < >= <=.",
     "Logical operators: and (True only if both are True), or (True if at least one is True), not (reverses the value).",
     "A conditional statement chooses what to do based on a condition. Short form: if condition: block. Full form: if condition: block1 else: block2.",
     "In Python, put a colon after the condition and indent the block under if and else.",
     "Test your program with data for every branch."
    ],
    "viDu": {
     "de": "Check whether a year is a leap year.",
     "buoc": [
      "Step 1 – y = int(input(\"Year: \"))",
      "Step 2 – Condition: (y % 4 == 0 and y % 100 != 0) or y % 400 == 0",
      "Step 3 – if the condition is True: print(\"Leap year\") else: print(\"Not a leap year\"). Test: 2024 → Leap year; 1900 → Not a leap year; 2000 → Leap year."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is the value of (5 > 3) and (2 > 4)?",
      "chon": [
       "True",
       "False",
       "5",
       "Error"
      ],
      "dung": 1,
      "dap": "B. False."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "condition",
        "điều kiện"
       ],
       [
        "indent",
        "thụt lề"
       ],
       [
        "flowchart",
        "sơ đồ khối"
       ],
       [
        "otherwise",
        "nếu không thì"
       ]
      ],
      "dap": "1 – điều kiện; 2 – thụt lề; 3 – sơ đồ khối; 4 – nếu không thì."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "In Python, = is used to compare two values.",
        "dung": false
       },
       {
        "en": "not (3 > 5) is True.",
        "dung": true
       },
       {
        "en": "A colon is needed after the condition of if.",
        "dung": true
       },
       {
        "en": "2100 is a leap year.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: if n % 2 ______ 0: print(\"Even\") ______: print(\"Odd\")",
      "dap": "==; else."
     },
     {
      "loai": "giaiThich",
      "de": "What test data would you use for the even/odd program? Explain in English.",
      "dap": "Example: I would test an even number like 8 and an odd number like 7, so both branches run. I would also test 0."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 19 (Câu lệnh rẽ nhánh if)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết và tính đúng biểu thức lôgic với phép so sánh, and, or, not.",
      "en": "Writes and evaluates logical expressions with comparisons, and, or, not."
     },
     {
      "vi": "Viết đúng câu lệnh if dạng thiếu, dạng đủ (dấu hai chấm, thụt lề).",
      "en": "Writes short and full if statements correctly (colon, indentation)."
     },
     {
      "vi": "Giải được bài toán chẵn lẻ, tiền điện, năm nhuận bằng Python.",
      "en": "Solves even/odd, electricity-bill and leap-year problems in Python."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: condition, logical expression, Boolean, indent, otherwise.",
      "en": "Uses the key words correctly: condition, logical expression, Boolean, indent, otherwise."
     },
     {
      "vi": "Đọc lệnh if thành câu “If …, … Otherwise, …”.",
      "en": "Reads an if statement as an “If …, … Otherwise, …” sentence."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức lôgic kiểm tra x nằm trong đoạn [1; 10].",
      "en": "Write a logical expression that checks x is in the interval [1; 10]."
     },
     {
      "vi": "Đọc lệnh if của bài chẵn lẻ thành một câu tiếng Anh.",
      "en": "Read the even/odd if statement as one English sentence."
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
     "vi": "Đặt tình huống tính điểm thắng – hoà – thua; dự đoán cách máy tính quyết định.",
     "en": "Set the win–draw–loss points problem; predict how a computer decides."
    },
    "noiDung": {
     "vi": "Bảng điểm bóng đá; câu dự đoán.",
     "en": "Football table; prediction question."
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
     "vi": "Chạy các nhiệm vụ số chẵn lẻ, năm nhuận; sửa dữ liệu vào.",
     "en": "Run the odd/even and leap-year tasks; change the input."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai19.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai19.html; output table."
    },
    "sanPham": {
     "vi": "Bảng dữ liệu vào – kết quả.",
     "en": "An input–output table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, sửa mã trong ô Python, chạy và ghi kết quả.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, edit the code in the Python cell, run it and record the output.",
      "noi": [
       [
        "Change one line at a time.",
        "Mỗi lần chỉ sửa một dòng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm chạy mã trên máy hoặc điện thoại, ghi kết quả vào bảng.",
      "en": "Groups run the code on a computer or phone and fill in the table.",
      "noi": [
       [
        "Run the code and record the output.",
        "Chạy mã và ghi kết quả."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc kết quả; các nhóm khác so sánh.",
      "en": "One group reads its output; the others compare.",
      "noi": [
       [
        "Our output is…",
        "Kết quả của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy tắc thấy được từ kết quả chạy.",
      "en": "T points out the rule shown by the output.",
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
     "vi": "Lập bảng kiểm thử năm nhuận, tìm trường hợp đặc biệt.",
     "en": "Make a leap-year test table and find the special cases."
    },
    "noiDung": {
     "vi": "Ô Python, bảng kiểm thử.",
     "en": "Python cell, test table."
    },
    "sanPham": {
     "vi": "Bảng kiểm thử hoàn chỉnh.",
     "en": "A completed test table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so kết quả dự đoán với kết quả chạy, thử thêm bộ dữ liệu kiểm thử.",
      "en": "T sets the task (slides 8–8): ask Ss to compare predicted and actual output and try extra test data.",
      "noi": [
       [
        "Predict the output before you run it.",
        "Dự đoán kết quả trước khi chạy."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lập bảng dự đoán – kết quả, tìm trường hợp chương trình chạy sai.",
      "en": "Groups make a prediction–output table and look for cases where the program fails.",
      "noi": [
       [
        "Try another test case.",
        "Thử một bộ dữ liệu khác."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày bảng và giải thích chỗ khác nhau.",
      "en": "Groups present the table and explain any differences.",
      "noi": [
       [
        "The output matches our prediction.",
        "Kết quả khớp với dự đoán."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm thử với nhiều bộ dữ liệu, kể cả trường hợp đặc biệt.",
      "en": "T concludes: test with many inputs, including special cases.",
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
     "vi": "Kiến thức: câu lệnh rẽ nhánh if",
     "en": "Explain: the if statement"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cú pháp if, if … else, biểu thức logic song ngữ; đọc mã mẫu.",
     "en": "State if and if … else syntax and logical expressions in both languages; read sample code."
    },
    "noiDung": {
     "vi": "if <điều kiện>: khối lệnh (lùi 4 dấu cách); else: …; and, or, not; ==, !=, <, >.",
     "en": "if <condition>: block (4-space indent); else: …; and, or, not; ==, !=, <, >."
    },
    "sanPham": {
     "vi": "Vở ghi, mã mẫu.",
     "en": "Notes and sample code."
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
        "Read the code line by line.",
        "Đọc mã từng dòng."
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
     "vi": "Phản biện mã năm nhuận do AI viết thiếu điều kiện.",
     "en": "Question AI leap-year code with a missing condition."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Python.",
     "en": "The AI code and the Python cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, mã đã sửa.",
     "en": "The bug named and the fixed code."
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
      "vi": "Nhóm tìm lỗi, chạy thử mã của AI trên trang để kiểm chứng, viết câu lệnh mới cho AI.",
      "en": "Groups find the mistake, run the AI code on the site to check it and write a new prompt.",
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
      "vi": "GV chốt: AI có thể sai, luôn chạy thử và kiểm thử mã do AI viết.",
      "en": "T concludes: AI can be wrong, so always run and test code that AI writes.",
      "noi": [
       [
        "We test AI code before we use it.",
        "Ta chạy thử mã của AI trước khi dùng."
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
     "vi": "Luyện tập đọc mã, viết chương trình tính điểm bóng đá; củng cố từ vựng.",
     "en": "Practise reading code and write the football points program; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Chương trình, phiếu ra lớp.",
     "en": "Programs and exit tickets."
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
    "vi": "Chủ đề F. Giải quyết vấn đề với sự trợ giúp của máy tính",
    "en": "Topic F. Problem solving with computers"
   },
   "tieu": {
    "vi": "Bài 19. Câu lệnh rẽ nhánh if",
    "en": "Lesson 19. The if statement (branching)"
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
      "vi": "Bảng điểm giải bóng đá của lớp → chạy và sửa chương trình if trên trang tự học → tự rút ra cú pháp if … else và cách kiểm thử → phản biện mã do AI viết",
      "en": "The class football league table → run and edit if programs on the self-study page → work out if … else syntax and how to test it yourself → question code written by AI"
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
     "Good morning, class. In our football league, a win gets three points, a draw one, a loss zero. How would a computer decide?",
     "Chào cả lớp. Giải bóng đá của lớp: thắng 3 điểm, hoà 1, thua 0. Máy tính quyết định điểm thế nào?"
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
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai19.html (ô Python chạy trên trình duyệt bằng Pyodide; nhiệm vụ số chẵn lẻ, tiền điện, mua cam, năm nhuận). Bài cũ (tin10-bai19) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** biểu thức logic, phép so sánh và câu lệnh rẽ nhánh if, if … else.",
       "en": "**Recognise** logical expressions, comparison operators and if and if … else statements."
      },
      {
       "vi": "**Chạy, sửa chương trình có if trên trang tự học** và kiểm thử bằng nhiều bộ dữ liệu.",
       "en": "**Run and edit programs with if on the self-study page** and test them with several inputs."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã có rẽ nhánh.",
       "en": "**Read and explain a branching program in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: tìm trường hợp sai bằng kiểm thử.",
       "en": "**Judge code written by AI**: find the failing case by testing."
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
         "vi": "Tình huống bảng điểm bóng đá; dự đoán",
         "en": "The football points problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã if trên trang tự học",
         "en": "Run if code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng kiểm thử năm nhuận",
         "en": "A leap-year test table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Câu lệnh if song ngữ",
         "en": "The if statement in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã sai của AI",
         "en": "Fix AI code"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, bài vận dụng",
         "en": "Practice test with solutions on the site, applications"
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
         "vi": "logical expression",
         "en": "logical expression"
        },
        {
         "vi": "/ˈlɒdʒɪkl ɪkˈspreʃn/",
         "en": "/ˈlɒdʒɪkl ɪkˈspreʃn/"
        },
        {
         "vi": "biểu thức lôgic",
         "en": "biểu thức lôgic"
        }
       ],
       [
        {
         "vi": "Boolean",
         "en": "Boolean"
        },
        {
         "vi": "/ˈbuːliən/",
         "en": "/ˈbuːliən/"
        },
        {
         "vi": "kiểu lôgic (True/False)",
         "en": "kiểu lôgic (True/False)"
        }
       ],
       [
        {
         "vi": "comparison operator",
         "en": "comparison operator"
        },
        {
         "vi": "/kəmˈpærɪsn ˈɒpəreɪtə(r)/",
         "en": "/kəmˈpærɪsn ˈɒpəreɪtə(r)/"
        },
        {
         "vi": "phép so sánh",
         "en": "phép so sánh"
        }
       ],
       [
        {
         "vi": "conditional statement",
         "en": "conditional statement"
        },
        {
         "vi": "/kənˈdɪʃənl ˈsteɪtmənt/",
         "en": "/kənˈdɪʃənl ˈsteɪtmənt/"
        },
        {
         "vi": "câu lệnh rẽ nhánh",
         "en": "câu lệnh rẽ nhánh"
        }
       ],
       [
        {
         "vi": "flowchart",
         "en": "flowchart"
        },
        {
         "vi": "/ˈfləʊtʃɑːt/",
         "en": "/ˈfləʊtʃɑːt/"
        },
        {
         "vi": "sơ đồ khối",
         "en": "sơ đồ khối"
        }
       ],
       [
        {
         "vi": "indent",
         "en": "indent"
        },
        {
         "vi": "/ɪnˈdent/",
         "en": "/ɪnˈdent/"
        },
        {
         "vi": "thụt lề",
         "en": "thụt lề"
        }
       ],
       [
        {
         "vi": "otherwise",
         "en": "otherwise"
        },
        {
         "vi": "/ˈʌðəwaɪz/",
         "en": "/ˈʌðəwaɪz/"
        },
        {
         "vi": "nếu không thì",
         "en": "nếu không thì"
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
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ],
    [
     "logical expression",
     "/ˈlɒdʒɪkl ɪkˈspreʃn/",
     "biểu thức lôgic"
    ],
    [
     "Boolean",
     "/ˈbuːliən/",
     "kiểu lôgic (True/False)"
    ],
    [
     "comparison operator",
     "/kəmˈpærɪsn ˈɒpəreɪtə(r)/",
     "phép so sánh"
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
    "vi": "Tình huống: tính điểm giải bóng đá",
    "en": "Problem: points in a football league"
   },
   "khoi": [
    {
     "p": {
      "vi": "Giải bóng đá của lớp: thắng được 3 điểm, hoà 1 điểm, thua 0 điểm. Thầy muốn máy tính tự tính điểm sau mỗi trận từ số bàn thắng và bàn thua.",
      "en": "In our class football league a win gets 3 points, a draw 1, a loss 0. We want the computer to work out the points after each match from goals for and against."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Trận",
        "en": "Match"
       },
       {
        "vi": "Bàn thắng",
        "en": "Goals for"
       },
       {
        "vi": "Bàn thua",
        "en": "Goals against"
       },
       {
        "vi": "Điểm",
        "en": "Points"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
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
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Để máy tính chọn đúng số điểm, chương trình cần",
       "en": "To pick the right points, the program needs"
      },
      "chon": [
       {
        "vi": "so sánh bàn thắng với bàn thua rồi rẽ theo từng trường hợp.",
        "en": "to compare goals for and against and branch for each case."
       },
       {
        "vi": "cộng bàn thắng với bàn thua.",
        "en": "to add goals for and against."
       },
       {
        "vi": "luôn in ra 3.",
        "en": "to always print 3."
       },
       {
        "vi": "lặp lại 90 phút.",
        "en": "to repeat for 90 minutes."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là câu lệnh rẽ nhánh: nếu … thì … nếu không thì …",
       "en": "That is a branching statement: if … then … otherwise …"
      }
     }
    }
   ],
   "giang": [
    [
     "The computer must choose what to do.",
     "Máy tính phải chọn việc cần làm."
    ]
   ],
   "meo": "Có thể lấy bảng điểm thật của giải bóng đá trường để học sinh hứng thú hơn."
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
      "vi": "Hôm nay ta còn viết chương trình kiểm tra một năm có phải năm nhuận không. Thử đoán trước: năm 1900 có phải năm nhuận không? (Năm nhuận thường chia hết cho 4.)",
      "en": "Today we will also write a program that checks whether a year is a leap year. Guess first: was 1900 a leap year? (Leap years are usually divisible by 4.)"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Có, vì 1900 chia hết cho 4.",
       "en": "A. Yes, because 1900 is divisible by 4."
      },
      {
       "vi": "B. Không.",
       "en": "B. No."
      },
      {
       "vi": "C. Không biết được.",
       "en": "C. We can't tell."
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
   "meo": "Đáp án B: chia hết cho 100 mà không chia hết cho 400 thì không nhuận."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thực hành trên trang tự học",
    "en": "Practise on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Câu lệnh rẽ nhánh if – trang tự học Tin 10 Bài 19 (ô Python chạy trên trình duyệt)",
       "en": "The if statement – Tin 10 Lesson 19 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai19.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: mở thử trang, ô Nhiệm vụ 1 với n = 17 in ra “Số đã nhập là số lẻ.”",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: chạy với n = 17, rồi sửa dữ liệu vào thành 0, 8, 25. Ghi kết quả.",
        "en": "Task 1: run with n = 17, then change the input to 0, 8 and 25. Record the output."
       },
       {
        "vi": "Vận dụng 2 (năm nhuận): chạy với 2100, rồi thử 2024, 2023, 2000, 1900.",
        "en": "Application 2 (leap years): run with 2100, then try 2024, 2023, 2000 and 1900."
       },
       {
        "vi": "Bỏ dấu hai chấm sau if hoặc bỏ lùi đầu dòng rồi chạy: thông báo lỗi là gì?",
        "en": "Remove the colon after if, or the indent, and run: what error appears?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the input and run it again.",
     "Đổi dữ liệu vào và chạy lại."
    ]
   ],
   "lenh": [
    [
     "Predict the output before you press Run.",
     "Dự đoán kết quả trước khi bấm Chạy."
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
    "vi": "Bảng kết quả của nhóm",
    "en": "Your group's output table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Chương trình",
        "en": "Program"
       },
       {
        "vi": "Dữ liệu vào",
        "en": "Input"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chẵn lẻ",
         "en": "Odd or even"
        },
        {
         "vi": "17",
         "en": "17"
        },
        {
         "vi": "số lẻ",
         "en": "odd"
        }
       ],
       [
        {
         "vi": "Chẵn lẻ",
         "en": "Odd or even"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "số chẵn",
         "en": "even"
        }
       ],
       [
        {
         "vi": "Năm nhuận",
         "en": "Leap year"
        },
        {
         "vi": "2024",
         "en": "2024"
        },
        {
         "vi": "nhuận",
         "en": "leap"
        }
       ],
       [
        {
         "vi": "Năm nhuận",
         "en": "Leap year"
        },
        {
         "vi": "1900",
         "en": "1900"
        },
        {
         "vi": "không nhuận",
         "en": "not leap"
        }
       ],
       [
        {
         "vi": "Năm nhuận",
         "en": "Leap year"
        },
        {
         "vi": "2000",
         "en": "2000"
        },
        {
         "vi": "nhuận",
         "en": "leap"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The same program gives different outputs for different inputs.",
     "Cùng chương trình cho kết quả khác nhau với dữ liệu khác nhau."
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
    "vi": "Kiểm thử chương trình năm nhuận",
    "en": "Testing the leap-year program"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Năm",
        "en": "Year"
       },
       {
        "vi": "Chia hết cho 4?",
        "en": "÷ 4?"
       },
       {
        "vi": "Chia hết cho 100?",
        "en": "÷ 100?"
       },
       {
        "vi": "Chia hết cho 400?",
        "en": "÷ 400?"
       },
       {
        "vi": "Nhuận?",
        "en": "Leap?"
       }
      ],
      "hang": [
       [
        {
         "vi": "2023",
         "en": "2023"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "2024",
         "en": "2024"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "1900",
         "en": "1900"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "2000",
         "en": "2000"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: phải thử đủ các trường hợp đặc biệt (1900, 2000), không chỉ năm thường.",
      "en": "Conclusion: we must test the special cases (1900, 2000), not just ordinary years."
     }
    }
   ],
   "giang": [
    [
     "Always test the special cases.",
     "Luôn thử các trường hợp đặc biệt."
    ]
   ],
   "meo": "Năng lực số: thiết kế bộ dữ liệu kiểm thử, đối chiếu kết quả."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Câu lệnh rẽ nhánh if",
    "en": "The if statement"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biểu thức logic có giá trị True (đúng) hoặc False (sai); dùng phép so sánh ==, !=, <, <=, >, >= và phép logic and, or, not.",
       "en": "A logical expression is True or False; it uses ==, !=, <, <=, >, >= and the operators and, or, not."
      },
      {
       "vi": "Khối lệnh sau if, else lùi vào 4 dấu cách. Dạng thiếu: khối lệnh chỉ chạy khi điều kiện đúng. Dạng đủ: đúng chạy khối 1, sai chạy khối 2.",
       "en": "The block after if or else is indented 4 spaces. Short form: the block runs only when the condition is True. Full form: block 1 runs if True, block 2 if False."
      }
     ]
    },
    {
     "ma": {
      "vi": "# Dạng thiếu\nif <điều kiện>:\n    <khối lệnh>\n\n# Dạng đủ\nif <điều kiện>:\n    <khối lệnh 1>\nelse:\n    <khối lệnh 2>",
      "en": "# Short form\nif <condition>:\n    <block>\n\n# Full form\nif <condition>:\n    <block 1>\nelse:\n    <block 2>"
     }
    }
   ],
   "giang": [
    [
     "Don't forget the colon and the indent.",
     "Đừng quên dấu hai chấm và thụt lề."
    ]
   ],
   "lenh": [
    [
     "Read this if statement aloud in English.",
     "Đọc to câu lệnh if này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "conditional statement",
     "/kənˈdɪʃənl ˈsteɪtmənt/",
     "câu lệnh rẽ nhánh"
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
    "vi": "Mã mẫu: điểm bóng đá",
    "en": "Sample code: football points"
   },
   "khoi": [
    {
     "ma": {
      "vi": "ban_thang = int(input())\nban_thua = int(input())\nif ban_thang > ban_thua:\n    diem = 3\nelse:\n    if ban_thang == ban_thua:\n        diem = 1\n    else:\n        diem = 0\nprint(diem)",
      "en": "goals_for = int(input())\ngoals_against = int(input())\nif goals_for > goals_against:\n    points = 3\nelse:\n    if goals_for == goals_against:\n        points = 1\n    else:\n        points = 0\nprint(points)"
     }
    },
    {
     "ds": [
      {
       "vi": "2 – 1 → 3 điểm; 1 – 1 → 1 điểm; 0 – 2 → 0 điểm.",
       "en": "2–1 → 3 points; 1–1 → 1 point; 0–2 → 0 points."
      },
      {
       "vi": "Gõ mã này vào ô Vận dụng 1 trên trang tự học để chạy thử.",
       "en": "Type this into the Application 1 cell on the self-study page to try it."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "If it is not a win, we check again: a draw or a loss.",
     "Nếu không thắng, ta xét tiếp: hoà hay thua."
    ]
   ],
   "meo": "Ba trường hợp nên dùng một if … else nằm trong khối else, đúng nội dung SGK (chỉ học if và if … else). Học sinh khá có thể biết thêm cách viết gọn if … elif … else."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Mã này của AI đúng hay sai?",
    "en": "Is this AI code right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: kiểm tra năm nhuận. Chatbot viết: if n % 4 == 0: print(\"nhuận\") else: print(\"không nhuận\").",
      "en": "Task: check for a leap year. A chatbot writes: if n % 4 == 0: print(\"leap\") else: print(\"not leap\")."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của mã AI là gì?",
       "en": "What is wrong with the AI code?"
      },
      "chon": [
       {
        "vi": "Thiếu điều kiện về 100 và 400: với 1900, 2100 mã báo nhuận là sai.",
        "en": "It misses the 100 and 400 rule: it wrongly says 1900 and 2100 are leap years."
       },
       {
        "vi": "Sai cú pháp.",
        "en": "A syntax error."
       },
       {
        "vi": "Không in ra gì.",
        "en": "It prints nothing."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy mã AI với 1900 trên trang: in “nhuận”, khác bảng kiểm thử. Sửa: n % 400 == 0 or (n % 4 == 0 and n % 100 != 0).",
       "en": "Run the AI code with 1900 on the page: it prints “leap”, unlike the test table. Fix: n % 400 == 0 or (n % 4 == 0 and n % 100 != 0)."
      }
     }
    }
   ],
   "giang": [
    [
     "Code that runs is not always correct.",
     "Mã chạy được chưa chắc đã đúng."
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
     "ma": {
      "vi": "x = 7\nif x > 5 and x % 2 == 0:\n    print(\"A\")\nelse:\n    print(\"B\")",
      "en": "x = 7\nif x > 5 and x % 2 == 0:\n    print(\"A\")\nelse:\n    print(\"B\")"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đoạn mã trên in ra",
       "en": "The code above prints"
      },
      "chon": [
       {
        "vi": "B.",
        "en": "B."
       },
       {
        "vi": "A.",
        "en": "A."
       },
       {
        "vi": "A rồi B.",
        "en": "A then B."
       },
       {
        "vi": "Báo lỗi.",
        "en": "An error."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "7 > 5 đúng nhưng 7 % 2 == 0 sai, nên and cho False, in B.",
       "en": "7 > 5 is True but 7 % 2 == 0 is False, so and gives False and B is printed."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 19 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 19 practice test with solutions on Góc Lý Tin."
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
    "vi": "Rẽ nhánh quanh ta",
    "en": "Branching around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết chương trình tính điểm bóng đá ở bước 4 vào ô Vận dụng 1, thử 3 trận.",
       "en": "Write the football points program from step 4 in the Application 1 cell and test 3 matches."
      },
      {
       "vi": "Ứng dụng ngân hàng: nếu số dư không đủ thì từ chối giao dịch.",
       "en": "Banking apps: if the balance is too low, the payment is refused."
      },
      {
       "vi": "Đèn giao thông thông minh: nếu có xe chờ thì bật đèn xanh sớm hơn.",
       "en": "Smart traffic lights: if cars are waiting, turn green sooner."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nêu một quyết định “nếu … thì …” em gặp hằng ngày.",
      "en": "Discuss: give an “if … then …” decision you make every day."
     }
    }
   ],
   "giang": [
    [
     "Computers make decisions with if.",
     "Máy tính ra quyết định bằng if."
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
        "condition",
        "điều kiện"
       ],
       [
        "logical expression",
        "biểu thức lôgic"
       ],
       [
        "Boolean",
        "kiểu lôgic (True/False)"
       ],
       [
        "comparison operator",
        "phép so sánh"
       ],
       [
        "conditional statement",
        "câu lệnh rẽ nhánh"
       ],
       [
        "flowchart",
        "sơ đồ khối"
       ],
       [
        "indent",
        "thụt lề"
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
       "vi": "Viết cú pháp if … else và đọc bằng tiếng Anh.",
       "en": "Write the if … else syntax and read it in English."
      },
      {
       "vi": "Vì sao phải lùi đầu dòng khối lệnh?",
       "en": "Why must the block be indented?"
      },
      {
       "vi": "Viết điều kiện kiểm tra n là số dương chẵn.",
       "en": "Write a condition for “n is a positive even number”."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: n > 0 and n % 2 == 0.",
      "en": "Answer to question 3: n > 0 and n % 2 == 0."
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
      "vi": "Bài sau: câu lệnh lặp for. Về nhà làm hết các ô vận dụng trên trang tự học Bài 19 và đề tự luyện.",
      "en": "Next lesson: the for loop. At home, finish the application cells on the Lesson 19 self-study page and the practice test."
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
