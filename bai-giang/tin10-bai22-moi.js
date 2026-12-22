/* Bài giảng song ngữ – Bài 22. Kiểu dữ liệu danh sách – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai22.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: A = [10, 7, 9, 1, 4] thì A[1] = 7. Ô ví dụ in 1 Python; Độ dài của A: 5; [1, 'One', 3, 4, 5]; [1, 'One', 3, 4]; 0; [1, 2, 3, 4, 5, 6]. A = [1, 0, "One", 9, 15, "Two", True, False]: A[0], A[2], A[7] = 1 One False, độ dài 8, A[8] báo IndexError. A = [3, -2, 5, 0, -7, 4, 8]: tổng số dương 20, có 4 số dương, số chẵn -2 0 4 8. Mã AI dùng range(1, len(A)) cho 17. Bàn thắng [2, 0, 3, 1, 4]: tổng 10, trung bình 2.0. [4, 8, 15], append(16), del A[0] → [8, 15, 16]. Nhỏ nhất của [5, 12, -3, 8, 15, 0, 7] là -3 ở chỉ số 2; lớn nhất 15 ở chỉ số 4.
   Bài cũ tin10-bai22 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai22-moi",
 "tieuDe": {
  "vi": "Bài 22. Kiểu dữ liệu danh sách (khung Góc Lý Tin)",
  "en": "Lesson 22. The list data type (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Danh sách số áo 11 cầu thủ đội bóng (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "The shirt numbers of eleven players (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, đọc chỉ số phần tử bằng tiếng Anh, ô “Try it” và Worksheet 22. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A[0] is the first element”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, reading indexes in English, the “Try it” cells and Worksheet 22. Beginner classes: Level 1 – only the word list and the frame “A[0] is the first element”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "list",
     "am": "/lɪst/",
     "nghia": "danh sách",
     "cau": "A list stores many values in one variable."
    },
    {
     "tu": "element",
     "am": "/ˈelɪmənt/",
     "nghia": "phần tử",
     "cau": "Each value in a list is an element."
    },
    {
     "tu": "index",
     "am": "/ˈɪndeks/",
     "nghia": "chỉ số",
     "cau": "The first element has index 0."
    },
    {
     "tu": "square brackets",
     "am": "/skweə ˈbrækɪts/",
     "nghia": "dấu ngoặc vuông",
     "cau": "Write a list in square brackets: [1, 2, 3]."
    },
    {
     "tu": "length",
     "am": "/leŋθ/",
     "nghia": "độ dài",
     "cau": "len(A) gives the length of the list."
    },
    {
     "tu": "traverse",
     "am": "/trəˈvɜːs/",
     "nghia": "duyệt (lần lượt từng phần tử)",
     "cau": "Traverse the list to print each element."
    },
    {
     "tu": "append",
     "am": "/əˈpend/",
     "nghia": "thêm vào cuối",
     "cau": "A.append(5) adds 5 to the end of A."
    },
    {
     "tu": "delete",
     "am": "/dɪˈliːt/",
     "nghia": "xoá",
     "cau": "del A[0] deletes the first element."
    },
    {
     "tu": "out of range",
     "am": "/aʊt əv reɪndʒ/",
     "nghia": "vượt quá phạm vi",
     "cau": "A[10] gives an IndexError: list index out of range."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả danh sách",
       "en": "Describing a list"
      },
      "mau": [
       "A has five elements.",
       "A[0] is the first element and A[-1] is the last one."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Use A.append(x) to add x to the end.",
       "Use del A[i] to delete the element at index i."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc vòng duyệt",
       "en": "Reading a traversal"
      },
      "mau": [
       "For each index i from 0 to len(A) − 1, print A[i].",
       "The program prints only the positive elements."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "Python shows an IndexError because the index is out of range.",
       "The list has 5 elements, so the last index is 4."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc chỉ số và giá trị phần tử, đọc vòng duyệt thành câu và giải thích lỗi IndexError.",
     "en": "Students use English when they read indexes and element values, read traversals as sentences and explain IndexError messages."
    }
   },
   "c4": {
    "content": {
     "vi": "Kiểu danh sách; tạo danh sách, chỉ số; danh sách và mảng; len(), gán, xoá, nối; duyệt danh sách; append(); tính trung bình, tìm lớn nhất, nhỏ nhất.",
     "en": "The list type; creating lists and indexes; lists and arrays; len(), assigning, deleting, joining; traversing; append(); averages, largest and smallest elements."
    },
    "communication": {
     "vi": "Mô tả danh sách, hướng dẫn thao tác, đọc vòng duyệt, giải thích lỗi.",
     "en": "Describe lists, give instructions, read traversals, explain errors."
    },
    "cognition": {
     "vi": "Theo dõi chỉ số; thiết kế thuật toán tìm lớn nhất, nhỏ nhất.",
     "en": "Trace indexes; design algorithms for the largest and smallest elements."
    },
    "culture": {
     "vi": "Quản lí danh sách lớp, điểm số bằng chương trình; dùng AI để hiểu thông báo lỗi.",
     "en": "Manage class lists and scores with programs; use AI to understand error messages."
    }
   },
   "phieu": {
    "tomTat": [
     "A list stores many values (of any type) in one variable: A = [3, 5, 7]. Elements are separated by commas inside square brackets.",
     "Indexes start at 0: A[0] is the first element; A[-1] is the last. len(A) gives the number of elements.",
     "Change an element with A[i] = x; delete with del A[i]; join lists with +; [] is an empty list.",
     "Traverse a list with for i in range(len(A)): and work with A[i].",
     "A.append(x) adds x to the end of the list."
    ],
    "viDu": {
     "de": "Find the largest element of a list A.",
     "buoc": [
      "Step 1 – Suppose the first element is the largest: m = A[0].",
      "Step 2 – for i in range(1, len(A)): if A[i] > m: m = A[i]",
      "Step 3 – print(m). Test A = [3, 9, 2, 7] → 9."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A = [4, 8, 15, 16]. What is A[2]?",
      "chon": [
       "8",
       "15",
       "16",
       "4"
      ],
      "dung": 1,
      "dap": "B. 15 (indexes start at 0)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "element",
        "phần tử"
       ],
       [
        "index",
        "chỉ số"
       ],
       [
        "append",
        "thêm vào cuối"
       ],
       [
        "traverse",
        "duyệt"
       ]
      ],
      "dap": "1 – phần tử; 2 – chỉ số; 3 – thêm vào cuối; 4 – duyệt."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The first element of a list has index 1.",
        "dung": false
       },
       {
        "en": "A list can contain numbers and strings at the same time.",
        "dung": true
       },
       {
        "en": "len([1, 2, 3]) gives 3.",
        "dung": true
       },
       {
        "en": "A.append(5) adds 5 to the front of A.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "A = [1, 2]. After A.append(3) and del A[0], A = ______.",
      "dap": "[2, 3]."
     },
     {
      "loai": "giaiThich",
      "de": "A has 5 elements. Why does print(A[5]) give an error? Explain in English.",
      "dap": "Example: The indexes of A go from 0 to 4, so index 5 is out of range. Python shows an IndexError."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 22 (Kiểu dữ liệu danh sách)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tạo được danh sách, truy cập phần tử theo chỉ số.",
      "en": "Creates lists and accesses elements by index."
     },
     {
      "vi": "Duyệt danh sách; dùng len(), del, append().",
      "en": "Traverses lists; uses len(), del, append()."
     },
     {
      "vi": "Viết được chương trình tính trung bình, tìm lớn nhất, nhỏ nhất.",
      "en": "Writes programs for the average, largest and smallest elements."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: list, element, index, length, traverse, append.",
      "en": "Uses the key words correctly: list, element, index, length, traverse, append."
     },
     {
      "vi": "Đọc A[i] thành câu “The element at index i is …”.",
      "en": "Reads A[i] as “The element at index i is …”."
     }
    ],
    "exit": [
     {
      "vi": "A = [10, 20, 30]. Viết A[0] và A[-1].",
      "en": "A = [10, 20, 30]. Write A[0] and A[-1]."
     },
     {
      "vi": "Viết lệnh thêm 40 vào cuối A.",
      "en": "Write a command to add 40 to the end of A."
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
     "vi": "Đặt tình huống lưu số áo cầu thủ; dự đoán A[1].",
     "en": "Set the shirt-number problem; predict A[1]."
    },
    "noiDung": {
     "vi": "Bảng số áo; câu dự đoán.",
     "en": "Shirt-number table; prediction question."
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
     "vi": "Chạy ô ví dụ mục 1, ô lỗi chỉ số, ô tổng số dương; đổi chỉ số và các số trong danh sách.",
     "en": "Run the section 1 examples, the index error cell and the positive-sum cell; change indexes and values."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai22.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai22.html; output table."
    },
    "sanPham": {
     "vi": "Bảng lệnh – kết quả.",
     "en": "A command–output table."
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
     "vi": "Lập bảng chỉ số – giá trị, đánh dấu số dương, đối chiếu tổng.",
     "en": "Make an index–value table, mark the positive numbers and check the sum."
    },
    "noiDung": {
     "vi": "Ô Python, bảng chỉ số.",
     "en": "Python cell, index table."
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
     "vi": "Kiến thức: kiểu dữ liệu danh sách",
     "en": "Explain: the list data type"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm danh sách, chỉ số từ 0, các lệnh cơ bản song ngữ; đọc mã mẫu.",
     "en": "State what a list is, indexes from 0 and the basic commands in both languages; read sample code."
    },
    "noiDung": {
     "vi": "A = […]; A[i]; len(A); A.append(x); del A[i]; for i in range(len(A)).",
     "en": "A = […]; A[i]; len(A); A.append(x); del A[i]; for i in range(len(A))."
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
     "vi": "Phản biện mã tổng số dương do AI viết bỏ sót A[0].",
     "en": "Question AI positive-sum code that misses A[0]."
    },
    "noiDung": {
     "vi": "Mã của AI, ô tổng số dương.",
     "en": "The AI code and the positive-sum cell."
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
    "vi": "Bài 22. Kiểu dữ liệu danh sách",
    "en": "Lesson 22. The list data type"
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
      "vi": "Lưu số áo và số bàn thắng của đội bóng → chạy và sửa mã danh sách trên trang tự học → lập bảng chỉ số – giá trị → phản biện mã AI bỏ sót phần tử đầu",
      "en": "Storing the team's shirt numbers and goals → run and edit list code on the self-study page → make an index–value table → question AI code that skips the first element"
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
     "Good morning, class. Our team has eleven players. Do we need eleven variables for their shirt numbers, or is there a better way?",
     "Chào cả lớp. Đội bóng có 11 cầu thủ. Có cần 11 biến để lưu số áo không, hay có cách gọn hơn?"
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
     "list",
     "/lɪst/",
     "danh sách"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai22.html (ô Python chạy trên trình duyệt bằng Pyodide; ví dụ chỉ số, len, del, ghép; lỗi IndexError; tổng số dương; nhập danh sách tên, dãy số; xoá cuối, thêm đầu; tìm lớn nhất, nhỏ nhất). Bài cũ (tin10-bai22) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** kiểu dữ liệu danh sách, chỉ số, các lệnh len(), append(), del và phép ghép.",
       "en": "**Recognise** the list data type, indexes, len(), append(), del and joining lists."
      },
      {
       "vi": "**Chạy, sửa chương trình dùng danh sách trên trang tự học** và duyệt danh sách bằng vòng lặp for.",
       "en": "**Run and edit list programs on the self-study page** and go through a list with a for loop."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã dùng danh sách.",
       "en": "**Read and explain list code in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện vòng lặp bỏ sót phần tử đầu.",
       "en": "**Judge code written by AI**: spot a loop that skips the first element."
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
         "vi": "Tình huống số áo đội bóng; dự đoán chỉ số",
         "en": "The shirt-number problem; predict an index"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã danh sách trên trang tự học",
         "en": "Run list code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng chỉ số – giá trị",
         "en": "An index–value table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Danh sách và chỉ số song ngữ",
         "en": "Lists and indexes in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã cộng số dương của AI",
         "en": "Fix the AI positive-sum code"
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
         "vi": "element",
         "en": "element"
        },
        {
         "vi": "/ˈelɪmənt/",
         "en": "/ˈelɪmənt/"
        },
        {
         "vi": "phần tử",
         "en": "phần tử"
        }
       ],
       [
        {
         "vi": "index",
         "en": "index"
        },
        {
         "vi": "/ˈɪndeks/",
         "en": "/ˈɪndeks/"
        },
        {
         "vi": "chỉ số",
         "en": "chỉ số"
        }
       ],
       [
        {
         "vi": "square brackets",
         "en": "square brackets"
        },
        {
         "vi": "/skweə ˈbrækɪts/",
         "en": "/skweə ˈbrækɪts/"
        },
        {
         "vi": "dấu ngoặc vuông",
         "en": "dấu ngoặc vuông"
        }
       ],
       [
        {
         "vi": "length",
         "en": "length"
        },
        {
         "vi": "/leŋθ/",
         "en": "/leŋθ/"
        },
        {
         "vi": "độ dài",
         "en": "độ dài"
        }
       ],
       [
        {
         "vi": "traverse",
         "en": "traverse"
        },
        {
         "vi": "/trəˈvɜːs/",
         "en": "/trəˈvɜːs/"
        },
        {
         "vi": "duyệt (lần lượt từng phần tử)",
         "en": "duyệt (lần lượt từng phần tử)"
        }
       ],
       [
        {
         "vi": "append",
         "en": "append"
        },
        {
         "vi": "/əˈpend/",
         "en": "/əˈpend/"
        },
        {
         "vi": "thêm vào cuối",
         "en": "thêm vào cuối"
        }
       ],
       [
        {
         "vi": "delete",
         "en": "delete"
        },
        {
         "vi": "/dɪˈliːt/",
         "en": "/dɪˈliːt/"
        },
        {
         "vi": "xoá",
         "en": "xoá"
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
     "list",
     "/lɪst/",
     "danh sách"
    ],
    [
     "element",
     "/ˈelɪmənt/",
     "phần tử"
    ],
    [
     "index",
     "/ˈɪndeks/",
     "chỉ số"
    ],
    [
     "square brackets",
     "/skweə ˈbrækɪts/",
     "dấu ngoặc vuông"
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
    "vi": "Tình huống: số áo của đội bóng",
    "en": "Problem: the team's shirt numbers"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội bóng có 11 cầu thủ. Thầy muốn chương trình lưu số áo của cả đội, in ra số áo bất kì và đếm xem có bao nhiêu số chẵn.",
      "en": "Our team has 11 players. We want a program that stores every shirt number, prints any one of them and counts the even numbers."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách lưu",
        "en": "How to store"
       },
       {
        "vi": "Số biến",
        "en": "Variables"
       },
       {
        "vi": "Đếm số chẵn",
        "en": "Counting even numbers"
       }
      ],
      "hang": [
       [
        {
         "vi": "a1 = 1, a2 = 4, …, a11 = 10",
         "en": "a1 = 1, a2 = 4, …, a11 = 10"
        },
        {
         "vi": "11",
         "en": "11"
        },
        {
         "vi": "11 lệnh if",
         "en": "11 if statements"
        }
       ],
       [
        {
         "vi": "A = [1, 4, …, 10]",
         "en": "A = [1, 4, …, 10]"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "một vòng lặp for",
         "en": "one for loop"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách nào gọn hơn khi đội có 25 cầu thủ?",
       "en": "Which way is neater when the squad has 25 players?"
      },
      "chon": [
       {
        "vi": "Lưu cả dãy trong một danh sách rồi duyệt bằng vòng lặp.",
        "en": "Store them all in one list and go through it with a loop."
       },
       {
        "vi": "Tạo 25 biến.",
        "en": "Make 25 variables."
       },
       {
        "vi": "Chỉ lưu số áo đầu tiên.",
        "en": "Store only the first number."
       },
       {
        "vi": "Viết số áo trong lời nhắn.",
        "en": "Write the numbers in a comment."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đó là kiểu dữ liệu danh sách (list).",
       "en": "That is the list data type."
      }
     }
    }
   ],
   "giang": [
    [
     "One list can hold many values.",
     "Một danh sách chứa được nhiều giá trị."
    ]
   ],
   "meo": "Có thể dùng số áo thật của đội bóng trường."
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
      "vi": "A = [10, 7, 9, 1, 4]. Lệnh print(A[1]) in ra gì?",
      "en": "A = [10, 7, 9, 1, 4]. What does print(A[1]) show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 10.",
       "en": "A. 10."
      },
      {
       "vi": "B. 7.",
       "en": "B. 7."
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
   "meo": "Đáp án B: chỉ số bắt đầu từ 0, nên A[0] = 10, A[1] = 7."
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
       "vi": "Kiểu dữ liệu danh sách – trang tự học Tin 10 Bài 22 (ô Python chạy trên trình duyệt)",
       "en": "The list data type – Tin 10 Lesson 22 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai22.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô ví dụ mục 1 in 1 Python ở dòng đầu.",
      "ds": [
       {
        "vi": "Ô ví dụ mục 1: chạy, rồi đổi B[2] thành B[0] và chạy lại.",
        "en": "Section 1 examples cell: run it, then change B[2] to B[0] and run again."
       },
       {
        "vi": "Ô câu hỏi 1: đọc thông báo lỗi ở dòng cuối, rồi sửa thành A[len(A) - 1].",
        "en": "Question 1 cell: read the error on the last line, then change it to A[len(A) - 1]."
       },
       {
        "vi": "Ô tổng số dương: chạy, rồi đổi các số trong A và chạy lại.",
        "en": "Positive-sum cell: run it, then change the numbers in A and run again."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the index and run it again.",
     "Đổi chỉ số rồi chạy lại."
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
        "vi": "Lệnh",
        "en": "Command"
       },
       {
        "vi": "Danh sách",
        "en": "List"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "A[0], B[2]",
         "en": "A[0]. B[2]"
        },
        {
         "vi": "A = [1, 2, 3, 4, 5], B = [1.5, 2, \"Python\", \"List\", 0]",
         "en": "A = [1, 2, 3, 4, 5], B = [1.5, 2, \"Python\", \"List\", 0]"
        },
        {
         "vi": "1 Python",
         "en": "1 Python"
        }
       ],
       [
        {
         "vi": "len(A)",
         "en": "len(A)"
        },
        {
         "vi": "[1, 2, 3, 4, 5]",
         "en": "[1. 2. 3. 4. 5]"
        },
        {
         "vi": "5",
         "en": "5"
        }
       ],
       [
        {
         "vi": "A[1] = \"One\"",
         "en": "A[1] = \"One\""
        },
        {
         "vi": "[1, 2, 3, 4, 5]",
         "en": "[1. 2. 3. 4. 5]"
        },
        {
         "vi": "[1, 'One', 3, 4, 5]",
         "en": "[1. 'One'. 3. 4. 5]"
        }
       ],
       [
        {
         "vi": "A[len(A)]",
         "en": "A[len(A)]"
        },
        {
         "vi": "8 phần tử",
         "en": "8 elements"
        },
        {
         "vi": "IndexError",
         "en": "IndexError"
        }
       ],
       [
        {
         "vi": "tổng số dương",
         "en": "sum of positives"
        },
        {
         "vi": "[3, -2, 5, 0, -7, 4, 8]",
         "en": "[3. -2. 5. 0. -7. 4. 8]"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The index starts at zero.",
     "Chỉ số bắt đầu từ 0."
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
    "vi": "Bảng chỉ số và giá trị",
    "en": "Indexes and values"
   },
   "khoi": [
    {
     "p": {
      "vi": "A = [3, -2, 5, 0, -7, 4, 8]. Điền bảng, cộng các số dương.",
      "en": "A = [3, -2, 5, 0, -7, 4, 8]. Fill in the table and add the positive numbers."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Chỉ số i",
        "en": "Index i"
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
       },
       {
        "vi": "5",
        "en": "5"
       },
       {
        "vi": "6",
        "en": "6"
       }
      ],
      "hang": [
       [
        {
         "vi": "A[i]",
         "en": "A[i]"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "-2",
         "en": "-2"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "-7",
         "en": "-7"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "8",
         "en": "8"
        }
       ],
       [
        {
         "vi": "Dương?",
         "en": "Positive?"
        },
        {
         "vi": "✓",
         "en": "✓"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "✓",
         "en": "✓"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "✓",
         "en": "✓"
        },
        {
         "vi": "✓",
         "en": "✓"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: 3 + 5 + 4 + 8 = 20, có 4 số dương. A có 7 phần tử nên chỉ số đi từ 0 đến 6 = len(A) − 1; A[7] không tồn tại.",
      "en": "Conclusion: 3 + 5 + 4 + 8 = 20, with 4 positive numbers. A has 7 elements, so the indexes run from 0 to 6 = len(A) − 1; A[7] does not exist."
     }
    }
   ],
   "giang": [
    [
     "The last index is the length minus one.",
     "Chỉ số cuối bằng độ dài trừ một."
    ]
   ],
   "meo": "Năng lực số: đọc thông báo lỗi IndexError và tự sửa."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Kiểu dữ liệu danh sách",
    "en": "The list data type"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Danh sách là dãy giá trị trong ngoặc vuông, ví dụ A = [1, 2, 3]; các phần tử có thể khác kiểu. A[i] là phần tử chỉ số i, chỉ số từ 0 đến len(A) − 1.",
       "en": "A list is a sequence of values in square brackets, e.g. A = [1, 2, 3]; elements can be of different types. A[i] is the element at index i, from 0 to len(A) − 1."
      },
      {
       "vi": "len(A) cho số phần tử; A[i] = x thay giá trị; del A[i] xoá phần tử; A.append(x) thêm vào cuối; A + B ghép hai danh sách.",
       "en": "len(A) gives the number of elements; A[i] = x changes a value; del A[i] deletes one; A.append(x) adds to the end; A + B joins two lists."
      },
      {
       "vi": "Duyệt danh sách: for i in range(len(A)): xử lí A[i].",
       "en": "Going through a list: for i in range(len(A)): use A[i]."
      }
     ]
    }
   ],
   "giang": [
    [
     "Use square brackets for a list.",
     "Dùng ngoặc vuông cho danh sách."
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
     "index",
     "/ˈɪndeks/",
     "chỉ số"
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
    "vi": "Mã mẫu: bàn thắng của đội",
    "en": "Sample code: the team's goals"
   },
   "khoi": [
    {
     "ma": {
      "vi": "ban = [2, 0, 3, 1, 4]\ntong = 0\nfor i in range(len(ban)):\n    tong = tong + ban[i]\nprint(tong, tong / len(ban))",
      "en": "goals = [2, 0, 3, 1, 4]\ntotal = 0\nfor i in range(len(goals)):\n    total = total + goals[i]\nprint(total, total / len(goals))"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 10 2.0 (10 bàn sau 5 trận, trung bình 2 bàn mỗi trận).",
       "en": "Output: 10 2.0 (10 goals in 5 matches, 2 per match on average)."
      },
      {
       "vi": "Thêm ban.append(5) trước vòng lặp rồi chạy lại trong một ô trên trang tự học.",
       "en": "Add goals.append(5) before the loop and run it again in a cell on the self-study page."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "We add every element of the list.",
     "Ta cộng mọi phần tử của danh sách."
    ]
   ],
   "meo": "Mã viết thành khối nhiều dòng, lùi đầu dòng đúng như khi gõ vào ô Python. Thêm 5 thì in 15 2.5."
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
      "vi": "Yêu cầu: tính tổng các số dương của A = [3, -2, 5, 0, -7, 4, 8]. Chatbot viết:",
      "en": "Task: add the positive numbers of A = [3, -2, 5, 0, -7, 4, 8]. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "S = 0\nfor i in range(1, len(A)):\n    if A[i] > 0:\n        S = S + A[i]\nprint(S)",
      "en": "S = 0\nfor i in range(1, len(A)):\n    if A[i] > 0:\n        S = S + A[i]\nprint(S)"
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
        "vi": "range(1, len(A)) bỏ qua A[0] = 3 nên in 17 thay vì 20.",
        "en": "range(1, len(A)) skips A[0] = 3, so it prints 17 instead of 20."
       },
       {
        "vi": "Báo lỗi IndexError.",
        "en": "It raises IndexError."
       },
       {
        "vi": "Cộng cả số âm.",
        "en": "It adds the negative numbers too."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sửa ô tổng số dương theo mã AI và chạy: in 17, khác bảng ở bước 3. Sửa thành range(len(A)).",
       "en": "Change the positive-sum cell to the AI code and run it: it prints 17, unlike the step 3 table. Fix: range(len(A))."
      }
     }
    }
   ],
   "giang": [
    [
     "Remember that the first index is zero.",
     "Nhớ rằng chỉ số đầu là 0."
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
      "vi": "A = [4, 8, 15]\nA.append(16)\ndel A[0]\nprint(A)",
      "en": "A = [4, 8, 15]\nA.append(16)\ndel A[0]\nprint(A)"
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
        "vi": "[8, 15, 16]",
        "en": "[8, 15, 16]"
       },
       {
        "vi": "[4, 8, 15]",
        "en": "[4, 8, 15]"
       },
       {
        "vi": "[4, 8, 15, 16]",
        "en": "[4, 8, 15, 16]"
       },
       {
        "vi": "[16, 8, 15]",
        "en": "[16, 8, 15]"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "append thêm 16 vào cuối được [4, 8, 15, 16]; del A[0] xoá 4.",
       "en": "append adds 16 at the end, giving [4, 8, 15, 16]; del A[0] removes 4."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 22 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 22 practice test with solutions on Góc Lý Tin."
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
    "vi": "Danh sách quanh ta",
    "en": "Lists around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1, 2: xoá phần tử cuối (ra [2, 4, 10, 1]), thêm 100 vào đầu (ra [100, 2, 4, 10, 1, 0]).",
       "en": "Practice 1 and 2 cells: delete the last element (giving [2, 4, 10, 1]) and put 100 at the front (giving [100, 2, 4, 10, 1, 0])."
      },
      {
       "vi": "Ô Vận dụng: viết tiếp phần tìm phần tử nhỏ nhất (ra -3 ở chỉ số 2).",
       "en": "Application cell: add the part that finds the smallest element (-3 at index 2)."
      },
      {
       "vi": "Danh bạ điện thoại, danh sách bài hát, bảng điểm: đều là danh sách.",
       "en": "A phone contact list, a playlist and a mark sheet are all lists."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em sẽ lưu gì trong một danh sách để giúp lớp mình?",
      "en": "Discuss: what would you store in a list to help our class?"
     }
    }
   ],
   "giang": [
    [
     "Lists keep related data together.",
     "Danh sách giữ các dữ liệu liên quan ở cùng một chỗ."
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
        "list",
        "danh sách"
       ],
       [
        "element",
        "phần tử"
       ],
       [
        "index",
        "chỉ số"
       ],
       [
        "square brackets",
        "dấu ngoặc vuông"
       ],
       [
        "length",
        "độ dài"
       ],
       [
        "traverse",
        "duyệt (lần lượt từng phần tử)"
       ],
       [
        "append",
        "thêm vào cuối"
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
       "vi": "Viết một danh sách 3 tên bạn em và lệnh in tên thứ hai.",
       "en": "Write a list of 3 friends' names and the command that prints the second name."
      },
      {
       "vi": "A có 10 phần tử. Chỉ số lớn nhất là bao nhiêu?",
       "en": "A has 10 elements. What is the largest index?"
      },
      {
       "vi": "Viết lệnh thêm số 7 vào cuối danh sách A.",
       "en": "Write the command that adds 7 to the end of list A."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: 9. Câu 3: A.append(7).",
      "en": "Answer to question 2: 9. Question 3: A.append(7)."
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
      "vi": "Bài sau: một số lệnh làm việc với danh sách (insert, remove, clear, in). Về nhà làm hết các ô trên trang tự học Bài 22 và đề tự luyện.",
      "en": "Next lesson: more list commands (insert, remove, clear, in). At home, finish the cells on the Lesson 22 self-study page and the practice test."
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
