/* Bài giảng song ngữ – Bài 24. Xâu kí tự – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai24.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: "Thời khoá biểu": len = 14, s[0] = T, s[10] = b. "Minh Khoa": 8 chữ cái (không tính dấu cách) → 80 nghìn đồng. Nhiệm vụ 2 với abc10xyz và 0101: có chứa '10'. Mã AI range(len(S)) với S = abc1 báo IndexError. "Lop 10A": len = 7, s[4] = 1. Luyện tập 1 với Python: Pyt. Lớp 10A1 có chữ số. Vận dụng 1: XYZ chèn vào abcdef tại 3 → abcXYZdef. Vận dụng 2: 2 bạn có tên chứa Hương (Hường không tính).
   Bài cũ tin10-bai24 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai24-moi",
 "tieuDe": {
  "vi": "Bài 24. Xâu kí tự (khung Góc Lý Tin)",
  "en": "Lesson 24. Strings (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng giá in tên lên áo đấu (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A price list for printing names on shirts (printed or projected) for the opening problem."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, so sánh xâu và danh sách bằng tiếng Anh, ô “Try it” và Worksheet 24. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “s[0] is the first character”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, comparing strings and lists in English, the “Try it” cells and Worksheet 24. Beginner classes: Level 1 – only the word list and the frame “s[0] is the first character”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "string",
     "am": "/strɪŋ/",
     "nghia": "xâu kí tự",
     "cau": "A string is a sequence of characters."
    },
    {
     "tu": "character",
     "am": "/ˈkærəktə(r)/",
     "nghia": "kí tự",
     "cau": "s[0] is the first character of s."
    },
    {
     "tu": "empty string",
     "am": "/ˈempti strɪŋ/",
     "nghia": "xâu rỗng",
     "cau": "\"\" is an empty string."
    },
    {
     "tu": "Unicode",
     "am": "/ˈjuːnɪkəʊd/",
     "nghia": "bảng mã Unicode",
     "cau": "Python strings use Unicode, so they can store Vietnamese."
    },
    {
     "tu": "substring",
     "am": "/ˈsʌbstrɪŋ/",
     "nghia": "xâu con",
     "cau": "\"Nam\" is a substring of \"Việt Nam\"."
    },
    {
     "tu": "traverse",
     "am": "/trəˈvɜːs/",
     "nghia": "duyệt",
     "cau": "Traverse the string to count the letters."
    },
    {
     "tu": "digit",
     "am": "/ˈdɪdʒɪt/",
     "nghia": "chữ số",
     "cau": "Check whether the string has a digit."
    },
    {
     "tu": "immutable",
     "am": "/ɪˈmjuːtəbl/",
     "nghia": "không thay đổi được",
     "cau": "Strings are immutable: s[0] = \"A\" gives an error."
    },
    {
     "tu": "full name",
     "am": "/fʊl neɪm/",
     "nghia": "họ và tên",
     "cau": "Store each full name as a string."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả xâu",
       "en": "Describing a string"
      },
      "mau": [
       "The string s has 8 characters.",
       "s[0] is the first character and s[-1] is the last."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh xâu và danh sách",
       "en": "Comparing strings and lists"
      },
      "mau": [
       "Like a list, a string has indexes.",
       "Unlike a list, we cannot change a character of a string."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra xâu con",
       "en": "Checking substrings"
      },
      "mau": [
       "\"an\" in \"Lan\" is True.",
       "The name contains \"Hương\", so we count it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lỗi",
       "en": "Explaining errors"
      },
      "mau": [
       "Python shows a TypeError because strings cannot be changed.",
       "The index is out of range because the string is too short."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi so sánh xâu với danh sách, giải thích lỗi TypeError khi gán kí tự và mô tả cách tìm tên trong danh sách học sinh.",
     "en": "Students use English when they compare strings with lists, explain the TypeError when assigning a character and describe how to find names in a student list."
    }
   },
   "c4": {
    "content": {
     "vi": "Kiểu xâu, độ dài, chỉ số; xâu và danh sách; hai cách duyệt xâu; toán tử in kiểm tra xâu con; danh sách họ tên; tìm chữ số; chèn xâu; đếm học sinh tên Hương.",
     "en": "The string type, length, indexes; strings vs lists; two ways to traverse; in for substrings; a list of full names; finding digits; inserting strings; counting students named Hương."
    },
    "communication": {
     "vi": "Mô tả xâu, so sánh, kiểm tra xâu con, giải thích lỗi.",
     "en": "Describe strings, compare, check substrings, explain errors."
    },
    "cognition": {
     "vi": "Chọn cách duyệt phù hợp; dùng cờ hiệu (flag) và break.",
     "en": "Choose suitable traversals; use flags and break."
    },
    "culture": {
     "vi": "Xử lí tên tiếng Việt có dấu; giữ kín dữ liệu học sinh thật.",
     "en": "Work with Vietnamese names with accents; keep real student data private."
    }
   },
   "phieu": {
    "tomTat": [
     "A string is a sequence of characters in quotation marks; Python uses Unicode, so Vietnamese works. \"\" is an empty string.",
     "len(s) gives the number of characters; s[i] is the character at index i (from 0).",
     "Strings are like lists (indexes, len, traversal) but immutable: you cannot change s[i].",
     "Traverse a string by index (for i in range(len(s))) or by character (for ch in s).",
     "s1 in s2 is True if s1 is a substring of s2 (same characters in the same order)."
    ],
    "viDu": {
     "de": "Check whether a string s contains a digit.",
     "buoc": [
      "Step 1 – s = input(\"s = \"); found = False",
      "Step 2 – for ch in s: if ch in \"0123456789\": found = True; break",
      "Step 3 – print(\"Yes\" if found else \"No\"). Test \"abc5\" → Yes; \"hello\" → No."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "s = \"Python\". What is s[2]?",
      "chon": [
       "y",
       "t",
       "P",
       "h"
      ],
      "dung": 1,
      "dap": "B. t."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "character",
        "kí tự"
       ],
       [
        "substring",
        "xâu con"
       ],
       [
        "empty string",
        "xâu rỗng"
       ],
       [
        "digit",
        "chữ số"
       ]
      ],
      "dap": "1 – kí tự; 2 – xâu con; 3 – xâu rỗng; 4 – chữ số."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "len(\"Hà Nội\") is 6.",
        "dung": true
       },
       {
        "en": "s[0] = \"A\" changes the first character of s.",
        "dung": false
       },
       {
        "en": "\"on\" in \"Python\" is True.",
        "dung": true
       },
       {
        "en": "\"PY\" in \"Python\" is True.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F (Python is case-sensitive)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blank to count the letters a in s: c = 0; for ch in s: if ch ______ \"a\": c = c + 1",
      "dap": "==."
     },
     {
      "loai": "giaiThich",
      "de": "Give one similarity and one difference between strings and lists. Write in English.",
      "dap": "Example: Both have indexes and can be traversed. But a list can be changed, while a string cannot."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 24 (Xâu kí tự)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Truy cập kí tự theo chỉ số; dùng len().",
      "en": "Accesses characters by index; uses len()."
     },
     {
      "vi": "Duyệt xâu theo hai cách; kiểm tra xâu con bằng in.",
      "en": "Traverses strings in two ways; checks substrings with in."
     },
     {
      "vi": "Giải được bài tìm chữ số, chèn xâu, đếm tên.",
      "en": "Solves finding digits, inserting strings and counting names."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: string, character, substring, empty string, digit.",
      "en": "Uses the key words correctly: string, character, substring, empty string, digit."
     },
     {
      "vi": "So sánh xâu với danh sách bằng “Like … / Unlike …”.",
      "en": "Compares strings and lists with “Like … / Unlike …”."
     }
    ],
    "exit": [
     {
      "vi": "s = \"Tin học\". Viết len(s) và s[-1].",
      "en": "s = \"Tin học\". Write len(s) and s[-1]."
     },
     {
      "vi": "Viết biểu thức kiểm tra \"học\" có trong s.",
      "en": "Write an expression that checks \"học\" is in s."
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
     "vi": "Đặt tình huống đếm chữ in lên áo; dự đoán len(\"Thời khoá biểu\").",
     "en": "Set the shirt-letter problem; predict len(\"Thời khoá biểu\")."
    },
    "noiDung": {
     "vi": "Bảng giá; câu dự đoán.",
     "en": "Price list; prediction question."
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
     "vi": "Chạy ô khởi động, Nhiệm vụ 2 cách 1 và cách 2; đổi xâu và chạy lại.",
     "en": "Run the warm-up cell and Task 2 methods 1 and 2; change the string and run again."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai24.html; bảng kết quả.",
     "en": "Page tin-hoc/tin10-bai24.html; output table."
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
     "vi": "Lập bảng chỉ số cho xâu \"Python\"; tìm chỉ số cuối; thử gán s[0].",
     "en": "Make an index table for \"Python\"; find the last index; try assigning s[0]."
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
     "vi": "Kiến thức: xâu kí tự",
     "en": "Explain: strings"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm xâu, len, chỉ số, in, phép nối song ngữ; đọc mã mẫu.",
     "en": "State what a string is, len, indexes, in and joining in both languages; read sample code."
    },
    "noiDung": {
     "vi": "s = \"…\"; len(s); s[i]; for ch in s; s1 in s2; s1 + s2.",
     "en": "s = \"…\"; len(s); s[i]; for ch in s; s1 in s2; s1 + s2."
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
     "vi": "Phản biện mã tìm xâu con \"10\" do AI viết, vượt chỉ số.",
     "en": "Question AI code for finding \"10\" that goes past the end."
    },
    "noiDung": {
     "vi": "Mã của AI, ô Nhiệm vụ 2 cách 1.",
     "en": "The AI code and the Task 2 method 1 cell."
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
    "vi": "Bài 24. Xâu kí tự",
    "en": "Lesson 24. Strings"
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
      "vi": "In tên lên áo đấu → chạy và sửa mã xâu kí tự trên trang tự học → lập bảng chỉ số từng kí tự → phản biện mã AI vượt quá chỉ số cuối",
      "en": "Printing names on football shirts → run and edit string code on the self-study page → make an index table for each character → question AI code that goes past the last index"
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
     "Good morning, class. The shop charges ten thousand dong for each letter printed on a shirt. How can a program count the letters in a name?",
     "Chào cả lớp. Cửa hàng tính 10 nghìn đồng cho mỗi chữ in trên áo. Chương trình đếm số chữ trong một cái tên thế nào?"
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
     "string",
     "/strɪŋ/",
     "xâu kí tự"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô Python chạy ngay trên trình duyệt) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai24.html (ô Python chạy trên trình duyệt bằng Pyodide; độ dài, chỉ số, duyệt xâu; danh sách họ tên; tìm xâu con \"10\" hai cách; ba kí tự đầu; có chữ số không; chèn xâu; đếm tên Hương). Bài cũ (tin10-bai24) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** xâu kí tự, độ dài len(), chỉ số kí tự, toán tử in và phép nối xâu.",
       "en": "**Recognise** strings, len(), character indexes, the in operator and joining strings."
      },
      {
       "vi": "**Chạy, sửa chương trình xử lí xâu trên trang tự học** và duyệt xâu theo chỉ số hoặc theo kí tự.",
       "en": "**Run and edit string programs on the self-study page** and go through a string by index or by character."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đoạn mã xử lí xâu; biết xâu không sửa được từng kí tự.",
       "en": "**Read and explain string code in Vietnamese and in English**; know that a string's characters cannot be changed one by one."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện lỗi chỉ số vượt quá cuối xâu.",
       "en": "**Judge code written by AI**: spot an index that runs past the end of the string."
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
         "vi": "Tình huống in tên lên áo; dự đoán len()",
         "en": "The shirt-printing problem; predict len()"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Chạy mã xâu trên trang tự học",
         "en": "Run string code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng chỉ số kí tự",
         "en": "A character index table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Xâu kí tự song ngữ",
         "en": "Strings in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã tìm \"10\" của AI",
         "en": "Fix the AI code that looks for \"10\""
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
       ],
       [
        {
         "vi": "empty string",
         "en": "empty string"
        },
        {
         "vi": "/ˈempti strɪŋ/",
         "en": "/ˈempti strɪŋ/"
        },
        {
         "vi": "xâu rỗng",
         "en": "xâu rỗng"
        }
       ],
       [
        {
         "vi": "Unicode",
         "en": "Unicode"
        },
        {
         "vi": "/ˈjuːnɪkəʊd/",
         "en": "/ˈjuːnɪkəʊd/"
        },
        {
         "vi": "bảng mã Unicode",
         "en": "bảng mã Unicode"
        }
       ],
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
         "vi": "traverse",
         "en": "traverse"
        },
        {
         "vi": "/trəˈvɜːs/",
         "en": "/trəˈvɜːs/"
        },
        {
         "vi": "duyệt",
         "en": "duyệt"
        }
       ],
       [
        {
         "vi": "digit",
         "en": "digit"
        },
        {
         "vi": "/ˈdɪdʒɪt/",
         "en": "/ˈdɪdʒɪt/"
        },
        {
         "vi": "chữ số",
         "en": "chữ số"
        }
       ],
       [
        {
         "vi": "immutable",
         "en": "immutable"
        },
        {
         "vi": "/ɪˈmjuːtəbl/",
         "en": "/ɪˈmjuːtəbl/"
        },
        {
         "vi": "không thay đổi được",
         "en": "không thay đổi được"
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
     "string",
     "/strɪŋ/",
     "xâu kí tự"
    ],
    [
     "character",
     "/ˈkærəktə(r)/",
     "kí tự"
    ],
    [
     "empty string",
     "/ˈempti strɪŋ/",
     "xâu rỗng"
    ],
    [
     "Unicode",
     "/ˈjuːnɪkəʊd/",
     "bảng mã Unicode"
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
    "vi": "Tình huống: in tên lên áo đấu",
    "en": "Problem: names on football shirts"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cửa hàng in tên lên áo đấu tính 10 nghìn đồng mỗi chữ cái, dấu cách không tính tiền. Áo của bạn Minh Khoa hết bao nhiêu tiền?",
      "en": "The shop charges 10 thousand dong per letter printed on a shirt; spaces are free. How much is Minh Khoa's shirt?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tên in trên áo",
        "en": "Name on the shirt"
       },
       {
        "vi": "Số kí tự (cả dấu cách)",
        "en": "Characters (with spaces)"
       },
       {
        "vi": "Số chữ cái",
        "en": "Letters"
       },
       {
        "vi": "Tiền (nghìn đồng)",
        "en": "Cost (thousand dong)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Minh Khoa",
         "en": "Minh Khoa"
        },
        {
         "vi": "9",
         "en": "9"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "80",
         "en": "80"
        }
       ],
       [
        {
         "vi": "An",
         "en": "An"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "tên của em",
         "en": "your name"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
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
       "vi": "Để máy tính đếm chữ cái trong một cái tên, chương trình cần",
       "en": "To count the letters in a name, the program needs"
      },
      "chon": [
       {
        "vi": "coi tên là một dãy kí tự và duyệt từng kí tự.",
        "en": "to treat the name as a sequence of characters and go through each one."
       },
       {
        "vi": "đổi tên thành số.",
        "en": "to turn the name into a number."
       },
       {
        "vi": "đếm bằng mắt.",
        "en": "to count by eye."
       },
       {
        "vi": "chỉ đọc chữ đầu tiên.",
        "en": "to read only the first letter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một dãy kí tự như vậy gọi là xâu kí tự (string).",
       "en": "Such a sequence of characters is called a string."
      }
     }
    }
   ],
   "giang": [
    [
     "A name is a string of characters.",
     "Một cái tên là một xâu kí tự."
    ]
   ],
   "meo": "Cho học sinh tính giá in tên chính mình."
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
      "vi": "s = \"Thời khoá biểu\". Lệnh print(len(s)) in ra bao nhiêu?",
      "en": "s = \"Thời khoá biểu\". What does print(len(s)) show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 12.",
       "en": "A. 12."
      },
      {
       "vi": "B. 14.",
       "en": "B. 14."
      },
      {
       "vi": "C. 3.",
       "en": "C. 3."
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
   "meo": "Đáp án B: len đếm cả 2 dấu cách; mỗi chữ có dấu tiếng Việt vẫn là một kí tự."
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
       "vi": "Xâu kí tự – trang tự học Tin 10 Bài 24 (ô Python chạy trên trình duyệt)",
       "en": "Strings – Tin 10 Lesson 24 self-study page (Python cells in the browser)"
      },
      "url": "../tin-hoc/tin10-bai24.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô chạy Python ngay trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu mã các ô trên trang; ô khởi động in 14 rồi T b.",
      "ds": [
       {
        "vi": "Ô khởi động: chạy, rồi đổi xâu s thành tên của em.",
        "en": "Warm-up cell: run it, then change s to your own name."
       },
       {
        "vi": "Nhiệm vụ 2 cách 1: chạy với abc10xyz, rồi thử 1 0 2 (có dấu cách).",
        "en": "Task 2 method 1: run with abc10xyz, then try 1 0 2 (with spaces)."
       },
       {
        "vi": "Nhiệm vụ 2 cách 2 (toán tử in): chạy với 0101, rồi thử 0110 và 111.",
        "en": "Task 2 method 2 (the in operator): run with 0101, then try 0110 and 111."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Type your own name and run it.",
     "Gõ tên của em rồi chạy."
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
        "vi": "Dữ liệu",
        "en": "Data"
       },
       {
        "vi": "Kết quả",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khởi động",
         "en": "Warm-up"
        },
        {
         "vi": "Thời khoá biểu",
         "en": "Thời khoá biểu"
        },
        {
         "vi": "14, T b",
         "en": "14. T b"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "abc10xyz",
         "en": "abc10xyz"
        },
        {
         "vi": "có chứa '10'",
         "en": "contains '10'"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "1 0 2",
         "en": "1 0 2"
        },
        {
         "vi": "không chứa '10'",
         "en": "does not contain '10'"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "0110",
         "en": "0110"
        },
        {
         "vi": "có chứa '10'",
         "en": "contains '10'"
        }
       ],
       [
        {
         "vi": "Nhiệm vụ 2",
         "en": "Task 2"
        },
        {
         "vi": "111",
         "en": "111"
        },
        {
         "vi": "không chứa '10'",
         "en": "does not contain '10'"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A space is a character too.",
     "Dấu cách cũng là một kí tự."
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
    "vi": "Chỉ số của từng kí tự",
    "en": "The index of each character"
   },
   "khoi": [
    {
     "p": {
      "vi": "s = \"Python\". Điền bảng, rồi chạy thử s[6] và s[0] = \"p\" trong một ô.",
      "en": "s = \"Python\". Fill in the table, then try s[6] and s[0] = \"p\" in a cell."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Chỉ số",
        "en": "Index"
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
       }
      ],
      "hang": [
       [
        {
         "vi": "Kí tự",
         "en": "Character"
        },
        {
         "vi": "P",
         "en": "P"
        },
        {
         "vi": "y",
         "en": "y"
        },
        {
         "vi": "t",
         "en": "t"
        },
        {
         "vi": "h",
         "en": "h"
        },
        {
         "vi": "o",
         "en": "o"
        },
        {
         "vi": "n",
         "en": "n"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: len(s) = 6, chỉ số từ 0 đến 5 = len(s) − 1; s[6] báo IndexError. s[0] = \"p\" báo TypeError: không sửa được từng kí tự của xâu, muốn đổi phải tạo xâu mới bằng phép nối.",
      "en": "Conclusion: len(s) = 6 and the indexes run from 0 to 5 = len(s) − 1; s[6] raises IndexError. s[0] = \"p\" raises TypeError: a string's characters can't be changed one by one, so we build a new string by joining."
     }
    }
   ],
   "giang": [
    [
     "Strings work like lists, but you cannot change them.",
     "Xâu giống danh sách nhưng không sửa được."
    ]
   ],
   "meo": "Năng lực số: đọc thông báo lỗi IndexError, TypeError và tìm cách sửa."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Xâu kí tự",
    "en": "Strings"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Xâu là dãy kí tự viết trong cặp nháy \"…\" hoặc '…'. len(s) cho số kí tự (kể cả dấu cách); s[i] là kí tự chỉ số i, từ 0 đến len(s) − 1.",
       "en": "A string is a sequence of characters in quotes \"…\" or '…'. len(s) gives the number of characters (spaces included); s[i] is the character at index i, from 0 to len(s) − 1."
      },
      {
       "vi": "Duyệt xâu: for i in range(len(s)): s[i], hoặc for ch in s: ch. Không gán được s[i] = …",
       "en": "Going through a string: for i in range(len(s)): s[i], or for ch in s: ch. You cannot assign s[i] = …"
      },
      {
       "vi": "s1 in s2 cho True nếu s1 là xâu con của s2. s1 + s2 nối hai xâu thành xâu mới.",
       "en": "s1 in s2 gives True if s1 is a substring of s2. s1 + s2 joins two strings into a new one."
      }
     ]
    }
   ],
   "giang": [
    [
     "Put a string inside quotes.",
     "Đặt xâu trong dấu nháy."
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
     "substring",
     "/ˈsʌbstrɪŋ/",
     "xâu con"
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
    "vi": "Mã mẫu: tiền in tên lên áo",
    "en": "Sample code: shirt printing cost"
   },
   "khoi": [
    {
     "ma": {
      "vi": "ten = \"Minh Khoa\"\nso_chu = 0\nfor ch in ten:\n    if ch != \" \":\n        so_chu = so_chu + 1\nprint(so_chu, so_chu * 10)",
      "en": "name = \"Minh Khoa\"\nletters = 0\nfor ch in name:\n    if ch != \" \":\n        letters = letters + 1\nprint(letters, letters * 10)"
     }
    },
    {
     "ds": [
      {
       "vi": "Kết quả: 8 80 (8 chữ cái, 80 nghìn đồng).",
       "en": "Output: 8 80 (8 letters, 80 thousand dong)."
      },
      {
       "vi": "Đổi tên thành tên của em rồi chạy trong ô khởi động trên trang tự học.",
       "en": "Change the name to yours and run it in the warm-up cell on the self-study page."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Skip the spaces when you count.",
     "Bỏ qua dấu cách khi đếm."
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
      "vi": "Yêu cầu: kiểm tra S có chứa \"10\" không. Chatbot viết:",
      "en": "Task: check whether S contains \"10\". A chatbot writes:"
     }
    },
    {
     "ma": {
      "vi": "for i in range(len(S)):\n    if S[i] == \"1\" and S[i+1] == \"0\":\n        …",
      "en": "for i in range(len(S)):\n    if S[i] == \"1\" and S[i+1] == \"0\":\n        …"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thử với S = \"abc1\" thì sao?",
       "en": "What happens with S = \"abc1\"?"
      },
      "chon": [
       {
        "vi": "Báo lỗi IndexError: khi i = 3 thì S[i+1] = S[4] không tồn tại.",
        "en": "IndexError: when i = 3, S[i+1] = S[4] does not exist."
       },
       {
        "vi": "In “có chứa 10”.",
        "en": "It prints “contains 10”."
       },
       {
        "vi": "In “không chứa 10”.",
        "en": "It prints “does not contain 10”."
       },
       {
        "vi": "Vòng lặp chạy mãi.",
        "en": "The loop never ends."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mã trên trang dùng range(len(S) - 1) nên đúng. Sửa ô cách 1 thành range(len(S)) rồi nhập abc1 để thấy lỗi.",
       "en": "The page's code uses range(len(S) - 1), so it is correct. Change method 1 to range(len(S)) and enter abc1 to see the error."
      }
     }
    }
   ],
   "giang": [
    [
     "Test a string that ends with the first letter.",
     "Thử xâu kết thúc bằng kí tự cần tìm."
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
      "vi": "s = \"Lop 10A\"\nprint(len(s), s[4])",
      "en": "s = \"Lop 10A\"\nprint(len(s), s[4])"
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
        "vi": "7 1",
        "en": "7 1"
       },
       {
        "vi": "6 1",
        "en": "6 1"
       },
       {
        "vi": "7 0",
        "en": "7 0"
       },
       {
        "vi": "6 space",
        "en": "6 space"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Có 7 kí tự (tính dấu cách); s[4] là chữ số 1 (L0 o1 p2 dấu cách 3, 1 ở chỉ số 4).",
       "en": "There are 7 characters (counting the space); s[4] is the digit 1 (L0 o1 p2, space 3, 1 at index 4)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 24 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 24 practice test with solutions on Góc Lý Tin."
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
    "vi": "Xâu kí tự quanh ta",
    "en": "Strings around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ô Luyện tập 2: kiểm tra xâu có chữ số không (Lớp 10A1 có).",
       "en": "Practice 2 cell: check whether a string has a digit (Lớp 10A1 does)."
      },
      {
       "vi": "Ô Vận dụng 2: đếm số bạn tên Hương (với dữ liệu mẫu ra 2, vì Hường là tên khác).",
       "en": "Application 2 cell: count the students called Hương (2 with the sample data, since Hường is a different name)."
      },
      {
       "vi": "Ô tìm kiếm trên điện thoại kiểm tra từ em gõ có nằm trong tên bài hát không: đó là toán tử in.",
       "en": "A phone search box checks whether your word is inside a song title: that is the in operator."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao “Hương” in “Phạm Thị Hường” cho False?",
      "en": "Discuss: why does “Hương” in “Phạm Thị Hường” give False?"
     }
    }
   ],
   "giang": [
    [
     "Every accent mark matters.",
     "Mỗi dấu thanh đều quan trọng."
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
        "string",
        "xâu kí tự"
       ],
       [
        "character",
        "kí tự"
       ],
       [
        "empty string",
        "xâu rỗng"
       ],
       [
        "Unicode",
        "bảng mã Unicode"
       ],
       [
        "substring",
        "xâu con"
       ],
       [
        "traverse",
        "duyệt"
       ],
       [
        "digit",
        "chữ số"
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
       "vi": "Viết một xâu là tên trường em và lệnh in độ dài của nó.",
       "en": "Write a string with your school's name and the command that prints its length."
      },
      {
       "vi": "Vì sao lệnh s[0] = \"A\" báo lỗi?",
       "en": "Why does s[0] = \"A\" give an error?"
      },
      {
       "vi": "\"ab\" in \"cabd\" cho kết quả gì?",
       "en": "What does \"ab\" in \"cabd\" give?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: xâu không cho sửa từng kí tự (TypeError). Câu 3: True.",
      "en": "Answer to question 2: a string's characters can't be changed (TypeError). Question 3: True."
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
      "vi": "Bài sau: một số lệnh làm việc với xâu (find, split, join). Về nhà làm hết các ô trên trang tự học Bài 24 và đề tự luyện.",
      "en": "Next lesson: string commands (find, split, join). At home, finish the cells on the Lesson 24 self-study page and the practice test."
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
