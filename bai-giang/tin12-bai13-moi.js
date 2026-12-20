/* Bài giảng song ngữ – Bài 13. Khái niệm, vai trò của CSS – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai13.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: p {color: blue;} làm mọi đoạn văn chữ xanh, tiêu đề h1 giữ nguyên. h1, h2 {color: red;} áp dụng cho cả h1 và h2. Mã AI p {color: blue text-align: center;} thiếu dấu chấm phẩy nên trình duyệt bỏ cả khai báo, đoạn văn vẫn chữ đen, căn trái. Đổi width: 80% thành 50% thì khung trang Lịch sử CSS hẹp lại.
   Bài cũ tin12-bai13 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai13-moi",
 "tomTat": "../tin-hoc/tin12-bai13.html",
 "tieuDe": {
  "vi": "Bài 13. Khái niệm, vai trò của CSS (khung Góc Lý Tin)",
  "en": "Lesson 13. What CSS is and why we use it (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · thầy đối chiếu PPCT giúp",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tệp Word có dùng Style Heading 1, Heading 2 để so sánh với CSS.",
     "en": "A Word file that uses the Heading 1 and Heading 2 styles, to compare with CSS."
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
    "vi": "Mức 3: CSS (Cascading Style Sheets), selector, property, value đều là tiếng Anh, tên thuộc tính CSS là từ tiếng Anh thật (color, border), nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 13. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: CSS (Cascading Style Sheets), selector, property and value are English, and CSS properties are real English words (color, border), so much can be taught in English; word list (slide 4), Worksheet 13. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 13; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "style sheet",
     "am": "/ˈstaɪl ʃiːt/",
     "nghia": "bảng mẫu định dạng",
     "cau": "One style sheet can style a whole website."
    },
    {
     "tu": "selector",
     "am": "/sɪˈlektə/",
     "nghia": "bộ chọn",
     "cau": "The selector h1 picks every main heading."
    },
    {
     "tu": "declaration",
     "am": "/ˌdekləˈreɪʃn/",
     "nghia": "khai báo",
     "cau": "Each declaration ends with a semicolon."
    },
    {
     "tu": "property",
     "am": "/ˈprɒpəti/",
     "nghia": "thuộc tính",
     "cau": "color is a CSS property."
    },
    {
     "tu": "value",
     "am": "/ˈvæljuː/",
     "nghia": "giá trị",
     "cau": "red is the value of color."
    },
    {
     "tu": "internal",
     "am": "/ɪnˈtɜːnl/",
     "nghia": "bên trong (CSS trong)",
     "cau": "Internal CSS goes in the style tag."
    },
    {
     "tu": "external",
     "am": "/ɪkˈstɜːnl/",
     "nghia": "bên ngoài (CSS ngoài)",
     "cau": "External CSS is a separate .css file."
    },
    {
     "tu": "maintain",
     "am": "/meɪnˈteɪn/",
     "nghia": "bảo trì",
     "cau": "CSS makes a website easy to maintain."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đọc mẫu định dạng",
       "en": "Reading a rule"
      },
      "mau": [
       "The selector is h1; the property color has the value red.",
       "This rule styles every paragraph."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh ba cách",
       "en": "Comparing the three ways"
      },
      "mau": [
       "External CSS works for many pages, while inline CSS works for one tag.",
       "Internal CSS is quicker for one page."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu ích lợi",
       "en": "Stating benefits"
      },
      "mau": [
       "CSS saves time because we write a rule once.",
       "If we change one file, the whole website changes."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thuộc tính, kết quả hai chương trình và khi thảo luận Hoạt động 2.",
     "en": "Ss use English when they read property names and program results and when they discuss Activity 2."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm, đặc điểm CSS; cấu trúc mẫu định dạng (bộ chọn, vùng mô tả, thuộc tính: giá trị;); CSS trong, CSS ngoài, CSS nội tuyến; vai trò của CSS.",
     "en": "What CSS is and its features; the structure of a rule (selector, declaration block, property: value;); internal, external and inline CSS; the role of CSS."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đọc mẫu định dạng, so sánh ba cách và nêu ích lợi.",
     "en": "Use the frames in b) to read rules, compare the three ways and state benefits."
    },
    "cognition": {
     "vi": "So sánh số chỗ phải sửa giữa các cách; liên hệ Style trong Word với CSS.",
     "en": "Compare how many edits each way needs; link Word Styles with CSS."
    },
    "culture": {
     "vi": "Website trường học; lịch sử CSS (Håkon Wium Lie, CERN, W3C).",
     "en": "A school website; the history of CSS (Håkon Wium Lie, CERN, W3C)."
    }
   },
   "phieu": {
    "tomTat": [
     "CSS is a set of style rules written separately from HTML; HTML is for content and structure, CSS for look and layout.",
     "A rule: selector { property: value; ... }. Several selectors are separated by commas.",
     "Internal CSS: <style> in <head>. External CSS: a .css file plus <link rel=\"stylesheet\" href=\"...\">. Inline CSS: the style attribute of one tag.",
     "CSS saves time, keeps pages consistent, separates content from design and makes websites easy to maintain."
    ],
    "viDu": {
     "de": "Make every paragraph blue and every h1 and h2 heading have a 2px solid red border.",
     "buoc": [
      "Step 1 – Paragraphs are p elements: p { color: blue; }",
      "Step 2 – h1 and h2 share one style, so list them with a comma: h1, h2 { ... }",
      "Step 3 – Add the declaration: h1, h2 { border: 2px solid red; }"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where does internal CSS go?",
      "chon": [
       "In a .css file",
       "Between <style> tags in <head>",
       "In the style attribute",
       "After </html>"
      ],
      "dung": 1,
      "dap": "B. Internal CSS is written between <style> tags inside <head>."
     },
     {
      "loai": "ghep",
      "de": "Match each part with its name.",
      "cap": [
       [
        "h1",
        "bộ chọn"
       ],
       [
        "color",
        "thuộc tính"
       ],
       [
        "red",
        "giá trị"
       ],
       [
        "color: red;",
        "khai báo"
       ]
      ],
      "dap": "1 – bộ chọn; 2 – thuộc tính; 3 – giá trị; 4 – khai báo."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "CSS is part of the HTML language.",
        "dung": false
       },
       {
        "en": "Changing one external .css file can restyle a whole website.",
        "dung": true
       },
       {
        "en": "A .css file must start with a <style> tag.",
        "dung": false
       },
       {
        "en": "A CSS rule may be written on several lines.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A website has 40 pages with 5 headings each, all styled inline. How many places must you edit to change the heading colour? With external CSS?",
      "dap": "200 places inline; 1 place with external CSS."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English one way Word Styles are like CSS.",
      "dap": "Both are named formats defined once and applied to many parts; change the style and every part using it changes."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 13; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được CSS là gì và đặc điểm của CSS.",
      "en": "States what CSS is and its features."
     },
     {
      "vi": "Đọc, viết đúng mẫu định dạng gồm bộ chọn và vùng mô tả.",
      "en": "Reads and writes rules with a selector and a declaration block."
     },
     {
      "vi": "Phân biệt và dùng được CSS trong, CSS ngoài, CSS nội tuyến.",
      "en": "Tells apart and uses internal, external and inline CSS."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng selector, property, value, declaration.",
      "en": "Uses selector, property, value and declaration correctly."
     },
     {
      "vi": "So sánh bằng while, because.",
      "en": "Compares with while and because."
     }
    ],
    "exit": [
     {
      "vi": "Viết mẫu định dạng làm mọi đoạn văn có chữ màu xanh dương.",
      "en": "Write a rule that makes every paragraph blue."
     },
     {
      "vi": "Viết thẻ link tới tệp css/kieu.css.",
      "en": "Write the link tag for css/kieu.css."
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
     "vi": "Đặt tình huống định dạng nhiều tiêu đề trên nhiều trang; dự đoán tác dụng của một mẫu CSS.",
     "en": "Set the problem of styling many headings on many pages; predict what a CSS rule does."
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
     "vi": "Thử ví dụ CSS trong, CSS nội tuyến, trang Lịch sử CSS; đổi màu, cỡ chữ, chiều rộng khung.",
     "en": "Try the internal CSS, inline CSS and Lịch sử CSS examples; change colours, font size and box width."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai13.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai13.html; observation table."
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
     "vi": "So sánh vị trí, phạm vi, ưu nhược điểm của CSS trong, ngoài, nội tuyến; chọn cách cho website đội bóng.",
     "en": "Compare the place, scope and pros and cons of internal, external and inline CSS; choose one for the team website."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng so sánh.",
     "en": "Try-it cell, comparison table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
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
     "vi": "Kiến thức: khái niệm, vai trò của CSS",
     "en": "Explain: what CSS is and why it matters"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm, cấu trúc mẫu định dạng, ba cách thiết lập và vai trò của CSS song ngữ.",
     "en": "State what CSS is, the rule structure, the three ways to add it and its role in both languages."
    },
    "noiDung": {
     "vi": "bộ_chọn {thuộc_tính: giá_trị;}; <style>; <link rel=\"stylesheet\" href>; style=\"…\".",
     "en": "selector {property: value;}; <style>; <link rel=\"stylesheet\" href>; style=\"…\"."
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
     "vi": "Phản biện mẫu CSS do AI viết thiếu dấu chấm phẩy giữa hai khai báo.",
     "en": "Question an AI CSS rule missing the semicolon between two declarations."
    },
    "noiDung": {
     "vi": "Mã của AI, ô thử mã.",
     "en": "The AI code and a try-it cell."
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
     "vi": "Luyện tập đọc mẫu CSS, làm trang Lịch sử CSS; củng cố từ vựng.",
     "en": "Practise reading CSS rules and build the Lịch sử CSS page; review vocabulary."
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
    "vi": "Bài 13. Khái niệm, vai trò của CSS",
    "en": "Lesson 13. What CSS is and why we use it"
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
      "vi": "Website đội bóng có hàng chục tiêu đề cần cùng một kiểu → thử CSS trên trang tự học → so sánh CSS trong, ngoài, nội tuyến → phản biện mẫu CSS do AI viết thiếu dấu chấm phẩy",
      "en": "The team website has dozens of headings that need one style → try CSS on the self-study page → compare internal, external and inline CSS → question an AI CSS rule with a missing semicolon"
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
     "Good morning, class. Our team website has many pages and every heading should look the same. Today we learn CSS, the language that styles a whole site at once.",
     "Chào cả lớp. Website đội bóng có nhiều trang và mọi tiêu đề cần trông giống nhau. Hôm nay ta học CSS, ngôn ngữ định dạng cả website một lần."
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
     "style sheet",
     "/ˈstaɪl ʃiːt/",
     "bảng mẫu định dạng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai13.html (ô thử mã HTML, CSS: CSS trong, CSS nội tuyến, trang Lịch sử CSS). Đoạn mã CSS ngoài dùng thẻ link tới tệp kieu.css nên không chạy trong ô thử mã; học sinh làm phần này trên máy với hai tệp thật. Bài cũ (tin12-bai13) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** CSS là gì, cấu trúc mẫu định dạng (bộ chọn, vùng mô tả) và ba cách thiết lập CSS (trong, ngoài, nội tuyến).",
       "en": "**Recognise** what CSS is, the structure of a rule (selector, declaration block) and the three ways to add CSS (internal, external, inline)."
      },
      {
       "vi": "**Thử, sửa mẫu định dạng CSS trên trang tự học** và quan sát trang thay đổi.",
       "en": "**Try and edit CSS rules on the self-study page** and watch the page change."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** bộ chọn, thuộc tính, giá trị và vai trò của CSS.",
       "en": "**Read and explain selectors, properties, values and the role of CSS in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá mẫu CSS do AI viết**: phát hiện thiếu dấu chấm phẩy.",
       "en": "**Judge a CSS rule written by AI**: spot a missing semicolon."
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
         "vi": "Tình huống định dạng nhiều tiêu đề; dự đoán",
         "en": "Styling many headings; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử CSS trên trang tự học",
         "en": "Try CSS on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh ba cách thiết lập CSS",
         "en": "Compare the three ways to add CSS"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Khái niệm, cấu trúc, vai trò CSS song ngữ",
         "en": "What CSS is, its structure and role, in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mẫu CSS của AI",
         "en": "Fix the AI CSS rule"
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
         "vi": "Tổ chức website gọn gàng: tách nội dung và hình thức.",
         "en": "Organise a website neatly: keep content and design apart."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI giải thích một mẫu định dạng lạ, rồi tự thử lại trên trình duyệt.",
         "en": "Ask AI to explain an unfamiliar rule, then test it yourself in a browser."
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
         "vi": "style sheet",
         "en": "style sheet"
        },
        {
         "vi": "/ˈstaɪl ʃiːt/",
         "en": "/ˈstaɪl ʃiːt/"
        },
        {
         "vi": "bảng mẫu định dạng",
         "en": "bảng mẫu định dạng"
        }
       ],
       [
        {
         "vi": "selector",
         "en": "selector"
        },
        {
         "vi": "/sɪˈlektə/",
         "en": "/sɪˈlektə/"
        },
        {
         "vi": "bộ chọn",
         "en": "bộ chọn"
        }
       ],
       [
        {
         "vi": "declaration",
         "en": "declaration"
        },
        {
         "vi": "/ˌdekləˈreɪʃn/",
         "en": "/ˌdekləˈreɪʃn/"
        },
        {
         "vi": "khai báo",
         "en": "khai báo"
        }
       ],
       [
        {
         "vi": "property",
         "en": "property"
        },
        {
         "vi": "/ˈprɒpəti/",
         "en": "/ˈprɒpəti/"
        },
        {
         "vi": "thuộc tính",
         "en": "thuộc tính"
        }
       ],
       [
        {
         "vi": "value",
         "en": "value"
        },
        {
         "vi": "/ˈvæljuː/",
         "en": "/ˈvæljuː/"
        },
        {
         "vi": "giá trị",
         "en": "giá trị"
        }
       ],
       [
        {
         "vi": "internal",
         "en": "internal"
        },
        {
         "vi": "/ɪnˈtɜːnl/",
         "en": "/ɪnˈtɜːnl/"
        },
        {
         "vi": "bên trong (CSS trong)",
         "en": "bên trong (CSS trong)"
        }
       ],
       [
        {
         "vi": "external",
         "en": "external"
        },
        {
         "vi": "/ɪkˈstɜːnl/",
         "en": "/ɪkˈstɜːnl/"
        },
        {
         "vi": "bên ngoài (CSS ngoài)",
         "en": "bên ngoài (CSS ngoài)"
        }
       ],
       [
        {
         "vi": "maintain",
         "en": "maintain"
        },
        {
         "vi": "/meɪnˈteɪn/",
         "en": "/meɪnˈteɪn/"
        },
        {
         "vi": "bảo trì",
         "en": "bảo trì"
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
     "style sheet",
     "/ˈstaɪl ʃiːt/",
     "bảng mẫu định dạng"
    ],
    [
     "selector",
     "/sɪˈlektə/",
     "bộ chọn"
    ],
    [
     "declaration",
     "/ˌdekləˈreɪʃn/",
     "khai báo"
    ],
    [
     "property",
     "/ˈprɒpəti/",
     "thuộc tính"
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
    "vi": "Tình huống: mười tiêu đề, một kiểu",
    "en": "Problem: ten headings, one style"
   },
   "khoi": [
    {
     "p": {
      "vi": "Website đội bóng có các trang Giới thiệu, Lịch thi đấu, Kết quả, Cầu thủ. Mỗi trang có nhiều tiêu đề <h2>. Thầy muốn mọi tiêu đề chữ đỏ, căn giữa; tuần sau có thể đổi sang màu xanh.",
      "en": "The team website has About, Fixtures, Results and Players pages, each with several <h2> headings. The coach wants every heading red and centred, and may switch to blue next week."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách làm",
        "en": "Approach"
       },
       {
        "vi": "Khi đổi màu",
        "en": "To change the colour"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ghi style vào từng thẻ h2",
         "en": "Put style on each h2"
        },
        {
         "vi": "sửa từng thẻ, từng trang",
         "en": "edit every tag on every page"
        }
       ],
       [
        {
         "vi": "Một mẫu CSS cho h2 dùng chung",
         "en": "One shared CSS rule for h2"
        },
        {
         "vi": "sửa một dòng",
         "en": "edit one line"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "CSS dùng để làm gì?",
       "en": "What is CSS for?"
      },
      "chon": [
       {
        "vi": "Định dạng hình thức các phần tử HTML: màu, phông, khoảng cách, khung viền, bố cục.",
        "en": "Styling HTML elements: colour, font, spacing, borders and layout."
       },
       {
        "vi": "Tạo nội dung trang web.",
        "en": "Writing the page content."
       },
       {
        "vi": "Chạy chương trình trên máy chủ.",
        "en": "Running programs on a server."
       },
       {
        "vi": "Chèn video.",
        "en": "Inserting videos."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "HTML lo nội dung, cấu trúc; CSS lo hình thức.",
       "en": "HTML handles content and structure; CSS handles appearance."
      }
     }
    }
   ],
   "giang": [
    [
     "Write the style once, use it everywhere.",
     "Viết định dạng một lần, dùng ở mọi nơi."
    ]
   ],
   "meo": "Có thể mở một trang web rồi tắt CSS (trình duyệt) để học sinh thấy trang chỉ còn chữ."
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
      "vi": "Trang có một tiêu đề <h1> và ba đoạn văn <p>. Trong <head> có <style> p {color: blue; text-align: center;} </style>. Phần nào thay đổi?",
      "en": "A page has one <h1> heading and three <p> paragraphs. The <head> holds <style> p {color: blue; text-align: center;} </style>. What changes?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chỉ đoạn văn đầu tiên.",
       "en": "A. Only the first paragraph."
      },
      {
       "vi": "B. Cả ba đoạn văn chữ xanh, căn giữa; tiêu đề h1 giữ nguyên.",
       "en": "B. All three paragraphs turn blue and centred; the h1 stays the same."
      },
      {
       "vi": "C. Cả tiêu đề và ba đoạn văn.",
       "en": "C. The heading and all three paragraphs."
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
   "meo": "Đáp án B: bộ chọn p áp dụng cho mọi phần tử p."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử CSS trên trang tự học",
    "en": "Try CSS on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Khái niệm, vai trò của CSS – trang tự học Tin 12 Bài 13 (ô thử mã HTML, CSS)",
       "en": "What CSS is and why it matters – Tin 12 Lesson 13 self-study page (HTML and CSS try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai13.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (CSS trong, CSS nội tuyến, trang Lịch sử CSS).",
      "ds": [
       {
        "vi": "Ví dụ CSS trong: Thử mã này, đổi p {color: blue;} thành p {color: green; font-size: 24px;} rồi Xem trang.",
        "en": "The internal CSS example: Try this code, change p {color: blue;} to p {color: green; font-size: 24px;} and view the page."
       },
       {
        "vi": "Thêm một đoạn <p> thứ hai vào body: nó có tự chữ xanh lá không?",
        "en": "Add a second <p> to the body: does it turn green by itself?"
       },
       {
        "vi": "Trang Lịch sử CSS (Vận dụng): đổi width: 80% thành 50% và background-color thành lightyellow.",
        "en": "The Lịch sử CSS page (Apply): change width: 80% to 50% and background-color to lightyellow."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one rule and watch every paragraph change.",
     "Đổi một mẫu và xem mọi đoạn văn đổi theo."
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
         "vi": "p {color: green; font-size: 24px;}",
         "en": "p {color: green; font-size: 24px;}"
        },
        {
         "vi": "mọi đoạn văn chữ xanh lá, to hơn",
         "en": "every paragraph green and bigger"
        }
       ],
       [
        {
         "vi": "Thêm một đoạn p mới",
         "en": "Add a new p"
        },
        {
         "vi": "đoạn mới cũng xanh lá, không cần viết thêm",
         "en": "the new one is green too, with nothing extra"
        }
       ],
       [
        {
         "vi": "h1 {color: red; text-align: center;}",
         "en": "h1 {color: red; text-align: center;}"
        },
        {
         "vi": "tiêu đề đỏ, căn giữa",
         "en": "the heading red and centred"
        }
       ],
       [
        {
         "vi": "style=\"color: red;\"",
         "en": "style=\"color: red;\""
        },
        {
         "vi": "chỉ thẻ chứa nó chữ đỏ",
         "en": "only that tag turns red"
        }
       ],
       [
        {
         "vi": "width: 50%",
         "en": "width: 50%"
        },
        {
         "vi": "khung nội dung hẹp lại, vẫn ở giữa",
         "en": "the content box narrows and stays centred"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A rule applies to every matching element.",
     "Một mẫu áp dụng cho mọi phần tử phù hợp."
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
    "vi": "Ba cách thiết lập CSS",
    "en": "Three ways to add CSS"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách",
        "en": "Method"
       },
       {
        "vi": "Viết ở đâu",
        "en": "Where"
       },
       {
        "vi": "Có tác dụng với",
        "en": "Applies to"
       }
      ],
      "hang": [
       [
        {
         "vi": "CSS trong",
         "en": "Internal"
        },
        {
         "vi": "thẻ <style> trong <head>",
         "en": "a <style> tag in <head>"
        },
        {
         "vi": "trang chứa nó",
         "en": "that page"
        }
       ],
       [
        {
         "vi": "CSS ngoài",
         "en": "External"
        },
        {
         "vi": "tệp .css riêng, nối bằng <link>",
         "en": "a separate .css file linked with <link>"
        },
        {
         "vi": "mọi trang có <link> tới tệp",
         "en": "every page that links to it"
        }
       ],
       [
        {
         "vi": "CSS nội tuyến",
         "en": "Inline"
        },
        {
         "vi": "thuộc tính style của thẻ",
         "en": "a tag's style attribute"
        },
        {
         "vi": "chỉ thẻ đó",
         "en": "that tag only"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: website đội bóng nhiều trang nên dùng CSS ngoài: đổi màu tiêu đề cho cả website chỉ cần sửa một dòng trong tệp .css. CSS nội tuyến chỉ hợp khi chỉnh riêng một chỗ.",
      "en": "Conclusion: a multi-page team website should use external CSS: changing every heading colour means editing one line in the .css file. Inline CSS only suits a one-off tweak."
     }
    }
   ],
   "giang": [
    [
     "External CSS styles a whole website.",
     "CSS ngoài định dạng cả website."
    ]
   ],
   "meo": "Năng lực số: tổ chức tệp website (thư mục css), bảo trì dễ dàng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "CSS: khái niệm, cấu trúc, vai trò",
    "en": "CSS: what it is, structure, role"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "CSS (Cascading Style Sheets) là tập hợp các mẫu định dạng viết độc lập với HTML, dùng để định dạng các phần tử HTML. HTML lo nội dung, cấu trúc; CSS lo hình thức, bố cục.",
       "en": "CSS (Cascading Style Sheets) is a set of style rules written separately from HTML to style HTML elements. HTML handles content and structure; CSS handles appearance and layout."
      },
      {
       "vi": "Mẫu định dạng: bộ_chọn {thuộc_tính: giá_trị; …}. Nhiều bộ chọn dùng chung định dạng thì cách nhau bởi dấu phẩy; chú thích đặt giữa /* và */.",
       "en": "A rule: selector {property: value; …}. Several selectors sharing a style are separated by commas; comments go between /* and */."
      },
      {
       "vi": "Vai trò: thiết lập một lần dùng nhiều lần, định dạng thống nhất, tách nội dung với hình thức, dễ bảo trì và nâng cấp.",
       "en": "Role: set once and reuse, keep styling consistent, separate content from appearance, and make maintenance and upgrades easy."
      }
     ]
    }
   ],
   "giang": [
    [
     "A rule has a selector and a declaration block.",
     "Mẫu định dạng gồm bộ chọn và vùng mô tả."
    ]
   ],
   "lenh": [
    [
     "Read this rule aloud in English.",
     "Đọc to mẫu này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "selector",
     "/sɪˈlektə/",
     "bộ chọn"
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
    "vi": "Mã mẫu: trang đội bóng có CSS trong",
    "en": "Sample code: a team page with internal CSS"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> body {background-color: honeydew;} h1, h2 {color: darkgreen; text-align: center;} p {font-size: 18px;} </style> <h1>Đội bóng 12A1</h1> <h2>Lịch tập</h2> <p>Thứ Ba và thứ Năm, 16 giờ 30.</p> <h2>Thành tích</h2> <p>Vô địch giải trường năm 2026.</p>",
      "en": "<style> body {background-color: honeydew;} h1, h2 {color: darkgreen; text-align: center;} p {font-size: 18px;} </style> <h1>Team 12A1</h1> <h2>Training</h2> <p>Tuesdays and Thursdays at 4:30 pm.</p> <h2>Honours</h2> <p>School champions in 2026.</p>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: nền xanh nhạt, tiêu đề h1 và hai h2 xanh đậm căn giữa, đoạn văn cỡ 18px.",
       "en": "Paste it into a try-it cell and view the page: a pale green background, the h1 and both h2 headings dark green and centred, paragraphs at 18px."
      },
      {
       "vi": "Đổi darkgreen thành crimson: cả ba tiêu đề đổi theo chỉ với một chỗ sửa.",
       "en": "Change darkgreen to crimson: all three headings change with one edit."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Commas let rules share a style.",
     "Dấu phẩy cho các bộ chọn dùng chung định dạng."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi khai báo một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Mẫu CSS này của AI đúng hay sai?",
    "en": "Is this AI CSS right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: mọi đoạn văn chữ xanh dương, căn giữa. Chatbot viết: <style> p {color: blue text-align: center;} </style> <p>Lịch tập thứ Ba.</p>",
      "en": "Task: make every paragraph blue and centred. A chatbot writes: <style> p {color: blue text-align: center;} </style> <p>Lịch tập thứ Ba.</p>"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao đoạn văn vẫn chữ đen, căn trái?",
       "en": "Why is the paragraph still black and left-aligned?"
      },
      "chon": [
       {
        "vi": "Thiếu dấu chấm phẩy sau blue nên trình duyệt đọc color là một giá trị sai và bỏ qua cả khai báo.",
        "en": "The semicolon after blue is missing, so the browser reads color as one invalid value and drops the whole declaration."
       },
       {
        "vi": "Phải viết P viết hoa.",
        "en": "P must be upper case."
       },
       {
        "vi": "Thiếu thẻ <head>.",
        "en": "The <head> tag is missing."
       },
       {
        "vi": "CSS không định dạng được đoạn văn.",
        "en": "CSS can't style paragraphs."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã: đoạn văn không đổi. Sửa thành p {color: blue; text-align: center;} thì chữ xanh và căn giữa.",
       "en": "Paste the AI code into a try-it cell: the paragraph doesn't change. Fix it to p {color: blue; text-align: center;} and it turns blue and centred."
      }
     }
    }
   ],
   "giang": [
    [
     "Every declaration ends with a semicolon.",
     "Mỗi khai báo kết thúc bằng dấu chấm phẩy."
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
       "vi": "Muốn sửa một tệp mà cả website đổi định dạng, em dùng cách nào?",
       "en": "To restyle a whole website by editing one file, which method do you use?"
      },
      "chon": [
       {
        "vi": "CSS ngoài",
        "en": "External CSS"
       },
       {
        "vi": "CSS trong",
        "en": "Internal CSS"
       },
       {
        "vi": "CSS nội tuyến",
        "en": "Inline CSS"
       },
       {
        "vi": "Không cách nào",
        "en": "None of them"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mọi trang có <link> tới tệp .css đều đổi theo khi sửa tệp đó.",
       "en": "Every page linked to the .css file changes when that file is edited."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 13 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 13 practice test with solutions on Góc Lý Tin."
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
    "vi": "Một tệp CSS cho website đội bóng",
    "en": "One CSS file for the team website"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: tạo tệp doi_bong.css với các mẫu cho body, h1, h2, p; nối vào hai trang gioi_thieu.html và lich_thi_dau.html bằng <link rel=\"stylesheet\" href=\"doi_bong.css\">.",
       "en": "At home: create doi_bong.css with rules for body, h1, h2 and p; link it to gioi_thieu.html and lich_thi_dau.html with <link rel=\"stylesheet\" href=\"doi_bong.css\">."
      },
      {
       "vi": "Đổi màu tiêu đề trong tệp .css rồi mở lại cả hai trang: cả hai cùng đổi.",
       "en": "Change the heading colour in the .css file and reopen both pages: both change."
      },
      {
       "vi": "So sánh Style Heading 1 trong Word với mẫu h1 trong CSS.",
       "en": "Compare Word's Heading 1 style with the h1 rule in CSS."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nhiều bạn cùng làm website, vì sao tách HTML và CSS giúp làm việc nhóm dễ hơn?",
      "en": "Discuss: when several students build a site together, why does separating HTML and CSS make teamwork easier?"
     }
    }
   ],
   "giang": [
    [
     "Keep content and style apart.",
     "Tách riêng nội dung và định dạng."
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
        "style sheet",
        "bảng mẫu định dạng"
       ],
       [
        "selector",
        "bộ chọn"
       ],
       [
        "declaration",
        "khai báo"
       ],
       [
        "property",
        "thuộc tính"
       ],
       [
        "value",
        "giá trị"
       ],
       [
        "internal",
        "bên trong (CSS trong)"
       ],
       [
        "external",
        "bên ngoài (CSS ngoài)"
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
       "vi": "Viết mẫu CSS làm mọi tiêu đề h2 chữ đỏ.",
       "en": "Write a CSS rule that makes every h2 red."
      },
      {
       "vi": "Thẻ nào nối trang HTML với tệp CSS ngoài?",
       "en": "Which tag links an HTML page to an external CSS file?"
      },
      {
       "vi": "Nêu một vai trò của CSS.",
       "en": "Name one role of CSS."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: h2 {color: red;}. Câu 2: <link rel=\"stylesheet\" href=\"tệp.css\">.",
      "en": "Answer to question 1: h2 {color: red;}. Question 2: <link rel=\"stylesheet\" href=\"file.css\">."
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
      "vi": "Bài sau: định dạng văn bản bằng CSS. Về nhà làm tệp CSS chung cho website đội bóng và đề tự luyện.",
      "en": "Next lesson: styling text with CSS. At home, make the shared CSS file for the team website and do the practice test."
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
