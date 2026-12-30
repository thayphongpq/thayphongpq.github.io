/* Bài giảng song ngữ – Bài 23. Một số lệnh làm việc với dữ liệu danh sách – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai23.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: [1, 2, 3], insert(1, 9) → [1, 9, 2, 3]. Đội hình [1, 4, 9, 10], remove(9), insert(2, 18) → [1, 4, 18, 10], 18 in doi → True. Nhiệm vụ 1 nhập An, Bình, Chi in Chi, Bình, An. Nhiệm vụ 2: [0, 1, 5, 9, 55]. Nhiệm vụ 3: mẫu ở vị trí 3; với A = [0, 1, 2, 3] ở vị trí 1. Mã AI luôn tăng i → [0, 1, -10, 5, 9, 55] (sót -10). [5, 3, 5, 1], remove(5) → [3, 5, 1]. Luyện tập 1a: [1, 1, 2, 2, 3, 4, 5, 5]. Luyện tập 2: [1, 2, 5, 6]. Vận dụng 1 n = 5: [0, 2, 4, 6, 8]. Vận dụng 2 n = 10: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34].
   Bài cũ tin10-bai23 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai23-moi",
 "tieuDe": {
  "vi": "Bài 23. Một số lệnh làm việc với dữ liệu danh sách (khung Góc Lý Tin)",
  "en": "Lesson 23. Some commands for working with lists (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng đội hình và danh sách thay người (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A team sheet and substitutions (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, bảng tóm tắt lệnh danh sách bằng tiếng Anh, ô “Try it” và Worksheet 23. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the English summary table of list commands, the “Try it” cells and Worksheet 23. Beginner classes: Level 1 – only the word list and the command names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "in operator",
     "am": "/ɪn ˈɒpəreɪtə(r)/",
     "nghia": "toán tử in",
     "cau": "5 in A is True if 5 is an element of A."
    },
    {
     "tu": "insert",
     "am": "/ɪnˈsɜːt/",
     "nghia": "chèn",
     "cau": "A.insert(0, x) inserts x at the front."
    },
    {
     "tu": "remove",
     "am": "/rɪˈmuːv/",
     "nghia": "xoá (theo giá trị)",
     "cau": "A.remove(3) removes the first 3 in A."
    },
    {
     "tu": "clear",
     "am": "/klɪə(r)/",
     "nghia": "xoá hết",
     "cau": "A.clear() makes A an empty list."
    },
    {
     "tu": "position",
     "am": "/pəˈzɪʃn/",
     "nghia": "vị trí",
     "cau": "Insert the new name at position 2."
    },
    {
     "tu": "reverse order",
     "am": "/rɪˈvɜːs ˈɔːdə(r)/",
     "nghia": "thứ tự ngược",
     "cau": "Print the class list in reverse order."
    },
    {
     "tu": "pattern",
     "am": "/ˈpætn/",
     "nghia": "mẫu (dãy cần tìm)",
     "cau": "Find the pattern 1, 2, 3 in the list."
    },
    {
     "tu": "consecutive",
     "am": "/kənˈsekjətɪv/",
     "nghia": "liên tiếp",
     "cau": "The three numbers must be consecutive."
    },
    {
     "tu": "sequence",
     "am": "/ˈsiːkwəns/",
     "nghia": "dãy số",
     "cau": "1, 1, 2, 3, 5, 8 is the Fibonacci sequence."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả lệnh",
       "en": "Describing commands"
      },
      "mau": [
       "insert() adds an element at a given position.",
       "remove() deletes the first element with that value."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra phần tử",
       "en": "Checking elements"
      },
      "mau": [
       "Is 7 in the list? 7 in A gives True.",
       "The name is not in the list, so the program prints Not found."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai cách duyệt",
       "en": "Comparing traversals"
      },
      "mau": [
       "for x in A gives each value; for i in range(len(A)) gives each index.",
       "Use indexes when you need the position."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "remove() shows a ValueError because the value is not in the list.",
       "Deleting while traversing can skip elements."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc bảng tóm tắt lệnh, khi giải thích sự khác nhau giữa hai cách duyệt và khi mô tả thuật toán tìm mẫu, xoá phần tử âm.",
     "en": "Students use English when they read the command summary table, explain the two ways to traverse and describe algorithms for finding a pattern and deleting negative elements."
    }
   },
   "c4": {
    "content": {
     "vi": "Toán tử in; duyệt for … in; lệnh append, insert, remove, clear, del; in ngược danh sách lớp; xoá phần tử âm; tìm mẫu 1, 2, 3; chèn, xoá phần tử giữa; số chẵn, dãy Fibonacci.",
     "en": "The in operator; for … in traversal; append, insert, remove, clear, del; printing a class list in reverse; deleting negative elements; finding the pattern 1, 2, 3; inserting and deleting middle elements; even numbers and the Fibonacci sequence."
    },
    "communication": {
     "vi": "Mô tả lệnh, kiểm tra phần tử, so sánh cách duyệt, giải thích lỗi.",
     "en": "Describe commands, check elements, compare traversals, explain errors."
    },
    "cognition": {
     "vi": "Chọn lệnh phù hợp; phát hiện lỗi khi xoá trong lúc duyệt; tìm quy luật dãy.",
     "en": "Choose suitable commands; spot bugs when deleting while traversing; find sequence rules."
    },
    "culture": {
     "vi": "Quản lí danh sách lớp; không đưa thông tin cá nhân lên AI.",
     "en": "Manage class lists; never give personal information to AI."
    }
   },
   "phieu": {
    "tomTat": [
     "x in A checks whether x is an element of A (True or False).",
     "for x in A: visits each value of A; for i in range(len(A)): visits each index.",
     "List commands: A.append(x) adds to the end; A.insert(k, x) inserts at index k; A.remove(x) removes the first x; A.clear() deletes all; del A[k] deletes by index.",
     "Be careful when deleting while traversing: build a new list or traverse from the end.",
     "Lists help solve problems such as reversing a list, finding a pattern and making sequences (even numbers, Fibonacci)."
    ],
    "viDu": {
     "de": "Make a list of the first n Fibonacci numbers.",
     "buoc": [
      "Step 1 – n = int(input(\"n = \")); F = [1, 1]",
      "Step 2 – while len(F) < n: F.append(F[-1] + F[-2])",
      "Step 3 – print(F). Test n = 8 → [1, 1, 2, 3, 5, 8, 13, 21]."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A = [5, 7, 9]. After A.insert(1, 6), A is …",
      "chon": [
       "[6, 5, 7, 9]",
       "[5, 6, 7, 9]",
       "[5, 7, 6, 9]",
       "[5, 7, 9, 6]"
      ],
      "dung": 1,
      "dap": "B. [5, 6, 7, 9]."
     },
     {
      "loai": "ghep",
      "de": "Match each command with what it does.",
      "cap": [
       [
        "append(x)",
        "thêm x vào cuối"
       ],
       [
        "insert(k, x)",
        "chèn x vào vị trí k"
       ],
       [
        "remove(x)",
        "xoá phần tử x đầu tiên"
       ],
       [
        "clear()",
        "xoá hết danh sách"
       ]
      ],
      "dap": "1 – thêm vào cuối; 2 – chèn vào vị trí k; 3 – xoá x đầu tiên; 4 – xoá hết."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "3 in [1, 2, 3] gives True.",
        "dung": true
       },
       {
        "en": "remove(x) deletes every x in the list.",
        "dung": false
       },
       {
        "en": "for x in A gives the values of A, not the indexes.",
        "dung": true
       },
       {
        "en": "A.clear() deletes the variable A.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blank to print the list A in reverse order: for i in range(len(A) − 1, ______, −1): print(A[i])",
      "dap": "−1."
     },
     {
      "loai": "giaiThich",
      "de": "Why is it risky to delete elements from a list while traversing it with indexes? Explain in English.",
      "dap": "Example: When we delete an element, the next elements move one place to the left. So the loop can skip an element or go out of range."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 23 (Một số lệnh làm việc với dữ liệu danh sách)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng được toán tử in và hai cách duyệt danh sách.",
      "en": "Uses the in operator and both ways of traversing."
     },
     {
      "vi": "Dùng đúng append, insert, remove, clear, del.",
      "en": "Uses append, insert, remove, clear and del correctly."
     },
     {
      "vi": "Giải được bài in ngược, xoá phần tử âm, tìm mẫu, dãy Fibonacci.",
      "en": "Solves reversing, deleting negatives, finding patterns and Fibonacci problems."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: insert, remove, clear, position, reverse order, pattern.",
      "en": "Uses the key words correctly: insert, remove, clear, position, reverse order, pattern."
     },
     {
      "vi": "Mô tả được tác dụng của một lệnh bằng câu tiếng Anh.",
      "en": "Describes what a command does in an English sentence."
     }
    ],
    "exit": [
     {
      "vi": "A = [1, 2, 3]. Viết A sau A.remove(2) và A.append(4).",
      "en": "A = [1, 2, 3]. Write A after A.remove(2) and A.append(4)."
     },
     {
      "vi": "Nêu sự khác nhau giữa remove(x) và del A[k].",
      "en": "Give the difference between remove(x) and del A[k]."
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
     "vi": "Đặt tình huống thay người; dự đoán kết quả insert.",
     "en": "Set the substitution problem; predict the result of insert."
    },
    "noiDung": {
     "vi": "Đội hình; câu dự đoán.",
     "en": "Team sheet; prediction question."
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
     "vi": "Chạy Nhiệm vụ 1, 2, 3; đổi dữ liệu và chạy lại.",
     "en": "Run Tasks 1, 2 and 3; change the data and run again."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai23.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai23.html; output table."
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
     "vi": "Theo dõi i và danh sách khi xoá số âm; giải thích vì sao không tăng i sau khi xoá.",
     "en": "Trace i and the list while deleting negatives; explain why i does not grow after a delete."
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
     "vi": "Kiến thức: các lệnh làm việc với danh sách",
     "en": "Explain: list commands"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các lệnh insert, remove, clear, in song ngữ; đọc mã mẫu.",
     "en": "State insert, remove, clear and “in” in both languages; read sample code."
    },
    "noiDung": {
     "vi": "A.insert(k, x); A.remove(x); A.clear(); x in A; for x in A.",
     "en": "A.insert(k, x); A.remove(x); A.clear(); x in A; for x in A."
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
     "vi": "Phản biện mã xoá số âm do AI viết luôn tăng i.",
     "en": "Question AI delete-negatives code that always increases i."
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
     "vi": "Luyện tập đọc mã, làm Luyện tập 1, 2 và Vận dụng 1, 2; củng cố từ vựng.",
     "en": "Practise reading code and do Practice 1, 2 and Applications 1, 2; review vocabulary."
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
    "vi": "Bài 23. Một số lệnh làm việc với dữ liệu danh sách",
    "en": "Lesson 23. Some commands for working with lists"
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
      "vi": "Thay người trong trận bóng → chạy và sửa mã insert, remove trên trang tự học → theo dõi chỉ số khi xoá phần tử → phản biện mã AI xoá sót số âm",
      "en": "Substitutions in a football match → run and edit insert and remove code on the self-study page → trace the index while deleting → question AI code that misses a negative number"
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
     "Good morning, class. Number nine is tired, and number eighteen comes on. How do we change the team list in Python?",
     "Chào cả lớp. Số 9 mệt, số 18 vào sân. Ta sửa danh sách đội hình trong Python thế nào?"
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
     "in operator",
     "/ɪn ˈɒpəreɪtə(r)/",
     "toán tử in"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai23.html (ô Python chạy trên trình duyệt bằng Pyodide; in ngược danh sách bằng insert, xoá số âm bằng remove, tìm mẫu 1, 2, 3; chèn, xoá giữa; số chẵn, Fibonacci). Bài cũ (tin10-bai23) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các lệnh insert(), remove(), clear() và toán tử in với danh sách.",
       "en": "**Recognise** insert(), remove(), clear() and the in operator for lists."
      },
      {
       "vi": "**Chạy, sửa chương trình thêm, xoá phần tử trên trang tự học** và theo dõi chỉ số khi danh sách thay đổi.",
       "en": "**Run and edit programs that add and delete elements on the self-study page** and trace the index as the list changes."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã sửa danh sách.",
       "en": "**Read and explain list-editing code in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện lỗi bỏ sót phần tử khi xoá trong vòng lặp.",
       "en": "**Judge code written by AI**: spot an element skipped while deleting in a loop."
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
         "vi": "Tình huống thay người; dự đoán insert",
         "en": "The substitution problem; predict insert"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã insert, remove trên trang tự học",
         "en": "Run insert and remove code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng theo dõi khi xoá số âm",
         "en": "A trace table while deleting negatives"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Các lệnh danh sách song ngữ",
         "en": "List commands in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã xoá số âm của AI",
         "en": "Fix the AI code that deletes negatives"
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
         "vi": "in operator",
         "en": "in operator"
        },
        {
         "vi": "/ɪn ˈɒpəreɪtə(r)/",
         "en": "/ɪn ˈɒpəreɪtə(r)/"
        },
        {
         "vi": "toán tử in",
         "en": "toán tử in"
        }
       ],
       [
        {
         "vi": "insert",
         "en": "insert"
        },
        {
         "vi": "/ɪnˈsɜːt/",
         "en": "/ɪnˈsɜːt/"
        },
        {
         "vi": "chèn",
         "en": "chèn"
        }
       ],
       [
        {
         "vi": "remove",
         "en": "remove"
        },
        {
         "vi": "/rɪˈmuːv/",
         "en": "/rɪˈmuːv/"
        },
        {
         "vi": "xoá (theo giá trị)",
         "en": "xoá (theo giá trị)"
        }
       ],
       [
        {
         "vi": "clear",
         "en": "clear"
        },
        {
         "vi": "/klɪə(r)/",
         "en": "/klɪə(r)/"
        },
        {
         "vi": "xoá hết",
         "en": "xoá hết"
        }
       ],
       [
        {
         "vi": "position",
         "en": "position"
        },
        {
         "vi": "/pəˈzɪʃn/",
         "en": "/pəˈzɪʃn/"
        },
        {
         "vi": "vị trí",
         "en": "vị trí"
        }
       ],
       [
        {
         "vi": "reverse order",
         "en": "reverse order"
        },
        {
         "vi": "/rɪˈvɜːs ˈɔːdə(r)/",
         "en": "/rɪˈvɜːs ˈɔːdə(r)/"
        },
        {
         "vi": "thứ tự ngược",
         "en": "thứ tự ngược"
        }
       ],
       [
        {
         "vi": "pattern",
         "en": "pattern"
        },
        {
         "vi": "/ˈpætn/",
         "en": "/ˈpætn/"
        },
        {
         "vi": "mẫu (dãy cần tìm)",
         "en": "mẫu (dãy cần tìm)"
        }
       ],
       [
        {
         "vi": "consecutive",
         "en": "consecutive"
        },
        {
         "vi": "/kənˈsekjətɪv/",
         "en": "/kənˈsekjətɪv/"
        },
        {
         "vi": "liên tiếp",
         "en": "liên tiếp"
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
     "in operator",
     "/ɪn ˈɒpəreɪtə(r)/",
     "toán tử in"
    ],
    [
     "insert",
     "/ɪnˈsɜːt/",
     "chèn"
    ],
    [
     "remove",
     "/rɪˈmuːv/",
     "xoá (theo giá trị)"
    ],
    [
     "clear",
     "/klɪə(r)/",
     "xoá hết"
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
    "vi": "Tình huống: thay người trong trận",
    "en": "Problem: making substitutions"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội hình đang là [1, 4, 9, 10]. Số 9 ra sân nghỉ, số 18 vào thay đúng vị trí đó. Danh sách mới phải là [1, 4, 18, 10].",
      "en": "The team is [1, 4, 9, 10]. Number 9 comes off and number 18 goes on in the same place. The new list must be [1, 4, 18, 10]."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc cần làm",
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
         "vi": "Bỏ số 9 khỏi danh sách",
         "en": "Take 9 out of the list"
        },
        {
         "vi": "doi.remove(9)",
         "en": "doi.remove(9)"
        }
       ],
       [
        {
         "vi": "Đưa số 18 vào vị trí chỉ số 2",
         "en": "Put 18 at index 2"
        },
        {
         "vi": "doi.insert(2, 18)",
         "en": "doi.insert(2. 18)"
        }
       ],
       [
        {
         "vi": "Hỏi 18 có trong đội không",
         "en": "Ask if 18 is in the team"
        },
        {
         "vi": "18 in doi",
         "en": "18 in doi"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao không dùng append(18) ở đây?",
       "en": "Why not use append(18) here?"
      },
      "chon": [
       {
        "vi": "Vì append thêm vào cuối, còn ta cần đặt 18 vào giữa.",
        "en": "Because append adds at the end, but we need 18 in the middle."
       },
       {
        "vi": "Vì append xoá cả danh sách.",
        "en": "Because append deletes the whole list."
       },
       {
        "vi": "Vì 18 là số chẵn.",
        "en": "Because 18 is even."
       },
       {
        "vi": "Vì append không có trong Python.",
        "en": "Because Python has no append."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ta cần thêm các lệnh insert, remove của danh sách.",
       "en": "We need more list commands: insert and remove."
      }
     }
    }
   ],
   "giang": [
    [
     "We change the list, not the whole team.",
     "Ta sửa danh sách, không làm lại cả đội."
    ]
   ],
   "meo": "Có thể lấy tình huống thay người thật trong trận đấu của trường."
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
      "vi": "A = [1, 2, 3]; A.insert(1, 9); print(A). Kết quả là gì?",
      "en": "A = [1, 2, 3]; A.insert(1, 9); print(A). What is the output?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. [9, 1, 2, 3].",
       "en": "A. [9, 1, 2, 3]."
      },
      {
       "vi": "B. [1, 9, 2, 3].",
       "en": "B. [1, 9, 2, 3]."
      },
      {
       "vi": "C. [1, 2, 3, 9].",
       "en": "C. [1, 2, 3, 9]."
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
   "meo": "Đáp án B: 9 được chèn vào chỉ số 1, các phần tử sau lùi lại."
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
       "vi": "Một số lệnh làm việc với danh sách – trang tự học Tin 10 Bài 23 (ô Python chạy trên trình duyệt)",
       "en": "List commands – Tin 10 Lesson 23 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai23.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; Nhiệm vụ 2 in [0, 1, 5, 9, 55].",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: chạy với An, Bình, Chi; đổi insert(0, name) thành append(name) rồi chạy lại.",
        "en": "Task 1: run with An, Bình, Chi; change insert(0, name) to append(name) and run again."
       },
       {
        "vi": "Nhiệm vụ 2: chạy, rồi thêm vài số âm vào A và chạy lại.",
        "en": "Task 2: run it, then add some negative numbers to A and run again."
       },
       {
        "vi": "Nhiệm vụ 3: chạy, rồi đổi dòng đầu thành A = [0, 1, 2, 3].",
        "en": "Task 3: run it, then change the first line to A = [0, 1, 2, 3]."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one command and run it again.",
     "Đổi một lệnh rồi chạy lại."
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
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "insert(0, name)",
         "en": "insert(0. name)"
        },
        {
         "vi": "Chi, Bình, An",
         "en": "Chi. Bình. An"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 1",
         "en": "Task 1"
        },
        {
         "vi": "append(name)",
         "en": "append(name)"
        },
        {
         "vi": "An, Bình, Chi",
         "en": "An. Bình. Chi"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "(mã gốc)",
         "en": "(original)"
        },
        {
         "vi": "[0, 1, 5, 9, 55]",
         "en": "[0. 1. 5. 9. 55]"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 3",
         "en": "Task 3"
        },
        {
         "vi": "(mã gốc)",
         "en": "(original)"
        },
        {
         "vi": "vị trí 3",
         "en": "position 3"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 3",
         "en": "Task 3"
        },
        {
         "vi": "A = [0, 1, 2, 3]",
         "en": "A = [0. 1. 2. 3]"
        },
        {
         "vi": "vị trí 1",
         "en": "position 1"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Insert at zero puts the name first.",
     "Chèn ở vị trí 0 đưa tên lên đầu."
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
    "vi": "Theo dõi khi xoá số âm",
    "en": "Tracing while deleting negatives"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mã Nhiệm vụ 2 với A = [1, -3, -10, 5]: nếu A[i] < 0 thì A.remove(A[i]), ngược lại i = i + 1.",
      "en": "Task 2 code with A = [1, -3, -10, 5]: if A[i] < 0 then A.remove(A[i]), otherwise i = i + 1."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "i",
        "en": "i"
       },
       {
        "vi": "A[i]",
        "en": "A[i]"
       },
       {
        "vi": "Việc làm",
        "en": "Action"
       },
       {
        "vi": "A sau bước",
        "en": "A after"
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
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "i = 1",
         "en": "i = 1"
        },
        {
         "vi": "[1, -3, -10, 5]",
         "en": "[1. -3. -10. 5]"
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
         "vi": "-3",
         "en": "-3"
        },
        {
         "vi": "xoá, i giữ nguyên",
         "en": "delete, i stays"
        },
        {
         "vi": "[1, -10, 5]",
         "en": "[1. -10. 5]"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "-10",
         "en": "-10"
        },
        {
         "vi": "xoá, i giữ nguyên",
         "en": "delete, i stays"
        },
        {
         "vi": "[1, 5]",
         "en": "[1. 5]"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "i = 2, dừng",
         "en": "i = 2, stop"
        },
        {
         "vi": "[1, 5]",
         "en": "[1. 5]"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: khi xoá một phần tử, các phần tử sau dồn lên một chỉ số, nên không được tăng i; nếu tăng i sẽ bỏ sót -10.",
      "en": "Conclusion: after a delete, the later elements move up one index, so i must not grow; if it did, -10 would be skipped."
     }
    }
   ],
   "giang": [
    [
     "After a delete, the list gets shorter.",
     "Sau khi xoá, danh sách ngắn đi."
    ]
   ],
   "meo": "Năng lực số: theo dõi dữ liệu thay đổi trong vòng lặp để tránh lỗi bỏ sót."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Một số lệnh với danh sách",
    "en": "List commands"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "A.insert(k, x) chèn x vào vị trí chỉ số k, các phần tử từ k trở đi lùi lại một vị trí. A.remove(x) xoá phần tử đầu tiên có giá trị x.",
       "en": "A.insert(k, x) puts x at index k, and the elements from k onwards move back one place. A.remove(x) deletes the first element equal to x."
      },
      {
       "vi": "A.clear() xoá hết các phần tử, A trở thành danh sách rỗng [].",
       "en": "A.clear() deletes every element, leaving the empty list []."
      },
      {
       "vi": "x in A cho True nếu x có trong A, False nếu không. for x in A: duyệt lần lượt từng phần tử.",
       "en": "x in A gives True if x is in A, False if not. for x in A: goes through each element in turn."
      }
     ]
    }
   ],
   "giang": [
    [
     "Remove deletes by value, del deletes by index.",
     "remove xoá theo giá trị, del xoá theo chỉ số."
    ]
   ],
   "lenh": [
    [
     "Read this list command aloud in English.",
     "Đọc to lệnh danh sách này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "insert",
     "/ɪnˈsɜːt/",
     "chèn"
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
    "vi": "Mã mẫu: thay người",
    "en": "Sample code: a substitution"
   },
   "khoi": [
    {
     "ma": {
      "vi": "doi = [1, 4, 9, 10]\ndoi.remove(9)\ndoi.insert(2, 18)\nprint(doi, 18 in doi)",
      "en": "team = [1, 4, 9, 10]\nteam.remove(9)\nteam.insert(2, 18)\nprint(team, 18 in team)"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: [1, 4, 18, 10] True.",
       "en": "Output: [1, 4, 18, 10] True."
      },
      {
       "vi": "Thêm dòng doi.clear() rồi print(doi) trong một ô trên trang tự học: in [].",
       "en": "Add team.clear() and print(team) in a cell on the self-study page: it prints []."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Eighteen takes the place of nine.",
     "Số 18 thế chỗ số 9."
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
      "vi": "Yêu cầu: xoá các số âm của A = [0, 1, -3, -10, 5, 9, -20, 55]. Chatbot viết:",
      "en": "Task: delete the negatives of A = [0, 1, -3, -10, 5, 9, -20, 55]. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "i = 0\nwhile i < len(A):\n    if A[i] < 0:\n        A.remove(A[i])\n    i = i + 1\nprint(A)",
      "en": "i = 0\nwhile i < len(A):\n    if A[i] < 0:\n        A.remove(A[i])\n    i = i + 1\nprint(A)"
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
        "vi": "Luôn tăng i kể cả sau khi xoá, nên bỏ sót -10: in [0, 1, -10, 5, 9, 55].",
        "en": "It always increases i, even after a delete, so -10 is skipped: it prints [0, 1, -10, 5, 9, 55]."
       },
       {
        "vi": "Báo lỗi IndexError.",
        "en": "It raises IndexError."
       },
       {
        "vi": "Xoá cả số dương.",
        "en": "It deletes positive numbers too."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sửa ô Nhiệm vụ 2 theo mã AI rồi chạy để thấy -10 còn lại. Sửa: chỉ tăng i khi không xoá (dùng else như mã trên trang).",
       "en": "Change the Task 2 cell to the AI code and run it to see -10 left behind. Fix: only increase i when nothing is deleted (use else, as on the page)."
      }
     }
    }
   ],
   "giang": [
    [
     "Test with two negatives next to each other.",
     "Thử với hai số âm đứng liền nhau."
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
      "vi": "A = [5, 3, 5, 1]\nA.remove(5)\nprint(A)",
      "en": "A = [5, 3, 5, 1]\nA.remove(5)\nprint(A)"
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
        "vi": "[3, 5, 1]",
        "en": "[3, 5, 1]"
       },
       {
        "vi": "[3, 1]",
        "en": "[3, 1]"
       },
       {
        "vi": "[5, 3, 1]",
        "en": "[5, 3, 1]"
       },
       {
        "vi": "[5, 3, 5]",
        "en": "[5, 3, 5]"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "remove(5) chỉ xoá số 5 đầu tiên; số 5 thứ hai vẫn còn.",
       "en": "remove(5) deletes only the first 5; the second 5 stays."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 23 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 23 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sửa danh sách trong đời sống",
    "en": "Editing lists in daily life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 2: xoá phần tử giữa [1, 2, 3, 4, 5, 6] (phải ra [1, 2, 5, 6]).",
       "en": "Practice 2 cell: delete the middle of [1, 2, 3, 4, 5, 6] (it should give [1, 2, 5, 6])."
      },
      {
       "vi": "Ô Vận dụng 2: tạo 10 số Fibonacci đầu (phải ra [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]).",
       "en": "Application 2 cell: make the first 10 Fibonacci numbers (it should give [0, 1, 1, 2, 3, 5, 8, 13, 21, 34])."
      },
      {
       "vi": "Giỏ hàng khi mua sắm trên mạng: thêm, bỏ món hàng chính là insert, remove.",
       "en": "An online shopping cart: adding and removing items is insert and remove."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em có dùng ứng dụng nào cho phép thêm, xoá mục trong danh sách không?",
      "en": "Discuss: which apps do you use that let you add and delete items in a list?"
     }
    }
   ],
   "giang": [
    [
     "Lists change all the time in apps.",
     "Danh sách trong ứng dụng thay đổi liên tục."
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
        "in operator",
        "toán tử in"
       ],
       [
        "insert",
        "chèn"
       ],
       [
        "remove",
        "xoá (theo giá trị)"
       ],
       [
        "clear",
        "xoá hết"
       ],
       [
        "position",
        "vị trí"
       ],
       [
        "reverse order",
        "thứ tự ngược"
       ],
       [
        "pattern",
        "mẫu (dãy cần tìm)"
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
       "vi": "Viết lệnh chèn số 0 vào đầu danh sách A.",
       "en": "Write the command that puts 0 at the front of list A."
      },
      {
       "vi": "remove và del khác nhau thế nào?",
       "en": "How are remove and del different?"
      },
      {
       "vi": "A = [2, 4, 6]. 5 in A cho kết quả gì?",
       "en": "A = [2, 4, 6]. What does 5 in A give?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: A.insert(0, 0). Câu 3: False.",
      "en": "Answer to question 1: A.insert(0, 0). Question 3: False."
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
      "vi": "Bài sau: xâu kí tự. Về nhà làm hết các ô trên trang tự học Bài 23 và đề tự luyện.",
      "en": "Next lesson: strings. At home, finish the cells on the Lesson 23 self-study page and the practice test."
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
