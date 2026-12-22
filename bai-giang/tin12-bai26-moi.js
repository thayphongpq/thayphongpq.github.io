/* Bài giảng song ngữ – Bài 26. Liên kết và thanh điều hướng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai26.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: tạo trang con: bảng chọn Trang, dấu ⋮ bên cạnh trang mẹ, Thêm trang con; trang cùng cấp: nút +, Trang mới. Thanh điều hướng tạo tự động từ danh sách trang; trang con hiện ở bảng chọn thả xuống. Liên kết: bôi đen, Ctrl+K, chọn trang hoặc dán URL, Áp dụng; nút: Chèn → Nút. Xoá trang mẹ thì các trang con cũng bị xoá; muốn không hiện thì dùng Ẩn khỏi thanh điều hướng.
   Bài cũ tin12-bai26 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai26-moi",
 "tomTat": "../tin-hoc/tin12-bai26.html",
 "tieuDe": {
  "vi": "Bài 26. Liên kết và thanh điều hướng (khung Góc Lý Tin)",
  "en": "Lesson 26. Links and the navigation bar (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 cấu trúc cây và tạo trang con; tiết 2 thanh điều hướng và liên kết (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, tài khoản Google của trường; website CLB đã làm ở Bài 24–25.",
     "en": "Computers with Internet and school Google accounts; the club site from Lessons 24–25."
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
    "vi": "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Pages, Add subpage, Hide from navigation, Insert link, Apply), dùng mẫu câu mô tả cấu trúc trang và hướng dẫn tạo liên kết; bảng từ (slide 4), Worksheet 26. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – thuyết trình sơ đồ trang web bằng tiếng Anh.",
    "en": "Level 3: Ss read command names in English (Pages, Add subpage, Hide from navigation, Insert link, Apply) and use phrases to describe site structure and explain links; word list (slide 4), Worksheet 26. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – present the site map in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 26; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "link",
     "am": "/lɪŋk/",
     "nghia": "liên kết",
     "cau": "Click the link to read more."
    },
    {
     "tu": "subpage",
     "am": "/ˈsʌbpeɪdʒ/",
     "nghia": "trang con",
     "cau": "Ban Don is a subpage of Highlands."
    },
    {
     "tu": "navigation bar",
     "am": "/ˌnævɪˈɡeɪʃn bɑː/",
     "nghia": "thanh điều hướng",
     "cau": "The navigation bar is at the top."
    },
    {
     "tu": "drop-down menu",
     "am": "/ˈdrɒp daʊn ˈmenjuː/",
     "nghia": "bảng chọn thả xuống",
     "cau": "Point at North to open the drop-down menu."
    },
    {
     "tu": "hierarchy",
     "am": "/ˈhaɪərɑːki/",
     "nghia": "phân cấp",
     "cau": "Our site has a three-level hierarchy."
    },
    {
     "tu": "hide",
     "am": "/haɪd/",
     "nghia": "ẩn",
     "cau": "Hide the page from navigation."
    },
    {
     "tu": "rename",
     "am": "/ˌriːˈneɪm/",
     "nghia": "đổi tên",
     "cau": "Rename the page in Properties."
    },
    {
     "tu": "broken link",
     "am": "/ˈbrəʊkən lɪŋk/",
     "nghia": "liên kết hỏng",
     "cau": "Test every link to find broken links."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu trúc trang web",
       "en": "Describing site structure"
      },
      "mau": [
       "Highlands is a subpage of the home page.",
       "Our site has three levels."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn tạo liên kết",
       "en": "Explaining how to add a link"
      },
      "mau": [
       "Select the text, then press Ctrl+K.",
       "Choose the page and click Apply."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo lỗi liên kết",
       "en": "Reporting a link problem"
      },
      "mau": [
       "This link goes to a missing page.",
       "The address needs https at the start."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh, mô tả sơ đồ trang và kiểm tra liên kết của nhóm bạn.",
     "en": "Ss use English to read commands, describe the site map and test another group's links."
    }
   },
   "c4": {
    "content": {
     "vi": "Cấu trúc cây của trang web; tạo, sắp xếp, ẩn trang con; thanh điều hướng tự động; liên kết trên văn bản, hình, nút.",
     "en": "The tree structure of a website; creating, ordering and hiding subpages; the automatic navigation bar; links on text, pictures and buttons."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả cấu trúc, hướng dẫn, báo lỗi liên kết.",
     "en": "Use the frames in b) to describe structure, explain steps and report link problems."
    },
    "cognition": {
     "vi": "Phân loại nội dung thành các cấp; chọn kiểu kết nối phù hợp; kiểm tra liên kết hỏng.",
     "en": "Sort content into levels; choose the right kind of connection; check for broken links."
    },
    "culture": {
     "vi": "Giới thiệu sáu vùng miền Việt Nam; trang web dễ dùng cho mọi người.",
     "en": "Introduce the six regions of Viet Nam; make the site easy for everyone to use."
    }
   },
   "phieu": {
    "tomTat": [
     "A website has a tree structure: the home page, region pages and place pages.",
     "Create a subpage: Pages → ⋮ next to the parent page → Add subpage → name → Done.",
     "The navigation bar is built from the Pages list; subpages appear in a drop-down menu; hidden pages are not shown.",
     "Add a link: select text, an image or a button → Insert link (Ctrl+K) → choose a page or paste a URL → Apply."
    ],
    "viDu": {
     "de": "Add a Mu Cang Chai page under North East and a Read more link from the home page.",
     "buoc": [
      "Step 1 – Pages → ⋮ next to North East → Add subpage → type Mu Cang Chai → Done.",
      "Step 2 – Open the home page, select the words Read more in the Mu Cang Chai block.",
      "Step 3 – Press Ctrl+K, choose the Mu Cang Chai page, click Apply; test it in Preview."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which command makes a page one level below another page?",
      "chon": [
       "+ New page",
       "Add subpage",
       "Duplicate page",
       "Set as homepage"
      ],
      "dung": 1,
      "dap": "B. Add subpage."
     },
     {
      "loai": "ghep",
      "de": "Match each job with its command.",
      "cap": [
       [
        "Keep a page but remove it from the menu",
        "Hide from navigation"
       ],
       [
        "Change the page name and URL path",
        "Properties"
       ],
       [
        "Copy a whole page",
        "Duplicate page"
       ],
       [
        "Make a word open another page",
        "Insert link"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Deleting a parent page also deletes its subpages.",
        "dung": true
       },
       {
        "en": "You must type the navigation bar yourself.",
        "dung": false
       },
       {
        "en": "A link can be put on a picture.",
        "dung": true
       },
       {
        "en": "www.example.com and https://www.example.com always work the same in a link.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A site has 1 home page, 6 region pages and 2 place pages in each region. How many pages are there?",
      "dap": "1 + 6 + 6 × 2 = 19 pages."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should hide a page instead of deleting it.",
      "dap": "Deleting removes the page and its subpages and breaks links; hiding keeps the page so links still work."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 26; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Vẽ được cấu trúc cây ba cấp của trang web nhóm.",
      "en": "Draws the three-level tree of the group site."
     },
     {
      "vi": "Tạo, sắp xếp, ẩn được trang con; thanh điều hướng hiển thị đúng.",
      "en": "Creates, orders and hides subpages; the navigation bar is correct."
     },
     {
      "vi": "Tạo được liên kết “Đọc tiếp” tới trang con và kiểm tra được liên kết.",
      "en": "Adds a Read more link to a subpage and tests the links."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Mô tả cấu trúc trang web bằng tiếng Anh.",
      "en": "Describes the site structure in English."
     },
     {
      "vi": "Hướng dẫn bạn tạo liên kết bằng tiếng Anh.",
      "en": "Explains in English how to add a link."
     }
    ],
    "exit": [
     {
      "vi": "Phân biệt + Trang mới và Thêm trang con.",
      "en": "What is the difference between + New page and Add subpage?"
     },
     {
      "vi": "Kể ba đối tượng có thể gắn liên kết.",
      "en": "Name three objects that can hold a link."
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
     "vi": "Đặt tình huống trang chủ quá dài; dự đoán cách tổ chức lại.",
     "en": "Set the overlong home page problem; predict how to reorganise."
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
     "vi": "Làm Nhiệm vụ 1 (trang Đội hình, trang con Tiền đạo, trang từng cầu thủ) và Nhiệm vụ 2 (liên kết “Xem hồ sơ”, nút tới trang giải đấu).",
     "en": "Do Task 1 (Squad page, Forwards subpage, each player page) and Task 2 (“View profile” links and a button to the league site)."
    },
    "noiDung": {
     "vi": "Google Sites; trang tin-hoc/tin12-bai26.html.",
     "en": "Google Sites; page tin-hoc/tin12-bai26.html."
    },
    "sanPham": {
     "vi": "Website nhiều trang có liên kết.",
     "en": "A multi-page linked site."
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
     "vi": "Vẽ cây trang của website CLB; dùng Xem trước kiểm tra từng liên kết.",
     "en": "Draw the club site's page tree; test every link in Preview."
    },
    "noiDung": {
     "vi": "Sơ đồ hình cây.",
     "en": "Tree diagram."
    },
    "sanPham": {
     "vi": "Cây trang, bảng kiểm tra.",
     "en": "A page tree and a test table."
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
     "vi": "Kiến thức: liên kết và thanh điều hướng",
     "en": "Explain: links and the navigation bar"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cấu trúc hình cây, cách tạo trang con, thanh điều hướng tự động, cách tạo liên kết.",
     "en": "State the tree structure, subpages, automatic navigation and links."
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
     "vi": "Phản biện hướng dẫn xoá trang mẹ để ẩn.",
     "en": "Question steps that delete a parent page to hide it."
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
     "vi": "Luyện tập; hoàn thiện cây trang CLB; củng cố từ vựng.",
     "en": "Practise; complete the club page tree; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Website hoàn chỉnh hơn, phiếu ra lớp.",
     "en": "A fuller site and exit tickets."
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
    "vi": "Bài 26. Liên kết và thanh điều hướng",
    "en": "Lesson 26. Links and the navigation bar"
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
      "vi": "Trang chủ website CLB bóng đá quá dài vì đặt cả hồ sơ mọi cầu thủ → tổ chức lại theo cấu trúc hình cây: Đội hình → Tiền đạo → từng cầu thủ; tạo trang con, thanh điều hướng tự động, liên kết “Xem hồ sơ” và nút tới trang giải đấu → làm theo trang tự học trên Google Sites → phản biện hướng dẫn của AI xoá trang mẹ để ẩn khỏi thanh điều hướng",
      "en": "The football club home page is too long because every player profile is on it → reorganise it as a tree: Squad → Forwards → each player; create subpages, the automatic navigation bar, “View profile” links and a button to the league site → follow the self-study page in Google Sites → question AI steps that delete a parent page to hide it from navigation"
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
     "Good morning, class. A good website is like a well-organised team: everyone has a place and you can find them quickly. Today we build pages, subpages, links and the navigation bar.",
     "Chào cả lớp. Website tốt giống một đội bóng tổ chức tốt: ai cũng có vị trí và tìm thấy nhanh. Hôm nay ta tạo trang, trang con, liên kết và thanh điều hướng."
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
     "link",
     "/lɪŋk/",
     "liên kết"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai26.html (cấu trúc hình cây, Nhiệm vụ 1 trang con, thanh điều hướng tự động, Nhiệm vụ 2 liên kết “Đọc tiếp”, bảng gắn liên kết cho chữ, ảnh, nút, lỗi thường gặp). Học sinh tiếp tục website CLB từ Bài 24–25. Bài cũ (tin12-bai26) vẫn giữ để so sánh."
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
       "vi": "**Hiểu** vì sao website cần nhiều trang theo cấu trúc hình cây, nối bằng liên kết và thanh điều hướng.",
       "en": "**Understand** why a site needs many pages in a tree, joined by links and navigation."
      },
      {
       "vi": "**Tạo được** trang, trang con; đổi tên, ẩn, xoá trang; tạo liên kết từ văn bản, hình ảnh, nút.",
       "en": "**Create** pages and subpages; rename, hide and delete pages; link from text, images and buttons."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** thanh điều hướng được tạo tự động thế nào.",
       "en": "**Explain in Vietnamese and in English** how the navigation bar is built automatically."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện thao tác làm mất trang con.",
       "en": "**Judge AI instructions**: spot a step that loses subpages."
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
         "vi": "Tình huống trang chủ CLB quá dài; dự đoán",
         "en": "The overlong club home page; predict"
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
         "vi": "Vẽ cây trang, kiểm tra liên kết",
         "en": "Draw the page tree and test links"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Trang, liên kết, điều hướng song ngữ",
         "en": "Pages, links and navigation in two languages"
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
         "vi": "Tổ chức nội dung số theo cấp; tạo, kiểm tra liên kết; làm trang web dễ dùng.",
         "en": "Organise digital content by level; create and test links; make a site easy to use."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Có thể nhờ AI gợi ý sơ đồ trang; em tự quyết định và kiểm tra lại.",
         "en": "You may ask AI to suggest a site map; you decide and check it yourself."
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
         "vi": "link",
         "en": "link"
        },
        {
         "vi": "/lɪŋk/",
         "en": "/lɪŋk/"
        },
        {
         "vi": "liên kết",
         "en": "liên kết"
        }
       ],
       [
        {
         "vi": "subpage",
         "en": "subpage"
        },
        {
         "vi": "/ˈsʌbpeɪdʒ/",
         "en": "/ˈsʌbpeɪdʒ/"
        },
        {
         "vi": "trang con",
         "en": "trang con"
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
         "vi": "drop-down menu",
         "en": "drop-down menu"
        },
        {
         "vi": "/ˈdrɒp daʊn ˈmenjuː/",
         "en": "/ˈdrɒp daʊn ˈmenjuː/"
        },
        {
         "vi": "bảng chọn thả xuống",
         "en": "bảng chọn thả xuống"
        }
       ],
       [
        {
         "vi": "hierarchy",
         "en": "hierarchy"
        },
        {
         "vi": "/ˈhaɪərɑːki/",
         "en": "/ˈhaɪərɑːki/"
        },
        {
         "vi": "phân cấp",
         "en": "phân cấp"
        }
       ],
       [
        {
         "vi": "hide",
         "en": "hide"
        },
        {
         "vi": "/haɪd/",
         "en": "/haɪd/"
        },
        {
         "vi": "ẩn",
         "en": "ẩn"
        }
       ],
       [
        {
         "vi": "rename",
         "en": "rename"
        },
        {
         "vi": "/ˌriːˈneɪm/",
         "en": "/ˌriːˈneɪm/"
        },
        {
         "vi": "đổi tên",
         "en": "đổi tên"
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
     "link",
     "/lɪŋk/",
     "liên kết"
    ],
    [
     "subpage",
     "/ˈsʌbpeɪdʒ/",
     "trang con"
    ],
    [
     "navigation bar",
     "/ˌnævɪˈɡeɪʃn bɑː/",
     "thanh điều hướng"
    ],
    [
     "drop-down menu",
     "/ˈdrɒp daʊn ˈmenjuː/",
     "bảng chọn thả xuống"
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
    "vi": "Tình huống: trang chủ CLB quá dài",
    "en": "Problem: the club home page is too long"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhóm làm website CLB đưa hồ sơ của 20 cầu thủ lên trang chủ. Người xem phải cuộn rất lâu mới tới lịch thi đấu; hồ sơ tiền đạo dài, hồ sơ thủ môn chỉ vài dòng, trang mất cân đối.",
      "en": "The club site group put all 20 player profiles on the home page. Visitors scroll for ages to reach the fixtures; forward profiles are long, keeper profiles only a few lines, and the page looks unbalanced."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Website nhiều trang thường được tổ chức theo cấu trúc nào?",
       "en": "How is a multi-page site usually organised?"
      },
      "chon": [
       {
        "vi": "Cấu trúc hình cây: trang chủ → trang con → trang con cấp dưới.",
        "en": "A tree: home → subpages → lower subpages."
       },
       {
        "vi": "Tất cả nội dung trên một trang.",
        "en": "Everything on one page."
       },
       {
        "vi": "Ngẫu nhiên, không có thứ tự.",
        "en": "Randomly."
       },
       {
        "vi": "Mỗi trang là một website riêng.",
        "en": "Each page a separate site."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giống cây thư mục trên máy tính.",
       "en": "Like a folder tree on a computer."
      }
     }
    }
   ],
   "giang": [
    [
     "Short summaries, full details one click away.",
     "Tóm tắt ngắn, chi tiết cách một cú nháy."
    ]
   ],
   "meo": "Mở website CLB của học sinh từ Bài 25."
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
      "vi": "Trên trang chủ chỉ để ảnh và tên mỗi tuyến; nháy “Xem hồ sơ” thì mở trang chi tiết. “Xem hồ sơ” là gì?",
      "en": "The home page shows only a photo and name for each line; clicking “View profile” opens a detail page. What is “View profile”?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Một liên kết tới trang con.",
       "en": "A. A link to a subpage."
      },
      {
       "vi": "B. Một hình nền.",
       "en": "B. A background image."
      },
      {
       "vi": "C. Một chân trang.",
       "en": "C. A footer."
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
   "meo": "Đáp án A."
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
       "vi": "Liên kết và thanh điều hướng – trang tự học Tin 12 Bài 26",
       "en": "Links and the navigation bar – Tin 12 Lesson 26 self-study page"
      },
      "url": "../tin-hoc/tin12-bai26.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ cấu trúc hình cây, bảng chọn Trang, hộp thoại liên kết, lỗi thường gặp, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (cấu trúc hình cây), mục 2 (Nhiệm vụ 1, menu ⋮ của trang), mục 3 (thanh điều hướng), mục 4 (Nhiệm vụ 2, bảng gắn liên kết) và lỗi thường gặp.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: bảng chọn Trang, dấu ⋮ bên Trang chủ, Thêm trang con “Đội hình”; trong Đội hình thêm trang con “Tiền đạo”; trong Tiền đạo thêm trang của hai cầu thủ.",
        "en": "Task 1: Pages menu, ⋮ next to Home, Add subpage “Squad”; under Squad add “Forwards”; under Forwards add two player pages."
       },
       {
        "vi": "Xem thanh điều hướng: Đội hình có mũi tên ▾, đưa chuột vào thấy Tiền đạo.",
        "en": "Look at the navigation bar: Squad has a ▾ arrow; hover to see Forwards."
       },
       {
        "vi": "Nhiệm vụ 2: trên trang chủ gõ “Xem hồ sơ”, bôi đen, Ctrl+K, chọn trang Tiền đạo, Áp dụng; Chèn → Nút “Trang giải đấu” dán URL trang giải; dùng Xem trước nháy thử.",
        "en": "Task 2: on Home type “View profile”, highlight, Ctrl+K, choose Forwards, Apply; Insert → Button “League site” with the league URL; test in Preview."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Use ⋮, not +, to make a subpage.",
     "Dùng ⋮, không dùng +, để tạo trang con."
    ]
   ],
   "lenh": [
    [
     "Test every link before you publish.",
     "Thử mọi liên kết trước khi xuất bản."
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
    "vi": "Cây trang của website CLB",
    "en": "The club site's page tree"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Cấp",
        "en": "Level"
       },
       {
        "vi": "Trang",
        "en": "Pages"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Trang chủ",
         "en": "Home"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Đội hình; Lịch thi đấu; Tin tức; Liên hệ",
         "en": "Squad; Fixtures; News; Contact"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "Thủ môn; Hậu vệ; Tiền vệ; Tiền đạo (trong Đội hình)",
         "en": "Keepers; Defenders; Midfielders; Forwards (under Squad)"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "trang từng cầu thủ (trong mỗi tuyến)",
         "en": "each player page (under each line)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each level holds more detail.",
     "Mỗi cấp chứa chi tiết hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Thanh điều hướng và liên kết",
    "en": "Navigation and links"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách nối các trang",
        "en": "Way to join pages"
       },
       {
        "vi": "Ở đâu",
        "en": "Where"
       },
       {
        "vi": "Ví dụ trên website CLB",
        "en": "Club site example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thanh điều hướng",
         "en": "Navigation bar"
        },
        {
         "vi": "phần đầu trang, tạo tự động từ danh sách trang",
         "en": "header, built from the page list"
        },
        {
         "vi": "Đội hình ▾ → Tiền đạo",
         "en": "Squad ▾ → Forwards"
        }
       ],
       [
        {
         "vi": "Liên kết văn bản",
         "en": "Text link"
        },
        {
         "vi": "trong nội dung",
         "en": "in the content"
        },
        {
         "vi": "“Xem hồ sơ”",
         "en": "“View profile”"
        }
       ],
       [
        {
         "vi": "Liên kết hình ảnh",
         "en": "Image link"
        },
        {
         "vi": "ảnh trong nội dung",
         "en": "an image in the content"
        },
        {
         "vi": "ảnh cầu thủ mở trang hồ sơ",
         "en": "a player photo opens their profile"
        }
       ],
       [
        {
         "vi": "Nút",
         "en": "Button"
        },
        {
         "vi": "thành phần Nút",
         "en": "the Button component"
        },
        {
         "vi": "“Trang giải đấu” mở URL bên ngoài",
         "en": "“League site” opens an external URL"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Trang “Biên bản họp đội” chỉ dành cho ban huấn luyện: dùng Ẩn khỏi thanh điều hướng, trang vẫn tồn tại và mở được bằng liên kết.",
      "en": "The “Team meeting notes” page is for coaches only: use Hide from navigation; the page still exists and opens by link."
     }
    }
   ],
   "giang": [
    [
     "Hide, don't delete, if you might need it.",
     "Ẩn chứ đừng xoá nếu còn cần."
    ]
   ],
   "meo": "Năng lực số: tổ chức thông tin, điều hướng sản phẩm số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Trang, trang con, liên kết, điều hướng",
    "en": "Pages, subpages, links and navigation"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Website gồm nhiều trang theo cấu trúc hình cây: trang chủ → trang con → trang con cấp dưới. Tạo trang con: bảng chọn Trang → ⋮ bên trang mẹ → Thêm trang con → gõ tên → Xong. Trang cùng cấp: nút + → Trang mới.",
       "en": "A site is a tree of pages: home → subpages → lower subpages. Subpage: Pages menu → ⋮ next to the parent → Add subpage → name → Done. Same-level page: + → New page."
      },
      {
       "vi": "Menu ⋮ của trang: Đặt làm trang chủ, Nhân bản trang, Thuộc tính (đổi tên, đường dẫn), Thêm trang con, Ẩn khỏi thanh điều hướng, Xoá (xoá cả trang con).",
       "en": "A page's ⋮ menu: Set as home, Duplicate, Properties (name, path), Add subpage, Hide from navigation, Delete (with subpages)."
      },
      {
       "vi": "Thanh điều hướng tạo tự động từ danh sách trang. Liên kết: bôi đen chữ hoặc chọn ảnh → Chèn đường liên kết (Ctrl+K) → chọn trang hoặc dán URL đầy đủ → Áp dụng; Chèn → Nút để tạo nút liên kết.",
       "en": "Navigation is built automatically from the page list. Links: highlight text or select an image → Insert link (Ctrl+K) → choose a page or paste a full URL → Apply; Insert → Button for a link button."
      }
     ]
    }
   ],
   "giang": [
    [
     "Links connect; navigation guides.",
     "Liên kết để nối, điều hướng để dẫn đường."
    ]
   ],
   "lenh": [
    [
     "Say subpage, link and navigation bar in English.",
     "Nói trang con, liên kết, thanh điều hướng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "navigation bar",
     "/ˌnævɪˈɡeɪʃn bɑː/",
     "thanh điều hướng"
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
    "vi": "Ví dụ: lỗi thường gặp với trang và liên kết",
    "en": "Example: common page and link faults"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hiện tượng",
        "en": "Symptom"
       },
       {
        "vi": "Nguyên nhân",
        "en": "Cause"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tiền đạo hiện thành mục riêng trên thanh điều hướng",
         "en": "Forwards shows as its own top item"
        },
        {
         "vi": "tạo bằng + Trang mới thay vì Thêm trang con; kéo vào dưới Đội hình để sửa",
         "en": "made with + New page instead of Add subpage; drag it under Squad"
        }
       ],
       [
        {
         "vi": "Nút Trang giải đấu không mở được",
         "en": "The League site button doesn't open"
        },
        {
         "vi": "URL thiếu https:// hoặc gõ sai; sao chép từ thanh địa chỉ rồi dán",
         "en": "URL missing https:// or mistyped; copy from the address bar"
        }
       ],
       [
        {
         "vi": "“Xem hồ sơ” báo không tìm thấy trang",
         "en": "“View profile” says page not found"
        },
        {
         "vi": "đã đổi tên hoặc xoá trang đích mà chưa sửa liên kết",
         "en": "the target page was renamed or deleted"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Preview and click every link.",
     "Xem trước và nháy thử mọi liên kết."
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
      "vi": "Câu hỏi: trang “Đội hình” đang hiện trên thanh điều hướng, nhưng thầy muốn tạm thời không cho hiện mà vẫn giữ các trang cầu thủ bên trong. Chatbot hướng dẫn: Nháy ⋮ bên cạnh trang Đội hình, chọn Xoá; khi cần thì tạo lại.",
      "en": "Question: the Squad page is on the navigation bar, but the teacher wants to hide it for now and keep the player pages inside. The chatbot says: Click ⋮ next to Squad and choose Delete; recreate it when needed."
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
        "vi": "Xoá trang mẹ thì các trang con (trang cầu thủ) cũng bị xoá; nên dùng Ẩn khỏi thanh điều hướng.",
        "en": "Deleting a parent page deletes its subpages (the player pages) too; use Hide from navigation instead."
       },
       {
        "vi": "Đúng, xoá rồi tạo lại là xong.",
        "en": "It's right; delete and recreate."
       },
       {
        "vi": "Phải đổi tên trang thành chữ trắng.",
        "en": "Rename the page in white text."
       },
       {
        "vi": "Không thể ẩn trang trong Google Sites.",
        "en": "Pages can't be hidden in Google Sites."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng menu ⋮ và lỗi thường gặp trên trang tự học.",
       "en": "Check the ⋮ menu table and common faults on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Read what a command does before you click.",
     "Đọc lệnh làm gì trước khi nháy."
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
       "vi": "Tổ hợp phím nào mở hộp thoại Chèn đường liên kết?",
       "en": "Which shortcut opens Insert link?"
      },
      "chon": [
       {
        "vi": "Ctrl+K.",
        "en": "Ctrl+K."
       },
       {
        "vi": "Ctrl+S.",
        "en": "Ctrl+S."
       },
       {
        "vi": "Ctrl+P.",
        "en": "Ctrl+P."
       },
       {
        "vi": "Ctrl+Z.",
        "en": "Ctrl+Z."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Có thể nháy biểu tượng mắt xích trên thanh công cụ.",
       "en": "Or click the chain icon on the toolbar."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 26 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 26 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hoàn thiện cây trang CLB",
    "en": "Complete the club page tree"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo đủ bốn trang tuyến trong Đội hình và ít nhất một trang cầu thủ mỗi tuyến.",
       "en": "Create all four line pages under Squad and at least one player page for each."
      },
      {
       "vi": "Gắn liên kết cho ảnh mỗi tuyến trên trang chủ tới trang tuyến tương ứng.",
       "en": "Link each line's photo on Home to its page."
      },
      {
       "vi": "Viết tên trang bằng tiếng Việt, kèm dòng phụ tiếng Anh trong trang.",
       "en": "Name pages in Vietnamese with an English subtitle on the page."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: website CLB nên có tối đa mấy cấp trang để người xem không bị lạc?",
      "en": "Discuss: how many page levels should the club site have so visitors don't get lost?"
     }
    }
   ],
   "giang": [
    [
     "Keep the tree shallow and clear.",
     "Giữ cây trang ít cấp, rõ ràng."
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
        "link",
        "liên kết"
       ],
       [
        "subpage",
        "trang con"
       ],
       [
        "navigation bar",
        "thanh điều hướng"
       ],
       [
        "drop-down menu",
        "bảng chọn thả xuống"
       ],
       [
        "hierarchy",
        "phân cấp"
       ],
       [
        "hide",
        "ẩn"
       ],
       [
        "rename",
        "đổi tên"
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
       "vi": "Website nhiều trang được tổ chức theo cấu trúc nào?",
       "en": "How is a multi-page site organised?"
      },
      {
       "vi": "Tạo trang con bằng cách nào?",
       "en": "How do you create a subpage?"
      },
      {
       "vi": "Muốn trang không hiện trên thanh điều hướng mà vẫn giữ, dùng lệnh nào?",
       "en": "Which command keeps a page but hides it from navigation?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: hình cây. Câu 3: Ẩn khỏi thanh điều hướng.",
      "en": "Answer to question 1: a tree. Question 3: Hide from navigation."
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
      "vi": "Bài sau: biểu mẫu và các tiện ích khác. Về nhà hoàn thiện cây trang CLB và làm đề tự luyện.",
      "en": "Next lesson: forms and other features. At home, complete the club page tree and do the practice test."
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
