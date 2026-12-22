/* Bài giảng song ngữ – Bài 27. Tham số của hàm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai27.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: hieu(10, 3) = 7, hieu(3, 10) = -7. f_sum(10, x, y) với x, y = 5, 3 → 18. f(1, 2, 3) = 6, f(10, 20, 5) = 35, f(a, b, c) báo NameError (thêm a, b, c = 1, 1, 1 thì in 3). binh_phuong(3, 4) báo TypeError. tongduong: A → 17, B → 11. f_dem("2-1,0-0,3-2", ",") = 3. Lời gọi AI f_sum(1, [1, -2, 3, -4]) báo TypeError 'int' object is not iterable; đúng là f_sum([1, -2, 3, -4], 1) = 4, với b = 0 là -2. f(2, 3) = 8, f(3, 2) = 7 (f = x + 2y). power(1, 2, 3) = 27, power(2, -5, 2) = 9. Tổng 12 và 30 là 42. ƯCLN(24, 36) = 12.
   Bài cũ tin10-bai27 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai27-moi",
 "tieuDe": {
  "vi": "Bài 27. Tham số của hàm (khung Góc Lý Tin)",
  "en": "Lesson 27. Function parameters (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng tỉ số vài trận đấu (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "Scores of a few matches (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, phân biệt tham số và đối số bằng tiếng Anh, ô “Try it” và Worksheet 27. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “a is a parameter; 5 is an argument”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, telling parameters and arguments apart in English, the “Try it” cells and Worksheet 27. Beginner classes: Level 1 – only the word list and the frame “a is a parameter; 5 is an argument”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "parameter",
     "am": "/pəˈræmɪtə(r)/",
     "nghia": "tham số",
     "cau": "a and b are the parameters of f(a, b)."
    },
    {
     "tu": "argument",
     "am": "/ˈɑːɡjumənt/",
     "nghia": "đối số",
     "cau": "In f(3, 5), 3 and 5 are the arguments."
    },
    {
     "tu": "pass",
     "am": "/pɑːs/",
     "nghia": "truyền (giá trị)",
     "cau": "We pass the value 10 to the function."
    },
    {
     "tu": "declare",
     "am": "/dɪˈkleə(r)/",
     "nghia": "khai báo",
     "cau": "Parameters are declared in the def line."
    },
    {
     "tu": "main program",
     "am": "/meɪn ˈprəʊɡræm/",
     "nghia": "chương trình chính",
     "cau": "The main program calls the functions."
    },
    {
     "tu": "benefit",
     "am": "/ˈbenɪfɪt/",
     "nghia": "lợi ích",
     "cau": "One benefit of subprograms is reuse."
    },
    {
     "tu": "reuse",
     "am": "/ˌriːˈjuːz/",
     "nghia": "dùng lại",
     "cau": "We can reuse the function in other programs."
    },
    {
     "tu": "separator",
     "am": "/ˈsepəreɪtə(r)/",
     "nghia": "kí tự phân tách",
     "cau": "The function f_dem(msg, sep) uses sep as the separator."
    },
    {
     "tu": "merge",
     "am": "/mɜːdʒ/",
     "nghia": "trộn, ghép",
     "cau": "merge_str(s1, s2) merges two strings."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phân biệt",
       "en": "Telling apart"
      },
      "mau": [
       "a is a parameter because it is in the definition.",
       "5 is an argument because it is in the function call."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hàm",
       "en": "Describing a function"
      },
      "mau": [
       "The function f_sum(A, b) takes a list and a number.",
       "It returns the sum of the elements greater than b."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu lợi ích",
       "en": "Giving benefits"
      },
      "mau": [
       "Subprograms make programs easier to read and fix.",
       "A team can write different functions at the same time."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "Python shows a TypeError because the call has too few arguments.",
       "The variable x is not defined, so the argument causes an error."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi phân biệt tham số với đối số, mô tả hàm nhận gì và trả về gì, và nêu lợi ích của chương trình con.",
     "en": "Students use English when they tell parameters from arguments, describe what functions take and return, and give the benefits of subprograms."
    }
   },
   "c4": {
    "content": {
     "vi": "Tham số và đối số; truyền giá trị; đối số có thể là giá trị, biến, biểu thức; lợi ích của chương trình con; hàm in số nguyên tố, tổng số dương, đếm chia hết cho 5, f_sum, f_dem, merge_str, power, ƯCLN, change.",
     "en": "Parameters and arguments; passing values; arguments as values, variables, expressions; benefits of subprograms; functions for primes, positive sums, multiples of 5, f_sum, f_dem, merge_str, power, GCD, change."
    },
    "communication": {
     "vi": "Phân biệt, mô tả hàm, nêu lợi ích, giải thích lỗi.",
     "en": "Tell apart, describe functions, give benefits, explain errors."
    },
    "cognition": {
     "vi": "Chia chương trình thành hàm; thiết kế danh sách tham số.",
     "en": "Break programs into functions; design parameter lists."
    },
    "culture": {
     "vi": "Làm việc nhóm: mỗi bạn viết một hàm; dùng AI để xin gợi ý.",
     "en": "Teamwork: each student writes one function; ask AI for hints."
    }
   },
   "phieu": {
    "tomTat": [
     "Parameters are the names in the function definition: def f(a, b). Arguments are the values passed in the call: f(3, 5).",
     "When a function is called, each argument's value is passed to the matching parameter.",
     "An argument can be a value, a variable or an expression, but it must have a value when the function is called.",
     "Subprograms help reuse code, make programs clearer, easier to fix and upgrade, and allow teamwork.",
     "A main program can call many functions, each solving one part of the problem."
    ],
    "viDu": {
     "de": "Write a function that counts the numbers from m to n that are divisible by 5.",
     "buoc": [
      "Step 1 – def dem5(m, n): c = 0",
      "Step 2 – for i in range(m, n + 1): if i % 5 == 0: c = c + 1",
      "Step 3 – return c. Call: print(dem5(1, 20)) → 4."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In def area(w, h): … and the call area(3, 4), which are the arguments?",
      "chon": [
       "w and h",
       "3 and 4",
       "area",
       "w, h, 3 and 4"
      ],
      "dung": 1,
      "dap": "B. 3 and 4."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "parameter",
        "tham số"
       ],
       [
        "argument",
        "đối số"
       ],
       [
        "main program",
        "chương trình chính"
       ],
       [
        "reuse",
        "dùng lại"
       ]
      ],
      "dap": "1 – tham số; 2 – đối số; 3 – chương trình chính; 4 – dùng lại."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "An argument can be an expression like x + 1.",
        "dung": true
       },
       {
        "en": "The number of arguments can be different from the number of parameters (with no default values).",
        "dung": false
       },
       {
        "en": "Subprograms make teamwork easier.",
        "dung": true
       },
       {
        "en": "Parameters are written in the function call.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "def power(a, b, c): return (a + b) ** c. power(1, 2, 2) returns ______.",
      "dap": "9."
     },
     {
      "loai": "giaiThich",
      "de": "Give two benefits of using subprograms. Write in English.",
      "dap": "Example: We can reuse a subprogram many times, so the program is shorter. Different people can write different subprograms at the same time."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 27 (Tham số của hàm)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được tham số và đối số; hiểu cách truyền giá trị.",
      "en": "Tells parameters and arguments apart; understands passing values."
     },
     {
      "vi": "Nêu được lợi ích của chương trình con.",
      "en": "Names the benefits of subprograms."
     },
     {
      "vi": "Viết được hàm nhiều tham số làm việc với số, danh sách, xâu.",
      "en": "Writes functions with several parameters for numbers, lists and strings."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: parameter, argument, pass, main program, reuse, benefit.",
      "en": "Uses the key words correctly: parameter, argument, pass, main program, reuse, benefit."
     },
     {
      "vi": "Mô tả hàm bằng “The function … takes … and returns …”.",
      "en": "Describes a function with “The function … takes … and returns …”."
     }
    ],
    "exit": [
     {
      "vi": "Trong def f(x): … và f(7), chỉ ra tham số và đối số.",
      "en": "In def f(x): … and f(7), name the parameter and the argument."
     },
     {
      "vi": "Nêu một lợi ích của chương trình con bằng tiếng Anh.",
      "en": "Give one benefit of subprograms in English."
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
     "vi": "Đặt tình huống hiệu số bàn thắng; dự đoán khi đổi chỗ đối số.",
     "en": "Set the goal-difference problem; predict what happens when the arguments swap."
    },
    "noiDung": {
     "vi": "Bảng tỉ số; câu dự đoán.",
     "en": "Scores; prediction question."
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
     "vi": "Chạy ô khởi động, ví dụ mục 1, câu hỏi 1, ô thứ tự đối số; sửa lời gọi.",
     "en": "Run the warm-up, the section 1 example, question 1 and the argument order cell; edit the calls."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai27.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai27.html; output table."
    },
    "sanPham": {
     "vi": "Bảng lời gọi – kết quả.",
     "en": "A call–output table."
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
     "vi": "Ghép từng đối số với tham số tương ứng trong f_sum(10, x, y) và tongduong(A).",
     "en": "Match each argument to its parameter in f_sum(10, x, y) and tongduong(A)."
    },
    "noiDung": {
     "vi": "Ô khởi động, ô Ví dụ 2, bảng ghép.",
     "en": "Warm-up cell, Example 2 cell, matching table."
    },
    "sanPham": {
     "vi": "Bảng ghép hoàn chỉnh.",
     "en": "A completed matching table."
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
     "vi": "Kiến thức: tham số của hàm",
     "en": "Explain: function parameters"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu tham số, đối số, quy tắc số lượng và thứ tự song ngữ; đọc mã mẫu.",
     "en": "State parameters, arguments and the number and order rules in both languages; read sample code."
    },
    "noiDung": {
     "vi": "def f(a, b): …; f(5, 3): a nhận 5, b nhận 3; đối số có thể là biến, biểu thức, danh sách.",
     "en": "def f(a, b): …; f(5, 3): a gets 5, b gets 3; arguments can be variables, expressions or lists."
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
     "vi": "Phản biện lời gọi f_sum do AI viết đặt ngược đối số.",
     "en": "Question an AI call to f_sum with the arguments reversed."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Nhiệm vụ 1.",
     "en": "The AI code and the Task 1 cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời gọi đã sửa.",
     "en": "The bug named and the fixed call."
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
    "vi": "Bài 27. Tham số của hàm",
    "en": "Lesson 27. Function parameters"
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
      "vi": "Hàm tính hiệu số bàn thắng → chạy và sửa hàm có tham số trên trang tự học → ghép tham số với đối số → phản biện lời gọi hàm AI đặt sai thứ tự đối số",
      "en": "A goal-difference function → run and edit functions with parameters on the self-study page → match parameters to arguments → question an AI call with the arguments in the wrong order"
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
     "Good morning, class. We lost three–ten. If we swap the two numbers, what happens to the goal difference?",
     "Chào cả lớp. Đội mình thua 3–10. Nếu đổi chỗ hai số, hiệu số bàn thắng thay đổi thế nào?"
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
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai27.html (ô Python chạy trên trình duyệt bằng Pyodide; tham số và đối số; NameError, TypeError khi gọi sai; thứ tự đối số; prime, tongduong; f_sum(A, b), f_dem, merge_str; power, tổng hai số, ƯCLN, đổi chữ hoa). Bài cũ (tin10-bai27) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** tham số (khi định nghĩa hàm) và đối số (khi gọi hàm).",
       "en": "**Recognise** parameters (in the definition) and arguments (in the call)."
      },
      {
       "vi": "**Chạy, sửa hàm có nhiều tham số trên trang tự học**, gọi với các đối số khác nhau.",
       "en": "**Run and edit functions with several parameters on the self-study page**, calling them with different arguments."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** cách đối số được truyền vào tham số.",
       "en": "**Read and explain in Vietnamese and in English** how arguments are passed to parameters."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện lời gọi đặt sai số lượng hoặc thứ tự đối số.",
       "en": "**Judge code written by AI**: spot a call with the wrong number or order of arguments."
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
         "vi": "Tình huống hiệu số bàn thắng; dự đoán",
         "en": "The goal-difference problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy hàm có tham số trên trang tự học",
         "en": "Run functions with parameters on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng ghép tham số – đối số",
         "en": "A parameter–argument table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tham số, đối số song ngữ",
         "en": "Parameters and arguments in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời gọi hàm của AI",
         "en": "Fix the AI function call"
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
         "vi": "parameter",
         "en": "parameter"
        },
        {
         "vi": "/pəˈræmɪtə(r)/",
         "en": "/pəˈræmɪtə(r)/"
        },
        {
         "vi": "tham số",
         "en": "tham số"
        }
       ],
       [
        {
         "vi": "argument",
         "en": "argument"
        },
        {
         "vi": "/ˈɑːɡjumənt/",
         "en": "/ˈɑːɡjumənt/"
        },
        {
         "vi": "đối số",
         "en": "đối số"
        }
       ],
       [
        {
         "vi": "pass",
         "en": "pass"
        },
        {
         "vi": "/pɑːs/",
         "en": "/pɑːs/"
        },
        {
         "vi": "truyền (giá trị)",
         "en": "truyền (giá trị)"
        }
       ],
       [
        {
         "vi": "declare",
         "en": "declare"
        },
        {
         "vi": "/dɪˈkleə(r)/",
         "en": "/dɪˈkleə(r)/"
        },
        {
         "vi": "khai báo",
         "en": "khai báo"
        }
       ],
       [
        {
         "vi": "main program",
         "en": "main program"
        },
        {
         "vi": "/meɪn ˈprəʊɡræm/",
         "en": "/meɪn ˈprəʊɡræm/"
        },
        {
         "vi": "chương trình chính",
         "en": "chương trình chính"
        }
       ],
       [
        {
         "vi": "benefit",
         "en": "benefit"
        },
        {
         "vi": "/ˈbenɪfɪt/",
         "en": "/ˈbenɪfɪt/"
        },
        {
         "vi": "lợi ích",
         "en": "lợi ích"
        }
       ],
       [
        {
         "vi": "reuse",
         "en": "reuse"
        },
        {
         "vi": "/ˌriːˈjuːz/",
         "en": "/ˌriːˈjuːz/"
        },
        {
         "vi": "dùng lại",
         "en": "dùng lại"
        }
       ],
       [
        {
         "vi": "separator",
         "en": "separator"
        },
        {
         "vi": "/ˈsepəreɪtə(r)/",
         "en": "/ˈsepəreɪtə(r)/"
        },
        {
         "vi": "kí tự phân tách",
         "en": "kí tự phân tách"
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
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "argument",
     "/ˈɑːɡjumənt/",
     "đối số"
    ],
    [
     "pass",
     "/pɑːs/",
     "truyền (giá trị)"
    ],
    [
     "declare",
     "/dɪˈkleə(r)/",
     "khai báo"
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
    "vi": "Tình huống: hiệu số bàn thắng",
    "en": "Problem: goal difference"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hàm hieu(a, b) trả lại a − b: a là số bàn thắng, b là số bàn thua. Đội thua 3–10 thì hiệu số là −7. Nếu gọi nhầm hieu(10, 3) thì máy tính báo đội thắng 7 bàn.",
      "en": "hieu(a, b) returns a − b: a is goals for, b is goals against. Losing 3–10 means a goal difference of −7. Calling hieu(10, 3) by mistake would say we won by 7."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lời gọi",
        "en": "Call"
       },
       {
        "vi": "a nhận",
        "en": "a gets"
       },
       {
        "vi": "b nhận",
        "en": "b gets"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "hieu(3, 10)",
         "en": "hieu(3. 10)"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "-7",
         "en": "-7"
        }
       ],
       [
        {
         "vi": "hieu(10, 3)",
         "en": "hieu(10. 3)"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "3",
         "en": "3"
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
       "vi": "Vì sao hai lời gọi cho kết quả khác nhau?",
       "en": "Why do the two calls give different results?"
      },
      "chon": [
       {
        "vi": "Đối số được truyền vào tham số theo đúng thứ tự viết.",
        "en": "Arguments are passed to the parameters in the order they are written."
       },
       {
        "vi": "Máy tính tính sai.",
        "en": "The computer makes a mistake."
       },
       {
        "vi": "Hàm chạy ngẫu nhiên.",
        "en": "The function is random."
       },
       {
        "vi": "Số 10 quá lớn.",
        "en": "10 is too big."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học về tham số và đối số của hàm.",
       "en": "This lesson is about function parameters and arguments."
      }
     }
    }
   ],
   "giang": [
    [
     "The order of the arguments matters.",
     "Thứ tự đối số rất quan trọng."
    ]
   ],
   "meo": "Nhắc lại hàm diem(a, b) ở Bài 26."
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
      "vi": "def f_sum(a, b, c): return a + b + c. Với x, y = 5, 3, lệnh print(f_sum(10, x, y)) in ra gì?",
      "en": "def f_sum(a, b, c): return a + b + c. With x, y = 5, 3, what does print(f_sum(10, x, y)) show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 18.",
       "en": "A. 18."
      },
      {
       "vi": "B. Báo lỗi vì x, y không phải a, b.",
       "en": "B. An error, because x, y are not a, b."
      },
      {
       "vi": "C. 10.",
       "en": "C. 10."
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
   "meo": "Đáp án A: a nhận 10, b nhận giá trị của x (5), c nhận giá trị của y (3)."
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
       "vi": "Tham số của hàm – trang tự học Tin 10 Bài 27 (ô Python chạy trên trình duyệt)",
       "en": "Function parameters – Tin 10 Lesson 27 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai27.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô khởi động in 18.",
      "ds": [
       {
        "vi": "Ô ví dụ mục 1: chạy, đọc lỗi NameError ở dòng cuối, rồi thêm a, b, c = 1, 1, 1 trước dòng đó.",
        "en": "Section 1 example cell: run it, read the NameError on the last line, then add a, b, c = 1, 1, 1 before that line."
       },
       {
        "vi": "Ô câu hỏi 1: gọi binh_phuong với hai đối số, đọc lỗi TypeError.",
        "en": "Question 1 cell: call binh_phuong with two arguments and read the TypeError."
       },
       {
        "vi": "Ô thứ tự đối số: chạy hieu(10, 3) và hieu(3, 10).",
        "en": "Argument order cell: run hieu(10, 3) and hieu(3, 10)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the error message carefully.",
     "Đọc kĩ thông báo lỗi."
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
        "vi": "Lời gọi",
        "en": "Call"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "f_sum(10, x, y)",
         "en": "f_sum(10. x. y)"
        },
        {
         "vi": "18",
         "en": "18"
        }
       ],
       [
        {
         "vi": "f(a, b, c) khi a, b, c chưa có",
         "en": "f(a. b. c) khi a. b. c chưa có"
        },
        {
         "vi": "NameError",
         "en": "NameError"
        }
       ],
       [
        {
         "vi": "f(a, b, c) sau a, b, c = 1, 1, 1",
         "en": "f(a. b. c) sau a. b. c = 1. 1. 1"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ],
       [
        {
         "vi": "binh_phuong(3, 4)",
         "en": "binh_phuong(3. 4)"
        },
        {
         "vi": "TypeError",
         "en": "TypeError"
        }
       ],
       [
        {
         "vi": "hieu(10, 3); hieu(3, 10)",
         "en": "hieu(10. 3); hieu(3. 10)"
        },
        {
         "vi": "7; -7",
         "en": "7; -7"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One argument for each parameter.",
     "Mỗi tham số một đối số."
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
    "vi": "Ghép tham số với đối số",
    "en": "Matching parameters and arguments"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Định nghĩa",
        "en": "Definition"
       },
       {
        "vi": "Lời gọi",
        "en": "Call"
       },
       {
        "vi": "Tham số ← đối số",
        "en": "Parameter ← argument"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "def f_sum(a, b, c)",
         "en": "def f_sum(a. b. c)"
        },
        {
         "vi": "f_sum(10, x, y)",
         "en": "f_sum(10. x. y)"
        },
        {
         "vi": "a ← 10, b ← 5, c ← 3",
         "en": "a ← 10. b ← 5. c ← 3"
        },
        {
         "vi": "18",
         "en": "18"
        }
       ],
       [
        {
         "vi": "def tongduong(A)",
         "en": "def tongduong(A)"
        },
        {
         "vi": "tongduong(A) với A = [0, 2, -1, 5, 10, -3]",
         "en": "tongduong(A) với A = [0. 2. -1. 5. 10. -3]"
        },
        {
         "vi": "A ← [0, 2, -1, 5, 10, -3]",
         "en": "A ← [0. 2. -1. 5. 10. -3]"
        },
        {
         "vi": "17",
         "en": "17"
        }
       ],
       [
        {
         "vi": "def tongduong(A)",
         "en": "def tongduong(A)"
        },
        {
         "vi": "tongduong(B) với B = [1, -10, -11, 8, 2, 0, -5]",
         "en": "tongduong(B) với B = [1. -10. -11. 8. 2. 0. -5]"
        },
        {
         "vi": "A ← [1, -10, -11, 8, 2, 0, -5]",
         "en": "A ← [1. -10. -11. 8. 2. 0. -5]"
        },
        {
         "vi": "11",
         "en": "11"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: tên đối số không cần giống tên tham số (gọi tongduong(B) vẫn đúng); điều quan trọng là số lượng và thứ tự.",
      "en": "Conclusion: an argument's name need not match the parameter's (tongduong(B) works); what matters is how many and in what order."
     }
    }
   ],
   "giang": [
    [
     "The argument fills the parameter's place.",
     "Đối số điền vào chỗ của tham số."
    ]
   ],
   "meo": "Năng lực số: viết hàm dùng lại được cho nhiều bộ dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tham số và đối số",
    "en": "Parameters and arguments"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tham số là các biến viết trong ngoặc khi định nghĩa hàm: def f(a, b). Đối số là các giá trị truyền vào khi gọi hàm: f(5, 3).",
       "en": "Parameters are the variables in brackets when a function is defined: def f(a, b). Arguments are the values passed in when it is called: f(5, 3)."
      },
      {
       "vi": "Số đối số phải bằng số tham số; đối số thứ nhất truyền cho tham số thứ nhất, cứ thế theo thứ tự.",
       "en": "The number of arguments must match the number of parameters; the first argument goes to the first parameter, and so on in order."
      },
      {
       "vi": "Đối số có thể là số, biến, biểu thức, xâu hay danh sách, nhưng phải có giá trị lúc gọi hàm.",
       "en": "An argument can be a number, variable, expression, string or list, but it must have a value when the function is called."
      }
     ]
    }
   ],
   "giang": [
    [
     "Parameters in the definition, arguments in the call.",
     "Tham số khi định nghĩa, đối số khi gọi."
    ]
   ],
   "lenh": [
    [
     "Read this call aloud in English.",
     "Đọc to lời gọi hàm này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "argument",
     "/ˈɑːɡjumənt/",
     "đối số"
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
    "vi": "Mã mẫu: đếm số trận",
    "en": "Sample code: counting matches"
   },
   "khoi": [
    {
     "ma": {
      "vi": "def f_dem(msg, sep):\n    return len(msg.split(sep))\nprint(f_dem(\"2-1,0-0,3-2\", \",\"))\nprint(f_dem(\"Mùa thu lịch sử\", \" \"))",
      "en": "def f_dem(msg, sep):\n    return len(msg.split(sep))\nprint(f_dem(\"2-1,0-0,3-2\", \",\"))\nprint(f_dem(\"Mùa thu lịch sử\", \" \"))"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 3 (ba trận) và 4 (bốn từ).",
       "en": "Output: 3 (three matches) and 4 (four words)."
      },
      {
       "vi": "Cùng một hàm, hai đối số khác nhau cho hai việc khác nhau; thử thêm trong ô Nhiệm vụ 2.",
       "en": "One function, different arguments, two different jobs; try more in the Task 2 cell."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The separator is a parameter too.",
     "Dấu tách cũng là một tham số."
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
      "vi": "Hàm f_sum(A, b) tính tổng danh sách A (b = 0) hoặc tổng số dương (b khác 0). Chatbot gọi: print(f_sum(1, [1, -2, 3, -4])).",
      "en": "f_sum(A, b) adds up list A (b = 0) or only its positive numbers (b not 0). A chatbot calls: print(f_sum(1, [1, -2, 3, -4]))."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời gọi của AI sai ở đâu?",
       "en": "What is wrong with the AI call?"
      },
      "chon": [
       {
        "vi": "Đặt ngược thứ tự: A nhận 1, b nhận danh sách, nên báo TypeError 'int' object is not iterable.",
        "en": "The order is reversed: A gets 1 and b gets the list, so it raises TypeError 'int' object is not iterable."
       },
       {
        "vi": "Thiếu một đối số.",
        "en": "An argument is missing."
       },
       {
        "vi": "Hàm f_sum sai.",
        "en": "The f_sum function is wrong."
       },
       {
        "vi": "Không có lỗi, in 4.",
        "en": "Nothing is wrong; it prints 4."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử lời gọi của AI trong ô Nhiệm vụ 1 để thấy lỗi. Sửa thành f_sum([1, -2, 3, -4], 1), in 4.",
       "en": "Try the AI call in the Task 1 cell to see the error. Fix: f_sum([1, -2, 3, -4], 1), which prints 4."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the order against the definition.",
     "So thứ tự với dòng định nghĩa."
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
      "vi": "def f(x, y):\n    return x + 2 * y\nprint(f(2, 3), f(3, 2))",
      "en": "def f(x, y):\n    return x + 2 * y\nprint(f(2, 3), f(3, 2))"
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
        "vi": "8 7",
        "en": "8 7"
       },
       {
        "vi": "7 8",
        "en": "7 8"
       },
       {
        "vi": "8 8",
        "en": "8 8"
       },
       {
        "vi": "5 5",
        "en": "5 5"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "f(2, 3) = 2 + 6 = 8; f(3, 2) = 3 + 4 = 7.",
       "en": "f(2, 3) = 2 + 6 = 8; f(3, 2) = 3 + 4 = 7."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 27 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 27 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tham số quanh ta",
    "en": "Parameters around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: power(a, b, c) trả lại (a + b) mũ c (power(1, 2, 3) → 27).",
       "en": "Practice 1 cell: power(a, b, c) returns (a + b) to the power c (power(1, 2, 3) → 27)."
      },
      {
       "vi": "Ô Vận dụng 1: hàm ucln(a, b), nhập 24,36 → 12.",
       "en": "Application 1 cell: ucln(a, b); entering 24,36 gives 12."
      },
      {
       "vi": "Ứng dụng bản đồ nhận hai đối số: điểm đi và điểm đến; đổi chỗ thì ra đường khác.",
       "en": "A map app takes two arguments, start and destination; swap them and you get a different route."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nêu một ứng dụng mà em phải nhập nhiều “đối số”.",
      "en": "Discuss: name an app where you enter several “arguments”."
     }
    }
   ],
   "giang": [
    [
     "Give each parameter the right value.",
     "Đưa đúng giá trị cho từng tham số."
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
        "parameter",
        "tham số"
       ],
       [
        "argument",
        "đối số"
       ],
       [
        "pass",
        "truyền (giá trị)"
       ],
       [
        "declare",
        "khai báo"
       ],
       [
        "main program",
        "chương trình chính"
       ],
       [
        "benefit",
        "lợi ích"
       ],
       [
        "reuse",
        "dùng lại"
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
       "vi": "Trong def g(m, n), đâu là tham số?",
       "en": "In def g(m, n), which are the parameters?"
      },
      {
       "vi": "Gọi g(4) khi hàm có hai tham số thì sao?",
       "en": "What happens if you call g(4) when the function has two parameters?"
      },
      {
       "vi": "hieu(2, 7) với hieu(a, b) = a − b cho bao nhiêu?",
       "en": "With hieu(a, b) = a − b, what is hieu(2, 7)?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: TypeError (thiếu đối số). Câu 3: -5.",
      "en": "Answer to question 2: TypeError (an argument is missing). Question 3: -5."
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
      "vi": "Bài sau: phạm vi của biến. Về nhà làm hết các ô trên trang tự học Bài 27 và đề tự luyện.",
      "en": "Next lesson: variable scope. At home, finish the cells on the Lesson 27 self-study page and the practice test."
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
