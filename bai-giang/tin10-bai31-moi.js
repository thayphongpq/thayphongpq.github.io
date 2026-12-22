/* Bài giảng song ngữ – Bài 31. Thực hành viết chương trình đơn giản – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai31.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: 100 = 2 x 2 x 5 x 5; 150 = 2 x 3 x 5 x 5; 12 = 2 x 2 x 3; 1 không là số nguyên tố; 7, 97 là số nguyên tố. Bóng: 5t² − 20t = 0, nhập 5 -20 0 → x1 = 4.0, x2 = 0.0, bóng chạm đất sau 4 s. 1 -3 2 → 2.0 và 1.0; 1 2 1 → nghiệm kép -1.0; 1 1 1 → vô nghiệm; 0 2 -4 → 2.0; 0 0 0 → vô số nghiệm; 0 0 5 → vô nghiệm. Mã AI duyệt ước từ 2 đến n − 1 với n = 100 ra [2, 4, 5, 10, 20, 25, 50] (danh sách ước, không phải thừa số nguyên tố). Năm nhuận 2001–2100: 24. ƯCLN(24, 36) = 12.
   Bài cũ tin10-bai31 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai31-moi",
 "tieuDe": {
  "vi": "Bài 31. Thực hành viết chương trình đơn giản (khung Góc Lý Tin)",
  "en": "Lesson 31. Practice: writing simple programs (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Quả bóng để minh hoạ cú sút thẳng lên (tuỳ chọn).",
     "en": "A ball to show a kick straight up (optional)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả các bước viết chương trình bằng tiếng Anh, ô “Try it” và Worksheet 31. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The input is …; the output is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing the steps of writing a program in English, the “Try it” cells and Worksheet 31. Beginner classes: Level 1 – only the word list and the frame “The input is …; the output is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "define the problem",
     "am": "/dɪˈfaɪn ðə ˈprɒbləm/",
     "nghia": "xác định bài toán",
     "cau": "First, we define the problem: input and output."
    },
    {
     "tu": "algorithm",
     "am": "/ˈælɡərɪðəm/",
     "nghia": "thuật toán",
     "cau": "We describe the algorithm with a flowchart."
    },
    {
     "tu": "flowchart",
     "am": "/ˈfləʊtʃɑːt/",
     "nghia": "sơ đồ khối",
     "cau": "The flowchart shows each step of the algorithm."
    },
    {
     "tu": "prime number",
     "am": "/praɪm ˈnʌmbə(r)/",
     "nghia": "số nguyên tố",
     "cau": "7 is a prime number."
    },
    {
     "tu": "prime factor",
     "am": "/praɪm ˈfæktə(r)/",
     "nghia": "thừa số nguyên tố",
     "cau": "The prime factors of 12 are 2, 2 and 3."
    },
    {
     "tu": "quadratic equation",
     "am": "/kwɒˈdrætɪk ɪˈkweɪʒn/",
     "nghia": "phương trình bậc hai",
     "cau": "giaipt.py solves a quadratic equation."
    },
    {
     "tu": "root",
     "am": "/ruːt/",
     "nghia": "nghiệm",
     "cau": "The equation has two roots."
    },
    {
     "tu": "test case",
     "am": "/test keɪs/",
     "nghia": "bộ dữ liệu kiểm thử",
     "cau": "We test the program with n = 7 and n = 8."
    },
    {
     "tu": "leap year",
     "am": "/liːp jɪə(r)/",
     "nghia": "năm nhuận",
     "cau": "2000 is a leap year, but 1900 is not."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả bài toán",
       "en": "Describing a problem"
      },
      "mau": [
       "The input is a natural number n.",
       "The output is the list of prime factors of n."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả các bước",
       "en": "Describing steps"
      },
      "mau": [
       "First, we define the problem. Then we describe the algorithm.",
       "Next, we write the program and test it."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hàm",
       "en": "Describing a function"
      },
      "mau": [
       "prime(n) returns True if n is a prime number.",
       "TSNT(n) returns the prime factors of n."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kiểm thử",
       "en": "Reporting tests"
      },
      "mau": [
       "With n = 8, the program prints 2, 2, 2.",
       "When a = 0, the program solves a linear equation."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi xác định đầu vào, đầu ra, mô tả các bước viết chương trình và báo cáo kết quả kiểm thử.",
     "en": "Students use English when they define inputs and outputs, describe the steps of writing a program and report test results."
    }
   },
   "c4": {
    "content": {
     "vi": "Các bước viết chương trình đơn giản; phân tích thừa số nguyên tố; giải phương trình bậc hai; kiểm thử và gỡ lỗi; số năm nhuận; ƯCLN theo Euclid.",
     "en": "Steps to write a simple program; prime factors; solving quadratic equations; testing and debugging; leap years; GCD with Euclid's algorithm."
    },
    "communication": {
     "vi": "Mô tả bài toán, mô tả các bước, mô tả hàm, báo cáo kiểm thử.",
     "en": "Describe problems, describe steps, describe functions, report tests."
    },
    "cognition": {
     "vi": "Chia bài toán thành hàm; thiết kế bộ kiểm thử.",
     "en": "Break problems into functions; design test cases."
    },
    "culture": {
     "vi": "Làm việc nhóm; dùng AI hỗ trợ kiểm thử rồi tự kiểm tra.",
     "en": "Teamwork; use AI to help with testing and check by yourself."
    }
   },
   "phieu": {
    "tomTat": [
     "To write a simple program: define the problem, describe the algorithm, write the program, then test and debug it.",
     "Define the problem by naming the input and the output.",
     "Use functions for each part, e.g. prime(n) and TSNT(n), and a main program that calls them.",
     "Test with different data (n = 7, n = 8; a = 0 or a ≠ 0) to check every branch.",
     "Use breakpoints and trace tables to follow the program step by step."
    ],
    "viDu": {
     "de": "Write a program that solves ax² + bx + c = 0.",
     "buoc": [
      "Step 1 – Define: input a, b, c; output the roots or a message.",
      "Step 2 – If a = 0, solve bx + c = 0; else compute delta = b² − 4ac.",
      "Step 3 – delta < 0: no root; delta = 0: one root; delta > 0: two roots. Test each case."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is the first step to write a program?",
      "chon": [
       "Write the code",
       "Define the problem",
       "Test the program",
       "Draw a picture"
      ],
      "dung": 1,
      "dap": "B. Define the problem."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "flowchart",
        "sơ đồ khối"
       ],
       [
        "prime factor",
        "thừa số nguyên tố"
       ],
       [
        "root",
        "nghiệm"
       ],
       [
        "leap year",
        "năm nhuận"
       ]
      ],
      "dap": "1 – sơ đồ khối; 2 – thừa số nguyên tố; 3 – nghiệm; 4 – năm nhuận."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "We should test every branch of a program.",
        "dung": true
       },
       {
        "en": "1900 is a leap year.",
        "dung": false
       },
       {
        "en": "The prime factors of 8 are 2, 2 and 2.",
        "dung": true
       },
       {
        "en": "If a = 0, ax² + bx + c = 0 is still a quadratic equation.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "For ax² + bx + c = 0, delta = b² − ______.",
      "dap": "4ac."
     },
     {
      "loai": "giaiThich",
      "de": "List the four steps to write a simple program. Write in English.",
      "dap": "Example: First, define the problem. Second, describe the algorithm. Third, write the program. Finally, test and debug it."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 31 (Thực hành viết chương trình đơn giản)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thực hiện đúng các bước viết chương trình.",
      "en": "Follows the steps to write a program."
     },
     {
      "vi": "Viết được chương trình có hàm cho hai nhiệm vụ.",
      "en": "Writes programs with functions for the two tasks."
     },
     {
      "vi": "Lập bộ kiểm thử phủ mọi nhánh; gỡ được lỗi.",
      "en": "Makes test cases for every branch; debugs."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: define the problem, algorithm, flowchart, test case, root.",
      "en": "Uses the key words correctly: define the problem, algorithm, flowchart, test case, root."
     },
     {
      "vi": "Mô tả các bước bằng First … Then … Next … Finally …",
      "en": "Describes steps with First … Then … Next … Finally …"
     }
    ],
    "exit": [
     {
      "vi": "Nêu đầu vào, đầu ra của bài toán giải phương trình bậc hai bằng tiếng Anh.",
      "en": "Give the input and output of the quadratic-equation problem in English."
     },
     {
      "vi": "Viết một bộ kiểm thử cho trường hợp a = 0.",
      "en": "Write one test case for a = 0."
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
     "vi": "Đặt tình huống tìm lúc bóng chạm đất; dự đoán phân tích 100.",
     "en": "Set the landing-time problem; predict the factors of 100."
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
     "vi": "Chạy Nhiệm vụ 1 với nhiều n, ô in theo dõi, Nhiệm vụ 2 với dữ liệu quả bóng.",
     "en": "Run Task 1 with several n, the tracing cell and Task 2 with the ball's data."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai31.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai31.html; output table."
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
     "vi": "Lập bộ test đi qua mọi nhánh của GiaiPT2 và GiaiPT1; chạy kiểm tra.",
     "en": "Build tests that reach every branch of GiaiPT2 and GiaiPT1; run them."
    },
    "noiDung": {
     "vi": "Ô Nhiệm vụ 2, bảng bộ test.",
     "en": "Task 2 cell, test table."
    },
    "sanPham": {
     "vi": "Bảng bộ test hoàn chỉnh.",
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
     "vi": "Kiến thức: thực hành viết chương trình đơn giản",
     "en": "Explain: practice writing simple programs"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các bước viết chương trình, chia hàm song ngữ; đọc sơ đồ hàm của Nhiệm vụ 2.",
     "en": "State the steps of writing a program and splitting into functions in both languages; read the function plan of Task 2."
    },
    "noiDung": {
     "vi": "Dữ liệu vào, ra → thuật toán → hàm → chương trình chính → kiểm thử mọi nhánh.",
     "en": "Input and output → algorithm → functions → main program → test every branch."
    },
    "sanPham": {
     "vi": "Vở ghi, sơ đồ hàm.",
     "en": "Notes and the function plan."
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
     "vi": "Phản biện chương trình phân tích thừa số do AI viết chỉ liệt kê ước.",
     "en": "Question an AI prime factor program that only lists divisors."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Nhiệm vụ 1.",
     "en": "The AI code and the Task 1 cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, so với kết quả đúng.",
     "en": "The bug named and compared with the right answer."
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
     "vi": "Luyện tập chọn bộ test, làm Luyện tập 1, Vận dụng 1, 2; củng cố từ vựng.",
     "en": "Practise choosing tests and do Practice 1 and Applications 1 and 2; review vocabulary."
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
    "vi": "Bài 31. Thực hành viết chương trình đơn giản",
    "en": "Lesson 31. Practice: writing simple programs"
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
      "vi": "Khi nào quả bóng sút lên rơi chạm đất? → chạy chương trình phân tích thừa số và giải phương trình bậc hai trên trang tự học → lập bộ test đủ mọi nhánh → phản biện chương trình phân tích thừa số do AI viết",
      "en": "When does a kicked ball land? → run the prime factor and quadratic programs on the self-study page → build tests for every branch → question an AI prime factor program"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết thực hành (90 phút)",
      "en": "Time: 2 periods thực hành"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. A ball is kicked straight up. Its height is h = 20t − 5t² metres. When does it hit the ground? Let's write a program to find out.",
     "Chào cả lớp. Quả bóng được sút thẳng lên, độ cao h = 20t − 5t² (m). Khi nào bóng chạm đất? Ta viết chương trình để tìm."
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
     "define the problem",
     "/dɪˈfaɪn ðə ˈprɒbləm/",
     "xác định bài toán"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai31.html (ô Python chạy trên trình duyệt bằng Pyodide; kiểm tra số nguyên tố, phân tích thừa số; in theo dõi; giải phương trình bậc hai bằng hàm; sửa -0.0; nhập lại khi sai; bảng cửu chương; đếm năm nhuận; ƯCLN Euclid). Bài cũ (tin10-bai31) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các bước viết chương trình: xác định dữ liệu vào, ra; chia thành hàm; kiểm thử đủ trường hợp.",
       "en": "**Recognise** the steps of writing a program: decide the input and output; split it into functions; test every case."
      },
      {
       "vi": "**Chạy, sửa chương trình hoàn chỉnh trên trang tự học**: phân tích thừa số nguyên tố, giải phương trình bậc hai.",
       "en": "**Run and edit complete programs on the self-study page**: prime factors and quadratic equations."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** cấu trúc một chương trình có nhiều hàm.",
       "en": "**Read and explain the structure of a program with several functions in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: so kết quả với định nghĩa để phát hiện chương trình làm sai việc.",
       "en": "**Judge code written by AI**: compare the output with the definition to see that a program does the wrong job."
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
         "vi": "Tình huống quả bóng rơi; dự đoán phân tích 100",
         "en": "The falling ball problem; predict 100's factors"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy hai chương trình trên trang tự học",
         "en": "Run two programs on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bộ test đủ các nhánh của phương trình bậc hai",
         "en": "Tests for every branch of the quadratic program"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Các bước viết chương trình song ngữ",
         "en": "Steps of writing a program in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa chương trình phân tích thừa số của AI",
         "en": "Fix the AI prime factor program"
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
         "vi": "define the problem",
         "en": "define the problem"
        },
        {
         "vi": "/dɪˈfaɪn ðə ˈprɒbləm/",
         "en": "/dɪˈfaɪn ðə ˈprɒbləm/"
        },
        {
         "vi": "xác định bài toán",
         "en": "xác định bài toán"
        }
       ],
       [
        {
         "vi": "algorithm",
         "en": "algorithm"
        },
        {
         "vi": "/ˈælɡərɪðəm/",
         "en": "/ˈælɡərɪðəm/"
        },
        {
         "vi": "thuật toán",
         "en": "thuật toán"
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
         "vi": "prime number",
         "en": "prime number"
        },
        {
         "vi": "/praɪm ˈnʌmbə(r)/",
         "en": "/praɪm ˈnʌmbə(r)/"
        },
        {
         "vi": "số nguyên tố",
         "en": "số nguyên tố"
        }
       ],
       [
        {
         "vi": "prime factor",
         "en": "prime factor"
        },
        {
         "vi": "/praɪm ˈfæktə(r)/",
         "en": "/praɪm ˈfæktə(r)/"
        },
        {
         "vi": "thừa số nguyên tố",
         "en": "thừa số nguyên tố"
        }
       ],
       [
        {
         "vi": "quadratic equation",
         "en": "quadratic equation"
        },
        {
         "vi": "/kwɒˈdrætɪk ɪˈkweɪʒn/",
         "en": "/kwɒˈdrætɪk ɪˈkweɪʒn/"
        },
        {
         "vi": "phương trình bậc hai",
         "en": "phương trình bậc hai"
        }
       ],
       [
        {
         "vi": "root",
         "en": "root"
        },
        {
         "vi": "/ruːt/",
         "en": "/ruːt/"
        },
        {
         "vi": "nghiệm",
         "en": "nghiệm"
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
     "define the problem",
     "/dɪˈfaɪn ðə ˈprɒbləm/",
     "xác định bài toán"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "flowchart",
     "/ˈfləʊtʃɑːt/",
     "sơ đồ khối"
    ],
    [
     "prime number",
     "/praɪm ˈnʌmbə(r)/",
     "số nguyên tố"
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
    "vi": "Tình huống: khi nào bóng chạm đất?",
    "en": "Problem: when does the ball land?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Quả bóng được sút thẳng lên từ mặt đất, độ cao h = 20t − 5t² (m), t tính bằng giây. Bóng chạm đất khi h = 0, tức là 5t² − 20t = 0: một phương trình bậc hai với a = 5, b = −20, c = 0.",
      "en": "A ball is kicked straight up from the ground; its height is h = 20t − 5t² metres, with t in seconds. It lands when h = 0, that is 5t² − 20t = 0: a quadratic with a = 5, b = −20, c = 0."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "t (s)",
        "en": "t (s)"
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
        "vi": "2",
        "en": "2"
       },
       {
        "vi": "3",
        "en": "3"
       },
       {
        "vi": "4",
        "en": "4"
       }
      ],
      "hang": [
       [
        {
         "vi": "h (m)",
         "en": "h (m)"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "15",
         "en": "15"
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
     "hoi": {
      "cau": {
       "vi": "Chương trình giải phương trình bậc hai cần xét những trường hợp nào?",
       "en": "Which cases must a quadratic-solving program handle?"
      },
      "chon": [
       {
        "vi": "Mọi trường hợp của a và Δ: hai nghiệm, nghiệm kép, vô nghiệm, và cả khi a = 0.",
        "en": "Every case of a and Δ: two roots, a double root, no root, and also a = 0."
       },
       {
        "vi": "Chỉ khi có hai nghiệm.",
        "en": "Only two roots."
       },
       {
        "vi": "Chỉ khi a = 0.",
        "en": "Only a = 0."
       },
       {
        "vi": "Không cần xét gì.",
        "en": "No cases at all."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hôm nay thực hành viết những chương trình hoàn chỉnh như vậy.",
       "en": "Today we practise writing complete programs like this."
      }
     }
    }
   ],
   "giang": [
    [
     "A program must handle every case.",
     "Chương trình phải xử lí mọi trường hợp."
    ]
   ],
   "meo": "Liên hệ Vật lí 10: chuyển động ném thẳng đứng, g ≈ 10 m/s²."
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
      "vi": "Chương trình Nhiệm vụ 1 phân tích n thành tích các thừa số nguyên tố. Với n = 100, kết quả in ra là gì?",
      "en": "Task 1 writes n as a product of prime factors. For n = 100, what is printed?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 100 = 2 x 50.",
       "en": "A. 100 = 2 x 50."
      },
      {
       "vi": "B. 100 = 2 x 2 x 5 x 5.",
       "en": "B. 100 = 2 x 2 x 5 x 5."
      },
      {
       "vi": "C. 100 = 4 x 25.",
       "en": "C. 100 = 4 x 25."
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
   "meo": "Đáp án B: mỗi thừa số đều phải là số nguyên tố."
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
       "vi": "Thực hành viết chương trình đơn giản – trang tự học Tin 10 Bài 31 (ô Python chạy trên trình duyệt)",
       "en": "Practice writing simple programs – Tin 10 Lesson 31 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai31.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; Nhiệm vụ 1 với n = 100 in 100 = 2 x 2 x 5 x 5.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: chạy với 100, rồi thử 1, 7, 12.",
        "en": "Task 1: run with 100, then try 1, 7 and 12."
       },
       {
        "vi": "Ô in theo dõi: nhập 150 rồi 97, xem k, m, NT thay đổi.",
        "en": "Tracing cell: enter 150, then 97, and watch k, m and NT change."
       },
       {
        "vi": "Nhiệm vụ 2: nhập 5 -20 0 (quả bóng). Bóng chạm đất sau mấy giây?",
        "en": "Task 2: enter 5 -20 0 (the ball). After how many seconds does it land?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Try the ball's numbers in Task 2.",
     "Thử số liệu quả bóng ở Nhiệm vụ 2."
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
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "100 = 2 x 2 x 5 x 5",
         "en": "100 = 2 x 2 x 5 x 5"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "không là số nguyên tố",
         "en": "not prime"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "97",
         "en": "97"
        },
        {
         "vi": "là số nguyên tố",
         "en": "prime"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "150",
         "en": "150"
        },
        {
         "vi": "150 = 2 x 3 x 5 x 5",
         "en": "150 = 2 x 3 x 5 x 5"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "5 -20 0",
         "en": "5 -20 0"
        },
        {
         "vi": "x1 = 4.0, x2 = 0.0",
         "en": "x1 = 4.0. x2 = 0.0"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The ball lands after four seconds.",
     "Bóng chạm đất sau 4 giây."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng. Nghiệm t = 0 là lúc sút, t = 4 s là lúc chạm đất."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Bộ test cho mọi nhánh",
    "en": "Tests for every branch"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "a b c",
        "en": "a b c"
       },
       {
        "vi": "Nhánh được kiểm tra",
        "en": "Branch tested"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "1 -3 2",
         "en": "1 -3 2"
        },
        {
         "vi": "a ≠ 0, Δ > 0",
         "en": "a ≠ 0, Δ > 0"
        },
        {
         "vi": "x1 = 2.0, x2 = 1.0",
         "en": "x1 = 2.0. x2 = 1.0"
        }
       ],
       [
        {
         "vi": "1 2 1",
         "en": "1 2 1"
        },
        {
         "vi": "a ≠ 0, Δ = 0",
         "en": "a ≠ 0, Δ = 0"
        },
        {
         "vi": "nghiệm kép -1.0",
         "en": "double root -1.0"
        }
       ],
       [
        {
         "vi": "1 1 1",
         "en": "1 1 1"
        },
        {
         "vi": "a ≠ 0, Δ < 0",
         "en": "a ≠ 0, Δ < 0"
        },
        {
         "vi": "vô nghiệm",
         "en": "no root"
        }
       ],
       [
        {
         "vi": "0 2 -4",
         "en": "0 2 -4"
        },
        {
         "vi": "a = 0, b ≠ 0",
         "en": "a = 0, b ≠ 0"
        },
        {
         "vi": "một nghiệm 2.0",
         "en": "one root 2.0"
        }
       ],
       [
        {
         "vi": "0 0 0",
         "en": "0 0 0"
        },
        {
         "vi": "a = b = c = 0",
         "en": "a = b = c = 0"
        },
        {
         "vi": "vô số nghiệm",
         "en": "infinitely many"
        }
       ],
       [
        {
         "vi": "0 0 5",
         "en": "0 0 5"
        },
        {
         "vi": "a = b = 0, c ≠ 0",
         "en": "a = b = 0, c ≠ 0"
        },
        {
         "vi": "vô nghiệm",
         "en": "no root"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: 6 bộ test đi qua đủ 6 nhánh của chương trình. Chỉ thử một bộ thì không biết các nhánh khác đúng hay sai.",
      "en": "Conclusion: 6 tests reach all 6 branches. With just one test you can't tell whether the other branches are right."
     }
    }
   ],
   "giang": [
    [
     "One test for each branch.",
     "Mỗi nhánh một bộ test."
    ]
   ],
   "meo": "Năng lực số: thiết kế bộ test phủ hết các nhánh của chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Các bước viết một chương trình",
    "en": "Steps of writing a program"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hiểu bài toán: dữ liệu vào là gì, kết quả ra là gì, có những trường hợp nào.",
       "en": "Understand the problem: what goes in, what comes out, which cases there are."
      },
      {
       "vi": "Chia chương trình thành các hàm nhỏ, mỗi hàm một việc (ví dụ NhapDL, GiaiPT1, GiaiPT2), rồi viết chương trình chính gọi các hàm.",
       "en": "Split the program into small functions, one job each (e.g. NhapDL, GiaiPT1, GiaiPT2), then write a main program that calls them."
      },
      {
       "vi": "Kiểm thử với bộ test phủ mọi nhánh, dùng print() theo dõi khi cần, sửa lỗi rồi kiểm thử lại.",
       "en": "Test with cases that cover every branch, use print() to trace when needed, fix bugs and test again."
      }
     ]
    }
   ],
   "giang": [
    [
     "Plan first, then write the code.",
     "Lập kế hoạch trước, rồi viết mã."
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
     "test case",
     "/test keɪs/",
     "bộ test"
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
    "vi": "Cấu trúc chương trình Nhiệm vụ 2",
    "en": "The structure of Task 2"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hàm",
        "en": "Function"
       },
       {
        "vi": "Việc làm",
        "en": "Job"
       }
      ],
      "hang": [
       [
        {
         "vi": "NhapDL()",
         "en": "NhapDL()"
        },
        {
         "vi": "đọc a, b, c trên một dòng, trả lại ba số thực",
         "en": "read a, b, c on one line and return three decimals"
        }
       ],
       [
        {
         "vi": "GiaiPT2(a, b, c)",
         "en": "GiaiPT2(a. b. c)"
        },
        {
         "vi": "nếu a = 0 thì gọi GiaiPT1, ngược lại tính Δ và xét dấu",
         "en": "if a = 0 call GiaiPT1, otherwise work out Δ and check its sign"
        }
       ],
       [
        {
         "vi": "GiaiPT1(b, c)",
         "en": "GiaiPT1(b. c)"
        },
        {
         "vi": "giải bx + c = 0",
         "en": "solve bx + c = 0"
        }
       ],
       [
        {
         "vi": "chương trình chính",
         "en": "main program"
        },
        {
         "vi": "a, b, c = NhapDL(); GiaiPT2(a, b, c)",
         "en": "a. b. c = NhapDL(); GiaiPT2(a. b. c)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mỗi hàm ngắn, dễ kiểm tra riêng; muốn sửa cách in nghiệm chỉ cần sửa trong một hàm.",
      "en": "Each function is short and easy to test on its own; to change how roots are printed, you edit only one function."
     }
    }
   ],
   "giang": [
    [
     "Each function does one job.",
     "Mỗi hàm làm một việc."
    ]
   ],
   "meo": "Ô sửa cách in -0.0 trên trang là ví dụ sửa trong một hàm GiaiPT1."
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
      "vi": "Yêu cầu: phân tích n thành thừa số nguyên tố. Chatbot viết:",
      "en": "Task: write n as a product of prime factors. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "NT = []\nfor k in range(2, n):\n    if n % k == 0:\n        NT.append(k)\nprint(NT)",
      "en": "NT = []\nfor k in range(2, n):\n    if n % k == 0:\n        NT.append(k)\nprint(NT)"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với n = 100, chương trình AI in gì và sai ở đâu?",
       "en": "For n = 100, what does the AI program print and what is wrong?"
      },
      "chon": [
       {
        "vi": "In [2, 4, 5, 10, 20, 25, 50]: đó là danh sách ước, có cả ước không nguyên tố và mỗi thừa số chỉ xuất hiện một lần.",
        "en": "It prints [2, 4, 5, 10, 20, 25, 50]: a list of divisors, including non-prime ones, with each factor only once."
       },
       {
        "vi": "In [2, 2, 5, 5], đúng.",
        "en": "It prints [2, 2, 5, 5], which is right."
       },
       {
        "vi": "Báo lỗi IndexError.",
        "en": "It raises IndexError."
       },
       {
        "vi": "Chạy mãi.",
        "en": "It never stops."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu với kết quả đúng 2 x 2 x 5 x 5 của Nhiệm vụ 1. Cách đúng: chia m cho k đến khi không chia hết, rồi mới tăng k.",
       "en": "Compare with Task 1's correct 2 x 2 x 5 x 5. The right way: keep dividing m by k while it divides exactly, and only then increase k."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the output against the definition.",
     "So kết quả với định nghĩa."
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
       "vi": "Bộ dữ liệu nào kiểm tra nhánh “vô số nghiệm” của Nhiệm vụ 2?",
       "en": "Which input tests the “infinitely many roots” branch of Task 2?"
      },
      "chon": [
       {
        "vi": "0 0 0",
        "en": "0 0 0"
       },
       {
        "vi": "1 2 1",
        "en": "1 2 1"
       },
       {
        "vi": "0 2 -4",
        "en": "0 2 -4"
       },
       {
        "vi": "1 1 1",
        "en": "1 1 1"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = b = c = 0 thì mọi x đều là nghiệm.",
       "en": "With a = b = c = 0, every x is a root."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 31 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 31 practice test with solutions on Góc Lý Tin."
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
    "vi": "Viết chương trình hoàn chỉnh",
    "en": "Writing complete programs"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: nhập lại khi a ≤ 0 (thử -2, 0, 3.5).",
       "en": "Practice 1 cell: ask again while a ≤ 0 (try -2, 0, 3.5)."
      },
      {
       "vi": "Ô Vận dụng 1: đếm năm nhuận từ 2001 đến 2100 (phải ra 24).",
       "en": "Application 1 cell: count leap years from 2001 to 2100 (it should be 24)."
      },
      {
       "vi": "Ô Vận dụng 2: ƯCLN theo Euclid, (24, 36) → 12.",
       "en": "Application 2 cell: GCD by Euclid's method, (24, 36) → 12."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: bài toán nào trong môn Vật lí em muốn nhờ Python giải?",
      "en": "Discuss: which Physics problem would you like Python to solve?"
     }
    }
   ],
   "giang": [
    [
     "You can now write real programs.",
     "Em đã viết được chương trình thật."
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
        "define the problem",
        "xác định bài toán"
       ],
       [
        "algorithm",
        "thuật toán"
       ],
       [
        "flowchart",
        "sơ đồ khối"
       ],
       [
        "prime number",
        "số nguyên tố"
       ],
       [
        "prime factor",
        "thừa số nguyên tố"
       ],
       [
        "quadratic equation",
        "phương trình bậc hai"
       ],
       [
        "root",
        "nghiệm"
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
       "vi": "Nêu các bước viết một chương trình.",
       "en": "List the steps of writing a program."
      },
      {
       "vi": "Vì sao nên chia chương trình thành các hàm?",
       "en": "Why split a program into functions?"
      },
      {
       "vi": "Cho một bộ test kiểm tra nhánh Δ < 0.",
       "en": "Give a test for the Δ < 0 branch."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: ví dụ 1 1 1 (Δ = −3).",
      "en": "Answer to question 3: e.g. 1 1 1 (Δ = −3)."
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
      "vi": "Bài sau: ôn tập lập trình Python. Về nhà làm hết các ô trên trang tự học Bài 31 và đề tự luyện.",
      "en": "Next lesson: Python review. At home, finish the cells on the Lesson 31 self-study page and the practice test."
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
