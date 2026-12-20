/* Bài giảng song ngữ – Bài 14. Định dạng văn bản bằng CSS – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai14.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Phần tử cha cỡ 16px: 1.5em = 24px, 200% = 32px; cha 20px: 1.5em = 30px. Chữ 16px với line-height: 2 cao 32px. h1 có text-align: center !important vẫn căn giữa dù mẫu căn phải viết sau. Mã AI có * {color: gray;} và body {color: blue;}: đoạn văn vẫn màu xám, vì * nhắm thẳng vào p còn màu xanh chỉ là kế thừa.
   Bài cũ tin12-bai14 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai14-moi",
 "tomTat": "../tin-hoc/tin12-bai14.html",
 "tieuDe": {
  "vi": "Bài 14. Định dạng văn bản bằng CSS (khung Góc Lý Tin)",
  "en": "Lesson 14. Styling text with CSS (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Một trang báo thể thao in hoặc chụp màn hình để học sinh nhận xét phông, cỡ, màu chữ.",
     "en": "A printed sports page or screenshot for students to comment on fonts, sizes and colours."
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
    "vi": "Mức 3: tên thuộc tính CSS là từ tiếng Anh thật (font, size, weight, italic, indent, align), học sinh vừa học CSS vừa học từ; bảng từ (slide 4), Worksheet 14. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: CSS property names are real English words (font, size, weight, italic, indent, align), so Ss learn CSS and English together; word list (slide 4), Worksheet 14. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 14; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "font family",
     "am": "/fɒnt ˈfæməli/",
     "nghia": "họ phông chữ",
     "cau": "Arial belongs to the sans-serif font family."
    },
    {
     "tu": "serif",
     "am": "/ˈserɪf/",
     "nghia": "chân chữ (phông có chân)",
     "cau": "Times New Roman is a serif font."
    },
    {
     "tu": "weight",
     "am": "/weɪt/",
     "nghia": "độ đậm",
     "cau": "bold is a font weight of 700."
    },
    {
     "tu": "italic",
     "am": "/ɪˈtælɪk/",
     "nghia": "chữ nghiêng",
     "cau": "Use italic for book titles."
    },
    {
     "tu": "indent",
     "am": "/ɪnˈdent/",
     "nghia": "thụt lề",
     "cau": "Indent the first line by 2em."
    },
    {
     "tu": "align",
     "am": "/əˈlaɪn/",
     "nghia": "căn lề",
     "cau": "Align the heading to the centre."
    },
    {
     "tu": "inherit",
     "am": "/ɪnˈherɪt/",
     "nghia": "kế thừa",
     "cau": "A paragraph inherits the font of body."
    },
    {
     "tu": "priority",
     "am": "/praɪˈɒrəti/",
     "nghia": "mức ưu tiên",
     "cau": "!important gives a declaration top priority."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả định dạng",
       "en": "Describing a format"
      },
      "mau": [
       "The heading is bold, red and centred.",
       "The paragraph has a 2em first-line indent."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích kế thừa",
       "en": "Explaining inheritance"
      },
      "mau": [
       "The paragraph is navy because it inherits the colour of body.",
       "The rule for p overrides the colour from body."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói rõ mẫu thắng",
       "en": "Saying which rule wins"
      },
      "mau": [
       "Rule 4 wins because it has !important.",
       "The last rule wins when the selectors are the same."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc thuộc tính, đọc kết quả hai chương trình và khi giải thích vì sao một mẫu được áp dụng.",
     "en": "Ss use English when they read properties and program results and when they explain why a rule applies."
    }
   },
   "c4": {
    "content": {
     "vi": "Định dạng phông (font-family, font-size, font-style, font-weight), màu chữ (color), dòng văn bản (line-height, text-indent, text-align, text-decoration); tính kế thừa; thứ tự áp dụng; * và !important.",
     "en": "Fonts (font-family, font-size, font-style, font-weight), text colour (color), lines of text (line-height, text-indent, text-align, text-decoration); inheritance; the order of rules; * and !important."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả định dạng, giải thích kế thừa, nói rõ mẫu nào được áp dụng.",
     "en": "Use the frames in b) to describe formats, explain inheritance and say which rule applies."
    },
    "cognition": {
     "vi": "Tính cỡ chữ theo đơn vị tương đối; suy luận mẫu thắng khi nhiều mẫu cùng đặt một thuộc tính.",
     "en": "Work out relative font sizes; reason about which rule wins when several set the same property."
    },
    "culture": {
     "vi": "Cách trình bày một bài báo điện tử; lịch sử CSS và W3C.",
     "en": "How an online newspaper is laid out; the history of CSS and the W3C."
    }
   },
   "phieu": {
    "tomTat": [
     "Fonts: font-family (end with serif, sans-serif or monospace), font-size (px, pt, em, %, keywords), font-style (italic), font-weight (bold, 100–900).",
     "Text colour: color. Lines: line-height, text-indent, text-align, text-decoration.",
     "Inheritance: child elements take the text style of their parent unless they have their own rule.",
     "Same selector, same property: the last rule wins. * has the lowest priority, !important the highest."
    ],
    "viDu": {
     "de": "Body text is 16px. What size is a paragraph with font-size: 1.5em, and a heading with font-size: 200%?",
     "buoc": [
      "Step 1 – em and % are relative to the parent size, here 16px.",
      "Step 2 – 1.5em = 1.5 x 16 = 24px.",
      "Step 3 – 200% = 2 x 16 = 32px."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which declaration removes the underline from links?",
      "chon": [
       "text-align: none;",
       "text-decoration: none;",
       "font-style: none;",
       "text-indent: 0;"
      ],
      "dung": 1,
      "dap": "B. text-decoration: none; removes the underline."
     },
     {
      "loai": "ghep",
      "de": "Match each font with its generic family.",
      "cap": [
       [
        "Times New Roman",
        "serif"
       ],
       [
        "Arial",
        "sans-serif"
       ],
       [
        "Consolas",
        "monospace"
       ],
       [
        "Algerian",
        "fantasy"
       ]
      ],
      "dap": "1 – serif; 2 – sans-serif; 3 – monospace; 4 – fantasy."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "font-size: 16 px; works in every browser.",
        "dung": false
       },
       {
        "en": "line-height: 1.5; is allowed without a unit.",
        "dung": true
       },
       {
        "en": "A paragraph inherits the colour of body unless p has its own colour.",
        "dung": true
       },
       {
        "en": "A * rule beats a rule written for h1.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "The parent text is 20px. Find 1.5em, 200% and 12pt in px.",
      "dap": "30px; 40px; 16px (12 x 96 / 72)."
     },
     {
      "loai": "giaiThich",
      "de": "Rules: h1 {text-align: center !important;} then h1 {text-align: right;}. Explain in English how h1 is aligned.",
      "dap": "h1 is centred, because !important has the highest priority even though the right rule comes later."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 14; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng đúng các thuộc tính phông chữ và màu chữ.",
      "en": "Uses font and colour properties correctly."
     },
     {
      "vi": "Dùng đúng các thuộc tính dòng văn bản.",
      "en": "Uses the line properties correctly."
     },
     {
      "vi": "Giải thích được kế thừa, thứ tự áp dụng, * và !important.",
      "en": "Explains inheritance, the order of rules, * and !important."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng tên thuộc tính tiếng Anh.",
      "en": "Reads English property names correctly."
     },
     {
      "vi": "Giải thích bằng because, unless.",
      "en": "Explains with because and unless."
     }
    ],
    "exit": [
     {
      "vi": "Viết mẫu cho đoạn văn: phông Arial, cỡ 18px, căn đều hai bên.",
      "en": "Write a rule for paragraphs: Arial, 18px, justified."
     },
     {
      "vi": "Chữ cha 16px, 1.5em bằng bao nhiêu px?",
      "en": "Parent text is 16px. How many px is 1.5em?"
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
     "vi": "Đặt tình huống trình bày bản tin trận đấu; dự đoán thứ tự áp dụng hai mẫu cùng thuộc tính.",
     "en": "Set the match report problem; predict which of two rules for the same property wins."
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
     "vi": "Thử trang Lịch sử CSS: đổi họ phông, cỡ, màu tiêu đề, thụt lề, chiều cao dòng; thử ví dụ * và !important.",
     "en": "Try the Lịch sử CSS page: change the heading font, size and colour, the indent and line height; try the * and !important example."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai14.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai14.html; observation table."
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
     "vi": "Tính cỡ chữ em, % và chiều cao dòng; giải thích kế thừa, thứ tự, *, !important.",
     "en": "Work out em and % sizes and line heights; explain inheritance, order, * and !important."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng tính.",
     "en": "Try-it cell, calculation table."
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
     "vi": "Kiến thức: định dạng văn bản bằng CSS",
     "en": "Explain: styling text with CSS"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các nhóm thuộc tính phông, màu, dòng văn bản và quy tắc áp dụng song ngữ; đọc mã mẫu.",
     "en": "State the font, colour and line property groups and the cascade rules in both languages; read sample code."
    },
    "noiDung": {
     "vi": "font-family; font-size; font-style; font-weight; color; line-height; text-indent; text-align; text-decoration.",
     "en": "font-family; font-size; font-style; font-weight; color; line-height; text-indent; text-align; text-decoration."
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
     "vi": "Phản biện mẫu CSS do AI viết: * {color: gray;} làm body {color: blue;} không có tác dụng với đoạn văn.",
     "en": "Question AI CSS where * {color: gray;} stops body {color: blue;} reaching the paragraphs."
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
     "vi": "Luyện tập tính cỡ chữ, trình bày bản tin trận đấu; củng cố từ vựng.",
     "en": "Practise size calculations and lay out the match report; review vocabulary."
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
    "vi": "Bài 14. Định dạng văn bản bằng CSS",
    "en": "Lesson 14. Styling text with CSS"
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
      "vi": "Trình bày bản tin trận đấu của đội bóng cho dễ đọc → thử phông, cỡ, màu, dòng văn bản trên trang tự học → tính cỡ chữ em, %, chiều cao dòng; tìm hiểu kế thừa, thứ tự, *, !important → phản biện mẫu CSS do AI viết dùng * làm mất màu kế thừa",
      "en": "Lay out the team's match report so it is easy to read → try fonts, sizes, colours and line settings on the self-study page → work out em, % and line heights; explore inheritance, order, * and !important → question AI CSS whose * rule overrides an inherited colour"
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
     "Good morning, class. Yesterday's match report is just plain text. Today we make it look like a real sports page with CSS fonts, colours and line spacing.",
     "Chào cả lớp. Bản tin trận đấu hôm qua mới chỉ là chữ trơn. Hôm nay ta làm nó giống một trang báo thể thao thật bằng phông, màu và khoảng cách dòng của CSS."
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
     "font family",
     "/fɒnt ˈfæməli/",
     "họ phông chữ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai14.html (ô thử mã HTML, CSS: trang Lịch sử CSS, ví dụ *, !important). Phông có trên máy mỗi học sinh có thể khác nhau, nên chữ mẫu trông hơi khác giữa các máy; đó là lí do cuối font-family nên có họ phông chung như serif, sans-serif. Bài cũ (tin12-bai14) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các thuộc tính font-family, font-size, font-style, font-weight, color, line-height, text-indent, text-align, text-decoration; tính kế thừa, thứ tự áp dụng, *, !important.",
       "en": "**Recognise** font-family, font-size, font-style, font-weight, color, line-height, text-indent, text-align and text-decoration; inheritance, rule order, * and !important."
      },
      {
       "vi": "**Thử, sửa mẫu CSS định dạng văn bản trên trang tự học** và quan sát kết quả.",
       "en": "**Try and edit text-styling CSS on the self-study page** and watch the result."
      },
      {
       "vi": "**Tính và giải thích bằng tiếng Việt và tiếng Anh** cỡ chữ em, %, chiều cao dòng.",
       "en": "**Work out and explain em, % font sizes and line heights in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá mẫu CSS do AI viết**: phát hiện * lấn át màu kế thừa.",
       "en": "**Judge CSS written by AI**: spot a * rule overriding an inherited colour."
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
         "vi": "Tình huống bản tin trận đấu; dự đoán",
         "en": "The match report; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử phông, màu, dòng văn bản trên trang tự học",
         "en": "Try fonts, colours and line settings on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Tính em, %, chiều cao dòng; kế thừa và thứ tự",
         "en": "Work out em, % and line height; inheritance and order"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thuộc tính định dạng văn bản song ngữ",
         "en": "Text-styling properties in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mẫu CSS của AI",
         "en": "Fix the AI CSS"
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
         "vi": "Trình bày văn bản trên web dễ đọc: phông, cỡ, khoảng cách dòng hợp lí.",
         "en": "Make web text easy to read: sensible fonts, sizes and line spacing."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI gợi ý cặp phông chữ cho tiêu đề và đoạn văn, rồi tự thử trên trang.",
         "en": "Ask AI to suggest a heading and body font pair, then try it on your page."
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
         "vi": "font family",
         "en": "font family"
        },
        {
         "vi": "/fɒnt ˈfæməli/",
         "en": "/fɒnt ˈfæməli/"
        },
        {
         "vi": "họ phông chữ",
         "en": "họ phông chữ"
        }
       ],
       [
        {
         "vi": "serif",
         "en": "serif"
        },
        {
         "vi": "/ˈserɪf/",
         "en": "/ˈserɪf/"
        },
        {
         "vi": "chân chữ (phông có chân)",
         "en": "chân chữ (phông có chân)"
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
         "vi": "độ đậm",
         "en": "độ đậm"
        }
       ],
       [
        {
         "vi": "italic",
         "en": "italic"
        },
        {
         "vi": "/ɪˈtælɪk/",
         "en": "/ɪˈtælɪk/"
        },
        {
         "vi": "chữ nghiêng",
         "en": "chữ nghiêng"
        }
       ],
       [
        {
         "vi": "indent",
         "en": "indent"
        },
        {
         "vi": "/ɪnˈdent/",
         "en": "/ɪnˈdent/"
        },
        {
         "vi": "thụt lề",
         "en": "thụt lề"
        }
       ],
       [
        {
         "vi": "align",
         "en": "align"
        },
        {
         "vi": "/əˈlaɪn/",
         "en": "/əˈlaɪn/"
        },
        {
         "vi": "căn lề",
         "en": "căn lề"
        }
       ],
       [
        {
         "vi": "inherit",
         "en": "inherit"
        },
        {
         "vi": "/ɪnˈherɪt/",
         "en": "/ɪnˈherɪt/"
        },
        {
         "vi": "kế thừa",
         "en": "kế thừa"
        }
       ],
       [
        {
         "vi": "priority",
         "en": "priority"
        },
        {
         "vi": "/praɪˈɒrəti/",
         "en": "/praɪˈɒrəti/"
        },
        {
         "vi": "mức ưu tiên",
         "en": "mức ưu tiên"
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
     "font family",
     "/fɒnt ˈfæməli/",
     "họ phông chữ"
    ],
    [
     "serif",
     "/ˈserɪf/",
     "chân chữ (phông có chân)"
    ],
    [
     "weight",
     "/weɪt/",
     "độ đậm"
    ],
    [
     "italic",
     "/ɪˈtælɪk/",
     "chữ nghiêng"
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
    "vi": "Tình huống: bản tin trận đấu dễ đọc",
    "en": "Problem: an easy-to-read match report"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bản tin trận 12A1 thắng 12A3 với tỉ số 3–1 đang là chữ đen, sát nhau. Em muốn tiêu đề to, đậm, màu đỏ; đoạn văn phông có chân, thụt đầu dòng, dòng thưa; liên kết bỏ gạch chân.",
      "en": "The report of 12A1's 3–1 win over 12A3 is plain black, tightly packed text. You want a big, bold, red headline; serif paragraphs with an indent and wider line spacing; links without underlines."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Mong muốn",
        "en": "Goal"
       },
       {
        "vi": "Thuộc tính CSS",
        "en": "CSS property"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phông chữ",
         "en": "Font"
        },
        {
         "vi": "font-family",
         "en": "font-family"
        }
       ],
       [
        {
         "vi": "Cỡ, đậm, nghiêng",
         "en": "Size, bold, italic"
        },
        {
         "vi": "font-size, font-weight, font-style",
         "en": "font-size. font-weight. font-style"
        }
       ],
       [
        {
         "vi": "Màu chữ",
         "en": "Text colour"
        },
        {
         "vi": "color",
         "en": "color"
        }
       ],
       [
        {
         "vi": "Dòng thưa, thụt đầu dòng, căn lề",
         "en": "Line spacing, indent, alignment"
        },
        {
         "vi": "line-height, text-indent, text-align",
         "en": "line-height. text-indent. text-align"
        }
       ],
       [
        {
         "vi": "Bỏ gạch chân",
         "en": "Remove underline"
        },
        {
         "vi": "text-decoration",
         "en": "text-decoration"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thuộc tính nào căn đều hai bên đoạn văn?",
       "en": "Which property justifies a paragraph?"
      },
      "chon": [
       {
        "vi": "text-align: justify",
        "en": "text-align: justify"
       },
       {
        "vi": "text-indent: 2em",
        "en": "text-indent: 2em"
       },
       {
        "vi": "line-height: 2",
        "en": "line-height: 2"
       },
       {
        "vi": "font-style: italic",
        "en": "font-style: italic"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "text-align nhận left, right, center, justify.",
       "en": "text-align takes left, right, center or justify."
      }
     }
    }
   ],
   "giang": [
    [
     "Good typography makes text easy to read.",
     "Trình bày chữ tốt giúp đọc dễ dàng."
    ]
   ],
   "meo": "Có thể chiếu một trang báo thể thao điện tử để học sinh nhận xét."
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
      "vi": "Trong <style> có hai mẫu viết liên tiếp: h1 {color: red;} rồi h1 {color: green;}. Tiêu đề h1 màu gì?",
      "en": "The <style> holds two rules in a row: h1 {color: red;} then h1 {color: green;}. What colour is the h1?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Đỏ, vì mẫu viết trước.",
       "en": "A. Red, because that rule comes first."
      },
      {
       "vi": "B. Xanh lá, vì mẫu viết sau cùng được áp dụng.",
       "en": "B. Green, because the last rule wins."
      },
      {
       "vi": "C. Trình duyệt báo lỗi.",
       "en": "C. The browser shows an error."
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
   "meo": "Đáp án B: cùng bộ chọn thì mẫu viết sau thắng."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử định dạng văn bản trên trang tự học",
    "en": "Try text styling on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định dạng văn bản bằng CSS – trang tự học Tin 12 Bài 14 (ô thử mã HTML, CSS)",
       "en": "Styling text with CSS – Tin 12 Lesson 14 self-study page (HTML and CSS try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai14.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (trang Lịch sử CSS, ví dụ *, !important).",
      "ds": [
       {
        "vi": "Trang Lịch sử CSS (Nhiệm vụ 1): Thử mã này, đổi font-size: 16px của tiêu đề thành 2em và color: red thành navy.",
        "en": "The Lịch sử CSS page (Task 1): Try this code, change the headings' font-size: 16px to 2em and color: red to navy."
       },
       {
        "vi": "Thêm line-height: 2; text-align: justify; vào mẫu p rồi Xem trang.",
        "en": "Add line-height: 2; text-align: justify; to the p rule and view the page."
       },
       {
        "vi": "Ví dụ * và !important: xoá !important ở mẫu căn giữa, tiêu đề h1 căn thế nào?",
        "en": "The * and !important example: delete !important from the centring rule; how is the h1 aligned now?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one property at a time.",
     "Mỗi lần đổi một thuộc tính."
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
         "vi": "font-size: 2em",
         "en": "font-size: 2em"
        },
        {
         "vi": "tiêu đề to gấp đôi cỡ chữ của phần tử cha",
         "en": "headings twice the parent's font size"
        }
       ],
       [
        {
         "vi": "line-height: 2",
         "en": "line-height: 2"
        },
        {
         "vi": "các dòng trong đoạn văn thưa ra",
         "en": "lines in the paragraphs spread out"
        }
       ],
       [
        {
         "vi": "text-align: justify",
         "en": "text-align: justify"
        },
        {
         "vi": "đoạn văn thẳng đều hai mép",
         "en": "paragraphs line up at both edges"
        }
       ],
       [
        {
         "vi": "Có !important ở mẫu căn giữa",
         "en": "!important on the centring rule"
        },
        {
         "vi": "h1 căn giữa dù mẫu căn phải viết sau",
         "en": "the h1 stays centred though the right-align rule comes later"
        }
       ],
       [
        {
         "vi": "Xoá !important",
         "en": "Remove !important"
        },
        {
         "vi": "h1 căn phải (mẫu viết sau cùng)",
         "en": "the h1 aligns right (the last rule)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The last rule wins, unless one is important.",
     "Mẫu viết sau thắng, trừ khi có !important."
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
    "vi": "Tính cỡ chữ, chiều cao dòng; quy tắc áp dụng",
    "en": "Sizes, line heights and cascade rules"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mẫu",
        "en": "Rule"
       },
       {
        "vi": "Cỡ chữ cha",
        "en": "Parent size"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "font-size: 1.5em",
         "en": "font-size: 1.5em"
        },
        {
         "vi": "16px",
         "en": "16px"
        },
        {
         "vi": "1,5 × 16 = 24px",
         "en": "1.5 × 16 = 24px"
        }
       ],
       [
        {
         "vi": "font-size: 200%",
         "en": "font-size: 200%"
        },
        {
         "vi": "16px",
         "en": "16px"
        },
        {
         "vi": "2 × 16 = 32px",
         "en": "2 × 16 = 32px"
        }
       ],
       [
        {
         "vi": "font-size: 1.5em",
         "en": "font-size: 1.5em"
        },
        {
         "vi": "20px",
         "en": "20px"
        },
        {
         "vi": "1,5 × 20 = 30px",
         "en": "1.5 × 20 = 30px"
        }
       ],
       [
        {
         "vi": "line-height: 2 (chữ 16px)",
         "en": "line-height: 2 (16px text)"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "dòng cao 32px",
         "en": "lines 32px tall"
        }
       ],
       [
        {
         "vi": "line-height: 3em (chữ 16px)",
         "en": "line-height: 3em (16px text)"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "dòng cao 48px",
         "en": "lines 48px tall"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: thuộc tính chữ và dòng văn bản được phần tử con kế thừa; cùng bộ chọn thì mẫu viết sau thắng; * có ưu tiên thấp nhất nhưng vẫn mạnh hơn giá trị chỉ kế thừa; !important cho khai báo ưu tiên cao nhất.",
      "en": "Conclusion: font and line properties are inherited by child elements; with the same selector the later rule wins; * has the lowest priority but still beats a merely inherited value; !important gives a declaration top priority."
     }
    }
   ],
   "giang": [
    [
     "em is relative to the parent's font size.",
     "em tính theo cỡ chữ của phần tử cha."
    ]
   ],
   "meo": "Năng lực số: trình bày nội dung số dễ đọc, phù hợp người xem."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định dạng phông, màu và dòng văn bản",
    "en": "Fonts, colours and lines"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phông: font-family (nhiều tên, cách nhau dấu phẩy, cuối ghi họ phông chung serif, sans-serif…), font-size (px, pt, em, %, từ khoá), font-style (normal, italic), font-weight (normal, bold, 100–900).",
       "en": "Fonts: font-family (several names separated by commas, ending with a generic family such as serif or sans-serif), font-size (px, pt, em, %, keywords), font-style (normal, italic), font-weight (normal, bold, 100–900)."
      },
      {
       "vi": "Màu chữ: color, giá trị là tên màu, mã hexa #00ff00, rgb(0, 255, 0) hoặc hsl(120, 100%, 50%).",
       "en": "Text colour: color, given as a name, a hex code #00ff00, rgb(0, 255, 0) or hsl(120, 100%, 50%)."
      },
      {
       "vi": "Dòng văn bản: line-height, text-indent, text-align (left, right, center, justify), text-decoration (underline, overline, line-through, none). Kế thừa; mẫu sau thắng; * thấp nhất; !important cao nhất.",
       "en": "Lines: line-height, text-indent, text-align (left, right, center, justify), text-decoration (underline, overline, line-through, none). Inheritance; the later rule wins; * is lowest; !important is highest."
      }
     ]
    }
   ],
   "giang": [
    [
     "Always end a font list with a generic family.",
     "Luôn kết thúc danh sách phông bằng một họ phông chung."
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
     "inheritance",
     "/ɪnˈherɪtəns/",
     "tính kế thừa"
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
    "vi": "Mã mẫu: bản tin trận đấu",
    "en": "Sample code: the match report"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> body {font-family: Georgia, serif; color: #333;} h1 {font-family: Arial, sans-serif; font-size: 2em; color: crimson;} p {line-height: 1.6; text-indent: 2em; text-align: justify;} a {text-decoration: none;} </style> <h1>12A1 thắng 12A3 với tỉ số 3–1</h1> <p>Chiều thứ Bảy, đội 12A1 lội ngược dòng sau khi bị dẫn trước. <strong>Minh</strong> lập cú đúp.</p> <p><a href=\"#\">Xem ảnh trận đấu</a></p>",
      "en": "<style> body {font-family: Georgia, serif; color: #333;} h1 {font-family: Arial, sans-serif; font-size: 2em; color: crimson;} p {line-height: 1.6; text-indent: 2em; text-align: justify;} a {text-decoration: none;} </style> <h1>12A1 beat 12A3 3–1</h1> <p>On Saturday afternoon 12A1 came from behind. <strong>Minh</strong> scored twice.</p> <p><a href=\"#\">See match photos</a></p>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: tiêu đề Arial đỏ thẫm cỡ 32px, đoạn văn Georgia thụt đầu dòng, liên kết không gạch chân.",
       "en": "Paste it into a try-it cell and view the page: a crimson Arial headline at 32px, indented Georgia paragraphs and a link with no underline."
      },
      {
       "vi": "Chữ strong kế thừa phông và màu của đoạn văn, chỉ đậm hơn.",
       "en": "The strong text inherits the paragraph's font and colour; it is only bolder."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Children inherit text styles from their parents.",
     "Phần tử con kế thừa định dạng chữ của phần tử cha."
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
      "vi": "Yêu cầu: chữ của cả trang màu xanh dương. Chatbot viết: <style> * {color: gray;} body {color: blue;} </style> <h1>Bản tin</h1> <p>12A1 thắng 3–1.</p>",
      "en": "Task: make all text on the page blue. A chatbot writes: <style> * {color: gray;} body {color: blue;} </style> <h1>Bản tin</h1> <p>12A1 thắng 3–1.</p>"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao tiêu đề và đoạn văn vẫn màu xám?",
       "en": "Why are the heading and paragraph still grey?"
      },
      "chon": [
       {
        "vi": "Mẫu * nhắm thẳng vào h1 và p, còn màu xanh của body chỉ đến p nhờ kế thừa; giá trị đặt thẳng mạnh hơn giá trị kế thừa.",
        "en": "The * rule targets h1 and p directly, while body's blue only reaches them by inheritance; a value set directly beats an inherited one."
       },
       {
        "vi": "Vì body viết sau.",
        "en": "Because body comes later."
       },
       {
        "vi": "Thiếu !important ở *.",
        "en": "* is missing !important."
       },
       {
        "vi": "Trình duyệt không hỗ trợ màu blue.",
        "en": "The browser doesn't support blue."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã: chữ xám. Sửa bằng cách bỏ mẫu * hoặc đổi thành * {color: blue;}.",
       "en": "Paste the AI code into a try-it cell: the text is grey. Fix it by removing the * rule or changing it to * {color: blue;}."
      }
     }
    }
   ],
   "giang": [
    [
     "A direct rule beats an inherited value.",
     "Mẫu đặt thẳng mạnh hơn giá trị kế thừa."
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
       "vi": "Phần tử cha có cỡ chữ 20px. Phần tử con có font-size: 200%. Cỡ chữ của phần tử con là bao nhiêu?",
       "en": "A parent's font size is 20px. Its child has font-size: 200%. What is the child's font size?"
      },
      "chon": [
       {
        "vi": "40px",
        "en": "40px"
       },
       {
        "vi": "20px",
        "en": "20px"
       },
       {
        "vi": "32px",
        "en": "32px"
       },
       {
        "vi": "200px",
        "en": "200px"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "200% = 2 × 20 = 40px.",
       "en": "200% = 2 × 20 = 40px."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 14 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 14 practice test with solutions on Góc Lý Tin."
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
    "vi": "Trình bày bản tin của đội",
    "en": "Lay out the team's report"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: viết bản tin một trận đấu của lớp em, định dạng tiêu đề phông không chân, đoạn văn phông có chân, thụt đầu dòng 2em, dòng cao 1.6.",
       "en": "At home: write a report on one of your class's matches; style the headline in a sans-serif font and the paragraphs in a serif font with a 2em indent and 1.6 line height."
      },
      {
       "vi": "Đưa các mẫu vào tệp doi_bong.css của bài trước để mọi trang của đội dùng chung.",
       "en": "Put the rules in last lesson's doi_bong.css so every team page shares them."
      },
      {
       "vi": "Thử ba cách viết màu (tên, hexa, rgb) cho cùng một màu.",
       "en": "Try three ways (name, hex, rgb) of writing the same colour."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: phông chữ nào dễ đọc trên điện thoại, và vì sao không nên dùng quá nhiều màu chữ?",
      "en": "Discuss: which fonts read well on a phone, and why shouldn't a page use too many text colours?"
     }
    }
   ],
   "giang": [
    [
     "Less is more with colours.",
     "Màu chữ càng ít càng gọn."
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
        "font family",
        "họ phông chữ"
       ],
       [
        "serif",
        "chân chữ (phông có chân)"
       ],
       [
        "weight",
        "độ đậm"
       ],
       [
        "italic",
        "chữ nghiêng"
       ],
       [
        "indent",
        "thụt lề"
       ],
       [
        "align",
        "căn lề"
       ],
       [
        "inherit",
        "kế thừa"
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
       "vi": "Viết mẫu làm mọi đoạn văn thụt đầu dòng 2em, căn đều hai bên.",
       "en": "Write a rule that indents every paragraph 2em and justifies it."
      },
      {
       "vi": "Phần tử cha 16px, con có font-size: 1.5em. Cỡ chữ con?",
       "en": "Parent 16px, child font-size: 1.5em. The child's size?"
      },
      {
       "vi": "!important dùng để làm gì?",
       "en": "What does !important do?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: p {text-indent: 2em; text-align: justify;}. Câu 2: 24px.",
      "en": "Answer to question 1: p {text-indent: 2em; text-align: justify;}. Question 2: 24px."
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
      "vi": "Bài sau: tạo màu cho chữ và nền. Về nhà trình bày bản tin trận đấu và làm đề tự luyện.",
      "en": "Next lesson: colouring text and backgrounds. At home, lay out the match report and do the practice test."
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
