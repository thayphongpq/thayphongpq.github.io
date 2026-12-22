/* Bài giảng song ngữ – Bài 17. Biến và lệnh gán – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai17.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: x = 10; y = x**2 − 1 = 99; x = x/2 + y = 104.0. a, b = 2, 3; a, b = a + b, a − b → 5 -1. (1 + … + 10)³ = 166375; 1/2 + 1/3 + 1/4 + 1/5 = 1.2833333333333332; x, y = 2, 5: 196; a, b, c = 2, 3, 4: 9. R = 4.5, pi = 3.14: chu vi 28.26, diện tích 63.585. Sân 105 × 68: chu vi 346, diện tích 7140. 17 // 5 = 3, 17 % 5 = 2. 684500 giây = 7 ngày 22 giờ 8 phút 20 giây. Tên biến chu vi (có dấu cách) báo SyntaxError.
   Bài cũ tin10-bai17 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai17-moi",
 "tieuDe": {
  "vi": "Bài 17. Biến và lệnh gán (khung Góc Lý Tin)",
  "en": "Lesson 17. Variables and assignment statements (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Kích thước sân bóng đá 105 m × 68 m (hình chiếu) làm ví dụ tính toán.",
     "en": "Pitch size 105 m × 68 m (projected) as a calculation example."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô “Try it” chạy Python trên web và Worksheet 17. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “x is assigned the value …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the “Try it” in-browser Python cells and Worksheet 17. Beginner classes: Level 1 – only the word list and the frame “x is assigned the value …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "variable",
     "am": "/ˈveəriəbl/",
     "nghia": "biến",
     "cau": "A variable stores a value in memory."
    },
    {
     "tu": "value",
     "am": "/ˈvæljuː/",
     "nghia": "giá trị",
     "cau": "The value of x is now 10."
    },
    {
     "tu": "assign",
     "am": "/əˈsaɪn/",
     "nghia": "gán",
     "cau": "We assign 5 to the variable a with a = 5."
    },
    {
     "tu": "assignment statement",
     "am": "/əˈsaɪnmənt ˈsteɪtmənt/",
     "nghia": "lệnh gán",
     "cau": "x = x + 1 is an assignment statement."
    },
    {
     "tu": "valid",
     "am": "/ˈvælɪd/",
     "nghia": "hợp lệ",
     "cau": "my_score is a valid variable name."
    },
    {
     "tu": "case-sensitive",
     "am": "/ˌkeɪs ˈsensətɪv/",
     "nghia": "phân biệt chữ hoa, chữ thường",
     "cau": "Python is case-sensitive: A and a are different."
    },
    {
     "tu": "keyword",
     "am": "/ˈkiːwɜːd/",
     "nghia": "từ khoá",
     "cau": "You cannot use a keyword like for as a variable name."
    },
    {
     "tu": "concatenation",
     "am": "/kənˌkætəˈneɪʃn/",
     "nghia": "phép nối xâu",
     "cau": "\"ab\" + \"cd\" is string concatenation."
    },
    {
     "tu": "swap",
     "am": "/swɒp/",
     "nghia": "hoán đổi",
     "cau": "a, b = b, a swaps the two values."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả lệnh gán",
       "en": "Describing assignment"
      },
      "mau": [
       "The variable x is assigned the value 5.",
       "x = x + 1 increases x by 1."
      ]
     },
     {
      "chucNang": {
       "vi": "Đánh giá tên biến",
       "en": "Judging names"
      },
      "mau": [
       "2abc is not valid because it starts with a digit.",
       "my name is not valid because it has a space."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán kết quả",
       "en": "Predicting results"
      },
      "mau": [
       "I think \"ha\" * 3 gives \"hahaha\".",
       "After the swap, a is 7 and b is 3."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "Python shows a NameError because the variable is not defined.",
       "It is a SyntaxError because for is a keyword."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh gán thành câu, khi đánh giá tên biến hợp lệ và khi giải thích thông báo lỗi Python.",
     "en": "Students use English when they read assignments aloud as sentences, judge variable names and explain Python error messages."
    }
   },
   "c4": {
    "content": {
     "vi": "Biến và giá trị; lệnh gán; quy tắc đặt tên biến; phép toán số và xâu, thứ tự ưu tiên; từ khoá; chuyển đổi giây, hoán đổi giá trị.",
     "en": "Variables and values; assignment; naming rules; number and string operations, precedence; keywords; converting seconds; swapping values."
    },
    "communication": {
     "vi": "Mô tả lệnh gán, đánh giá tên biến, dự đoán kết quả, giải thích lỗi.",
     "en": "Describe assignment, judge names, predict results, explain errors."
    },
    "cognition": {
     "vi": "Theo dõi giá trị biến qua từng lệnh; chọn phép toán phù hợp.",
     "en": "Trace variable values step by step; choose suitable operations."
    },
    "culture": {
     "vi": "Đặt tên biến có nghĩa, dễ đọc; dùng AI để hỏi giải thích.",
     "en": "Choose meaningful, readable names; use AI for explanations."
    }
   },
   "phieu": {
    "tomTat": [
     "A variable is a name for a memory location that stores a value; the value can change.",
     "An assignment statement has the form variable = expression; Python first calculates the expression, then stores the result. a, b = b, a swaps two values.",
     "Variable names use letters, digits and underscores, do not start with a digit, contain no spaces, are case-sensitive and cannot be keywords.",
     "Number operators: + − * / // % **; brackets first, then ** (right to left), then * / // %, then + −. Strings: + joins, * repeats.",
     "Keywords (if, for, while, True…) have special meanings in Python."
    ],
    "viDu": {
     "de": "Convert 100000 seconds into days, hours, minutes and seconds.",
     "buoc": [
      "Step 1 – n = 100000; d = n // 86400 → 1 day; n = n % 86400 → 13600.",
      "Step 2 – h = n // 3600 → 3 hours; n = n % 3600 → 2800.",
      "Step 3 – m = n // 60 → 46 minutes; s = n % 60 → 40 seconds. print(d, h, m, s) shows 1 3 46 40."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which is a valid variable name in Python?",
      "chon": [
       "2nd_score",
       "my score",
       "my_score",
       "for"
      ],
      "dung": 2,
      "dap": "C. my_score."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "variable",
        "biến"
       ],
       [
        "assign",
        "gán"
       ],
       [
        "keyword",
        "từ khoá"
       ],
       [
        "swap",
        "hoán đổi"
       ]
      ],
      "dap": "1 – biến; 2 – gán; 3 – từ khoá; 4 – hoán đổi."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Python is case-sensitive, so Name and name are different variables.",
        "dung": true
       },
       {
        "en": "x = x + 1 is wrong in Python.",
        "dung": false
       },
       {
        "en": "\"ab\" * 2 gives \"abab\".",
        "dung": true
       },
       {
        "en": "2 ** 3 ** 2 gives 64.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F (2 ** 3 ** 2 = 2 ** 9 = 512)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: a = 3; b = 7; a, b = b, a. Now a = ______ and b = ______.",
      "dap": "7; 3."
     },
     {
      "loai": "giaiThich",
      "de": "Why is “class” not a valid variable name? Write one or two English sentences.",
      "dap": "Example: class is a keyword in Python. Keywords have special meanings, so we cannot use them as variable names."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 17 (Biến và lệnh gán)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Hiểu biến, lệnh gán; theo dõi được giá trị biến.",
      "en": "Understands variables and assignment; traces variable values."
     },
     {
      "vi": "Đặt được tên biến hợp lệ; nhận biết từ khoá.",
      "en": "Chooses valid variable names; recognises keywords."
     },
     {
      "vi": "Tính đúng biểu thức số, xâu theo thứ tự ưu tiên; viết chương trình chuyển đổi giây, hoán đổi giá trị.",
      "en": "Evaluates number and string expressions with precedence; writes programs to convert seconds and swap values."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: variable, value, assign, valid, keyword, swap.",
      "en": "Uses the key words correctly: variable, value, assign, valid, keyword, swap."
     },
     {
      "vi": "Đọc lệnh gán thành câu tiếng Anh; giải thích tên biến sai bằng “… is not valid because …”.",
      "en": "Reads assignments as English sentences and explains invalid names with “… is not valid because …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết một tên biến hợp lệ và một tên không hợp lệ, giải thích.",
      "en": "Write one valid and one invalid variable name and explain."
     },
     {
      "vi": "Cho a = 5; a = a * 2 + 1. Viết giá trị cuối của a.",
      "en": "Given a = 5; a = a * 2 + 1. Write the final value of a."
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
     "vi": "Đặt tình huống tổng điểm thay đổi; dự đoán x, y sau các lệnh gán.",
     "en": "Set the changing points total problem; predict x and y after the assignments."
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
     "vi": "Chạy Nhiệm vụ 1, Nhiệm vụ 2 (đổi R), ô dự đoán.",
     "en": "Run Task 1, Task 2 (change R) and the prediction cell."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai17.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai17.html; output table."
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
     "vi": "Lập bảng giá trị x, y, a, b sau từng lệnh.",
     "en": "Trace x, y, a and b line by line."
    },
    "noiDung": {
     "vi": "Ô dự đoán, bảng theo dõi.",
     "en": "Prediction cell, trace table."
    },
    "sanPham": {
     "vi": "Bảng theo dõi hoàn chỉnh.",
     "en": "A completed trace table."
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
     "vi": "Kiến thức: biến và lệnh gán",
     "en": "Explain: variables and assignment"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu quy tắc tên biến, lệnh gán, phép toán song ngữ; đọc mã mẫu sân bóng.",
     "en": "State naming rules, assignment and operators in both languages; read the pitch sample code."
    },
    "noiDung": {
     "vi": "Tên gồm chữ, số, dấu _, không bắt đầu bằng số, phân biệt hoa thường; biến = biểu thức; //, %, **.",
     "en": "Names use letters, digits and _, can't start with a digit and are case-sensitive; variable = expression; //, %, **."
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
     "vi": "Phản biện mã AI đặt tên biến có dấu cách.",
     "en": "Question AI code with a space in a variable name."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Nhiệm vụ 2.",
     "en": "The AI code and the Task 2 cell."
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
     "vi": "Luyện tập phép //, %, làm Vận dụng 1, Luyện tập 2; củng cố từ vựng.",
     "en": "Practise // and % and do Application 1 and Practice 2; review vocabulary."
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
    "vi": "Bài 17. Biến và lệnh gán",
    "en": "Lesson 17. Variables and assignment statements"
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
      "vi": "Bảng điểm thay đổi sau mỗi trận → chạy và sửa mã biến, lệnh gán trên trang tự học → lập bảng giá trị biến sau từng lệnh → phản biện tên biến do AI đặt",
      "en": "A points total that changes after each match → run and edit variables and assignment on the self-study page → trace the value of each variable line by line → question variable names chosen by AI"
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
     "Good morning, class. Our team starts with zero points. After a win we add three. How does a program remember the new total?",
     "Chào cả lớp. Đội bắt đầu với 0 điểm. Thắng một trận thì cộng 3. Chương trình nhớ tổng điểm mới thế nào?"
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
     "variable",
     "/ˈveəriəbl/",
     "biến"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai17.html (ô Python chạy trên trình duyệt bằng Pyodide; tính biểu thức; chu vi, diện tích hình tròn; dự đoán giá trị biến; đổi giây ra ngày giờ; nhân xâu). Bài cũ (tin10-bai17) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** biến, quy tắc đặt tên biến, lệnh gán và các phép toán +, −, *, /, //, %, **.",
       "en": "**Recognise** variables, naming rules, assignment and the operators +, −, *, /, //, % and **."
      },
      {
       "vi": "**Chạy, sửa chương trình dùng biến trên trang tự học** và dự đoán giá trị biến sau mỗi lệnh gán.",
       "en": "**Run and edit programs with variables on the self-study page** and predict each variable's value after an assignment."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một dãy lệnh gán.",
       "en": "**Read and explain a sequence of assignments in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện tên biến không hợp lệ.",
       "en": "**Judge code written by AI**: spot an invalid variable name."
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
         "vi": "Tình huống tổng điểm; dự đoán giá trị biến",
         "en": "The points total problem; predict a variable's value"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã biến, lệnh gán trên trang tự học",
         "en": "Run variable and assignment code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng giá trị biến sau từng lệnh",
         "en": "A table of variable values line by line"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Biến, lệnh gán song ngữ",
         "en": "Variables and assignment in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa tên biến của AI",
         "en": "Fix the AI variable name"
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
         "vi": "variable",
         "en": "variable"
        },
        {
         "vi": "/ˈveəriəbl/",
         "en": "/ˈveəriəbl/"
        },
        {
         "vi": "biến",
         "en": "biến"
        }
       ],
       [
        {
         "vi": "value",
         "en": "value"
        },
        {
         "vi": "/ˈvæljuː/",
         "en": "/ˈvæljuː/"
        },
        {
         "vi": "giá trị",
         "en": "giá trị"
        }
       ],
       [
        {
         "vi": "assign",
         "en": "assign"
        },
        {
         "vi": "/əˈsaɪn/",
         "en": "/əˈsaɪn/"
        },
        {
         "vi": "gán",
         "en": "gán"
        }
       ],
       [
        {
         "vi": "assignment statement",
         "en": "assignment statement"
        },
        {
         "vi": "/əˈsaɪnmənt ˈsteɪtmənt/",
         "en": "/əˈsaɪnmənt ˈsteɪtmənt/"
        },
        {
         "vi": "lệnh gán",
         "en": "lệnh gán"
        }
       ],
       [
        {
         "vi": "valid",
         "en": "valid"
        },
        {
         "vi": "/ˈvælɪd/",
         "en": "/ˈvælɪd/"
        },
        {
         "vi": "hợp lệ",
         "en": "hợp lệ"
        }
       ],
       [
        {
         "vi": "case-sensitive",
         "en": "case-sensitive"
        },
        {
         "vi": "/ˌkeɪs ˈsensətɪv/",
         "en": "/ˌkeɪs ˈsensətɪv/"
        },
        {
         "vi": "phân biệt chữ hoa, chữ thường",
         "en": "phân biệt chữ hoa, chữ thường"
        }
       ],
       [
        {
         "vi": "keyword",
         "en": "keyword"
        },
        {
         "vi": "/ˈkiːwɜːd/",
         "en": "/ˈkiːwɜːd/"
        },
        {
         "vi": "từ khoá",
         "en": "từ khoá"
        }
       ],
       [
        {
         "vi": "concatenation",
         "en": "concatenation"
        },
        {
         "vi": "/kənˌkætəˈneɪʃn/",
         "en": "/kənˌkætəˈneɪʃn/"
        },
        {
         "vi": "phép nối xâu",
         "en": "phép nối xâu"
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
     "variable",
     "/ˈveəriəbl/",
     "biến"
    ],
    [
     "value",
     "/ˈvæljuː/",
     "giá trị"
    ],
    [
     "assign",
     "/əˈsaɪn/",
     "gán"
    ],
    [
     "assignment statement",
     "/əˈsaɪnmənt ˈsteɪtmənt/",
     "lệnh gán"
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
    "vi": "Tình huống: tổng điểm thay đổi sau mỗi trận",
    "en": "Problem: a points total that keeps changing"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đầu mùa, đội có 0 điểm. Trận 1 thắng (+3), trận 2 hoà (+1), trận 3 thắng (+3). Chương trình cần một “hộp” để cất tổng điểm và cập nhật sau mỗi trận.",
      "en": "At the start of the season the team has 0 points. Match 1 is a win (+3), match 2 a draw (+1), match 3 a win (+3). The program needs a “box” to keep the total and update it after each match."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lệnh",
        "en": "Command"
       },
       {
        "vi": "Giá trị của diem sau lệnh",
        "en": "Value of diem after it"
       }
      ],
      "hang": [
       [
        {
         "vi": "diem = 0",
         "en": "diem = 0"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "diem = diem + 3",
         "en": "diem = diem + 3"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ],
       [
        {
         "vi": "diem = diem + 1",
         "en": "diem = diem + 1"
        },
        {
         "vi": "4",
         "en": "4"
        }
       ],
       [
        {
         "vi": "diem = diem + 3",
         "en": "diem = diem + 3"
        },
        {
         "vi": "7",
         "en": "7"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong lệnh diem = diem + 3, máy tính làm gì?",
       "en": "In diem = diem + 3, what does the computer do?"
      },
      "chon": [
       {
        "vi": "Lấy giá trị cũ của diem cộng 3, rồi cất kết quả vào diem.",
        "en": "It takes the old value of diem, adds 3 and stores the result back in diem."
       },
       {
        "vi": "Kiểm tra diem có bằng diem + 3 không.",
        "en": "It checks whether diem equals diem + 3."
       },
       {
        "vi": "Báo lỗi vì hai vế khác nhau.",
        "en": "It reports an error because the sides differ."
       },
       {
        "vi": "Xoá biến diem.",
        "en": "It deletes diem."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "“Hộp” đó là biến, lệnh có dấu = là lệnh gán.",
       "en": "That “box” is a variable, and the command with = is an assignment."
      }
     }
    }
   ],
   "giang": [
    [
     "A variable keeps a value for later.",
     "Biến cất một giá trị để dùng sau."
    ]
   ],
   "meo": "Nhấn mạnh: dấu = trong Python là gán, không phải so sánh bằng như Toán."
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
     "ma": {
      "vi": "x = 10\ny = x**2 - 1\nx = x/2 + y",
      "en": "x = 10\ny = x**2 - 1\nx = x/2 + y"
     }
    },
    {
     "p": {
      "vi": "Sau ba lệnh, x và y bằng bao nhiêu?",
      "en": "After these three lines, what are x and y?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. x = 104.0, y = 99.",
       "en": "A. x = 104.0, y = 99."
      },
      {
       "vi": "B. x = 5.0, y = 99.",
       "en": "B. x = 5.0, y = 99."
      },
      {
       "vi": "C. x = 10, y = 99.",
       "en": "C. x = 10, y = 99."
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
   "meo": "Đáp án A: y = 100 − 1 = 99; x = 10/2 + 99 = 104.0 (phép / cho số thực)."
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
       "vi": "Biến và lệnh gán – trang tự học Tin 10 Bài 17 (ô Python chạy trên trình duyệt)",
       "en": "Variables and assignment – Tin 10 Lesson 17 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai17.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô dự đoán in 104.0 99 rồi 5 -1.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: chạy, so từng kết quả với cách tính trong Toán.",
        "en": "Task 1: run it and compare each result with the maths."
       },
       {
        "vi": "Nhiệm vụ 2: chạy với R = 4.5, rồi đổi R = 10.",
        "en": "Task 2: run with R = 4.5, then change R to 10."
       },
       {
        "vi": "Ô dự đoán: viết dự đoán ra giấy rồi mới bấm Chạy.",
        "en": "Prediction cell: write your prediction on paper before pressing Run."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the value of R and run again.",
     "Đổi giá trị R rồi chạy lại."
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
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhiệm vụ 1, (1 + … + 10)**3",
         "en": "Task 1, (1 + … + 10)**3"
        },
        {
         "vi": "166375",
         "en": "166375"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2, R = 4.5",
         "en": "Task 2, R = 4.5"
        },
        {
         "vi": "28.26; 63.585",
         "en": "28.26; 63.585"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2, R = 10",
         "en": "Task 2, R = 10"
        },
        {
         "vi": "62.800000000000004; 314.0",
         "en": "62.800000000000004; 314.0"
        }
       ],
       [
        {
         "vi": "Ô dự đoán, x, y",
         "en": "Prediction cell, x, y"
        },
        {
         "vi": "104.0 99",
         "en": "104.0 99"
        }
       ],
       [
        {
         "vi": "Ô dự đoán, a, b",
         "en": "Prediction cell, a, b"
        },
        {
         "vi": "5 -1",
         "en": "5 -1"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The new value replaces the old one.",
     "Giá trị mới thay giá trị cũ."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng. 2*10*3.14 in 62.800000000000004 do cách máy lưu số thực, không phải lỗi chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Giá trị biến sau từng lệnh",
    "en": "Variable values line by line"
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
        "vi": "x",
        "en": "x"
       },
       {
        "vi": "y",
        "en": "y"
       },
       {
        "vi": "a",
        "en": "a"
       },
       {
        "vi": "b",
        "en": "b"
       }
      ],
      "hang": [
       [
        {
         "vi": "x = 10",
         "en": "x = 10"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "y = x**2 - 1",
         "en": "y = x**2 - 1"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "99",
         "en": "99"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "x = x/2 + y",
         "en": "x = x/2 + y"
        },
        {
         "vi": "104.0",
         "en": "104.0"
        },
        {
         "vi": "99",
         "en": "99"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "a, b = 2, 3",
         "en": "a. b = 2. 3"
        },
        {
         "vi": "104.0",
         "en": "104.0"
        },
        {
         "vi": "99",
         "en": "99"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ],
       [
        {
         "vi": "a, b = a + b, a - b",
         "en": "a. b = a + b. a - b"
        },
        {
         "vi": "104.0",
         "en": "104.0"
        },
        {
         "vi": "99",
         "en": "99"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "-1",
         "en": "-1"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: lệnh gán tính vế phải bằng giá trị hiện có của các biến, rồi mới cất vào vế trái. Ở lệnh gán nhiều biến, cả vế phải được tính xong trước (a + b = 5, a − b = −1) rồi mới gán.",
      "en": "Conclusion: an assignment works out the right side with the variables' current values, then stores it on the left. In a multiple assignment the whole right side is worked out first (a + b = 5, a − b = −1), then assigned."
     }
    }
   ],
   "giang": [
    [
     "Work out the right side first.",
     "Tính vế phải trước."
    ]
   ],
   "meo": "Năng lực số: theo dõi giá trị biến để hiểu và kiểm tra chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Biến và lệnh gán",
    "en": "Variables and assignment"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biến là tên dùng để lưu giá trị. Tên biến gồm chữ cái, chữ số, dấu _; không bắt đầu bằng chữ số, không có dấu cách, không trùng từ khoá; phân biệt chữ hoa, chữ thường.",
       "en": "A variable is a name that stores a value. Names use letters, digits and _; they can't start with a digit, contain spaces or be keywords; upper and lower case are different."
      },
      {
       "vi": "Lệnh gán: biến = biểu thức. Có thể gán nhiều biến: a, b = 2, 3.",
       "en": "Assignment: variable = expression. Several at once: a, b = 2, 3."
      },
      {
       "vi": "Phép toán số: + − * /, // (chia lấy phần nguyên), % (chia lấy dư), ** (luỹ thừa). Với xâu: + nối xâu, * lặp xâu.",
       "en": "Number operators: + − * /, // (whole-number division), % (remainder), ** (power). For strings: + joins, * repeats."
      }
     ]
    }
   ],
   "giang": [
    [
     "The equals sign means store, not equal.",
     "Dấu bằng nghĩa là cất vào, không phải bằng nhau."
    ]
   ],
   "lenh": [
    [
     "Read this assignment aloud in English.",
     "Đọc to lệnh gán này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "assignment",
     "/əˈsaɪnmənt/",
     "lệnh gán"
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
    "vi": "Mã mẫu: sân bóng đá",
    "en": "Sample code: the football pitch"
   },
   "khoi": [
    {
     "ma": {
      "vi": "dai = 105\nrong = 68\nchu_vi = 2 * (dai + rong)\ndien_tich = dai * rong\nprint(chu_vi, dien_tich)",
      "en": "length = 105\nwidth = 68\nperimeter = 2 * (length + width)\narea = length * width\nprint(perimeter, area)"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 346 7140 (chu vi 346 m, diện tích 7140 m²).",
       "en": "Output: 346 7140 (perimeter 346 m, area 7140 m²)."
      },
      {
       "vi": "Đổi kích thước thành sân 7 người (40 × 20) rồi chạy lại trong một ô trên trang tự học: in 120 800.",
       "en": "Change to a 7-a-side pitch (40 × 20) and run it again in a cell on the self-study page: it prints 120 800."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Good names make code easy to read.",
     "Tên biến rõ nghĩa giúp mã dễ đọc."
    ]
   ],
   "meo": "Mã viết thành khối nhiều dòng, lùi đầu dòng đúng như khi gõ vào ô Python. "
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
      "vi": "Yêu cầu: tính chu vi hình tròn bán kính R. Chatbot viết:",
      "en": "Task: work out the circumference for radius R. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "R = 4.5\nchu vi = 2 * R * 3.14\nprint(chu vi)",
      "en": "R = 4.5\nchu vi = 2 * R * 3.14\nprint(chu vi)"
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
        "vi": "Tên biến chu vi có dấu cách nên báo SyntaxError; phải viết chu_vi.",
        "en": "The name chu vi has a space, so it raises SyntaxError; write chu_vi."
       },
       {
        "vi": "Sai công thức.",
        "en": "The formula is wrong."
       },
       {
        "vi": "Phải viết 3,14 thay cho 3.14.",
        "en": "It should be 3,14 instead of 3.14."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Gõ mã AI vào ô Nhiệm vụ 2 để thấy lỗi. Sửa thành chu_vi. Lưu ý: Python dùng dấu chấm cho số thập phân.",
       "en": "Type the AI code into the Task 2 cell to see the error. Fix: chu_vi. Note: Python uses a dot for decimals."
      }
     }
    }
   ],
   "giang": [
    [
     "Variable names cannot contain spaces.",
     "Tên biến không được có dấu cách."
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
       "vi": "print(17 // 5, 17 % 5) in ra gì?",
       "en": "What does print(17 // 5, 17 % 5) show?"
      },
      "chon": [
       {
        "vi": "3 2",
        "en": "3 2"
       },
       {
        "vi": "3.4 2",
        "en": "3.4 2"
       },
       {
        "vi": "2 3",
        "en": "2 3"
       },
       {
        "vi": "3 3.4",
        "en": "3 3.4"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "17 = 5 × 3 + 2: phần nguyên 3, số dư 2.",
       "en": "17 = 5 × 3 + 2: quotient 3, remainder 2."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 17 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 17 practice test with solutions on Góc Lý Tin."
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
    "vi": "Biến quanh ta",
    "en": "Variables around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Vận dụng 1: đổi 684500 giây ra ngày, giờ, phút, giây (phải ra 7 ngày 22 giờ 8 phút 20 giây).",
       "en": "Application 1 cell: turn 684500 seconds into days, hours, minutes and seconds (it should be 7 days 22 hours 8 minutes 20 seconds)."
      },
      {
       "vi": "Ô Luyện tập 2: dự đoán lệnh nhân xâu \"đồ rê mi \"*3 in gì.",
       "en": "Practice 2 cell: predict what the string repeat \"đồ rê mi \"*3 prints."
      },
      {
       "vi": "Ứng dụng đồng hồ đếm ngược dùng // và % để đổi giây ra phút và giây.",
       "en": "A countdown app uses // and % to turn seconds into minutes and seconds."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: điện thoại của em lưu những “biến” nào (pin, số bước chân…)?",
      "en": "Discuss: which “variables” does your phone keep (battery, step count…)?"
     }
    }
   ],
   "giang": [
    [
     "Variables change as the program runs.",
     "Biến thay đổi khi chương trình chạy."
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
        "variable",
        "biến"
       ],
       [
        "value",
        "giá trị"
       ],
       [
        "assign",
        "gán"
       ],
       [
        "assignment statement",
        "lệnh gán"
       ],
       [
        "valid",
        "hợp lệ"
       ],
       [
        "case-sensitive",
        "phân biệt chữ hoa, chữ thường"
       ],
       [
        "keyword",
        "từ khoá"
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
       "vi": "Tên biến nào hợp lệ: 2so, so_2, so 2?",
       "en": "Which name is valid: 2so, so_2, so 2?"
      },
      {
       "vi": "Sau a = 5; a = a * 2 thì a bằng mấy?",
       "en": "After a = 5; a = a * 2, what is a?"
      },
      {
       "vi": "Viết lệnh tính số dư khi chia 23 cho 4.",
       "en": "Write a command for the remainder when 23 is divided by 4."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: so_2. Câu 2: 10. Câu 3: 23 % 4 (bằng 3).",
      "en": "Answer to question 1: so_2. Question 2: 10. Question 3: 23 % 4 (which is 3)."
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
      "vi": "Bài sau: các lệnh vào ra đơn giản. Về nhà làm hết các ô trên trang tự học Bài 17 và đề tự luyện.",
      "en": "Next lesson: simple input and output. At home, finish the cells on the Lesson 17 self-study page and the practice test."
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
