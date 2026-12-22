/* Bài giảng song ngữ – Bài 28. Phạm vi của biến – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai28.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: f(5) = 6, t chương trình chính vẫn 10. func(1, 2) = 16 (trong hàm a = 2, b = 4, n = 10), sau đó a, b vẫn 1 2, print(n) báo NameError. f(1, 2) = 9, f(10, 20) = 630, a, b vẫn 1 2. Có global t: f(1) = 3 và t = 3; bỏ global: f(1) = 3, t = 10. dem_thang([1, 0, 2, -1]) = 2, print(thang) ngoài hàm báo NameError. Mã AI t = t + 1 trong hàm báo UnboundLocalError. x = 5; g() gán x = 1 → in 1 5. Dau(["Hà", "Nam", "an"]) → ['H', 'N', 'a']. Tach_day([5, 6, 7, 8, 9]) → [5, 7, 9] và [6, 8]. UB(12, 18) → 6 và 36. 29 2 2024 hợp lệ.
   Bài cũ tin10-bai28 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai28-moi",
 "tieuDe": {
  "vi": "Bài 28. Phạm vi của biến (khung Góc Lý Tin)",
  "en": "Lesson 28. Variable scope (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Danh sách hai đội cùng có cầu thủ số 10 (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "Two team lists that both include a number 10 (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, giải thích biến cục bộ và biến toàn cục bằng tiếng Anh, ô “Try it” và Worksheet 28. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “x is a local variable of f”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, explaining local and global variables in English, the “Try it” cells and Worksheet 28. Beginner classes: Level 1 – only the word list and the frame “x is a local variable of f”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "scope",
     "am": "/skəʊp/",
     "nghia": "phạm vi",
     "cau": "The scope of a variable is where we can use it."
    },
    {
     "tu": "local variable",
     "am": "/ˈləʊkl ˈveəriəbl/",
     "nghia": "biến cục bộ",
     "cau": "A local variable is declared inside a function."
    },
    {
     "tu": "global variable",
     "am": "/ˈɡləʊbl ˈveəriəbl/",
     "nghia": "biến toàn cục",
     "cau": "A global variable is declared in the main program."
    },
    {
     "tu": "global",
     "am": "/ˈɡləʊbl/",
     "nghia": "từ khoá global",
     "cau": "The keyword global lets a function change an outside variable."
    },
    {
     "tu": "inside",
     "am": "/ɪnˈsaɪd/",
     "nghia": "bên trong",
     "cau": "t is declared inside the function."
    },
    {
     "tu": "outside",
     "am": "/ˌaʊtˈsaɪd/",
     "nghia": "bên ngoài",
     "cau": "We cannot use t outside the function."
    },
    {
     "tu": "NameError",
     "am": "/neɪm ˈerə(r)/",
     "nghia": "lỗi tên chưa định nghĩa",
     "cau": "Python shows a NameError because t is not defined."
    },
    {
     "tu": "affect",
     "am": "/əˈfekt/",
     "nghia": "ảnh hưởng",
     "cau": "Changing a local variable does not affect the outside variable."
    },
    {
     "tu": "leap year",
     "am": "/liːp jɪə(r)/",
     "nghia": "năm nhuận",
     "cau": "2024 is a leap year."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Giải thích phạm vi",
       "en": "Explaining scope"
      },
      "mau": [
       "x is a local variable, so we can only use it inside f.",
       "n is a global variable because it is declared in the main program."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán kết quả",
       "en": "Predicting output"
      },
      "mau": [
       "The program prints 5 because the function does not change the outside t.",
       "After global t, the function changes t to 10."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "We get a NameError because s is only defined inside the function.",
       "The function cannot change k without the keyword global."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hàm",
       "en": "Describing a function"
      },
      "mau": [
       "getB(A) takes a list and returns the negative numbers.",
       "kiemtra(d, m, y) checks whether a date is valid."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi giải thích một biến dùng được ở đâu, dự đoán kết quả chương trình và giải thích lỗi NameError.",
     "en": "Students use English when they explain where a variable can be used, predict program output and explain a NameError."
    }
   },
   "c4": {
    "content": {
     "vi": "Biến cục bộ và biến toàn cục; phạm vi của biến; từ khoá global; bài thực hành với danh sách, xâu; ƯCLN, BCNN; hàm kiểm tra năm nhuận, ngày hợp lệ.",
     "en": "Local and global variables; variable scope; the keyword global; practice with lists and strings; GCD, LCM; functions for leap years and valid dates."
    },
    "communication": {
     "vi": "Giải thích phạm vi, dự đoán kết quả, giải thích lỗi, mô tả hàm.",
     "en": "Explain scope, predict output, explain errors, describe functions."
    },
    "cognition": {
     "vi": "Theo dõi giá trị của biến bên trong và bên ngoài hàm.",
     "en": "Trace variable values inside and outside functions."
    },
    "culture": {
     "vi": "Làm việc theo cặp; dùng AI để xin gợi ý, tự kiểm tra lại.",
     "en": "Pair work; ask AI for hints and check by yourself."
    }
   },
   "phieu": {
    "tomTat": [
     "A local variable is declared inside a function; we can only use it inside that function.",
     "A global variable is declared in the main program; a function can read its value.",
     "Assigning a variable inside a function creates a new local variable; the outside variable is not changed.",
     "To change a global variable inside a function, declare it with the keyword global.",
     "Using a local variable outside its function gives a NameError."
    ],
    "viDu": {
     "de": "Predict the output: t = 5; def f(): t = 10; f(); print(t).",
     "buoc": [
      "Step 1 – Inside f, t = 10 creates a new local variable t.",
      "Step 2 – The global t is still 5.",
      "Step 3 – print(t) prints 5. With global t inside f, it would print 10."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where is a local variable declared?",
      "chon": [
       "In the main program",
       "Inside a function",
       "In the def line only",
       "Anywhere in the program"
      ],
      "dung": 1,
      "dap": "B. Inside a function."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "scope",
        "phạm vi"
       ],
       [
        "local variable",
        "biến cục bộ"
       ],
       [
        "global variable",
        "biến toàn cục"
       ],
       [
        "leap year",
        "năm nhuận"
       ]
      ],
      "dap": "1 – phạm vi; 2 – biến cục bộ; 3 – biến toàn cục; 4 – năm nhuận."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A function can read the value of a global variable.",
        "dung": true
       },
       {
        "en": "Using a local variable outside its function gives a NameError.",
        "dung": true
       },
       {
        "en": "Without global, t = 10 inside a function changes the outside t.",
        "dung": false
       },
       {
        "en": "The keyword global is written in the main program.",
        "dung": false
       }
      ],
      "dap": "T – T – F – F."
     },
     {
      "loai": "dien",
      "de": "To change a global variable inside a function, we use the keyword ______.",
      "dap": "global."
     },
     {
      "loai": "giaiThich",
      "de": "Explain the difference between a local variable and a global variable. Write in English.",
      "dap": "Example: A local variable is declared inside a function and can only be used there. A global variable is declared in the main program."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 28 (Phạm vi của biến)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được biến cục bộ và biến toàn cục.",
      "en": "Tells local and global variables apart."
     },
     {
      "vi": "Dùng đúng từ khoá global; dự đoán được kết quả chương trình.",
      "en": "Uses global correctly; predicts program output."
     },
     {
      "vi": "Viết được chương trình gồm nhiều hàm và chương trình chính.",
      "en": "Writes programs with several functions and a main program."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: scope, local variable, global variable, inside, outside, affect.",
      "en": "Uses the key words correctly: scope, local variable, global variable, inside, outside, affect."
     },
     {
      "vi": "Giải thích lỗi bằng “We get a … because …”.",
      "en": "Explains errors with “We get a … because …”."
     }
    ],
    "exit": [
     {
      "vi": "Biến khai báo trong hàm là biến gì? Trả lời bằng tiếng Anh.",
      "en": "What do we call a variable declared inside a function? Answer in English."
     },
     {
      "vi": "Viết một câu giải thích từ khoá global dùng để làm gì.",
      "en": "Write one sentence about what the keyword global does."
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
     "vi": "Đặt tình huống hai cầu thủ số 10; dự đoán giá trị t sau khi gọi hàm.",
     "en": "Set the two number 10s problem; predict t after the function call."
    },
    "noiDung": {
     "vi": "Danh sách hai đội; câu dự đoán.",
     "en": "Two team lists; prediction question."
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
     "vi": "Chạy Hoạt động 1, câu hỏi 1, ô global (có và không có global); đọc lỗi.",
     "en": "Run Activity 1, question 1 and the global cell (with and without global); read the errors."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai28.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai28.html; output table."
    },
    "sanPham": {
     "vi": "Bảng chương trình – kết quả.",
     "en": "A program–output table."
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
     "vi": "Lập bảng: biến nào khai báo ở đâu, dùng được ở đâu, giá trị cuối.",
     "en": "Make a table: where each variable is created, where it can be used, its final value."
    },
    "noiDung": {
     "vi": "Ô Hoạt động 1, bảng phạm vi.",
     "en": "Activity 1 cell, scope table."
    },
    "sanPham": {
     "vi": "Bảng phạm vi hoàn chỉnh.",
     "en": "A completed scope table."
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
     "vi": "Kiến thức: phạm vi của biến",
     "en": "Explain: variable scope"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu biến cục bộ, toàn cục, global song ngữ; đọc mã mẫu.",
     "en": "State local, global and the global keyword in both languages; read sample code."
    },
    "noiDung": {
     "vi": "Biến tạo trong hàm chỉ dùng trong hàm; hàm đọc được biến ngoài; gán thì cần global.",
     "en": "A variable made in a function exists only there; a function can read outside variables; assigning needs global."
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
     "vi": "Phản biện mã AI gán t = t + 1 trong hàm.",
     "en": "Question AI code that does t = t + 1 inside a function."
    },
    "noiDung": {
     "vi": "Mã của AI, ô mở rộng.",
     "en": "The AI code and the extension cell."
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
     "vi": "Luyện tập đọc mã, làm Luyện tập 1, 2 và Vận dụng 1; củng cố từ vựng.",
     "en": "Practise reading code and do Practice 1, 2 and Application 1; review vocabulary."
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
    "vi": "Bài 28. Phạm vi của biến",
    "en": "Lesson 28. Variable scope"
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
      "vi": "Hai đội cùng có cầu thủ số 10 → chạy và sửa mã biến trong hàm, ngoài hàm trên trang tự học → lập bảng biến cục bộ, toàn cục → phản biện mã AI tăng biến ngoài hàm",
      "en": "Two teams both have a number 10 → run and edit code with variables inside and outside functions on the self-study page → make a table of local and global variables → question AI code that increases an outside variable"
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
     "Good morning, class. Both teams have a player wearing number ten. Is it the same person? Variables inside and outside a function work in a similar way.",
     "Chào cả lớp. Cả hai đội đều có cầu thủ mặc áo số 10. Có phải cùng một người không? Biến trong hàm và ngoài hàm cũng giống như vậy."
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
     "scope",
     "/skəʊp/",
     "phạm vi"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai28.html (ô Python chạy trên trình duyệt bằng Pyodide; biến trong hàm, NameError; gán t trong hàm; đọc N ngoài hàm; global; UnboundLocalError; Select, Tach_tu, tách số dương âm; kí tự đầu, tách chỉ số chẵn lẻ, ƯCLN BCNN, ngày hợp lệ). Bài cũ (tin10-bai28) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** biến cục bộ (trong hàm) và biến toàn cục (chương trình chính), từ khoá global.",
       "en": "**Recognise** local variables (inside a function), global variables (main program) and the global keyword."
      },
      {
       "vi": "**Chạy, sửa chương trình trên trang tự học** để thấy biến nào dùng được ở đâu.",
       "en": "**Run and edit programs on the self-study page** to see where each variable can be used."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** phạm vi của từng biến trong một đoạn mã.",
       "en": "**Read and explain in Vietnamese and in English** the scope of each variable in a program."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: nhận ra lỗi gán biến ngoài hàm từ trong hàm.",
       "en": "**Judge code written by AI**: spot an attempt to assign an outside variable from inside a function."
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
         "vi": "Tình huống hai cầu thủ số 10; dự đoán",
         "en": "The two number 10s; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã biến trong, ngoài hàm trên trang tự học",
         "en": "Run code with variables inside and outside functions on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng biến cục bộ, toàn cục",
         "en": "A table of local and global variables"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Phạm vi biến song ngữ",
         "en": "Variable scope in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã tăng biến của AI",
         "en": "Fix the AI counter code"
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
         "vi": "scope",
         "en": "scope"
        },
        {
         "vi": "/skəʊp/",
         "en": "/skəʊp/"
        },
        {
         "vi": "phạm vi",
         "en": "phạm vi"
        }
       ],
       [
        {
         "vi": "local variable",
         "en": "local variable"
        },
        {
         "vi": "/ˈləʊkl ˈveəriəbl/",
         "en": "/ˈləʊkl ˈveəriəbl/"
        },
        {
         "vi": "biến cục bộ",
         "en": "biến cục bộ"
        }
       ],
       [
        {
         "vi": "global variable",
         "en": "global variable"
        },
        {
         "vi": "/ˈɡləʊbl ˈveəriəbl/",
         "en": "/ˈɡləʊbl ˈveəriəbl/"
        },
        {
         "vi": "biến toàn cục",
         "en": "biến toàn cục"
        }
       ],
       [
        {
         "vi": "global",
         "en": "global"
        },
        {
         "vi": "/ˈɡləʊbl/",
         "en": "/ˈɡləʊbl/"
        },
        {
         "vi": "từ khoá global",
         "en": "từ khoá global"
        }
       ],
       [
        {
         "vi": "inside",
         "en": "inside"
        },
        {
         "vi": "/ɪnˈsaɪd/",
         "en": "/ɪnˈsaɪd/"
        },
        {
         "vi": "bên trong",
         "en": "bên trong"
        }
       ],
       [
        {
         "vi": "outside",
         "en": "outside"
        },
        {
         "vi": "/ˌaʊtˈsaɪd/",
         "en": "/ˌaʊtˈsaɪd/"
        },
        {
         "vi": "bên ngoài",
         "en": "bên ngoài"
        }
       ],
       [
        {
         "vi": "NameError",
         "en": "NameError"
        },
        {
         "vi": "/neɪm ˈerə(r)/",
         "en": "/neɪm ˈerə(r)/"
        },
        {
         "vi": "lỗi tên chưa định nghĩa",
         "en": "lỗi tên chưa định nghĩa"
        }
       ],
       [
        {
         "vi": "affect",
         "en": "affect"
        },
        {
         "vi": "/əˈfekt/",
         "en": "/əˈfekt/"
        },
        {
         "vi": "ảnh hưởng",
         "en": "ảnh hưởng"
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
     "scope",
     "/skəʊp/",
     "phạm vi"
    ],
    [
     "local variable",
     "/ˈləʊkl ˈveəriəbl/",
     "biến cục bộ"
    ],
    [
     "global variable",
     "/ˈɡləʊbl ˈveəriəbl/",
     "biến toàn cục"
    ],
    [
     "global",
     "/ˈɡləʊbl/",
     "từ khoá global"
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
    "vi": "Tình huống: hai cầu thủ số 10",
    "en": "Problem: two number 10s"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội A và đội B đều có cầu thủ mặc áo số 10. Khi trọng tài gọi “số 10 đội A”, cầu thủ đội B không chạy ra. Mỗi số áo chỉ có nghĩa trong đội của mình.",
      "en": "Team A and team B both have a number 10. When the referee calls “team A's number 10”, team B's player stays put. Each shirt number only means something inside its own team."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Trên sân",
        "en": "On the pitch"
       },
       {
        "vi": "Trong Python",
        "en": "In Python"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đội bóng",
         "en": "A team"
        },
        {
         "vi": "Một hàm",
         "en": "A function"
        }
       ],
       [
        {
         "vi": "Số áo trong đội",
         "en": "A shirt number in the team"
        },
        {
         "vi": "Biến tạo trong hàm",
         "en": "A variable made inside the function"
        }
       ],
       [
        {
         "vi": "Bảng tỉ số chung của sân",
         "en": "The stadium scoreboard"
        },
        {
         "vi": "Biến của chương trình chính",
         "en": "A variable of the main program"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Biến n tạo bên trong hàm có dùng được ở chương trình chính không?",
       "en": "Can a variable n made inside a function be used in the main program?"
      },
      "chon": [
       {
        "vi": "Không, nó chỉ tồn tại trong hàm.",
        "en": "No, it only exists inside the function."
       },
       {
        "vi": "Có, ở đâu cũng dùng được.",
        "en": "Yes, it works everywhere."
       },
       {
        "vi": "Chỉ dùng được nếu n là số chẵn.",
        "en": "Only if n is even."
       },
       {
        "vi": "Chỉ dùng được trong vòng lặp.",
        "en": "Only inside a loop."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là phạm vi của biến (scope).",
       "en": "That is variable scope."
      }
     }
    }
   ],
   "giang": [
    [
     "A name only counts inside its own team.",
     "Một cái tên chỉ có nghĩa trong đội của nó."
    ]
   ],
   "meo": "Có thể hỏi thêm: hai lớp cùng có bạn tên An."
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
      "vi": "def f(n): t = n + 1; return t. Chương trình chính: t = 10; print(f(5)); print(t). Hai dòng in ra là gì?",
      "en": "def f(n): t = n + 1; return t. Main program: t = 10; print(f(5)); print(t). What are the two lines of output?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 6 và 6.",
       "en": "A. 6 and 6."
      },
      {
       "vi": "B. 6 và 10.",
       "en": "B. 6 and 10."
      },
      {
       "vi": "C. 10 và 10.",
       "en": "C. 10 and 10."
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
   "meo": "Đáp án B: t trong hàm là biến khác, không làm đổi t = 10 bên ngoài."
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
       "vi": "Phạm vi của biến – trang tự học Tin 10 Bài 28 (ô Python chạy trên trình duyệt)",
       "en": "Variable scope – Tin 10 Lesson 28 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai28.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; Hoạt động 1 in 16 rồi 1 2 rồi báo NameError.",
      "ds": [
       {
        "vi": "Hoạt động 1: chạy, đọc lỗi ở dòng print(n), rồi xoá dòng đó và chạy lại.",
        "en": "Activity 1: run it, read the error on print(n), then delete that line and run again."
       },
       {
        "vi": "Ví dụ 1 (mục 2): chạy, rồi đổi f(5) thành f(100). t bên ngoài có đổi không?",
        "en": "Example 1 (section 2): run it, then change f(5) to f(100). Does the outside t change?"
       },
       {
        "vi": "Ô global: chạy, rồi xoá dòng global t và chạy lại để so sánh.",
        "en": "The global cell: run it, then delete the global t line and run again to compare."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Delete one line and compare.",
     "Xoá một dòng rồi so sánh."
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
         "vi": "Hoạt động 1",
         "en": "Activity 1"
        },
        {
         "vi": "16; 1 2; NameError ở print(n)",
         "en": "16; 1 2; NameError at print(n)"
        }
       ],
       [
        {
         "vi": "Ví dụ 1, f(5)",
         "en": "Example 1, f(5)"
        },
        {
         "vi": "6; 10",
         "en": "6; 10"
        }
       ],
       [
        {
         "vi": "Ví dụ 1, f(100)",
         "en": "Example 1, f(100)"
        },
        {
         "vi": "101; 10",
         "en": "101; 10"
        }
       ],
       [
        {
         "vi": "Có global t",
         "en": "With global t"
        },
        {
         "vi": "3; 3",
         "en": "3; 3"
        }
       ],
       [
        {
         "vi": "Bỏ global t",
         "en": "Without global t"
        },
        {
         "vi": "3; 10",
         "en": "3; 10"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The outside value stays the same.",
     "Giá trị bên ngoài giữ nguyên."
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
    "vi": "Biến nào dùng được ở đâu?",
    "en": "Where can each variable be used?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hoạt động 1: def func(a, b): n = 10; a = a*2; b = a + b; return a + b + n. Chương trình chính: a = 1; b = 2; print(func(a, b)).",
      "en": "Activity 1: def func(a, b): n = 10; a = a*2; b = a + b; return a + b + n. Main program: a = 1; b = 2; print(func(a, b))."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Biến",
        "en": "Variable"
       },
       {
        "vi": "Tạo ở đâu",
        "en": "Created in"
       },
       {
        "vi": "Giá trị trong hàm",
        "en": "Value inside"
       },
       {
        "vi": "Giá trị ở chương trình chính",
        "en": "Value in main"
       }
      ],
      "hang": [
       [
        {
         "vi": "n",
         "en": "n"
        },
        {
         "vi": "trong hàm",
         "en": "the function"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "không có (NameError)",
         "en": "none (NameError)"
        }
       ],
       [
        {
         "vi": "a",
         "en": "a"
        },
        {
         "vi": "tham số / chương trình chính",
         "en": "parameter / main"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "tham số / chương trình chính",
         "en": "parameter / main"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "2",
         "en": "2"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: func trả lại 2 + 4 + 10 = 16, nhưng a, b của chương trình chính vẫn là 1, 2. Tham số và biến tạo trong hàm là biến cục bộ, mất đi khi hàm kết thúc.",
      "en": "Conclusion: func returns 2 + 4 + 10 = 16, but the main program's a and b are still 1 and 2. Parameters and variables made inside a function are local and disappear when it ends."
     }
    }
   ],
   "giang": [
    [
     "Local variables disappear after the function ends.",
     "Biến cục bộ mất đi khi hàm kết thúc."
    ]
   ],
   "meo": "Năng lực số: giữ dữ liệu trong hàm để các phần chương trình không làm hỏng nhau."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phạm vi của biến",
    "en": "Variable scope"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biến cục bộ: tham số và biến được gán trong hàm; chỉ dùng được bên trong hàm đó.",
       "en": "Local variables: parameters and variables assigned inside a function; they can only be used inside it."
      },
      {
       "vi": "Biến toàn cục: biến của chương trình chính; trong hàm đọc được giá trị của nó (ví dụ N trong f(a, b) = a + b + N).",
       "en": "Global variables: variables of the main program; a function can read their value (e.g. N in f(a, b) = a + b + N)."
      },
      {
       "vi": "Gán cho một tên trong hàm sẽ tạo biến cục bộ mới. Muốn hàm thay đổi biến toàn cục thì khai báo global tên_biến ở đầu hàm.",
       "en": "Assigning to a name inside a function makes a new local variable. To change a global variable, write global variable_name at the start of the function."
      }
     ]
    }
   ],
   "giang": [
    [
     "Inside the function, assignment makes a local variable.",
     "Trong hàm, lệnh gán tạo biến cục bộ."
    ]
   ],
   "lenh": [
    [
     "Read this function aloud in English.",
     "Đọc to hàm này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "local variable",
     "/ˈləʊkl ˈveəriəbl/",
     "biến cục bộ"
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
    "vi": "Mã mẫu: đếm số trận thắng",
    "en": "Sample code: counting wins"
   },
   "khoi": [
    {
     "ma": {
      "vi": "def dem_thang(hieu_so):\n    thang = 0\n    for h in hieu_so:\n        if h > 0:\n            thang = thang + 1\n    return thang\nprint(dem_thang([1, 0, 2, -1]))\nprint(thang)",
      "en": "def count_wins(diffs):\n    wins = 0\n    for d in diffs:\n        if d > 0:\n            wins = wins + 1\n    return wins\nprint(count_wins([1, 0, 2, -1]))\nprint(wins)"
     }
    },
    {
     "ds": [
      {
       "vi": "Dòng 1 in 2 (thắng 2 trận có hiệu số 1 và 2).",
       "en": "Line 1 prints 2 (two wins, with differences 1 and 2)."
      },
      {
       "vi": "Dòng 2 báo NameError: thang là biến cục bộ của hàm. Muốn dùng thì gán w = dem_thang(…) rồi print(w).",
       "en": "Line 2 raises NameError: wins is local to the function. To use it, write w = count_wins(…) and print(w)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Use return to bring the value out.",
     "Dùng return để đưa giá trị ra ngoài."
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
      "vi": "Yêu cầu: hàm tang() tăng biến đếm t lên 1. Chatbot viết:",
      "en": "Task: a function tang() that adds 1 to the counter t. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "t = 10\ndef tang():\n    t = t + 1\n    return t\nprint(tang())",
      "en": "t = 10\ndef tang():\n    t = t + 1\n    return t\nprint(tang())"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuyện gì xảy ra khi chạy?",
       "en": "What happens when it runs?"
      },
      "chon": [
       {
        "vi": "Báo UnboundLocalError: vì có lệnh gán, t trong hàm là biến cục bộ nhưng chưa có giá trị khi đọc.",
        "en": "UnboundLocalError: because of the assignment, t inside is local, but it has no value yet when it is read."
       },
       {
        "vi": "In 11.",
        "en": "It prints 11."
       },
       {
        "vi": "In 10.",
        "en": "It prints 10."
       },
       {
        "vi": "Lỗi cú pháp.",
        "en": "A syntax error."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy ô mở rộng trên trang để thấy lỗi. Sửa: thêm global t ở đầu hàm, hoặc tốt hơn: def tang(t): return t + 1 rồi t = tang(t).",
       "en": "Run the extension cell on the page to see the error. Fix: add global t at the start, or better: def tang(t): return t + 1 and then t = tang(t)."
      }
     }
    }
   ],
   "giang": [
    [
     "Pass the value in and return it.",
     "Truyền giá trị vào rồi trả lại."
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
      "vi": "x = 5\ndef g():\n    x = 1\n    return x\nprint(g(), x)",
      "en": "x = 5\ndef g():\n    x = 1\n    return x\nprint(g(), x)"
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
        "vi": "1 5",
        "en": "1 5"
       },
       {
        "vi": "1 1",
        "en": "1 1"
       },
       {
        "vi": "5 5",
        "en": "5 5"
       },
       {
        "vi": "5 1",
        "en": "5 1"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "x = 1 trong g là biến cục bộ; x bên ngoài vẫn là 5.",
       "en": "x = 1 inside g is local; the outside x is still 5."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 28 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 28 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chia chương trình thành các hàm",
    "en": "Splitting a program into functions"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: hàm Dau(sList) trả lại kí tự đầu của mỗi xâu ([\"Hà\", \"Nam\", \"an\"] → ['H', 'N', 'a']).",
       "en": "Practice 1 cell: Dau(sList) returns the first character of each string ([\"Hà\", \"Nam\", \"an\"] → ['H', 'N', 'a'])."
      },
      {
       "vi": "Ô Vận dụng 1: hàm UB(m, n) trả lại ƯCLN và BCNN (12, 18 → 6 và 36).",
       "en": "Application 1 cell: UB(m, n) returns the GCD and LCM (12, 18 → 6 and 36)."
      },
      {
       "vi": "Nhiều bạn cùng viết một ứng dụng: mỗi người viết một hàm, biến cục bộ giúp các phần không đè lên nhau.",
       "en": "When several people write one app, each writes a function; local variables stop the parts from clashing."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao nên dùng tham số và return thay cho global?",
      "en": "Discuss: why use parameters and return instead of global?"
     }
    }
   ],
   "giang": [
    [
     "Keep each function's data to itself.",
     "Mỗi hàm giữ dữ liệu của riêng nó."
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
        "scope",
        "phạm vi"
       ],
       [
        "local variable",
        "biến cục bộ"
       ],
       [
        "global variable",
        "biến toàn cục"
       ],
       [
        "global",
        "từ khoá global"
       ],
       [
        "inside",
        "bên trong"
       ],
       [
        "outside",
        "bên ngoài"
       ],
       [
        "NameError",
        "lỗi tên chưa định nghĩa"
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
       "vi": "Biến cục bộ là gì? Cho một ví dụ.",
       "en": "What is a local variable? Give an example."
      },
      {
       "vi": "Vì sao print(n) ở Hoạt động 1 báo lỗi?",
       "en": "Why does print(n) in Activity 1 give an error?"
      },
      {
       "vi": "Khi nào cần từ khoá global?",
       "en": "When do we need the global keyword?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: n chỉ tồn tại trong hàm func. Câu 3: khi hàm cần gán lại biến của chương trình chính.",
      "en": "Answer to question 2: n only exists inside func. Question 3: when a function has to assign a main-program variable."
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
      "vi": "Bài sau: nhận biết lỗi chương trình. Về nhà làm hết các ô trên trang tự học Bài 28 và đề tự luyện.",
      "en": "Next lesson: recognising program errors. At home, finish the cells on the Lesson 28 self-study page and the practice test."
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
