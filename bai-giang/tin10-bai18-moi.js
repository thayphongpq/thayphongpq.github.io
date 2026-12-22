/* Bài giảng song ngữ – Bài 18. Các lệnh vào ra đơn giản – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Nhập 3 và 4 không đổi kiểu: a + b in 34; dùng int() thì in 7. Nhiệm vụ 1 với 12, 7, 30: tổng 49. Nhiệm vụ 2: Bạn Nguyễn Hoà Bình 15 tuổi. Trung bình bàn thắng 12 bàn sau 5 trận: 2.4. Mã AI tuoi = input() rồi tuoi + 1 báo TypeError. Nhập 5, x * 3 với x là xâu in 555. 100000 giây = 1 ngày 3 giờ 46 phút 40 giây. Tam giác 3, 4, 5: chu vi 12.0, diện tích 6.0.
   Bài cũ tin10-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai18-moi",
 "tieuDe": {
  "vi": "Bài 18. Các lệnh vào ra đơn giản (khung Góc Lý Tin)",
  "en": "Lesson 18. Simple input and output commands (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Hình bảng tỉ số điện tử của sân bóng làm tình huống mở đầu.",
     "en": "A picture of a stadium scoreboard for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc thông báo lỗi tiếng Anh, ô “Try it” và Worksheet 18. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading English error messages, the “Try it” cells and Worksheet 18. Beginner classes: Level 1 – only the word list and the command names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "input",
     "am": "/ˈɪnpʊt/",
     "nghia": "nhập (dữ liệu vào)",
     "cau": "input() gets data from the keyboard."
    },
    {
     "tu": "output",
     "am": "/ˈaʊtpʊt/",
     "nghia": "xuất (dữ liệu ra)",
     "cau": "print() shows the output on the screen."
    },
    {
     "tu": "prompt",
     "am": "/prɒmpt/",
     "nghia": "lời nhắc",
     "cau": "The prompt tells the user what to type."
    },
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "type(3.5) shows the data type float."
    },
    {
     "tu": "convert",
     "am": "/kənˈvɜːt/",
     "nghia": "chuyển đổi",
     "cau": "int() converts a string to an integer."
    },
    {
     "tu": "integer",
     "am": "/ˈɪntɪdʒə(r)/",
     "nghia": "số nguyên",
     "cau": "int(\"25\") gives the integer 25."
    },
    {
     "tu": "real number",
     "am": "/rɪəl ˈnʌmbə(r)/",
     "nghia": "số thực",
     "cau": "float(\"2.5\") gives the real number 2.5."
    },
    {
     "tu": "error message",
     "am": "/ˈerə ˈmesɪdʒ/",
     "nghia": "thông báo lỗi",
     "cau": "Read the error message to find the mistake."
    },
    {
     "tu": "personal data",
     "am": "/ˈpɜːsənl ˈdeɪtə/",
     "nghia": "dữ liệu cá nhân",
     "cau": "Do not paste personal data into an AI chatbot."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn",
       "en": "Giving instructions"
      },
      "mau": [
       "Type your name and press Enter.",
       "Convert the input to an integer with int()."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả lệnh",
       "en": "Describing commands"
      },
      "mau": [
       "input() always returns a string.",
       "type() tells us the data type of a value."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "Python shows a ValueError because \"2.5\" is not an integer.",
       "The result is \"57\" because we joined two strings."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên dùng AI an toàn",
       "en": "Using AI safely"
      },
      "mau": [
       "Remove personal data before you ask AI to check your code.",
       "Check the AI's code with your own test data."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi viết lời nhắc cho lệnh input(), đọc và giải thích thông báo lỗi (ValueError), và khi hỏi AI giải thích lỗi rồi tự kiểm tra.",
     "en": "Students use English when they write input() prompts, read and explain error messages (ValueError), and ask AI to explain errors, then check for themselves."
    }
   },
   "c4": {
    "content": {
     "vi": "Lệnh input(), print(); lệnh type(); chuyển đổi kiểu int(), float(), str(); nhập số nguyên, số thực; chương trình tính tổng, đổi giây, chu vi diện tích tam giác.",
     "en": "input() and print(); type(); converting with int(), float(), str(); entering integers and real numbers; programs for sums, converting seconds, triangle perimeter and area."
    },
    "communication": {
     "vi": "Hướng dẫn, mô tả lệnh, giải thích lỗi, khuyên dùng AI an toàn.",
     "en": "Give instructions, describe commands, explain errors, use AI safely."
    },
    "cognition": {
     "vi": "Dự đoán kiểu và giá trị; tìm nguyên nhân lỗi; đánh giá phê phán mã do AI viết.",
     "en": "Predict types and values; find causes of errors; think critically about AI code."
    },
    "culture": {
     "vi": "Giữ an toàn dữ liệu cá nhân khi dùng AI; tự kiểm chứng kết quả.",
     "en": "Keep personal data private when using AI; check results yourself."
    }
   },
   "phieu": {
    "tomTat": [
     "input(prompt) shows the prompt and gets data from the keyboard; it always returns a string.",
     "print(a, b, …) shows values on the screen, separated by spaces.",
     "type(x) gives the data type: int, float, str or bool.",
     "int(), float() and str() convert data. int(\"2.5\") gives a ValueError; int(2.7) gives 2.",
     "To enter a number, convert right after input: n = int(input(\"n = \")) or x = float(input(\"x = \"))."
    ],
    "viDu": {
     "de": "Write a program that enters three natural numbers and prints their sum.",
     "buoc": [
      "Step 1 – a = int(input(\"a = \")); b = int(input(\"b = \")); c = int(input(\"c = \"))",
      "Step 2 – s = a + b + c",
      "Step 3 – print(\"Sum:\", s). Test with 2, 5, 8 → Sum: 15."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What does input() always return?",
      "chon": [
       "an integer",
       "a real number",
       "a string",
       "a Boolean"
      ],
      "dung": 2,
      "dap": "C. a string."
     },
     {
      "loai": "ghep",
      "de": "Match each command with what it does.",
      "cap": [
       [
        "int(\"7\")",
        "chuyển thành số nguyên 7"
       ],
       [
        "float(\"7\")",
        "chuyển thành số thực 7.0"
       ],
       [
        "str(7)",
        "chuyển thành xâu \"7\""
       ],
       [
        "type(7)",
        "cho biết kiểu int"
       ]
      ],
      "dap": "1 – số nguyên 7; 2 – số thực 7.0; 3 – xâu \"7\"; 4 – kiểu int."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "input(\"5\") + input(\"7\") always gives 12.",
        "dung": false
       },
       {
        "en": "int(9.8) gives 9.",
        "dung": true
       },
       {
        "en": "int(\"3.5\") causes a ValueError.",
        "dung": true
       },
       {
        "en": "It is safe to paste your phone number into an AI chatbot.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blank to enter a real number: x = ______(input(\"x = \"))",
      "dap": "float."
     },
     {
      "loai": "giaiThich",
      "de": "A friend writes a = input(\"a = \") and b = input(\"b = \"), then print(a + b) shows 57 for 5 and 7. Explain the mistake and fix it in English.",
      "dap": "Example: input() returns strings, so a + b joins \"5\" and \"7\". Use a = int(input(\"a = \")) and b = int(input(\"b = \"))."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 18 (Các lệnh vào ra đơn giản)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng được input(), print() có lời nhắc.",
      "en": "Uses input() and print() with prompts."
     },
     {
      "vi": "Xác định kiểu dữ liệu bằng type(); chuyển đổi kiểu bằng int(), float(), str().",
      "en": "Finds data types with type() and converts with int(), float(), str()."
     },
     {
      "vi": "Viết được chương trình nhập số, tính toán và in kết quả.",
      "en": "Writes programs that enter numbers, calculate and print results."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: input, output, prompt, convert, data type, error message.",
      "en": "Uses the key words correctly: input, output, prompt, convert, data type, error message."
     },
     {
      "vi": "Viết được lời nhắc tiếng Anh; giải thích một lỗi bằng câu “… because …”.",
      "en": "Writes English prompts and explains an error with “… because …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết lệnh nhập một số nguyên n có lời nhắc tiếng Anh.",
      "en": "Write a command to enter an integer n with an English prompt."
     },
     {
      "vi": "Vì sao không nên dán dữ liệu cá nhân vào chatbot?",
      "en": "Why should you not paste personal data into a chatbot?"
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
     "vi": "Đặt tình huống nhập tỉ số; dự đoán kết quả cộng hai giá trị vừa nhập.",
     "en": "Set the score input problem; predict adding two typed values."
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
     "vi": "Chạy Nhiệm vụ 1, Nhiệm vụ 2, ô thử nghiệm; đổi dữ liệu vào; sửa để in 7.",
     "en": "Run Task 1, Task 2 and the test cell; change the input; fix it to print 7."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai18.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai18.html; output table."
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
     "vi": "So sánh kết quả khi cộng xâu và cộng số; dùng type() để xem kiểu.",
     "en": "Compare adding strings with adding numbers; use type() to see the type."
    },
    "noiDung": {
     "vi": "Ô Python, bảng kiểu dữ liệu.",
     "en": "Python cell, data type table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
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
     "vi": "Kiến thức: các lệnh vào ra đơn giản",
     "en": "Explain: simple input and output"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu print, input, int, float, str song ngữ; đọc mã mẫu.",
     "en": "State print, input, int, float and str in both languages; read sample code."
    },
    "noiDung": {
     "vi": "input() luôn trả lại xâu; int(input(…)), float(input(…)); print(a, b, …).",
     "en": "input() always gives back a string; int(input(…)), float(input(…)); print(a, b, …)."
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
     "vi": "Phản biện mã nhập tuổi do AI viết quên int().",
     "en": "Question AI age input code that forgets int()."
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
     "vi": "Luyện tập đọc mã, làm Vận dụng 1, 2; củng cố từ vựng.",
     "en": "Practise reading code and do Applications 1 and 2; review vocabulary."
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
    "vi": "Bài 18. Các lệnh vào ra đơn giản",
    "en": "Lesson 18. Simple input and output commands"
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
      "vi": "Ứng dụng nhập tỉ số trận đấu → chạy và sửa lệnh input, print trên trang tự học → so sánh xâu với số khi cộng → phản biện mã AI quên đổi kiểu dữ liệu",
      "en": "A match score app → run and edit input and print on the self-study page → compare adding strings with adding numbers → question AI code that forgets to convert the data type"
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
     "Good morning, class. The scorekeeper types in the goals after each match. How does a program read what we type on the keyboard?",
     "Chào cả lớp. Người ghi điểm gõ số bàn thắng sau mỗi trận. Chương trình đọc dữ liệu gõ từ bàn phím thế nào?"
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
     "input",
     "/ˈɪnpʊt/",
     "nhập (dữ liệu vào)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai18.html (ô Python chạy trên trình duyệt bằng Pyodide; nhập ba số tính tổng; nhập họ tên và tuổi; thử nghiệm cộng xâu; đổi giây ra ngày giờ; công thức Heron). Bài cũ (tin10-bai18) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** lệnh input(), print() và các hàm đổi kiểu int(), float(), str().",
       "en": "**Recognise** input(), print() and the conversion functions int(), float() and str()."
      },
      {
       "vi": "**Chạy, sửa chương trình nhập, xuất dữ liệu trên trang tự học** với nhiều bộ dữ liệu.",
       "en": "**Run and edit input and output programs on the self-study page** with several sets of data."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** vì sao phải đổi kiểu dữ liệu sau input().",
       "en": "**Read and explain in Vietnamese and in English** why data must be converted after input()."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện lỗi quên đổi kiểu dữ liệu.",
       "en": "**Judge code written by AI**: spot a missing type conversion."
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
         "vi": "Tình huống nhập tỉ số; dự đoán 3 + 4",
         "en": "The score input problem; predict 3 + 4"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy lệnh input, print trên trang tự học",
         "en": "Run input and print on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng kiểu dữ liệu: xâu và số",
         "en": "A data type table: strings and numbers"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Lệnh vào ra song ngữ",
         "en": "Input and output in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã nhập tuổi của AI",
         "en": "Fix the AI age input code"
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
         "vi": "input",
         "en": "input"
        },
        {
         "vi": "/ˈɪnpʊt/",
         "en": "/ˈɪnpʊt/"
        },
        {
         "vi": "nhập (dữ liệu vào)",
         "en": "nhập (dữ liệu vào)"
        }
       ],
       [
        {
         "vi": "output",
         "en": "output"
        },
        {
         "vi": "/ˈaʊtpʊt/",
         "en": "/ˈaʊtpʊt/"
        },
        {
         "vi": "xuất (dữ liệu ra)",
         "en": "xuất (dữ liệu ra)"
        }
       ],
       [
        {
         "vi": "prompt",
         "en": "prompt"
        },
        {
         "vi": "/prɒmpt/",
         "en": "/prɒmpt/"
        },
        {
         "vi": "lời nhắc",
         "en": "lời nhắc"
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
         "vi": "convert",
         "en": "convert"
        },
        {
         "vi": "/kənˈvɜːt/",
         "en": "/kənˈvɜːt/"
        },
        {
         "vi": "chuyển đổi",
         "en": "chuyển đổi"
        }
       ],
       [
        {
         "vi": "integer",
         "en": "integer"
        },
        {
         "vi": "/ˈɪntɪdʒə(r)/",
         "en": "/ˈɪntɪdʒə(r)/"
        },
        {
         "vi": "số nguyên",
         "en": "số nguyên"
        }
       ],
       [
        {
         "vi": "real number",
         "en": "real number"
        },
        {
         "vi": "/rɪəl ˈnʌmbə(r)/",
         "en": "/rɪəl ˈnʌmbə(r)/"
        },
        {
         "vi": "số thực",
         "en": "số thực"
        }
       ],
       [
        {
         "vi": "error message",
         "en": "error message"
        },
        {
         "vi": "/ˈerə ˈmesɪdʒ/",
         "en": "/ˈerə ˈmesɪdʒ/"
        },
        {
         "vi": "thông báo lỗi",
         "en": "thông báo lỗi"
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
     "input",
     "/ˈɪnpʊt/",
     "nhập (dữ liệu vào)"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "xuất (dữ liệu ra)"
    ],
    [
     "prompt",
     "/prɒmpt/",
     "lời nhắc"
    ],
    [
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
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
    "vi": "Tình huống: nhập tỉ số trận đấu",
    "en": "Problem: entering a match score"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người ghi điểm gõ số bàn thắng của hai đội vào máy. Chương trình phải đọc được dữ liệu gõ vào, tính tổng số bàn, rồi in ra màn hình.",
      "en": "The scorekeeper types each team's goals into the computer. The program must read what is typed, add up the goals and show the result."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc",
        "en": "Job"
       },
       {
        "vi": "Lệnh Python",
        "en": "Python command"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đọc dữ liệu từ bàn phím",
         "en": "Read data from the keyboard"
        },
        {
         "vi": "input()",
         "en": "input()"
        }
       ],
       [
        {
         "vi": "Đổi xâu thành số nguyên",
         "en": "Turn a string into a whole number"
        },
        {
         "vi": "int()",
         "en": "int()"
        }
       ],
       [
        {
         "vi": "Đưa kết quả ra màn hình",
         "en": "Show the result on screen"
        },
        {
         "vi": "print()",
         "en": "print()"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nếu không đổi kiểu, cộng hai giá trị vừa nhập là 3 và 4 thì sao?",
       "en": "Without converting, what happens when you add the typed values 3 and 4?"
      },
      "chon": [
       {
        "vi": "Ra 34, vì input() trả lại xâu và + nối hai xâu.",
        "en": "You get 34, because input() gives back strings and + joins them."
       },
       {
        "vi": "Ra 7.",
        "en": "You get 7."
       },
       {
        "vi": "Báo lỗi.",
        "en": "An error."
       },
       {
        "vi": "Ra 12.",
        "en": "You get 12."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học lệnh vào ra và cách đổi kiểu dữ liệu.",
       "en": "This lesson covers input, output and changing data types."
      }
     }
    }
   ],
   "giang": [
    [
     "The program reads what we type.",
     "Chương trình đọc dữ liệu ta gõ vào."
    ]
   ],
   "meo": "Có thể cho học sinh nhập tỉ số trận đấu gần nhất của trường."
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
      "vi": "a = input(\"Nhập a: \"); b = input(\"Nhập b: \"); print(\"a + b =\", a + b). Nhập 3 rồi 4. Kết quả là gì?",
      "en": "a = input(\"Nhập a: \"); b = input(\"Nhập b: \"); print(\"a + b =\", a + b). Type 3, then 4. What is printed?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. a + b = 7.",
       "en": "A. a + b = 7."
      },
      {
       "vi": "B. a + b = 34.",
       "en": "B. a + b = 34."
      },
      {
       "vi": "C. Báo lỗi.",
       "en": "C. An error."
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
   "meo": "Đáp án B: \"3\" + \"4\" = \"34\"."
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
       "vi": "Các lệnh vào ra đơn giản – trang tự học Tin 10 Bài 18 (ô Python chạy trên trình duyệt)",
       "en": "Simple input and output – Tin 10 Lesson 18 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai18.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô thử nghiệm với 3, 4 in a + b = 34.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: chạy với 12, 7, 30, rồi đổi dữ liệu vào thành tỉ số các trận của đội.",
        "en": "Task 1: run with 12, 7 and 30, then change the input to the team's scores."
       },
       {
        "vi": "Nhiệm vụ 2: nhập họ tên và tuổi của em.",
        "en": "Task 2: enter your own name and age."
       },
       {
        "vi": "Ô thử nghiệm: chạy (ra 34), rồi sửa bằng int() để ra 7.",
        "en": "Test cell: run it (it gives 34), then fix it with int() so it gives 7."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Type your own data in the input box.",
     "Gõ dữ liệu của em vào ô dữ liệu vào."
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
         "vi": "12, 7, 30",
         "en": "12. 7. 30"
        },
        {
         "vi": "Tổng ba số đã nhập là 49",
         "en": "Tổng ba số đã nhập là 49"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "Nguyễn Hoà Bình, 15",
         "en": "Nguyễn Hoà Bình, 15"
        },
        {
         "vi": "Bạn Nguyễn Hoà Bình 15 tuổi",
         "en": "Bạn Nguyễn Hoà Bình 15 tuổi"
        }
       ],
       [
        {
         "vi": "Thử nghiệm (chưa sửa)",
         "en": "Test (unfixed)"
        },
        {
         "vi": "3, 4",
         "en": "3. 4"
        },
        {
         "vi": "a + b = 34",
         "en": "a + b = 34"
        }
       ],
       [
        {
         "vi": "Thử nghiệm (đã thêm int)",
         "en": "Test (with int)"
        },
        {
         "vi": "3, 4",
         "en": "3. 4"
        },
        {
         "vi": "a + b = 7",
         "en": "a + b = 7"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Input always gives a string.",
     "input luôn cho một xâu."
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
    "vi": "Xâu hay số?",
    "en": "String or number?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Biểu thức",
        "en": "Expression"
       },
       {
        "vi": "Kiểu (type)",
        "en": "Type"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "\"3\" + \"4\"",
         "en": "\"3\" + \"4\""
        },
        {
         "vi": "str",
         "en": "str"
        },
        {
         "vi": "\"34\"",
         "en": "\"34\""
        }
       ],
       [
        {
         "vi": "3 + 4",
         "en": "3 + 4"
        },
        {
         "vi": "int",
         "en": "int"
        },
        {
         "vi": "7",
         "en": "7"
        }
       ],
       [
        {
         "vi": "int(\"3\") + int(\"4\")",
         "en": "int(\"3\") + int(\"4\")"
        },
        {
         "vi": "int",
         "en": "int"
        },
        {
         "vi": "7",
         "en": "7"
        }
       ],
       [
        {
         "vi": "float(\"2.5\") * 2",
         "en": "float(\"2.5\") * 2"
        },
        {
         "vi": "float",
         "en": "float"
        },
        {
         "vi": "5.0",
         "en": "5.0"
        }
       ],
       [
        {
         "vi": "\"5\" * 3",
         "en": "\"5\" * 3"
        },
        {
         "vi": "str",
         "en": "str"
        },
        {
         "vi": "\"555\"",
         "en": "\"555\""
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: dữ liệu nhập bằng input() là xâu (str). Muốn tính toán phải đổi sang số bằng int() (số nguyên) hoặc float() (số thực). Dùng type(x) để xem kiểu của x.",
      "en": "Conclusion: data read with input() is a string (str). To calculate, convert it with int() (whole number) or float() (decimal). Use type(x) to see x's type."
     }
    }
   ],
   "giang": [
    [
     "Convert the string before you calculate.",
     "Đổi xâu sang số trước khi tính."
    ]
   ],
   "meo": "Năng lực số: hiểu kiểu dữ liệu để xử lí đúng dữ liệu người dùng nhập."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lệnh vào ra đơn giản",
    "en": "Simple input and output"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "print(giá trị 1, giá trị 2, …) in các giá trị trên một dòng, cách nhau một dấu cách.",
       "en": "print(value 1, value 2, …) shows the values on one line, separated by spaces."
      },
      {
       "vi": "input(\"lời nhắc\") hiện lời nhắc, chờ người dùng gõ rồi trả lại dữ liệu dạng xâu kí tự.",
       "en": "input(\"prompt\") shows a prompt, waits for the user to type and gives back the data as a string."
      },
      {
       "vi": "Đổi kiểu: int(x) sang số nguyên, float(x) sang số thực, str(x) sang xâu. Thường viết gộp: n = int(input(\"Nhập n: \")).",
       "en": "Converting: int(x) to a whole number, float(x) to a decimal, str(x) to a string. Usually combined: n = int(input(\"Enter n: \"))."
      }
     ]
    }
   ],
   "giang": [
    [
     "Read, convert, calculate, print.",
     "Đọc, đổi kiểu, tính, in ra."
    ]
   ],
   "lenh": [
    [
     "Read this input command aloud in English.",
     "Đọc to lệnh input này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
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
    "vi": "Mã mẫu: trung bình bàn thắng",
    "en": "Sample code: average goals"
   },
   "khoi": [
    {
     "ma": {
      "vi": "tran = int(input(\"Số trận: \"))\nban = int(input(\"Số bàn thắng: \"))\nprint(\"Trung bình\", ban / tran, \"bàn mỗi trận\")",
      "en": "matches = int(input(\"Matches: \"))\ngoals = int(input(\"Goals: \"))\nprint(\"Average\", goals / matches, \"goals per match\")"
     }
    },
    {
     "ds": [
      {
       "vi": "Nhập 5 rồi 12: in Trung bình 2.4 bàn mỗi trận.",
       "en": "Enter 5, then 12: it prints Average 2.4 goals per match."
      },
      {
       "vi": "Gõ mã vào ô Nhiệm vụ 1, thay dữ liệu vào bằng 5 và 12 (mỗi dòng một số).",
       "en": "Type it into the Task 1 cell and set the input to 5 and 12 (one number per line)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Each input line gives one value.",
     "Mỗi dòng dữ liệu vào cho một giá trị."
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
      "vi": "Yêu cầu: nhập tuổi, in tuổi năm sau. Chatbot viết:",
      "en": "Task: read an age and print next year's age. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "tuoi = input(\"Nhập tuổi: \")\nprint(\"Năm sau em\", tuoi + 1, \"tuổi\")",
      "en": "tuoi = input(\"Nhập tuổi: \")\nprint(\"Năm sau em\", tuoi + 1, \"tuổi\")"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuyện gì xảy ra khi nhập 15?",
       "en": "What happens when you enter 15?"
      },
      "chon": [
       {
        "vi": "Báo TypeError: tuoi là xâu \"15\", không cộng được với số 1.",
        "en": "TypeError: tuoi is the string \"15\", which can't be added to the number 1."
       },
       {
        "vi": "In Năm sau em 16 tuổi.",
        "en": "It prints Năm sau em 16 tuổi."
       },
       {
        "vi": "In Năm sau em 151 tuổi.",
        "en": "It prints Năm sau em 151 tuổi."
       },
       {
        "vi": "Không in gì.",
        "en": "It prints nothing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử trong ô Nhiệm vụ 2 để thấy lỗi. Sửa: tuoi = int(input(\"Nhập tuổi: \")).",
       "en": "Try it in the Task 2 cell to see the error. Fix: tuoi = int(input(\"Nhập tuổi: \"))."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the type of every input.",
     "Kiểm tra kiểu của mọi dữ liệu nhập."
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
      "vi": "x = input()   # người dùng gõ 5\nprint(x * 3)",
      "en": "x = input()   # the user types 5\nprint(x * 3)"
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
        "vi": "555",
        "en": "555"
       },
       {
        "vi": "15",
        "en": "15"
       },
       {
        "vi": "Báo lỗi",
        "en": "An error"
       },
       {
        "vi": "5 5 5",
        "en": "5 5 5"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "x là xâu \"5\"; xâu nhân 3 là lặp xâu 3 lần.",
       "en": "x is the string \"5\"; a string times 3 repeats it 3 times."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 18 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 18 practice test with solutions on Góc Lý Tin."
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
    "vi": "Vào ra quanh ta",
    "en": "Input and output around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Vận dụng 1: nhập số giây, đổi ra ngày, giờ, phút, giây (100000 → 1 ngày 3 giờ 46 phút 40 giây).",
       "en": "Application 1 cell: read a number of seconds and turn it into days, hours, minutes and seconds (100000 → 1 day 3 hours 46 minutes 40 seconds)."
      },
      {
       "vi": "Ô Vận dụng 2: nhập ba cạnh tam giác, tính chu vi, diện tích theo Heron (3, 4, 5 → 12.0 và 6.0).",
       "en": "Application 2 cell: read three sides of a triangle and work out the perimeter and area with Heron's formula (3, 4, 5 → 12.0 and 6.0)."
      },
      {
       "vi": "Mọi ô nhập trên ứng dụng (tên đăng nhập, số tiền) đều nhận dữ liệu như input().",
       "en": "Every input box in an app (username, amount) takes data like input()."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ứng dụng nào em dùng phải đổi chữ em gõ thành số?",
      "en": "Discuss: which app you use has to turn what you type into a number?"
     }
    }
   ],
   "giang": [
    [
     "Programs talk to people through input and output.",
     "Chương trình giao tiếp với người qua vào ra."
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
        "input",
        "nhập (dữ liệu vào)"
       ],
       [
        "output",
        "xuất (dữ liệu ra)"
       ],
       [
        "prompt",
        "lời nhắc"
       ],
       [
        "data type",
        "kiểu dữ liệu"
       ],
       [
        "convert",
        "chuyển đổi"
       ],
       [
        "integer",
        "số nguyên"
       ],
       [
        "real number",
        "số thực"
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
       "vi": "input() trả lại dữ liệu kiểu gì?",
       "en": "What type of data does input() give back?"
      },
      {
       "vi": "Viết lệnh nhập một số thực và gán cho biến h.",
       "en": "Write a command that reads a decimal number into h."
      },
      {
       "vi": "print(\"A\", 1, \"B\") in ra gì?",
       "en": "What does print(\"A\", 1, \"B\") show?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: xâu (str). Câu 2: h = float(input()). Câu 3: A 1 B.",
      "en": "Answer to question 1: a string (str). Question 2: h = float(input()). Question 3: A 1 B."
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
      "vi": "Bài sau: câu lệnh rẽ nhánh if. Về nhà làm hết các ô trên trang tự học Bài 18 và đề tự luyện.",
      "en": "Next lesson: the if statement. At home, finish the cells on the Lesson 18 self-study page and the practice test."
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
