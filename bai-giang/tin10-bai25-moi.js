/* Bài giảng song ngữ – Bài 25. Một số lệnh làm việc với xâu kí tự – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai25.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: "Trường Sơn" in "Bước chân trên dải Trường Sơn": True, find → 19. s = "ab bc cd 123 456 00": find("b") = 1, find("12") = 9, find("AB") = -1, find("b", 2) = 3. "Hà Nội - Đà Nẵng - Hồ Chí Minh".find("Đà Nẵng") = 9. "Hôm  nay   trời đẹp": split() → 4 phần tử, split(" ") → 7 phần tử (có xâu rỗng). Kết quả "2-1,0-0,3-2": 3 trận, 7 điểm. Mã AI lấy sline[1] của Nguyễn Văn An ra Văn (đúng là An). "-".join("Hôm nay trời đẹp".split()) → Hôm-nay-trời-đẹp. Luyện tập 1 với 1 2.5 3 -0.5: 6.0. ƯCLN(24, 36) = 12. Vận dụng 2 tìm An: 2 bạn.
   Bài cũ tin10-bai25 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai25-moi",
 "tieuDe": {
  "vi": "Bài 25. Một số lệnh làm việc với xâu kí tự (khung Góc Lý Tin)",
  "en": "Lesson 25. Some string commands (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Dòng ghi kết quả các trận của đội bóng (viết bảng hoặc chiếu) làm tình huống mở đầu.",
     "en": "A line of the team's match results (on the board or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả kết quả find(), split(), join() bằng tiếng Anh, ô “Try it” và Worksheet 25. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing find(), split() and join() results in English, the “Try it” cells and Worksheet 25. Beginner classes: Level 1 – only the word list and the command names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "substring",
     "am": "/ˈsʌbstrɪŋ/",
     "nghia": "xâu con",
     "cau": "\"Sơn\" is a substring of \"Trường Sơn\"."
    },
    {
     "tu": "parent string",
     "am": "/ˈpeərənt strɪŋ/",
     "nghia": "xâu mẹ",
     "cau": "We search for a substring in the parent string."
    },
    {
     "tu": "find",
     "am": "/faɪnd/",
     "nghia": "tìm (vị trí)",
     "cau": "s.find(\"a\") returns the index of the first a."
    },
    {
     "tu": "split",
     "am": "/splɪt/",
     "nghia": "tách",
     "cau": "s.split() splits a string into a list of words."
    },
    {
     "tu": "join",
     "am": "/dʒɔɪn/",
     "nghia": "nối",
     "cau": "\" \".join(L) joins the words with spaces."
    },
    {
     "tu": "separator",
     "am": "/ˈsepəreɪtə(r)/",
     "nghia": "kí tự phân tách",
     "cau": "A comma is the separator in \"1,2,3\"."
    },
    {
     "tu": "given name",
     "am": "/ˈɡɪvn neɪm/",
     "nghia": "tên",
     "cau": "In “Nguyễn Văn An”, An is the given name."
    },
    {
     "tu": "family name",
     "am": "/ˈfæməli neɪm/",
     "nghia": "họ",
     "cau": "Nguyễn is a common family name in Viet Nam."
    },
    {
     "tu": "greatest common divisor (GCD)",
     "am": "/ˈɡreɪtɪst ˈkɒmən dɪˈvaɪzə(r)/",
     "nghia": "ước chung lớn nhất",
     "cau": "The GCD of 12 and 18 is 6."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả kết quả",
       "en": "Describing results"
      },
      "mau": [
       "s.find(\"Sơn\") returns 7, the index where it starts.",
       "find() returns −1 when the substring is not found."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Split the input with split() and convert each part with int().",
       "Join the words with a single space."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thuật toán",
       "en": "Describing an algorithm"
      },
      "mau": [
       "First, split the full name into words. Then take the last word.",
       "The given name is the last element of the list."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "The result is −1 because Python is case-sensitive.",
       "int() fails because the part still has a comma."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi mô tả kết quả find(), split(), join(), khi giải thích thuật toán tách họ và tên và khi chạy chương trình với dữ liệu tự đặt.",
     "en": "Students use English when they describe find(), split() and join() results, explain the algorithm for family and given names and test programs with made-up data."
    }
   },
   "c4": {
    "content": {
     "vi": "Xâu con, xâu mẹ; toán tử in; lệnh find(); split() và join(); nhập nhiều số trên một dòng; xoá dấu cách thừa; tách họ và tên; tổng các số; ước chung lớn nhất; đếm học sinh trùng tên.",
     "en": "Substrings and parent strings; in; find(); split() and join(); entering many numbers on one line; removing extra spaces; family and given names; sums; GCD; counting students with the same name."
    },
    "communication": {
     "vi": "Mô tả kết quả, hướng dẫn thao tác, mô tả thuật toán, giải thích lỗi.",
     "en": "Describe results, give instructions, describe algorithms, explain errors."
    },
    "cognition": {
     "vi": "Theo dõi chương trình; chọn lệnh xâu phù hợp.",
     "en": "Trace programs; choose suitable string commands."
    },
    "culture": {
     "vi": "Xử lí họ tên người Việt; giữ kín dữ liệu cá nhân khi dùng AI.",
     "en": "Work with Vietnamese names; keep personal data private when using AI."
    }
   },
   "phieu": {
    "tomTat": [
     "s1 in s2 checks whether s1 is a substring of s2.",
     "s.find(sub) returns the first index where sub starts, or −1 if not found; s.find(sub, k) starts searching from index k.",
     "s.split() splits a string into a list of words (by spaces); s.split(\",\") uses a comma as the separator.",
     "\"c\".join(L) joins the strings of list L with c between them; it is the opposite of split().",
     "Useful patterns: enter numbers on one line with [int(x) for x in input().split()] or a loop with append; remove extra spaces with \" \".join(s.split())."
    ],
    "viDu": {
     "de": "Remove extra spaces from a string.",
     "buoc": [
      "Step 1 – s = \"  Tin   học   10  \"",
      "Step 2 – words = s.split() → [\"Tin\", \"học\", \"10\"]",
      "Step 3 – s = \" \".join(words) → \"Tin học 10\"."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What does \"Trường Sơn\".find(\"Sơn\") return?",
      "chon": [
       "6",
       "7",
       "−1",
       "True"
      ],
      "dung": 1,
      "dap": "B. 7."
     },
     {
      "loai": "ghep",
      "de": "Match each command with what it does.",
      "cap": [
       [
        "find()",
        "tìm vị trí xâu con"
       ],
       [
        "split()",
        "tách xâu thành danh sách"
       ],
       [
        "join()",
        "nối danh sách thành xâu"
       ],
       [
        "in",
        "kiểm tra xâu con"
       ]
      ],
      "dap": "1 – tìm vị trí; 2 – tách xâu; 3 – nối danh sách; 4 – kiểm tra xâu con."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "find() returns −1 when the substring is not found.",
        "dung": true
       },
       {
        "en": "\"1,2,3\".split(\",\") gives [1, 2, 3] as integers.",
        "dung": false
       },
       {
        "en": "\"-\".join([\"a\", \"b\"]) gives \"a-b\".",
        "dung": true
       },
       {
        "en": "split() and join() do the same thing.",
        "dung": false
       }
      ],
      "dap": "T – F (they are strings) – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blank to get the given name: name = \"Nguyễn Văn An\"; given = name.split()[______]",
      "dap": "−1."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how to enter many numbers on one line and calculate their sum.",
      "dap": "Example: First, read one line and split it into a list of strings. Then convert each part to a number with int() or float() and add them up."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 25 (Một số lệnh làm việc với xâu kí tự)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng được in, find() để kiểm tra, tìm xâu con.",
      "en": "Uses in and find() to check and find substrings."
     },
     {
      "vi": "Dùng được split(), join() để tách, nối xâu.",
      "en": "Uses split() and join() to split and join strings."
     },
     {
      "vi": "Giải được bài nhập nhiều số, xoá dấu cách thừa, tách họ và tên.",
      "en": "Solves entering many numbers, removing extra spaces and splitting names."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: substring, find, split, join, separator, given / family name.",
      "en": "Uses the key words correctly: substring, find, split, join, separator, given / family name."
     },
     {
      "vi": "Mô tả thuật toán bằng “First, … Then, …”.",
      "en": "Describes an algorithm with “First, … Then, …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết kết quả của \"a b c\".split().",
      "en": "Write the result of \"a b c\".split()."
     },
     {
      "vi": "Viết lệnh nối [\"Tin\", \"học\"] thành \"Tin học\".",
      "en": "Write a command to join [\"Tin\", \"học\"] into \"Tin học\"."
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
     "vi": "Đặt tình huống tách chuỗi kết quả; dự đoán kết quả find.",
     "en": "Set the match-results problem; predict a find result."
    },
    "noiDung": {
     "vi": "Chuỗi kết quả; câu dự đoán.",
     "en": "Results line; prediction question."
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
     "vi": "Chạy ô khởi động, ô ví dụ mục 1, Nhiệm vụ 2, Nhiệm vụ 3; đổi dữ liệu.",
     "en": "Run the warm-up, section 1 examples, Task 2 and Task 3; change the data."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai25.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai25.html; output table."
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
     "vi": "So sánh split() và split(\" \") với xâu có nhiều dấu cách liền nhau.",
     "en": "Compare split() and split(\" \") on a string with several spaces in a row."
    },
    "noiDung": {
     "vi": "Ô mở rộng, bảng so sánh.",
     "en": "Extension cell, comparison table."
    },
    "sanPham": {
     "vi": "Bảng so sánh hoàn chỉnh.",
     "en": "A completed comparison table."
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
     "vi": "Kiến thức: các lệnh làm việc với xâu kí tự",
     "en": "Explain: string commands"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu find, split, join song ngữ; đọc mã mẫu tính điểm.",
     "en": "State find, split and join in both languages; read the points sample code."
    },
    "noiDung": {
     "vi": "s.find(x), s.find(x, k); s.split(), s.split(\",\"); \" \".join(A).",
     "en": "s.find(x), s.find(x, k); s.split(), s.split(\",\"); \" \".join(A)."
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
     "vi": "Phản biện mã lấy tên do AI viết dùng sline[1].",
     "en": "Question AI code that takes the name as sline[1]."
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
    "vi": "Bài 25. Một số lệnh làm việc với xâu kí tự",
    "en": "Lesson 25. Some string commands"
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
      "vi": "Đọc chuỗi kết quả các trận đấu → chạy và sửa mã find, split, join trên trang tự học → so sánh split() với split(\" \") → phản biện mã AI lấy nhầm tên",
      "en": "Reading a string of match results → run and edit find, split and join code on the self-study page → compare split() with split(\" \") → question AI code that picks the wrong part of a name"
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
     "Good morning, class. The coach wrote our results as one line: two–one, nil–nil, three–two. How can a program read each match from that line?",
     "Chào cả lớp. Thầy ghi kết quả các trận thành một dòng: 2-1, 0-0, 3-2. Chương trình tách từng trận ra thế nào?"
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
     "substring",
     "/ˈsʌbstrɪŋ/",
     "xâu con"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai25.html (ô Python chạy trên trình duyệt bằng Pyodide; in và find; tách split, nối join; split() và split(\" \"); nhập dãy số, bỏ dấu cách thừa, tách tên và họ đệm; tổng, ƯCLN, đếm bạn trùng tên). Bài cũ (tin10-bai25) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các lệnh find(), split(), join() của xâu kí tự.",
       "en": "**Recognise** the string commands find(), split() and join()."
      },
      {
       "vi": "**Chạy, sửa chương trình tách, nối xâu trên trang tự học** và dùng split() để nhập nhiều số trên một dòng.",
       "en": "**Run and edit programs that split and join strings on the self-study page** and use split() to read several numbers on one line."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã dùng find, split, join.",
       "en": "**Read and explain code with find, split and join in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện lỗi lấy sai phần tử sau khi tách xâu.",
       "en": "**Judge code written by AI**: spot the wrong element taken after splitting."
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
         "vi": "Tình huống chuỗi kết quả trận đấu; dự đoán find",
         "en": "The match-results problem; predict find"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã find, split, join trên trang tự học",
         "en": "Run find, split and join code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng so sánh split() và split(\" \")",
         "en": "A table comparing split() and split(\" \")"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Các lệnh xâu song ngữ",
         "en": "String commands in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã tách tên của AI",
         "en": "Fix the AI name-splitting code"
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
         "vi": "substring",
         "en": "substring"
        },
        {
         "vi": "/ˈsʌbstrɪŋ/",
         "en": "/ˈsʌbstrɪŋ/"
        },
        {
         "vi": "xâu con",
         "en": "xâu con"
        }
       ],
       [
        {
         "vi": "parent string",
         "en": "parent string"
        },
        {
         "vi": "/ˈpeərənt strɪŋ/",
         "en": "/ˈpeərənt strɪŋ/"
        },
        {
         "vi": "xâu mẹ",
         "en": "xâu mẹ"
        }
       ],
       [
        {
         "vi": "find",
         "en": "find"
        },
        {
         "vi": "/faɪnd/",
         "en": "/faɪnd/"
        },
        {
         "vi": "tìm (vị trí)",
         "en": "tìm (vị trí)"
        }
       ],
       [
        {
         "vi": "split",
         "en": "split"
        },
        {
         "vi": "/splɪt/",
         "en": "/splɪt/"
        },
        {
         "vi": "tách",
         "en": "tách"
        }
       ],
       [
        {
         "vi": "join",
         "en": "join"
        },
        {
         "vi": "/dʒɔɪn/",
         "en": "/dʒɔɪn/"
        },
        {
         "vi": "nối",
         "en": "nối"
        }
       ],
       [
        {
         "vi": "separator",
         "en": "separator"
        },
        {
         "vi": "/ˈsepəreɪtə(r)/",
         "en": "/ˈsepəreɪtə(r)/"
        },
        {
         "vi": "kí tự phân tách",
         "en": "kí tự phân tách"
        }
       ],
       [
        {
         "vi": "given name",
         "en": "given name"
        },
        {
         "vi": "/ˈɡɪvn neɪm/",
         "en": "/ˈɡɪvn neɪm/"
        },
        {
         "vi": "tên",
         "en": "tên"
        }
       ],
       [
        {
         "vi": "family name",
         "en": "family name"
        },
        {
         "vi": "/ˈfæməli neɪm/",
         "en": "/ˈfæməli neɪm/"
        },
        {
         "vi": "họ",
         "en": "họ"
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
     "substring",
     "/ˈsʌbstrɪŋ/",
     "xâu con"
    ],
    [
     "parent string",
     "/ˈpeərənt strɪŋ/",
     "xâu mẹ"
    ],
    [
     "find",
     "/faɪnd/",
     "tìm (vị trí)"
    ],
    [
     "split",
     "/splɪt/",
     "tách"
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
    "vi": "Tình huống: chuỗi kết quả các trận",
    "en": "Problem: a line of match results"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thầy ghi kết quả 3 trận thành một xâu: \"2-1,0-0,3-2\". Chương trình cần biết có mấy trận và đội được bao nhiêu điểm (thắng 3, hoà 1, thua 0).",
      "en": "The coach wrote three results as one string: \"2-1,0-0,3-2\". The program must find how many matches there were and how many points we got (win 3, draw 1, loss 0)."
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
        "vi": "Việc làm",
        "en": "Job"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Tách xâu theo dấu phẩy",
         "en": "Split at the commas"
        },
        {
         "vi": "['2-1', '0-0', '3-2']",
         "en": "['2-1'. '0-0'. '3-2']"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Tách mỗi trận theo dấu gạch",
         "en": "Split each match at the dash"
        },
        {
         "vi": "['2', '1'] …",
         "en": "['2'. '1'] …"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "So sánh, cộng điểm",
         "en": "Compare and add points"
        },
        {
         "vi": "3 + 1 + 3 = 7",
         "en": "3 + 1 + 3 = 7"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lệnh nào tách một xâu thành danh sách các phần?",
       "en": "Which command splits a string into a list of parts?"
      },
      "chon": [
       {
        "vi": "split()",
        "en": "split()"
       },
       {
        "vi": "len()",
        "en": "len()"
       },
       {
        "vi": "append()",
        "en": "append()"
       },
       {
        "vi": "print()",
        "en": "print()"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học split(), join() và find().",
       "en": "This lesson covers split(), join() and find()."
      }
     }
    }
   ],
   "giang": [
    [
     "We split one line into many parts.",
     "Ta tách một dòng thành nhiều phần."
    ]
   ],
   "meo": "Có thể dùng kết quả thật của đội bóng trường."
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
      "vi": "s = \"Hà Nội - Đà Nẵng - Hồ Chí Minh\". Lệnh s.find(\"Đà Nẵng\") cho kết quả nào?",
      "en": "s = \"Hà Nội - Đà Nẵng - Hồ Chí Minh\". What does s.find(\"Đà Nẵng\") give?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. True.",
       "en": "A. True."
      },
      {
       "vi": "B. 9.",
       "en": "B. 9."
      },
      {
       "vi": "C. 2.",
       "en": "C. 2."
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
   "meo": "Đáp án B: find trả lại chỉ số kí tự đầu của xâu con (H0 à1 dấu cách 2 … Đ ở chỉ số 9)."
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
       "vi": "Một số lệnh làm việc với xâu kí tự – trang tự học Tin 10 Bài 25 (ô Python chạy trên trình duyệt)",
       "en": "String commands – Tin 10 Lesson 25 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai25.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô khởi động in True rồi 19.",
      "ds": [
       {
        "vi": "Ô ví dụ mục 1: chạy, rồi đổi xâu cần tìm thành một từ không có trong s.",
        "en": "Section 1 examples cell: run it, then search for a word that is not in s."
       },
       {
        "vi": "Ô ví dụ mục 2: chạy, rồi đổi dấu nối \"-\" ở dòng cuối thành \" / \".",
        "en": "Section 2 examples cell: run it, then change the joiner \"-\" on the last line to \" / \"."
       },
       {
        "vi": "Nhiệm vụ 3: chạy với 3 họ tên mẫu, rồi thêm họ tên của em.",
        "en": "Task 3: run with the 3 sample names, then add your own name."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the separator and run it again.",
     "Đổi dấu phân cách rồi chạy lại."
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
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "s.find(\"b\") (s = \"ab bc cd 123 456 00\")",
         "en": "s.find(\"b\") (s = \"ab bc cd 123 456 00\")"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "s.find(\"12\")",
         "en": "s.find(\"12\")"
        },
        {
         "vi": "9",
         "en": "9"
        }
       ],
       [
        {
         "vi": "s.find(\"AB\")",
         "en": "s.find(\"AB\")"
        },
        {
         "vi": "-1",
         "en": "-1"
        }
       ],
       [
        {
         "vi": "\"Tiên học lễ hậu học văn\".split()",
         "en": "\"Tiên học lễ hậu học văn\".split()"
        },
        {
         "vi": "6 phần tử",
         "en": "6 elements"
        }
       ],
       [
        {
         "vi": "\"-\".join(A)",
         "en": "\"-\".join(A)"
        },
        {
         "vi": "Tiên-học-lễ-hậu-học-văn",
         "en": "Tiên-học-lễ-hậu-học-văn"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Minus one means not found.",
     "−1 nghĩa là không tìm thấy."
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
    "vi": "split() hay split(\" \")?",
    "en": "split() or split(\" \")?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chạy ô mở rộng với xâu \"Hôm  nay   trời đẹp\" (có chỗ 2 và 3 dấu cách liền nhau).",
      "en": "Run the extension cell with \"Hôm  nay   trời đẹp\" (it has 2 and 3 spaces in a row)."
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
        "vi": "Danh sách thu được",
        "en": "List"
       },
       {
        "vi": "Số phần tử",
        "en": "Elements"
       }
      ],
      "hang": [
       [
        {
         "vi": "s.split()",
         "en": "s.split()"
        },
        {
         "vi": "['Hôm', 'nay', 'trời', 'đẹp']",
         "en": "['Hôm'. 'nay'. 'trời'. 'đẹp']"
        },
        {
         "vi": "4",
         "en": "4"
        }
       ],
       [
        {
         "vi": "s.split(\" \")",
         "en": "s.split(\" \")"
        },
        {
         "vi": "['Hôm', '', 'nay', '', '', 'trời', 'đẹp']",
         "en": "['Hôm'. ''. 'nay'. ''. ''. 'trời'. 'đẹp']"
        },
        {
         "vi": "7",
         "en": "7"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: split() không tham số tách theo mọi khoảng trắng và bỏ chỗ trống thừa; split(\" \") tách đúng từng dấu cách nên sinh xâu rỗng. Vì vậy Nhiệm vụ 2 dùng \" \".join(s.split()) để bỏ dấu cách thừa.",
      "en": "Conclusion: split() with no argument splits at any run of spaces and drops the gaps; split(\" \") splits at every single space and so makes empty strings. That is why Task 2 uses \" \".join(s.split()) to remove extra spaces."
     }
    }
   ],
   "giang": [
    [
     "Use split with no argument for words.",
     "Tách từ thì dùng split không tham số."
    ]
   ],
   "meo": "Năng lực số: làm sạch dữ liệu văn bản do người dùng gõ."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lệnh find, split, join",
    "en": "find, split and join"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "s.find(x) trả lại chỉ số đầu tiên của xâu con x trong s, không có thì trả lại −1; s.find(x, k) tìm từ chỉ số k.",
       "en": "s.find(x) gives the first index of substring x in s, or −1 if it is not there; s.find(x, k) searches from index k."
      },
      {
       "vi": "s.split() tách s theo khoảng trắng thành danh sách; s.split(\",\") tách theo dấu phẩy.",
       "en": "s.split() splits s at spaces into a list; s.split(\",\") splits at commas."
      },
      {
       "vi": "\"x\".join(A) nối các xâu trong danh sách A thành một xâu, xen giữa là \"x\".",
       "en": "\"x\".join(A) joins the strings in list A into one string, with \"x\" between them."
      }
     ]
    }
   ],
   "giang": [
    [
     "Split makes a list, join makes a string.",
     "split tạo danh sách, join tạo xâu."
    ]
   ],
   "lenh": [
    [
     "Read this string command aloud in English.",
     "Đọc to lệnh xâu này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "separator",
     "/ˈsepəreɪtə/",
     "dấu phân cách"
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
    "vi": "Mã mẫu: tính điểm từ chuỗi kết quả",
    "en": "Sample code: points from the results line"
   },
   "khoi": [
    {
     "ma": {
      "vi": "kq = \"2-1,0-0,3-2\"\ntran = kq.split(\",\")\ndiem = 0\nfor t in tran:\n    so = t.split(\"-\")\n    a = int(so[0])\n    b = int(so[1])\n    if a > b:\n        diem = diem + 3\n    elif a == b:\n        diem = diem + 1\nprint(len(tran), diem)",
      "en": "res = \"2-1,0-0,3-2\"\nmatches = res.split(\",\")\npoints = 0\nfor m in matches:\n    g = m.split(\"-\")\n    a = int(g[0])\n    b = int(g[1])\n    if a > b:\n        points = points + 3\n    elif a == b:\n        points = points + 1\nprint(len(matches), points)"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 3 7 (3 trận, 7 điểm).",
       "en": "Output: 3 7 (3 matches, 7 points)."
      },
      {
       "vi": "Thêm \",1-2\" vào cuối kq rồi chạy lại trong một ô trên trang tự học: in 4 7.",
       "en": "Add \",1-2\" to the end of res and run it again in a cell on the self-study page: it prints 4 7."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Each part becomes a number with int.",
     "Mỗi phần thành số nhờ int."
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
      "vi": "Yêu cầu: in tên (từ cuối) của một họ tên. Chatbot viết:",
      "en": "Task: print the given name (the last word) of a full name. A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "sline = s.split()\nprint(sline[1])",
      "en": "sline = s.split()\nprint(sline[1])"
     }
    },
    {
     "p": {
      "vi": "Thử với s = \"Nguyễn Văn An\".",
      "en": "Try it with s = \"Nguyễn Văn An\"."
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
        "vi": "sline[1] là từ thứ hai (Văn), còn tên là từ cuối: phải dùng sline[len(sline) - 1].",
        "en": "sline[1] is the second word (Văn), but the given name is the last word: use sline[len(sline) - 1]."
       },
       {
        "vi": "split() không tách được tiếng Việt.",
        "en": "split() can't split Vietnamese."
       },
       {
        "vi": "Báo lỗi IndexError với mọi họ tên.",
        "en": "It raises IndexError for every name."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy mã AI trong ô Luyện tập 2 với Trần Thị Bích Ngọc: in Thị thay vì Ngọc. Họ tên dài ngắn khác nhau nên phải lấy phần tử cuối.",
       "en": "Run the AI code in the Practice 2 cell with Trần Thị Bích Ngọc: it prints Thị instead of Ngọc. Names have different lengths, so take the last element."
      }
     }
    }
   ],
   "giang": [
    [
     "Test names of different lengths.",
     "Thử họ tên dài ngắn khác nhau."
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
       "vi": "print(\"-\".join(\"Hôm nay trời đẹp\".split())). Kết quả in ra là",
       "en": "print(\"-\".join(\"Hôm nay trời đẹp\".split())). The output is"
      },
      "chon": [
       {
        "vi": "Hôm-nay-trời-đẹp",
        "en": "Hôm-nay-trời-đẹp"
       },
       {
        "vi": "['Hôm', 'nay', 'trời', 'đẹp']",
        "en": "['Hôm', 'nay', 'trời', 'đẹp']"
       },
       {
        "vi": "Hôm nay trời đẹp-",
        "en": "Hôm nay trời đẹp-"
       },
       {
        "vi": "-Hôm-nay-trời-đẹp-",
        "en": "-Hôm-nay-trời-đẹp-"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "split() cho danh sách 4 từ; \"-\".join nối lại, chỉ xen dấu - giữa các từ.",
       "en": "split() gives a list of 4 words; \"-\".join puts them back with a dash only between words."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 25 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 25 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tách và nối xâu quanh ta",
    "en": "Splitting and joining around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 1: tính tổng các số nhập trên một dòng (1 2.5 3 -0.5 → 6.0).",
       "en": "Practice 1 cell: add numbers typed on one line (1 2.5 3 -0.5 → 6.0)."
      },
      {
       "vi": "Ô Vận dụng 1: ƯCLN của hai số nhập trên một dòng (24 36 → 12).",
       "en": "Application 1 cell: the greatest common divisor of two numbers on one line (24 36 → 12)."
      },
      {
       "vi": "Tệp bảng tính dạng CSV lưu mỗi hàng là các giá trị cách nhau bởi dấu phẩy: đọc vào bằng split(\",\").",
       "en": "A CSV spreadsheet file stores each row as values separated by commas: read it with split(\",\")."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em thấy dữ liệu nào hằng ngày được ngăn cách bằng dấu phẩy hoặc dấu cách?",
      "en": "Discuss: what everyday data is separated by commas or spaces?"
     }
    }
   ],
   "giang": [
    [
     "Real data often comes as one long line.",
     "Dữ liệu thật thường là một dòng dài."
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
        "substring",
        "xâu con"
       ],
       [
        "parent string",
        "xâu mẹ"
       ],
       [
        "find",
        "tìm (vị trí)"
       ],
       [
        "split",
        "tách"
       ],
       [
        "join",
        "nối"
       ],
       [
        "separator",
        "kí tự phân tách"
       ],
       [
        "given name",
        "tên"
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
       "vi": "\"abcabc\".find(\"c\") cho kết quả gì?",
       "en": "What does \"abcabc\".find(\"c\") give?"
      },
      {
       "vi": "Viết lệnh tách xâu \"7,8,9\" thành danh sách.",
       "en": "Write the command that splits \"7,8,9\" into a list."
      },
      {
       "vi": "join làm gì? Viết một ví dụ.",
       "en": "What does join do? Give an example."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: 2. Câu 2: \"7,8,9\".split(\",\").",
      "en": "Answer to question 1: 2. Question 2: \"7,8,9\".split(\",\")."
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
      "vi": "Bài sau: hàm trong Python. Về nhà làm hết các ô trên trang tự học Bài 25 và đề tự luyện.",
      "en": "Next lesson: functions in Python. At home, finish the cells on the Lesson 25 self-study page and the practice test."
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
