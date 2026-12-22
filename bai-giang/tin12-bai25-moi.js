/* Bài giảng song ngữ – Bài 25. Xây dựng phần thân và chân trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai25.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: bảng chọn Chèn có ba nhóm: đối tượng cơ bản (Hộp văn bản, Hình ảnh, Nhúng, Drive); thành phần nội dung (bố cục, nhóm thu gọn, mục lục, băng chuyền ảnh, nút, đường phân cách); tư liệu từ ứng dụng Google (YouTube, Lịch, Bản đồ, Tài liệu, Trang trình bày, Trang tính, Biểu mẫu, Biểu đồ). Nhân bản phần tạo khối giống hệt bên dưới. Chân trang dùng chung cho mọi trang: sửa ở một trang thì các trang khác cũng thay đổi.
   Bài cũ tin12-bai25 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai25-moi",
 "tomTat": "../tin-hoc/tin12-bai25.html",
 "tieuDe": {
  "vi": "Bài 25. Xây dựng phần thân và chân trang web (khung Góc Lý Tin)",
  "en": "Lesson 25. Building the body and footer of a website (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 bảng chọn Chèn, cấu trúc và nội dung các khối; tiết 2 chỉnh sửa khối, chân trang (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, tài khoản Google của trường; website CLB đã làm ở Bài 24; ảnh đội, đường liên kết video bàn thắng được phép dùng.",
     "en": "Computers with Internet and school Google accounts; the club site from Lesson 24; permitted team photos and a goals video link."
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
    "vi": "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Insert, Text box, Embed, Layouts, Duplicate section, Add footer), dùng mẫu câu mô tả bố cục khối và hướng dẫn thao tác; bảng từ (slide 4), Worksheet 25. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – viết lời giới thiệu các khối bằng tiếng Anh.",
    "en": "Level 3: Ss read command names in English (Insert, Text box, Embed, Layouts, Duplicate section, Add footer) and use phrases to describe block layouts and give instructions; word list (slide 4), Worksheet 25. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – write the block introductions in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 25; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "insert",
     "am": "/ɪnˈsɜːt/",
     "nghia": "chèn",
     "cau": "Open the Insert tab on the right."
    },
    {
     "tu": "section",
     "am": "/ˈsekʃn/",
     "nghia": "phần, khối",
     "cau": "Each section runs across the whole page."
    },
    {
     "tu": "layout",
     "am": "/ˈleɪaʊt/",
     "nghia": "bố cục",
     "cau": "Choose a layout with a picture and text."
    },
    {
     "tu": "embed",
     "am": "/ɪmˈbed/",
     "nghia": "nhúng",
     "cau": "Embed a weather widget with its code."
    },
    {
     "tu": "placeholder",
     "am": "/ˈpleɪshəʊldə/",
     "nghia": "ô giữ chỗ",
     "cau": "Click + on the image placeholder."
    },
    {
     "tu": "resize",
     "am": "/ˌriːˈsaɪz/",
     "nghia": "thay đổi kích thước",
     "cau": "Drag the corner to resize the map."
    },
    {
     "tu": "duplicate",
     "am": "/ˈdjuːplɪkeɪt/",
     "nghia": "nhân bản",
     "cau": "Duplicate the section to make the Hoi An block."
    },
    {
     "tu": "copyright",
     "am": "/ˈkɒpiraɪt/",
     "nghia": "bản quyền",
     "cau": "Put the copyright notice in the footer."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả bố cục khối",
       "en": "Describing a block layout"
      },
      "mau": [
       "Block 2 has a picture on the left and text on the right.",
       "The footer shows our contact details."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Click Insert, then Map.",
       "Drag the six dots to move the section."
      ]
     },
     {
      "chucNang": {
       "vi": "Giới thiệu một địa danh",
       "en": "Introducing a place"
      },
      "mau": [
       "Mu Cang Chai is famous for its rice terraces.",
       "The best time to visit is September."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh, hướng dẫn bạn và viết một câu giới thiệu tiếng Anh cho mỗi địa danh.",
     "en": "Ss use English to read commands, guide partners and write one English sentence for each place."
    }
   },
   "c4": {
    "content": {
     "vi": "Ba nhóm lệnh của bảng chọn Chèn; thiết lập khối, thêm văn bản, hình, bản đồ, video, nhúng; chỉnh sửa đối tượng và khối; tạo chân trang dùng chung.",
     "en": "The three groups of Insert commands; setting up sections, adding text, pictures, maps, videos, embeds; editing objects and sections; a shared footer."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả bố cục, hướng dẫn, giới thiệu địa danh.",
     "en": "Use the frames in b) to describe layouts, give instructions and introduce places."
    },
    "cognition": {
     "vi": "Lập cấu trúc trước, nội dung sau; chọn tư liệu phù hợp dàn ý; tối ưu dung lượng ảnh.",
     "en": "Structure first, content second; choose materials that fit the outline; keep picture sizes small."
    },
    "culture": {
     "vi": "Giới thiệu cảnh đẹp vùng miền; ghi nguồn tư liệu; dùng ảnh được phép.",
     "en": "Introduce beautiful places in each region; cite sources; use licensed pictures."
    }
   },
   "phieu": {
    "tomTat": [
     "The Insert tab has three groups: basic objects (Text box, Images, Embed, Drive), content blocks (layouts, buttons, dividers, carousels) and Google apps (YouTube, Calendar, Map, Docs, Slides, Sheets, Forms, Charts).",
     "The body is made of sections: build the structure first, then add content.",
     "Objects can be resized, moved, copied and deleted; sections can be moved, recoloured, duplicated and deleted.",
     "Add footer at the bottom of the page: contact and copyright; the footer is shared by all pages."
    ],
    "viDu": {
     "de": "Build the home page body: a welcome block and a Mu Cang Chai block.",
     "buoc": [
      "Step 1 – Insert → Text box for block 1; type the heading and the welcome paragraph.",
      "Step 2 – Insert a picture-and-text layout for block 2; upload the photo, type the heading and intro.",
      "Step 3 – Duplicate section to make a Hoi An block; then Add footer with contact and copyright."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which command adds a Google Map to the page?",
      "chon": [
       "Text box",
       "Insert → Map",
       "Duplicate section",
       "Add footer"
      ],
      "dung": 1,
      "dap": "B. Insert → Map."
     },
     {
      "loai": "ghep",
      "de": "Match each job with its command.",
      "cap": [
       [
        "Put a weather widget from another site",
        "Embed"
       ],
       [
        "Copy a whole block",
        "Duplicate section"
       ],
       [
        "Add contact details to every page",
        "Add footer"
       ],
       [
        "Show a video",
        "YouTube"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The footer must be typed again on every page.",
        "dung": false
       },
       {
        "en": "You can drag the six dots to move a section.",
        "dung": true
       },
       {
        "en": "Uploading 20 MB photos makes the page load faster.",
        "dung": false
       },
       {
        "en": "Ctrl+Z undoes a wrong drag and drop.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A 4 MB photo loads on a 5 Mbit/s connection. About how many seconds does it take?",
      "dap": "4 × 8 / 5 = 6.4 seconds."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should use Add footer instead of a text box at the bottom of the home page.",
      "dap": "The footer is shared by all pages, so the contact details appear everywhere; a text box stays only on the home page."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 25; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được ba nhóm lệnh của bảng chọn Chèn.",
      "en": "States the three groups of Insert commands."
     },
     {
      "vi": "Tạo được phần thân hai khối có văn bản, hình ảnh; chỉnh sửa được đối tượng, khối.",
      "en": "Builds a two-section body with text and pictures; edits objects and sections."
     },
     {
      "vi": "Tạo được chân trang có liên hệ, bản quyền.",
      "en": "Creates a footer with contact and copyright."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Mô tả bố cục một khối bằng tiếng Anh.",
      "en": "Describes a block layout in English."
     },
     {
      "vi": "Viết một câu tiếng Anh giới thiệu một địa danh.",
      "en": "Writes one English sentence about a place."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba lệnh trong nhóm tư liệu từ ứng dụng Google.",
      "en": "Name three commands in the Google apps group."
     },
     {
      "vi": "Cách nhanh nhất để làm thêm khối cùng bố cục?",
      "en": "The quickest way to add a block with the same layout?"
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
     "vi": "Đặt tình huống phần thân website CLB; dự đoán cách nhanh nhất làm các khối giống nhau.",
     "en": "Set the club site body task; predict the fastest way to make matching blocks."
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
     "vi": "Làm Nhiệm vụ 1 (khối giới thiệu, khối đội hình ảnh trái chữ phải, nhân bản phần, chèn YouTube, Bản đồ) và Nhiệm vụ 2 (chân trang).",
     "en": "Do Task 1 (intro block, squad block with image left and text right, duplicate section, YouTube, Map) and Task 2 (footer)."
    },
    "noiDung": {
     "vi": "Google Sites; trang tin-hoc/tin12-bai25.html.",
     "en": "Google Sites; page tin-hoc/tin12-bai25.html."
    },
    "sanPham": {
     "vi": "Trang chủ có phần thân và chân trang.",
     "en": "A home page with body and footer."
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
     "vi": "So sánh chèn YouTube, Bản đồ, Nhúng, Drive; kiểm tra chân trang dùng chung.",
     "en": "Compare YouTube, Map, Embed and Drive; check the shared footer."
    },
    "noiDung": {
     "vi": "Bảng bảng chọn Chèn.",
     "en": "Insert menu table."
    },
    "sanPham": {
     "vi": "Bảng so sánh.",
     "en": "A comparison table."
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
     "vi": "Kiến thức: xây dựng phần thân và chân trang web",
     "en": "Explain: building the body and footer"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ba nhóm lệnh Chèn, thao tác chỉnh sửa đối tượng và khối, cách thêm chân trang.",
     "en": "State the three Insert groups, editing objects and sections and adding a footer."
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
     "vi": "Phản biện hướng dẫn làm chân trang riêng cho từng trang.",
     "en": "Question steps that make a separate footer per page."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, trang tự học.",
     "en": "The AI steps and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách đúng.",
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
     "vi": "Luyện tập; hoàn thiện trang chủ CLB; củng cố từ vựng.",
     "en": "Practise; finish the club home page; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Trang chủ hoàn chỉnh, phiếu ra lớp.",
     "en": "A finished home page and exit tickets."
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
    "vi": "Bài 25. Xây dựng phần thân và chân trang web",
    "en": "Lesson 25. Building the body and footer of a website"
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
      "vi": "Website CLB bóng đá trường đã có phần đầu trang; cần phần thân giới thiệu CLB, các khối đội hình có ảnh và chữ, video bàn thắng, bản đồ sân tập, và chân trang liên hệ → làm theo trang tự học trên Google Sites: bảng chọn Chèn, bố cục, nhân bản phần, thêm chân trang → so sánh cách chèn video, bản đồ, nội dung nhúng → phản biện hướng dẫn của AI làm chân trang riêng cho từng trang",
      "en": "The school football club site has its header; it needs a body with a club intro, squad blocks with photo and text, a goals video, a map of the training pitch, and a contact footer → follow the self-study page in Google Sites: the Insert menu, layouts, duplicate section, add footer → compare inserting video, maps and embeds → question AI steps that build a separate footer for each page"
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
     "Good morning, class. Our club website has a header. Today we fill the page: squad blocks, a goals video, a map to the pitch and a footer with contact details, all without writing code.",
     "Chào cả lớp. Website CLB đã có phần đầu trang. Hôm nay ta làm phần còn lại: các khối đội hình, video bàn thắng, bản đồ sân tập và chân trang liên hệ, không cần viết mã."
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
     "insert",
     "/ɪnˈsɜːt/",
     "chèn"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai25.html (bảng chọn Chèn ba nhóm, Nhiệm vụ 1 phần thân, Nhiệm vụ 2 chân trang; dự án mẫu SGK “Việt Nam – Vẻ đẹp tiềm ẩn”). Học sinh dùng tài khoản Google của trường để làm Google Sites. Ảnh, video dùng bản của CLB hoặc được phép, có sự đồng ý của các bạn trong ảnh. Bài cũ (tin12-bai25) vẫn giữ để so sánh."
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
       "vi": "**Biết** các nhóm lệnh của bảng chọn Chèn trong Google Sites.",
       "en": "**Know** the command groups in the Google Sites Insert menu."
      },
      {
       "vi": "**Thiết lập** phần thân trang gồm các khối; thêm văn bản, hình ảnh, video, bản đồ; chỉnh sửa đối tượng; tạo chân trang.",
       "en": "**Build** a body of blocks; add text, images, video and maps; edit objects; create a footer."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** cách nhân bản phần và vì sao chân trang dùng chung.",
       "en": "**Explain in Vietnamese and in English** duplicating sections and why the footer is shared."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện cách làm chân trang sai.",
       "en": "**Judge AI instructions**: spot a wrong footer method."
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
         "vi": "Tình huống phần thân website CLB; dự đoán",
         "en": "The club site body problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Làm hai nhiệm vụ theo trang tự học",
         "en": "Do the two tasks on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh cách chèn tư liệu",
         "en": "Compare ways to insert media"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Phần thân, chân trang Google Sites song ngữ",
         "en": "Google Sites body and footer in two languages"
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
         "vi": "Tích hợp nội dung số từ nhiều nguồn; tối ưu ảnh; ghi nguồn, tôn trọng bản quyền.",
         "en": "Combine digital content from many sources; optimise pictures; cite sources and respect copyright."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Có thể nhờ AI rút gọn đoạn giới thiệu; em kiểm tra lại thông tin địa danh.",
         "en": "You may ask AI to shorten an intro; check the facts about each place yourself."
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
         "vi": "section",
         "en": "section"
        },
        {
         "vi": "/ˈsekʃn/",
         "en": "/ˈsekʃn/"
        },
        {
         "vi": "phần, khối",
         "en": "phần, khối"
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
         "vi": "embed",
         "en": "embed"
        },
        {
         "vi": "/ɪmˈbed/",
         "en": "/ɪmˈbed/"
        },
        {
         "vi": "nhúng",
         "en": "nhúng"
        }
       ],
       [
        {
         "vi": "placeholder",
         "en": "placeholder"
        },
        {
         "vi": "/ˈpleɪshəʊldə/",
         "en": "/ˈpleɪshəʊldə/"
        },
        {
         "vi": "ô giữ chỗ",
         "en": "ô giữ chỗ"
        }
       ],
       [
        {
         "vi": "resize",
         "en": "resize"
        },
        {
         "vi": "/ˌriːˈsaɪz/",
         "en": "/ˌriːˈsaɪz/"
        },
        {
         "vi": "thay đổi kích thước",
         "en": "thay đổi kích thước"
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
       ],
       [
        {
         "vi": "copyright",
         "en": "copyright"
        },
        {
         "vi": "/ˈkɒpiraɪt/",
         "en": "/ˈkɒpiraɪt/"
        },
        {
         "vi": "bản quyền",
         "en": "bản quyền"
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
     "insert",
     "/ɪnˈsɜːt/",
     "chèn"
    ],
    [
     "section",
     "/ˈsekʃn/",
     "phần, khối"
    ],
    [
     "layout",
     "/ˈleɪaʊt/",
     "bố cục"
    ],
    [
     "embed",
     "/ɪmˈbed/",
     "nhúng"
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
    "vi": "Tình huống: hoàn thiện trang chủ CLB",
    "en": "Problem: finishing the club home page"
   },
   "khoi": [
    {
     "p": {
      "vi": "Website CLB bóng đá trường đã có phần đầu trang (tên, logo, ảnh nền sân cỏ). Trang chủ còn cần: lời giới thiệu CLB; bốn khối giới thiệu bốn tuyến (thủ môn, hậu vệ, tiền vệ, tiền đạo), mỗi khối ảnh bên trái chữ bên phải; video bàn thắng đẹp nhất; bản đồ sân tập; chân trang liên hệ.",
      "en": "The school club site has its header (name, logo, pitch background). The home page still needs: a club intro; four blocks for keepers, defenders, midfielders and forwards, each with image left and text right; the best goal video; a map of the training pitch; a contact footer."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Video bàn thắng trên YouTube được đưa vào bằng nhóm lệnh nào của bảng chọn Chèn?",
       "en": "Which Insert group adds the YouTube goal video?"
      },
      "chon": [
       {
        "vi": "Tư liệu từ ứng dụng Google.",
        "en": "Google app content."
       },
       {
        "vi": "Đối tượng cơ bản: Hộp văn bản.",
        "en": "Basic objects: Text box."
       },
       {
        "vi": "Thành phần nội dung: Đường phân cách.",
        "en": "Content components: Divider."
       },
       {
        "vi": "Không chèn được video.",
        "en": "Video can't be inserted."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhóm này còn có Bản đồ, Lịch, Biểu mẫu, Trang tính.",
       "en": "This group also has Maps, Calendar, Forms and Sheets."
      }
     }
    }
   ],
   "giang": [
    [
     "No code needed, just insert and arrange.",
     "Không cần viết mã, chỉ chèn và sắp xếp."
    ]
   ],
   "meo": "Kiểm tra học sinh đã có website từ Bài 24."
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
      "vi": "Đã làm xong khối thủ môn (ảnh trái, chữ phải). Cách nhanh nhất để có ba khối còn lại cùng bố cục là gì?",
      "en": "The keepers block is done (image left, text right). What's the fastest way to get the other three with the same layout?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Làm lại từ đầu từng khối.",
       "en": "A. Build each from scratch."
      },
      {
       "vi": "B. Nhân bản phần rồi thay ảnh và chữ.",
       "en": "B. Duplicate the section, then change the image and text."
      },
      {
       "vi": "C. Chụp màn hình khối thủ môn dán ba lần.",
       "en": "C. Screenshot the block and paste it three times."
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
       "vi": "Xây dựng phần thân và chân trang web – trang tự học Tin 12 Bài 25",
       "en": "Building the body and footer – Tin 12 Lesson 25 self-study page"
      },
      "url": "../tin-hoc/tin12-bai25.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ bảng chọn Chèn của Google Sites, các bước làm phần thân và chân trang, bảng thao tác chỉnh sửa, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (ba nhóm lệnh Chèn, ghi chú về ô Bố cục), mục 2 (Nhiệm vụ 1: cấu trúc khối, thêm nội dung, bảng chỉnh sửa) và mục 3 (Nhiệm vụ 2: chân trang).",
      "ds": [
       {
        "vi": "Chèn Hộp văn bản cho lời giới thiệu CLB; chọn bố cục một ảnh và một khối chữ cho khối thủ môn, tải ảnh, gõ nội dung.",
        "en": "Insert a text box for the club intro; choose the image-plus-text layout for the keepers block, upload a photo and type the text."
       },
       {
        "vi": "Dùng Nhân bản phần ba lần, sửa thành khối hậu vệ, tiền vệ, tiền đạo; chèn YouTube (video bàn thắng) và Bản đồ (sân tập).",
        "en": "Duplicate the section three times and edit for defenders, midfielders and forwards; insert YouTube (goal video) and a Map (training pitch)."
       },
       {
        "vi": "Làm Nhiệm vụ 2: thêm chân trang với liên hệ của CLB và dòng bản quyền; mở một trang khác để xem chân trang.",
        "en": "Do Task 2: add a footer with the club's contact and a copyright line; open another page to see the footer."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Drag the six-dot handle to move a whole section.",
     "Kéo biểu tượng sáu chấm để di chuyển cả khối."
    ]
   ],
   "lenh": [
    [
     "Name each Insert command in English.",
     "Gọi tên mỗi lệnh Chèn bằng tiếng Anh."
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
        "vi": "Thao tác",
        "en": "Action"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chèn bố cục ảnh và chữ",
         "en": "Insert an image-plus-text layout"
        },
        {
         "vi": "một phần mới với ô giữ chỗ ảnh và ô chữ",
         "en": "a new section with image and text placeholders"
        }
       ],
       [
        {
         "vi": "Nhân bản phần",
         "en": "Duplicate section"
        },
        {
         "vi": "khối giống hệt ngay bên dưới",
         "en": "an identical block just below"
        }
       ],
       [
        {
         "vi": "Chèn Bản đồ, tìm tên sân",
         "en": "Insert Map, search the pitch"
        },
        {
         "vi": "bản đồ Google Maps nằm trong trang",
         "en": "a Google Map on the page"
        }
       ],
       [
        {
         "vi": "Sửa chân trang ở trang chủ",
         "en": "Edit the footer on home"
        },
        {
         "vi": "các trang khác đổi theo",
         "en": "other pages change too"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One footer serves every page.",
     "Một chân trang dùng cho mọi trang."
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
    "vi": "Chọn lệnh Chèn cho từng tư liệu",
    "en": "Choosing the Insert command"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tư liệu của CLB",
        "en": "Club material"
       },
       {
        "vi": "Lệnh Chèn",
        "en": "Insert command"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lịch tập trên Google Calendar",
         "en": "Training calendar"
        },
        {
         "vi": "Lịch",
         "en": "Calendar"
        }
       ],
       [
        {
         "vi": "Phiếu đăng kí thành viên Google Forms",
         "en": "Membership sign-up form"
        },
        {
         "vi": "Biểu mẫu",
         "en": "Forms"
        }
       ],
       [
        {
         "vi": "Bảng thống kê bàn thắng Google Sheets",
         "en": "Goals stats sheet"
        },
        {
         "vi": "Trang tính hoặc Biểu đồ",
         "en": "Sheets or Chart"
        }
       ],
       [
        {
         "vi": "Tệp nội quy CLB trên Drive",
         "en": "Club rules file on Drive"
        },
        {
         "vi": "Drive",
         "en": "Drive"
        }
       ],
       [
        {
         "vi": "Tiện ích thời tiết từ trang khác",
         "en": "A weather widget from another site"
        },
        {
         "vi": "Nhúng (URL hoặc mã nhúng)",
         "en": "Embed (URL or embed code)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: phần lớn tư liệu của CLB đã có trong các ứng dụng Google nên chèn trực tiếp được; nội dung từ trang khác dùng Nhúng.",
      "en": "Conclusion: most club materials already live in Google apps and insert directly; content from other sites uses Embed."
     }
    }
   ],
   "giang": [
    [
     "Pick the command that matches the material.",
     "Chọn lệnh hợp với tư liệu."
    ]
   ],
   "meo": "Năng lực số: tích hợp tư liệu số vào sản phẩm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phần thân và chân trang trong Google Sites",
    "en": "Body and footer in Google Sites"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Bảng chọn Chèn có ba nhóm: đối tượng cơ bản (Hộp văn bản, Hình ảnh, Nhúng, Drive); thành phần nội dung (bố cục dựng sẵn, nhóm thu gọn, mục lục, băng chuyền ảnh, nút, đường phân cách); tư liệu từ ứng dụng Google (YouTube, Lịch, Bản đồ, Tài liệu, Trang trình bày, Trang tính, Biểu mẫu, Biểu đồ).",
       "en": "The Insert menu has three groups: basic objects (Text box, Images, Embed, Drive); content components (layouts, collapsible group, table of contents, image carousel, button, divider); Google app content (YouTube, Calendar, Map, Docs, Slides, Sheets, Forms, Charts)."
      },
      {
       "vi": "Mỗi khối là một phần chạy hết chiều ngang trang. Chỉnh đối tượng: kéo nút tròn để đổi kích thước, kéo thả để di chuyển, Ctrl+C, Ctrl+V, thùng rác. Chỉnh khối: kéo sáu chấm, Nền phần, Nhân bản phần, Xoá phần.",
       "en": "Each block is a full-width section. Objects: drag the dots to resize, drag to move, Ctrl+C, Ctrl+V, the bin. Sections: the six-dot handle, Section background, Duplicate section, Delete section."
      },
      {
       "vi": "Chân trang: cuối trang, nháy Thêm chân trang, gõ liên hệ và bản quyền; chân trang dùng chung cho mọi trang.",
       "en": "Footer: at the bottom, click Add footer, type contact and copyright details; the footer is shared by all pages."
      }
     ]
    }
   ],
   "giang": [
    [
     "Insert, arrange, duplicate, finish with a footer.",
     "Chèn, sắp xếp, nhân bản, kết thúc bằng chân trang."
    ]
   ],
   "lenh": [
    [
     "Say insert, embed and footer in English.",
     "Nói chèn, nhúng, chân trang bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "embed",
     "/ɪmˈbed/",
     "nhúng"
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
    "vi": "Ví dụ: nội dung chân trang CLB",
    "en": "Example: the club footer"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "“Website CLB bóng đá trường THPT do học sinh lớp 12 thực hiện.”",
       "en": "“The school football club website, made by Year 12 students.”"
      },
      {
       "vi": "“Liên hệ: email của CLB; sân tập: sân trường, chiều thứ Ba và thứ Năm.”",
       "en": "“Contact: the club email; training: school pitch, Tuesday and Thursday afternoons.”"
      },
      {
       "vi": "“© 2026 – Ảnh do CLB chụp, ghi rõ nguồn khi chia sẻ.” Cỡ chữ nhỏ, căn giữa.",
       "en": "“© 2026 – Photos by the club; credit when sharing.” Small text, centred."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Keep the footer short and useful.",
     "Chân trang ngắn gọn, hữu ích."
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
      "vi": "Câu hỏi: website CLB có sáu trang, làm chân trang thế nào? Chatbot hướng dẫn: Mỗi trang phải tự thêm một chân trang riêng và gõ lại nội dung liên hệ; khi đổi email phải sửa lần lượt cả sáu trang.",
      "en": "Question: the club site has six pages; how do I make the footer? The chatbot says: Add a separate footer on every page and retype the contact details; when the email changes, edit all six pages one by one."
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
        "vi": "Chân trang trong Google Sites dùng chung cho mọi trang: sửa ở một trang thì các trang khác cũng thay đổi; có thể ẩn chân trang ở từng trang nếu cần.",
        "en": "The Google Sites footer is shared: edit it on one page and all pages change; you can hide it on individual pages if needed."
       },
       {
        "vi": "Đúng, mỗi trang một chân trang.",
        "en": "It's right; one footer per page."
       },
       {
        "vi": "Sai vì không được có chân trang.",
        "en": "Wrong because sites can't have footers."
       },
       {
        "vi": "Sai vì phải dùng Nhúng cho chân trang.",
        "en": "Wrong because footers need Embed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu ghi chú cuối mục 3 trên trang tự học.",
       "en": "Check the note at the end of section 3 on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Test it: edit once, check another page.",
     "Thử: sửa một lần, xem trang khác."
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
       "vi": "Muốn chèn phiếu đăng kí thành viên đã làm bằng Google Forms, em dùng lệnh nào?",
       "en": "To insert the Google Forms sign-up form, which command?"
      },
      "chon": [
       {
        "vi": "Chèn → Biểu mẫu.",
        "en": "Insert → Forms."
       },
       {
        "vi": "Chèn → Đường phân cách.",
        "en": "Insert → Divider."
       },
       {
        "vi": "Chèn → Lịch.",
        "en": "Insert → Calendar."
       },
       {
        "vi": "Chèn → Mục lục.",
        "en": "Insert → Table of contents."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Biểu mẫu thuộc nhóm tư liệu từ ứng dụng Google.",
       "en": "Forms is in the Google app content group."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 25 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 25 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hoàn thiện trang chủ CLB",
    "en": "Finish the club home page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm khối Lịch tập (Chèn → Lịch) và khối Thống kê bàn thắng (Chèn → Biểu đồ từ Google Sheets).",
       "en": "Add a Training block (Insert → Calendar) and a Goals stats block (Insert → Chart from Google Sheets)."
      },
      {
       "vi": "Đổi Nền phần của khối giới thiệu sang Nhấn mạnh 1 để nổi bật.",
       "en": "Set the intro block's Section background to Emphasis 1 so it stands out."
      },
      {
       "vi": "Viết đoạn giới thiệu mỗi tuyến bằng tiếng Việt và một câu tiếng Anh.",
       "en": "Write each line's intro in Vietnamese with one English sentence."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: đưa ảnh các bạn trong đội lên trang chủ cần xin phép ai?",
      "en": "Discuss: whose permission do you need before posting teammates' photos on the home page?"
     }
    }
   ],
   "giang": [
    [
     "Check the page on a phone too.",
     "Kiểm tra cả trên điện thoại."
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
        "insert",
        "chèn"
       ],
       [
        "section",
        "phần, khối"
       ],
       [
        "layout",
        "bố cục"
       ],
       [
        "embed",
        "nhúng"
       ],
       [
        "placeholder",
        "ô giữ chỗ"
       ],
       [
        "resize",
        "thay đổi kích thước"
       ],
       [
        "duplicate",
        "nhân bản"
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
       "vi": "Kể ba nhóm lệnh của bảng chọn Chèn.",
       "en": "Name the three Insert menu groups."
      },
      {
       "vi": "Lệnh nào tạo khối giống hệt khối đang chọn?",
       "en": "Which command makes an identical copy of a section?"
      },
      {
       "vi": "Sửa chân trang ở một trang thì các trang khác thế nào?",
       "en": "What happens to other pages when you edit the footer on one?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Nhân bản phần. Câu 3: cũng thay đổi theo, vì chân trang dùng chung.",
      "en": "Answer to question 2: Duplicate section. Question 3: they change too, because the footer is shared."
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
      "vi": "Bài sau: liên kết và thanh điều hướng. Về nhà hoàn thiện trang chủ CLB và làm đề tự luyện.",
      "en": "Next lesson: links and the navigation bar. At home, finish the club home page and do the practice test."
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
