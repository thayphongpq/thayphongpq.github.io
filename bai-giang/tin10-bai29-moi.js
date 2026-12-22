/* Bài giảng song ngữ – Bài 29. Nhận biết lỗi chương trình – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai29.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Trường hợp 1: SyntaxError ở dòng 2, dòng 1 không được thực hiện (không in Bắt đầu). Trường hợp 2: nhập 1.5 → ValueError; nhập 7 → Em đã nhập 7. Trường hợp 3: in 1 3 10 0 rồi IndexError. Trường hợp 4: range(3) cho s = 0 + 1 + 2 = 3, sửa range(1, 4) cho 6. Đoạn lệnh thứ nhất range(1, len(A) + 1): in 3 5 10 0 rồi IndexError. "101010" + 1010101 → TypeError. A = [] thì sum(A)/len(A) → ZeroDivisionError. print(5 + "2") → TypeError. Nhiệm vụ 1 với 3 4: 7 -1 0.75; với 3 0: ZeroDivisionError. Ước thực sự của 12: [1, 2, 3, 4, 6].
   Bài cũ tin10-bai29 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai29-moi",
 "tieuDe": {
  "vi": "Bài 29. Nhận biết lỗi chương trình (khung Góc Lý Tin)",
  "en": "Lesson 29. Recognising program errors (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Ba tình huống sai trong trận đấu (viết bảng hoặc chiếu) làm tình huống mở đầu.",
     "en": "Three match mistakes (on the board or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc thông báo lỗi Python bằng tiếng Anh, ô “Try it” và Worksheet 29. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “This is a … error”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading Python error messages in English, the “Try it” cells and Worksheet 29. Beginner classes: Level 1 – only the word list and the frame “This is a … error”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "syntax error",
     "am": "/ˈsɪntæks ˈerə(r)/",
     "nghia": "lỗi cú pháp",
     "cau": "A missing colon is a syntax error."
    },
    {
     "tu": "exception",
     "am": "/ɪkˈsepʃn/",
     "nghia": "ngoại lệ (lỗi khi chạy)",
     "cau": "Dividing by zero raises an exception."
    },
    {
     "tu": "logic error",
     "am": "/ˈlɒdʒɪk ˈerə(r)/",
     "nghia": "lỗi logic",
     "cau": "The program runs, but a logic error gives a wrong result."
    },
    {
     "tu": "error message",
     "am": "/ˈerə(r) ˈmesɪdʒ/",
     "nghia": "thông báo lỗi",
     "cau": "Read the last line of the error message first."
    },
    {
     "tu": "ZeroDivisionError",
     "am": "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/",
     "nghia": "lỗi chia cho 0",
     "cau": "10 / 0 gives a ZeroDivisionError."
    },
    {
     "tu": "ValueError",
     "am": "/ˈvæljuː ˈerə(r)/",
     "nghia": "lỗi giá trị",
     "cau": "int('abc') gives a ValueError."
    },
    {
     "tu": "IndexError",
     "am": "/ˈɪndeks ˈerə(r)/",
     "nghia": "lỗi chỉ số",
     "cau": "A[10] gives an IndexError when A has 5 elements."
    },
    {
     "tu": "TypeError",
     "am": "/taɪp ˈerə(r)/",
     "nghia": "lỗi kiểu dữ liệu",
     "cau": "'3' + 5 gives a TypeError."
    },
    {
     "tu": "test case",
     "am": "/test keɪs/",
     "nghia": "bộ dữ liệu kiểm thử",
     "cau": "We make test cases to find errors."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Gọi tên lỗi",
       "en": "Naming errors"
      },
      "mau": [
       "This is a syntax error because the colon is missing.",
       "This command gives a ZeroDivisionError."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc thông báo lỗi",
       "en": "Reading error messages"
      },
      "mau": [
       "The last line says IndexError: list index out of range.",
       "The error is on line 3."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân",
       "en": "Explaining causes"
      },
      "mau": [
       "The program stops because the user entered letters, not a number.",
       "The result is wrong because the loop starts at 1, not 0."
      ]
     },
     {
      "chucNang": {
       "vi": "Đề xuất cách sửa",
       "en": "Suggesting fixes"
      },
      "mau": [
       "We should check that the list is not empty.",
       "We can use try … except to catch the error."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc thông báo lỗi của Python, gọi tên loại lỗi và nêu cách sửa.",
     "en": "Students use English when they read Python error messages, name error types and suggest fixes."
    }
   },
   "c4": {
    "content": {
     "vi": "Ba loại lỗi: cú pháp, ngoại lệ (lỗi khi chạy), logic; các mã lỗi thường gặp; cách đọc thông báo lỗi; kiểm thử; try … except.",
     "en": "Three error types: syntax errors, exceptions (runtime errors), logic errors; common error codes; reading error messages; testing; try … except."
    },
    "communication": {
     "vi": "Gọi tên lỗi, đọc thông báo lỗi, giải thích nguyên nhân, đề xuất cách sửa.",
     "en": "Name errors, read error messages, explain causes, suggest fixes."
    },
    "cognition": {
     "vi": "Tìm lỗi có hệ thống: đọc dòng cuối, tìm dòng lỗi, tạo bộ kiểm thử.",
     "en": "Find errors step by step: read the last line, find the line, make test cases."
    },
    "culture": {
     "vi": "Dùng AI làm “người thử”, tự kiểm tra lại giải thích của AI.",
     "en": "Use AI as a tester and check its explanations yourself."
    }
   },
   "phieu": {
    "tomTat": [
     "Python programs have three types of errors: syntax errors, exceptions (runtime errors) and logic errors.",
     "A syntax error stops the program before it runs; Python shows SyntaxError.",
     "An exception happens while the program runs, e.g. ZeroDivisionError, ValueError, IndexError, TypeError, NameError.",
     "A logic error gives no message: the program runs but the result is wrong, so we need test cases.",
     "Read the last line of the error message first: it gives the error code and a short description."
    ],
    "viDu": {
     "de": "Find the errors in: A = [3, 5]; print(A[2]); print(sum(A) / 0).",
     "buoc": [
      "Step 1 – A has indexes 0 and 1, so A[2] gives an IndexError.",
      "Step 2 – Dividing by 0 gives a ZeroDivisionError.",
      "Step 3 – Fix: use A[1] and divide by len(A)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "int('abc') gives which error?",
      "chon": [
       "SyntaxError",
       "ValueError",
       "IndexError",
       "NameError"
      ],
      "dung": 1,
      "dap": "B. ValueError."
     },
     {
      "loai": "ghep",
      "de": "Match each error code with its cause.",
      "cap": [
       [
        "ZeroDivisionError",
        "chia cho 0"
       ],
       [
        "IndexError",
        "chỉ số vượt phạm vi"
       ],
       [
        "NameError",
        "tên chưa được định nghĩa"
       ],
       [
        "TypeError",
        "sai kiểu dữ liệu"
       ]
      ],
      "dap": "1 – chia cho 0; 2 – chỉ số vượt phạm vi; 3 – tên chưa được định nghĩa; 4 – sai kiểu dữ liệu."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A logic error always shows an error message.",
        "dung": false
       },
       {
        "en": "A missing colon after if is a syntax error.",
        "dung": true
       },
       {
        "en": "sum(A)/len(A) can give a ZeroDivisionError if A is empty.",
        "dung": true
       },
       {
        "en": "try … except can catch exceptions.",
        "dung": true
       }
      ],
      "dap": "F – T – T – T."
     },
     {
      "loai": "dien",
      "de": "When we read an error message, we read the ______ line first.",
      "dap": "last."
     },
     {
      "loai": "giaiThich",
      "de": "Explain the difference between an exception and a logic error. Write in English.",
      "dap": "Example: An exception stops the program and shows an error message. A logic error gives no message, but the result is wrong."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 29 (Nhận biết lỗi chương trình). Bài này soạn mới, không có PowerPoint gốc."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được ba loại lỗi.",
      "en": "Tells the three error types apart."
     },
     {
      "vi": "Đọc được thông báo lỗi; gọi đúng mã lỗi thường gặp.",
      "en": "Reads error messages; names common error codes."
     },
     {
      "vi": "Tạo được bộ kiểm thử; sửa được lỗi đơn giản.",
      "en": "Makes test cases; fixes simple errors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: syntax error, exception, logic error, error message, test case.",
      "en": "Uses the key words correctly: syntax error, exception, logic error, error message, test case."
     },
     {
      "vi": "Giải thích lỗi bằng “This is a … because …”.",
      "en": "Explains errors with “This is a … because …”."
     }
    ],
    "exit": [
     {
      "vi": "Gọi tên lỗi của lệnh print(10/0) bằng tiếng Anh.",
      "en": "Name the error of print(10/0) in English."
     },
     {
      "vi": "Viết một câu nói vì sao lỗi logic khó tìm.",
      "en": "Write one sentence about why logic errors are hard to find."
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
     "vi": "So sánh ba kiểu sai trong trận đấu với ba loại lỗi; dự đoán dòng 1 có chạy không.",
     "en": "Compare three match mistakes with three kinds of error; predict whether line 1 runs."
    },
    "noiDung": {
     "vi": "Bảng so sánh; câu dự đoán.",
     "en": "Comparison table; prediction question."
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
     "vi": "Chạy trường hợp 1 đến 4; đổi dữ liệu vào; sửa lỗi.",
     "en": "Run cases 1 to 4; change the input; fix the errors."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai29.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai29.html; output table."
    },
    "sanPham": {
     "vi": "Bảng chương trình – thông báo lỗi.",
     "en": "A program–error message table."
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
     "vi": "Chạy ô các mã lỗi, xếp từng lỗi vào loại cú pháp, ngoại lệ hay lôgic.",
     "en": "Run the error codes cell and sort each error into syntax, exception or logic."
    },
    "noiDung": {
     "vi": "Ô mã lỗi, bảng phân loại.",
     "en": "Error codes cell, sorting table."
    },
    "sanPham": {
     "vi": "Bảng phân loại hoàn chỉnh.",
     "en": "A completed sorting table."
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
     "vi": "Kiến thức: nhận biết lỗi chương trình",
     "en": "Explain: recognising program errors"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ba loại lỗi, cách phát hiện song ngữ; đọc mã mẫu có lỗi chỉ số.",
     "en": "State the three kinds of error and how to find them in both languages; read sample code with an index error."
    },
    "noiDung": {
     "vi": "Cú pháp: báo trước khi chạy; ngoại lệ: dừng tại dòng lỗi, có mã lỗi; lôgic: không báo, kết quả sai, phát hiện bằng kiểm thử.",
     "en": "Syntax: reported before running; exception: stops at the faulty line with an error code; logic: no message, wrong result, found by testing."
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
     "vi": "Phản biện mã tính trung bình do AI viết chưa xét danh sách rỗng.",
     "en": "Question AI average code that doesn't handle an empty list."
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
     "vi": "Luyện tập nhận dạng lỗi, làm Vận dụng 1, 2; củng cố từ vựng.",
     "en": "Practise naming errors and do Applications 1 and 2; review vocabulary."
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
    "vi": "Bài 29. Nhận biết lỗi chương trình",
    "en": "Lesson 29. Recognising program errors"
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
      "vi": "Ba kiểu sai trong một trận đấu → chạy các chương trình lỗi trên trang tự học → phân loại mã lỗi → phản biện mã AI tính trung bình bị chia cho 0",
      "en": "Three kinds of mistake in a match → run faulty programs on the self-study page → sort the error codes → question AI average code that divides by zero"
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
     "Good morning, class. In a match you can break a rule, get stuck in a situation, or play fairly but write down the wrong score. Programs make the same three kinds of mistake.",
     "Chào cả lớp. Trong trận đấu, có thể phạm luật, gặp tình huống không xử lí được, hoặc đá đúng luật nhưng ghi nhầm tỉ số. Chương trình cũng có ba kiểu lỗi như vậy."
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
     "syntax error",
     "/ˈsɪntæks ˈerə(r)/",
     "lỗi cú pháp"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai29.html (ô Python chạy trên trình duyệt bằng Pyodide; SyntaxError, ValueError, IndexError, lỗi lôgic, ZeroDivisionError, NameError, TypeError, IndentationError; tổng hiệu thương; nhập danh sách; trung bình danh sách rỗng; ước thực sự; tự tạo NameError). Bài cũ (tin10-bai29) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** ba loại lỗi: lỗi cú pháp, lỗi ngoại lệ khi chạy và lỗi lôgic; các mã lỗi thường gặp.",
       "en": "**Recognise** three kinds of error: syntax errors, runtime exceptions and logic errors; common error codes."
      },
      {
       "vi": "**Chạy chương trình lỗi trên trang tự học**, đọc thông báo lỗi và sửa.",
       "en": "**Run faulty programs on the self-study page**, read the error message and fix it."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một thông báo lỗi của Python.",
       "en": "**Read and explain a Python error message in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: tìm dữ liệu làm chương trình gặp lỗi.",
       "en": "**Judge code written by AI**: find the data that makes the program fail."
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
         "vi": "Tình huống ba kiểu sai trong trận đấu; dự đoán",
         "en": "Three kinds of mistake in a match; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy chương trình lỗi trên trang tự học",
         "en": "Run faulty programs on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng phân loại mã lỗi",
         "en": "A table sorting the error codes"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Ba loại lỗi song ngữ",
         "en": "The three kinds of error in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã tính trung bình của AI",
         "en": "Fix the AI average code"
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
         "vi": "syntax error",
         "en": "syntax error"
        },
        {
         "vi": "/ˈsɪntæks ˈerə(r)/",
         "en": "/ˈsɪntæks ˈerə(r)/"
        },
        {
         "vi": "lỗi cú pháp",
         "en": "lỗi cú pháp"
        }
       ],
       [
        {
         "vi": "exception",
         "en": "exception"
        },
        {
         "vi": "/ɪkˈsepʃn/",
         "en": "/ɪkˈsepʃn/"
        },
        {
         "vi": "ngoại lệ (lỗi khi chạy)",
         "en": "ngoại lệ (lỗi khi chạy)"
        }
       ],
       [
        {
         "vi": "logic error",
         "en": "logic error"
        },
        {
         "vi": "/ˈlɒdʒɪk ˈerə(r)/",
         "en": "/ˈlɒdʒɪk ˈerə(r)/"
        },
        {
         "vi": "lỗi logic",
         "en": "lỗi logic"
        }
       ],
       [
        {
         "vi": "error message",
         "en": "error message"
        },
        {
         "vi": "/ˈerə(r) ˈmesɪdʒ/",
         "en": "/ˈerə(r) ˈmesɪdʒ/"
        },
        {
         "vi": "thông báo lỗi",
         "en": "thông báo lỗi"
        }
       ],
       [
        {
         "vi": "ZeroDivisionError",
         "en": "ZeroDivisionError"
        },
        {
         "vi": "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/",
         "en": "/ˈzɪərəʊ dɪˈvɪʒn ˈerə(r)/"
        },
        {
         "vi": "lỗi chia cho 0",
         "en": "lỗi chia cho 0"
        }
       ],
       [
        {
         "vi": "ValueError",
         "en": "ValueError"
        },
        {
         "vi": "/ˈvæljuː ˈerə(r)/",
         "en": "/ˈvæljuː ˈerə(r)/"
        },
        {
         "vi": "lỗi giá trị",
         "en": "lỗi giá trị"
        }
       ],
       [
        {
         "vi": "IndexError",
         "en": "IndexError"
        },
        {
         "vi": "/ˈɪndeks ˈerə(r)/",
         "en": "/ˈɪndeks ˈerə(r)/"
        },
        {
         "vi": "lỗi chỉ số",
         "en": "lỗi chỉ số"
        }
       ],
       [
        {
         "vi": "TypeError",
         "en": "TypeError"
        },
        {
         "vi": "/taɪp ˈerə(r)/",
         "en": "/taɪp ˈerə(r)/"
        },
        {
         "vi": "lỗi kiểu dữ liệu",
         "en": "lỗi kiểu dữ liệu"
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
     "syntax error",
     "/ˈsɪntæks ˈerə(r)/",
     "lỗi cú pháp"
    ],
    [
     "exception",
     "/ɪkˈsepʃn/",
     "ngoại lệ (lỗi khi chạy)"
    ],
    [
     "logic error",
     "/ˈlɒdʒɪk ˈerə(r)/",
     "lỗi logic"
    ],
    [
     "error message",
     "/ˈerə(r) ˈmesɪdʒ/",
     "thông báo lỗi"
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
    "vi": "Tình huống: ba kiểu sai trong trận đấu",
    "en": "Problem: three kinds of mistake in a match"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trong một trận bóng có thể gặp ba kiểu sai rất khác nhau. Chương trình máy tính cũng vậy.",
      "en": "A football match can go wrong in three very different ways. So can a computer program."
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
        "vi": "Trong chương trình",
        "en": "In a program"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đội ra sân thiếu người, trọng tài không cho bắt đầu",
         "en": "A team turns up short of players, so the referee won't start"
        },
        {
         "vi": "Lỗi cú pháp: viết sai quy tắc, chương trình không chạy",
         "en": "Syntax error: the rules are broken, the program doesn't run"
        }
       ],
       [
        {
         "vi": "Đang đá thì mất điện, trận đấu dừng giữa chừng",
         "en": "The power cuts out mid-match and play stops"
        },
        {
         "vi": "Lỗi ngoại lệ: đang chạy thì gặp tình huống không làm được, dừng lại",
         "en": "Runtime exception: something impossible happens while running, and it stops"
        }
       ],
       [
        {
         "vi": "Đá đúng luật nhưng ghi nhầm tỉ số",
         "en": "Fair play, but the score is written down wrong"
        },
        {
         "vi": "Lỗi lôgic: chạy hết nhưng kết quả sai",
         "en": "Logic error: it runs to the end but the result is wrong"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Loại lỗi nào khó phát hiện nhất?",
       "en": "Which kind of error is hardest to find?"
      },
      "chon": [
       {
        "vi": "Lỗi lôgic, vì máy không báo gì.",
        "en": "Logic errors, because the computer says nothing."
       },
       {
        "vi": "Lỗi cú pháp.",
        "en": "Syntax errors."
       },
       {
        "vi": "Lỗi mất điện.",
        "en": "Power cuts."
       },
       {
        "vi": "Không có loại nào.",
        "en": "None of them."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học cách nhận biết và sửa từng loại lỗi.",
       "en": "This lesson is about recognising and fixing each kind of error."
      }
     }
    }
   ],
   "giang": [
    [
     "Every programmer makes mistakes.",
     "Lập trình viên nào cũng mắc lỗi."
    ]
   ],
   "meo": "Nhấn mạnh: gặp lỗi là bình thường, quan trọng là đọc được thông báo lỗi."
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
      "vi": "Chương trình 2 dòng: print(\"Bắt đầu\") rồi while True print(\"Hello\") (thiếu dấu hai chấm). Khi chạy, dòng 1 có in Bắt đầu không?",
      "en": "A 2-line program: print(\"Bắt đầu\") then while True print(\"Hello\") (missing colon). When it runs, does line 1 print Bắt đầu?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Có, rồi mới báo lỗi ở dòng 2.",
       "en": "A. Yes, then it reports an error on line 2."
      },
      {
       "vi": "B. Không, báo lỗi ngay, không dòng nào chạy.",
       "en": "B. No, it reports the error at once and no line runs."
      },
      {
       "vi": "C. In Hello mãi mãi.",
       "en": "C. It prints Hello forever."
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
   "meo": "Đáp án B: Python kiểm tra cú pháp cả chương trình trước khi chạy."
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
       "vi": "Nhận biết lỗi chương trình – trang tự học Tin 10 Bài 29 (ô Python chạy trên trình duyệt)",
       "en": "Recognising program errors – Tin 10 Lesson 29 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai29.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; trường hợp 1 báo SyntaxError ở dòng 2.",
      "ds": [
       {
        "vi": "Trường hợp 1 và 2: chạy, đọc mã lỗi; ở trường hợp 2 đổi 1.5 thành 7 rồi chạy lại.",
        "en": "Cases 1 and 2: run them and read the error codes; in case 2 change 1.5 to 7 and run again."
       },
       {
        "vi": "Trường hợp 3: chạy, xem chương trình in được những số nào trước khi dừng.",
        "en": "Case 3: run it and see which numbers it prints before it stops."
       },
       {
        "vi": "Trường hợp 4: chạy, so với 1 + 2 + 3 = 6, rồi sửa cho đúng.",
        "en": "Case 4: run it, compare with 1 + 2 + 3 = 6, then fix it."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the last line of the error message.",
     "Đọc dòng cuối của thông báo lỗi."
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
        "vi": "Trường hợp",
        "en": "Case"
       },
       {
        "vi": "Thông báo / kết quả",
        "en": "Message / output"
       },
       {
        "vi": "Dòng nào đã chạy?",
        "en": "Which lines ran?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "SyntaxError",
         "en": "SyntaxError"
        },
        {
         "vi": "không dòng nào",
         "en": "none"
        }
       ],
       [
        {
         "vi": "2, nhập 1.5",
         "en": "2, input 1.5"
        },
        {
         "vi": "ValueError",
         "en": "ValueError"
        },
        {
         "vi": "dừng ở dòng 1",
         "en": "stopped at line 1"
        }
       ],
       [
        {
         "vi": "2, nhập 7",
         "en": "2, input 7"
        },
        {
         "vi": "Em đã nhập 7",
         "en": "Em đã nhập 7"
        },
        {
         "vi": "cả hai dòng",
         "en": "both lines"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1 3 10 0 rồi IndexError",
         "en": "1 3 10 0, then IndexError"
        },
        {
         "vi": "4 lần lặp đầu",
         "en": "the first 4 loops"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "3 (không báo lỗi)",
         "en": "3 (no error message)"
        },
        {
         "vi": "chạy hết",
         "en": "all of it"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Some errors stop the program halfway.",
     "Có lỗi làm chương trình dừng giữa chừng."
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
    "vi": "Phân loại các mã lỗi",
    "en": "Sorting the error codes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chạy ô các mã lỗi, lần lượt bỏ dấu # ở từng dòng. Xếp từng lỗi vào đúng loại.",
      "en": "Run the error codes cell, removing the # from one line at a time. Put each error in the right kind."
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
        "vi": "Mã lỗi",
        "en": "Error code"
       },
       {
        "vi": "Loại",
        "en": "Kind"
       }
      ],
      "hang": [
       [
        {
         "vi": "while True print(\"Hello\")",
         "en": "while True print(\"Hello\")"
        },
        {
         "vi": "SyntaxError",
         "en": "SyntaxError"
        },
        {
         "vi": "cú pháp",
         "en": "syntax"
        }
       ],
       [
        {
         "vi": "for i in range(3): / print(i) (không lùi)",
         "en": "for i in range(3): / print(i) (không lùi)"
        },
        {
         "vi": "IndentationError",
         "en": "IndentationError"
        },
        {
         "vi": "cú pháp",
         "en": "syntax"
        }
       ],
       [
        {
         "vi": "print(10 / 0)",
         "en": "print(10 / 0)"
        },
        {
         "vi": "ZeroDivisionError",
         "en": "ZeroDivisionError"
        },
        {
         "vi": "ngoại lệ",
         "en": "exception"
        }
       ],
       [
        {
         "vi": "print(A[3]) với A = [1, 3, 5]",
         "en": "print(A[3]) với A = [1. 3. 5]"
        },
        {
         "vi": "IndexError",
         "en": "IndexError"
        },
        {
         "vi": "ngoại lệ",
         "en": "exception"
        }
       ],
       [
        {
         "vi": "print(5 + \"2\")",
         "en": "print(5 + \"2\")"
        },
        {
         "vi": "TypeError",
         "en": "TypeError"
        },
        {
         "vi": "ngoại lệ",
         "en": "exception"
        }
       ],
       [
        {
         "vi": "int(\"1.55\")",
         "en": "int(\"1.55\")"
        },
        {
         "vi": "ValueError",
         "en": "ValueError"
        },
        {
         "vi": "ngoại lệ",
         "en": "exception"
        }
       ],
       [
        {
         "vi": "range(3) để tính 1 + 2 + 3",
         "en": "range(3) để tính 1 + 2 + 3"
        },
        {
         "vi": "không có",
         "en": "none"
        },
        {
         "vi": "lôgic",
         "en": "logic"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: lỗi cú pháp được báo trước khi chạy; lỗi ngoại lệ có mã lỗi và số dòng; lỗi lôgic phải tự phát hiện bằng cách so kết quả với đáp số đã biết.",
      "en": "Conclusion: syntax errors are reported before running; exceptions come with an error code and a line number; logic errors must be found by comparing the output with a known answer."
     }
    }
   ],
   "giang": [
    [
     "The error code tells you what went wrong.",
     "Mã lỗi cho biết sai ở đâu."
    ]
   ],
   "meo": "Năng lực số: đọc thông báo lỗi bằng tiếng Anh, tự gỡ lỗi chương trình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ba loại lỗi chương trình",
    "en": "Three kinds of program error"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lỗi cú pháp (SyntaxError, IndentationError): viết sai quy tắc của Python; được báo trước khi chạy, không lệnh nào được thực hiện.",
       "en": "Syntax errors (SyntaxError, IndentationError): Python's rules are broken; they are reported before running and no line is carried out."
      },
      {
       "vi": "Lỗi ngoại lệ khi chạy (ValueError, IndexError, ZeroDivisionError, NameError, TypeError…): chương trình chạy đến dòng lỗi thì dừng và báo mã lỗi.",
       "en": "Runtime exceptions (ValueError, IndexError, ZeroDivisionError, NameError, TypeError…): the program runs until the faulty line, then stops and shows an error code."
      },
      {
       "vi": "Lỗi lôgic: chương trình chạy hết, không báo lỗi nhưng kết quả sai; phát hiện bằng kiểm thử với các bộ dữ liệu đã biết đáp số.",
       "en": "Logic errors: the program runs to the end with no message, but the result is wrong; find them by testing with data whose answer you know."
      }
     ]
    }
   ],
   "giang": [
    [
     "No error message does not mean no mistake.",
     "Không báo lỗi chưa chắc đã đúng."
    ]
   ],
   "lenh": [
    [
     "Read this error message aloud in English.",
     "Đọc to thông báo lỗi này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "error message",
     "/ˈerə ˈmesɪdʒ/",
     "thông báo lỗi"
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
    "vi": "Mã mẫu: lỗi chỉ số và cách sửa",
    "en": "Sample code: an index error and its fix"
   },
   "khoi": [
    {
     "ma": {
      "vi": "A = [1, 3, 5, 10, 0]\nfor k in range(1, len(A) + 1):\n    print(A[k])",
      "en": "A = [1, 3, 5, 10, 0]\nfor k in range(1, len(A) + 1):\n    print(A[k])"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: in 3, 5, 10, 0 rồi báo IndexError khi k = 5; số 1 ở A[0] bị bỏ qua.",
       "en": "Output: 3, 5, 10, 0, then IndexError when k = 5; the 1 at A[0] is skipped."
      },
      {
       "vi": "Sửa: for k in range(len(A)). Chạy thử ở ô Đoạn lệnh thứ nhất trên trang tự học.",
       "en": "Fix: for k in range(len(A)). Try it in the First code fragment cell on the self-study page."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Valid indexes go from zero to length minus one.",
     "Chỉ số hợp lệ từ 0 đến độ dài trừ một."
    ]
   ],
   "meo": "Mã viết thành khối nhiều dòng, lùi đầu dòng đúng như khi gõ vào ô Python. Đoạn này có hai lỗi: bỏ sót A[0] (lôgic) và vượt chỉ số (ngoại lệ)."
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
      "vi": "Yêu cầu: tính trung bình các số trong danh sách A. Chatbot viết:",
      "en": "Task: work out the average of list A. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "gttb = sum(A) / len(A)\nprint(gttb)",
      "en": "gttb = sum(A) / len(A)\nprint(gttb)"
     }
    },
    {
     "p": {
      "vi": "Với A = [4, 5, 6] in 5.0.",
      "en": "With A = [4, 5, 6] it prints 5.0."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với dữ liệu nào mã này gặp lỗi?",
       "en": "With what data does this code fail?"
      },
      "chon": [
       {
        "vi": "A = [] (danh sách rỗng): len(A) = 0 nên báo ZeroDivisionError.",
        "en": "A = [] (an empty list): len(A) = 0, so it raises ZeroDivisionError."
       },
       {
        "vi": "A có số âm.",
        "en": "A contains negative numbers."
       },
       {
        "vi": "A có số thập phân.",
        "en": "A contains decimals."
       },
       {
        "vi": "Không bao giờ lỗi.",
        "en": "It never fails."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy ô Luyện tập 2 trên trang để thấy lỗi. Sửa: if len(A) > 0: gttb = sum(A) / len(A), else: báo danh sách rỗng.",
       "en": "Run the Practice 2 cell on the page to see the error. Fix: if len(A) > 0: gttb = sum(A) / len(A), else: say the list is empty."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the empty case too.",
     "Thử cả trường hợp rỗng."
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
       "vi": "Lệnh print(5 + \"2\") báo lỗi gì?",
       "en": "What error does print(5 + \"2\") give?"
      },
      "chon": [
       {
        "vi": "TypeError",
        "en": "TypeError"
       },
       {
        "vi": "SyntaxError",
        "en": "SyntaxError"
       },
       {
        "vi": "ValueError",
        "en": "ValueError"
       },
       {
        "vi": "NameError",
        "en": "NameError"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không cộng được số với xâu: sai kiểu dữ liệu, nên là TypeError (lỗi ngoại lệ khi chạy).",
       "en": "You can't add a number to a string: the types are wrong, so it is a TypeError (a runtime exception)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 29 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 29 practice test with solutions on Góc Lý Tin."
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
    "vi": "Gỡ lỗi như lập trình viên",
    "en": "Debugging like a programmer"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Nhiệm vụ 1: nhập 3 4 (ra 7 -1 0.75), rồi nhập 3 0: lỗi gì? Sửa bằng if.",
       "en": "Task 1 cell: enter 3 4 (giving 7 -1 0.75), then 3 0: what error? Fix it with if."
      },
      {
       "vi": "Ô Vận dụng 1: in các ước thực sự của n (12 → [1, 2, 3, 4, 6]), thử cả n = 1.",
       "en": "Application 1 cell: print the proper divisors of n (12 → [1, 2, 3, 4, 6]); try n = 1 too."
      },
      {
       "vi": "Ô Vận dụng 2: tự viết một chương trình nhỏ sinh lỗi NameError.",
       "en": "Application 2 cell: write a short program that causes a NameError."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi gặp lỗi, em làm theo những bước nào?",
      "en": "Discuss: what steps do you follow when you meet an error?"
     }
    }
   ],
   "giang": [
    [
     "Read, think, fix, test again.",
     "Đọc, nghĩ, sửa, chạy thử lại."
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
        "syntax error",
        "lỗi cú pháp"
       ],
       [
        "exception",
        "ngoại lệ (lỗi khi chạy)"
       ],
       [
        "logic error",
        "lỗi logic"
       ],
       [
        "error message",
        "thông báo lỗi"
       ],
       [
        "ZeroDivisionError",
        "lỗi chia cho 0"
       ],
       [
        "ValueError",
        "lỗi giá trị"
       ],
       [
        "IndexError",
        "lỗi chỉ số"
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
       "vi": "Kể tên ba loại lỗi chương trình.",
       "en": "Name the three kinds of program error."
      },
      {
       "vi": "int(\"abc\") báo lỗi gì?",
       "en": "What error does int(\"abc\") give?"
      },
      {
       "vi": "Vì sao lỗi lôgic khó phát hiện?",
       "en": "Why are logic errors hard to find?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: ValueError. Câu 3: máy không báo gì, chỉ kết quả sai.",
      "en": "Answer to question 2: ValueError. Question 3: the computer says nothing; only the result is wrong."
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
      "vi": "Bài sau: kiểm thử và gỡ lỗi chương trình. Về nhà làm hết các ô trên trang tự học Bài 29 và đề tự luyện.",
      "en": "Next lesson: testing and debugging. At home, finish the cells on the Lesson 29 self-study page and the practice test."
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
