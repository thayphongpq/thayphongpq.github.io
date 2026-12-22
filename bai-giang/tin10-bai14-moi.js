/* Bài giảng song ngữ – Bài 14. Làm việc với đối tượng đường và văn bản – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai14.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: mỗi đoạn cong biểu diễn bởi bốn điểm (hai điểm mút, hai điểm điều khiển). Neo trơn hiện hình vuông hay hình tròn, hai đường chỉ hướng cùng phương; neo góc hiện hình thoi. Kết thúc đường bằng Enter hoặc nháy đúp. Đặt chữ theo đường: chọn cả chữ và đường rồi Text > Put on Path; bỏ: Text > Remove from Path; bỏ tuỳ chỉnh: Text > Remove Manual Kerns.
   Bài cũ tin10-bai14 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai14-moi",
 "tieuDe": {
  "vi": "Bài 14. Làm việc với đối tượng đường và văn bản (khung Góc Lý Tin)",
  "en": "Lesson 14. Working with paths and text (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính cài Inkscape; tệp logo .svg của bài trước; ảnh sơ đồ cú sút phạt.",
     "en": "Computers with Inkscape; last lesson's .svg logo; a free kick diagram."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên nút công cụ Node bằng tiếng Anh, các slide “Follow the steps” và Worksheet 14. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên công cụ.",
    "en": "Level 2: the word list (slide 3), English Node-tool button names, the “Follow the steps” slides and Worksheet 14. Beginner classes: Level 1 – only the word list and the tool names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "path",
     "am": "/pɑːθ/",
     "nghia": "đường (đối tượng đường)",
     "cau": "A path is made of nodes and segments."
    },
    {
     "tu": "node",
     "am": "/nəʊd/",
     "nghia": "nút (điểm neo)",
     "cau": "Drag a node to change the shape of the path."
    },
    {
     "tu": "segment",
     "am": "/ˈseɡmənt/",
     "nghia": "đoạn (giữa hai nút)",
     "cau": "A segment can be straight or curved."
    },
    {
     "tu": "control point",
     "am": "/kənˈtrəʊl pɔɪnt/",
     "nghia": "điểm điều khiển",
     "cau": "Drag the control point to bend the curve."
    },
    {
     "tu": "handle",
     "am": "/ˈhændl/",
     "nghia": "tay nắm",
     "cau": "A smooth node has two handles in a straight line."
    },
    {
     "tu": "corner node",
     "am": "/ˈkɔːnə nəʊd/",
     "nghia": "nút góc",
     "cau": "A corner node makes a sharp point."
    },
    {
     "tu": "smooth node",
     "am": "/smuːð nəʊd/",
     "nghia": "nút trơn",
     "cau": "A smooth node makes a soft curve."
    },
    {
     "tu": "font",
     "am": "/fɒnt/",
     "nghia": "phông chữ",
     "cau": "Choose a clear font for the title."
    },
    {
     "tu": "put on path",
     "am": "/pʊt ɒn pɑːθ/",
     "nghia": "đặt chữ theo đường",
     "cau": "Use Text > Put on Path to write around a circle."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Choose the Pen tool and click to add nodes.",
       "Double-click to finish the path."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả nút",
       "en": "Describing nodes"
      },
      "mau": [
       "This is a corner node, so the point is sharp.",
       "Drag the handle to make the curve smoother."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "A shape object is accurate, but a path is easier to bend.",
       "The Pencil tool is quicker but less accurate than the Pen tool."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sản phẩm",
       "en": "Describing your work"
      },
      "mau": [
       "I drew the leaf with the Pen tool.",
       "I put the text on a curved path."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên nút công cụ Node, làm theo các bước vẽ sóng, đặt chữ quanh hình tròn và mô tả sản phẩm (lá, chuột, cỏ bốn lá, logo).",
     "en": "Students use English when they read the Node-tool button names, follow the steps to draw a wave and put text around a circle, and describe their work (leaf, mouse, clover, logo)."
    }
   },
   "c4": {
    "content": {
     "vi": "Đối tượng hình và đối tượng đường; nút, đoạn, điểm điều khiển; công cụ Pen, Pencil, Calligraphy, Node; chuyển hình thành đường; công cụ Text, định dạng chữ, đặt chữ theo đường.",
     "en": "Shape and path objects; nodes, segments, control points; Pen, Pencil, Calligraphy and Node tools; Object to Path; the Text tool, text formatting, Put on Path."
    },
    "communication": {
     "vi": "Hướng dẫn thao tác, mô tả nút, so sánh, mô tả sản phẩm.",
     "en": "Give instructions, describe nodes, compare, describe work."
    },
    "cognition": {
     "vi": "Phân tích đường cong thành nút và đoạn; chọn loại nút phù hợp.",
     "en": "Break curves into nodes and segments; choose suitable node types."
    },
    "culture": {
     "vi": "Vẽ lại logo để luyện tập, không dùng logo thương hiệu cho mục đích khác; dùng AI có trách nhiệm.",
     "en": "Redraw logos only for practice, not for other uses; use AI responsibly."
    }
   },
   "phieu": {
    "tomTat": [
     "Shape objects are defined by properties; path objects are free-form lines made of nodes and segments.",
     "A curved segment has end points (nodes) and control points (handles). Corner nodes make sharp points; smooth nodes make soft curves.",
     "Path tools: the Pen (Bezier) tool for accurate paths, the Pencil tool for freehand lines, the Calligraphy tool for brush strokes. The Node tool edits nodes: insert, delete, join, break, change type; Object to Path turns a shape into a path.",
     "The Text tool adds text; set font, size, style, alignment, line and letter spacing.",
     "Text > Put on Path makes text follow a path; Remove from Path puts it back."
    ],
    "viDu": {
     "de": "Write “HAPPY NEW YEAR” around a circle.",
     "buoc": [
      "Step 1 – Draw a circle and type the text with the Text tool.",
      "Step 2 – Select both the text and the circle with the Selector tool (Shift-click).",
      "Step 3 – Choose Text > Put on Path; then hide or remove the circle's stroke."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which tool do you use to change nodes on a path?",
      "chon": [
       "Text tool",
       "Node tool",
       "Pencil tool",
       "Rectangle tool"
      ],
      "dung": 1,
      "dap": "B. Node tool."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "node",
        "nút"
       ],
       [
        "segment",
        "đoạn"
       ],
       [
        "handle",
        "tay nắm"
       ],
       [
        "font",
        "phông chữ"
       ]
      ],
      "dap": "1 – nút; 2 – đoạn; 3 – tay nắm; 4 – phông chữ."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A corner node makes a sharp point.",
        "dung": true
       },
       {
        "en": "You cannot change the nodes of a rectangle, even after Object to Path.",
        "dung": false
       },
       {
        "en": "Double-click to finish a path with the Pen tool.",
        "dung": true
       },
       {
        "en": "Text on a path cannot be removed from the path.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Use Path > Object to ______ to edit a shape's nodes. Use Text > Put on ______ to make text follow a curve.",
      "dap": "Path; Path."
     },
     {
      "loai": "giaiThich",
      "de": "How would you draw a leaf with the Pen tool? Write two English sentences.",
      "dap": "Example: I would click three nodes to make a triangle and double-click to finish. Then I would use the Node tool to make two nodes smooth and drag the handles to bend the edges."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 14 (Làm việc với đối tượng đường và văn bản)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt đối tượng hình và đối tượng đường.",
      "en": "Tells shape objects and path objects apart."
     },
     {
      "vi": "Vẽ và chỉnh sửa đường bằng Pen và Node (thêm, xoá, nối, tách, đổi loại nút).",
      "en": "Draws and edits paths with the Pen and Node tools (insert, delete, join, break, change node type)."
     },
     {
      "vi": "Thêm, định dạng chữ và đặt chữ theo đường.",
      "en": "Adds and formats text and puts text on a path."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: path, node, segment, handle, corner / smooth node, font.",
      "en": "Uses the key words correctly: path, node, segment, handle, corner / smooth node, font."
     },
     {
      "vi": "Mô tả cách vẽ bằng hai câu tiếng Anh.",
      "en": "Describes how they drew in two English sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết một điểm khác nhau giữa nút góc và nút trơn.",
      "en": "Write one difference between a corner node and a smooth node."
     },
     {
      "vi": "Kể tên lệnh dùng để viết chữ quanh hình tròn.",
      "en": "Name the command for writing text around a circle."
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
     "vi": "Đặt tình huống đường bay cú sút phạt và tên CLB quanh logo; dự đoán loại điểm neo ở đỉnh cung.",
     "en": "Set the free kick and club name problem; predict the node type at the top of the curve."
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
     "vi": "Vẽ đường bay bằng Pen, chỉnh điểm neo; uốn tên CLB theo hình tròn.",
     "en": "Draw the ball's path with the Pen, adjust nodes; wrap the club name on a circle."
    },
    "noiDung": {
     "vi": "Inkscape; trang tin-hoc/tin10-bai14.html.",
     "en": "Inkscape; page tin-hoc/tin10-bai14.html."
    },
    "sanPham": {
     "vi": "Bảng thao tác – kết quả.",
     "en": "An action–result table."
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
     "vi": "Phân biệt hình khối và đường, neo trơn và neo góc; tổng hợp lệnh Text.",
     "en": "Tell shapes from paths and smooth from corner nodes; list the Text commands."
    },
    "noiDung": {
     "vi": "Bảng so sánh.",
     "en": "Comparison table."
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
     "vi": "Kiến thức: đối tượng đường và văn bản",
     "en": "Explain: paths and text"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cấu tạo đoạn cong, bốn bước vẽ đường, chỉnh điểm neo, định dạng văn bản.",
     "en": "State how a curve segment is built, the four drawing steps, node editing and text formatting."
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
     "vi": "Phản biện hướng dẫn chỉ chọn dòng chữ rồi Put on Path.",
     "en": "Question steps that select only the text before Put on Path."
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
     "vi": "Luyện tập; làm huy hiệu có tên CLB uốn cong và đường bóng; củng cố từ vựng.",
     "en": "Practise; make a badge with a curved club name and ball path; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Tệp .svg, phiếu ra lớp.",
     "en": "An .svg file and exit tickets."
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
    "vi": "Bài 14. Làm việc với đối tượng đường và văn bản",
    "en": "Lesson 14. Working with paths and text"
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
      "vi": "Vẽ đường bay cong của cú sút phạt vòng qua hàng rào và uốn tên CLB quanh logo tròn → làm theo trang tự học với công cụ Pen, công cụ tinh chỉnh điểm, công cụ văn bản và Text > Put on Path → phân biệt hình khối và đường, neo trơn và neo góc → phản biện hướng dẫn của AI chỉ chọn dòng chữ khi đặt theo đường",
      "en": "Draw the curved path of a free kick bending round the wall and wrap the club name around the round logo → follow the self-study page with the Pen tool, node tool, text tool and Text > Put on Path → tell shapes from paths and smooth from corner nodes → question AI steps that select only the text for Put on Path"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. A great free kick bends round the wall. Today we draw that curve in Inkscape and make our club name curve around the badge.",
     "Chào cả lớp. Một cú sút phạt đẹp sẽ vòng qua hàng rào. Hôm nay ta vẽ đường cong đó trong Inkscape và uốn tên CLB quanh huy hiệu."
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
     "path",
     "/pɑːθ/",
     "đường (đối tượng đường)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin10-bai14.html (hình khối và đối tượng đường, công cụ Pen, điểm neo trơn và neo góc, công cụ tinh chỉnh điểm, đối tượng văn bản, bảng chọn Text). Khởi động có câu hỏi Toán: số điểm xác định đường thẳng (2), parabol (3). Bài cũ (tin10-bai14) vẫn giữ để so sánh."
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
       "vi": "**Biết** các thao tác chỉnh sửa hình; phân biệt hình khối và đối tượng đường.",
       "en": "**Know** how to edit shapes; tell predefined shapes from paths."
      },
      {
       "vi": "**Vẽ, chỉnh sửa** đường bằng Pen và công cụ tinh chỉnh điểm để được đường cong mong muốn.",
       "en": "**Draw and edit** paths with the Pen and node tools to get the curve you want."
      },
      {
       "vi": "**Tạo và định dạng** văn bản, đặt văn bản theo đường; giải thích bằng tiếng Việt và tiếng Anh.",
       "en": "**Create and format** text and put it on a path; explain in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện bước chọn đối tượng thiếu.",
       "en": "**Judge AI instructions**: spot a missing selection step."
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
         "vi": "Tình huống cú sút phạt và tên CLB; dự đoán",
         "en": "The free kick and club name problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Làm theo trang tự học trong Inkscape",
         "en": "Follow the self-study page in Inkscape"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Lập bảng neo trơn, neo góc, lệnh Text",
         "en": "Tabulate nodes and Text commands"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Đường và văn bản song ngữ",
         "en": "Paths and text in two languages"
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
         "vi": "path",
         "en": "path"
        },
        {
         "vi": "/pɑːθ/",
         "en": "/pɑːθ/"
        },
        {
         "vi": "đường (đối tượng đường)",
         "en": "đường (đối tượng đường)"
        }
       ],
       [
        {
         "vi": "node",
         "en": "node"
        },
        {
         "vi": "/nəʊd/",
         "en": "/nəʊd/"
        },
        {
         "vi": "nút (điểm neo)",
         "en": "nút (điểm neo)"
        }
       ],
       [
        {
         "vi": "segment",
         "en": "segment"
        },
        {
         "vi": "/ˈseɡmənt/",
         "en": "/ˈseɡmənt/"
        },
        {
         "vi": "đoạn (giữa hai nút)",
         "en": "đoạn (giữa hai nút)"
        }
       ],
       [
        {
         "vi": "control point",
         "en": "control point"
        },
        {
         "vi": "/kənˈtrəʊl pɔɪnt/",
         "en": "/kənˈtrəʊl pɔɪnt/"
        },
        {
         "vi": "điểm điều khiển",
         "en": "điểm điều khiển"
        }
       ],
       [
        {
         "vi": "handle",
         "en": "handle"
        },
        {
         "vi": "/ˈhændl/",
         "en": "/ˈhændl/"
        },
        {
         "vi": "tay nắm",
         "en": "tay nắm"
        }
       ],
       [
        {
         "vi": "corner node",
         "en": "corner node"
        },
        {
         "vi": "/ˈkɔːnə nəʊd/",
         "en": "/ˈkɔːnə nəʊd/"
        },
        {
         "vi": "nút góc",
         "en": "nút góc"
        }
       ],
       [
        {
         "vi": "smooth node",
         "en": "smooth node"
        },
        {
         "vi": "/smuːð nəʊd/",
         "en": "/smuːð nəʊd/"
        },
        {
         "vi": "nút trơn",
         "en": "nút trơn"
        }
       ],
       [
        {
         "vi": "font",
         "en": "font"
        },
        {
         "vi": "/fɒnt/",
         "en": "/fɒnt/"
        },
        {
         "vi": "phông chữ",
         "en": "phông chữ"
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
     "path",
     "/pɑːθ/",
     "đường (đối tượng đường)"
    ],
    [
     "node",
     "/nəʊd/",
     "nút (điểm neo)"
    ],
    [
     "segment",
     "/ˈseɡmənt/",
     "đoạn (giữa hai nút)"
    ],
    [
     "control point",
     "/kənˈtrəʊl pɔɪnt/",
     "điểm điều khiển"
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
    "vi": "Tình huống: cú sút phạt và tên CLB",
    "en": "Problem: a free kick and the club name"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội cần một hình minh hoạ cho bài đăng: đường bay cong của quả bóng vòng qua hàng rào vào góc cao khung thành, và tên CLB uốn theo vòng tròn quanh logo.",
      "en": "The team needs a picture for a post: the ball's curved path round the wall into the top corner, and the club name curved around the logo."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cần ít nhất bao nhiêu điểm để xác định một đường thẳng?",
       "en": "How many points fix a straight line?"
      },
      "chon": [
       {
        "vi": "2 điểm.",
        "en": "2 points."
       },
       {
        "vi": "1 điểm.",
        "en": "1 point."
       },
       {
        "vi": "3 điểm.",
        "en": "3 points."
       },
       {
        "vi": "4 điểm.",
        "en": "4 points."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Parabol dạng y = ax² + bx + c cần 3 điểm. Inkscape cũng xác định đường cong bằng một vài điểm.",
       "en": "A parabola y = ax² + bx + c needs 3. Inkscape also fixes curves with a few points."
      }
     }
    }
   ],
   "giang": [
    [
     "A few points can fix a whole curve.",
     "Vài điểm có thể xác định cả một đường cong."
    ]
   ],
   "meo": "Chiếu sơ đồ cú sút phạt."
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
      "vi": "Đường bay của quả bóng đi qua đỉnh cung một cách mượt mà, còn điểm quả bóng chạm lưới thì đường đổi hướng đột ngột. Điểm neo ở đỉnh cung là loại nào?",
      "en": "The ball's path passes smoothly over the top of the arc, but changes direction sharply where it hits the net. What node is at the top of the arc?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Neo trơn (smooth).",
       "en": "A. Smooth node."
      },
      {
       "vi": "B. Neo góc (corner).",
       "en": "B. Corner node."
      },
      {
       "vi": "C. Không cần điểm neo.",
       "en": "C. No node is needed."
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
   "phut": 12,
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
       "vi": "Làm việc với đối tượng đường và văn bản – trang tự học Tin 10 Bài 14",
       "en": "Working with paths and text – Tin 10 Lesson 14 self-study page"
      },
      "url": "../tin-hoc/tin10-bai14.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng thao tác điểm neo và văn bản, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (hình khối và đường, bốn bước vẽ), mục 2 (neo trơn, neo góc, bảng biểu tượng), mục 3 (văn bản, bảng chọn Text).",
      "ds": [
       {
        "vi": "Chọn công cụ Pen, nháy rồi kéo để đặt ba điểm neo: chân sút, đỉnh cung, góc khung thành; nhấn Enter để kết thúc.",
        "en": "Choose the Pen, click and drag to place three nodes: the kicker, the top of the arc, the goal corner; press Enter to finish."
       },
       {
        "vi": "Chọn công cụ tinh chỉnh điểm, kéo điểm chỉ hướng ở đỉnh cung để đường cong vòng qua hàng rào; đổi điểm cuối sang neo góc.",
        "en": "Choose the node tool, drag the handle at the top to bend the path round the wall; make the last node a corner."
       },
       {
        "vi": "Vẽ hình tròn quanh logo, gõ tên CLB bằng công cụ chữ A, chọn cả chữ và hình tròn, Text > Put on Path.",
        "en": "Draw a circle round the logo, type the club name with the A tool, select text and circle, Text > Put on Path."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Click places a point; drag makes a curve.",
     "Nháy để đặt điểm, kéo để tạo cong."
    ]
   ],
   "lenh": [
    [
     "Predict the node type before you check.",
     "Dự đoán loại điểm neo trước khi kiểm tra."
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
        "vi": "Kết quả quan sát",
        "en": "What you see"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chỉ nháy chuột giữa hai điểm",
         "en": "Click only between two points"
        },
        {
         "vi": "đoạn thẳng",
         "en": "a straight segment"
        }
       ],
       [
        {
         "vi": "Nháy rồi kéo",
         "en": "Click and drag"
        },
        {
         "vi": "đoạn cong theo hướng kéo",
         "en": "a segment curving the drag way"
        }
       ],
       [
        {
         "vi": "Điểm ở đỉnh cung",
         "en": "The node at the top of the arc"
        },
        {
         "vi": "hình vuông: neo trơn",
         "en": "a square: smooth node"
        }
       ],
       [
        {
         "vi": "Put on Path với cả chữ và hình tròn",
         "en": "Put on Path with text and circle selected"
        },
        {
         "vi": "tên CLB uốn quanh logo",
         "en": "the club name wraps round the logo"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Squares are smooth; diamonds are corners.",
     "Hình vuông là neo trơn, hình thoi là neo góc."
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
    "vi": "Hình khối, đường và các loại điểm neo",
    "en": "Shapes, paths and node types"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Hình khối",
        "en": "Predefined shape"
       },
       {
        "vi": "Đối tượng đường",
        "en": "Path"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nguồn gốc",
         "en": "Origin"
        },
        {
         "vi": "định nghĩa sẵn, tính chất toán học chặt chẽ",
         "en": "predefined with strict maths"
        },
        {
         "vi": "người dùng tạo, gồm các đoạn thẳng hoặc cong",
         "en": "user-made from straight or curved segments"
        }
       ],
       [
        {
         "vi": "Khi chỉnh",
         "en": "When edited"
        },
        {
         "vi": "đặc trưng không đổi",
         "en": "keeps its nature"
        },
        {
         "vi": "chỉnh từng đoạn, ra hình bất kì",
         "en": "each segment changes; any shape"
        }
       ],
       [
        {
         "vi": "Ví dụ",
         "en": "Example"
        },
        {
         "vi": "huy hiệu tròn, khung thành chữ nhật",
         "en": "a round badge, a rectangular goal"
        },
        {
         "vi": "đường bay quả bóng",
         "en": "the ball's flight path"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Neo trơn (hình vuông hay hình tròn): đường đi qua mượt, hai đường chỉ hướng cùng phương. Neo góc (hình thoi): đường tạo thành góc. Kéo điểm chỉ hướng để đổi độ cong tại điểm neo.",
      "en": "Smooth node (square or circle): the path passes smoothly; both handles stay in line. Corner node (diamond): the path makes an angle. Drag a handle to change the curve at a node."
     }
    }
   ],
   "giang": [
    [
     "Use a shape for regular figures, a path for free curves.",
     "Hình đều dùng hình khối, đường tự do dùng đối tượng đường."
    ]
   ],
   "meo": "Năng lực số: lựa chọn công cụ phù hợp, tinh chỉnh sản phẩm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đường và văn bản trong Inkscape",
    "en": "Paths and text in Inkscape"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Mỗi đoạn cong biểu diễn bởi bốn điểm: hai điểm mút và hai điểm điều khiển (đường cong Bézier). Vẽ đường: chọn Pen, chọn kiểu vẽ, nháy để đặt điểm neo, kết thúc bằng Enter hoặc nháy đúp.",
       "en": "Each curved segment uses four points: two end points and two control points (a Bézier curve). To draw: choose the Pen, pick the mode, click to place nodes, finish with Enter or a double-click."
      },
      {
       "vi": "Công cụ tinh chỉnh điểm cho phép thêm, bỏ, gộp, tách điểm neo, thêm hoặc bỏ liên kết, đổi neo trơn và neo góc trên thanh điều khiển thuộc tính.",
       "en": "The node tool adds, deletes, joins and breaks nodes, adds or removes links and switches smooth and corner nodes from the tool control bar."
      },
      {
       "vi": "Công cụ chữ A tạo văn bản; mỗi kí tự chỉnh riêng được (khoảng cách, dịch, xoay). Text > Put on Path đặt chữ theo đường; Text > Remove from Path bỏ đặt; Text > Remove Manual Kerns bỏ tuỳ chỉnh.",
       "en": "The A tool makes text; each character can be adjusted (spacing, shift, rotate). Text > Put on Path, Remove from Path, Remove Manual Kerns."
      }
     ]
    }
   ],
   "giang": [
    [
     "Select both the text and the path.",
     "Chọn cả chữ và đường."
    ]
   ],
   "lenh": [
    [
     "Say smooth node and corner node in English.",
     "Nói neo trơn, neo góc bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "node",
     "/nəʊd/",
     "điểm neo"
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
    "vi": "Ví dụ: chữ ĐỘI BÓNG nhảy múa",
    "en": "Example: lively team lettering"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Gõ dòng chữ “CHIẾN THẮNG”, bôi đen cụm “THẮNG”.",
       "en": "Type “CHIẾN THẮNG” and highlight “THẮNG”."
      },
      {
       "vi": "Ở năm ô sau trên thanh điều khiển thuộc tính, tăng khoảng cách kí tự và xoay cụm chữ 20 độ.",
       "en": "In the last five boxes on the tool control bar, widen the letter spacing and rotate the group 20 degrees."
      },
      {
       "vi": "Không vừa ý thì chọn Text > Remove Manual Kerns để trở lại ban đầu.",
       "en": "If you don't like it, Text > Remove Manual Kerns resets it."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Each letter can have its own style.",
     "Mỗi chữ có thể có kiểu riêng."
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
      "vi": "Câu hỏi: làm sao uốn tên CLB quanh logo tròn? Chatbot hướng dẫn: Vẽ hình tròn, gõ tên CLB. Nháy chọn dòng chữ, chọn Text > Put on Path, chữ sẽ tự tìm hình tròn gần nhất để uốn theo.",
      "en": "Question: how do I wrap the club name round the round logo? The chatbot says: Draw a circle and type the name. Click the text, choose Text > Put on Path, and it will find the nearest circle by itself."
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
        "vi": "Phải chọn cả dòng chữ và hình tròn (đường) rồi mới chọn Put on Path; chữ không tự tìm đường.",
        "en": "You must select both the text and the circle (path) before Put on Path; the text doesn't find it."
       },
       {
        "vi": "Đúng, chữ tự tìm hình tròn.",
        "en": "It's right; it finds the circle."
       },
       {
        "vi": "Phải dùng Path > Union.",
        "en": "You must use Path > Union."
       },
       {
        "vi": "Không thể uốn chữ trong Inkscape.",
        "en": "Inkscape can't curve text."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử trên máy, đối chiếu lưu ý về Put on Path trên trang tự học.",
       "en": "Try it and check the Put on Path note on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Check each step yourself.",
     "Tự kiểm tra từng bước."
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
       "vi": "Để vẽ khung thành chữ nhật bo tròn góc, nên dùng công cụ nào?",
       "en": "To draw a goal frame with rounded corners, which tool is best?"
      },
      "chon": [
       {
        "vi": "Công cụ hình chữ nhật, chỉnh độ bo góc.",
        "en": "The rectangle tool with rounded corners."
       },
       {
        "vi": "Công cụ Pen.",
        "en": "The Pen."
       },
       {
        "vi": "Công cụ chữ A.",
        "en": "The A text tool."
       },
       {
        "vi": "Công cụ ống hút màu.",
        "en": "The colour picker."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hình khối cho bốn góc tròn đều nhau, nhanh và chính xác.",
       "en": "A predefined shape gives four even corners quickly and accurately."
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
    "vi": "Huy hiệu và sơ đồ chiến thuật",
    "en": "A badge and a tactics diagram"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hoàn thiện huy hiệu: tên CLB uốn theo vòng tròn trên, năm thành lập uốn theo vòng tròn dưới.",
       "en": "Finish the badge: club name on the top circle, founding year on the bottom circle."
      },
      {
       "vi": "Vẽ sơ đồ một pha phối hợp: các mũi tên đường chuyền thẳng và đường chạy cong của cầu thủ.",
       "en": "Draw a passing move: straight pass arrows and curved player runs."
      },
      {
       "vi": "Ghi chú tiếng Anh cho mỗi đường: pass, run, shot.",
       "en": "Label each line in English: pass, run, shot."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao điểm quả bóng đổi hướng đột ngột nên là neo góc?",
      "en": "Discuss: why should the point where the ball changes direction sharply be a corner node?"
     }
    }
   ],
   "giang": [
    [
     "Show your badge to the class.",
     "Trình bày huy hiệu trước lớp."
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
        "path",
        "đường (đối tượng đường)"
       ],
       [
        "node",
        "nút (điểm neo)"
       ],
       [
        "segment",
        "đoạn (giữa hai nút)"
       ],
       [
        "control point",
        "điểm điều khiển"
       ],
       [
        "handle",
        "tay nắm"
       ],
       [
        "corner node",
        "nút góc"
       ],
       [
        "smooth node",
        "nút trơn"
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
       "vi": "Một đoạn cong được biểu diễn bởi mấy điểm?",
       "en": "How many points define one curved segment?"
      },
      {
       "vi": "Neo góc hiển thị bằng hình gì?",
       "en": "What shape shows a corner node?"
      },
      {
       "vi": "Lệnh nào đặt chữ theo đường?",
       "en": "Which command puts text on a path?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: bốn điểm. Câu 2: hình thoi. Câu 3: Text > Put on Path.",
      "en": "Answer to question 1: four points. Question 2: a diamond. Question 3: Text > Put on Path."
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
      "vi": "Bài sau: hoàn thiện hình ảnh đồ hoạ. Về nhà hoàn thành huy hiệu và sơ đồ chiến thuật, làm đề tự luyện.",
      "en": "Next lesson: finishing graphic images. At home, finish the badge and tactics diagram and do the practice test."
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
