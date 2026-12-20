/* Bài giảng song ngữ – Bài 9. Tạo danh sách, bảng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai09.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: <ol type="A" start="3"> với ba mục hiện C. D. E. Bảng lịch câu lạc bộ: 7 hàng × 7 cột; hàng 1 có 3 ô (Câu lạc bộ rowspan=2, Ngày trong tuần colspan=5, Địa điểm rowspan=2), hàng 2 có 5 ô (Thứ Hai đến Thứ Sáu), 5 hàng sau mỗi hàng 7 ô. Bảng của AI thiếu colspan="5" nên hàng đầu chỉ chiếm 3 cột, các cột lệch. Bảng 3 hàng, mỗi hàng 4 ô td có 12 ô.
   Bài cũ tin12-bai09 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai09-moi",
 "tomTat": "../tin-hoc/tin12-bai09.html",
 "tieuDe": {
  "vi": "Bài 9. Tạo danh sách, bảng (khung Góc Lý Tin)",
  "en": "Lesson 9. Making lists and tables (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng xếp hạng một giải bóng đá (in hoặc chiếu) làm tình huống mở đầu.",
     "en": "A football league table (printed or projected) for the opening problem."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu; mạng Internet để mở trang tự học Tin có ô thử mã HTML, CSS (bấm Thử mã này rồi Xem trang).",
     "en": "Computer, TV or projector; Internet for the Tin self-study page with HTML and CSS try-it cells (press Try this code, then View page)."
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
    "vi": "Mức 3: tên thẻ là viết tắt tiếng Anh (ol = ordered list, li = list item, tr = table row, td = table data…), nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 9. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ của thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: tag names are English short forms (ol = ordered list, li = list item, tr = table row, td = table data…), so much can be taught in English; word list (slide 4), Worksheet 9. New classes: Level 2 – teach in Vietnamese and read full tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 9; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "ordered list",
     "am": "/ˈɔːdəd lɪst/",
     "nghia": "danh sách có thứ tự",
     "cau": "An ordered list numbers its items."
    },
    {
     "tu": "unordered list",
     "am": "/ʌnˈɔːdəd lɪst/",
     "nghia": "danh sách không có thứ tự",
     "cau": "An unordered list uses bullets."
    },
    {
     "tu": "bullet",
     "am": "/ˈbʊlɪt/",
     "nghia": "dấu đầu dòng",
     "cau": "Change the bullet to a square."
    },
    {
     "tu": "nested list",
     "am": "/ˈnestɪd lɪst/",
     "nghia": "danh sách lồng nhau",
     "cau": "Put the nested list inside li."
    },
    {
     "tu": "row",
     "am": "/rəʊ/",
     "nghia": "hàng",
     "cau": "Each row is a tr element."
    },
    {
     "tu": "column",
     "am": "/ˈkɒləm/",
     "nghia": "cột",
     "cau": "The number of cells sets the columns."
    },
    {
     "tu": "cell",
     "am": "/sel/",
     "nghia": "ô",
     "cau": "A data cell is td."
    },
    {
     "tu": "merge",
     "am": "/mɜːdʒ/",
     "nghia": "gộp",
     "cau": "Use colspan to merge three columns."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Chọn cách trình bày",
       "en": "Choosing a layout"
      },
      "mau": [
       "We should use a table because each item has many details.",
       "A list is better when order matters."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả bảng",
       "en": "Describing a table"
      },
      "mau": [
       "The table has seven rows and seven columns.",
       "This cell spans two rows."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn lồng danh sách",
       "en": "Explaining nesting"
      },
      "mau": [
       "Put the sub-list before the closing li tag.",
       "The second list starts at four."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thẻ, kết quả hai chương trình, và khi mô tả số hàng, số cột, ô gộp.",
     "en": "Ss use English when they read tag names and program results, and when they describe rows, columns and merged cells."
    }
   },
   "c4": {
    "content": {
     "vi": "Danh sách ol (type, start), ul (list-style-type), li; danh sách mô tả dl, dt, dd; danh sách lồng nhau; bảng table, caption, tr, th, td; rowspan, colspan; định dạng bảng.",
     "en": "Lists ol (type, start), ul (list-style-type), li; description lists dl, dt, dd; nested lists; tables table, caption, tr, th, td; rowspan, colspan; table formatting."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để chọn cách trình bày, mô tả bảng và hướng dẫn lồng danh sách.",
     "en": "Use the frames in b) to choose layouts, describe tables and explain nesting."
    },
    "cognition": {
     "vi": "Chọn danh sách hay bảng cho từng loại dữ liệu; đếm ô khi gộp hàng, cột.",
     "en": "Choose lists or tables for each kind of data; count cells when merging rows and columns."
    },
    "culture": {
     "vi": "Các câu lạc bộ, môn học, hội chợ ẩm thực của trường; bảng điểm Việt Nam.",
     "en": "School clubs, subjects and food fairs; Vietnamese mark sheets."
    }
   },
   "phieu": {
    "tomTat": [
     "Ordered list <ol> (type: 1, a, A, i, I; start); unordered list <ul> (list-style-type: disc, circle, square, none); each item is <li>.",
     "Description list: <dl> holds pairs of <dt> (term) and <dd> (description).",
     "Nested list: put the sub-list inside the parent's <li>…</li>.",
     "Table: <table> → rows <tr> → cells <th> (header) or <td> (data); <caption> is the title; rowspan merges rows, colspan merges columns."
    ],
    "viDu": {
     "de": "A mark sheet: Name spans 2 rows, Marks spans 3 columns. How many cells do you write in rows 1 and 2?",
     "buoc": [
      "Step 1 – Row 1: Name (rowspan=\"2\") and Marks (colspan=\"3\"): 2 cells, covering 4 columns.",
      "Step 2 – Row 2: the first column is taken by Name, so write only Maths, Physics, Chemistry: 3 cells.",
      "Step 3 – Data rows: 4 cells each."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which code shows items C, D, E?",
      "chon": [
       "<ol type=\"A\">",
       "<ol type=\"A\" start=\"3\">",
       "<ul type=\"A\">",
       "<ol start=\"C\">"
      ],
      "dung": 1,
      "dap": "B. type A uses capital letters; start 3 begins at C."
     },
     {
      "loai": "ghep",
      "de": "Match each tag with its meaning.",
      "cap": [
       [
        "<li>",
        "mục danh sách"
       ],
       [
        "<tr>",
        "hàng của bảng"
       ],
       [
        "<th>",
        "ô tiêu đề"
       ],
       [
        "<dd>",
        "phần mô tả"
       ]
      ],
      "dap": "1 – mục danh sách; 2 – hàng của bảng; 3 – ô tiêu đề; 4 – phần mô tả."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "rowspan merges cells vertically.",
        "dung": true
       },
       {
        "en": "A nested list goes after the parent's </li>.",
        "dung": false
       },
       {
        "en": "<caption> comes right after <table>.",
        "dung": true
       },
       {
        "en": "list-style-type: square works on <ol> to show numbers.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A table has 2 header rows and 5 club rows; columns are Club, 5 weekdays and Place. How many rows and columns?",
      "dap": "7 rows and 7 columns."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a food fair price list should be a table, not a list.",
      "dap": "Each dish has several details (price, quantity, total); a table lines them up in columns so they are easy to compare and add."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 9; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tạo được danh sách ol, ul, dl và danh sách lồng nhau.",
      "en": "Makes ol, ul and dl lists and nested lists."
     },
     {
      "vi": "Tạo được bảng có caption, th, td.",
      "en": "Makes a table with caption, th and td."
     },
     {
      "vi": "Gộp ô đúng bằng rowspan, colspan và đếm đúng số ô mỗi hàng.",
      "en": "Merges cells with rowspan and colspan and counts cells per row correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng row, column, cell, spans two rows.",
      "en": "Uses row, column, cell and spans two rows correctly."
     },
     {
      "vi": "Đọc đúng tên đầy đủ: ordered list, list item, table row, table data.",
      "en": "Says the full names: ordered list, list item, table row, table data."
     }
    ],
    "exit": [
     {
      "vi": "Viết mã danh sách đánh số i, ii, iii gồm ba môn học.",
      "en": "Write a list numbered i, ii, iii with three subjects."
     },
     {
      "vi": "Nêu khác nhau giữa rowspan và colspan.",
      "en": "Explain the difference between rowspan and colspan."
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
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống trình bày danh sách cầu thủ, bảng xếp hạng; dự đoán kết quả ol type start.",
     "en": "Set the squad list and league table problem; predict ol with type and start."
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
      "vi": "GV giao nhiệm vụ (slide 1–6): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–6): present a real-life situation or puzzle and ask groups to predict the result.",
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
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Thử danh sách có thứ tự (đổi ol thành ul), ol type start, bảng lịch câu lạc bộ.",
     "en": "Try the ordered list (change ol to ul), ol with type and start, and the club timetable."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai09.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai09.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng mã – kết quả.",
     "en": "A code–result table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn mở trang tự học, bấm Thử mã này, sửa mã HTML, bấm Xem trang và ghi nhận xét.",
      "en": "T sets the task (slides 7–8): show how to open the self-study page, press Try this code, edit the HTML, press View page and note what changes.",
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
     9,
     9
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đếm hàng, cột, ô của bảng lịch câu lạc bộ; giải thích rowspan, colspan.",
     "en": "Count the rows, columns and cells of the club timetable; explain rowspan and colspan."
    },
    "noiDung": {
     "vi": "Ô thử mã, sơ đồ lưới ô.",
     "en": "Try-it cell, cell grid sketch."
    },
    "sanPham": {
     "vi": "Sơ đồ bảng hoàn chỉnh.",
     "en": "A completed table sketch."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu so kết quả dự đoán với kết quả chạy, thử thêm bộ dữ liệu kiểm thử.",
      "en": "T sets the task (slides 9–9): ask Ss to compare predicted and actual output and try extra test data.",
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
     "vi": "Kiến thức: tạo danh sách, bảng",
     "en": "Explain: lists and tables"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các thẻ danh sách, bảng, thuộc tính gộp ô song ngữ; đọc mã mẫu.",
     "en": "State the list and table tags and merge attributes in both languages; read sample code."
    },
    "noiDung": {
     "vi": "ol/ul > li; dl > dt, dd; table > caption, tr > th, td; rowspan, colspan; border.",
     "en": "ol/ul > li; dl > dt, dd; table > caption, tr > th, td; rowspan, colspan; border."
    },
    "sanPham": {
     "vi": "Vở ghi, mã mẫu.",
     "en": "Notes and sample code."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     12,
     12
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện bảng do AI viết thiếu colspan.",
     "en": "Question an AI table missing colspan."
    },
    "noiDung": {
     "vi": "Mã của AI, ô bảng lịch câu lạc bộ.",
     "en": "The AI code and the club timetable cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, mã đã sửa.",
     "en": "The bug named and the fixed code."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI answer and ask if it is right.",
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
     13,
     17
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập đếm ô, chọn thuộc tính; làm bảng xếp hạng của lớp; củng cố từ vựng.",
     "en": "Practise counting cells and choosing attributes; make the class league table; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Trang web, phiếu ra lớp.",
     "en": "Web pages and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính",
    "en": "Topic 4. Problem solving with computers"
   },
   "tieu": {
    "vi": "Bài 9. Tạo danh sách, bảng",
    "en": "Lesson 9. Making lists and tables"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Trình bày danh sách cầu thủ và bảng xếp hạng giải bóng đá → thử mã danh sách, bảng trên trang tự học → phân tích hàng, cột và ô gộp → phản biện bảng do AI viết thiếu colspan",
      "en": "Showing the squad list and the league table → try list and table code on the self-study page → analyse rows, columns and merged cells → question an AI table with a missing colspan"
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
     "Good morning, class. The school league has a squad list and a table of results. Which is easier to read: one long paragraph, or a list and a table?",
     "Chào cả lớp. Giải bóng đá trường có danh sách cầu thủ và bảng kết quả. Cách nào dễ đọc hơn: một đoạn văn dài, hay danh sách và bảng?"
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
     "ordered list",
     "/ˈɔːdəd lɪst/",
     "danh sách có thứ tự"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai09.html (ô thử mã HTML dưới các ví dụ: ol, ul, type, start, list-style-type, dl, bảng điểm, bảng lịch câu lạc bộ gộp ô, bảng dùng style). Bài cũ (tin12-bai09) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các thẻ danh sách ol, ul, li, dl, dt, dd và các thẻ bảng table, tr, th, td, caption; thuộc tính rowspan, colspan.",
       "en": "**Recognise** the list tags ol, ul, li, dl, dt, dd, the table tags table, tr, th, td, caption, and rowspan and colspan."
      },
      {
       "vi": "**Thử, sửa mã danh sách và bảng trên trang tự học** và quan sát kết quả.",
       "en": "**Try and edit list and table code on the self-study page** and watch the result."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** cấu trúc hàng, cột của một bảng HTML.",
       "en": "**Read and explain the rows and columns of an HTML table in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện bảng gộp ô sai.",
       "en": "**Judge code written by AI**: spot a table with wrongly merged cells."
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
         "vi": "Tình huống danh sách cầu thủ, bảng xếp hạng; dự đoán",
         "en": "The squad list and league table; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử mã danh sách, bảng trên trang tự học",
         "en": "Try list and table code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Phân tích hàng, cột, ô gộp",
         "en": "Analyse rows, columns and merged cells"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Danh sách, bảng song ngữ",
         "en": "Lists and tables in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa bảng của AI",
         "en": "Fix the AI table"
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
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · AI · Song ngữ",
    "en": "Digital skills · AI · Bilingual"
   },
   "tieu": {
    "vi": "Năng lực em rèn trong bài",
    "en": "Skills you practise today"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Năng lực",
        "en": "Skill"
       },
       {
        "vi": "Mã PPCT",
        "en": "Syllabus code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Năng lực số",
         "en": "Digital skills"
        },
        "—",
        {
         "vi": "Tổ chức dữ liệu thành danh sách, bảng rõ ràng trên trang web.",
         "en": "Organise data into clear lists and tables on a web page."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI tạo khung bảng HTML, rồi tự đếm và sửa ô gộp cho đúng.",
         "en": "Ask AI for a table skeleton, then count and fix the merged cells yourself."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Song ngữ: đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
      "en": "Bilingual: read the key words, say the model sentences, write the conclusion in English."
     }
    }
   ],
   "giang": [
    [
     "You will use digital tools and check AI, not just copy it.",
     "Các em sẽ dùng công cụ số và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ, như bài cũ."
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
         "vi": "ordered list",
         "en": "ordered list"
        },
        {
         "vi": "/ˈɔːdəd lɪst/",
         "en": "/ˈɔːdəd lɪst/"
        },
        {
         "vi": "danh sách có thứ tự",
         "en": "danh sách có thứ tự"
        }
       ],
       [
        {
         "vi": "unordered list",
         "en": "unordered list"
        },
        {
         "vi": "/ʌnˈɔːdəd lɪst/",
         "en": "/ʌnˈɔːdəd lɪst/"
        },
        {
         "vi": "danh sách không có thứ tự",
         "en": "danh sách không có thứ tự"
        }
       ],
       [
        {
         "vi": "bullet",
         "en": "bullet"
        },
        {
         "vi": "/ˈbʊlɪt/",
         "en": "/ˈbʊlɪt/"
        },
        {
         "vi": "dấu đầu dòng",
         "en": "dấu đầu dòng"
        }
       ],
       [
        {
         "vi": "nested list",
         "en": "nested list"
        },
        {
         "vi": "/ˈnestɪd lɪst/",
         "en": "/ˈnestɪd lɪst/"
        },
        {
         "vi": "danh sách lồng nhau",
         "en": "danh sách lồng nhau"
        }
       ],
       [
        {
         "vi": "row",
         "en": "row"
        },
        {
         "vi": "/rəʊ/",
         "en": "/rəʊ/"
        },
        {
         "vi": "hàng",
         "en": "hàng"
        }
       ],
       [
        {
         "vi": "column",
         "en": "column"
        },
        {
         "vi": "/ˈkɒləm/",
         "en": "/ˈkɒləm/"
        },
        {
         "vi": "cột",
         "en": "cột"
        }
       ],
       [
        {
         "vi": "cell",
         "en": "cell"
        },
        {
         "vi": "/sel/",
         "en": "/sel/"
        },
        {
         "vi": "ô",
         "en": "ô"
        }
       ],
       [
        {
         "vi": "merge",
         "en": "merge"
        },
        {
         "vi": "/mɜːdʒ/",
         "en": "/mɜːdʒ/"
        },
        {
         "vi": "gộp",
         "en": "gộp"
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
     "ordered list",
     "/ˈɔːdəd lɪst/",
     "danh sách có thứ tự"
    ],
    [
     "unordered list",
     "/ʌnˈɔːdəd lɪst/",
     "danh sách không có thứ tự"
    ],
    [
     "bullet",
     "/ˈbʊlɪt/",
     "dấu đầu dòng"
    ],
    [
     "nested list",
     "/ˈnestɪd lɪst/",
     "danh sách lồng nhau"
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
    "vi": "Tình huống: danh sách cầu thủ và bảng xếp hạng",
    "en": "Problem: the squad list and league table"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trang web giải bóng đá trường cần hiện danh sách 11 cầu thủ ra sân và bảng xếp hạng các lớp (đội, số trận, điểm). Viết tất cả thành một đoạn văn thì người xem khó tìm thông tin.",
      "en": "The school league's web page must show the starting eleven and the table of classes (team, matches, points). Written as one paragraph, it is hard to find anything."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nội dung",
        "en": "Content"
       },
       {
        "vi": "Nên trình bày bằng",
        "en": "Best shown as"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thứ tự sút luân lưu",
         "en": "Penalty shoot-out order"
        },
        {
         "vi": "danh sách có thứ tự <ol>",
         "en": "an ordered list <ol>"
        }
       ],
       [
        {
         "vi": "Dụng cụ cần mang",
         "en": "Kit to bring"
        },
        {
         "vi": "danh sách không thứ tự <ul>",
         "en": "an unordered list <ul>"
        }
       ],
       [
        {
         "vi": "Đội – số trận – điểm",
         "en": "Team – matches – points"
        },
        {
         "vi": "bảng <table>",
         "en": "a table <table>"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi nào nên dùng bảng thay cho danh sách?",
       "en": "When should a table be used instead of a list?"
      },
      "chon": [
       {
        "vi": "Khi mỗi mục có nhiều thông tin cần so sánh theo cột.",
        "en": "When each item has several facts to compare in columns."
       },
       {
        "vi": "Khi chỉ có một mục.",
        "en": "When there is only one item."
       },
       {
        "vi": "Khi muốn chữ to.",
        "en": "When you want big text."
       },
       {
        "vi": "Không bao giờ.",
        "en": "Never."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học cách tạo danh sách và bảng bằng HTML.",
       "en": "This lesson covers making lists and tables in HTML."
      }
     }
    }
   ],
   "giang": [
    [
     "Lists and tables make pages easy to read.",
     "Danh sách và bảng làm trang dễ đọc."
    ]
   ],
   "meo": "Có thể dùng bảng xếp hạng thật của giải bóng đá trường."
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
      "vi": "<ol type=\"A\" start=\"3\"> có ba mục <li>. Ba mục được đánh dấu thế nào?",
      "en": "<ol type=\"A\" start=\"3\"> has three <li> items. How are they labelled?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. A. B. C.",
       "en": "A. A. B. C."
      },
      {
       "vi": "B. C. D. E.",
       "en": "B. C. D. E."
      },
      {
       "vi": "C. 3. 4. 5.",
       "en": "C. 3. 4. 5."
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
   "meo": "Đáp án B: kiểu chữ hoa, bắt đầu từ chữ thứ 3 là C."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử mã trên trang tự học",
    "en": "Try the code on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tạo danh sách, bảng – trang tự học Tin 12 Bài 9 (ô thử mã HTML)",
       "en": "Lists and tables – Tin 12 Lesson 9 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai09.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này; ol type=\"A\" start=\"3\" hiện C. D. E.",
      "ds": [
       {
        "vi": "Ví dụ danh sách có thứ tự: Thử mã này, đổi <ol> thành <ul> (cả thẻ đóng).",
        "en": "Ordered list example: Try this code, change <ol> to <ul> (both tags)."
       },
       {
        "vi": "Ví dụ ol type start: đổi type thành \"i\", start thành \"1\".",
        "en": "The ol type/start example: change type to \"i\" and start to \"1\"."
       },
       {
        "vi": "Bảng lịch câu lạc bộ: thêm một hàng cho câu lạc bộ Pickleball.",
        "en": "Club timetable: add a row for a Pickleball club."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the tag and view the page again.",
     "Đổi thẻ rồi xem lại trang."
    ]
   ],
   "lenh": [
    [
     "Predict the page before you press View.",
     "Dự đoán trang trước khi bấm Xem."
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
    "vi": "Bảng nhận xét của nhóm",
    "en": "Your group's observations"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Trang hiện ra",
        "en": "What the page shows"
       }
      ],
      "hang": [
       [
        {
         "vi": "<ol> … </ol>",
         "en": "<ol> … </ol>"
        },
        {
         "vi": "các mục đánh số 1, 2, 3, …",
         "en": "items numbered 1, 2, 3, …"
        }
       ],
       [
        {
         "vi": "<ul> … </ul>",
         "en": "<ul> … </ul>"
        },
        {
         "vi": "các mục có dấu chấm tròn",
         "en": "items with round bullets"
        }
       ],
       [
        {
         "vi": "<ol type=\"i\">",
         "en": "<ol type=\"i\">"
        },
        {
         "vi": "i, ii, iii",
         "en": "i. ii. iii"
        }
       ],
       [
        {
         "vi": "<th colspan=\"5\">",
         "en": "<th colspan=\"5\">"
        },
        {
         "vi": "một ô trải dài 5 cột",
         "en": "one cell across 5 columns"
        }
       ],
       [
        {
         "vi": "<th rowspan=\"2\">",
         "en": "<th rowspan=\"2\">"
        },
        {
         "vi": "một ô cao 2 hàng",
         "en": "one cell 2 rows tall"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Colspan joins columns, rowspan joins rows.",
     "colspan gộp cột, rowspan gộp hàng."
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
    "vi": "Đếm hàng, cột của bảng gộp ô",
    "en": "Counting rows and columns of a merged table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hàng",
        "en": "Row"
       },
       {
        "vi": "Số thẻ ô (th, td)",
        "en": "Cell tags (th, td)"
       },
       {
        "vi": "Số cột chiếm",
        "en": "Columns used"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1 + 5 (colspan) + 1 = 7",
         "en": "1 + 5 (colspan) + 1 = 7"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "5 (cột 1 và 7 đã bị ô rowspan của hàng 1 chiếm)",
         "en": "5 (columns 1 and 7 are taken by row 1's rowspan cells)"
        }
       ],
       [
        {
         "vi": "3 đến 7",
         "en": "3 to 7"
        },
        {
         "vi": "7 mỗi hàng",
         "en": "7 each"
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
      "vi": "Kết luận: bảng có 7 hàng × 7 cột. Một ô colspan=\"5\" thay cho 5 ô của hàng đó; ô rowspan=\"2\" chiếm luôn chỗ ở hàng dưới, nên hàng dưới viết ít ô hơn. Tổng số cột của mọi hàng phải bằng nhau.",
      "en": "Conclusion: the table is 7 rows × 7 columns. A colspan=\"5\" cell replaces 5 cells in its row; a rowspan=\"2\" cell also fills the place in the row below, so that row has fewer cells. Every row must add up to the same number of columns."
     }
    }
   ],
   "giang": [
    [
     "Every row must have the same width.",
     "Mọi hàng phải cùng số cột."
    ]
   ],
   "meo": "Năng lực số: thiết kế bảng biểu trình bày dữ liệu rõ ràng trên trang web."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Danh sách và bảng trong HTML",
    "en": "Lists and tables in HTML"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Danh sách: mỗi mục là <li>…</li>, đặt trong <ol> (có thứ tự; thuộc tính type, start) hoặc <ul> (không thứ tự; style=\"list-style-type: square\"). Danh sách mô tả: <dl> gồm <dt> tên mục và <dd> mô tả.",
       "en": "Lists: each item is <li>…</li>, inside <ol> (ordered; type and start attributes) or <ul> (unordered; style=\"list-style-type: square\"). Description lists: <dl> with <dt> terms and <dd> descriptions."
      },
      {
       "vi": "Bảng: <table> chứa <caption> (tiêu đề bảng) và các hàng <tr>; mỗi hàng gồm ô tiêu đề <th> hoặc ô dữ liệu <td>. border=\"1\" tạo viền.",
       "en": "Tables: <table> holds a <caption> and rows <tr>; each row has header cells <th> or data cells <td>. border=\"1\" adds borders."
      },
      {
       "vi": "Gộp ô: colspan=\"n\" gộp n cột, rowspan=\"n\" gộp n hàng.",
       "en": "Merging: colspan=\"n\" joins n columns, rowspan=\"n\" joins n rows."
      }
     ]
    }
   ],
   "giang": [
    [
     "A table is built row by row.",
     "Bảng được dựng từng hàng một."
    ]
   ],
   "lenh": [
    [
     "Read this table code aloud in English.",
     "Đọc to mã bảng này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "table row",
     "/ˈteɪbl rəʊ/",
     "hàng của bảng"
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
    "vi": "Mã mẫu: bảng xếp hạng",
    "en": "Sample code: a league table"
   },
   "khoi": [
    {
     "p": {
      "vi": "<table border=\"1\"> <caption>Bảng xếp hạng khối 12</caption> <tr><th>Đội</th><th>Trận</th><th>Điểm</th></tr> <tr><td>12A1</td><td>3</td><td>7</td></tr> <tr><td>12A2</td><td>3</td><td>4</td></tr> </table>",
      "en": "<table border=\"1\"> <caption>Year 12 league table</caption> <tr><th>Team</th><th>Played</th><th>Points</th></tr> <tr><td>12A1</td><td>3</td><td>7</td></tr> <tr><td>12A2</td><td>3</td><td>4</td></tr> </table>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: bảng 3 hàng × 3 cột có tiêu đề, hàng đầu in đậm.",
       "en": "Paste it into a try-it cell and view the page: a 3 × 3 table with a caption and a bold header row."
      },
      {
       "vi": "Thêm một hàng cho lớp em, rồi thêm cột Hiệu số.",
       "en": "Add a row for your class, then add a Goal difference column."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Th for headers, td for data.",
     "th cho ô tiêu đề, td cho dữ liệu."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi hàng tr một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Bảng này của AI đúng hay sai?",
    "en": "Is this AI table right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: bảng lịch câu lạc bộ có ô “Ngày trong tuần” trải trên 5 cột ngày. Chatbot viết hàng đầu: <tr><th rowspan=\"2\">Câu lạc bộ</th><th>Ngày trong tuần</th><th rowspan=\"2\">Địa điểm</th></tr>, các hàng sau giữ nguyên.",
      "en": "Task: a club timetable whose “Days of the week” cell spans the 5 day columns. A chatbot writes the first row: <tr><th rowspan=\"2\">Câu lạc bộ</th><th>Ngày trong tuần</th><th rowspan=\"2\">Địa điểm</th></tr>, with the other rows unchanged."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bảng hiện ra sai thế nào?",
       "en": "What goes wrong on the page?"
      },
      "chon": [
       {
        "vi": "Thiếu colspan=\"5\": ô Ngày trong tuần chỉ rộng 1 cột, ô Địa điểm nằm lệch sang cột 3, các cột không khớp tiêu đề.",
        "en": "colspan=\"5\" is missing: Days of the week is only 1 column wide, Địa điểm slides to column 3 and the columns no longer match the headings."
       },
       {
        "vi": "Bảng mất viền.",
        "en": "The borders disappear."
       },
       {
        "vi": "Chữ tiêu đề thành màu đỏ.",
        "en": "The heading text turns red."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xoá colspan=\"5\" trong ô bảng lịch câu lạc bộ trên trang rồi Xem trang để thấy lỗi; thêm lại để sửa.",
       "en": "Delete colspan=\"5\" in the club timetable cell on the page and view it to see the bug; put it back to fix it."
      }
     }
    }
   ],
   "giang": [
    [
     "Count the columns in every row.",
     "Đếm số cột ở mọi hàng."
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
       "vi": "Thuộc tính nào gộp một ô trải trên nhiều cột?",
       "en": "Which attribute makes one cell span several columns?"
      },
      "chon": [
       {
        "vi": "colspan",
        "en": "colspan"
       },
       {
        "vi": "rowspan",
        "en": "rowspan"
       },
       {
        "vi": "border",
        "en": "border"
       },
       {
        "vi": "start",
        "en": "start"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "colspan gộp cột (column), rowspan gộp hàng (row).",
       "en": "colspan joins columns, rowspan joins rows."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 9 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 9 practice test with solutions on Góc Lý Tin."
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
    "vi": "Trang giải bóng đá của lớp",
    "en": "The class league page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Làm trang có danh sách <ol> thứ tự 5 cầu thủ sút luân lưu và danh sách <ul> dụng cụ cần mang.",
       "en": "Make a page with an <ol> of 5 penalty takers and a <ul> of kit to bring."
      },
      {
       "vi": "Thêm bảng kết quả các trận: cột Trận, Tỉ số, Ghi bàn; hàng tiêu đề “Vòng bảng” gộp 3 cột.",
       "en": "Add a results table with columns Match, Score and Scorers; a “Group stage” heading row spans 3 columns."
      },
      {
       "vi": "Ô Luyện tập trên trang: thay border bằng style, viền xanh, chữ ba môn ba màu.",
       "en": "Practice cell on the page: replace border with style, blue borders and three subjects in three colours."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thông tin nào ở trường em nên đưa lên web dưới dạng bảng?",
      "en": "Discuss: what school information should go on the web as a table?"
     }
    }
   ],
   "giang": [
    [
     "Plan the grid before you write the code.",
     "Phác lưới ô trước khi viết mã."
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
        "ordered list",
        "danh sách có thứ tự"
       ],
       [
        "unordered list",
        "danh sách không có thứ tự"
       ],
       [
        "bullet",
        "dấu đầu dòng"
       ],
       [
        "nested list",
        "danh sách lồng nhau"
       ],
       [
        "row",
        "hàng"
       ],
       [
        "column",
        "cột"
       ],
       [
        "cell",
        "ô"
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
       "vi": "ol và ul khác nhau thế nào?",
       "en": "How are ol and ul different?"
      },
      {
       "vi": "Viết mã một hàng bảng có hai ô dữ liệu 12A1 và 7.",
       "en": "Write a table row with two data cells, 12A1 and 7."
      },
      {
       "vi": "Ô <th colspan=\"3\"> chiếm mấy cột?",
       "en": "How many columns does <th colspan=\"3\"> take?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: <tr><td>12A1</td><td>7</td></tr>. Câu 3: 3 cột.",
      "en": "Answer to question 2: <tr><td>12A1</td><td>7</td></tr>. Question 3: 3 columns."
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
      "vi": "Bài sau: tạo liên kết. Về nhà làm trang giải bóng đá của lớp và đề tự luyện.",
      "en": "Next lesson: links. At home, make the class league page and do the practice test."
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
