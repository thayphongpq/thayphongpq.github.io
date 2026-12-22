/* Bài giảng song ngữ – Bài 21. Câu lệnh lặp while – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Giày: sau 7 tuần có 490 < 500, sau 8 tuần 560 ≥ 500 → 8 tuần. Hoạt động 1: k = 1, 8, …, 99 (15 lần lặp), S = 750, khi dừng k = 106. Theo dõi S = 0, k = 1, while k < 20: S = 1, 9, 24; k = 8, 15, 22; 3 lần lặp, in 24. 2 + 4 + … + 100 = 2550. Mã AI while k <= 100 (k từ 0, tăng rồi in) in 1 đến 101. break với k == 5: 0 1 2 3 4 5. Luyện tập 1: 97. Luyện tập 2: 47. k = 1; while k < 10: k = k*2 → in 16.
   Bài cũ tin10-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai21-moi",
 "tieuDe": {
  "vi": "Bài 21. Câu lệnh lặp while (khung Góc Lý Tin)",
  "en": "Lesson 21. The while loop (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng ghi tiền để dành theo tuần (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A weekly savings table (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc vòng lặp while thành câu tiếng Anh, ô “Try it” và Worksheet 21. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “While …, keep …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading while loops as English sentences, the “Try it” cells and Worksheet 21. Beginner classes: Level 1 – only the word list and the frame “While …, keep …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "while loop",
     "am": "/waɪl luːp/",
     "nghia": "vòng lặp while",
     "cau": "A while loop repeats while the condition is True."
    },
    {
     "tu": "condition",
     "am": "/kənˈdɪʃn/",
     "nghia": "điều kiện",
     "cau": "The loop stops when the condition becomes False."
    },
    {
     "tu": "unknown",
     "am": "/ˌʌnˈnəʊn/",
     "nghia": "chưa biết trước",
     "cau": "Use while when the number of repetitions is unknown."
    },
    {
     "tu": "infinite loop",
     "am": "/ˈɪnfɪnət luːp/",
     "nghia": "vòng lặp vô hạn",
     "cau": "If the condition never becomes False, it is an infinite loop."
    },
    {
     "tu": "break",
     "am": "/breɪk/",
     "nghia": "thoát vòng lặp",
     "cau": "break exits the loop at once."
    },
    {
     "tu": "sequence",
     "am": "/ˈsiːkwəns/",
     "nghia": "cấu trúc tuần tự",
     "cau": "In a sequence, statements run one after another."
    },
    {
     "tu": "branching",
     "am": "/ˈbrɑːntʃɪŋ/",
     "nghia": "cấu trúc rẽ nhánh",
     "cau": "if is a branching structure."
    },
    {
     "tu": "character",
     "am": "/ˈkærəktə(r)/",
     "nghia": "kí tự",
     "cau": "chr(65) gives the character A."
    },
    {
     "tu": "element",
     "am": "/ˈelɪmənt/",
     "nghia": "phần tử",
     "cau": "Find the largest element less than 100."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc vòng lặp while",
       "en": "Reading a while loop"
      },
      "mau": [
       "While S is less than or equal to 100, keep adding k to S.",
       "The loop stops when S is greater than 100."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh for và while",
       "en": "Comparing for and while"
      },
      "mau": [
       "Use for when you know how many times to repeat.",
       "Use while when you only know the stopping condition."
      ]
     },
     {
      "chucNang": {
       "vi": "Cảnh báo lỗi",
       "en": "Warning about errors"
      },
      "mau": [
       "This is an infinite loop because k never changes.",
       "Remember to update the variable inside the loop."
      ]
     },
     {
      "chucNang": {
       "vi": "Gọi tên cấu trúc",
       "en": "Naming structures"
      },
      "mau": [
       "This program uses sequence, branching and repetition.",
       "The diamond in the flowchart shows a condition."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc vòng lặp while thành câu, khi giải thích vì sao vòng lặp vô hạn và khi gọi tên ba cấu trúc lập trình cơ bản.",
     "en": "Students use English when they read while loops as sentences, explain why a loop is infinite and name the three basic programming structures."
    }
   },
   "c4": {
    "content": {
     "vi": "Lặp với số lần chưa biết trước; cú pháp while; sơ đồ khối; vòng lặp vô hạn và break; ba cấu trúc lập trình cơ bản; in dãy số, chữ cái, tìm phần tử lớn nhất, đếm số thoả điều kiện.",
     "en": "Loops with an unknown number of repetitions; while syntax; flowcharts; infinite loops and break; the three basic structures; printing numbers and letters, finding the largest element, counting numbers that meet a condition."
    },
    "communication": {
     "vi": "Đọc vòng lặp while, so sánh for và while, cảnh báo lỗi, gọi tên cấu trúc.",
     "en": "Read while loops, compare for and while, warn about errors, name structures."
    },
    "cognition": {
     "vi": "Xác định điều kiện dừng; phát hiện vòng lặp vô hạn; chọn cấu trúc phù hợp.",
     "en": "Find stopping conditions; spot infinite loops; choose suitable structures."
    },
    "culture": {
     "vi": "Dùng AI để xin gợi ý; kiên nhẫn gỡ lỗi.",
     "en": "Ask AI for hints; debug patiently."
    }
   },
   "phieu": {
    "tomTat": [
     "Use while when the number of repetitions is not known in advance: while condition: then the indented loop body.",
     "The loop runs while the condition is True and stops when it becomes False. The condition is checked before each repetition.",
     "Update a variable in the loop body, or the loop may never stop (an infinite loop). break exits a loop immediately.",
     "Every program can be built from three basic structures: sequence, branching (if) and repetition (for, while).",
     "for is for a known number of repetitions; while is for a stopping condition."
    ],
    "viDu": {
     "de": "Find the smallest n so that 1 + 2 + … + n > 100.",
     "buoc": [
      "Step 1 – S = 0; n = 0",
      "Step 2 – while S <= 100: n = n + 1; S = S + n",
      "Step 3 – print(n, S). Output: 14 105."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "When does a while loop stop?",
      "chon": [
       "after 10 repetitions",
       "when the condition becomes False",
       "when the condition becomes True",
       "never"
      ],
      "dung": 1,
      "dap": "B. when the condition becomes False."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "infinite loop",
        "vòng lặp vô hạn"
       ],
       [
        "break",
        "thoát vòng lặp"
       ],
       [
        "branching",
        "cấu trúc rẽ nhánh"
       ],
       [
        "character",
        "kí tự"
       ]
      ],
      "dap": "1 – vòng lặp vô hạn; 2 – thoát vòng lặp; 3 – cấu trúc rẽ nhánh; 4 – kí tự."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The condition of while is checked before each repetition.",
        "dung": true
       },
       {
        "en": "k = 1; while k < 5: print(k) stops after 4 repetitions.",
        "dung": false
       },
       {
        "en": "Any for loop can be rewritten as a while loop.",
        "dung": true
       },
       {
        "en": "Sequence, branching and repetition are the three basic structures.",
        "dung": true
       }
      ],
      "dap": "T – F (k never changes, so it is an infinite loop) – T – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blank to avoid an infinite loop: k = 1; while k <= 10: print(k); k = ______",
      "dap": "k + 1."
     },
     {
      "loai": "giaiThich",
      "de": "When should you use while instead of for? Write two English sentences.",
      "dap": "Example: I use while when I do not know how many times to repeat. For example, I keep adding numbers while the sum is not greater than 100."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 21 (Câu lệnh lặp while)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng vòng lặp while với điều kiện dừng.",
      "en": "Writes correct while loops with stopping conditions."
     },
     {
      "vi": "Phát hiện vòng lặp vô hạn; dùng break đúng.",
      "en": "Spots infinite loops; uses break correctly."
     },
     {
      "vi": "Nêu được ba cấu trúc lập trình cơ bản; chọn for hoặc while phù hợp.",
      "en": "Names the three basic structures; chooses for or while appropriately."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: while loop, condition, infinite loop, break, sequence, branching.",
      "en": "Uses the key words correctly: while loop, condition, infinite loop, break, sequence, branching."
     },
     {
      "vi": "Đọc vòng lặp while thành câu “While …, keep …”.",
      "en": "Reads a while loop as a “While …, keep …” sentence."
     }
    ],
    "exit": [
     {
      "vi": "Viết vòng lặp while in các số 1, 3, 5, 7, 9.",
      "en": "Write a while loop that prints 1, 3, 5, 7, 9."
     },
     {
      "vi": "Nêu một nguyên nhân gây vòng lặp vô hạn.",
      "en": "Give one cause of an infinite loop."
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
     "vi": "Đặt tình huống để dành tiền mua giày; dự đoán số lần lặp của Hoạt động 1.",
     "en": "Set the boots savings problem; predict how many times Activity 1 repeats."
    },
    "noiDung": {
     "vi": "Bảng tiền để dành; câu dự đoán.",
     "en": "Savings table; prediction question."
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
     "vi": "Chạy Hoạt động 1 (thêm print(k)), Nhiệm vụ 1, ví dụ break; sửa mã.",
     "en": "Run Activity 1 (add print(k)), Task 1 and the break example; edit the code."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai21.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai21.html; output table."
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
     "vi": "Lập bảng theo dõi k và S cho đến khi điều kiện sai.",
     "en": "Trace k and S until the condition becomes False."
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
     "vi": "Kiến thức: câu lệnh lặp while",
     "en": "Explain: the while loop"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cú pháp while, break; so sánh for và while song ngữ; đọc mã mẫu.",
     "en": "State the while and break syntax; compare for and while in both languages; read sample code."
    },
    "noiDung": {
     "vi": "while <điều kiện>: khối lệnh; phải có lệnh làm thay đổi điều kiện; break thoát vòng lặp.",
     "en": "while <condition>: body; something must change the condition; break leaves the loop."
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
     "vi": "Phản biện mã in 1 đến 100 do AI viết in thừa số 101.",
     "en": "Question AI code for 1 to 100 that also prints 101."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Nhiệm vụ 1.",
     "en": "The AI code and the Task 1 cell."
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
     "vi": "Luyện tập đọc mã, làm Luyện tập 1, 2 và Vận dụng; củng cố từ vựng.",
     "en": "Practise reading code and do Practice 1, 2 and the Application; review vocabulary."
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
    "vi": "Bài 21. Câu lệnh lặp while",
    "en": "Lesson 21. The while loop"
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
      "vi": "Để dành tiền mua giày đá bóng → chạy và sửa vòng lặp while trên trang tự học → lập bảng theo dõi biến, tìm lúc vòng lặp dừng → phản biện mã AI in thừa một số",
      "en": "Saving up for football boots → run and edit while loops on the self-study page → trace the variables and find when the loop stops → question AI code that prints one number too many"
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
     "Good morning, class. A pair of football boots costs five hundred thousand dong. You save seventy thousand a week. How many weeks will it take?",
     "Chào cả lớp. Đôi giày đá bóng giá 500 nghìn đồng. Mỗi tuần em để dành 70 nghìn. Bao nhiêu tuần thì đủ tiền?"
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
     "while loop",
     "/waɪl luːp/",
     "vòng lặp while"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai21.html (ô Python chạy trên trình duyệt bằng Pyodide; tổng 1 + 8 + … + 99, in 1 đến 100, chữ A–Z, break, dãy 1, 4, 7, …, đếm số, in 10 hàng). Bài cũ (tin10-bai21) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** câu lệnh lặp while, điều kiện lặp và lệnh break.",
       "en": "**Recognise** the while loop, the loop condition and the break statement."
      },
      {
       "vi": "**Chạy, sửa chương trình có while trên trang tự học** và lập bảng theo dõi để biết khi nào vòng lặp dừng.",
       "en": "**Run and edit programs with while on the self-study page** and trace them to see when the loop stops."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã có while; phân biệt khi nào dùng for, khi nào dùng while.",
       "en": "**Read and explain a while program in Vietnamese and in English**; tell when to use for and when to use while."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện điều kiện lặp sai làm in thừa.",
       "en": "**Judge code written by AI**: spot a wrong loop condition that prints one too many."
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
         "vi": "Tình huống để dành tiền; dự đoán số lần lặp",
         "en": "The savings problem; predict the number of repetitions"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã while trên trang tự học",
         "en": "Run while code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng theo dõi k và S",
         "en": "A trace table for k and S"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Câu lệnh while, break song ngữ",
         "en": "The while loop and break in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa điều kiện lặp của AI",
         "en": "Fix the AI loop condition"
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
         "vi": "while loop",
         "en": "while loop"
        },
        {
         "vi": "/waɪl luːp/",
         "en": "/waɪl luːp/"
        },
        {
         "vi": "vòng lặp while",
         "en": "vòng lặp while"
        }
       ],
       [
        {
         "vi": "condition",
         "en": "condition"
        },
        {
         "vi": "/kənˈdɪʃn/",
         "en": "/kənˈdɪʃn/"
        },
        {
         "vi": "điều kiện",
         "en": "điều kiện"
        }
       ],
       [
        {
         "vi": "unknown",
         "en": "unknown"
        },
        {
         "vi": "/ˌʌnˈnəʊn/",
         "en": "/ˌʌnˈnəʊn/"
        },
        {
         "vi": "chưa biết trước",
         "en": "chưa biết trước"
        }
       ],
       [
        {
         "vi": "infinite loop",
         "en": "infinite loop"
        },
        {
         "vi": "/ˈɪnfɪnət luːp/",
         "en": "/ˈɪnfɪnət luːp/"
        },
        {
         "vi": "vòng lặp vô hạn",
         "en": "vòng lặp vô hạn"
        }
       ],
       [
        {
         "vi": "break",
         "en": "break"
        },
        {
         "vi": "/breɪk/",
         "en": "/breɪk/"
        },
        {
         "vi": "thoát vòng lặp",
         "en": "thoát vòng lặp"
        }
       ],
       [
        {
         "vi": "sequence",
         "en": "sequence"
        },
        {
         "vi": "/ˈsiːkwəns/",
         "en": "/ˈsiːkwəns/"
        },
        {
         "vi": "cấu trúc tuần tự",
         "en": "cấu trúc tuần tự"
        }
       ],
       [
        {
         "vi": "branching",
         "en": "branching"
        },
        {
         "vi": "/ˈbrɑːntʃɪŋ/",
         "en": "/ˈbrɑːntʃɪŋ/"
        },
        {
         "vi": "cấu trúc rẽ nhánh",
         "en": "cấu trúc rẽ nhánh"
        }
       ],
       [
        {
         "vi": "character",
         "en": "character"
        },
        {
         "vi": "/ˈkærəktə(r)/",
         "en": "/ˈkærəktə(r)/"
        },
        {
         "vi": "kí tự",
         "en": "kí tự"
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
     "while loop",
     "/waɪl luːp/",
     "vòng lặp while"
    ],
    [
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ],
    [
     "unknown",
     "/ˌʌnˈnəʊn/",
     "chưa biết trước"
    ],
    [
     "infinite loop",
     "/ˈɪnfɪnət luːp/",
     "vòng lặp vô hạn"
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
    "vi": "Tình huống: để dành tiền mua giày đá bóng",
    "en": "Problem: saving up for football boots"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đôi giày đá bóng giá 500 nghìn đồng. Mỗi tuần em để dành 70 nghìn. Em cứ để dành cho đến khi đủ tiền. Bao nhiêu tuần?",
      "en": "Football boots cost 500 thousand dong. You save 70 thousand a week, and keep going until you have enough. How many weeks?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tuần",
        "en": "Week"
       },
       {
        "vi": "Tiền đã có (nghìn đồng)",
        "en": "Money saved (thousand dong)"
       },
       {
        "vi": "Đủ chưa?",
        "en": "Enough?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "70",
         "en": "70"
        },
        {
         "vi": "chưa",
         "en": "no"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "140",
         "en": "140"
        },
        {
         "vi": "chưa",
         "en": "no"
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
         "vi": "7",
         "en": "7"
        },
        {
         "vi": "490",
         "en": "490"
        },
        {
         "vi": "chưa",
         "en": "no"
        }
       ],
       [
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "560",
         "en": "560"
        },
        {
         "vi": "đủ",
         "en": "yes"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao ở đây dùng vòng lặp “lặp khi còn chưa đủ tiền” hợp hơn “lặp 8 lần”?",
       "en": "Why is “repeat while there is not enough money” better here than “repeat 8 times”?"
      },
      "chon": [
       {
        "vi": "Vì lúc bắt đầu ta chưa biết phải lặp bao nhiêu lần.",
        "en": "Because at the start we don't know how many times to repeat."
       },
       {
        "vi": "Vì 8 không phải số nguyên.",
        "en": "Because 8 is not a whole number."
       },
       {
        "vi": "Vì máy tính không đếm được.",
        "en": "Because computers can't count."
       },
       {
        "vi": "Vì vòng lặp nào cũng chạy mãi.",
        "en": "Because every loop runs forever."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là câu lệnh lặp while: lặp khi điều kiện còn đúng.",
       "en": "That is the while loop: repeat while the condition is True."
      }
     }
    }
   ],
   "giang": [
    [
     "We don't know the number of weeks at the start.",
     "Lúc đầu ta chưa biết số tuần."
    ]
   ],
   "meo": "Có thể đổi giá giày theo đôi học sinh đang thích."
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
      "vi": "S = 0; k = 1; while k < 100: S = S + k; k = k + 7. Khi vòng lặp dừng, k bằng bao nhiêu?",
      "en": "S = 0; k = 1; while k < 100: S = S + k; k = k + 7. What is k when the loop stops?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 99.",
       "en": "A. 99."
      },
      {
       "vi": "B. 100.",
       "en": "B. 100."
      },
      {
       "vi": "C. 106.",
       "en": "C. 106."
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
   "meo": "Đáp án C: k = 99 vẫn < 100 nên lặp thêm, k thành 106 thì dừng."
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
       "vi": "Câu lệnh lặp while – trang tự học Tin 10 Bài 21 (ô Python chạy trên trình duyệt)",
       "en": "The while loop – Tin 10 Lesson 21 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai21.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô Hoạt động 1 in 750.",
      "ds": [
       {
        "vi": "Hoạt động 1: chạy, rồi thêm print(k) ở cuối để xem k khi vòng lặp dừng.",
        "en": "Activity 1: run it, then add print(k) at the end to see k when the loop stops."
       },
       {
        "vi": "Nhiệm vụ 1: chạy, rồi sửa để in từ 1 đến 20.",
        "en": "Task 1: run it, then change it to print 1 to 20."
       },
       {
        "vi": "Ô lệnh break: chạy, rồi đổi k == 5 thành k == 7.",
        "en": "The break cell: run it, then change k == 5 to k == 7."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Add one line and run it again.",
     "Thêm một dòng rồi chạy lại."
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
        "vi": "Thay đổi",
        "en": "Change"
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
         "vi": "thêm print(k)",
         "en": "add print(k)"
        },
        {
         "vi": "750, 106",
         "en": "750. 106"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "(mã gốc)",
         "en": "(original)"
        },
        {
         "vi": "1 2 3 … 100",
         "en": "1 2 3 … 100"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "k < 20",
         "en": "k < 20"
        },
        {
         "vi": "1 2 3 … 20",
         "en": "1 2 3 … 20"
        }
       ],
       [
        {
         "vi": "break",
         "en": "break"
        },
        {
         "vi": "k == 5",
         "en": "k == 5"
        },
        {
         "vi": "0 1 2 3 4 5",
         "en": "0 1 2 3 4 5"
        }
       ],
       [
        {
         "vi": "break",
         "en": "break"
        },
        {
         "vi": "k == 7",
         "en": "k == 7"
        },
        {
         "vi": "0 1 2 3 4 5 6 7",
         "en": "0 1 2 3 4 5 6 7"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The loop stops when the condition is false.",
     "Vòng lặp dừng khi điều kiện sai."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Theo dõi biến đến khi vòng lặp dừng",
    "en": "Tracing until the loop stops"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chương trình: S = 0; k = 1; while k < 20: S = S + k; k = k + 7. Điền bảng.",
      "en": "Program: S = 0; k = 1; while k < 20: S = S + k; k = k + 7. Fill in the table."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần",
        "en": "Time"
       },
       {
        "vi": "k trước khi kiểm tra",
        "en": "k before the check"
       },
       {
        "vi": "k < 20?",
        "en": "k < 20?"
       },
       {
        "vi": "S sau lần lặp",
        "en": "S after"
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
         "vi": "đúng",
         "en": "True"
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
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "đúng",
         "en": "True"
        },
        {
         "vi": "9",
         "en": "9"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "đúng",
         "en": "True"
        },
        {
         "vi": "24",
         "en": "24"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "22",
         "en": "22"
        },
        {
         "vi": "sai → dừng",
         "en": "False → stop"
        },
        {
         "vi": "24",
         "en": "24"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: điều kiện được kiểm tra trước mỗi lần lặp; khối lệnh chạy 3 lần, chương trình in 24. Trong khối lệnh phải có lệnh làm điều kiện dần sai (ở đây k tăng 7).",
      "en": "Conclusion: the condition is checked before each repetition; the body runs 3 times and the program prints 24. The body must make the condition become False (here k grows by 7)."
     }
    }
   ],
   "giang": [
    [
     "The condition is checked first, every time.",
     "Điều kiện luôn được kiểm tra trước."
    ]
   ],
   "meo": "Năng lực số: lập bảng theo dõi để dự đoán số lần lặp và tìm lỗi lặp vô hạn."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Câu lệnh lặp while",
    "en": "The while loop"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "while <điều kiện>: khối lệnh. Khi điều kiện còn đúng thì còn thực hiện khối lệnh (lùi 4 dấu cách); điều kiện sai thì thoát.",
       "en": "while <condition>: body. While the condition is True the body runs (indented 4 spaces); when it is False the loop ends."
      },
      {
       "vi": "Trong khối lệnh phải có lệnh làm thay đổi điều kiện, nếu không vòng lặp chạy mãi (lặp vô hạn). Lệnh break thoát ngay khỏi vòng lặp.",
       "en": "The body must change the condition, or the loop never ends (an infinite loop). break leaves the loop at once."
      },
      {
       "vi": "Biết trước số lần lặp thì dùng for; chưa biết, chỉ biết điều kiện dừng thì dùng while.",
       "en": "Use for when you know the number of repetitions; use while when you only know when to stop."
      }
     ]
    }
   ],
   "giang": [
    [
     "Make sure the loop can stop.",
     "Hãy chắc rằng vòng lặp dừng được."
    ]
   ],
   "lenh": [
    [
     "Read this while loop aloud in English.",
     "Đọc to vòng lặp while này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "infinite loop",
     "/ˈɪnfɪnət luːp/",
     "vòng lặp vô hạn"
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
    "vi": "Mã mẫu: để dành tiền mua giày",
    "en": "Sample code: saving for boots"
   },
   "khoi": [
    {
     "ma": {
      "vi": "tien = 0\ntuan = 0\nwhile tien < 500:\n    tien = tien + 70\n    tuan = tuan + 1\nprint(tuan, tien)",
      "en": "money = 0\nweeks = 0\nwhile money < 500:\n    money = money + 70\n    weeks = weeks + 1\nprint(weeks, money)"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 8 560 (8 tuần, có 560 nghìn đồng).",
       "en": "Output: 8 560 (8 weeks, 560 thousand dong)."
      },
      {
       "vi": "Đổi 70 thành 100 rồi chạy lại trong một ô trên trang tự học: in 5 500.",
       "en": "Change 70 to 100 and run it in a cell on the self-study page: it prints 5 500."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The loop counts the weeks for us.",
     "Vòng lặp đếm số tuần thay ta."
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
      "vi": "Yêu cầu: in các số từ 1 đến 100. Chatbot viết:",
      "en": "Task: print the numbers 1 to 100. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "k = 0\nwhile k <= 100:\n    k = k + 1\n    print(k, end=\" \")",
      "en": "k = 0\nwhile k <= 100:\n    k = k + 1\n    print(k, end=\" \")"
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
        "vi": "Khi k = 100 điều kiện k <= 100 vẫn đúng nên lặp thêm, in thừa 101.",
        "en": "When k = 100, k <= 100 is still True, so it repeats once more and prints 101."
       },
       {
        "vi": "Vòng lặp chạy mãi.",
        "en": "The loop never ends."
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
       "vi": "Sửa mã trong ô Nhiệm vụ 1 thành k <= 100 rồi chạy: số cuối là 101. Sửa lại thành k < 100. Lưu ý: nếu AI quên dòng k = k + 1 thì vòng lặp chạy mãi, không nên chạy thử mã đó.",
       "en": "Change the Task 1 cell to k <= 100 and run it: the last number is 101. Fix: k < 100. Note: if AI forgets k = k + 1 the loop never ends, so don't run that code."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the last value the loop prints.",
     "Kiểm tra số cuối cùng vòng lặp in ra."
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
      "vi": "k = 1\nwhile k < 10:\n    k = k * 2\nprint(k)",
      "en": "k = 1\nwhile k < 10:\n    k = k * 2\nprint(k)"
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
        "vi": "16",
        "en": "16"
       },
       {
        "vi": "8",
        "en": "8"
       },
       {
        "vi": "10",
        "en": "10"
       },
       {
        "vi": "1 2 4 8",
        "en": "1 2 4 8"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "k lần lượt 1, 2, 4, 8, 16; khi k = 16 thì 16 < 10 sai nên dừng và in 16.",
       "en": "k goes 1, 2, 4, 8, 16; at 16 the check 16 < 10 is False, so it stops and prints 16."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 21 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 21 practice test with solutions on Góc Lý Tin."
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
    "vi": "Vòng lặp while quanh ta",
    "en": "While loops around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: dãy 1, 4, 7, …, in số lớn nhất nhỏ hơn 100 (phải ra 97).",
       "en": "Practice 1 cell: for 1, 4, 7, …, print the largest number below 100 (it should be 97)."
      },
      {
       "vi": "Ô Luyện tập 2: đếm số từ 0 đến 99 chia hết cho 5 hoặc chia 3 dư 1 (phải ra 47).",
       "en": "Practice 2 cell: count numbers 0 to 99 divisible by 5 or leaving remainder 1 when divided by 3 (it should be 47)."
      },
      {
       "vi": "Trò chơi điện tử lặp lại vòng chơi khi người chơi còn mạng: đó là một vòng lặp while.",
       "en": "A video game keeps playing while you still have lives: that is a while loop."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nêu một việc em làm “cho đến khi …” hằng ngày.",
      "en": "Discuss: name something you do every day “until …”."
     }
    }
   ],
   "giang": [
    [
     "Keep going until the job is done.",
     "Cứ làm cho đến khi xong việc."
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
        "while loop",
        "vòng lặp while"
       ],
       [
        "condition",
        "điều kiện"
       ],
       [
        "unknown",
        "chưa biết trước"
       ],
       [
        "infinite loop",
        "vòng lặp vô hạn"
       ],
       [
        "break",
        "thoát vòng lặp"
       ],
       [
        "sequence",
        "cấu trúc tuần tự"
       ],
       [
        "branching",
        "cấu trúc rẽ nhánh"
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
       "vi": "Viết cú pháp while và đọc bằng tiếng Anh.",
       "en": "Write the while syntax and read it in English."
      },
      {
       "vi": "Khi nào dùng while thay cho for?",
       "en": "When do we use while instead of for?"
      },
      {
       "vi": "Vì sao vòng lặp sau chạy mãi: k = 1; while k > 0: k = k + 1?",
       "en": "Why does this loop never end: k = 1; while k > 0: k = k + 1?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: k luôn tăng nên k > 0 luôn đúng, điều kiện không bao giờ sai.",
      "en": "Answer to question 3: k keeps growing, so k > 0 is always True and the condition never becomes False."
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
      "vi": "Bài sau: kiểu dữ liệu danh sách. Về nhà làm hết các ô vận dụng trên trang tự học Bài 21 và đề tự luyện.",
      "en": "Next lesson: the list data type. At home, finish the application cells on the Lesson 21 self-study page and the practice test."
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
