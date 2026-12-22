/* Bài giảng song ngữ – Bài 15. Hoàn thiện hình ảnh đồ hoạ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: Duplicate Ctrl + D; Union Ctrl + +; Difference Ctrl + –; Group Ctrl + G, Ungroup Shift + Ctrl + G (mở rộng, SGK không ghi). Nét đứt: Pen rồi Fill and Stroke, Width 1, Dashes. Xuất: File > Export..., vùng Page hoặc Selection, Image Size, chọn PNG, bấm Export. Dây cờ dùng Group để co dãn đều rồi Ungroup để tô từng lá; không dùng Union vì chỉ tô được một màu.
   Bài cũ tin10-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai15-moi",
 "tieuDe": {
  "vi": "Bài 15. Hoàn thiện hình ảnh đồ hoạ (khung Góc Lý Tin)",
  "en": "Lesson 15. Completing a graphic design (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính cài Inkscape; mẫu tờ rơi Hội chợ sách (Hình 15.1); nội dung giải bóng đá do lớp thống nhất.",
     "en": "Computers with Inkscape; the book fair flyer sample (Figure 15.1); tournament details agreed by the class."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), câu lệnh tiếng Anh cho bảy nhiệm vụ, phần hỏi AI và thuyết trình sản phẩm bằng tiếng Anh, Worksheet 15. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu giới thiệu sản phẩm.",
    "en": "Level 2: the word list (slide 3), English instructions for the seven tasks, the AI prompt activity and presenting products in English, Worksheet 15. Beginner classes: Level 1 – only the word list and the presentation frames."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "flyer",
     "am": "/ˈflaɪə(r)/",
     "nghia": "tờ rơi",
     "cau": "We will design a flyer for a book fair."
    },
    {
     "tu": "background",
     "am": "/ˈbækɡraʊnd/",
     "nghia": "nền",
     "cau": "Draw the background first, then add the objects."
    },
    {
     "tu": "group",
     "am": "/ɡruːp/",
     "nghia": "nhóm (đối tượng)",
     "cau": "Group the flags so you can move them together."
    },
    {
     "tu": "speech bubble",
     "am": "/spiːtʃ ˈbʌbl/",
     "nghia": "bong bóng lời thoại",
     "cau": "Put the slogan in a speech bubble."
    },
    {
     "tu": "layout",
     "am": "/ˈleɪaʊt/",
     "nghia": "bố cục",
     "cau": "A clear layout helps readers find information."
    },
    {
     "tu": "export",
     "am": "/ˈekspɔːt/",
     "nghia": "xuất (tệp)",
     "cau": "Export the flyer as a PNG image."
    },
    {
     "tu": "resolution",
     "am": "/ˌrezəˈluːʃn/",
     "nghia": "độ phân giải",
     "cau": "Choose a high resolution for printing."
    },
    {
     "tu": "criteria",
     "am": "/kraɪˈtɪəriə/",
     "nghia": "tiêu chí",
     "cau": "Assess your flyer with the criteria."
    },
    {
     "tu": "slogan",
     "am": "/ˈsləʊɡən/",
     "nghia": "khẩu hiệu",
     "cau": "Write a short slogan: “Read more, know more!”"
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Lập kế hoạch",
       "en": "Planning"
      },
      "mau": [
       "First, we draw the background. Then we add the books.",
       "We divide the picture into seven groups of objects."
      ]
     },
     {
      "chucNang": {
       "vi": "Hỏi AI",
       "en": "Prompting an AI"
      },
      "mau": [
       "Act as a media expert. Suggest a slogan for a school book fair.",
       "Give me three ideas for a flyer layout."
      ]
     },
     {
      "chucNang": {
       "vi": "Giới thiệu sản phẩm",
       "en": "Presenting your work"
      },
      "mau": [
       "This is our flyer for the book fair.",
       "We used a gradient for the books and a speech bubble for the slogan."
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận xét, góp ý",
       "en": "Giving feedback"
      },
      "mau": [
       "The layout is clear, but the text is too small.",
       "You could make the title bigger."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi viết câu lệnh hỏi chatbot, đọc bảy nhiệm vụ, thuyết trình tờ rơi và góp ý sản phẩm của nhóm bạn theo tiêu chí.",
     "en": "Students use English when they write chatbot prompts, read the seven tasks, present their flyers and give feedback on other groups' work with the criteria."
    }
   },
   "c4": {
    "content": {
     "vi": "Quy trình hoàn thiện sản phẩm đồ hoạ: phân tích, chia nhóm đối tượng, vẽ nền, cờ, sách, chữ, bong bóng lời thoại, đường nét đứt; xuất ảnh PNG; thiết kế thiệp, vẽ lại logo, tranh bãi biển.",
     "en": "Completing a graphic product: analysing, grouping objects, drawing the background, flags, books, text, speech bubbles and a dashed line; exporting to PNG; designing a card, redrawing a logo, a beach picture."
    },
    "communication": {
     "vi": "Lập kế hoạch, hỏi AI, giới thiệu sản phẩm, nhận xét góp ý.",
     "en": "Plan, prompt an AI, present work, give feedback."
    },
    "cognition": {
     "vi": "Phân tích hình thành nhóm đối tượng; đánh giá sản phẩm theo tiêu chí.",
     "en": "Break a picture into groups of objects; assess products with criteria."
    },
    "culture": {
     "vi": "Thiết kế sản phẩm phục vụ hoạt động của trường; dùng AI lấy ý tưởng rồi tự vẽ; không đưa thông tin cá nhân lên chatbot.",
     "en": "Design products for school events; get ideas from AI, then draw yourself; never give personal information to a chatbot."
    }
   },
   "phieu": {
    "tomTat": [
     "To complete a graphic product, first analyse it: list the information, decide what is most important and divide the picture into groups of objects.",
     "Draw step by step: background, decorations (flags), main objects (books and bookshelf), text, speech bubbles and lines. Group objects and use Raise / Lower to set the stacking order.",
     "Reuse commands: Union, Difference, Duplicate (Ctrl+D), the Node tool, Fill and Stroke (Ctrl+Shift+F), Put on Path.",
     "Export the product with File > Export (Shift+Ctrl+E) as a PNG image; choose the export area and resolution.",
     "Assess products with criteria: content, layout, colours, accuracy and creativity."
    ],
    "viDu": {
     "de": "Draw the triangle flags at the top of the flyer.",
     "buoc": [
      "Step 1 – Draw one triangle with the Star / Polygon tool (3 corners) and fill it.",
      "Step 2 – Duplicate it (Ctrl+D), move it and change the colour; repeat to make a row.",
      "Step 3 – Draw a line for the string, select all the flags and Group them (Ctrl+G)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which command saves the flyer as a PNG image?",
      "chon": [
       "File > Save",
       "File > Export",
       "Path > Union",
       "Object > Group"
      ],
      "dung": 1,
      "dap": "B. File > Export."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "flyer",
        "tờ rơi"
       ],
       [
        "background",
        "nền"
       ],
       [
        "export",
        "xuất tệp"
       ],
       [
        "layout",
        "bố cục"
       ]
      ],
      "dap": "1 – tờ rơi; 2 – nền; 3 – xuất tệp; 4 – bố cục."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "We should draw the background before the other objects.",
        "dung": true
       },
       {
        "en": "A PNG export is a vector image.",
        "dung": false
       },
       {
        "en": "Grouping objects lets you move them together.",
        "dung": true
       },
       {
        "en": "It is fine to give your phone number to an AI chatbot.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Press Ctrl+______ to duplicate an object and Ctrl+______ to group objects.",
      "dap": "D; G."
     },
     {
      "loai": "giaiThich",
      "de": "Give your classmate's flyer one compliment and one suggestion. Write two English sentences.",
      "dap": "Example: The colours are bright and the layout is clear. You could make the date and place bigger."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 15 (Hoàn thiện hình ảnh đồ hoạ)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân tích được sản phẩm thành các nhóm đối tượng và lập trình tự vẽ.",
      "en": "Breaks a product into groups of objects and plans the drawing order."
     },
     {
      "vi": "Vận dụng được các lệnh đã học để hoàn thiện tờ rơi.",
      "en": "Uses the learnt commands to complete the flyer."
     },
     {
      "vi": "Xuất được sản phẩm ra ảnh PNG.",
      "en": "Exports the product as a PNG image."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: flyer, background, group, layout, export.",
      "en": "Uses the key words correctly: flyer, background, group, layout, export."
     },
     {
      "vi": "Thuyết trình sản phẩm bằng ba câu tiếng Anh; góp ý được bằng “You could …”.",
      "en": "Presents the product in three English sentences and gives feedback with “You could …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết ba bước đầu tiên để vẽ tờ rơi bằng tiếng Anh.",
      "en": "Write the first three steps for drawing the flyer in English."
     },
     {
      "vi": "Nêu lệnh xuất ảnh PNG.",
      "en": "Name the command for exporting a PNG image."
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
     "vi": "Đặt tình huống tờ rơi giải bóng đá; xếp thứ tự thông tin; dự đoán lệnh cho dây cờ nhiều màu.",
     "en": "Set the tournament flyer problem; rank the information; predict the command for multicoloured bunting."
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
     "vi": "Làm Nhiệm vụ 1–7 theo trang tự học, thay nội dung hội sách bằng giải bóng đá.",
     "en": "Do Tasks 1–7 on the self-study page, swapping the book fair for the tournament."
    },
    "noiDung": {
     "vi": "Inkscape; trang tin-hoc/tin10-bai15.html.",
     "en": "Inkscape; page tin-hoc/tin10-bai15.html."
    },
    "sanPham": {
     "vi": "Bản nháp tờ rơi.",
     "en": "A draft flyer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, do its activities and questions and note the findings.",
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
     8,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "So sánh lựa chọn Union, Group, Ungroup; nhận xét bố cục theo mức quan trọng của thông tin.",
     "en": "Compare Union, Group and Ungroup; review the layout by information priority."
    },
    "noiDung": {
     "vi": "Bảng lựa chọn lệnh.",
     "en": "Command choice table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 8–8): ask Ss to compare their prediction with the result and try another example.",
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
     "vi": "Kiến thức: thiết kế sản phẩm đồ hoạ hoàn chỉnh",
     "en": "Explain: designing a finished graphic product"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu quy trình: chia nhóm đối tượng, vẽ từng nhóm, sắp lớp, xuất ảnh.",
     "en": "State the process: split into object groups, draw each, order layers, export."
    },
    "noiDung": {
     "vi": "Bảng nhiệm vụ trên trang.",
     "en": "The task table on the page."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện hướng dẫn Union dây cờ rồi tô từng lá.",
     "en": "Question steps that Union the bunting then colour each flag."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, Inkscape.",
     "en": "The AI steps and Inkscape."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, các bước đúng.",
     "en": "The error named and the right steps."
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập; hoàn thiện, xuất PNG và trình bày tờ rơi; củng cố từ vựng.",
     "en": "Practise; finish, export as PNG and present the flyer; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, sản phẩm, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, product, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Tờ rơi PNG, phiếu ra lớp.",
     "en": "A PNG flyer and exit tickets."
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
    "vi": "Chủ đề 4. Ứng dụng tin học",
    "en": "Topic 4. Computer applications"
   },
   "tieu": {
    "vi": "Bài 15. Hoàn thiện hình ảnh đồ hoạ",
    "en": "Lesson 15. Completing a graphic design"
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
      "vi": "Đoàn trường cần tờ rơi cho giải bóng đá học sinh → làm theo bảy nhiệm vụ của trang tự học (tờ rơi Hội chợ sách) rồi áp dụng cho tờ rơi giải bóng đá: nền răng cưa, dây cờ, hình minh hoạ, chữ, bóng hội thoại, nét đứt, xuất PNG → rút ra cách chọn lệnh Union, Group, Ungroup → phản biện hướng dẫn của AI dùng Union cho dây cờ nhiều màu",
      "en": "The Youth Union needs a flyer for the school football tournament → follow the seven tasks on the self-study page (the book fair flyer), then apply them to the tournament flyer: jagged background, bunting, pictures, text, speech bubbles, dashed line, PNG export → work out when to use Union, Group and Ungroup → question AI steps that use Union for multicoloured bunting"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết thực hành (90 phút)",
      "en": "Time: 2 periods thực hành"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today you are designers. The Youth Union needs a bright flyer for the school football tournament, and you will make it from the shapes and tools we have learned.",
     "Chào cả lớp. Hôm nay các em là nhà thiết kế. Đoàn trường cần một tờ rơi tươi sáng cho giải bóng đá học sinh, và các em sẽ làm nó từ những hình và công cụ đã học."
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
     "flyer",
     "/ˈflaɪə(r)/",
     "tờ rơi"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai15.html (tờ rơi Hội chợ sách theo SGK, 7 nhiệm vụ, mục Vì sao làm như vậy). Bản Inkscape 1.2 trở đi xuất ảnh bằng File > Export... (Shift + Ctrl + E), không còn Export PNG Image; vùng Drawing nay gọi là Document. Bài thực hành 2 tiết theo SGK. Bài cũ (tin10-bai15) vẫn giữ để so sánh."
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
       "vi": "**Tạo được** sản phẩm số đơn giản, thực tế như tờ rơi, áp phích bằng Inkscape.",
       "en": "**Create** a simple real-world digital product such as a flyer or poster with Inkscape."
      },
      {
       "vi": "**Vận dụng** các lệnh Duplicate, Union, Difference, Group, Ungroup, Fill and Stroke, Export.",
       "en": "**Apply** Duplicate, Union, Difference, Group, Ungroup, Fill and Stroke and Export."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao chọn lệnh này mà không chọn lệnh kia.",
       "en": "**Explain in Vietnamese and in English** why one command fits better than another."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện lệnh dùng sai.",
       "en": "**Judge AI instructions**: spot a wrong command."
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
         "vi": "Tình huống tờ rơi giải bóng đá; dự đoán",
         "en": "The tournament flyer problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Bảy nhiệm vụ theo trang tự học",
         "en": "The seven tasks on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Đối chiếu lựa chọn lệnh, nhận xét bố cục",
         "en": "Compare command choices and layout"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy trình thiết kế tờ rơi song ngữ",
         "en": "The flyer design process in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hướng dẫn của AI",
         "en": "Fix the AI instructions"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Câu luyện tập, sản phẩm vận dụng",
         "en": "Practice questions and the final product"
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
         "vi": "flyer",
         "en": "flyer"
        },
        {
         "vi": "/ˈflaɪə(r)/",
         "en": "/ˈflaɪə(r)/"
        },
        {
         "vi": "tờ rơi",
         "en": "tờ rơi"
        }
       ],
       [
        {
         "vi": "background",
         "en": "background"
        },
        {
         "vi": "/ˈbækɡraʊnd/",
         "en": "/ˈbækɡraʊnd/"
        },
        {
         "vi": "nền",
         "en": "nền"
        }
       ],
       [
        {
         "vi": "group",
         "en": "group"
        },
        {
         "vi": "/ɡruːp/",
         "en": "/ɡruːp/"
        },
        {
         "vi": "nhóm (đối tượng)",
         "en": "nhóm (đối tượng)"
        }
       ],
       [
        {
         "vi": "speech bubble",
         "en": "speech bubble"
        },
        {
         "vi": "/spiːtʃ ˈbʌbl/",
         "en": "/spiːtʃ ˈbʌbl/"
        },
        {
         "vi": "bong bóng lời thoại",
         "en": "bong bóng lời thoại"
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
         "vi": "export",
         "en": "export"
        },
        {
         "vi": "/ˈekspɔːt/",
         "en": "/ˈekspɔːt/"
        },
        {
         "vi": "xuất (tệp)",
         "en": "xuất (tệp)"
        }
       ],
       [
        {
         "vi": "resolution",
         "en": "resolution"
        },
        {
         "vi": "/ˌrezəˈluːʃn/",
         "en": "/ˌrezəˈluːʃn/"
        },
        {
         "vi": "độ phân giải",
         "en": "độ phân giải"
        }
       ],
       [
        {
         "vi": "criteria",
         "en": "criteria"
        },
        {
         "vi": "/kraɪˈtɪəriə/",
         "en": "/kraɪˈtɪəriə/"
        },
        {
         "vi": "tiêu chí",
         "en": "tiêu chí"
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
     "flyer",
     "/ˈflaɪə(r)/",
     "tờ rơi"
    ],
    [
     "background",
     "/ˈbækɡraʊnd/",
     "nền"
    ],
    [
     "group",
     "/ɡruːp/",
     "nhóm (đối tượng)"
    ],
    [
     "speech bubble",
     "/spiːtʃ ˈbʌbl/",
     "bong bóng lời thoại"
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
    "vi": "Tình huống: tờ rơi giải bóng đá học sinh",
    "en": "Problem: the school football tournament flyer"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đoàn trường cần một tờ rơi in và đăng lên trang trường cho giải bóng đá học sinh. Nhóm em thảo luận: tờ rơi cần những thông tin gì, thứ tự quan trọng ra sao, nên có hình minh hoạ gì?",
      "en": "The Youth Union needs a flyer to print and post online for the school football tournament. Discuss: what information it needs, in what order of importance, and which pictures fit."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thông tin",
        "en": "Information"
       },
       {
        "vi": "Mức quan trọng",
        "en": "Priority"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tên giải",
         "en": "Tournament name"
        },
        {
         "vi": "1 (chữ to nhất)",
         "en": "1 (largest text)"
        }
       ],
       [
        {
         "vi": "Thời gian, địa điểm",
         "en": "Time and place"
        },
        {
         "vi": "2",
         "en": "2"
        }
       ],
       [
        {
         "vi": "Cách đăng kí đội, giải thưởng",
         "en": "How to register, prizes"
        },
        {
         "vi": "3",
         "en": "3"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Most important information gets the biggest text.",
     "Thông tin quan trọng nhất có chữ to nhất."
    ]
   ],
   "meo": "Chiếu mẫu tờ rơi Hội chợ sách (Hình 15.1)."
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
      "vi": "Dây cờ có tám lá tam giác. Em muốn phóng to cả dây cho đều rồi tô mỗi lá một màu đội. Nên dùng lệnh nào?",
      "en": "The bunting has eight triangles. You want to enlarge the whole string evenly, then colour each flag in a team colour. Which commands?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Union cả dây rồi tô màu.",
       "en": "A. Union the string, then colour."
      },
      {
       "vi": "B. Group, co dãn, rồi Ungroup và tô từng lá.",
       "en": "B. Group, resize, then Ungroup and colour each flag."
      },
      {
       "vi": "C. Difference rồi tô màu.",
       "en": "C. Difference, then colour."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 15,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thực hành theo trang tự học",
    "en": "Practice with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Hoàn thiện hình ảnh đồ hoạ – trang tự học Tin 10 Bài 15",
       "en": "Finishing graphic images – Tin 10 Lesson 15 self-study page"
      },
      "url": "../tin-hoc/tin10-bai15.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảy nhiệm vụ có hình từng bước và mục Vì sao làm như vậy, ghi chú hộp thoại Export bản mới, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu bảy nhiệm vụ (nền, dây cờ, sách và giá sách, văn bản, bóng hội thoại, nét đứt, xuất sản phẩm) và ghi chú hộp thoại Export bản mới.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1–2: vẽ nền răng cưa (Duplicate tam giác, Union, Difference) và dây cờ (Group, co dãn, Ungroup, tô màu).",
        "en": "Tasks 1–2: draw the jagged background (Duplicate triangles, Union, Difference) and the bunting (Group, resize, Ungroup, colour)."
       },
       {
        "vi": "Nhiệm vụ 3–5: thay sách bằng quả bóng và khung thành; nhập tên giải, thời gian, địa điểm; vẽ bóng hội thoại “Đăng kí ngay!”.",
        "en": "Tasks 3–5: swap the books for a ball and goal; type the name, time and place; draw a “Sign up now!” speech bubble."
       },
       {
        "vi": "Nhiệm vụ 6–7: vẽ nét đứt ngăn thời gian và địa điểm, rồi File > Export..., chọn Page, PNG, bấm Export.",
        "en": "Tasks 6–7: draw a dashed divider between time and place, then File > Export..., choose Page, PNG, press Export."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Split the picture into groups of objects.",
     "Chia hình thành các nhóm đối tượng."
    ]
   ],
   "lenh": [
    [
     "Check the “Why” box after each task.",
     "Đọc mục Vì sao sau mỗi nhiệm vụ."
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
    "vi": "Bảng tiến độ của nhóm",
    "en": "Your group's progress table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nhiệm vụ",
        "en": "Task"
       },
       {
        "vi": "Lệnh chính",
        "en": "Main commands"
       },
       {
        "vi": "Xong",
        "en": "Done"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Nền",
         "en": "1. Background"
        },
        {
         "vi": "Duplicate, Union, Difference",
         "en": "Duplicate, Union, Difference"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "2. Dây cờ",
         "en": "2. Bunting"
        },
        {
         "vi": "Group, Ungroup, tô màu",
         "en": "Group, Ungroup, fill"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "3–5. Hình, chữ, bóng hội thoại",
         "en": "3–5. Pictures, text, speech bubbles"
        },
        {
         "vi": "màu chuyển, công cụ chữ, Union",
         "en": "gradient, text tool, Union"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "6–7. Nét đứt, xuất ảnh",
         "en": "6–7. Dashed line, export"
        },
        {
         "vi": "Pen, Width, Dashes, Export",
         "en": "Pen, Width, Dashes, Export"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Tick each task when it's done.",
     "Đánh dấu mỗi nhiệm vụ khi xong."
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
    "vi": "Chọn lệnh nào, vì sao?",
    "en": "Which command, and why?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mục đích",
        "en": "Goal"
       },
       {
        "vi": "Lệnh",
        "en": "Command"
       },
       {
        "vi": "Lí do",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khoét răng cưa ở mép nền",
         "en": "Cut a jagged edge"
        },
        {
         "vi": "Union dây tam giác, rồi Difference",
         "en": "Union the triangles, then Difference"
        },
        {
         "vi": "phép hiệu làm trên đúng hai đối tượng",
         "en": "Difference works on exactly two objects"
        }
       ],
       [
        {
         "vi": "Co dãn cả dây cờ cho đều",
         "en": "Resize the bunting evenly"
        },
        {
         "vi": "Group",
         "en": "Group"
        },
        {
         "vi": "cả nhóm co dãn cùng lúc",
         "en": "the group resizes together"
        }
       ],
       [
        {
         "vi": "Tô mỗi lá một màu",
         "en": "Colour each flag"
        },
        {
         "vi": "Ungroup",
         "en": "Ungroup"
        },
        {
         "vi": "mỗi lá lại là đối tượng riêng",
         "en": "each flag is separate again"
        }
       ],
       [
        {
         "vi": "Bóng hội thoại",
         "en": "Speech bubble"
        },
        {
         "vi": "Union elip và tam giác",
         "en": "Union an ellipse and a triangle"
        },
        {
         "vi": "thành một hình duy nhất",
         "en": "becomes one shape"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Bố cục: tên giải chữ to nhất, đặt ở trên; chữ trong bóng hội thoại phải ở lớp trên bóng thì mới nhìn thấy.",
      "en": "Layout: the tournament name is largest and on top; text inside a bubble must be on a higher layer to be seen."
     }
    }
   ],
   "giang": [
    [
     "Union makes one shape; Group keeps the parts.",
     "Union gộp thành một hình, Group vẫn giữ các phần."
    ]
   ],
   "meo": "Năng lực số: thiết kế sản phẩm số có mục đích, bố cục rõ ràng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quy trình thiết kế một sản phẩm đồ hoạ",
    "en": "The process for a graphic product"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Xác định thông tin và thứ tự quan trọng; chia hình thành các nhóm đối tượng; vẽ từng nhóm; sắp xếp vị trí và lớp; chỉnh màu sắc.",
       "en": "Decide the information and its priority; split the picture into object groups; draw each; arrange position and layers; adjust colours."
      },
      {
       "vi": "Group (Ctrl + G) gom đối tượng để di chuyển, co dãn cùng nhau; Ungroup (Shift + Ctrl + G) tách lại. Union, Difference thay đổi chính hình dạng.",
       "en": "Group (Ctrl + G) moves and resizes objects together; Ungroup (Shift + Ctrl + G) splits them. Union and Difference change the shape itself."
      },
      {
       "vi": "Xuất ảnh: File > Export... (Shift + Ctrl + E), chọn vùng Page hoặc Selection, kích thước, định dạng PNG, bấm Export.",
       "en": "Export: File > Export... (Shift + Ctrl + E), choose Page or Selection, size and PNG, then press Export."
      }
     ]
    }
   ],
   "giang": [
    [
     "Plan, draw, arrange, export.",
     "Lên kế hoạch, vẽ, sắp xếp, xuất ảnh."
    ]
   ],
   "lenh": [
    [
     "Say group and ungroup in English.",
     "Nói nhóm, bỏ nhóm bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "flyer",
     "/ˈflaɪə/",
     "tờ rơi"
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
    "vi": "Ví dụ: nét đứt và xuất ảnh",
    "en": "Example: a dashed line and export"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ đoạn thẳng đứng bằng Pen giữa “Thứ Bảy, 9 giờ” và “Sân trường”.",
       "en": "Draw a vertical line with the Pen between “Saturday, 9 a.m.” and “School pitch”."
      },
      {
       "vi": "Mở Fill and Stroke, thẻ Stroke style: Width 1, chọn kiểu Dashes; đổi màu ở thẻ Stroke paint vì đoạn thẳng chỉ có nét.",
       "en": "Open Fill and Stroke, Stroke style: Width 1, a Dashes pattern; change its colour in Stroke paint, since a line has only a stroke."
      },
      {
       "vi": "File > Export..., chọn Page, PNG, đặt tên to_roi_giai_bong_da.png, bấm Export.",
       "en": "File > Export..., choose Page, PNG, name it to_roi_giai_bong_da.png, press Export."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "A line has a stroke but no fill.",
     "Đoạn thẳng có nét nhưng không có màu tô."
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
    "vi": "Hướng dẫn này của AI đúng hay sai?",
    "en": "Are these AI instructions right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: làm dây cờ tám lá, mỗi lá một màu, phóng to cho vừa tờ rơi thế nào? Chatbot hướng dẫn: Chọn tám tam giác, bấm Path > Union để gộp, phóng to dây cờ, rồi nháy từng lá và chọn màu khác nhau.",
      "en": "Question: how do I make eight-flag bunting, each flag a different colour, sized to the flyer? The chatbot says: Select the eight triangles, Path > Union, enlarge the string, then click each flag and pick a colour."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hướng dẫn sai ở đâu?",
       "en": "What is wrong with the instructions?"
      },
      "chon": [
       {
        "vi": "Union gộp cả dây thành một hình nên chỉ tô được một màu; cần Group để co dãn, rồi Ungroup để tô từng lá.",
        "en": "Union merges the string into one shape with one colour; Group to resize, then Ungroup to colour each flag."
       },
       {
        "vi": "Đúng, Union rồi vẫn tô từng lá được.",
        "en": "It's right; you can still colour each flag."
       },
       {
        "vi": "Phải dùng Difference.",
        "en": "You must use Difference."
       },
       {
        "vi": "Phải xuất PNG trước khi tô.",
        "en": "You must export PNG before colouring."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục Vì sao phải Group rồi lại Ungroup trên trang tự học.",
       "en": "Check the “Why Group then Ungroup” box on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Try it and see what happens.",
     "Thử và xem điều gì xảy ra."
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
       "vi": "Muốn chỉ xuất logo CLB đang chọn ra ảnh PNG, em chọn vùng xuất nào?",
       "en": "To export only the selected club logo as PNG, which export area?"
      },
      "chon": [
       {
        "vi": "Selection.",
        "en": "Selection."
       },
       {
        "vi": "Page.",
        "en": "Page."
       },
       {
        "vi": "Document.",
        "en": "Document."
       },
       {
        "vi": "Custom.",
        "en": "Custom."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Page xuất cả trang in; Document xuất mọi thứ trong tài liệu.",
       "en": "Page exports the whole page; Document exports everything."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 15 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hoàn thiện và trình bày tờ rơi",
    "en": "Finish and present the flyer"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hoàn thiện tờ rơi giải bóng đá, lưu .svg và xuất PNG.",
       "en": "Finish the tournament flyer, save as .svg and export as PNG."
      },
      {
       "vi": "Làm thêm một bản tiếng Anh cho các đội khách mời.",
       "en": "Make an English version for guest teams."
      },
      {
       "vi": "Trình bày 1 phút: thứ tự thông tin, các lệnh đã dùng và lí do.",
       "en": "Present for 1 minute: information order, commands used and why."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: tờ rơi in giấy và tờ rơi đăng mạng nên xuất kích thước khác nhau thế nào?",
      "en": "Discuss: how should export sizes differ for a printed flyer and an online one?"
     }
    }
   ],
   "giang": [
    [
     "Your flyer should be clear at a glance.",
     "Tờ rơi phải dễ hiểu chỉ trong một cái nhìn."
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
        "flyer",
        "tờ rơi"
       ],
       [
        "background",
        "nền"
       ],
       [
        "group",
        "nhóm (đối tượng)"
       ],
       [
        "speech bubble",
        "bong bóng lời thoại"
       ],
       [
        "layout",
        "bố cục"
       ],
       [
        "export",
        "xuất (tệp)"
       ],
       [
        "resolution",
        "độ phân giải"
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
       "vi": "Group khác Union ở điểm nào?",
       "en": "How is Group different from Union?"
      },
      {
       "vi": "Màu của đoạn nét đứt đổi ở thẻ nào?",
       "en": "Which tab changes a dashed line's colour?"
      },
      {
       "vi": "Lệnh nào xuất tờ rơi ra ảnh PNG?",
       "en": "Which command exports the flyer as PNG?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Stroke paint. Câu 3: File > Export...",
      "en": "Answer to question 2: Stroke paint. Question 3: File > Export..."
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
      "vi": "Bài sau: chuyển sang chủ đề lập trình với ngôn ngữ Python. Về nhà hoàn thiện tờ rơi và làm đề tự luyện.",
      "en": "Next: the programming topic with Python. At home, finish the flyer and do the practice test."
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
