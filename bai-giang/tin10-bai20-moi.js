/* Bài giảng song ngữ – Bài 20. Câu lệnh lặp for – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai20.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: range(10) cho k = 0, 1, …, 9 nên S = 45. range(1, 11): 1 + 2 + … + 10 = 55 (chống đẩy 10 ngày). Ước của 10: 1 2 5 10; của 12: 1 2 3 4 6 12. Ước thực sự: n = 10 → 3, n = 12 → 5. Luyện tập 1: n = 3 → S = 6, in 36. Tích n = 5: 120. Mã AI dùng range(1, n) nên n = 5 cho 24 (thiếu ×5). 1 + 1/2 + 1/3 + 1/4 = 2.083333333333333. 1³ + 2³ + 3³ = 36. range(2, 6) in 2 3 4 5.
   Bài cũ tin10-bai20 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai20-moi",
 "tieuDe": {
  "vi": "Bài 20. Câu lệnh lặp for (khung Góc Lý Tin)",
  "en": "Lesson 20. The for loop (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng kế hoạch tập chống đẩy 10 ngày (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A ten-day push-up plan (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, bảng theo dõi từng vòng lặp bằng tiếng Anh, ô “Try it” và Worksheet 20. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “For each i from … to …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, English tracing tables for each repetition, the “Try it” cells and Worksheet 20. Beginner classes: Level 1 – only the word list and the frame “For each i from … to …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "loop",
     "am": "/luːp/",
     "nghia": "vòng lặp",
     "cau": "A loop repeats a block of statements."
    },
    {
     "tu": "repeat",
     "am": "/rɪˈpiːt/",
     "nghia": "lặp lại",
     "cau": "The for loop repeats the block 10 times."
    },
    {
     "tu": "loop body",
     "am": "/luːp ˈbɒdi/",
     "nghia": "thân vòng lặp",
     "cau": "Indent the loop body under for."
    },
    {
     "tu": "range",
     "am": "/reɪndʒ/",
     "nghia": "dãy giá trị (range)",
     "cau": "range(1, 11) gives 1, 2, …, 10."
    },
    {
     "tu": "counter",
     "am": "/ˈkaʊntə(r)/",
     "nghia": "biến đếm",
     "cau": "Increase the counter by 1 each time."
    },
    {
     "tu": "trace",
     "am": "/treɪs/",
     "nghia": "theo dõi (từng bước)",
     "cau": "Trace the values of i and S in a table."
    },
    {
     "tu": "divisor",
     "am": "/dɪˈvaɪzə(r)/",
     "nghia": "ước số",
     "cau": "The divisors of 6 are 1, 2, 3 and 6."
    },
    {
     "tu": "product",
     "am": "/ˈprɒdʌkt/",
     "nghia": "tích",
     "cau": "The product 1 × 2 × 3 × 4 is 24."
    },
    {
     "tu": "sum",
     "am": "/sʌm/",
     "nghia": "tổng",
     "cau": "The sum 1 + 2 + … + 10 is 55."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc vòng lặp",
       "en": "Reading a loop"
      },
      "mau": [
       "For each i from 1 to 10, add i to S.",
       "The loop body runs 10 times."
      ]
     },
     {
      "chucNang": {
       "vi": "Theo dõi từng bước",
       "en": "Tracing"
      },
      "mau": [
       "When i is 3, S becomes 6.",
       "After the loop, S is 55."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả range",
       "en": "Describing range"
      },
      "mau": [
       "range(5) gives 0, 1, 2, 3, 4.",
       "range(2, 11, 2) gives the even numbers from 2 to 10."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "The loop stops at n − 1 because range does not include the stop value.",
       "The print is inside the loop, so it runs many times."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc vòng lặp thành câu “For each i …”, khi theo dõi giá trị biến qua từng vòng và khi mô tả dãy giá trị của range().",
     "en": "Students use English when they read loops as “For each i …” sentences, trace variables through each repetition and describe range() values."
    }
   },
   "c4": {
    "content": {
     "vi": "Lặp với số lần biết trước; cú pháp for … in range(); sơ đồ khối; các dạng range(); tính tổng, tích, đếm bội, in ước, đếm ước thực sự, tổng phân số, tổng lập phương.",
     "en": "Loops with a known number of repetitions; for … in range(); flowcharts; forms of range(); sums, products, counting multiples, printing divisors, counting proper divisors, sums of fractions and cubes."
    },
    "communication": {
     "vi": "Đọc vòng lặp, theo dõi từng bước, mô tả range, giải thích lỗi.",
     "en": "Read loops, trace, describe range, explain errors."
    },
    "cognition": {
     "vi": "Theo dõi giá trị biến; nhận ra quy luật lặp; chọn range phù hợp.",
     "en": "Trace variables; spot repetition patterns; choose the right range."
    },
    "culture": {
     "vi": "Tự động hoá công việc lặp lại; dùng AI để xin gợi ý, không chép lời giải.",
     "en": "Automate repeated work; ask AI for hints, not for full solutions."
    }
   },
   "phieu": {
    "tomTat": [
     "A loop repeats a block of statements. When the number of repetitions is known, use for.",
     "Syntax: for i in range(…): then the indented loop body.",
     "range(n) gives 0, 1, …, n − 1; range(a, b) gives a, a + 1, …, b − 1; range(a, b, k) uses step k. The stop value is never included.",
     "Common patterns: sum S = S + i; product P = P * i; counter c = c + 1 inside an if.",
     "Trace the loop with a table of variable values to check your program."
    ],
    "viDu": {
     "de": "Calculate S = 1 + 2 + … + n.",
     "buoc": [
      "Step 1 – n = int(input(\"n = \")); S = 0",
      "Step 2 – for i in range(1, n + 1): S = S + i",
      "Step 3 – print(\"S =\", S). Test n = 10 → S = 55."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which values does range(2, 8, 2) give?",
      "chon": [
       "2, 4, 6, 8",
       "2, 4, 6",
       "2, 3, 4, 5, 6, 7",
       "4, 6, 8"
      ],
      "dung": 1,
      "dap": "B. 2, 4, 6."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "loop",
        "vòng lặp"
       ],
       [
        "counter",
        "biến đếm"
       ],
       [
        "divisor",
        "ước số"
       ],
       [
        "product",
        "tích"
       ]
      ],
      "dap": "1 – vòng lặp; 2 – biến đếm; 3 – ước số; 4 – tích."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "range(5) includes 5.",
        "dung": false
       },
       {
        "en": "The loop body must be indented.",
        "dung": true
       },
       {
        "en": "for i in range(3): print(\"Hi\") prints Hi three times.",
        "dung": true
       },
       {
        "en": "To calculate a product, start with P = 0.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F (start with P = 1)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks to print the divisors of n: for i in range(1, ______): if n % i ______ 0: print(i)",
      "dap": "n + 1; ==."
     },
     {
      "loai": "giaiThich",
      "de": "Why does range(1, n) not give the number n? Explain in English.",
      "dap": "Example: range never includes the stop value. To include n, use range(1, n + 1)."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 20 (Câu lệnh lặp for)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng vòng lặp for với range().",
      "en": "Writes correct for loops with range()."
     },
     {
      "vi": "Theo dõi được giá trị biến qua từng vòng lặp.",
      "en": "Traces variable values through each repetition."
     },
     {
      "vi": "Giải được bài toán tổng, tích, đếm, in ước bằng for.",
      "en": "Solves sum, product, counting and divisor problems with for."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: loop, repeat, loop body, range, counter, trace.",
      "en": "Uses the key words correctly: loop, repeat, loop body, range, counter, trace."
     },
     {
      "vi": "Đọc vòng lặp thành câu “For each i from … to …, …”.",
      "en": "Reads a loop as a “For each i from … to …, …” sentence."
     }
    ],
    "exit": [
     {
      "vi": "Viết các giá trị của range(1, 10, 3).",
      "en": "Write the values of range(1, 10, 3)."
     },
     {
      "vi": "Viết vòng lặp in “Hello” 5 lần.",
      "en": "Write a loop that prints “Hello” 5 times."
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
     "vi": "Đặt tình huống cộng dồn số cái chống đẩy; dự đoán range(10).",
     "en": "Set the push-up total problem; predict range(10)."
    },
    "noiDung": {
     "vi": "Bảng kế hoạch; câu dự đoán.",
     "en": "The plan; prediction question."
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
     "vi": "Chạy thử nghiệm in trong/ngoài vòng lặp, nhiệm vụ ước số, luyện tập 1; sửa dữ liệu vào.",
     "en": "Run the print inside/outside test, the divisors task and practice 1; change the input."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai20.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai20.html; output table."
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
     "vi": "Lập bảng theo dõi k và S qua từng lần lặp.",
     "en": "Trace k and S through each repetition."
    },
    "noiDung": {
     "vi": "Ô Python, bảng theo dõi.",
     "en": "Python cell, trace table."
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
     "vi": "Kiến thức: câu lệnh lặp for",
     "en": "Explain: the for loop"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cú pháp for, range(n), range(a, b) song ngữ; đọc mã mẫu.",
     "en": "State for, range(n) and range(a, b) in both languages; read sample code."
    },
    "noiDung": {
     "vi": "for k in range(…): khối lệnh lùi 4 dấu cách; range(a, b) cho a đến b − 1.",
     "en": "for k in range(…): body indented 4 spaces; range(a, b) gives a to b − 1."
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
     "vi": "Phản biện mã tính tích do AI viết thiếu một lần lặp.",
     "en": "Question AI product code that misses one repetition."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Luyện tập 2.",
     "en": "The AI code and the Practice 2 cell."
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
     "vi": "Luyện tập đọc mã, viết chương trình tổng lập phương; củng cố từ vựng.",
     "en": "Practise reading code and write the sum of cubes program; review vocabulary."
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
    "vi": "Bài 20. Câu lệnh lặp for",
    "en": "Lesson 20. The for loop"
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
      "vi": "Kế hoạch tập chống đẩy của đội bóng → chạy và sửa vòng lặp for trên trang tự học → lập bảng theo dõi biến để hiểu range → phản biện mã tính tích do AI viết",
      "en": "The football team's push-up plan → run and edit for loops on the self-study page → trace the variables to understand range → question product code written by AI"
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
     "Good morning, class. Our football team does push-ups: one on day one, two on day two, and so on for ten days. How many in total?",
     "Chào cả lớp. Đội bóng tập chống đẩy: ngày 1 một cái, ngày 2 hai cái, cứ thế 10 ngày. Tổng cộng bao nhiêu cái?"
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
     "loop",
     "/luːp/",
     "vòng lặp"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai20.html (ô Python chạy trên trình duyệt bằng Pyodide; thử nghiệm in trong/ngoài vòng lặp, ước số, đếm ước, tổng, tích, 1/n, lập phương). Bài cũ (tin10-bai20) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** câu lệnh lặp for, lệnh range() và khối lệnh lặp.",
       "en": "**Recognise** the for loop, the range() command and the loop body."
      },
      {
       "vi": "**Chạy, sửa chương trình có for trên trang tự học** và lập bảng theo dõi giá trị biến.",
       "en": "**Run and edit programs with for on the self-study page** and make a variable trace table."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã có vòng lặp.",
       "en": "**Read and explain a loop program in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện vòng lặp chạy thiếu một lần.",
       "en": "**Judge code written by AI**: spot a loop that runs one time too few."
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
         "vi": "Tình huống chống đẩy; dự đoán range(10)",
         "en": "The push-up problem; predict range(10)"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã for trên trang tự học",
         "en": "Run for code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng theo dõi biến S và k",
         "en": "A trace table for S and k"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Câu lệnh for và range song ngữ",
         "en": "The for loop and range in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã tính tích của AI",
         "en": "Fix the AI product code"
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
         "vi": "loop",
         "en": "loop"
        },
        {
         "vi": "/luːp/",
         "en": "/luːp/"
        },
        {
         "vi": "vòng lặp",
         "en": "vòng lặp"
        }
       ],
       [
        {
         "vi": "repeat",
         "en": "repeat"
        },
        {
         "vi": "/rɪˈpiːt/",
         "en": "/rɪˈpiːt/"
        },
        {
         "vi": "lặp lại",
         "en": "lặp lại"
        }
       ],
       [
        {
         "vi": "loop body",
         "en": "loop body"
        },
        {
         "vi": "/luːp ˈbɒdi/",
         "en": "/luːp ˈbɒdi/"
        },
        {
         "vi": "thân vòng lặp",
         "en": "thân vòng lặp"
        }
       ],
       [
        {
         "vi": "range",
         "en": "range"
        },
        {
         "vi": "/reɪndʒ/",
         "en": "/reɪndʒ/"
        },
        {
         "vi": "dãy giá trị (range)",
         "en": "dãy giá trị (range)"
        }
       ],
       [
        {
         "vi": "counter",
         "en": "counter"
        },
        {
         "vi": "/ˈkaʊntə(r)/",
         "en": "/ˈkaʊntə(r)/"
        },
        {
         "vi": "biến đếm",
         "en": "biến đếm"
        }
       ],
       [
        {
         "vi": "trace",
         "en": "trace"
        },
        {
         "vi": "/treɪs/",
         "en": "/treɪs/"
        },
        {
         "vi": "theo dõi (từng bước)",
         "en": "theo dõi (từng bước)"
        }
       ],
       [
        {
         "vi": "divisor",
         "en": "divisor"
        },
        {
         "vi": "/dɪˈvaɪzə(r)/",
         "en": "/dɪˈvaɪzə(r)/"
        },
        {
         "vi": "ước số",
         "en": "ước số"
        }
       ],
       [
        {
         "vi": "product",
         "en": "product"
        },
        {
         "vi": "/ˈprɒdʌkt/",
         "en": "/ˈprɒdʌkt/"
        },
        {
         "vi": "tích",
         "en": "tích"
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
     "loop",
     "/luːp/",
     "vòng lặp"
    ],
    [
     "repeat",
     "/rɪˈpiːt/",
     "lặp lại"
    ],
    [
     "loop body",
     "/luːp ˈbɒdi/",
     "thân vòng lặp"
    ],
    [
     "range",
     "/reɪndʒ/",
     "dãy giá trị (range)"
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
    "vi": "Tình huống: kế hoạch tập chống đẩy",
    "en": "Problem: the push-up plan"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội bóng tập chống đẩy: ngày 1 một cái, ngày 2 hai cái, …, ngày 10 mười cái. Tổng cộng cả 10 ngày là bao nhiêu cái? Nếu tập 100 ngày thì sao?",
      "en": "The football team does push-ups: one on day 1, two on day 2, …, ten on day 10. How many in all ten days? What about 100 days?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Ngày",
        "en": "Day"
       },
       {
        "vi": "Số cái",
        "en": "Push-ups"
       },
       {
        "vi": "Tổng đến hôm đó",
        "en": "Running total"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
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
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "6",
         "en": "6"
        }
       ],
       [
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "10",
         "en": "10"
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
       "vi": "Để máy tính cộng dồn 100 ngày mà không viết 100 lệnh, ta cần",
       "en": "To add up 100 days without writing 100 commands, we need"
      },
      "chon": [
       {
        "vi": "một câu lệnh lặp, lặp lại phép cộng nhiều lần.",
        "en": "a loop that repeats the addition many times."
       },
       {
        "vi": "một câu lệnh if.",
        "en": "an if statement."
       },
       {
        "vi": "100 biến khác nhau.",
        "en": "100 different variables."
       },
       {
        "vi": "gõ tay 100 phép cộng.",
        "en": "to type 100 additions by hand."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là câu lệnh lặp for.",
       "en": "That is the for loop."
      }
     }
    }
   ],
   "giang": [
    [
     "The computer can repeat a job for us.",
     "Máy tính có thể lặp lại công việc thay ta."
    ]
   ],
   "meo": "Có thể lấy số liệu tập luyện thật của đội bóng trường."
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
      "vi": "Trong Python, range(10) cho biến k nhận những giá trị nào?",
      "en": "In Python, which values does k take in range(10)?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 1, 2, …, 10.",
       "en": "A. 1, 2, …, 10."
      },
      {
       "vi": "B. 0, 1, …, 9.",
       "en": "B. 0, 1, …, 9."
      },
      {
       "vi": "C. 0, 1, …, 10.",
       "en": "C. 0, 1, …, 10."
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
   "meo": "Đáp án B: range(n) bắt đầu từ 0 và dừng trước n."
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
       "vi": "Câu lệnh lặp for – trang tự học Tin 10 Bài 20 (ô Python chạy trên trình duyệt)",
       "en": "The for loop – Tin 10 Lesson 20 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai20.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô Thử nghiệm với range(10) in 45.",
      "ds": [
       {
        "vi": "Ô Thử nghiệm: chạy, rồi lùi print(S) vào 4 dấu cách và chạy lại. Kết quả khác thế nào?",
        "en": "Test cell: run it, then indent print(S) by 4 spaces and run again. What changes?"
       },
       {
        "vi": "Nhiệm vụ 1: in các ước của n = 10, rồi thử n = 12 và n = 7.",
        "en": "Task 1: print the divisors of n = 10, then try n = 12 and n = 7."
       },
       {
        "vi": "Luyện tập 1: đoán kết quả với n = 3 trước khi bấm Chạy.",
        "en": "Practice 1: predict the output for n = 3 before pressing Run."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Indent the line and run it again.",
     "Lùi dòng vào rồi chạy lại."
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
         "vi": "Thử nghiệm, print ngoài vòng lặp",
         "en": "Test, print outside the loop"
        },
        {
         "vi": "(không có)",
         "en": "(none)"
        },
        {
         "vi": "45",
         "en": "45"
        }
       ],
       [
        {
         "vi": "Thử nghiệm, print trong vòng lặp",
         "en": "Test, print inside the loop"
        },
        {
         "vi": "(không có)",
         "en": "(none)"
        },
        {
         "vi": "0, 1, 3, …, 45 (10 dòng)",
         "en": "0, 1, 3, …, 45 (10 lines)"
        }
       ],
       [
        {
         "vi": "Ước số",
         "en": "Divisors"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "1 2 5 10",
         "en": "1 2 5 10"
        }
       ],
       [
        {
         "vi": "Ước số",
         "en": "Divisors"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "1 2 3 4 6 12",
         "en": "1 2 3 4 6 12"
        }
       ],
       [
        {
         "vi": "Luyện tập 1",
         "en": "Practice 1"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "36",
         "en": "36"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The indented lines are repeated.",
     "Các dòng lùi vào được lặp lại."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng, vì S = 0 + 1 + … + 9 = 45."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Theo dõi biến qua từng lần lặp",
    "en": "Tracing the variables"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chương trình: S = 0, rồi for k in range(5): S = S + k. Điền giá trị S sau mỗi lần lặp.",
      "en": "Program: S = 0, then for k in range(5): S = S + k. Fill in S after each repetition."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần lặp",
        "en": "Repetition"
       },
       {
        "vi": "k",
        "en": "k"
       },
       {
        "vi": "S sau lệnh S = S + k",
        "en": "S after S = S + k"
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
         "vi": "0",
         "en": "0"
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
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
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
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "6",
         "en": "6"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "10",
         "en": "10"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: vòng lặp chạy 5 lần, k từ 0 đến 4; S cuối cùng là 10. Muốn k chạy từ 1 đến n thì dùng range(1, n + 1).",
      "en": "Conclusion: the loop runs 5 times, with k from 0 to 4; the final S is 10. For k from 1 to n, use range(1, n + 1)."
     }
    }
   ],
   "giang": [
    [
     "Write down k and S each time round.",
     "Ghi lại k và S sau mỗi vòng."
    ]
   ],
   "meo": "Năng lực số: lập bảng theo dõi biến để kiểm tra và gỡ lỗi chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Câu lệnh lặp for",
    "en": "The for loop"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "for k in range(n): khối lệnh. Khối lệnh lùi vào 4 dấu cách và được lặp n lần, k lần lượt nhận 0, 1, …, n − 1.",
       "en": "for k in range(n): body. The body is indented 4 spaces and repeats n times, with k taking 0, 1, …, n − 1."
      },
      {
       "vi": "range(a, b) cho các số nguyên a, a + 1, …, b − 1 (không có b). range(n) giống range(0, n).",
       "en": "range(a, b) gives the integers a, a + 1, …, b − 1 (not b). range(n) is the same as range(0, n)."
      },
      {
       "vi": "Lệnh viết sát lề sau vòng lặp chỉ chạy một lần, khi vòng lặp đã xong.",
       "en": "A line back at the margin after the loop runs once, when the loop has finished."
      }
     ]
    }
   ],
   "giang": [
    [
     "The loop stops before the end number.",
     "Vòng lặp dừng trước số cuối."
    ]
   ],
   "lenh": [
    [
     "Read this for loop aloud in English.",
     "Đọc to vòng lặp for này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "loop",
     "/luːp/",
     "vòng lặp"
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
    "vi": "Mã mẫu: tổng số cái chống đẩy",
    "en": "Sample code: total push-ups"
   },
   "khoi": [
    {
     "ma": {
      "vi": "n = int(input())\ntong = 0\nfor ngay in range(1, n + 1):\n    tong = tong + ngay\nprint(tong)",
      "en": "n = int(input())\ntotal = 0\nfor day in range(1, n + 1):\n    total = total + day\nprint(total)"
     }
    },
    {
     "ds": [
      {
       "vi": "n = 10 → 55 cái; n = 100 → 5050 cái.",
       "en": "n = 10 → 55 push-ups; n = 100 → 5050 push-ups."
      },
      {
       "vi": "Gõ mã này vào một ô trên trang tự học để chạy thử.",
       "en": "Type this into a cell on the self-study page to try it."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Total starts at zero.",
     "Biến tổng bắt đầu bằng 0."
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
      "vi": "Yêu cầu: tính tích 1 × 2 × … × n. Chatbot viết:",
      "en": "Task: work out 1 × 2 × … × n. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "P = 1\nfor k in range(1, n):\n    P = P * k\nprint(P)",
      "en": "P = 1\nfor k in range(1, n):\n    P = P * k\nprint(P)"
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
        "vi": "range(1, n) dừng ở n − 1 nên thiếu thừa số n: với n = 5 in 24 thay vì 120.",
        "en": "range(1, n) stops at n − 1, so n is left out: for n = 5 it prints 24, not 120."
       },
       {
        "vi": "P phải bắt đầu bằng 0.",
        "en": "P should start at 0."
       },
       {
        "vi": "Sai cú pháp.",
        "en": "A syntax error."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy mã AI trong ô Luyện tập 2 với n = 5: in 24. Sửa thành range(1, n + 1). Nếu P = 0 thì tích luôn bằng 0.",
       "en": "Run the AI code in the Practice 2 cell with n = 5: it prints 24. Fix: range(1, n + 1). If P were 0, the product would always be 0."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the first and last values of the loop.",
     "Kiểm tra giá trị đầu và cuối của vòng lặp."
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
      "vi": "for i in range(2, 6):\n    print(i, end=\" \")",
      "en": "for i in range(2, 6):\n    print(i, end=\" \")"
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
        "vi": "2 3 4 5",
        "en": "2 3 4 5"
       },
       {
        "vi": "2 3 4 5 6",
        "en": "2 3 4 5 6"
       },
       {
        "vi": "0 1 2 3 4 5",
        "en": "0 1 2 3 4 5"
       },
       {
        "vi": "2 6",
        "en": "2 6"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "range(2, 6) cho 2, 3, 4, 5 (dừng trước 6); end=\" \" in trên một hàng.",
       "en": "range(2, 6) gives 2, 3, 4, 5 (stops before 6); end=\" \" keeps them on one line."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 20 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 20 practice test with solutions on Góc Lý Tin."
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
    "vi": "Vòng lặp quanh ta",
    "en": "Loops around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Vận dụng 2: viết vòng lặp tính 1³ + 2³ + … + n³; với n = 3 phải in 36.",
       "en": "Application 2 cell: write a loop for 1³ + 2³ + … + n³; for n = 3 it must print 36."
      },
      {
       "vi": "Ô Vận dụng 1: tính 1 + 1/2 + … + 1/n; với n = 4 in 2.083333333333333.",
       "en": "Application 1 cell: work out 1 + 1/2 + … + 1/n; for n = 4 it prints 2.083333333333333."
      },
      {
       "vi": "Ứng dụng nghe nhạc phát lần lượt từng bài trong danh sách: đó cũng là một vòng lặp.",
       "en": "A music app plays each song in a playlist in turn: that is a loop too."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: so sánh kết quả Vận dụng 2 với Luyện tập 1. Em nhận ra điều gì?",
      "en": "Discuss: compare Application 2 with Practice 1. What do you notice?"
     }
    }
   ],
   "giang": [
    [
     "Computers repeat work with loops.",
     "Máy tính lặp lại công việc bằng vòng lặp."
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
        "loop",
        "vòng lặp"
       ],
       [
        "repeat",
        "lặp lại"
       ],
       [
        "loop body",
        "thân vòng lặp"
       ],
       [
        "range",
        "dãy giá trị (range)"
       ],
       [
        "counter",
        "biến đếm"
       ],
       [
        "trace",
        "theo dõi (từng bước)"
       ],
       [
        "divisor",
        "ước số"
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
       "vi": "Viết cú pháp for … in range(…) và đọc bằng tiếng Anh.",
       "en": "Write the for … in range(…) syntax and read it in English."
      },
      {
       "vi": "range(3, 7) cho những số nào?",
       "en": "Which numbers does range(3, 7) give?"
      },
      {
       "vi": "Viết vòng lặp in các số từ 1 đến 20.",
       "en": "Write a loop that prints the numbers from 1 to 20."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: 3, 4, 5, 6. Câu 3: for k in range(1, 21): print(k).",
      "en": "Answer to question 2: 3, 4, 5, 6. Question 3: for k in range(1, 21): print(k)."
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
      "vi": "Bài sau: câu lệnh lặp while. Về nhà làm hết các ô vận dụng trên trang tự học Bài 20 và đề tự luyện.",
      "en": "Next lesson: the while loop. At home, finish the application cells on the Lesson 20 self-study page and the practice test."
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
