/* Bài giảng song ngữ – Bài 23. Chuẩn bị xây dựng trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai23.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: trang web gồm phần đầu (logo, favicon, tên trang, hình nền, tiêu đề, thanh điều hướng, tìm kiếm), phần thân (các khối nội dung), phần chân (bản quyền, liên hệ, bảo mật, mạng xã hội). Ba bước chuẩn bị: định hình ý tưởng → xây dựng thiết kế (dàn ý, bố cục, mĩ thuật) → lựa chọn phần mềm, chuẩn bị tư liệu. Hình ảnh, âm thanh lấy từ Internet phải được phép sử dụng và ghi nguồn; tên tệp không dấu.
   Bài cũ tin12-bai23 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai23-moi",
 "tomTat": "../tin-hoc/tin12-bai23.html",
 "tieuDe": {
  "vi": "Bài 23. Chuẩn bị xây dựng trang web (khung Góc Lý Tin)",
  "en": "Lesson 23. Preparing to build a website (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 các phần của trang web, định hình ý tưởng; tiết 2 thiết kế, phần mềm, tư liệu (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet; trang web của một CLB hoặc giải bóng đá để phân tích; giấy vẽ phác thảo.",
     "en": "Computers with Internet; a club or league website to analyse; paper for sketches."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu; mạng Internet để mở trang tự học Tin của Góc Lý Tin.",
     "en": "Computer, TV or projector; Internet for the Góc Lý Tin self-study page."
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
    "vi": "Mức 3: HS dùng tiếng Anh cho tên các phần trang web (header, body, footer, favicon, navigation bar) và mẫu câu mô tả bố cục, mục đích, đối tượng; bảng từ (slide 4), Worksheet 23. Lớp mới làm quen: Mức 2 – gọi tên phần bằng tiếng Anh, mô tả bằng tiếng Việt. Lớp chuyên sâu: Mức 4 – trình bày cả bản thiết kế bằng tiếng Anh.",
    "en": "Level 3: Ss use English for the parts of a web page (header, body, footer, favicon, navigation bar) and phrases to describe layout, purpose and audience; word list (slide 4), Worksheet 23. New classes: Level 2 – name the parts in English, describe them in Vietnamese. Advanced classes: Level 4 – present the whole design in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 23; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "header",
     "am": "/ˈhedə/",
     "nghia": "phần đầu trang",
     "cau": "The logo is in the header."
    },
    {
     "tu": "body",
     "am": "/ˈbɒdi/",
     "nghia": "phần thân trang",
     "cau": "The body shows articles in blocks."
    },
    {
     "tu": "footer",
     "am": "/ˈfʊtə/",
     "nghia": "phần chân trang",
     "cau": "The copyright notice is in the footer."
    },
    {
     "tu": "favicon",
     "am": "/ˈfævɪkɒn/",
     "nghia": "biểu tượng nhỏ trên thẻ trình duyệt",
     "cau": "The favicon appears on the browser tab."
    },
    {
     "tu": "layout",
     "am": "/ˈleɪaʊt/",
     "nghia": "bố cục",
     "cau": "A clear layout makes the page easy to read."
    },
    {
     "tu": "navigation bar",
     "am": "/ˌnævɪˈɡeɪʃn bɑː/",
     "nghia": "thanh điều hướng",
     "cau": "Use the navigation bar to open other pages."
    },
    {
     "tu": "purpose",
     "am": "/ˈpɜːpəs/",
     "nghia": "mục đích",
     "cau": "The purpose of our site is to show Viet Nam's beauty."
    },
    {
     "tu": "audience",
     "am": "/ˈɔːdiəns/",
     "nghia": "đối tượng người xem",
     "cau": "Our audience is people who love travel."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả vị trí phần tử",
       "en": "Describing where elements are"
      },
      "mau": [
       "The logo is at the top left of the header.",
       "The contact details are in the footer."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu mục đích và đối tượng",
       "en": "Stating purpose and audience"
      },
      "mau": [
       "The purpose of this site is to …",
       "It is for people who …"
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận xét thiết kế",
       "en": "Commenting on a design"
      },
      "mau": [
       "The colours are calm and easy on the eyes.",
       "There are too many fonts, so it looks busy."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi phân tích trang web mẫu và khi giới thiệu ý tưởng, dàn ý trang web của nhóm.",
     "en": "Ss use English when analysing sample websites and presenting their group's idea and outline."
    }
   },
   "c4": {
    "content": {
     "vi": "Ba phần của trang web; ba bước chuẩn bị: định hình ý tưởng, xây dựng thiết kế (dàn ý, bố cục, mĩ thuật), chọn phần mềm và chuẩn bị tư liệu; lí do chọn Google Sites.",
     "en": "The three parts of a web page; three preparation steps: shaping the idea, designing (outline, layout, visual style), choosing software and preparing materials; why Google Sites."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả vị trí, nêu mục đích, nhận xét thiết kế.",
     "en": "Use the frames in b) to describe positions, state purpose and comment on designs."
    },
    "cognition": {
     "vi": "Phân tích thiết kế trang web có sẵn; lập dàn ý nhiều cấp; chọn phông, màu hợp lí.",
     "en": "Analyse existing websites; build a multi-level outline; choose suitable fonts and colours."
    },
    "culture": {
     "vi": "Quảng bá vẻ đẹp Việt Nam; tôn trọng bản quyền tư liệu, ghi nguồn.",
     "en": "Promote the beauty of Viet Nam; respect copyright of materials and cite sources."
    }
   },
   "phieu": {
    "tomTat": [
     "A web page has three parts: header, body and footer.",
     "Step 1 – Shape the idea: purpose, audience, content and design requirements.",
     "Step 2 – Design: outline (which pages and how they link), layout, fonts and colours.",
     "Step 3 – Choose software (Google Sites) and prepare materials (logo, favicon, pictures, text, maps, forms)."
    ],
    "viDu": {
     "de": "Plan the website “Viet Nam – Hidden beauty”.",
     "buoc": [
      "Step 1 – Purpose: introduce Viet Nam's nature, culture and people; audience: people who want to learn about Viet Nam.",
      "Step 2 – Outline: Home → region pages → place pages; each page has a header, body and footer.",
      "Step 3 – Use Google Sites; collect a logo, favicon, photos with permission, text and maps in one folder."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where is the copyright notice usually placed?",
      "chon": [
       "Header",
       "Body",
       "Footer",
       "Navigation bar"
      ],
      "dung": 2,
      "dap": "C. Footer."
     },
     {
      "loai": "ghep",
      "de": "Match each element with its part of the page.",
      "cap": [
       [
        "Logo",
        "header"
       ],
       [
        "Article blocks",
        "body"
       ],
       [
        "Contact details",
        "footer"
       ],
       [
        "Search box",
        "header"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – a."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A favicon is the same as the logo in the header.",
        "dung": false
       },
       {
        "en": "You should make an outline before building the site.",
        "dung": true
       },
       {
        "en": "Using six different fonts makes a page easier to read.",
        "dung": false
       },
       {
        "en": "Google Sites stores its data on Google Drive.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "The site has 1 home page, 3 region pages and 2 place pages for each region. How many pages in total?",
      "dap": "1 + 3 + 3 × 2 = 10 pages."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should make an outline before building a website.",
      "dap": "Without an outline you may miss pages or link them badly and have to redo the work."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 23; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Chỉ ra được ba phần của trang web và các phần tử thường có.",
      "en": "Identifies the three parts of a web page and their usual elements."
     },
     {
      "vi": "Nêu được ba bước chuẩn bị xây dựng trang web.",
      "en": "States the three steps to prepare a website."
     },
     {
      "vi": "Phác thảo được dàn ý, bố cục cho trang web của nhóm.",
      "en": "Sketches an outline and layout for the group's website."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Mô tả vị trí 3 phần tử bằng tiếng Anh.",
      "en": "Describes where 3 elements are in English."
     },
     {
      "vi": "Nêu mục đích và đối tượng của trang web bằng tiếng Anh.",
      "en": "States the site's purpose and audience in English."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba phần tử của phần đầu trang.",
      "en": "Name three elements of a header."
     },
     {
      "vi": "Nêu ba bước chuẩn bị xây dựng trang web.",
      "en": "List the three preparation steps."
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
     "vi": "Đặt tình huống website CLB; dự đoán logo và liên hệ đặt ở phần nào.",
     "en": "Set the club website task; predict where the logo and contact details go."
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
     "vi": "Đọc mục 1 trên trang tự học; mở trang web một CLB, ghi thành phần của ba phần.",
     "en": "Read section 1; open a club website and list what's in each part."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai23.html; trang web CLB.",
     "en": "Page tin-hoc/tin12-bai23.html; a club site."
    },
    "sanPham": {
     "vi": "Bảng phân tích.",
     "en": "An analysis table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 7–8): show how to open the self-study page, do its activities and questions and note the findings.",
      "noi": [
       [
        "Read the task carefully.",
        "Đọc kĩ yêu cầu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc điện thoại, ghi kết quả vào bảng.",
      "en": "Groups work on a computer or phone and fill in the table.",
      "noi": [
       [
        "Record your answers in the table.",
        "Ghi câu trả lời vào bảng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc kết quả; các nhóm khác so sánh.",
      "en": "One group reads its output; the others compare.",
      "noi": [
       [
        "Our result is…",
        "Kết quả của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt điều rút ra từ hoạt động.",
      "en": "T points out what the activity shows.",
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
     "vi": "Đọc mục 2; định hình ý tưởng, lập dàn ý ba cấp, chọn phông, màu cho website CLB trường.",
     "en": "Read section 2; shape the idea, outline three levels and choose fonts and colours for the school club site."
    },
    "noiDung": {
     "vi": "Bảng gợi ý mĩ thuật.",
     "en": "Design suggestions table."
    },
    "sanPham": {
     "vi": "Phiếu thiết kế.",
     "en": "A design sheet."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 9–9): ask Ss to compare their prediction with the result and try another example.",
      "noi": [
       [
        "Predict before you check.",
        "Dự đoán trước khi kiểm tra."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lập bảng dự đoán – kết quả, tìm trường hợp ngoại lệ.",
      "en": "Groups make a prediction–result table and look for exceptions.",
      "noi": [
       [
        "Try another example.",
        "Thử một ví dụ khác."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày bảng và giải thích chỗ khác nhau.",
      "en": "Groups present the table and explain any differences.",
      "noi": [
       [
        "The result matches our prediction.",
        "Kết quả khớp với dự đoán."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm tra với nhiều ví dụ, kể cả trường hợp đặc biệt.",
      "en": "T concludes: check with many examples, including special cases.",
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
     "vi": "Kiến thức: chuẩn bị xây dựng trang web",
     "en": "Explain: preparing to build a website"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ba phần trang web, ba bước chuẩn bị, lí do chọn Google Sites.",
     "en": "State the three parts, the three steps and why Google Sites."
    },
    "noiDung": {
     "vi": "Bảng trên trang tự học.",
     "en": "Tables on the self-study page."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
        "Read the example step by step.",
        "Đọc ví dụ từng bước."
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
     "vi": "Phản biện lời khuyên dùng ảnh mạng không xin phép.",
     "en": "Question advice to use online photos without permission."
    },
    "noiDung": {
     "vi": "Lời khuyên của AI, trang tự học.",
     "en": "The AI advice and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách làm đúng.",
     "en": "The error named and the right way."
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
      "vi": "Nhóm tìm lỗi, đối chiếu với SGK và trang tự học, viết câu lệnh mới cho AI.",
      "en": "Groups find the mistake, check it against the textbook and the self-study page and write a new prompt.",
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
      "vi": "GV chốt: AI có thể sai, luôn đối chiếu với nguồn tin cậy.",
      "en": "T concludes: AI can be wrong, so always check it against reliable sources.",
      "noi": [
       [
        "We check AI answers before we use them.",
        "Ta kiểm tra câu trả lời của AI trước khi dùng."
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
     "vi": "Luyện tập; chuẩn bị thư mục tư liệu cho website CLB; củng cố từ vựng.",
     "en": "Practise; prepare the club site's materials folder; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Thư mục tư liệu, phiếu ra lớp.",
     "en": "A materials folder and exit tickets."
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
    "vi": "Chủ đề 7. Ứng dụng tin học",
    "en": "Topic 7. Computer applications"
   },
   "tieu": {
    "vi": "Bài 23. Chuẩn bị xây dựng trang web",
    "en": "Lesson 23. Preparing to build a website"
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
      "vi": "Lớp chuẩn bị làm website cho câu lạc bộ bóng đá của trường bằng Google Sites → đọc trang tự học, phân tích ba phần của trang web một CLB, làm theo ba bước chuẩn bị (ý tưởng, thiết kế, phần mềm và tư liệu) → lập dàn ý, chọn phông chữ, màu sắc → phản biện lời khuyên của AI lấy ảnh trên mạng làm hình nền không cần xin phép",
      "en": "The class prepares a Google Sites website for the school football club → read the self-study page, analyse the three parts of a club web page and follow the three preparation steps (idea, design, software and materials) → outline the site and choose fonts and colours → question AI advice to use online photos as backgrounds without permission"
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
     "Good morning, class. Every great website starts on paper. Today we plan the football club's website: its purpose, its pages, its look and the materials we need.",
     "Chào cả lớp. Mỗi website tốt đều bắt đầu trên giấy. Hôm nay ta lên kế hoạch cho website của CLB bóng đá: mục đích, các trang, giao diện và tư liệu cần có."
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
     "header",
     "/ˈhedə/",
     "phần đầu trang"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai23.html (ba phần của trang web, ba bước chuẩn bị, dự án mẫu SGK “Việt Nam – Vẻ đẹp tiềm ẩn”). Lớp có thể làm dự án CLB bóng đá thay cho chủ đề SGK, hoặc làm song song; các bài 24–28 dùng tiếp dự án này. Bài cũ (tin12-bai23) vẫn giữ để so sánh."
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
       "vi": "**Biết** các thành phần chính của trang web: đầu trang, thân trang, chân trang.",
       "en": "**Know** the main parts of a web page: header, body and footer."
      },
      {
       "vi": "**Biết** các bước chuẩn bị: định hình ý tưởng, xây dựng thiết kế, chọn phần mềm và chuẩn bị tư liệu.",
       "en": "**Know** the preparation steps: shaping the idea, designing, choosing software and preparing materials."
      },
      {
       "vi": "**Phân tích** thiết kế trang web và phác thảo thiết kế website CLB, trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Analyse** web designs and sketch the club site, presenting in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá lời khuyên của AI** về tư liệu: phát hiện vi phạm bản quyền.",
       "en": "**Judge AI advice** on materials: spot copyright problems."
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
         "vi": "Tình huống website CLB bóng đá; dự đoán",
         "en": "The club website problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, phân tích một trang web",
         "en": "Read the page and analyse a website"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Lập dàn ý, chọn mĩ thuật",
         "en": "Outline the site and choose the look"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thành phần trang web, ba bước chuẩn bị song ngữ",
         "en": "Page parts and preparation in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời khuyên của AI",
         "en": "Fix the AI advice"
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
         "vi": "Phân tích trang web, lập kế hoạch nội dung số, quản lí tư liệu, tôn trọng bản quyền.",
         "en": "Analyse websites, plan digital content, organise materials, respect copyright."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Nhờ AI gợi ý bảng màu, ý tưởng dàn ý; nhóm tự chọn và chỉnh cho phù hợp.",
         "en": "Ask AI for colour palettes or outline ideas; the group chooses and adjusts them."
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
         "vi": "header",
         "en": "header"
        },
        {
         "vi": "/ˈhedə/",
         "en": "/ˈhedə/"
        },
        {
         "vi": "phần đầu trang",
         "en": "phần đầu trang"
        }
       ],
       [
        {
         "vi": "body",
         "en": "body"
        },
        {
         "vi": "/ˈbɒdi/",
         "en": "/ˈbɒdi/"
        },
        {
         "vi": "phần thân trang",
         "en": "phần thân trang"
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
         "vi": "phần chân trang",
         "en": "phần chân trang"
        }
       ],
       [
        {
         "vi": "favicon",
         "en": "favicon"
        },
        {
         "vi": "/ˈfævɪkɒn/",
         "en": "/ˈfævɪkɒn/"
        },
        {
         "vi": "biểu tượng nhỏ trên thẻ trình duyệt",
         "en": "biểu tượng nhỏ trên thẻ trình duyệt"
        }
       ],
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
         "vi": "navigation bar",
         "en": "navigation bar"
        },
        {
         "vi": "/ˌnævɪˈɡeɪʃn bɑː/",
         "en": "/ˌnævɪˈɡeɪʃn bɑː/"
        },
        {
         "vi": "thanh điều hướng",
         "en": "thanh điều hướng"
        }
       ],
       [
        {
         "vi": "purpose",
         "en": "purpose"
        },
        {
         "vi": "/ˈpɜːpəs/",
         "en": "/ˈpɜːpəs/"
        },
        {
         "vi": "mục đích",
         "en": "mục đích"
        }
       ],
       [
        {
         "vi": "audience",
         "en": "audience"
        },
        {
         "vi": "/ˈɔːdiəns/",
         "en": "/ˈɔːdiəns/"
        },
        {
         "vi": "đối tượng người xem",
         "en": "đối tượng người xem"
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
     "header",
     "/ˈhedə/",
     "phần đầu trang"
    ],
    [
     "body",
     "/ˈbɒdi/",
     "phần thân trang"
    ],
    [
     "footer",
     "/ˈfʊtə/",
     "phần chân trang"
    ],
    [
     "favicon",
     "/ˈfævɪkɒn/",
     "biểu tượng nhỏ trên thẻ trình duyệt"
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
    "vi": "Tình huống: website cho CLB bóng đá trường",
    "en": "Problem: a website for the school football club"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB bóng đá trường muốn có website giới thiệu đội, lịch tập, kết quả thi đấu và nhận đăng kí thành viên mới. Trước khi làm, cả lớp mở trang web của một giải bóng đá hoặc CLB để quan sát: trang được chia thành mấy phần, mỗi phần có gì?",
      "en": "The school football club wants a website showing the squad, training times and results and taking new member sign-ups. First, open a league or club website: how many parts does the page have, and what's in each?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thanh điều hướng tới các trang khác thường nằm ở phần nào?",
       "en": "Where is the navigation bar usually?"
      },
      "chon": [
       {
        "vi": "Phần đầu trang.",
        "en": "The header."
       },
       {
        "vi": "Phần thân trang.",
        "en": "The body."
       },
       {
        "vi": "Phần chân trang.",
        "en": "The footer."
       },
       {
        "vi": "Không có ở đâu.",
        "en": "Nowhere."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phần đầu trang còn có logo, tên trang, ô tìm kiếm.",
       "en": "The header also has the logo, site name and search box."
      }
     }
    }
   ],
   "giang": [
    [
     "Plan first, build second.",
     "Lên kế hoạch trước, làm sau."
    ]
   ],
   "meo": "Chọn sẵn một trang web CLB hoặc giải đấu để phân tích."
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
      "vi": "Thông tin liên hệ của CLB (sân tập, email, trang mạng xã hội) thường đặt ở phần nào?",
      "en": "Where do the club's contact details (pitch, email, social pages) usually go?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Phần đầu trang.",
       "en": "A. The header."
      },
      {
       "vi": "B. Phần thân trang.",
       "en": "B. The body."
      },
      {
       "vi": "C. Phần chân trang.",
       "en": "C. The footer."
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
   "meo": "Đáp án C."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc và phân tích theo trang tự học",
    "en": "Read and analyse with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Chuẩn bị xây dựng trang web – trang tự học Tin 12 Bài 23",
       "en": "Preparing to build a website – Tin 12 Lesson 23 self-study page"
      },
      "url": "../tin-hoc/tin12-bai23.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ ba phần của trang web, ba bước chuẩn bị, bảng gợi ý mĩ thuật, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (ba phần của trang web) và mục 2 (ba bước chuẩn bị, bảng mĩ thuật, lí do chọn Google Sites, lưu ý tư liệu).",
      "ds": [
       {
        "vi": "Đọc mục 1; mở trang web một giải hoặc CLB bóng đá, ghi các thành phần ở đầu, thân, chân trang.",
        "en": "Read section 1; open a football league or club site and list the parts in its header, body and footer."
       },
       {
        "vi": "Đọc mục 2a: trả lời bốn câu hỏi định hình ý tưởng cho website CLB trường.",
        "en": "Read 2a: answer the four idea questions for the school club site."
       },
       {
        "vi": "Đọc mục 2b: vẽ dàn ý ba cấp (trang chủ → trang đội, lịch thi đấu, tin tức → trang từng cầu thủ, từng trận) và chọn phông, màu.",
        "en": "Read 2b: sketch a three-level outline (home → squad, fixtures, news → each player, each match) and choose fonts and colours."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at real sites before designing yours.",
     "Xem trang thật trước khi thiết kế trang của mình."
    ]
   ],
   "lenh": [
    [
     "Label each part in English.",
     "Ghi tên mỗi phần bằng tiếng Anh."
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
    "vi": "Bảng phân tích của nhóm",
    "en": "Your group's analysis"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần",
        "en": "Part"
       },
       {
        "vi": "Trên trang web CLB đã xem",
        "en": "On the club site viewed"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đầu trang (header)",
         "en": "Header"
        },
        {
         "vi": "logo CLB, tên, thanh điều hướng: Đội hình, Lịch thi đấu, Tin tức, ô tìm kiếm",
         "en": "club logo, name, navigation: Squad, Fixtures, News, search box"
        }
       ],
       [
        {
         "vi": "Thân trang (body)",
         "en": "Body"
        },
        {
         "vi": "các khối: trận gần nhất, bảng xếp hạng, ảnh, video",
         "en": "blocks: latest match, table, photos, video"
        }
       ],
       [
        {
         "vi": "Chân trang (footer)",
         "en": "Footer"
        },
        {
         "vi": "bản quyền, địa chỉ sân, email, liên kết mạng xã hội",
         "en": "copyright, pitch address, email, social links"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Header, body, footer: the same on most sites.",
     "Đầu, thân, chân: giống nhau ở hầu hết các trang."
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
    "vi": "Phiếu thiết kế website CLB",
    "en": "The club website design sheet"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mục",
        "en": "Item"
       },
       {
        "vi": "Website CLB bóng đá trường",
        "en": "School football club site"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mục đích",
         "en": "Purpose"
        },
        {
         "vi": "giới thiệu đội, lịch tập, kết quả; nhận đăng kí thành viên",
         "en": "show the squad, training and results; take sign-ups"
        }
       ],
       [
        {
         "vi": "Đối tượng",
         "en": "Audience"
        },
        {
         "vi": "học sinh, phụ huynh, thầy cô, đội bạn",
         "en": "students, parents, teachers, other teams"
        }
       ],
       [
        {
         "vi": "Phông chữ",
         "en": "Fonts"
        },
        {
         "vi": "tiêu đề đậm, nội dung phông không chân dễ đọc",
         "en": "bold headings, easy-to-read sans-serif body"
        }
       ],
       [
        {
         "vi": "Màu sắc",
         "en": "Colours"
        },
        {
         "vi": "xanh sân cỏ, trắng, một màu nhấn theo màu áo đội",
         "en": "pitch green, white, one accent in the team colour"
        }
       ],
       [
        {
         "vi": "Phần mềm",
         "en": "Software"
        },
        {
         "vi": "Google Sites: miễn phí, kéo thả, tích hợp Biểu mẫu, Bản đồ, YouTube",
         "en": "Google Sites: free, drag and drop, works with Forms, Maps, YouTube"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Tư liệu: logo, favicon, ảnh đội do CLB chụp, lịch thi đấu, video trận đấu được phép dùng; đặt tên tệp không dấu (logo-clb.png, nen-san-co.jpg) trong một thư mục.",
      "en": "Materials: logo, favicon, the club's own team photos, fixtures, permitted match videos; name files without accents (logo-clb.png, nen-san-co.jpg) in one folder."
     }
    }
   ],
   "giang": [
    [
     "A good plan saves hours of rework.",
     "Kế hoạch tốt tiết kiệm nhiều giờ làm lại."
    ]
   ],
   "meo": "Năng lực số: thiết kế sản phẩm số có kế hoạch."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thành phần và các bước chuẩn bị",
    "en": "Page parts and preparation steps"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trang web gồm ba phần: đầu trang (logo, favicon, tên trang, tiêu đề, hình nền, thanh điều hướng, tìm kiếm), thân trang (các khối nội dung có tiêu đề riêng), chân trang (bản quyền, liên hệ, bảo mật, mạng xã hội).",
       "en": "A page has three parts: header (logo, favicon, name, title, background, navigation, search), body (content blocks with headings), footer (copyright, contact, privacy, social links)."
      },
      {
       "vi": "Ba bước chuẩn bị: định hình ý tưởng (mục đích, đối tượng, yêu cầu nội dung và hình thức) → xây dựng thiết kế (dàn ý, bố cục, mĩ thuật) → lựa chọn phần mềm, chuẩn bị tư liệu.",
       "en": "Three steps: shape the idea (purpose, audience, content and look) → design (outline, layout, visual style) → choose software and prepare materials."
      },
      {
       "vi": "Tư liệu từ Internet phải được phép sử dụng và ghi nguồn.",
       "en": "Materials from the Internet must be permitted and credited."
      }
     ]
    }
   ],
   "giang": [
    [
     "Idea, design, materials.",
     "Ý tưởng, thiết kế, tư liệu."
    ]
   ],
   "lenh": [
    [
     "Say header, body and footer in English.",
     "Nói đầu, thân, chân trang bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "favicon",
     "/ˈfævɪkɒn/",
     "biểu tượng nhỏ của website trên thẻ trình duyệt"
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
    "vi": "Ví dụ: dàn ý ba cấp của website CLB",
    "en": "Example: the club site's three-level outline"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cấp 1, Trang chủ: giới thiệu CLB, trận sắp tới, nút đăng kí.",
       "en": "Level 1, Home: club intro, next match, sign-up button."
      },
      {
       "vi": "Cấp 2: Đội hình, Lịch thi đấu và kết quả, Tin tức, Liên hệ.",
       "en": "Level 2: Squad, Fixtures and results, News, Contact."
      },
      {
       "vi": "Cấp 3: trang từng cầu thủ (vị trí, số áo), trang từng trận (tỉ số, ảnh, video).",
       "en": "Level 3: each player (position, number), each match (score, photos, video)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Keep the outline simple and clear.",
     "Giữ dàn ý đơn giản, rõ ràng."
    ]
   ]
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời khuyên này của AI đúng hay sai?",
    "en": "Is this AI advice right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: lấy hình nền và ảnh cầu thủ cho website CLB ở đâu? Chatbot khuyên: Cứ tìm ảnh các ngôi sao bóng đá trên mạng và tải về làm hình nền, không cần xin phép hay ghi nguồn vì website của học sinh không ai kiểm tra.",
      "en": "Question: where do I get backgrounds and player photos for the club site? The chatbot says: Download star player photos from the web for backgrounds; no need to ask or credit because nobody checks student sites."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời khuyên sai ở đâu?",
       "en": "What is wrong with the advice?"
      },
      "chon": [
       {
        "vi": "Hình ảnh từ Internet phải được phép sử dụng và ghi nguồn; nên dùng ảnh do CLB tự chụp (có sự đồng ý của các bạn trong ảnh) hoặc ảnh có giấy phép sử dụng tự do.",
        "en": "Online images must be permitted and credited; use the club's own photos (with consent) or freely licensed images."
       },
       {
        "vi": "Đúng, ảnh trên mạng là miễn phí.",
        "en": "It's right; online images are free."
       },
       {
        "vi": "Sai vì website không được có ảnh.",
        "en": "Wrong because sites can't have images."
       },
       {
        "vi": "Sai vì phải dùng ảnh đen trắng.",
        "en": "Wrong because images must be black and white."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu lưu ý về tư liệu ở mục 2c trên trang tự học.",
       "en": "Check the materials note in section 2c on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Respect other people's work.",
     "Tôn trọng sản phẩm của người khác."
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
       "vi": "Xác định mục đích, đối tượng và yêu cầu nội dung, hình thức thuộc bước nào?",
       "en": "Deciding purpose, audience and content and look requirements is which step?"
      },
      "chon": [
       {
        "vi": "Định hình ý tưởng.",
        "en": "Shaping the idea."
       },
       {
        "vi": "Xây dựng thiết kế.",
        "en": "Designing."
       },
       {
        "vi": "Chuẩn bị tư liệu.",
        "en": "Preparing materials."
       },
       {
        "vi": "Xuất bản trang web.",
        "en": "Publishing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xây dựng thiết kế gồm dàn ý, bố cục, mĩ thuật.",
       "en": "Designing covers outline, layout and visual style."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 23 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 23 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chuẩn bị tư liệu cho website CLB",
    "en": "Prepare materials for the club site"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo thư mục website-clb trên Google Drive, đặt logo, favicon, ảnh đội, lịch thi đấu; tên tệp không dấu.",
       "en": "Create a website-clb folder on Google Drive with the logo, favicon, team photos and fixtures; file names without accents."
      },
      {
       "vi": "Ghi nguồn và giấy phép của mọi hình ảnh không do CLB tự chụp.",
       "en": "Note the source and licence of every image not taken by the club."
      },
      {
       "vi": "Viết câu giới thiệu CLB cho đầu trang bằng tiếng Việt và tiếng Anh.",
       "en": "Write the club's header tagline in Vietnamese and English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: đăng ảnh các bạn trong đội lên website cần lưu ý gì?",
      "en": "Discuss: what should you consider before posting teammates' photos online?"
     }
    }
   ],
   "giang": [
    [
     "Name files clearly and keep them together.",
     "Đặt tên tệp rõ ràng, để chung một chỗ."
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
        "header",
        "phần đầu trang"
       ],
       [
        "body",
        "phần thân trang"
       ],
       [
        "footer",
        "phần chân trang"
       ],
       [
        "favicon",
        "biểu tượng nhỏ trên thẻ trình duyệt"
       ],
       [
        "layout",
        "bố cục"
       ],
       [
        "navigation bar",
        "thanh điều hướng"
       ],
       [
        "purpose",
        "mục đích"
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
       "vi": "Trang web gồm mấy phần chính, là những phần nào?",
       "en": "How many main parts does a page have, and what are they?"
      },
      {
       "vi": "Kể ba bước chuẩn bị xây dựng trang web.",
       "en": "Name the three preparation steps."
      },
      {
       "vi": "Vì sao chọn Google Sites?",
       "en": "Why choose Google Sites?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: ba phần, đầu trang, thân trang, chân trang. Câu 3: miễn phí, dễ dùng, tích hợp dịch vụ Google, lưu trên Drive, xuất bản trực tiếp.",
      "en": "Answer to question 1: three, header, body, footer. Question 3: free, easy, works with Google services, stored on Drive, publishes directly."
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
      "vi": "Bài sau: xây dựng phần đầu trang web trên Google Sites. Về nhà hoàn thành thư mục tư liệu và làm đề tự luyện.",
      "en": "Next lesson: building the header in Google Sites. At home, finish the materials folder and do the practice test."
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
