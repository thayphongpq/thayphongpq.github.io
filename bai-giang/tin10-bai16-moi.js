/* Bài giảng song ngữ – Bài 16. Ngôn ngữ lập trình bậc cao và Python – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai16.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: print(5 + 2*7) in 19 (nhân trước cộng sau). 90*60 = 5400 giây. 10 + 13 = 23; 20 − 7 = 13; 3*10 − 16 = 14; 12/5 + 13/6 = 4.566666666666666. 1*3*5*7 = 105. print("5 + 2*7") in nguyên văn 5 + 2*7. 2 + 3*4 − 1 = 13. 7 × 10 = 70.
   Bài cũ tin10-bai16 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin10-bai16-moi",
 "tieuDe": {
  "vi": "Bài 16. Ngôn ngữ lập trình bậc cao và Python (khung Góc Lý Tin)",
  "en": "Lesson 16. High-level programming languages and Python (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Đồng hồ bấm giờ trận đấu (thật hoặc hình) làm tình huống mở đầu.",
     "en": "A match stopwatch (real or a picture) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô “Try it” chạy Python trên web và Worksheet 16. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên kiểu dữ liệu.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the “Try it” in-browser Python cells and Worksheet 16. Beginner classes: Level 1 – only the word list and the data-type names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "programming language",
     "am": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ lập trình",
     "cau": "Python is a popular programming language."
    },
    {
     "tu": "high-level",
     "am": "/ˌhaɪ ˈlevl/",
     "nghia": "bậc cao",
     "cau": "High-level languages are close to human language."
    },
    {
     "tu": "machine language",
     "am": "/məˈʃiːn ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ máy",
     "cau": "Machine language uses only 0s and 1s."
    },
    {
     "tu": "compiler",
     "am": "/kəmˈpaɪlə(r)/",
     "nghia": "chương trình dịch",
     "cau": "A compiler translates a program into machine language."
    },
    {
     "tu": "interactive mode",
     "am": "/ˌɪntərˈæktɪv məʊd/",
     "nghia": "chế độ gõ lệnh trực tiếp",
     "cau": "In interactive mode, Python runs each command at once."
    },
    {
     "tu": "script mode",
     "am": "/skrɪpt məʊd/",
     "nghia": "chế độ soạn chương trình",
     "cau": "In script mode, we save the program in a .py file."
    },
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "Integer, float, string and Boolean are data types."
    },
    {
     "tu": "string",
     "am": "/strɪŋ/",
     "nghia": "xâu kí tự",
     "cau": "A string is written in quotation marks."
    },
    {
     "tu": "operator",
     "am": "/ˈɒpəreɪtə(r)/",
     "nghia": "phép toán",
     "cau": "// is the integer division operator."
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
       "A programming language is a language for writing programs.",
       "A string is a sequence of characters in quotation marks."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Interactive mode runs one command at a time, but script mode runs a whole file.",
       "High-level languages are easier to read than machine language."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán kết quả",
       "en": "Predicting results"
      },
      "mau": [
       "I think 17 // 5 gives 3.",
       "The result is a string because it has quotation marks."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Open IDLE, choose File > New File and type the program.",
       "Press F5 to run the program."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi dự đoán kết quả lệnh Python, đọc thông báo lỗi tiếng Anh (SyntaxError) và giải thích vì sao lệnh sai.",
     "en": "Students use English when they predict Python results, read English error messages (SyntaxError) and explain why a command is wrong."
    }
   },
   "c4": {
    "content": {
     "vi": "Ngôn ngữ lập trình: máy, hợp ngữ, bậc cao; Python; môi trường lập trình IDLE; hai chế độ; kiểu dữ liệu cơ bản; phép toán; lệnh print().",
     "en": "Programming languages: machine, assembly, high-level; Python; the IDLE environment; two modes; basic data types; operators; print()."
    },
    "communication": {
     "vi": "Định nghĩa, so sánh, dự đoán kết quả, hướng dẫn thao tác.",
     "en": "Define, compare, predict results, give instructions."
    },
    "cognition": {
     "vi": "Dự đoán và kiểm tra kết quả biểu thức; tìm lỗi cú pháp.",
     "en": "Predict and test expressions; find syntax errors."
    },
    "culture": {
     "vi": "Python miễn phí, mã nguồn mở, dùng rộng rãi; dùng AI để học lập trình có trách nhiệm.",
     "en": "Python is free, open source and widely used; use AI responsibly when learning to code."
    }
   },
   "phieu": {
    "tomTat": [
     "A programming language is used to write programs. Machine language uses 0s and 1s; assembly language uses short abbreviations; high-level languages are close to human language and need a compiler or interpreter.",
     "Python is a free, open-source high-level language with simple syntax and many libraries.",
     "IDLE is a Python programming environment with two modes: interactive mode (>>> prompt, one command at a time) and script mode (a .py file, run with F5).",
     "Basic data types: int (integer), float (real number), str (string, in quotation marks), bool (True / False).",
     "Operators: + − * / // (integer division) % (remainder) ** (power). print() shows results on the screen."
    ],
    "viDu": {
     "de": "Predict and check: print(17 // 5, 17 % 5, 2 ** 3)",
     "buoc": [
      "Step 1 – 17 // 5 is integer division: 3.",
      "Step 2 – 17 % 5 is the remainder: 2; 2 ** 3 is 2 to the power 3: 8.",
      "Step 3 – Run it: the screen shows 3 2 8."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is the data type of \"10\" (with quotation marks)?",
      "chon": [
       "int",
       "float",
       "str",
       "bool"
      ],
      "dung": 2,
      "dap": "C. str (string)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "compiler",
        "chương trình dịch"
       ],
       [
        "script mode",
        "chế độ soạn chương trình"
       ],
       [
        "string",
        "xâu kí tự"
       ],
       [
        "operator",
        "phép toán"
       ]
      ],
      "dap": "1 – chương trình dịch; 2 – chế độ soạn chương trình; 3 – xâu kí tự; 4 – phép toán."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Python is a high-level programming language.",
        "dung": true
       },
       {
        "en": "In interactive mode, you must save the program first.",
        "dung": false
       },
       {
        "en": "10 % 3 gives 1.",
        "dung": true
       },
       {
        "en": "print(\"5\" + 3) gives 8.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: 7 / 2 = ______ ; 7 // 2 = ______ ; 7 % 2 = ______.",
      "dap": "3.5; 3; 1."
     },
     {
      "loai": "giaiThich",
      "de": "Why is Python a good first programming language? Write two English sentences.",
      "dap": "Example: Python has simple syntax that is close to English. It is free and has many libraries."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 16 (Ngôn ngữ lập trình bậc cao và Python)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm và phân loại ngôn ngữ lập trình; đặc điểm Python.",
      "en": "Explains and classifies programming languages; describes Python."
     },
     {
      "vi": "Sử dụng được IDLE ở hai chế độ.",
      "en": "Uses IDLE in both modes."
     },
     {
      "vi": "Nhận biết kiểu dữ liệu, tính đúng biểu thức với các phép toán, dùng print().",
      "en": "Recognises data types, evaluates expressions and uses print()."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: high-level, compiler, interactive / script mode, data type, string.",
      "en": "Uses the key words correctly: high-level, compiler, interactive / script mode, data type, string."
     },
     {
      "vi": "Đọc được thông báo lỗi và dự đoán kết quả bằng câu “I think … gives …”.",
      "en": "Reads error messages and predicts results with “I think … gives …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết kết quả của print(2 ** 4, 9 // 2).",
      "en": "Write the output of print(2 ** 4, 9 // 2)."
     },
     {
      "vi": "Nêu một điểm khác nhau giữa chế độ gõ lệnh và chế độ soạn chương trình.",
      "en": "Give one difference between interactive mode and script mode."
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
     "vi": "Đặt tình huống đổi thời gian trận đấu ra giây; dự đoán print(5 + 2*7).",
     "en": "Set the match-time problem; predict print(5 + 2*7)."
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
     "vi": "Chạy chương trình đầu tiên, Luyện tập 1, Luyện tập 3; sửa lời chào.",
     "en": "Run the first program, Practice 1 and Practice 3; change the greeting."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai16.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai16.html; output table."
    },
    "sanPham": {
     "vi": "Bảng lệnh – kết quả.",
     "en": "A command–output table."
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
     "vi": "So sánh kết quả Python với phép tính Toán; nhận xét thứ tự phép tính và phép chia.",
     "en": "Compare Python's results with maths; note the order of operations and division."
    },
    "noiDung": {
     "vi": "Ô Luyện tập 1, bảng so sánh.",
     "en": "Practice 1 cell, comparison table."
    },
    "sanPham": {
     "vi": "Bảng so sánh hoàn chỉnh.",
     "en": "A completed comparison table."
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
      "en": "T concludes: test with many inputs, including special cases.sult holds within the uncertainty.",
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
     "vi": "Kiến thức: ngôn ngữ lập trình bậc cao và Python",
     "en": "Explain: high-level programming languages and Python"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ngôn ngữ bậc cao, Python, chế độ dòng lệnh và chương trình, lệnh print song ngữ; đọc mã mẫu.",
     "en": "State high-level language, Python, command line and program modes and print in both languages; read sample code."
    },
    "noiDung": {
     "vi": "Ngôn ngữ bậc cao gần ngôn ngữ tự nhiên, cần dịch; print(…); + − * /; xâu trong dấu nháy.",
     "en": "High-level languages are close to human language and need translating; print(…); + − * /; strings in quotes."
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
     "vi": "Phản biện lệnh print do AI viết đặt biểu thức trong dấu nháy.",
     "en": "Question an AI print command that puts the expression in quotes."
    },
    "noiDung": {
     "vi": "Mã của AI, ô chương trình đầu tiên.",
     "en": "The AI code and the first program cell."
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
     "vi": "Luyện tập tính bằng Python, làm Vận dụng 1, 2; củng cố từ vựng.",
     "en": "Practise calculating with Python and do Applications 1 and 2; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, applications, card game, exit ticket."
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
    "vi": "Bài 16. Ngôn ngữ lập trình bậc cao và Python",
    "en": "Lesson 16. High-level programming languages and Python"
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
      "vi": "Nhờ máy tính đổi thời gian trận đấu ra giây → chạy chương trình Python đầu tiên trên trang tự học → so phép tính Python với phép tính Toán → phản biện lệnh in do AI viết",
      "en": "Asking the computer to turn match time into seconds → run a first Python program on the self-study page → compare Python sums with maths → question a print command written by AI"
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
     "Good morning, class. A football match lasts ninety minutes. How many seconds is that? Let's ask the computer in its own language.",
     "Chào cả lớp. Một trận bóng dài 90 phút. Đó là bao nhiêu giây? Hãy hỏi máy tính bằng ngôn ngữ của nó."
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
     "programming language",
     "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
     "ngôn ngữ lập trình"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai16.html (ô Python chạy trên trình duyệt bằng Pyodide; chương trình đầu tiên, phép tính, in xâu và số, xâu ba dấu nháy, bảng nhân 7). Bài cũ (tin10-bai16) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** ngôn ngữ lập trình bậc cao, Python và hai chế độ làm việc (dòng lệnh, chương trình).",
       "en": "**Recognise** high-level programming languages, Python and its two modes (command line and program)."
      },
      {
       "vi": "**Chạy, sửa chương trình Python đầu tiên trên trang tự học**: lệnh print, phép tính số học, xâu kí tự.",
       "en": "**Run and edit a first Python program on the self-study page**: print, arithmetic and strings."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một lệnh print đơn giản.",
       "en": "**Read and explain a simple print command in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phân biệt in xâu và in giá trị biểu thức.",
       "en": "**Judge code written by AI**: tell printing a string from printing the value of an expression."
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
         "vi": "Tình huống đổi 90 phút ra giây; dự đoán",
         "en": "Turning 90 minutes into seconds; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy chương trình đầu tiên trên trang tự học",
         "en": "Run a first program on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng so sánh phép tính Toán và Python",
         "en": "A table comparing maths and Python"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Ngôn ngữ bậc cao, Python song ngữ",
         "en": "High-level languages and Python in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lệnh in của AI",
         "en": "Fix the AI print command"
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
         "vi": "programming language",
         "en": "programming language"
        },
        {
         "vi": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
         "en": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ lập trình",
         "en": "ngôn ngữ lập trình"
        }
       ],
       [
        {
         "vi": "high-level",
         "en": "high-level"
        },
        {
         "vi": "/ˌhaɪ ˈlevl/",
         "en": "/ˌhaɪ ˈlevl/"
        },
        {
         "vi": "bậc cao",
         "en": "bậc cao"
        }
       ],
       [
        {
         "vi": "machine language",
         "en": "machine language"
        },
        {
         "vi": "/məˈʃiːn ˈlæŋɡwɪdʒ/",
         "en": "/məˈʃiːn ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ máy",
         "en": "ngôn ngữ máy"
        }
       ],
       [
        {
         "vi": "compiler",
         "en": "compiler"
        },
        {
         "vi": "/kəmˈpaɪlə(r)/",
         "en": "/kəmˈpaɪlə(r)/"
        },
        {
         "vi": "chương trình dịch",
         "en": "chương trình dịch"
        }
       ],
       [
        {
         "vi": "interactive mode",
         "en": "interactive mode"
        },
        {
         "vi": "/ˌɪntərˈæktɪv məʊd/",
         "en": "/ˌɪntərˈæktɪv məʊd/"
        },
        {
         "vi": "chế độ gõ lệnh trực tiếp",
         "en": "chế độ gõ lệnh trực tiếp"
        }
       ],
       [
        {
         "vi": "script mode",
         "en": "script mode"
        },
        {
         "vi": "/skrɪpt məʊd/",
         "en": "/skrɪpt məʊd/"
        },
        {
         "vi": "chế độ soạn chương trình",
         "en": "chế độ soạn chương trình"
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
         "vi": "string",
         "en": "string"
        },
        {
         "vi": "/strɪŋ/",
         "en": "/strɪŋ/"
        },
        {
         "vi": "xâu kí tự",
         "en": "xâu kí tự"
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
     "programming language",
     "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
     "ngôn ngữ lập trình"
    ],
    [
     "high-level",
     "/ˌhaɪ ˈlevl/",
     "bậc cao"
    ],
    [
     "machine language",
     "/məˈʃiːn ˈlæŋɡwɪdʒ/",
     "ngôn ngữ máy"
    ],
    [
     "compiler",
     "/kəmˈpaɪlə(r)/",
     "chương trình dịch"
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
    "vi": "Tình huống: một trận đấu dài bao nhiêu giây?",
    "en": "Problem: how many seconds is a match?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trận bóng đá dài 90 phút. Em muốn máy tính tính ra số giây. Máy tính chỉ hiểu dãy bit 0 và 1, còn em nói tiếng Việt. Làm sao để hai bên hiểu nhau?",
      "en": "A football match lasts 90 minutes. You want the computer to work out the seconds. The computer only understands bits, 0 and 1, and you speak Vietnamese. How can you understand each other?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách “nói” với máy tính",
        "en": "Way to “talk” to a computer"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       },
       {
        "vi": "Dễ hiểu với người?",
        "en": "Easy for people?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ngôn ngữ máy",
         "en": "Machine language"
        },
        {
         "vi": "10110000 01100001",
         "en": "10110000 01100001"
        },
        {
         "vi": "rất khó",
         "en": "very hard"
        }
       ],
       [
        {
         "vi": "Ngôn ngữ bậc cao (Python)",
         "en": "High-level language (Python)"
        },
        {
         "vi": "print(90*60)",
         "en": "print(90*60)"
        },
        {
         "vi": "dễ",
         "en": "easy"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao ta dùng ngôn ngữ bậc cao như Python?",
       "en": "Why do we use a high-level language like Python?"
      },
      "chon": [
       {
        "vi": "Vì gần ngôn ngữ tự nhiên, dễ viết, dễ đọc; có chương trình dịch sang ngôn ngữ máy.",
        "en": "It is close to human language and easy to read and write; a translator turns it into machine language."
       },
       {
        "vi": "Vì máy tính hiểu tiếng Việt.",
        "en": "Because computers understand Vietnamese."
       },
       {
        "vi": "Vì không cần máy tính.",
        "en": "Because it needs no computer."
       },
       {
        "vi": "Vì chạy nhanh hơn ngôn ngữ máy.",
        "en": "Because it runs faster than machine language."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này làm quen với Python.",
       "en": "This lesson introduces Python."
      }
     }
    }
   ],
   "giang": [
    [
     "Python is a high-level language.",
     "Python là ngôn ngữ bậc cao."
    ]
   ],
   "meo": "Có thể hỏi học sinh đã từng lập trình Scratch chưa."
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
      "vi": "Lệnh print(5 + 2*7) in ra số nào?",
      "en": "Which number does print(5 + 2*7) show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 49.",
       "en": "A. 49."
      },
      {
       "vi": "B. 19.",
       "en": "B. 19."
      },
      {
       "vi": "C. 5 + 2*7.",
       "en": "C. 5 + 2*7."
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
   "meo": "Đáp án B: nhân trước, cộng sau, như trong Toán."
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
       "vi": "Ngôn ngữ lập trình bậc cao và Python – trang tự học Tin 10 Bài 16 (ô Python chạy trên trình duyệt)",
       "en": "High-level languages and Python – Tin 10 Lesson 16 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai16.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; chương trình đầu tiên in Xin chào! rồi 19.",
      "ds": [
       {
        "vi": "Chương trình đầu tiên: chạy, rồi sửa để in lời chào của em và thêm print(90*60).",
        "en": "First program: run it, then change it to print your own greeting and add print(90*60)."
       },
       {
        "vi": "Luyện tập 1: dự đoán bốn kết quả trước khi bấm Chạy.",
        "en": "Practice 1: predict the four results before pressing Run."
       },
       {
        "vi": "Luyện tập 3: viết tiếp lệnh in câu Bạn Hoa năm nay 16 tuổi.",
        "en": "Practice 3: add the command that prints Bạn Hoa năm nay 16 tuổi."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Press Run and read the output.",
     "Bấm Chạy và đọc kết quả."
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
        "vi": "Lệnh",
        "en": "Command"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "print(\"Xin chào!\")",
         "en": "print(\"Xin chào!\")"
        },
        {
         "vi": "Xin chào!",
         "en": "Xin chào!"
        }
       ],
       [
        {
         "vi": "print(5 + 2*7)",
         "en": "print(5 + 2*7)"
        },
        {
         "vi": "19",
         "en": "19"
        }
       ],
       [
        {
         "vi": "print(90*60)",
         "en": "print(90*60)"
        },
        {
         "vi": "5400",
         "en": "5400"
        }
       ],
       [
        {
         "vi": "print(\"1 x 3 x 5 x 7 =\", 1*3*5*7)",
         "en": "print(\"1 x 3 x 5 x 7 =\". 1*3*5*7)"
        },
        {
         "vi": "1 x 3 x 5 x 7 = 105",
         "en": "1 x 3 x 5 x 7 = 105"
        }
       ],
       [
        {
         "vi": "print(\"Bạn Hoa năm nay\", 16, \"tuổi\")",
         "en": "print(\"Bạn Hoa năm nay\". 16. \"tuổi\")"
        },
        {
         "vi": "Bạn Hoa năm nay 16 tuổi",
         "en": "Bạn Hoa năm nay 16 tuổi"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A comma prints a space between items.",
     "Dấu phẩy in một dấu cách giữa các mục."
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
    "vi": "Python tính có giống Toán không?",
    "en": "Does Python calculate like maths?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Toán",
        "en": "Maths"
       },
       {
        "vi": "Lệnh Python",
        "en": "Python"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "10 + 13",
         "en": "10 + 13"
        },
        {
         "vi": "10 + 13",
         "en": "10 + 13"
        },
        {
         "vi": "23",
         "en": "23"
        }
       ],
       [
        {
         "vi": "20 − 7",
         "en": "20 − 7"
        },
        {
         "vi": "20 - 7",
         "en": "20 - 7"
        },
        {
         "vi": "13",
         "en": "13"
        }
       ],
       [
        {
         "vi": "3 × 10 − 16",
         "en": "3 × 10 − 16"
        },
        {
         "vi": "3*10 - 16",
         "en": "3*10 - 16"
        },
        {
         "vi": "14",
         "en": "14"
        }
       ],
       [
        {
         "vi": "12 : 5 + 13 : 6",
         "en": "12 : 5 + 13 : 6"
        },
        {
         "vi": "12/5 + 13/6",
         "en": "12/5 + 13/6"
        },
        {
         "vi": "4.566666666666666",
         "en": "4.566666666666666"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: Python dùng * cho nhân, / cho chia, tính nhân chia trước, cộng trừ sau. Phép chia / luôn cho số thực, có thể có nhiều chữ số thập phân.",
      "en": "Conclusion: Python uses * for times and / for divide, and does × and ÷ before + and −. Division with / always gives a decimal, sometimes with many digits."
     }
    }
   ],
   "giang": [
    [
     "Python follows the order of operations.",
     "Python theo đúng thứ tự phép tính."
    ]
   ],
   "meo": "Năng lực số: dùng máy tính để tính toán và kiểm tra kết quả."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ngôn ngữ bậc cao và Python",
    "en": "High-level languages and Python"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ngôn ngữ lập trình bậc cao gần với ngôn ngữ tự nhiên, dễ viết, dễ đọc, không phụ thuộc máy; cần chương trình dịch (thông dịch hoặc biên dịch) sang ngôn ngữ máy.",
       "en": "High-level languages are close to human language, easy to read and write and not tied to one machine; they need a translator (an interpreter or a compiler) into machine language."
      },
      {
       "vi": "Python là ngôn ngữ bậc cao, thông dịch, có hai chế độ: dòng lệnh (gõ sau dấu nhắc >>>) và chương trình (soạn tệp .py rồi chạy).",
       "en": "Python is an interpreted high-level language with two modes: command line (type after the >>> prompt) and program (write a .py file and run it)."
      },
      {
       "vi": "print(…) đưa dữ liệu ra màn hình; các mục cách nhau bởi dấu phẩy. Xâu kí tự viết trong dấu nháy.",
       "en": "print(…) shows data on the screen; items are separated by commas. Strings are written in quotes."
      }
     ]
    }
   ],
   "giang": [
    [
     "Python reads and runs one line at a time.",
     "Python đọc và chạy từng dòng một."
    ]
   ],
   "lenh": [
    [
     "Read this print command aloud in English.",
     "Đọc to lệnh print này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "interpreter",
     "/ɪnˈtɜːprɪtə/",
     "trình thông dịch"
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
    "vi": "Mã mẫu: thời gian trận đấu",
    "en": "Sample code: match time"
   },
   "khoi": [
    {
     "p": {
      "vi": "print(\"Một trận đấu dài\", 90*60, \"giây\")  ⏎  print(\"Hai hiệp phụ thêm\", 2*15*60, \"giây\")",
      "en": "print(\"A match lasts\", 90*60, \"seconds\")  ⏎  print(\"Two extra halves add\", 2*15*60, \"seconds\")"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: Một trận đấu dài 5400 giây; Hai hiệp phụ thêm 1800 giây.",
       "en": "Output: A match lasts 5400 seconds; Two extra halves add 1800 seconds."
      },
      {
       "vi": "Chạy hai dòng này trong ô chương trình đầu tiên trên trang tự học.",
       "en": "Run these two lines in the first program cell on the self-study page."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Python works out the number for us.",
     "Python tính số thay ta."
    ]
   ],
   "meo": "Ở đây viết mã trên một dòng có ⏎ để vừa slide; khi gõ vào ô Python, mỗi ⏎ là một dòng mới."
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
      "vi": "Yêu cầu: in giá trị của 5 + 2 × 7. Chatbot viết: print(\"5 + 2*7\").",
      "en": "Task: print the value of 5 + 2 × 7. A chatbot writes: print(\"5 + 2*7\")."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lệnh của AI in ra gì?",
       "en": "What does the AI command print?"
      },
      "chon": [
       {
        "vi": "In nguyên văn 5 + 2*7, vì biểu thức nằm trong dấu nháy nên là xâu kí tự.",
        "en": "It prints 5 + 2*7 word for word, because inside quotes it is a string."
       },
       {
        "vi": "In 19.",
        "en": "It prints 19."
       },
       {
        "vi": "In 49.",
        "en": "It prints 49."
       },
       {
        "vi": "Báo lỗi.",
        "en": "An error."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử trong ô chương trình đầu tiên. Sửa: print(5 + 2*7), hoặc print(\"5 + 2*7 =\", 5 + 2*7) để in cả biểu thức và kết quả.",
       "en": "Try it in the first program cell. Fix: print(5 + 2*7), or print(\"5 + 2*7 =\", 5 + 2*7) to show both the sum and the result."
      }
     }
    }
   ],
   "giang": [
    [
     "Quotes make text, not a calculation.",
     "Dấu nháy tạo chữ, không phải phép tính."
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
       "vi": "print(2 + 3*4 - 1) in ra số nào?",
       "en": "Which number does print(2 + 3*4 - 1) show?"
      },
      "chon": [
       {
        "vi": "13",
        "en": "13"
       },
       {
        "vi": "19",
        "en": "19"
       },
       {
        "vi": "11",
        "en": "11"
       },
       {
        "vi": "15",
        "en": "15"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "3*4 = 12 trước, rồi 2 + 12 − 1 = 13.",
       "en": "3*4 = 12 first, then 2 + 12 − 1 = 13."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 16 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 16 practice test with solutions on Góc Lý Tin."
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
    "vi": "Python quanh ta",
    "en": "Python around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Vận dụng 1: in bài thơ bằng xâu ba dấu nháy; thay bằng bài thơ em thích.",
       "en": "Application 1 cell: print a poem with triple quotes; change it to a poem you like."
      },
      {
       "vi": "Ô Vận dụng 2: viết tiếp bảng nhân 7 đến 7 x 10 = 70.",
       "en": "Application 2 cell: finish the 7 times table up to 7 x 10 = 70."
      },
      {
       "vi": "Python được dùng trong trí tuệ nhân tạo, phân tích dữ liệu bóng đá, robot và trang web.",
       "en": "Python is used in artificial intelligence, football data analysis, robots and websites."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em muốn dùng Python để làm gì?",
      "en": "Discuss: what would you like to do with Python?"
     }
    }
   ],
   "giang": [
    [
     "You have written your first program.",
     "Em đã viết chương trình đầu tiên."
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
        "programming language",
        "ngôn ngữ lập trình"
       ],
       [
        "high-level",
        "bậc cao"
       ],
       [
        "machine language",
        "ngôn ngữ máy"
       ],
       [
        "compiler",
        "chương trình dịch"
       ],
       [
        "interactive mode",
        "chế độ gõ lệnh trực tiếp"
       ],
       [
        "script mode",
        "chế độ soạn chương trình"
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
       "vi": "Ngôn ngữ bậc cao khác ngôn ngữ máy thế nào?",
       "en": "How is a high-level language different from machine language?"
      },
      {
       "vi": "Viết lệnh in ra số giây của 1 giờ.",
       "en": "Write a command that prints the number of seconds in 1 hour."
      },
      {
       "vi": "print(\"3+4\") và print(3+4) khác nhau thế nào?",
       "en": "How are print(\"3+4\") and print(3+4) different?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: print(60*60) in 3600. Câu 3: cái đầu in chữ 3+4, cái sau in 7.",
      "en": "Answer to question 2: print(60*60) shows 3600. Question 3: the first prints the text 3+4, the second prints 7."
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
      "vi": "Bài sau: biến và lệnh gán. Về nhà làm hết các ô trên trang tự học Bài 16 và đề tự luyện.",
      "en": "Next lesson: variables and assignment. At home, finish the cells on the Lesson 16 self-study page and the practice test."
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
