/* Bài giảng song ngữ – Bài 32. Ôn tập lập trình Python – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai32.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Họ tên Nguyễn Thị Mai Hương: tên Hương, họ Nguyễn, đệm Thị Mai; Lê Na không có đệm. 490 N (50 kg): Mặt Trăng 81.0 N, Hoả tinh 185.55 N, Kim tinh 441.5 N, Mộc tinh 1239.5 N, Thổ tinh 522.0 N, Mặt Trời 13700.0 N. 600 N trên Mặt Trăng: 99.184 N. Ngày: 08-02-2021 hợp lệ, 29-02-2023 không, 29-02-2024 hợp lệ, 31-04-2021 không, 15-13-2020 không. Mã AI luôn cho tháng 2 có 28 ngày nên báo 29-02-2024 không hợp lệ. gravities[3] = 24.79 (Mộc tinh). Với 999983: cách cũ 999982 lần thử chia, cách mới 998 lần.
   Bài cũ tin10-bai32 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin10-bai32-moi",
 "tieuDe": {
  "vi": "Bài 32. Ôn tập lập trình Python (khung Góc Lý Tin)",
  "en": "Lesson 32. Python programming review (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng gia tốc trọng trường trên các hành tinh (in hoặc chiếu).",
     "en": "A table of gravity on the planets (printed or projected)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, tóm tắt kiến thức Python bằng tiếng Anh, ô “Try it” và Worksheet 32. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “We use … to …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, summing up Python knowledge in English, the “Try it” cells and Worksheet 32. Beginner classes: Level 1 – only the word list and the frame “We use … to …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "int, float, str and bool are data types."
    },
    {
     "tu": "assignment",
     "am": "/əˈsaɪnmənt/",
     "nghia": "phép gán",
     "cau": "x = 5 is an assignment."
    },
    {
     "tu": "loop",
     "am": "/luːp/",
     "nghia": "vòng lặp",
     "cau": "We use a for loop to repeat commands."
    },
    {
     "tu": "list",
     "am": "/lɪst/",
     "nghia": "danh sách",
     "cau": "A list can store many values."
    },
    {
     "tu": "string",
     "am": "/strɪŋ/",
     "nghia": "xâu kí tự",
     "cau": "A full name is a string."
    },
    {
     "tu": "function",
     "am": "/ˈfʌŋkʃn/",
     "nghia": "hàm",
     "cau": "A function solves one part of the problem."
    },
    {
     "tu": "weight",
     "am": "/weɪt/",
     "nghia": "trọng lượng",
     "cau": "Your weight on the Moon is smaller than on Earth."
    },
    {
     "tu": "valid",
     "am": "/ˈvælɪd/",
     "nghia": "hợp lệ",
     "cau": "30/02/2024 is not a valid date."
    },
    {
     "tu": "sort",
     "am": "/sɔːt/",
     "nghia": "sắp xếp",
     "cau": "Sort the class list in alphabetical order."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Ôn tập kiến thức",
       "en": "Reviewing knowledge"
      },
      "mau": [
       "We use a for loop when we know the number of repeats.",
       "We use split() to break a string into words."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả bài toán",
       "en": "Describing a problem"
      },
      "mau": [
       "The input is a full name; the output is the family, middle and given names.",
       "The program checks whether a date is valid."
      ]
     },
     {
      "chucNang": {
       "vi": "Liên môn",
       "en": "Linking subjects"
      },
      "mau": [
       "Weight equals mass times gravitational acceleration.",
       "On the Moon, g is about 1.6 m/s²."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kiểm thử",
       "en": "Reporting tests"
      },
      "mau": [
       "With 29-02-2023, the program says the date is not valid.",
       "The sorted list starts with An and ends with Yến."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi tóm tắt kiến thức Python, mô tả bài toán và báo cáo kết quả kiểm thử; bài 2 nối với Vật lí (trọng lượng, gia tốc trọng trường).",
     "en": "Students use English when they sum up Python knowledge, describe problems and report test results; Task 2 links to Physics (weight and gravitational acceleration)."
    }
   },
   "c4": {
    "content": {
     "vi": "Ôn kiểu dữ liệu, biến, vào ra, if, vòng lặp, danh sách, xâu, hàm; ba nhiệm vụ: tách họ tên, trọng lượng trên các hành tinh, kiểm tra ngày; sắp xếp chèn; vận dụng: số thứ tự ngày, sắp xếp theo tên tiếng Việt, phân tích thừa số nhanh hơn.",
     "en": "Review of data types, variables, input/output, if, loops, lists, strings, functions; three tasks: splitting names, weight on other planets, checking dates; insertion sort; applications: day numbers, sorting Vietnamese names, faster factorisation."
    },
    "communication": {
     "vi": "Ôn tập kiến thức, mô tả bài toán, liên môn, báo cáo kiểm thử.",
     "en": "Review knowledge, describe problems, link subjects, report tests."
    },
    "cognition": {
     "vi": "Tổng hợp kiến thức để giải bài toán lớn; chọn thuật toán nhanh hơn.",
     "en": "Combine knowledge to solve bigger problems; choose faster algorithms."
    },
    "culture": {
     "vi": "Liên môn Vật lí; tên tiếng Việt có dấu; dùng AI để hiểu thông báo lỗi.",
     "en": "Physics link; Vietnamese names with tone marks; use AI to understand error messages."
    }
   },
   "phieu": {
    "tomTat": [
     "Python basics: data types, variables, input and output, if, for and while loops, lists, strings and functions.",
     "Task 1 splits a full name with split() and joins the middle names with join().",
     "Task 2 computes weight with P = m × g for each planet (a Physics link).",
     "Task 3 checks a date by testing the month, the day and leap years.",
     "Combine functions and a main program; test every case before you finish."
    ],
    "viDu": {
     "de": "Your mass is 50 kg. What is your weight on the Moon (g ≈ 1.6 m/s²)?",
     "buoc": [
      "Step 1 – Input: m = 50, g = 1.6.",
      "Step 2 – Weight P = m × g = 50 × 1.6.",
      "Step 3 – Output: P = 80 N (on Earth, about 490 N)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which method breaks a string into a list of words?",
      "chon": [
       "join()",
       "split()",
       "append()",
       "len()"
      ],
      "dung": 1,
      "dap": "B. split()."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "data type",
        "kiểu dữ liệu"
       ],
       [
        "loop",
        "vòng lặp"
       ],
       [
        "valid",
        "hợp lệ"
       ],
       [
        "sort",
        "sắp xếp"
       ]
      ],
      "dap": "1 – kiểu dữ liệu; 2 – vòng lặp; 3 – hợp lệ; 4 – sắp xếp."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "'Nguyễn Văn An'.split()[-1] is 'An'.",
        "dung": true
       },
       {
        "en": "29-02-2023 is a valid date.",
        "dung": false
       },
       {
        "en": "Your mass changes when you go to the Moon.",
        "dung": false
       },
       {
        "en": "Checking divisors up to √n makes factorisation faster.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "dien",
      "de": "Weight = mass × ______ acceleration.",
      "dap": "gravitational."
     },
     {
      "loai": "giaiThich",
      "de": "Explain how the program checks that a date is valid. Write in English.",
      "dap": "Example: It checks that the month is from 1 to 12, then checks that the day is not greater than the number of days in that month, using leap years for February."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 32 (Ôn tập lập trình Python)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhắc lại đúng kiến thức Python cơ bản.",
      "en": "Recalls basic Python correctly."
     },
     {
      "vi": "Hoàn thành ba nhiệm vụ và bài tập sắp xếp.",
      "en": "Completes the three tasks and the sorting exercise."
     },
     {
      "vi": "Kiểm thử đủ các trường hợp; chọn thuật toán hợp lí.",
      "en": "Tests all cases; chooses suitable algorithms."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: data type, loop, list, string, function, valid, sort.",
      "en": "Uses the key words correctly: data type, loop, list, string, function, valid, sort."
     },
     {
      "vi": "Tóm tắt kiến thức bằng “We use … to …”.",
      "en": "Sums up knowledge with “We use … to …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết hai câu “We use … to …” về hai lệnh Python.",
      "en": "Write two “We use … to …” sentences about two Python commands."
     },
     {
      "vi": "Đưa một ví dụ ngày không hợp lệ và giải thích bằng tiếng Anh.",
      "en": "Give one invalid date and explain it in English."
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
     "vi": "Đặt tình huống trọng lượng trên hành tinh khác; dự đoán trên Mặt Trăng.",
     "en": "Set the weight-on-other-planets problem; predict the Moon."
    },
    "noiDung": {
     "vi": "Bảng g; câu dự đoán.",
     "en": "Table of g; prediction question."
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
     "vi": "Chạy weight.py, ô 6 hành tinh, date.py, chương trình tách họ tên; đổi dữ liệu.",
     "en": "Run weight.py, the 6-planet cell, date.py and the name-splitting program; change the data."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai32.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai32.html; output table."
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
     "vi": "Lập bộ test cho date.py: ngày thường, 29/2 năm nhuận và không nhuận, tháng 30 ngày, tháng sai.",
     "en": "Build tests for date.py: an ordinary day, 29/2 in leap and non-leap years, a 30-day month, a wrong month."
    },
    "noiDung": {
     "vi": "Ô date.py, bảng bộ test.",
     "en": "date.py cell, test table."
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
     "vi": "Kiến thức: ôn tập lập trình Python",
     "en": "Explain: Python review"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Tổng kết kiến thức Python của chủ đề song ngữ, gắn với từng chương trình đã chạy.",
     "en": "Sum up the topic's Python ideas in both languages, linked to each program run."
    },
    "noiDung": {
     "vi": "Bảng kiến thức – ví dụ trong bài.",
     "en": "An idea–example table."
    },
    "sanPham": {
     "vi": "Vở ghi, bảng tổng kết.",
     "en": "Notes and the summary table."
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
     "vi": "Phản biện mã kiểm tra ngày do AI viết quên năm nhuận.",
     "en": "Question AI date code that forgets leap years."
    },
    "noiDung": {
     "vi": "Mã của AI, ô date.py.",
     "en": "The AI code and the date.py cell."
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
     "vi": "Luyện tập đọc mã, làm Luyện tập, Vận dụng 3; củng cố từ vựng.",
     "en": "Practise reading code and do the Practice and Application 3; review vocabulary."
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
    "vi": "Bài 32. Ôn tập lập trình Python",
    "en": "Lesson 32. Python programming review"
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
      "vi": "Cầu thủ nặng bao nhiêu trên Mặt Trăng? → chạy lại các chương trình ôn tập trên trang tự học → lập bộ test kiểm tra ngày hợp lệ → phản biện mã AI quên năm nhuận",
      "en": "How much would a player weigh on the Moon? → run the review programs on the self-study page → build tests for valid dates → question AI code that forgets leap years"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. A player weighs four hundred and ninety newtons on Earth. How much would they weigh on the Moon, or on Jupiter? Python can tell us.",
     "Chào cả lớp. Một cầu thủ có trọng lượng 490 N trên Trái Đất. Trên Mặt Trăng hay Mộc tinh thì nặng bao nhiêu? Python sẽ cho ta biết."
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
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai32.html (ô Python chạy trên trình duyệt bằng Pyodide; tách họ tên; trọng lượng trên các hành tinh; ngày hợp lệ; sắp xếp tên; đổi ngày ra số; khoá sắp xếp tiếng Việt; phân tích thừa số tối ưu đến căn bậc hai). Bài cũ (tin10-bai32) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** lại các thành phần chính của Python: kiểu dữ liệu, rẽ nhánh, vòng lặp, danh sách, xâu, hàm.",
       "en": "**Recognise** again Python's main parts: data types, branching, loops, lists, strings and functions."
      },
      {
       "vi": "**Chạy, sửa các chương trình ôn tập trên trang tự học** và tự lập bộ test.",
       "en": "**Run and edit the review programs on the self-study page** and build your own tests."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một chương trình hoàn chỉnh dùng nhiều kiến thức.",
       "en": "**Read and explain in Vietnamese and in English** a complete program that uses many ideas."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: tìm trường hợp đặc biệt mà mã bỏ sót.",
       "en": "**Judge code written by AI**: find the special case the code misses."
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
         "vi": "Tình huống trọng lượng trên Mặt Trăng; dự đoán",
         "en": "Weight on the Moon; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy chương trình ôn tập trên trang tự học",
         "en": "Run review programs on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bộ test ngày hợp lệ",
         "en": "Tests for valid dates"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tổng kết Python song ngữ",
         "en": "Python summary in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã kiểm tra ngày của AI",
         "en": "Fix the AI date check"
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
         "vi": "assignment",
         "en": "assignment"
        },
        {
         "vi": "/əˈsaɪnmənt/",
         "en": "/əˈsaɪnmənt/"
        },
        {
         "vi": "phép gán",
         "en": "phép gán"
        }
       ],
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
         "vi": "list",
         "en": "list"
        },
        {
         "vi": "/lɪst/",
         "en": "/lɪst/"
        },
        {
         "vi": "danh sách",
         "en": "danh sách"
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
       ],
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
         "vi": "weight",
         "en": "weight"
        },
        {
         "vi": "/weɪt/",
         "en": "/weɪt/"
        },
        {
         "vi": "trọng lượng",
         "en": "trọng lượng"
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
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
    ],
    [
     "assignment",
     "/əˈsaɪnmənt/",
     "phép gán"
    ],
    [
     "loop",
     "/luːp/",
     "vòng lặp"
    ],
    [
     "list",
     "/lɪst/",
     "danh sách"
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
    "vi": "Tình huống: cầu thủ trên Mặt Trăng",
    "en": "Problem: a player on the Moon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cầu thủ khối lượng 50 kg có trọng lượng 490 N trên Trái Đất (g = 9,8 m/s²). Trên hành tinh có gia tốc g', trọng lượng là P' = 490 × g' / 9,8. Chương trình weight.py tính giúp ta.",
      "en": "A 50 kg player weighs 490 N on Earth (g = 9.8 m/s²). On a planet with gravity g', the weight is P' = 490 × g' / 9.8. The program weight.py works it out."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nơi",
        "en": "Place"
       },
       {
        "vi": "g' (m/s²)",
        "en": "g' (m/s²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mặt Trăng",
         "en": "Moon"
        },
        {
         "vi": "1.62",
         "en": "1.62"
        }
       ],
       [
        {
         "vi": "Hoả tinh",
         "en": "Mars"
        },
        {
         "vi": "3.711",
         "en": "3.711"
        }
       ],
       [
        {
         "vi": "Mộc tinh",
         "en": "Jupiter"
        },
        {
         "vi": "24.79",
         "en": "24.79"
        }
       ],
       [
        {
         "vi": "Mặt Trời",
         "en": "Sun"
        },
        {
         "vi": "274.0",
         "en": "274.0"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chương trình weight.py cần những kiến thức Python nào?",
       "en": "Which Python ideas does weight.py need?"
      },
      "chon": [
       {
        "vi": "Danh sách, nhập dữ liệu, đổi kiểu, phép tính, hàm và in kết quả.",
        "en": "Lists, input, type conversion, arithmetic, a function and printing."
       },
       {
        "vi": "Chỉ cần lệnh print.",
        "en": "Only print."
       },
       {
        "vi": "Chỉ cần vòng lặp while.",
        "en": "Only a while loop."
       },
       {
        "vi": "Không cần biến.",
        "en": "No variables."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài ôn tập dùng lại toàn bộ kiến thức Python đã học.",
       "en": "This review lesson uses all the Python learned so far."
      }
     }
    }
   ],
   "giang": [
    [
     "Weight changes, mass stays the same.",
     "Trọng lượng thay đổi, khối lượng giữ nguyên."
    ]
   ],
   "meo": "Liên hệ Vật lí 10: trọng lực P = mg."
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
      "vi": "Cầu thủ 490 N trên Trái Đất thì trên Mặt Trăng (g' = 1,62 m/s²) có trọng lượng khoảng bao nhiêu?",
      "en": "A player who weighs 490 N on Earth: roughly what do they weigh on the Moon (g' = 1.62 m/s²)?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 490 N.",
       "en": "A. 490 N."
      },
      {
       "vi": "B. 81 N.",
       "en": "B. 81 N."
      },
      {
       "vi": "C. 50 N.",
       "en": "C. 50 N."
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
   "meo": "Đáp án B: 490 × 1,62 / 9,8 = 81 N."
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
       "vi": "Ôn tập lập trình Python – trang tự học Tin 10 Bài 32 (ô Python chạy trên trình duyệt)",
       "en": "Python review – Tin 10 Lesson 32 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai32.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; weight.py với 490 và 1 in 81.0 N.",
      "ds": [
       {
        "vi": "weight.py: chạy với 490 và 1, rồi đổi số thứ tự hành tinh; ô thử thêm in cả 6 nơi.",
        "en": "weight.py: run with 490 and 1, then change the planet number; the extra cell prints all 6 places."
       },
       {
        "vi": "date.py: chạy với 08-02-2021, rồi thử 29-02-2023 và 29-02-2024.",
        "en": "date.py: run with 08-02-2021, then try 29-02-2023 and 29-02-2024."
       },
       {
        "vi": "Nhiệm vụ 1: tách họ tên của em, rồi thử Lê Na.",
        "en": "Task 1: split your own full name, then try Lê Na."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Use your own weight in newtons.",
     "Dùng trọng lượng của em tính theo niutơn."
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
         "vi": "weight.py",
         "en": "weight.py"
        },
        {
         "vi": "490, Mặt Trăng",
         "en": "490, Moon"
        },
        {
         "vi": "81.0 N",
         "en": "81.0 N"
        }
       ],
       [
        {
         "vi": "weight.py",
         "en": "weight.py"
        },
        {
         "vi": "490, Mộc tinh",
         "en": "490, Jupiter"
        },
        {
         "vi": "1239.5 N",
         "en": "1239.5 N"
        }
       ],
       [
        {
         "vi": "date.py",
         "en": "date.py"
        },
        {
         "vi": "29-02-2023",
         "en": "29-02-2023"
        },
        {
         "vi": "không hợp lệ",
         "en": "not valid"
        }
       ],
       [
        {
         "vi": "date.py",
         "en": "date.py"
        },
        {
         "vi": "29-02-2024",
         "en": "29-02-2024"
        },
        {
         "vi": "hợp lệ",
         "en": "valid"
        }
       ],
       [
        {
         "vi": "Tách họ tên",
         "en": "Name split"
        },
        {
         "vi": "Nguyễn Thị Mai Hương",
         "en": "Nguyễn Thị Mai Hương"
        },
        {
         "vi": "Hương; Nguyễn; Thị Mai",
         "en": "Hương; Nguyễn; Thị Mai"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One program, many inputs to try.",
     "Một chương trình, nhiều dữ liệu để thử."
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
    "vi": "Bộ test cho chương trình ngày",
    "en": "Tests for the date program"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Dữ liệu",
        "en": "Input"
       },
       {
        "vi": "Trường hợp kiểm tra",
        "en": "Case tested"
       },
       {
        "vi": "Kết quả đúng",
        "en": "Expected"
       }
      ],
      "hang": [
       [
        {
         "vi": "08-02-2021",
         "en": "08-02-2021"
        },
        {
         "vi": "ngày thường",
         "en": "an ordinary day"
        },
        {
         "vi": "hợp lệ",
         "en": "valid"
        }
       ],
       [
        {
         "vi": "29-02-2023",
         "en": "29-02-2023"
        },
        {
         "vi": "29/2 năm không nhuận",
         "en": "29/2, not a leap year"
        },
        {
         "vi": "không hợp lệ",
         "en": "not valid"
        }
       ],
       [
        {
         "vi": "29-02-2024",
         "en": "29-02-2024"
        },
        {
         "vi": "29/2 năm nhuận",
         "en": "29/2, a leap year"
        },
        {
         "vi": "hợp lệ",
         "en": "valid"
        }
       ],
       [
        {
         "vi": "31-04-2021",
         "en": "31-04-2021"
        },
        {
         "vi": "tháng 30 ngày",
         "en": "a 30-day month"
        },
        {
         "vi": "không hợp lệ",
         "en": "not valid"
        }
       ],
       [
        {
         "vi": "15-13-2020",
         "en": "15-13-2020"
        },
        {
         "vi": "tháng sai",
         "en": "a wrong month"
        },
        {
         "vi": "không hợp lệ",
         "en": "not valid"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: date.py dùng danh sách số ngày các tháng, hàm nhuận() và điều kiện ghép and; bộ test phải có cả các trường hợp đặc biệt như 29/2.",
      "en": "Conclusion: date.py uses a list of month lengths, the nhuan() function and conditions joined with and; the tests must include special cases like 29/2."
     }
    }
   ],
   "giang": [
    [
     "Special dates make good tests.",
     "Những ngày đặc biệt là bộ test tốt."
    ]
   ],
   "meo": "Năng lực số: chọn bộ test đại diện để kiểm tra chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tổng kết lập trình Python",
    "en": "Python summary"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Kiến thức",
        "en": "Idea"
       },
       {
        "vi": "Ví dụ trong bài",
        "en": "Example in this lesson"
       }
      ],
      "hang": [
       [
        {
         "vi": "Kiểu dữ liệu, đổi kiểu",
         "en": "Data types, conversion"
        },
        {
         "vi": "float(input(…)), int(tg[0])",
         "en": "float(input(…)). int(tg[0])"
        }
       ],
       [
        {
         "vi": "Danh sách và chỉ số",
         "en": "Lists and indexes"
        },
        {
         "vi": "gravities[k-1], thang[month-1]",
         "en": "gravities[k-1]. thang[month-1]"
        }
       ],
       [
        {
         "vi": "Xâu: split, join",
         "en": "Strings: split, join"
        },
        {
         "vi": "date.split(\"-\"), \" \".join(slist[1:n-1])",
         "en": "date.split(\"-\"). \" \".join(slist[1:n-1])"
        }
       ],
       [
        {
         "vi": "Rẽ nhánh, điều kiện ghép",
         "en": "Branching, joined conditions"
        },
        {
         "vi": "if year > 0 and 1 <= month <= 12 …",
         "en": "if year > 0 and 1 <= month <= 12 …"
        }
       ],
       [
        {
         "vi": "Vòng lặp",
         "en": "Loops"
        },
        {
         "vi": "for i in range(len(planet))",
         "en": "for i in range(len(planet))"
        }
       ],
       [
        {
         "vi": "Hàm",
         "en": "Functions"
        },
        {
         "vi": "def nhuan(year): return …",
         "en": "def nhuan(year): return …"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Một chương trình thật thường dùng cùng lúc nhiều kiến thức: nhập, xử lí bằng danh sách, xâu, rẽ nhánh, lặp, hàm, rồi xuất kết quả.",
      "en": "A real program usually uses many ideas at once: input, processing with lists, strings, branches, loops and functions, then output."
     }
    }
   ],
   "giang": [
    [
     "Put all the pieces together.",
     "Ghép tất cả các phần lại với nhau."
    ]
   ],
   "lenh": [
    [
     "Read this table aloud in English.",
     "Đọc to bảng này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "review",
     "/rɪˈvjuː/",
     "ôn tập"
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
    "vi": "Mã mẫu: tách họ tên",
    "en": "Sample code: splitting a name"
   },
   "khoi": [
    {
     "p": {
      "vi": "slist = hoten.split()  ⏎  n = len(slist)  ⏎  ho = slist[0]; ten = slist[n-1]  ⏎  dem = \" \".join(slist[1:n-1])",
      "en": "slist = fullname.split()  ⏎  n = len(slist)  ⏎  family = slist[0]; given = slist[n-1]  ⏎  middle = \" \".join(slist[1:n-1])"
     }
    },
    {
     "ds": [
      {
       "vi": "Nguyễn Thị Mai Hương → họ Nguyễn, tên Hương, đệm Thị Mai.",
       "en": "Nguyễn Thị Mai Hương → family name Nguyễn, given name Hương, middle Thị Mai."
      },
      {
       "vi": "slist[1:n-1] lấy các phần tử từ chỉ số 1 đến n − 2; với Lê Na thì rỗng nên chương trình không in tên đệm.",
       "en": "slist[1:n-1] takes elements from index 1 to n − 2; for Lê Na it is empty, so no middle name is printed."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The last word is the given name.",
     "Từ cuối là tên."
    ]
   ],
   "meo": "Ở đây viết mã trên một dòng có ⏎ để vừa slide; khi gõ vào ô Python, mỗi ⏎ là một dòng mới, mỗi lệnh sau dấu ; viết một dòng riêng cũng được."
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
      "vi": "Yêu cầu: kiểm tra ngày hợp lệ. Chatbot viết: thang = [31, 28, 31, 30, …]  ⏎  if 1 <= month <= 12 and 1 <= day <= thang[month-1]: hợp lệ.",
      "en": "Task: check whether a date is valid. A chatbot writes: thang = [31, 28, 31, 30, …]  ⏎  if 1 <= month <= 12 and 1 <= day <= thang[month-1]: valid."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bộ test nào làm lộ lỗi của mã AI?",
       "en": "Which test shows the AI code's bug?"
      },
      "chon": [
       {
        "vi": "29-02-2024: năm nhuận có 29/2 nhưng mã AI luôn cho tháng 2 có 28 ngày nên báo không hợp lệ.",
        "en": "29-02-2024: a leap year has 29/2, but the AI code always gives February 28 days, so it says not valid."
       },
       {
        "vi": "08-02-2021.",
        "en": "08-02-2021."
       },
       {
        "vi": "31-04-2021.",
        "en": "31-04-2021."
       },
       {
        "vi": "15-13-2020.",
        "en": "15-13-2020."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bỏ đoạn if nhuan(year) trong ô date.py rồi nhập 29-02-2024 để thấy lỗi. Sửa: gán thang[1] = 29 khi năm nhuận, như mã trên trang.",
       "en": "Remove the if nhuan(year) part in the date.py cell and enter 29-02-2024 to see the bug. Fix: set thang[1] = 29 in a leap year, as on the page."
      }
     }
    }
   ],
   "giang": [
    [
     "Look for the special case.",
     "Tìm trường hợp đặc biệt."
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
       "vi": "Trong weight.py, nhập số thứ tự k = 4 thì chương trình dùng giá trị nào của gravities?",
       "en": "In weight.py, if k = 4, which value of gravities is used?"
      },
      "chon": [
       {
        "vi": "gravities[3] = 24.79 (Mộc tinh)",
        "en": "gravities[3] = 24.79 (Jupiter)"
       },
       {
        "vi": "gravities[4] = 10.44",
        "en": "gravities[4] = 10.44"
       },
       {
        "vi": "gravities[3] = 8.83",
        "en": "gravities[3] = 8.83"
       },
       {
        "vi": "Báo lỗi IndexError",
        "en": "IndexError"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chương trình dùng gravities[k-1]; chỉ số bắt đầu từ 0 nên k = 4 ứng với chỉ số 3.",
       "en": "The program uses gravities[k-1]; indexes start at 0, so k = 4 means index 3."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 32 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 32 practice test with solutions on Góc Lý Tin."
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
    "vi": "Dự án nhỏ của em",
    "en": "Your mini project"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập: nhập danh sách họ tên rồi sắp xếp theo bảng chữ cái.",
       "en": "Practice cell: read a list of full names and sort them alphabetically."
      },
      {
       "vi": "Ô Vận dụng 3: phân tích thừa số chỉ thử đến căn bậc hai; ô so sánh cho thấy 999983 cần 998 lần thử chia thay vì 999982.",
       "en": "Application 3 cell: find prime factors testing only up to the square root; the comparison cell shows 999983 needs 998 trial divisions instead of 999982."
      },
      {
       "vi": "Tự chọn một bài toán Vật lí (quãng đường, công suất…) và viết chương trình có hàm, danh sách, vòng lặp.",
       "en": "Choose a Physics problem (distance, power…) and write a program with functions, lists and loops."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: chương trình nào trong chủ đề em thấy có ích nhất? Vì sao?",
      "en": "Discuss: which program in this topic do you find most useful? Why?"
     }
    }
   ],
   "giang": [
    [
     "Turn a real problem into a program.",
     "Biến một bài toán thật thành chương trình."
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
        "data type",
        "kiểu dữ liệu"
       ],
       [
        "assignment",
        "phép gán"
       ],
       [
        "loop",
        "vòng lặp"
       ],
       [
        "list",
        "danh sách"
       ],
       [
        "string",
        "xâu kí tự"
       ],
       [
        "function",
        "hàm"
       ],
       [
        "weight",
        "trọng lượng"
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
       "vi": "Kể 4 kiến thức Python dùng trong date.py.",
       "en": "Name 4 Python ideas used in date.py."
      },
      {
       "vi": "Vì sao weight.py dùng gravities[k-1] mà không dùng gravities[k]?",
       "en": "Why does weight.py use gravities[k-1], not gravities[k]?"
      },
      {
       "vi": "Cho một bộ test kiểm tra tháng có 30 ngày.",
       "en": "Give a test for a 30-day month."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: chỉ số danh sách bắt đầu từ 0. Câu 3: ví dụ 31-04-2021 phải báo không hợp lệ.",
      "en": "Answer to question 2: list indexes start at 0. Question 3: e.g. 31-04-2021 must be reported as not valid."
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
      "vi": "Bài sau: nghề thiết kế đồ hoạ máy tính. Về nhà làm hết các ô trên trang tự học Bài 32 và đề tự luyện.",
      "en": "Next lesson: computer graphic design careers. At home, finish the cells on the Lesson 32 self-study page and the practice test."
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
