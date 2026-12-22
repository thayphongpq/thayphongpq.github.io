/* Bài giảng song ngữ – Bài 26. Hàm trong Python – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai26.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: a = inc(3), b = inc(a) * 2 → 4 10. prime(13) True, prime(9) False, prime(1) False, prime(2) True; số nguyên tố đến 30: 2 3 5 7 11 13 17 19 23 29. diem(2,1) + diem(0,0) + diem(3,2) = 7. Hàm AI dùng print: in 4 rồi báo TypeError (None + 1). f(x) = x*x − 1: f(f(2)) = f(3) = 8. Ước nguyên tố của 60: 2 3 5. numbers("0101abc") = 4; "Lớp 10A3, năm 2026" có 7 chữ số. "Tin học 10A3, năm 2026": 7 chữ số, 8 chữ cái tiếng Anh.
   Bài cũ tin10-bai26 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai26-moi",
 "tieuDe": {
  "vi": "Bài 26. Hàm trong Python (khung Góc Lý Tin)",
  "en": "Lesson 26. Functions in Python (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Lịch thi đấu và kết quả nhiều trận của đội bóng (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "The team's fixtures and results (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả hàm (tham số, giá trị trả về) bằng tiếng Anh, ô “Try it” và Worksheet 26. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The function … returns …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing functions (parameters, return values) in English, the “Try it” cells and Worksheet 26. Beginner classes: Level 1 – only the word list and the frame “The function … returns …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "function",
     "am": "/ˈfʌŋkʃn/",
     "nghia": "hàm",
     "cau": "A function is a named block of statements."
    },
    {
     "tu": "subprogram",
     "am": "/ˈsʌbprəʊɡræm/",
     "nghia": "chương trình con",
     "cau": "A function is a subprogram of the main program."
    },
    {
     "tu": "define",
     "am": "/dɪˈfaɪn/",
     "nghia": "định nghĩa",
     "cau": "We define a function with the keyword def."
    },
    {
     "tu": "call",
     "am": "/kɔːl/",
     "nghia": "gọi (hàm)",
     "cau": "Call the function by writing its name and brackets."
    },
    {
     "tu": "parameter",
     "am": "/pəˈræmɪtə(r)/",
     "nghia": "tham số",
     "cau": "n is the parameter of the function prime(n)."
    },
    {
     "tu": "return value",
     "am": "/rɪˈtɜːn ˈvæljuː/",
     "nghia": "giá trị trả về",
     "cau": "len(s) has a return value: the length of s."
    },
    {
     "tu": "built-in function",
     "am": "/ˌbɪlt ˈɪn ˈfʌŋkʃn/",
     "nghia": "hàm có sẵn",
     "cau": "print() and len() are built-in functions."
    },
    {
     "tu": "user-defined function",
     "am": "/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/",
     "nghia": "hàm tự định nghĩa",
     "cau": "prime(n) is a user-defined function."
    },
    {
     "tu": "prime number",
     "am": "/praɪm ˈnʌmbə(r)/",
     "nghia": "số nguyên tố",
     "cau": "7 is a prime number because it has two divisors."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả hàm",
       "en": "Describing a function"
      },
      "mau": [
       "The function prime(n) has one parameter, n.",
       "It returns True if n is a prime number."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn định nghĩa",
       "en": "Giving instructions"
      },
      "mau": [
       "Start with def, write the name, the parameters and a colon.",
       "Indent the body and use return to send back a value."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "print() shows a value, but return sends it back to the caller.",
       "A built-in function is ready to use; a user-defined function is written by us."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "The function returns None because there is no return statement.",
       "Python shows a NameError because the function is called before it is defined."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi mô tả hàm (tên, tham số, giá trị trả về), khi phân biệt print và return và khi đọc lệnh def thành câu.",
     "en": "Students use English when they describe functions (name, parameters, return value), tell print and return apart and read def statements as sentences."
    }
   },
   "c4": {
    "content": {
     "vi": "Hàm là chương trình con; định nghĩa và gọi hàm; tham số; hàm có và không có giá trị trả về; hàm có sẵn và hàm tự định nghĩa; hàm chào, kiểm tra số nguyên tố, ước nguyên tố, đếm chữ số và chữ cái.",
     "en": "Functions as subprograms; defining and calling; parameters; functions with and without return values; built-in and user-defined functions; greeting, prime test, prime divisors, counting digits and letters."
    },
    "communication": {
     "vi": "Mô tả hàm, hướng dẫn định nghĩa, so sánh, giải thích lỗi.",
     "en": "Describe functions, give instructions, compare, explain errors."
    },
    "cognition": {
     "vi": "Chia bài toán thành hàm; thiết kế hàm có tham số, giá trị trả về.",
     "en": "Break problems into functions; design functions with parameters and return values."
    },
    "culture": {
     "vi": "Viết mã gọn, dùng lại được; dùng AI để kiểm tra lỗi cú pháp, tự thử với dữ liệu.",
     "en": "Write short, reusable code; use AI to check syntax and test with your own data."
    }
   },
   "phieu": {
    "tomTat": [
     "A function is a named block of statements (a subprogram) that can be called many times.",
     "Define: def name(parameters): then the indented body. Call: name(arguments).",
     "Parameters make a function flexible. return sends a value back; without return, the function returns None.",
     "Built-in functions (print, len, int, abs, round…) are ready to use; user-defined functions are written with def.",
     "Define a function before you call it."
    ],
    "viDu": {
     "de": "Write a function prime(n) that returns True if n is a prime number.",
     "buoc": [
      "Step 1 – def prime(n): if n < 2: return False",
      "Step 2 – for i in range(2, n): if n % i == 0: return False",
      "Step 3 – return True. Test: prime(7) → True; prime(9) → False."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which keyword starts a function definition in Python?",
      "chon": [
       "function",
       "def",
       "return",
       "call"
      ],
      "dung": 1,
      "dap": "B. def."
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
        "return value",
        "giá trị trả về"
       ],
       [
        "built-in function",
        "hàm có sẵn"
       ],
       [
        "call",
        "gọi hàm"
       ]
      ],
      "dap": "1 – tham số; 2 – giá trị trả về; 3 – hàm có sẵn; 4 – gọi hàm."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A function without return gives None.",
        "dung": true
       },
       {
        "en": "print() and return do the same thing.",
        "dung": false
       },
       {
        "en": "len() is a built-in function.",
        "dung": true
       },
       {
        "en": "You can call a function before defining it.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: ______ inc(n): ______ n + 1",
      "dap": "def; return."
     },
     {
      "loai": "giaiThich",
      "de": "Why do programmers use functions? Write two English sentences.",
      "dap": "Example: Functions let us reuse a block of code many times. They also make programs shorter and easier to read and fix."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 26 (Hàm trong Python)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Định nghĩa và gọi được hàm có tham số.",
      "en": "Defines and calls functions with parameters."
     },
     {
      "vi": "Phân biệt hàm có và không có giá trị trả về; hàm có sẵn và hàm tự định nghĩa.",
      "en": "Tells functions with and without return values, and built-in and user-defined functions, apart."
     },
     {
      "vi": "Viết được hàm kiểm tra số nguyên tố, đếm chữ số.",
      "en": "Writes functions to test primes and count digits."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: function, define, call, parameter, return value, built-in.",
      "en": "Uses the key words correctly: function, define, call, parameter, return value, built-in."
     },
     {
      "vi": "Mô tả hàm bằng câu “The function … takes … and returns …”.",
      "en": "Describes a function with “The function … takes … and returns …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết hàm square(x) trả về x bình phương.",
      "en": "Write a function square(x) that returns x squared."
     },
     {
      "vi": "Nêu một điểm khác nhau giữa print và return.",
      "en": "Give one difference between print and return."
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
     "vi": "Đặt tình huống tính điểm nhiều trận; dự đoán kết quả gọi hàm inc.",
     "en": "Set the many-matches points problem; predict the inc calls."
    },
    "noiDung": {
     "vi": "Bảng kết quả; câu dự đoán.",
     "en": "Results table; prediction question."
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
     "vi": "Chạy ô hàm có sẵn, Ví dụ 1–2, luồng gọi hàm, Nhiệm vụ 2; đổi đối số.",
     "en": "Run the built-in functions cell, Examples 1–2, the call flow cell and Task 2; change the arguments."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai26.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai26.html; output table."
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
     "vi": "Theo dõi số ước và giá trị trả lại của prime với 1, 2, 9, 13.",
     "en": "Trace the divisor count and return value of prime for 1, 2, 9 and 13."
    },
    "noiDung": {
     "vi": "Ô Nhiệm vụ 2, bảng theo dõi.",
     "en": "Task 2 cell, trace table."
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
     "vi": "Kiến thức: hàm trong Python",
     "en": "Explain: functions in Python"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cú pháp def, return, lời gọi hàm song ngữ; đọc mã mẫu.",
     "en": "State def, return and function calls in both languages; read sample code."
    },
    "noiDung": {
     "vi": "def ten(tham số): khối lệnh; return giá trị; gọi ten(đối số).",
     "en": "def name(parameters): body; return value; call name(arguments)."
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
     "vi": "Phản biện hàm inc do AI viết dùng print thay cho return.",
     "en": "Question an AI inc function that uses print instead of return."
    },
    "noiDung": {
     "vi": "Mã của AI, ô luồng gọi hàm.",
     "en": "The AI code and the call flow cell."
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
     "vi": "Luyện tập đọc mã, làm Luyện tập 1, 2 và Vận dụng 2; củng cố từ vựng.",
     "en": "Practise reading code and do Practice 1, 2 and Application 2; review vocabulary."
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
    "vi": "Bài 26. Hàm trong Python",
    "en": "Lesson 26. Functions in Python"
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
      "vi": "Tính điểm cho cả mùa giải → chạy và sửa hàm trên trang tự học → theo dõi hàm prime với từng số → phản biện hàm AI dùng print thay cho return",
      "en": "Working out points for a whole season → run and edit functions on the self-study page → trace the prime function for several numbers → question an AI function that uses print instead of return"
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
     "Good morning, class. We have thirty matches this season. Should we write the points rule thirty times, or just once?",
     "Chào cả lớp. Mùa giải có 30 trận. Ta viết quy tắc tính điểm 30 lần, hay chỉ một lần?"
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
     "function",
     "/ˈfʌŋkʃn/",
     "hàm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai26.html (ô Python chạy trên trình duyệt bằng Pyodide; hàm có sẵn; def, return; luồng gọi hàm; hàm nhập xâu, in dãy; lời chào; prime(n); ước nguyên tố; đếm chữ số, chữ cái). Bài cũ (tin10-bai26) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** hàm có sẵn và hàm tự định nghĩa; cú pháp def, return.",
       "en": "**Recognise** built-in and user-defined functions; the def and return syntax."
      },
      {
       "vi": "**Chạy, sửa hàm trên trang tự học**, gọi một hàm nhiều lần với dữ liệu khác nhau.",
       "en": "**Run and edit functions on the self-study page**, calling one function many times with different data."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** luồng chạy khi gọi hàm.",
       "en": "**Read and explain in Vietnamese and in English** what happens when a function is called."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phân biệt print và return trong hàm.",
       "en": "**Judge code written by AI**: tell print from return in a function."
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
         "vi": "Tình huống tính điểm cả mùa; dự đoán luồng gọi hàm",
         "en": "The season points problem; predict the function calls"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy hàm trên trang tự học",
         "en": "Run functions on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng theo dõi hàm prime",
         "en": "A trace table for prime"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "def, return song ngữ",
         "en": "def and return in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hàm AI dùng print",
         "en": "Fix the AI function that uses print"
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
         "vi": "function",
         "en": "function"
        },
        {
         "vi": "/ˈfʌŋkʃn/",
         "en": "/ˈfʌŋkʃn/"
        },
        {
         "vi": "hàm",
         "en": "hàm"
        }
       ],
       [
        {
         "vi": "subprogram",
         "en": "subprogram"
        },
        {
         "vi": "/ˈsʌbprəʊɡræm/",
         "en": "/ˈsʌbprəʊɡræm/"
        },
        {
         "vi": "chương trình con",
         "en": "chương trình con"
        }
       ],
       [
        {
         "vi": "define",
         "en": "define"
        },
        {
         "vi": "/dɪˈfaɪn/",
         "en": "/dɪˈfaɪn/"
        },
        {
         "vi": "định nghĩa",
         "en": "định nghĩa"
        }
       ],
       [
        {
         "vi": "call",
         "en": "call"
        },
        {
         "vi": "/kɔːl/",
         "en": "/kɔːl/"
        },
        {
         "vi": "gọi (hàm)",
         "en": "gọi (hàm)"
        }
       ],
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
         "vi": "return value",
         "en": "return value"
        },
        {
         "vi": "/rɪˈtɜːn ˈvæljuː/",
         "en": "/rɪˈtɜːn ˈvæljuː/"
        },
        {
         "vi": "giá trị trả về",
         "en": "giá trị trả về"
        }
       ],
       [
        {
         "vi": "built-in function",
         "en": "built-in function"
        },
        {
         "vi": "/ˌbɪlt ˈɪn ˈfʌŋkʃn/",
         "en": "/ˌbɪlt ˈɪn ˈfʌŋkʃn/"
        },
        {
         "vi": "hàm có sẵn",
         "en": "hàm có sẵn"
        }
       ],
       [
        {
         "vi": "user-defined function",
         "en": "user-defined function"
        },
        {
         "vi": "/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/",
         "en": "/ˈjuːzə dɪˈfaɪnd ˈfʌŋkʃn/"
        },
        {
         "vi": "hàm tự định nghĩa",
         "en": "hàm tự định nghĩa"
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
     "function",
     "/ˈfʌŋkʃn/",
     "hàm"
    ],
    [
     "subprogram",
     "/ˈsʌbprəʊɡræm/",
     "chương trình con"
    ],
    [
     "define",
     "/dɪˈfaɪn/",
     "định nghĩa"
    ],
    [
     "call",
     "/kɔːl/",
     "gọi (hàm)"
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
    "vi": "Tình huống: tính điểm cả mùa giải",
    "en": "Problem: points for a whole season"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mùa giải có 30 trận. Mỗi trận đều tính điểm theo cùng một quy tắc: thắng 3, hoà 1, thua 0. Viết đoạn if … elif … else 30 lần thì dài và dễ sai.",
      "en": "The season has 30 matches. Every match uses the same rule: win 3, draw 1, loss 0. Writing the if … elif … else block 30 times is long and easy to get wrong."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách làm",
        "en": "Approach"
       },
       {
        "vi": "Số lần viết quy tắc",
        "en": "Times the rule is written"
       },
       {
        "vi": "Sửa quy tắc (ví dụ thắng 2 điểm)",
        "en": "Changing the rule (e.g. win = 2)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chép đoạn if cho từng trận",
         "en": "Copy the if block for each match"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "sửa 30 chỗ",
         "en": "edit 30 places"
        }
       ],
       [
        {
         "vi": "Viết một hàm diem(a, b) rồi gọi 30 lần",
         "en": "Write one function diem(a, b) and call it 30 times"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "sửa 1 chỗ",
         "en": "edit 1 place"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lợi ích chính của việc viết hàm là gì?",
       "en": "What is the main benefit of writing a function?"
      },
      "chon": [
       {
        "vi": "Viết một lần, dùng lại nhiều lần, sửa ở một chỗ.",
        "en": "Write it once, use it many times, fix it in one place."
       },
       {
        "vi": "Chương trình chạy không cần máy tính.",
        "en": "The program runs without a computer."
       },
       {
        "vi": "Không cần biến nữa.",
        "en": "No more variables are needed."
       },
       {
        "vi": "Không bao giờ có lỗi.",
        "en": "There are never any errors."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học cách định nghĩa và gọi hàm trong Python.",
       "en": "This lesson covers defining and calling functions in Python."
      }
     }
    }
   ],
   "giang": [
    [
     "Write the rule once and reuse it.",
     "Viết quy tắc một lần rồi dùng lại."
    ]
   ],
   "meo": "Gợi nhớ Bài 19: chương trình tính điểm bóng đá bằng if."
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
      "vi": "def inc(n): return n + 1. Sau a = inc(3) và b = inc(a) * 2, lệnh print(a, b) in ra gì?",
      "en": "def inc(n): return n + 1. After a = inc(3) and b = inc(a) * 2, what does print(a, b) show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 4 8.",
       "en": "A. 4 8."
      },
      {
       "vi": "B. 4 10.",
       "en": "B. 4 10."
      },
      {
       "vi": "C. 3 8.",
       "en": "C. 3 8."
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
   "meo": "Đáp án B: a = 4, inc(4) = 5, nhân 2 được 10."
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
       "vi": "Hàm trong Python – trang tự học Tin 10 Bài 26 (ô Python chạy trên trình duyệt)",
       "en": "Functions in Python – Tin 10 Lesson 26 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai26.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô luồng gọi hàm in 4 10.",
      "ds": [
       {
        "vi": "Ô hàm có sẵn: chạy, rồi đổi \"52\" thành \"5.2\" ở dòng int(): thông báo lỗi là gì?",
        "en": "Built-in functions cell: run it, then change \"52\" to \"5.2\" in int(): what error appears?"
       },
       {
        "vi": "Ô luồng gọi hàm: dự đoán rồi chạy; đổi inc(3) thành inc(10).",
        "en": "Call flow cell: predict, then run; change inc(3) to inc(10)."
       },
       {
        "vi": "Nhiệm vụ 2: chạy prime; đổi range(1, 31) thành range(1, 51).",
        "en": "Task 2: run prime; change range(1, 31) to range(1, 51)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Call the function with a new number.",
     "Gọi hàm với một số mới."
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
         "vi": "len(\"Tin\"), len([4, 5])",
         "en": "len(\"Tin\"). len([4. 5])"
        },
        {
         "vi": "3 2",
         "en": "3 2"
        }
       ],
       [
        {
         "vi": "list(\"abc\")",
         "en": "list(\"abc\")"
        },
        {
         "vi": "['a', 'b', 'c']",
         "en": "['a'. 'b'. 'c']"
        }
       ],
       [
        {
         "vi": "int(\"5.2\")",
         "en": "int(\"5.2\")"
        },
        {
         "vi": "ValueError",
         "en": "ValueError"
        }
       ],
       [
        {
         "vi": "a = inc(3); b = inc(a) * 2",
         "en": "a = inc(3); b = inc(a) * 2"
        },
        {
         "vi": "4 10",
         "en": "4 10"
        }
       ],
       [
        {
         "vi": "prime(13), prime(9), prime(1)",
         "en": "prime(13). prime(9). prime(1)"
        },
        {
         "vi": "True False False",
         "en": "True False False"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A function gives back a value.",
     "Hàm trả lại một giá trị."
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
    "vi": "Theo dõi hàm prime",
    "en": "Tracing the prime function"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hàm prime(n) đếm số ước k của n với 1 ≤ k < n; nếu đếm được đúng 1 ước thì n là số nguyên tố.",
      "en": "prime(n) counts the divisors k of n with 1 ≤ k < n; if there is exactly 1, n is prime."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "n",
        "en": "n"
       },
       {
        "vi": "Các ước k < n",
        "en": "Divisors k < n"
       },
       {
        "vi": "C",
        "en": "C"
       },
       {
        "vi": "prime(n)",
        "en": "prime(n)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "(không có)",
         "en": "(none)"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "False",
         "en": "False"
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
         "vi": "True",
         "en": "True"
        }
       ],
       [
        {
         "vi": "9",
         "en": "9"
        },
        {
         "vi": "1, 3",
         "en": "1. 3"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "False",
         "en": "False"
        }
       ],
       [
        {
         "vi": "13",
         "en": "13"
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
         "vi": "True",
         "en": "True"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: cùng một hàm, gọi với đối số khác nhau cho kết quả khác nhau; lệnh return đưa kết quả về chỗ gọi hàm.",
      "en": "Conclusion: one function called with different arguments gives different results; return sends the result back to where the function was called."
     }
    }
   ],
   "giang": [
    [
     "The same function works for every number.",
     "Cùng một hàm dùng được cho mọi số."
    ]
   ],
   "meo": "Năng lực số: chia bài toán lớn thành hàm nhỏ, kiểm thử từng hàm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hàm trong Python",
    "en": "Functions in Python"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hàm có sẵn (thiết kế sẵn): print(), input(), len(), int(), float(), str(), list(), type()…; gọi là dùng được.",
       "en": "Built-in functions: print(), input(), len(), int(), float(), str(), list(), type()…; just call them."
      },
      {
       "vi": "Hàm tự định nghĩa: def ten_ham(tham số): khối lệnh (lùi 4 dấu cách). Lệnh return giá trị kết thúc hàm và trả giá trị về chỗ gọi.",
       "en": "User-defined function: def function_name(parameters): body (indented 4 spaces). return value ends the function and sends the value back to the caller."
      },
      {
       "vi": "Hàm không có return (hoặc return trống) không trả lại giá trị (trả lại None); thường dùng để in hoặc thực hiện một việc.",
       "en": "A function with no return (or a bare return) gives back no value (None); it is usually used to print or do a job."
      }
     ]
    }
   ],
   "giang": [
    [
     "Define the function before you call it.",
     "Định nghĩa hàm trước khi gọi."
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
     "return value",
     "/rɪˈtɜːn ˈvæljuː/",
     "giá trị trả lại"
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
    "vi": "Mã mẫu: hàm tính điểm",
    "en": "Sample code: a points function"
   },
   "khoi": [
    {
     "ma": {
      "vi": "def diem(a, b):\n    if a > b:\n        return 3\n    elif a == b:\n        return 1\n    return 0\nprint(diem(2, 1) + diem(0, 0) + diem(3, 2))",
      "en": "def points(a, b):\n    if a > b:\n        return 3\n    elif a == b:\n        return 1\n    return 0\nprint(points(2, 1) + points(0, 0) + points(3, 2))"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 7 (3 + 1 + 3).",
       "en": "Output: 7 (3 + 1 + 3)."
      },
      {
       "vi": "Thêm + diem(1, 2) rồi chạy lại trong một ô trên trang tự học: vẫn in 7 (thua 0 điểm).",
       "en": "Add + points(1, 2) and run it again in a cell on the self-study page: it still prints 7 (a loss is 0)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "We call the function three times.",
     "Ta gọi hàm ba lần."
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
      "vi": "Yêu cầu: hàm inc(n) trả lại n + 1. Chatbot viết: def inc(n): print(n + 1). Sau đó chạy a = inc(3); b = inc(a) * 2.",
      "en": "Task: a function inc(n) that gives back n + 1. A chatbot writes: def inc(n): print(n + 1). Then it runs a = inc(3); b = inc(a) * 2."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuyện gì xảy ra?",
       "en": "What happens?"
      },
      "chon": [
       {
        "vi": "In 4 rồi báo TypeError: hàm chỉ in, không return nên a là None, None + 1 lỗi.",
        "en": "It prints 4, then TypeError: the function only prints and doesn't return, so a is None and None + 1 fails."
       },
       {
        "vi": "In 4 10 như mã đúng.",
        "en": "It prints 4 10 like the correct code."
       },
       {
        "vi": "Báo lỗi cú pháp ngay dòng def.",
        "en": "A syntax error on the def line."
       },
       {
        "vi": "Không in gì.",
        "en": "It prints nothing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sửa ô luồng gọi hàm thành print(n + 1) rồi chạy để thấy lỗi. Sửa lại: return n + 1. In ra màn hình khác với trả lại giá trị.",
       "en": "Change the call flow cell to print(n + 1) and run it to see the error. Fix: return n + 1. Printing is not the same as returning a value."
      }
     }
    }
   ],
   "giang": [
    [
     "Printing is not returning.",
     "In ra không phải là trả lại."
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
      "vi": "def f(x):\n    return x * x - 1\nprint(f(f(2)))",
      "en": "def f(x):\n    return x * x - 1\nprint(f(f(2)))"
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
        "vi": "8",
        "en": "8"
       },
       {
        "vi": "3",
        "en": "3"
       },
       {
        "vi": "15",
        "en": "15"
       },
       {
        "vi": "9",
        "en": "9"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "f(2) = 4 − 1 = 3; f(3) = 9 − 1 = 8.",
       "en": "f(2) = 4 − 1 = 3; f(3) = 9 − 1 = 8."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 26 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 26 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Work from the inside out.",
     "Tính từ trong ra ngoài."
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
    "vi": "Hàm quanh ta",
    "en": "Functions around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: in các ước nguyên tố của n, dùng lại hàm prime (n = 60 → 2 3 5).",
       "en": "Practice 1 cell: print the prime divisors of n, reusing prime (n = 60 → 2 3 5)."
      },
      {
       "vi": "Ô Luyện tập 2: hàm numbers(s) đếm chữ số (\"0101abc\" → 4).",
       "en": "Practice 2 cell: numbers(s) counts digits (\"0101abc\" → 4)."
      },
      {
       "vi": "Nút “Tính tổng” trong bảng tính là một hàm có sẵn: em đưa vào các ô, nó trả lại tổng.",
       "en": "The Sum button in a spreadsheet is a built-in function: you give it cells, it gives back the total."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: trong ứng dụng em hay dùng, nút nào giống một hàm?",
      "en": "Discuss: in apps you use, which button works like a function?"
     }
    }
   ],
   "giang": [
    [
     "Good functions do one job well.",
     "Hàm tốt làm tốt một việc."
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
        "function",
        "hàm"
       ],
       [
        "subprogram",
        "chương trình con"
       ],
       [
        "define",
        "định nghĩa"
       ],
       [
        "call",
        "gọi (hàm)"
       ],
       [
        "parameter",
        "tham số"
       ],
       [
        "return value",
        "giá trị trả về"
       ],
       [
        "built-in function",
        "hàm có sẵn"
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
       "vi": "Viết hàm vuong(x) trả lại x bình phương.",
       "en": "Write a function square(x) that returns x squared."
      },
      {
       "vi": "Hàm không có return trả lại giá trị gì?",
       "en": "What does a function with no return give back?"
      },
      {
       "vi": "Kể 3 hàm có sẵn của Python.",
       "en": "Name 3 built-in Python functions."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: def vuong(x): return x * x. Câu 2: None.",
      "en": "Answer to question 1: def square(x): return x * x. Question 2: None."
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
      "vi": "Bài sau: tham số của hàm. Về nhà làm hết các ô trên trang tự học Bài 26 và đề tự luyện.",
      "en": "Next lesson: function parameters. At home, finish the cells on the Lesson 26 self-study page and the practice test."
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
