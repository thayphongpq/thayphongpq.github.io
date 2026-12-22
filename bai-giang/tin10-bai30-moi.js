/* Bài giảng song ngữ – Bài 30. Kiểm thử và gỡ lỗi chương trình – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai30.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ƯCLN(20, 16): các vòng (20, 16) → (4, 16) → (4, 12) → (4, 8) → (4, 4), 4 vòng lặp, đáp số 4. ƯCLN(12, 18): 2 vòng, đáp số 6. Bộ test [20, 16, 4], [7, 7, 7], [1, 100, 1], [17, 5, 1], [36, 24, 12] đều đúng. m = 0, n = 5: m, n không đổi, lặp mãi. Luyện tập 2 nhập 12 và 5 in 125 (nối xâu), sửa int() thì in 17. Sắp xếp của AI (j > 1, range(len(A) - 1)) cho [10, 0, 1, 2, 5, 8, 4]; bản đã sửa (j > 0, range(1, len(A))) cho [0, 1, 2, 4, 5, 8, 10].
   Bài cũ tin10-bai30 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai30-moi",
 "tieuDe": {
  "vi": "Bài 30. Kiểm thử và gỡ lỗi chương trình (khung Góc Lý Tin)",
  "en": "Lesson 30. Testing and debugging programs (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Một đoạn video ngắn tình huống bị thủng lưới (tuỳ chọn) làm tình huống mở đầu.",
     "en": "A short clip of a goal conceded (optional) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả cách kiểm thử và gỡ lỗi bằng tiếng Anh, ô “Try it” và Worksheet 30. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The expected output is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing testing and debugging in English, the “Try it” cells and Worksheet 30. Beginner classes: Level 1 – only the word list and the frame “The expected output is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "testing",
     "am": "/ˈtestɪŋ/",
     "nghia": "kiểm thử",
     "cau": "Testing shows whether a program gives the right results."
    },
    {
     "tu": "debugging",
     "am": "/ˌdiːˈbʌɡɪŋ/",
     "nghia": "gỡ lỗi",
     "cau": "Debugging means finding and fixing bugs."
    },
    {
     "tu": "bug",
     "am": "/bʌɡ/",
     "nghia": "lỗi (trong chương trình)",
     "cau": "The program has a bug when m = 0."
    },
    {
     "tu": "test case",
     "am": "/test keɪs/",
     "nghia": "bộ dữ liệu kiểm thử",
     "cau": "Each test case has an input and an expected output."
    },
    {
     "tu": "expected output",
     "am": "/ɪkˈspektɪd ˈaʊtpʊt/",
     "nghia": "kết quả mong đợi",
     "cau": "The expected output for 12 and 18 is 6."
    },
    {
     "tu": "intermediate value",
     "am": "/ˌɪntəˈmiːdiət ˈvæljuː/",
     "nghia": "giá trị trung gian",
     "cau": "Print the intermediate values of m and n."
    },
    {
     "tu": "breakpoint",
     "am": "/ˈbreɪkpɔɪnt/",
     "nghia": "điểm dừng",
     "cau": "Set a breakpoint to pause the program."
    },
    {
     "tu": "trace table",
     "am": "/treɪs ˈteɪbl/",
     "nghia": "bảng theo dõi giá trị",
     "cau": "The trace table shows m and n after each loop."
    },
    {
     "tu": "boundary",
     "am": "/ˈbaʊndri/",
     "nghia": "giá trị biên",
     "cau": "Test the boundary values, like 0 and 1."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả bộ kiểm thử",
       "en": "Describing test cases"
      },
      "mau": [
       "For the input 12 and 18, the expected output is 6.",
       "This test case checks the boundary value 0."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh kết quả",
       "en": "Comparing results"
      },
      "mau": [
       "The actual output is 0, but the expected output is 5.",
       "The results match, so the test case passes."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách gỡ lỗi",
       "en": "Describing debugging"
      },
      "mau": [
       "I printed the intermediate values of m and n.",
       "I set a breakpoint on line 4 and ran the program step by step."
      ]
     },
     {
      "chucNang": {
       "vi": "Kết luận",
       "en": "Drawing conclusions"
      },
      "mau": [
       "Test cases can show bugs, but they cannot prove a program has no bugs.",
       "The bug happens when m is 0, so the loop never stops."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi lập bộ kiểm thử, so sánh kết quả thực tế với kết quả mong đợi và mô tả cách gỡ lỗi.",
     "en": "Students use English when they make test cases, compare actual and expected outputs and describe how they debug."
    }
   },
   "c4": {
    "content": {
     "vi": "Các cách kiểm thử: đọc thông báo lỗi, bộ kiểm thử, in giá trị trung gian, điểm dừng; bảng theo dõi giá trị; giá trị biên; ví dụ ƯCLN; gỡ lỗi chương trình sắp xếp.",
     "en": "Testing methods: reading error messages, test cases, printing intermediate values, breakpoints; trace tables; boundary values; the GCD example; debugging a sorting program."
    },
    "communication": {
     "vi": "Mô tả bộ kiểm thử, so sánh kết quả, mô tả cách gỡ lỗi, kết luận.",
     "en": "Describe test cases, compare results, describe debugging, draw conclusions."
    },
    "cognition": {
     "vi": "Gỡ lỗi có hệ thống; chọn bộ kiểm thử gồm cả giá trị biên.",
     "en": "Debug step by step; choose test cases including boundary values."
    },
    "culture": {
     "vi": "Làm việc theo cặp: một bạn viết, một bạn thử; dùng AI gợi ý bộ kiểm thử rồi tự kiểm tra.",
     "en": "Pair work: one writes, one tests; ask AI for test cases and check them."
    }
   },
   "phieu": {
    "tomTat": [
     "A program with no error message can still have bugs, so we must test it.",
     "A test case has an input and an expected output; include boundary values like 0, 1 and empty lists.",
     "Printing intermediate values shows how variables change and where the result goes wrong.",
     "A breakpoint pauses the program so we can run it step by step and watch the variables.",
     "Test cases can show that a program has bugs, but they cannot prove it has none."
    ],
    "viDu": {
     "de": "Debug the GCD loop: while m != n: if m > n: m = m - n else: n = n - m, with m = 0, n = 5.",
     "buoc": [
      "Step 1 – Print m and n inside the loop: 0 5, 0 5, 0 5 …",
      "Step 2 – n - m is always 5, so the loop never stops (infinite loop).",
      "Step 3 – Fix: check the case m == 0 or n == 0 before the loop."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which method pauses the program so you can watch the variables?",
      "chon": [
       "Printing intermediate values",
       "Using a breakpoint",
       "Reading the error message",
       "Writing a comment"
      ],
      "dung": 1,
      "dap": "B. Using a breakpoint."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "test case",
        "bộ dữ liệu kiểm thử"
       ],
       [
        "expected output",
        "kết quả mong đợi"
       ],
       [
        "breakpoint",
        "điểm dừng"
       ],
       [
        "debugging",
        "gỡ lỗi"
       ]
      ],
      "dap": "1 – bộ dữ liệu kiểm thử; 2 – kết quả mong đợi; 3 – điểm dừng; 4 – gỡ lỗi."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "If there is no error message, the program is always correct.",
        "dung": false
       },
       {
        "en": "Good test cases include boundary values.",
        "dung": true
       },
       {
        "en": "Test cases can prove that a program has no bugs.",
        "dung": false
       },
       {
        "en": "We should check the test cases that AI suggests.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "A table that shows the values of variables after each step is a ______ table.",
      "dap": "trace."
     },
     {
      "loai": "giaiThich",
      "de": "Describe one way to find a logic error. Write in English.",
      "dap": "Example: I print the intermediate values of the variables inside the loop and compare them with what I expect."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 30 (Kiểm thử và gỡ lỗi chương trình). Bài này soạn mới, không có PowerPoint gốc."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lập được bộ kiểm thử có giá trị biên.",
      "en": "Makes test cases with boundary values."
     },
     {
      "vi": "Dùng được cách in giá trị trung gian, điểm dừng, bảng theo dõi.",
      "en": "Uses printing, breakpoints and trace tables."
     },
     {
      "vi": "Tìm và sửa được lỗi logic đơn giản.",
      "en": "Finds and fixes simple logic errors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: testing, debugging, bug, test case, expected output, breakpoint.",
      "en": "Uses the key words correctly: testing, debugging, bug, test case, expected output, breakpoint."
     },
     {
      "vi": "So sánh kết quả bằng “The actual output is …, but the expected output is …”.",
      "en": "Compares results with “The actual output is …, but the expected output is …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết một bộ kiểm thử (đầu vào, kết quả mong đợi) cho hàm ƯCLN.",
      "en": "Write one test case (input, expected output) for the GCD function."
     },
     {
      "vi": "Nêu bằng tiếng Anh một cách gỡ lỗi.",
      "en": "Name one debugging method in English."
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
     "vi": "Đặt tình huống xem lại video tìm lỗi; dự đoán số vòng lặp của ƯCLN(20, 16).",
     "en": "Set the replay problem; predict how many loops GCD(20, 16) takes."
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
     "vi": "Chạy cách 1 (in từng vòng), ô nhiều bộ test, ô vùng biên; thêm bộ test.",
     "en": "Run method 1 (print each loop), the multiple tests cell and the edge case cell; add tests."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai30.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai30.html; output table."
    },
    "sanPham": {
     "vi": "Bảng bộ test – kết quả.",
     "en": "A test–result table."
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
     "vi": "Lập bảng theo dõi m, n với 20, 16; giải thích vì sao m = 0 lặp mãi.",
     "en": "Trace m and n for 20 and 16; explain why m = 0 never stops."
    },
    "noiDung": {
     "vi": "Ô cách 1, ô vùng biên, bảng theo dõi.",
     "en": "Method 1 cell, edge case cell, trace table."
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
     "vi": "Kiến thức: kiểm thử và gỡ lỗi chương trình",
     "en": "Explain: testing and debugging"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu kiểm thử, gỡ lỗi, bộ test, vùng biên, in trung gian song ngữ; đọc mã mẫu.",
     "en": "State testing, debugging, test cases, edge cases and tracing prints in both languages; read sample code."
    },
    "noiDung": {
     "vi": "Kiểm thử: chạy với dữ liệu đã biết đáp số; gỡ lỗi: tìm vị trí và sửa; dùng print() hoặc điểm dừng.",
     "en": "Testing: run with data whose answer is known; debugging: find where and fix; use print() or breakpoints."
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
     "vi": "Phản biện chương trình sắp xếp do AI viết bằng bộ test và in trung gian.",
     "en": "Question an AI sorting program with a test case and tracing prints."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Vận dụng 1, ô đã sửa.",
     "en": "The AI code, the Application 1 cell and the fixed cell."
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
     "vi": "Luyện tập lập bảng theo dõi, làm Luyện tập 1, 2; củng cố từ vựng.",
     "en": "Practise trace tables and do Practice 1 and 2; review vocabulary."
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
    "vi": "Bài 30. Kiểm thử và gỡ lỗi chương trình",
    "en": "Lesson 30. Testing and debugging programs"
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
      "vi": "Xem lại video trận đấu để tìm chỗ thủng lưới → chạy chương trình ƯCLN có in trung gian trên trang tự học → lập bảng theo dõi, thử vùng biên → phản biện chương trình sắp xếp do AI viết",
      "en": "Replaying the match video to find where we conceded → run the GCD program with tracing prints on the self-study page → make a trace table and test the edge cases → question a sorting program written by AI"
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
     "Good morning, class. After a loss, the coach replays the video step by step to find the mistake. Today we do the same with programs.",
     "Chào cả lớp. Sau trận thua, huấn luyện viên xem lại video từng pha để tìm chỗ sai. Hôm nay ta làm như vậy với chương trình."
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
     "testing",
     "/ˈtestɪŋ/",
     "kiểm thử"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai30.html (ô Python chạy trên trình duyệt bằng Pyodide; ƯCLN bằng phép trừ; in theo dõi từng vòng; giả lập điểm dừng; chạy nhiều bộ test; vùng biên m = 0; ZeroDivisionError; cộng xâu; sắp xếp chèn có lỗi và đã sửa). Chú ý: chương trình ƯCLN chỉ nhập số nguyên dương, nhập 0 hoặc số âm sẽ lặp mãi. Bài cũ (tin10-bai30) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** kiểm thử (testing), gỡ lỗi (debugging), bộ test và vùng biên.",
       "en": "**Recognise** testing, debugging, test cases and edge cases."
      },
      {
       "vi": "**Chạy chương trình có in trung gian trên trang tự học**, lập bảng theo dõi để tìm lỗi.",
       "en": "**Run programs with tracing prints on the self-study page** and make trace tables to find errors."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** các bước kiểm thử và gỡ lỗi.",
       "en": "**Read and explain the steps of testing and debugging in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: dùng bộ test để phát hiện chương trình sắp xếp sai.",
       "en": "**Judge code written by AI**: use test cases to show that a sorting program is wrong."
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
         "vi": "Tình huống xem lại video trận đấu; dự đoán số vòng lặp",
         "en": "The match replay problem; predict the number of loops"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy ƯCLN có in trung gian trên trang tự học",
         "en": "Run the GCD program with tracing prints on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng theo dõi m, n; thử vùng biên",
         "en": "A trace table for m and n; edge cases"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Kiểm thử, gỡ lỗi song ngữ",
         "en": "Testing and debugging in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa chương trình sắp xếp của AI",
         "en": "Fix the AI sorting program"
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
         "vi": "testing",
         "en": "testing"
        },
        {
         "vi": "/ˈtestɪŋ/",
         "en": "/ˈtestɪŋ/"
        },
        {
         "vi": "kiểm thử",
         "en": "kiểm thử"
        }
       ],
       [
        {
         "vi": "debugging",
         "en": "debugging"
        },
        {
         "vi": "/ˌdiːˈbʌɡɪŋ/",
         "en": "/ˌdiːˈbʌɡɪŋ/"
        },
        {
         "vi": "gỡ lỗi",
         "en": "gỡ lỗi"
        }
       ],
       [
        {
         "vi": "bug",
         "en": "bug"
        },
        {
         "vi": "/bʌɡ/",
         "en": "/bʌɡ/"
        },
        {
         "vi": "lỗi (trong chương trình)",
         "en": "lỗi (trong chương trình)"
        }
       ],
       [
        {
         "vi": "test case",
         "en": "test case"
        },
        {
         "vi": "/test keɪs/",
         "en": "/test keɪs/"
        },
        {
         "vi": "bộ dữ liệu kiểm thử",
         "en": "bộ dữ liệu kiểm thử"
        }
       ],
       [
        {
         "vi": "expected output",
         "en": "expected output"
        },
        {
         "vi": "/ɪkˈspektɪd ˈaʊtpʊt/",
         "en": "/ɪkˈspektɪd ˈaʊtpʊt/"
        },
        {
         "vi": "kết quả mong đợi",
         "en": "kết quả mong đợi"
        }
       ],
       [
        {
         "vi": "intermediate value",
         "en": "intermediate value"
        },
        {
         "vi": "/ˌɪntəˈmiːdiət ˈvæljuː/",
         "en": "/ˌɪntəˈmiːdiət ˈvæljuː/"
        },
        {
         "vi": "giá trị trung gian",
         "en": "giá trị trung gian"
        }
       ],
       [
        {
         "vi": "breakpoint",
         "en": "breakpoint"
        },
        {
         "vi": "/ˈbreɪkpɔɪnt/",
         "en": "/ˈbreɪkpɔɪnt/"
        },
        {
         "vi": "điểm dừng",
         "en": "điểm dừng"
        }
       ],
       [
        {
         "vi": "trace table",
         "en": "trace table"
        },
        {
         "vi": "/treɪs ˈteɪbl/",
         "en": "/treɪs ˈteɪbl/"
        },
        {
         "vi": "bảng theo dõi giá trị",
         "en": "bảng theo dõi giá trị"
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
     "testing",
     "/ˈtestɪŋ/",
     "kiểm thử"
    ],
    [
     "debugging",
     "/ˌdiːˈbʌɡɪŋ/",
     "gỡ lỗi"
    ],
    [
     "bug",
     "/bʌɡ/",
     "lỗi (trong chương trình)"
    ],
    [
     "test case",
     "/test keɪs/",
     "bộ dữ liệu kiểm thử"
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
    "vi": "Tình huống: xem lại video trận đấu",
    "en": "Problem: replaying the match"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội thua 0–1. Huấn luyện viên không đoán, mà xem lại video từng pha, dừng hình ở chỗ nghi ngờ, ghi lại vị trí từng cầu thủ để tìm ra lỗi.",
      "en": "We lost 0–1. Instead of guessing, the coach replays the video move by move, pauses at the suspicious moment and notes where each player was, to find the mistake."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Xem lại trận đấu",
        "en": "Reviewing the match"
       },
       {
        "vi": "Với chương trình",
        "en": "With a program"
       }
      ],
      "hang": [
       [
        {
         "vi": "Xem lại từng pha",
         "en": "Replay each move"
        },
        {
         "vi": "Chạy từng bước, in giá trị biến",
         "en": "Run step by step, print the variables"
        }
       ],
       [
        {
         "vi": "Dừng hình ở pha nghi ngờ",
         "en": "Pause at the suspicious moment"
        },
        {
         "vi": "Đặt điểm dừng (breakpoint)",
         "en": "Set a breakpoint"
        }
       ],
       [
        {
         "vi": "Đá thử với nhiều đối thủ",
         "en": "Play against several opponents"
        },
        {
         "vi": "Chạy nhiều bộ test",
         "en": "Run many test cases"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách nào giúp tìm lỗi chương trình nhanh nhất?",
       "en": "Which way finds a program's mistake fastest?"
      },
      "chon": [
       {
        "vi": "Chạy với dữ liệu đã biết đáp số và in giá trị biến qua từng bước.",
        "en": "Run it with data whose answer you know and print the variables at each step."
       },
       {
        "vi": "Đọc lại mã nhiều lần mà không chạy.",
        "en": "Read the code again and again without running it."
       },
       {
        "vi": "Xoá hết rồi viết lại.",
        "en": "Delete it all and start again."
       },
       {
        "vi": "Đợi máy tự sửa.",
        "en": "Wait for the computer to fix it."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là kiểm thử và gỡ lỗi chương trình.",
       "en": "That is testing and debugging."
      }
     }
    }
   ],
   "giang": [
    [
     "Find the mistake step by step.",
     "Tìm lỗi từng bước một."
    ]
   ],
   "meo": "Có thể chiếu một pha bóng thật để học sinh tự phân tích."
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
      "vi": "Chương trình ƯCLN bằng phép trừ: khi m khác n, lấy số lớn trừ số bé. Với m = 20, n = 16 thì vòng lặp chạy mấy lần?",
      "en": "The GCD program by subtraction: while m and n differ, subtract the smaller from the larger. With m = 20 and n = 16, how many times does the loop run?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 2 lần.",
       "en": "A. 2 times."
      },
      {
       "vi": "B. 4 lần.",
       "en": "B. 4 times."
      },
      {
       "vi": "C. 16 lần.",
       "en": "C. 16 times."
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
   "meo": "Đáp án B: (20, 16) → (4, 16) → (4, 12) → (4, 8) → (4, 4)."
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
       "vi": "Kiểm thử và gỡ lỗi chương trình – trang tự học Tin 10 Bài 30 (ô Python chạy trên trình duyệt)",
       "en": "Testing and debugging – Tin 10 Lesson 30 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai30.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; cách 1 với 20, 16 in 4 vòng lặp và đáp số 4.",
      "ds": [
       {
        "vi": "Cách 1: chạy với 20, 16 và xem các dòng Vòng lặp; đổi thành 12, 18. Chỉ nhập số nguyên dương.",
        "en": "Method 1: run with 20 and 16 and read the Loop lines; then try 12 and 18. Enter positive whole numbers only."
       },
       {
        "vi": "Ô nhiều bộ test: chạy, rồi thêm bộ test của em, ví dụ [12, 18, 6].",
        "en": "Multiple tests cell: run it, then add your own test, e.g. [12, 18, 6]."
       },
       {
        "vi": "Ô vùng biên m = 0: chạy, quan sát m, n qua 5 vòng.",
        "en": "Edge case cell with m = 0: run it and watch m and n over 5 loops."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Add your own test case.",
     "Thêm bộ test của em."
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
        "vi": "Bộ test (m, n)",
        "en": "Test (m, n)"
       },
       {
        "vi": "Kết quả đúng",
        "en": "Expected"
       },
       {
        "vi": "Chương trình",
        "en": "Program"
       },
       {
        "vi": "Đánh giá",
        "en": "Verdict"
       }
      ],
      "hang": [
       [
        {
         "vi": "20, 16",
         "en": "20. 16"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "đúng",
         "en": "correct"
        }
       ],
       [
        {
         "vi": "12, 18",
         "en": "12. 18"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "đúng",
         "en": "correct"
        }
       ],
       [
        {
         "vi": "7, 7",
         "en": "7. 7"
        },
        {
         "vi": "7",
         "en": "7"
        },
        {
         "vi": "7",
         "en": "7"
        },
        {
         "vi": "đúng",
         "en": "correct"
        }
       ],
       [
        {
         "vi": "17, 5",
         "en": "17. 5"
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
         "vi": "đúng",
         "en": "correct"
        }
       ],
       [
        {
         "vi": "0, 5",
         "en": "0. 5"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "lặp mãi",
         "en": "never stops"
        },
        {
         "vi": "lỗi vùng biên",
         "en": "edge case bug"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Compare the output with the expected answer.",
     "So kết quả với đáp số đúng."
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
    "vi": "Bảng theo dõi và vùng biên",
    "en": "Trace table and edge cases"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Vòng",
        "en": "Loop"
       },
       {
        "vi": "m",
        "en": "m"
       },
       {
        "vi": "n",
        "en": "n"
       },
       {
        "vi": "Phép trừ",
        "en": "Subtraction"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "16",
         "en": "16"
        },
        {
         "vi": "m = 20 − 16",
         "en": "m = 20 − 16"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "16",
         "en": "16"
        },
        {
         "vi": "n = 16 − 4",
         "en": "n = 16 − 4"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "n = 12 − 4",
         "en": "n = 12 − 4"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "n = 8 − 4",
         "en": "n = 8 − 4"
        }
       ],
       [
        {
         "vi": "dừng",
         "en": "stop"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "m = n, in 4",
         "en": "m = n, print 4"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Vùng biên m = 0, n = 5: m < n nên n = 5 − 0 = 5, không đổi; điều kiện m ≠ n luôn đúng nên lặp mãi. Chương trình chỉ đúng với số nguyên dương: phải kiểm tra dữ liệu vào hoặc nói rõ điều kiện.",
      "en": "Edge case m = 0, n = 5: m < n, so n = 5 − 0 = 5, unchanged; m ≠ n stays True, so it loops forever. The program only works for positive whole numbers: check the input or state the condition clearly."
     }
    }
   ],
   "giang": [
    [
     "Always try the edge cases.",
     "Luôn thử các trường hợp biên."
    ]
   ],
   "meo": "Năng lực số: thiết kế bộ test có cả trường hợp thường và trường hợp biên."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Kiểm thử và gỡ lỗi",
    "en": "Testing and debugging"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Kiểm thử (testing): chạy chương trình với các bộ test đã biết kết quả đúng, gồm trường hợp thường và trường hợp biên, rồi so sánh.",
       "en": "Testing: run the program with test cases whose correct answers are known, both ordinary and edge cases, and compare."
      },
      {
       "vi": "Gỡ lỗi (debugging): tìm chính xác vị trí lỗi và sửa. Cách làm: in giá trị biến qua từng bước (print), đặt điểm dừng, lập bảng theo dõi.",
       "en": "Debugging: find exactly where the error is and fix it. How: print the variables at each step, set breakpoints, make a trace table."
      },
      {
       "vi": "Sau khi sửa phải kiểm thử lại với tất cả bộ test.",
       "en": "After a fix, test again with every test case."
      }
     ]
    }
   ],
   "giang": [
    [
     "Test, find, fix, test again.",
     "Kiểm thử, tìm lỗi, sửa, kiểm thử lại."
    ]
   ],
   "lenh": [
    [
     "Read these steps aloud in English.",
     "Đọc to các bước này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "debugging",
     "/ˌdiːˈbʌɡɪŋ/",
     "gỡ lỗi"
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
    "vi": "Mã mẫu: tìm lỗi bằng bộ test",
    "en": "Sample code: finding a bug with a test"
   },
   "khoi": [
    {
     "ma": {
      "vi": "m = input(\"Nhập m: \")\nn = input(\"Nhập n: \")\nprint(\"Tổng:\", m + n)",
      "en": "m = input(\"Enter m: \")\nn = input(\"Enter n: \")\nprint(\"Sum:\", m + n)"
     }
    },
    {
     "ds": [
      {
       "vi": "Bộ test 12 và 5, đáp số đúng 17; chương trình in 125: sai.",
       "en": "Test 12 and 5, expected 17; the program prints 125: wrong."
      },
      {
       "vi": "Nguyên nhân: input() trả lại xâu, + nối hai xâu. Sửa: m = int(input(…)), n = int(input(…)). Thử ở ô Luyện tập 2.",
       "en": "Cause: input() gives back strings, and + joins them. Fix: m = int(input(…)), n = int(input(…)). Try it in the Practice 2 cell."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "One test can reveal the bug.",
     "Một bộ test có thể lộ ra lỗi."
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
    "vi": "Chương trình này của AI đúng hay sai?",
    "en": "Is this AI program right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: sắp xếp A = [10, 1, 5, 2, 8, 0, 4] tăng dần. Chatbot viết:",
      "en": "Task: sort A = [10, 1, 5, 2, 8, 0, 4] in increasing order. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "for i in range(len(A) - 1):\n    j = i\n    while j > 1 and A[j] < A[j-1]:\n        đổi chỗ A[j], A[j-1]\n        j = j - 1",
      "en": "for i in range(len(A) - 1):\n    j = i\n    while j > 1 and A[j] < A[j-1]:\n        swap A[j], A[j-1]\n        j = j - 1"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chạy ô Vận dụng 1 thì kết quả nói lên điều gì?",
       "en": "What does running the Application 1 cell tell you?"
      },
      "chon": [
       {
        "vi": "In [10, 0, 1, 2, 5, 8, 4]: sai; j > 1 không bao giờ so A[1] với A[0], range(len(A) - 1) bỏ sót phần tử cuối.",
        "en": "It prints [10, 0, 1, 2, 5, 8, 4]: wrong; j > 1 never compares A[1] with A[0], and range(len(A) - 1) misses the last element."
       },
       {
        "vi": "Đã sắp xếp đúng.",
        "en": "It is sorted correctly."
       },
       {
        "vi": "Báo lỗi IndexError.",
        "en": "It raises IndexError."
       },
       {
        "vi": "Chạy mãi không dừng.",
        "en": "It never stops."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bản đã sửa trên trang (ô kiểm tra) dùng range(1, len(A)) và j > 0, in từng vòng và cho [0, 1, 2, 4, 5, 8, 10]. Thử thêm dãy giảm dần.",
       "en": "The fixed version on the page (the check cell) uses range(1, len(A)) and j > 0, prints each round and gives [0, 1, 2, 4, 5, 8, 10]. Also try a decreasing list."
      }
     }
    }
   ],
   "giang": [
    [
     "A test case shows the bug, printing shows where.",
     "Bộ test cho thấy có lỗi, in trung gian cho thấy lỗi ở đâu."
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
       "vi": "Với chương trình ƯCLN bằng phép trừ, m = 12, n = 18 thì vòng lặp chạy mấy lần và in gì?",
       "en": "With the subtraction GCD program and m = 12, n = 18, how many loops run and what is printed?"
      },
      "chon": [
       {
        "vi": "2 lần, in 6",
        "en": "2 loops, prints 6"
       },
       {
        "vi": "3 lần, in 6",
        "en": "3 loops, prints 6"
       },
       {
        "vi": "2 lần, in 12",
        "en": "2 loops, prints 12"
       },
       {
        "vi": "6 lần, in 2",
        "en": "6 loops, prints 2"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "(12, 18) → (12, 6) → (6, 6): 2 vòng, đáp số 6.",
       "en": "(12, 18) → (12, 6) → (6, 6): 2 loops, answer 6."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 30 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 30 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Make a trace table first.",
     "Lập bảng theo dõi trước."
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
    "vi": "Kiểm thử trong đời sống",
    "en": "Testing in real life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: chương trình chia báo ZeroDivisionError khi b = 0; sửa bằng if để báo “không chia được cho 0”.",
       "en": "Practice 1 cell: the division program raises ZeroDivisionError when b = 0; fix it with if to say “can't divide by 0”."
      },
      {
       "vi": "Ô ƯCLN: thêm lệnh kiểm tra m > 0 và n > 0 trước vòng lặp để không lặp mãi.",
       "en": "GCD cell: add a check that m > 0 and n > 0 before the loop so it never runs forever."
      },
      {
       "vi": "Trò chơi và ứng dụng đều được kiểm thử hàng nghìn lần trước khi phát hành.",
       "en": "Games and apps are tested thousands of times before they are released."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nếu em viết ứng dụng chấm điểm, em sẽ chọn những bộ test nào?",
      "en": "Discuss: if you wrote a marking app, which test cases would you choose?"
     }
    }
   ],
   "giang": [
    [
     "Good programmers test their own code.",
     "Lập trình viên giỏi tự kiểm thử mã của mình."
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
        "testing",
        "kiểm thử"
       ],
       [
        "debugging",
        "gỡ lỗi"
       ],
       [
        "bug",
        "lỗi (trong chương trình)"
       ],
       [
        "test case",
        "bộ dữ liệu kiểm thử"
       ],
       [
        "expected output",
        "kết quả mong đợi"
       ],
       [
        "intermediate value",
        "giá trị trung gian"
       ],
       [
        "breakpoint",
        "điểm dừng"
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
       "vi": "Kiểm thử và gỡ lỗi khác nhau thế nào?",
       "en": "How are testing and debugging different?"
      },
      {
       "vi": "Thế nào là trường hợp biên? Cho một ví dụ.",
       "en": "What is an edge case? Give an example."
      },
      {
       "vi": "Nêu một cách tìm vị trí lỗi trong chương trình.",
       "en": "Name one way to find where an error is."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: dữ liệu ở rìa phạm vi cho phép, ví dụ m = 0 hay danh sách rỗng. Câu 3: in giá trị biến qua từng bước hoặc đặt điểm dừng.",
      "en": "Answer to question 2: data at the limit of what is allowed, e.g. m = 0 or an empty list. Question 3: print the variables at each step, or set a breakpoint."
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
      "vi": "Bài sau: thực hành viết chương trình đơn giản. Về nhà làm hết các ô trên trang tự học Bài 30 và đề tự luyện.",
      "en": "Next lesson: practice writing simple programs. At home, finish the cells on the Lesson 30 self-study page and the practice test."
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
