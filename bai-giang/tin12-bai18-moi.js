/* Bài giảng song ngữ – Bài 18. Thực hành tổng hợp thiết kế trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Ba khối flex: 0 0 33.33% có padding 0 12px: với * {box-sizing: border-box;} vừa một hàng; bỏ box-sizing thì mỗi khối rộng 33.33% cộng 24px nên khối thứ ba rớt xuống hàng dưới. Ba khối 31% cộng lề 1% mỗi bên: 3 × 33% = 99%. Khối rộng 300px, padding 20px, viền 2px: có border-box thì vẫn rộng 300px, không có thì 344px.
   Bài cũ tin12-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai18-moi",
 "tomTat": "../tin-hoc/tin12-bai18.html",
 "tieuDe": {
  "vi": "Bài 18. Thực hành tổng hợp thiết kế trang web (khung Góc Lý Tin)",
  "en": "Lesson 18. Web design practice (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lập kế hoạch và viết CSS, tiết 2 làm các trang và kiểm tra (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Thư mục mẫu clb có sẵn ảnh banner.jpg, the_thao.jpg để các nhóm chép vào máy.",
     "en": "A sample clb folder with banner.jpg and the_thao.jpg for groups to copy."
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
    "vi": "Mức 3: banner, footer, layout, flex, row, link là tiếng Anh; HS mô tả cấu trúc website bằng câu ngắn; bảng từ (slide 4), Worksheet 18. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên vùng và tệp bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: banner, footer, layout, flex, row and link are English; Ss describe the site structure in short sentences; word list (slide 4), Worksheet 18. New classes: Level 2 – teach in Vietnamese and read area and file names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 18; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "layout",
     "am": "/ˈleɪaʊt/",
     "nghia": "bố cục",
     "cau": "Every page has the same layout."
    },
    {
     "tu": "banner",
     "am": "/ˈbænə/",
     "nghia": "phần đầu trang (băng rôn)",
     "cau": "The banner shows the site name."
    },
    {
     "tu": "footer",
     "am": "/ˈfʊtə/",
     "nghia": "chân trang",
     "cau": "The footer has links to every page."
    },
    {
     "tu": "consistent",
     "am": "/kənˈsɪstənt/",
     "nghia": "thống nhất",
     "cau": "One style sheet keeps the pages consistent."
    },
    {
     "tu": "row",
     "am": "/rəʊ/",
     "nghia": "hàng",
     "cau": "The row has three blocks."
    },
    {
     "tu": "wrap",
     "am": "/ræp/",
     "nghia": "xuống hàng",
     "cau": "The blocks wrap onto a new row."
    },
    {
     "tu": "broken link",
     "am": "/ˈbrəʊkən lɪŋk/",
     "nghia": "liên kết hỏng",
     "cau": "A wrong file name makes a broken link."
    },
    {
     "tu": "duplicate",
     "am": "/ˈdjuːplɪkeɪt/",
     "nghia": "nhân bản",
     "cau": "Duplicate index.html to make a new page."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu trúc website",
       "en": "Describing a site structure"
      },
      "mau": [
       "The home page links to two club pages.",
       "Every page links back to the home page."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả bố cục",
       "en": "Describing a layout"
      },
      "mau": [
       "Each page has a banner, a content area and a footer.",
       "The row is split into three equal blocks."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo lỗi và cách sửa",
       "en": "Reporting a bug and a fix"
      },
      "mau": [
       "The link is broken because the file name has a capital letter.",
       "We added the link line, so the page has styles now."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi thảo luận nhóm, đặt tên tệp, tên lớp CSS và khi trình bày sản phẩm.",
     "en": "Ss use English when they discuss in groups, name files and CSS classes and present their products."
    }
   },
   "c4": {
    "content": {
     "vi": "Website nhiều trang dùng chung một tệp CSS; bố cục banner – nội dung – chân trang; display: flex, flex-wrap, flex-basis; @media; kiểm tra liên kết.",
     "en": "A multi-page site sharing one CSS file; the banner – content – footer layout; display: flex, flex-wrap and flex-basis; @media; checking links."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả cấu trúc, bố cục và báo lỗi.",
     "en": "Use the frames in b) to describe the structure and layout and report bugs."
    },
    "cognition": {
     "vi": "Lập kế hoạch dự án; tính tỉ lệ cột; tìm và sửa lỗi.",
     "en": "Plan a project; work out column widths; find and fix bugs."
    },
    "culture": {
     "vi": "Giới thiệu câu lạc bộ ngoại khoá của trường; làm việc nhóm, tôn trọng bản quyền ảnh.",
     "en": "Introducing the school's clubs; teamwork and respecting photo copyright."
    }
   },
   "phieu": {
    "tomTat": [
     "A multi-page site links every page to one style.css with <link rel=\"stylesheet\" href=\"style.css\"> in <head>.",
     "Each page has a banner, a content area and a footer; duplicate a page and change only the content.",
     "display: flex puts child blocks in a row; flex: 0 0 33.33% makes three columns; the total must not go over 100%.",
     "Use relative paths with / and no spaces or capital letters in file names."
    ],
    "viDu": {
     "de": "Four equal blocks, each with a 1% margin on both sides: what flex-basis?",
     "buoc": [
      "Step 1 – Each block may take 100% / 4 = 25%.",
      "Step 2 – Take away the margins: 25% - 2 x 1% = 23%.",
      "Step 3 – Write flex: 0 0 23%; the total is 4 x 25% = 100%."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where does the <link> line for style.css go?",
      "chon": [
       "In <head>",
       "In the footer",
       "At the end of <body>",
       "In style.css"
      ],
      "dung": 0,
      "dap": "A. In <head>."
     },
     {
      "loai": "ghep",
      "de": "Match each CSS rule with what it does.",
      "cap": [
       [
        "display: flex",
        "puts child blocks in a row"
       ],
       [
        "flex-wrap: wrap",
        "moves blocks to a new row"
       ],
       [
        "box-sizing: border-box",
        "counts padding inside the width"
       ],
       [
        "@media (max-width: 600px)",
        "rules for narrow screens"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Changing one colour in style.css changes every page.",
        "dung": true
       },
       {
        "en": "The_Thao.html and the_thao.html are the same file on a web server.",
        "dung": false
       },
       {
        "en": "url(anh\\banner.jpg) is right on the web.",
        "dung": false
       },
       {
        "en": "Put the @media block at the end of the CSS file.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "Three blocks of 31% each, margin 1% on both sides: what is the total width?",
      "dap": "3 x (31% + 2%) = 99%, so they fit in one row."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why .block_3:hover h3 beats .block_3 h3.",
      "dap": ".block_3:hover h3 weighs 21 and .block_3 h3 weighs 11, so the hover rule wins."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 18; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Làm được website nhiều trang có bố cục thống nhất.",
      "en": "Builds a multi-page site with a consistent layout."
     },
     {
      "vi": "Dùng chung một tệp CSS; chia cột đúng bằng flex.",
      "en": "Shares one CSS file; splits columns correctly with flex."
     },
     {
      "vi": "Tìm và sửa được liên kết hỏng.",
      "en": "Finds and fixes broken links."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng layout, banner, footer, consistent.",
      "en": "Reads layout, banner, footer and consistent correctly."
     },
     {
      "vi": "Trình bày sản phẩm bằng 3–4 câu tiếng Anh.",
      "en": "Presents the product in 3–4 English sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết dòng liên kết tới style.css.",
      "en": "Write the link line to style.css."
     },
     {
      "vi": "Viết flex cho bốn khối bằng nhau, không có lề.",
      "en": "Write flex for four equal blocks with no margin."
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
     "vi": "Đặt tình huống website câu lạc bộ bóng đá nhiều trang; dự đoán tác dụng của một tệp CSS dùng chung.",
     "en": "Set the multi-page club website problem; predict what one shared CSS file does."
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
     "vi": "Thử trang chủ: thay <link> bằng <style> chứa style.css; đổi màu banner, tỉ lệ cột; bỏ box-sizing.",
     "en": "Try the home page: replace <link> with a <style> holding style.css; change the banner colour and column share; remove box-sizing."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai18.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai18.html; observation table."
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
     "vi": "Tính tổng tỉ lệ các cột; so sánh chiều rộng khối có và không có border-box; giải thích vì sao @media đặt cuối tệp.",
     "en": "Add up the column shares; compare block widths with and without border-box; explain why @media goes at the end."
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
     "vi": "Kiến thức: thực hành tổng hợp thiết kế trang web",
     "en": "Explain: a combined web design practice"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các bước làm website nhiều trang và các mẫu CSS bố cục song ngữ; đọc mã mẫu.",
     "en": "State the steps for a multi-page site and the layout CSS in both languages; read sample code."
    },
    "noiDung": {
     "vi": "<link rel=\"stylesheet\" href=\"style.css\">; display: flex; flex: 0 0 33.33%; box-sizing: border-box; @media (max-width: 600px).",
     "en": "<link rel=\"stylesheet\" href=\"style.css\">; display: flex; flex: 0 0 33.33%; box-sizing: border-box; @media (max-width: 600px)."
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
     "vi": "Phản biện CSS do AI viết cho ba khối nhưng thiếu * {box-sizing: border-box;}.",
     "en": "Question AI CSS for three blocks that leaves out * {box-sizing: border-box;}."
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
     "vi": "Luyện tập tính cột; thêm trang đăng kí và hiệu ứng :hover; củng cố từ vựng.",
     "en": "Practise column sums; add a sign-up page and :hover effects; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Website của nhóm, phiếu ra lớp.",
     "en": "Group websites and exit tickets."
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
    "vi": "Bài 18. Thực hành tổng hợp thiết kế trang web",
    "en": "Lesson 18. Web design practice"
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
      "vi": "Làm website câu lạc bộ bóng đá nhiều trang có cùng giao diện → thử trang chủ ba khối trên trang tự học → tính chia cột theo phần trăm, vai trò box-sizing và @media → phản biện CSS do AI viết thiếu box-sizing làm khối thứ ba rớt xuống hàng",
      "en": "Build a multi-page football club website with one shared look → try the three-block home page on the self-study page → work out percentage columns and the role of box-sizing and @media → question AI CSS that drops box-sizing and pushes the third block down"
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
     "Good morning, class. Today we put everything together: several pages, one shared CSS file and a clean three-column home page for the school football club.",
     "Chào cả lớp. Hôm nay ta tổng hợp mọi thứ: nhiều trang, một tệp CSS dùng chung và trang chủ ba cột gọn gàng cho câu lạc bộ bóng đá của trường."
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
     "layout",
     "/ˈleɪaʊt/",
     "bố cục"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai18.html. Trang chủ index.html dùng <link> tới style.css nên trong ô thử mã hiện chưa định dạng; muốn xem đúng giao diện, học sinh thay dòng <link> bằng <style> và dán nội dung style.css vào giữa. Khung xem trước hẹp dưới 600px thì ba khối xếp dọc (khối @media). Bài cũ (tin12-bai18) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** cách tổ chức website nhiều trang dùng chung một tệp CSS; bố cục phần đầu, nội dung, chân trang; display: flex, box-sizing, @media.",
       "en": "**Recognise** how a multi-page site shares one CSS file; the header, content and footer layout; display: flex, box-sizing and @media."
      },
      {
       "vi": "**Thử, sửa trang chủ ba khối trên trang tự học** và quan sát bố cục thay đổi.",
       "en": "**Try and edit the three-block home page on the self-study page** and watch the layout change."
      },
      {
       "vi": "**Tính chia cột theo phần trăm và giải thích bằng tiếng Việt và tiếng Anh** vai trò của box-sizing, @media.",
       "en": "**Work out percentage columns and explain box-sizing and @media in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá CSS do AI viết**: phát hiện thiếu box-sizing làm vỡ bố cục.",
       "en": "**Judge CSS written by AI**: spot a missing box-sizing that breaks the layout."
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
         "vi": "Tình huống website câu lạc bộ bóng đá; dự đoán",
         "en": "The football club website; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử trang chủ ba khối trên trang tự học",
         "en": "Try the three-block home page on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Tính chia cột, box-sizing, @media",
         "en": "Columns, box-sizing and @media"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tổ chức website nhiều trang song ngữ",
         "en": "Organising a multi-page site in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa CSS của AI",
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
         "vi": "Làm việc nhóm trên một thư mục chung; dùng ảnh có quyền sử dụng; xem trang ở chế độ điện thoại (F12).",
         "en": "Work as a group on one shared folder; use photos you may use; view the page in phone mode (F12)."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI gợi ý bảng màu hoặc tìm lỗi một đoạn CSS, rồi tự chạy thử và sửa.",
         "en": "Ask AI for a colour scheme or to find a bug in some CSS, then test and fix it yourself."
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
         "vi": "layout",
         "en": "layout"
        },
        {
         "vi": "/ˈleɪaʊt/",
         "en": "/ˈleɪaʊt/"
        },
        {
         "vi": "bố cục",
         "en": "bố cục"
        }
       ],
       [
        {
         "vi": "banner",
         "en": "banner"
        },
        {
         "vi": "/ˈbænə/",
         "en": "/ˈbænə/"
        },
        {
         "vi": "phần đầu trang (băng rôn)",
         "en": "phần đầu trang (băng rôn)"
        }
       ],
       [
        {
         "vi": "footer",
         "en": "footer"
        },
        {
         "vi": "/ˈfʊtə/",
         "en": "/ˈfʊtə/"
        },
        {
         "vi": "chân trang",
         "en": "chân trang"
        }
       ],
       [
        {
         "vi": "consistent",
         "en": "consistent"
        },
        {
         "vi": "/kənˈsɪstənt/",
         "en": "/kənˈsɪstənt/"
        },
        {
         "vi": "thống nhất",
         "en": "thống nhất"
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
         "vi": "wrap",
         "en": "wrap"
        },
        {
         "vi": "/ræp/",
         "en": "/ræp/"
        },
        {
         "vi": "xuống hàng",
         "en": "xuống hàng"
        }
       ],
       [
        {
         "vi": "broken link",
         "en": "broken link"
        },
        {
         "vi": "/ˈbrəʊkən lɪŋk/",
         "en": "/ˈbrəʊkən lɪŋk/"
        },
        {
         "vi": "liên kết hỏng",
         "en": "liên kết hỏng"
        }
       ],
       [
        {
         "vi": "duplicate",
         "en": "duplicate"
        },
        {
         "vi": "/ˈdjuːplɪkeɪt/",
         "en": "/ˈdjuːplɪkeɪt/"
        },
        {
         "vi": "nhân bản",
         "en": "nhân bản"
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
     "layout",
     "/ˈleɪaʊt/",
     "bố cục"
    ],
    [
     "banner",
     "/ˈbænə/",
     "phần đầu trang (băng rôn)"
    ],
    [
     "footer",
     "/ˈfʊtə/",
     "chân trang"
    ],
    [
     "consistent",
     "/kənˈsɪstənt/",
     "thống nhất"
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
    "vi": "Tình huống: website câu lạc bộ bóng đá",
    "en": "Problem: the football club website"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu lạc bộ bóng đá của trường cần website gồm trang chủ, trang Lịch tập, trang Cầu thủ và trang Đăng kí. Mọi trang có cùng phần đầu, chân trang và màu sắc; trang chủ chia ba khối giới thiệu.",
      "en": "The school football club needs a website with a home page, a Training page, a Players page and a Sign-up page. Every page shares the header, footer and colours; the home page has three intro blocks."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần",
        "en": "Part"
       },
       {
        "vi": "Làm bằng",
        "en": "Built with"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phần đầu (banner)",
         "en": "Header (banner)"
        },
        {
         "vi": "<header class=\"banner\">",
         "en": "<header class=\"banner\">"
        }
       ],
       [
        {
         "vi": "Ba khối giới thiệu",
         "en": "Three intro blocks"
        },
        {
         "vi": ".row {display: flex;} + .block_3",
         "en": ".row {display: flex;} + .block_3"
        }
       ],
       [
        {
         "vi": "Chân trang có liên kết",
         "en": "Footer with links"
        },
        {
         "vi": "<footer>",
         "en": "<footer>"
        }
       ],
       [
        {
         "vi": "Định dạng chung",
         "en": "Shared styling"
        },
        {
         "vi": "một tệp style.css",
         "en": "one style.css file"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao website nhiều trang nên dùng chung một tệp CSS?",
       "en": "Why should a multi-page site share one CSS file?"
      },
      "chon": [
       {
        "vi": "Để mọi trang cùng giao diện; sửa một tệp là cả website đổi theo.",
        "en": "So every page looks the same, and editing one file restyles the whole site."
       },
       {
        "vi": "Để trang tải chậm hơn.",
        "en": "To make pages load slower."
       },
       {
        "vi": "Vì HTML không có định dạng.",
        "en": "Because HTML has no formatting."
       },
       {
        "vi": "Không cần thiết.",
        "en": "It isn't needed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi trang chỉ cần một dòng <link rel=\"stylesheet\" href=\"style.css\">.",
       "en": "Each page needs just one line: <link rel=\"stylesheet\" href=\"style.css\">."
      }
     }
    }
   ],
   "giang": [
    [
     "One style sheet, many pages.",
     "Một tệp CSS, nhiều trang."
    ]
   ],
   "meo": "Có thể cho các nhóm xem website một câu lạc bộ bóng đá thật để nhận xét bố cục."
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
      "vi": "Ba khối mỗi khối flex: 0 0 33.33% và padding 0 12px, nhưng tệp CSS không có * {box-sizing: border-box;}. Ba khối xếp thế nào?",
      "en": "Three blocks each have flex: 0 0 33.33% and padding 0 12px, but the CSS has no * {box-sizing: border-box;}. How are they laid out?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ba khối nằm vừa một hàng.",
       "en": "A. All three fit on one row."
      },
      {
       "vi": "B. Khối thứ ba rớt xuống hàng dưới.",
       "en": "B. The third block drops to the next row."
      },
      {
       "vi": "C. Ba khối chồng lên nhau.",
       "en": "C. The blocks overlap."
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
   "meo": "Đáp án B: padding cộng thêm làm tổng vượt 100%."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử trang chủ ba khối trên trang tự học",
    "en": "Try the three-block home page on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành tổng hợp thiết kế trang web – trang tự học Tin 12 Bài 18 (ô thử mã HTML, CSS)",
       "en": "A combined web design practice – Tin 12 Lesson 18 self-study page (HTML and CSS try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai18.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "21/12/2026: đối chiếu khối mã trang chủ index.html có nút Thử mã này và tệp style.css trên trang.",
      "ds": [
       {
        "vi": "Trang chủ index.html: Thử mã này; thay dòng <link rel=\"stylesheet\" href=\"style.css\"> bằng <style>…</style> chứa nội dung style.css ở Bước 2, rồi Xem trang.",
        "en": "The index.html home page: Try this code; replace <link rel=\"stylesheet\" href=\"style.css\"> with <style>…</style> holding the style.css text from Step 2, then view the page."
       },
       {
        "vi": "Đổi màu nền .banner thành #0b7a75 và đổi chữ Thể thao thành Bóng đá.",
        "en": "Change the .banner background to #0b7a75 and the word Thể thao to Bóng đá."
       },
       {
        "vi": "Xoá dòng * {box-sizing: border-box;} rồi Xem trang: khối thứ ba ở đâu?",
        "en": "Delete * {box-sizing: border-box;} and view the page: where is the third block?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Paste the style sheet into a style tag to preview it.",
     "Dán nội dung tệp CSS vào thẻ style để xem thử."
    ]
   ],
   "lenh": [
    [
     "Predict the layout before you press View.",
     "Dự đoán bố cục trước khi bấm Xem."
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
         "vi": "Dùng <link> tới style.css",
         "en": "<link> to style.css"
        },
        {
         "vi": "chữ đen nền trắng (ô thử mã không có tệp style.css)",
         "en": "black text on white (the try-it cell has no style.css file)"
        }
       ],
       [
        {
         "vi": "Dán style.css vào <style>",
         "en": "style.css pasted into <style>"
        },
        {
         "vi": "banner xanh, ba khối giới thiệu, chân trang tối",
         "en": "a blue banner, three intro blocks, a dark footer"
        }
       ],
       [
        {
         "vi": "Đổi màu .banner",
         "en": "Change the .banner colour"
        },
        {
         "vi": "phần đầu đổi màu",
         "en": "the header changes colour"
        }
       ],
       [
        {
         "vi": "Xoá box-sizing",
         "en": "Remove box-sizing"
        },
        {
         "vi": "khối thứ ba rớt xuống hàng dưới",
         "en": "the third block drops a row"
        }
       ],
       [
        {
         "vi": "Khung xem hẹp dưới 600px",
         "en": "Preview narrower than 600px"
        },
        {
         "vi": "ba khối xếp dọc (khối @media)",
         "en": "the blocks stack (the @media block)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Without box-sizing, padding makes boxes wider.",
     "Không có box-sizing, padding làm khối rộng thêm."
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
    "vi": "Tính chia cột và chiều rộng khối",
    "en": "Columns and block widths"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết lập",
        "en": "Setting"
       },
       {
        "vi": "Cách tính",
        "en": "Working"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "3 khối × 33.33%",
         "en": "3 blocks × 33.33%"
        },
        {
         "vi": "3 × 33.33% ≈ 100%",
         "en": "3 × 33.33% ≈ 100%"
        },
        {
         "vi": "vừa một hàng",
         "en": "one row"
        }
       ],
       [
        {
         "vi": "3 khối 31%, lề 1% mỗi bên",
         "en": "3 blocks 31%, 1% margin each side"
        },
        {
         "vi": "3 × (31% + 2%) = 99%",
         "en": "3 × (31% + 2%) = 99%"
        },
        {
         "vi": "vừa một hàng",
         "en": "one row"
        }
       ],
       [
        {
         "vi": "4 khối × 30%",
         "en": "4 blocks × 30%"
        },
        {
         "vi": "4 × 30% = 120%",
         "en": "4 × 30% = 120%"
        },
        {
         "vi": "khối thứ tư xuống hàng",
         "en": "the fourth wraps"
        }
       ],
       [
        {
         "vi": "width 300px, padding 20px, viền 2px, border-box",
         "en": "width 300px, padding 20px, 2px border, border-box"
        },
        {
         "vi": "đã tính cả padding, viền",
         "en": "padding and border included"
        },
        {
         "vi": "300px",
         "en": "300px"
        }
       ],
       [
        {
         "vi": "như trên, không border-box",
         "en": "same, no border-box"
        },
        {
         "vi": "300 + 40 + 4",
         "en": "300 + 40 + 4"
        },
        {
         "vi": "344px",
         "en": "344px"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: tổng tỉ lệ các cột trên một hàng không vượt 100%; box-sizing: border-box giữ đúng độ rộng đã đặt; khối @media đặt cuối tệp để mẫu bên trong (cùng trọng số, viết sau) thắng khi màn hình hẹp.",
      "en": "Conclusion: the column shares on a row must not exceed 100%; box-sizing: border-box keeps the width you set; the @media block goes last so its rules (equal weight, written later) win on narrow screens."
     }
    }
   ],
   "giang": [
    [
     "Keep the total at or below one hundred per cent.",
     "Giữ tổng không quá một trăm phần trăm."
    ]
   ],
   "meo": "Năng lực số: thiết kế trang hiển thị tốt trên cả điện thoại."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tổ chức website nhiều trang",
    "en": "Organising a multi-page site"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thư mục website: các tệp HTML và style.css cùng thư mục, ảnh trong thư mục con anh; đường dẫn tương đối dùng dấu /, tên tệp không dấu, không khoảng trắng.",
       "en": "The site folder: HTML files and style.css together, images in an anh subfolder; relative paths use /, and file names have no accents or spaces."
      },
      {
       "vi": "Mọi trang có <link rel=\"stylesheet\" href=\"style.css\"> trong <head>; bố cục chung banner – nội dung – footer; tạo trang mới bằng cách nhân bản rồi sửa phần nội dung.",
       "en": "Every page has <link rel=\"stylesheet\" href=\"style.css\"> in <head>; a shared banner–content–footer layout; new pages are copies with new content."
      },
      {
       "vi": "Bố cục: .row {display: flex; flex-wrap: wrap;} xếp khối thành hàng; .block_3 {flex: 0 0 33.33%;} chia ba cột; * {box-sizing: border-box;}; @media (max-width: 600px) cho màn hình hẹp.",
       "en": "Layout: .row {display: flex; flex-wrap: wrap;} lines blocks up in a row; .block_3 {flex: 0 0 33.33%;} makes three columns; * {box-sizing: border-box;}; @media (max-width: 600px) for narrow screens."
      }
     ]
    }
   ],
   "giang": [
    [
     "Copy a page, then change only the content.",
     "Nhân bản trang rồi chỉ sửa phần nội dung."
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
     "layout",
     "/ˈleɪaʊt/",
     "bố cục"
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
    "vi": "Mã mẫu: trang chủ câu lạc bộ bóng đá",
    "en": "Sample code: the football club home page"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> * {box-sizing: border-box;} .banner {background-color: #0b7a75; color: white; text-align: center; padding: 30px;} .row {display: flex; flex-wrap: wrap;} .block_3 {flex: 0 0 33.33%; padding: 0 12px;} footer {background-color: #10263a; color: white; text-align: center; padding: 10px;} </style> <header class=\"banner\"><h1>CLB Bóng đá 12A1</h1></header> <div class=\"row\"><div class=\"block_3\"><h3>Lịch tập</h3><p>Thứ Ba, thứ Năm.</p></div><div class=\"block_3\"><h3>Cầu thủ</h3><p>22 thành viên.</p></div><div class=\"block_3\"><h3>Đăng kí</h3><p>Mở đến 30/12.</p></div></div> <footer>Trang chủ · Lịch tập · Cầu thủ</footer>",
      "en": "<style> * {box-sizing: border-box;} .banner {background-color: #0b7a75; color: white; text-align: center; padding: 30px;} .row {display: flex; flex-wrap: wrap;} .block_3 {flex: 0 0 33.33%; padding: 0 12px;} footer {background-color: #10263a; color: white; text-align: center; padding: 10px;} </style> <header class=\"banner\"><h1>12A1 Football Club</h1></header> <div class=\"row\"><div class=\"block_3\"><h3>Training</h3><p>Tuesdays, Thursdays.</p></div><div class=\"block_3\"><h3>Players</h3><p>22 members.</p></div><div class=\"block_3\"><h3>Sign up</h3><p>Open until 30 December.</p></div></div> <footer>Home · Training · Players</footer>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: banner xanh mòng két, ba khối nằm một hàng, chân trang tối màu.",
       "en": "Paste it into a try-it cell and view the page: a teal banner, three blocks on one row and a dark footer."
      },
      {
       "vi": "Khi làm website thật, phần <style> này chuyển sang tệp style.css và mỗi trang dùng một dòng <link>.",
       "en": "On a real site, this <style> part moves into style.css and each page uses one <link> line."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Flexbox puts blocks side by side.",
     "Flex đặt các khối nằm cạnh nhau."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi mẫu một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "CSS này của AI đúng hay sai?",
    "en": "Is this AI CSS right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: ba khối giới thiệu nằm trên một hàng, mỗi khối có lề trong 12px. Chatbot viết: .row {display: flex; flex-wrap: wrap;} .block_3 {flex: 0 0 33.33%; padding: 0 12px;} (không có dòng box-sizing).",
      "en": "Task: three intro blocks on one row, each with 12px inner spacing. A chatbot writes: .row {display: flex; flex-wrap: wrap;} .block_3 {flex: 0 0 33.33%; padding: 0 12px;} (no box-sizing line)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao khối thứ ba rớt xuống hàng dưới?",
       "en": "Why does the third block drop to the next row?"
      },
      "chon": [
       {
        "vi": "Không có box-sizing: border-box nên mỗi khối rộng 33.33% cộng 24px padding, tổng vượt 100%.",
        "en": "Without box-sizing: border-box each block is 33.33% plus 24px of padding, so the total passes 100%."
       },
       {
        "vi": "Vì thiếu display: block.",
        "en": "Because display: block is missing."
       },
       {
        "vi": "Vì flex-wrap phải là nowrap.",
        "en": "Because flex-wrap must be nowrap."
       },
       {
        "vi": "Vì 33.33% là số sai.",
        "en": "Because 33.33% is wrong."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã cùng ba khối: khối thứ ba xuống hàng. Thêm * {box-sizing: border-box;} thì ba khối vừa một hàng.",
       "en": "Paste the AI code into a try-it cell with three blocks: the third wraps. Add * {box-sizing: border-box;} and all three fit."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the layout in the browser, not just the code.",
     "Kiểm tra bố cục trên trình duyệt, không chỉ đọc mã."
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
       "vi": "Một hàng có bốn khối, mỗi khối flex: 0 0 25% và có box-sizing: border-box. Các khối xếp thế nào?",
       "en": "A row has four blocks, each flex: 0 0 25% with box-sizing: border-box. How are they laid out?"
      },
      "chon": [
       {
        "vi": "Bốn khối vừa một hàng.",
        "en": "All four fit on one row."
       },
       {
        "vi": "Khối thứ tư xuống hàng.",
        "en": "The fourth wraps."
       },
       {
        "vi": "Hai khối một hàng.",
        "en": "Two per row."
       },
       {
        "vi": "Bốn khối xếp dọc.",
        "en": "All four stack."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "4 × 25% = 100%; border-box giữ padding trong 25% nên vừa một hàng.",
       "en": "4 × 25% = 100%; border-box keeps padding inside the 25%, so they fit."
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
    "vi": "Hoàn thiện website câu lạc bộ",
    "en": "Finish the club website"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: làm đủ bốn trang index.html, lich_tap.html, cau_thu.html, dang_ki.html dùng chung style.css; kiểm tra mọi liên kết ở chân trang.",
       "en": "At home: build index.html, lich_tap.html, cau_thu.html and dang_ki.html sharing style.css; check every footer link."
      },
      {
       "vi": "Thêm .block_3:hover để khối đổi nền khi trỏ chuột (Bài 17).",
       "en": "Add .block_3:hover so a block changes background on hover (Lesson 17)."
      },
      {
       "vi": "Làm bản style2.css với màu khác, đổi dòng <link> để so sánh hai thiết kế.",
       "en": "Make style2.css with other colours and switch the <link> line to compare designs."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nhóm em chia việc thế nào khi một bạn làm HTML, một bạn làm CSS?",
      "en": "Discuss: how does your group split the work when one student does the HTML and another the CSS?"
     }
    }
   ],
   "giang": [
    [
     "Test every link before you publish.",
     "Kiểm tra mọi liên kết trước khi đưa lên mạng."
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
        "layout",
        "bố cục"
       ],
       [
        "banner",
        "phần đầu trang (băng rôn)"
       ],
       [
        "footer",
        "chân trang"
       ],
       [
        "consistent",
        "thống nhất"
       ],
       [
        "row",
        "hàng"
       ],
       [
        "wrap",
        "xuống hàng"
       ],
       [
        "broken link",
        "liên kết hỏng"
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
       "vi": "Viết dòng nối trang HTML với tệp style.css.",
       "en": "Write the line that links an HTML page to style.css."
      },
      {
       "vi": "Ba khối 30% có lề 2% mỗi bên: tổng bao nhiêu?",
       "en": "Three 30% blocks with 2% margin each side: what is the total?"
      },
      {
       "vi": "box-sizing: border-box có tác dụng gì?",
       "en": "What does box-sizing: border-box do?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: <link rel=\"stylesheet\" href=\"style.css\">. Câu 2: 3 × (30% + 4%) = 102%, vượt 100% nên khối thứ ba xuống hàng.",
      "en": "Answer to question 1: <link rel=\"stylesheet\" href=\"style.css\">. Question 2: 3 × (30% + 4%) = 102%, over 100%, so the third block wraps."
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
      "vi": "Bài sau theo phân phối chương trình. Về nhà hoàn thiện website câu lạc bộ và làm đề tự luyện.",
      "en": "The next lesson follows the syllabus. At home, finish the club website and do the practice test."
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
