/* Bài giảng song ngữ – Bài 13. Bổ sung các đối tượng đồ hoạ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai13.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: hình sao/đa giác có Corners (số đỉnh, số cánh), Rounded (độ cong đỉnh), Spoke ratio, Randomized. Fill and Stroke: Shift + Ctrl + F; thẻ Fill, Stroke paint, Stroke style (nét đứt, độ dày). Phép ghép trong Path: Union Ctrl + +, Difference Ctrl + – (phần thuộc hình lớp dưới, không thuộc hình lớp trên), Intersection Ctrl + *, Exclusion Ctrl + ^, Division Ctrl + /, Cut Path Ctrl + Alt + /.
   Bài cũ tin10-bai13 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai13-moi",
 "tieuDe": {
  "vi": "Bài 13. Bổ sung các đối tượng đồ hoạ (khung Góc Lý Tin)",
  "en": "Lesson 13. Adding more graphic objects (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính cài Inkscape; tệp logo .svg của bài trước.",
     "en": "Computers with Inkscape; the .svg logo from last lesson."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên thuộc tính và lệnh Inkscape bằng tiếng Anh, các slide “Follow the steps” và Worksheet 13. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh trong menu Path.",
    "en": "Level 2: the word list (slide 3), English names of Inkscape properties and commands, the “Follow the steps” slides and Worksheet 13. Beginner classes: Level 1 – only the word list and the Path menu command names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "shape",
     "am": "/ʃeɪp/",
     "nghia": "hình",
     "cau": "Complex pictures are made of simple shapes."
    },
    {
     "tu": "radius",
     "am": "/ˈreɪdiəs/",
     "nghia": "bán kính (bo góc)",
     "cau": "Increase Rx and Ry to round the corners."
    },
    {
     "tu": "polygon",
     "am": "/ˈpɒlɪɡən/",
     "nghia": "đa giác",
     "cau": "A pentagon is a polygon with five corners."
    },
    {
     "tu": "gradient",
     "am": "/ˈɡreɪdiənt/",
     "nghia": "màu chuyển sắc",
     "cau": "A linear gradient goes from one colour to another."
    },
    {
     "tu": "opacity",
     "am": "/əʊˈpæsəti/",
     "nghia": "độ đục (không trong suốt)",
     "cau": "Lower the opacity to make the shape transparent."
    },
    {
     "tu": "union",
     "am": "/ˈjuːniən/",
     "nghia": "hợp (gộp hình)",
     "cau": "Union joins two shapes into one."
    },
    {
     "tu": "difference",
     "am": "/ˈdɪfrəns/",
     "nghia": "hiệu (trừ hình)",
     "cau": "Difference removes the top shape from the bottom one."
    },
    {
     "tu": "intersection",
     "am": "/ˌɪntəˈsekʃn/",
     "nghia": "giao",
     "cau": "Intersection keeps only the overlapping part."
    },
    {
     "tu": "path",
     "am": "/pɑːθ/",
     "nghia": "đường (path)",
     "cau": "Path operations combine shapes in Inkscape."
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
       "Select both shapes, then choose Path > Union.",
       "Set Rx and Ry to 20 to round the corners."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích kết quả",
       "en": "Explaining results"
      },
      "mau": [
       "Difference removes the top shape from the bottom shape.",
       "Intersection keeps only the part where the shapes overlap."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "This square has a gradient, but that one has a flat colour.",
       "The left square is more transparent than the right one."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách vẽ",
       "en": "Describing how you drew"
      },
      "mau": [
       "I made the cloud from four circles and used Union.",
       "I used Difference to cut a hole in the shape."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh “Follow the steps”, khi giải thích kết quả phép toán đường và khi mô tả cách vẽ logo, cây, quả bóng.",
     "en": "Students use English when they read the “Follow the steps” instructions, explain path-operation results and describe how they drew the logo, tree and ball."
    }
   },
   "c4": {
    "content": {
     "vi": "Hình cơ bản và thuộc tính (chữ nhật, elip, đa giác, sao, xoắn, hộp 3D); tô màu, viền, chuyển sắc, độ trong suốt; phép toán đường: hợp, hiệu, giao, loại trừ, chia, cắt.",
     "en": "Basic shapes and properties (rectangle, ellipse, polygon, star, spiral, 3D box); fill, stroke, gradients, opacity; path operations: union, difference, intersection, exclusion, division, cut path."
    },
    "communication": {
     "vi": "Hướng dẫn thao tác, giải thích kết quả, so sánh, mô tả cách vẽ.",
     "en": "Give instructions, explain results, compare, describe how you drew."
    },
    "cognition": {
     "vi": "Phân tích hình phức tạp thành hình đơn giản; chọn phép toán phù hợp.",
     "en": "Break complex pictures into simple shapes; choose the right operation."
    },
    "culture": {
     "vi": "Sáng tạo logo, hình minh hoạ; dùng công cụ AI tạo ảnh có trách nhiệm, tôn trọng bản quyền.",
     "en": "Create logos and illustrations; use AI image tools responsibly and respect copyright."
    }
   },
   "phieu": {
    "tomTat": [
     "Each shape tool has properties on the tool controls bar: W, H, Rx, Ry for rectangles; Rx, Ry, Start, End for ellipses; corners and spoke ratio for polygons and stars.",
     "Fill is the colour inside a shape; stroke is its outline. The Fill and Stroke dialog (Ctrl+Shift+F) sets flat colours, gradients, patterns, stroke width and dashes.",
     "Opacity and blur make shapes transparent or soft; the Dropper copies a colour.",
     "Path operations combine shapes: Union, Difference, Intersection, Exclusion, Division, Cut Path.",
     "Complex pictures (clouds, logos, trees) are built from simple shapes and path operations."
    ],
    "viDu": {
     "de": "Draw a cloud in Inkscape.",
     "buoc": [
      "Step 1 – Draw four circles of different sizes that overlap.",
      "Step 2 – Select all four circles (Ctrl+A).",
      "Step 3 – Choose Path > Union; fill the cloud light blue and remove the stroke."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which path operation keeps only the part where two shapes overlap?",
      "chon": [
       "Union",
       "Difference",
       "Intersection",
       "Division"
      ],
      "dung": 2,
      "dap": "C. Intersection."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "gradient",
        "màu chuyển sắc"
       ],
       [
        "opacity",
        "độ đục"
       ],
       [
        "polygon",
        "đa giác"
       ],
       [
        "union",
        "hợp (gộp hình)"
       ]
      ],
      "dap": "1 – màu chuyển sắc; 2 – độ đục; 3 – đa giác; 4 – hợp."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Rx and Ry round the corners of a rectangle.",
        "dung": true
       },
       {
        "en": "Difference removes the bottom shape from the top shape.",
        "dung": false
       },
       {
        "en": "A radial gradient spreads out from a centre point.",
        "dung": true
       },
       {
        "en": "Path operations work with only one object selected.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Open the Fill and ______ dialog with Ctrl+Shift+F. Use Path > ______ to join shapes into one.",
      "dap": "Stroke; Union."
     },
     {
      "loai": "giaiThich",
      "de": "How can you draw a crescent moon with two circles? Write two English sentences.",
      "dap": "Example: Draw two circles that overlap and put the smaller one on top. Select both and choose Path > Difference."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 13 (Bổ sung các đối tượng đồ hoạ)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Điều chỉnh được thuộc tính hình cơ bản.",
      "en": "Adjusts the properties of basic shapes."
     },
     {
      "vi": "Tô màu, chuyển sắc, viền, độ trong suốt bằng hộp thoại Fill and Stroke.",
      "en": "Uses the Fill and Stroke dialog for colours, gradients, strokes and opacity."
     },
     {
      "vi": "Dùng được phép toán đường để tạo hình phức tạp.",
      "en": "Uses path operations to make complex shapes."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: gradient, opacity, union, difference, intersection.",
      "en": "Uses the key words correctly: gradient, opacity, union, difference, intersection."
     },
     {
      "vi": "Mô tả cách vẽ một hình bằng hai, ba câu tiếng Anh.",
      "en": "Describes how they drew a picture in two or three English sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết tên phép toán đường dùng để vẽ đám mây.",
      "en": "Write the path operation used to draw a cloud."
     },
     {
      "vi": "Nêu sự khác nhau giữa fill và stroke.",
      "en": "Give the difference between fill and stroke."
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
     "vi": "Đặt tình huống hoàn thiện logo; dự đoán hình nào bị khoét trong phép hiệu.",
     "en": "Set the logo task; predict which shape gets cut in Difference."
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
     "vi": "Vẽ sao vô địch đổi Corners, Rounded; tô nền màu chuyển; thử sáu phép ghép trên hình vuông và hình tròn.",
     "en": "Draw a star and change Corners and Rounded; give the background a gradient; try the six operations on a square and a circle."
    },
    "noiDung": {
     "vi": "Inkscape; trang tin-hoc/tin10-bai13.html.",
     "en": "Inkscape; page tin-hoc/tin10-bai13.html."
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
     "vi": "Lập bảng kết quả từng phép ghép; rút ra quy tắc lớp dưới, lớp trên.",
     "en": "Tabulate each operation's result; draw the lower/upper layer rule."
    },
    "noiDung": {
     "vi": "Bảng phép ghép.",
     "en": "Operations table."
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
     "vi": "Kiến thức: thuộc tính, màu và phép ghép đối tượng đồ hoạ",
     "en": "Explain: shape properties, colours and combining"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu thuộc tính, ba thẻ của Fill and Stroke, sáu phép ghép.",
     "en": "State the properties, the three Fill and Stroke tabs and the six operations."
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
     "vi": "Phản biện hướng dẫn AI đặt hình khoét ở lớp dưới.",
     "en": "Question AI steps that put the cutting shape underneath."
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
     "vi": "Luyện tập; vẽ áo đấu bằng phép ghép; củng cố từ vựng.",
     "en": "Practise; draw a shirt by combining shapes; review vocabulary."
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
    "vi": "Bài 13. Bổ sung các đối tượng đồ hoạ",
    "en": "Lesson 13. Adding more graphic objects"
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
      "vi": "Hoàn thiện logo CLB bóng đá: ngôi sao vô địch, nền màu chuyển như sân cỏ, khoét lỗ trên tấm bảng → làm theo trang tự học với thuộc tính hình, hộp thoại Fill and Stroke, bảng chọn Path → rút ra quy tắc thứ tự lớp trong các phép ghép → phản biện hướng dẫn của AI đặt sai lớp khi dùng phép hiệu",
      "en": "Finish the football club logo: a champion's star, a gradient pitch background, a hole cut in a board → follow the self-study page with shape properties, the Fill and Stroke dialog and the Path menu → draw the layer-order rule for combining shapes → question AI steps that put the layers the wrong way for Difference"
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
     "Good morning, class. Last lesson we drew a simple badge. Today we make it look professional: a star, a grass-coloured gradient and shapes cut out of other shapes.",
     "Chào cả lớp. Bài trước ta vẽ một huy hiệu đơn giản. Hôm nay ta làm nó chuyên nghiệp hơn: ngôi sao, nền màu chuyển như sân cỏ và hình được khoét từ hình khác."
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
     "shape",
     "/ʃeɪp/",
     "hình"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin10-bai13.html (thuộc tính đối tượng hình khối, hộp thoại Fill and Stroke, phép ghép trong bảng chọn Path). Trang ghi: bản Inkscape 1.2 trở đi không còn nút cây bút chỉnh màu chuyển; bảng màu chuyển hiện ngay trong hộp thoại, hoặc dùng công cụ Gradient (phím G). Bài cũ (tin10-bai13) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng được** lệnh tạo, điều chỉnh thuộc tính các đối tượng đồ hoạ đơn giản.",
       "en": "**Use** commands to create shapes and adjust their properties."
      },
      {
       "vi": "**Thực hiện được** các phép ghép đối tượng: hợp, hiệu, giao, hiệu đối xứng, chia, cắt.",
       "en": "**Carry out** the combine operations: union, difference, intersection, exclusion, division, cut."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vai trò của thứ tự lớp trong phép hiệu.",
       "en": "**Explain in Vietnamese and in English** why layer order matters in Difference."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện bước đặt lớp sai.",
       "en": "**Judge AI instructions**: spot a wrong layer step."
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
         "vi": "Tình huống hoàn thiện logo CLB; dự đoán",
         "en": "Finishing the club logo; predict"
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
         "vi": "Lập bảng kết quả các phép ghép",
         "en": "Tabulate the combine results"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thuộc tính, màu, phép ghép song ngữ",
         "en": "Properties, colours and combining in two languages"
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
         "vi": "shape",
         "en": "shape"
        },
        {
         "vi": "/ʃeɪp/",
         "en": "/ʃeɪp/"
        },
        {
         "vi": "hình",
         "en": "hình"
        }
       ],
       [
        {
         "vi": "radius",
         "en": "radius"
        },
        {
         "vi": "/ˈreɪdiəs/",
         "en": "/ˈreɪdiəs/"
        },
        {
         "vi": "bán kính (bo góc)",
         "en": "bán kính (bo góc)"
        }
       ],
       [
        {
         "vi": "polygon",
         "en": "polygon"
        },
        {
         "vi": "/ˈpɒlɪɡən/",
         "en": "/ˈpɒlɪɡən/"
        },
        {
         "vi": "đa giác",
         "en": "đa giác"
        }
       ],
       [
        {
         "vi": "gradient",
         "en": "gradient"
        },
        {
         "vi": "/ˈɡreɪdiənt/",
         "en": "/ˈɡreɪdiənt/"
        },
        {
         "vi": "màu chuyển sắc",
         "en": "màu chuyển sắc"
        }
       ],
       [
        {
         "vi": "opacity",
         "en": "opacity"
        },
        {
         "vi": "/əʊˈpæsəti/",
         "en": "/əʊˈpæsəti/"
        },
        {
         "vi": "độ đục (không trong suốt)",
         "en": "độ đục (không trong suốt)"
        }
       ],
       [
        {
         "vi": "union",
         "en": "union"
        },
        {
         "vi": "/ˈjuːniən/",
         "en": "/ˈjuːniən/"
        },
        {
         "vi": "hợp (gộp hình)",
         "en": "hợp (gộp hình)"
        }
       ],
       [
        {
         "vi": "difference",
         "en": "difference"
        },
        {
         "vi": "/ˈdɪfrəns/",
         "en": "/ˈdɪfrəns/"
        },
        {
         "vi": "hiệu (trừ hình)",
         "en": "hiệu (trừ hình)"
        }
       ],
       [
        {
         "vi": "intersection",
         "en": "intersection"
        },
        {
         "vi": "/ˌɪntəˈsekʃn/",
         "en": "/ˌɪntəˈsekʃn/"
        },
        {
         "vi": "giao",
         "en": "giao"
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
     "shape",
     "/ʃeɪp/",
     "hình"
    ],
    [
     "radius",
     "/ˈreɪdiəs/",
     "bán kính (bo góc)"
    ],
    [
     "polygon",
     "/ˈpɒlɪɡən/",
     "đa giác"
    ],
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "màu chuyển sắc"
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
    "vi": "Tình huống: hoàn thiện logo CLB",
    "en": "Problem: finishing the club logo"
   },
   "khoi": [
    {
     "p": {
      "vi": "Logo của CLB cần thêm ba chi tiết: một ngôi sao vô địch bo tròn đầu cánh, nền chuyển màu từ xanh đậm sang xanh nhạt như sân cỏ, và một lỗ tròn khoét trên tấm bảng tên để lộ quả bóng phía sau.",
      "en": "The club logo needs three more details: a champion's star with rounded tips, a background fading from dark to light green like a pitch, and a round hole cut in the name board to show the ball behind."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn đầu cánh sao cong lại, em đổi thuộc tính nào?",
       "en": "Which property rounds the star's tips?"
      },
      "chon": [
       {
        "vi": "Rounded.",
        "en": "Rounded."
       },
       {
        "vi": "Corners.",
        "en": "Corners."
       },
       {
        "vi": "Randomized.",
        "en": "Randomized."
       },
       {
        "vi": "W, H.",
        "en": "W, H."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Corners là số cánh, Randomized làm méo hình ngẫu nhiên.",
       "en": "Corners is the number of points; Randomized distorts the shape."
      }
     }
    }
   ],
   "giang": [
    [
     "Complex shapes start as simple ones.",
     "Hình phức tạp bắt đầu từ hình đơn giản."
    ]
   ],
   "meo": "Mở tệp logo của bài trước."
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
      "vi": "Đặt hình vuông (tấm bảng) ở lớp dưới, hình tròn ở lớp trên, chọn cả hai rồi dùng phép hiệu (Difference). Kết quả là gì?",
      "en": "Put a square (the board) below and a circle on top, select both and use Difference. What do you get?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Hình vuông bị khoét một lỗ tròn.",
       "en": "A. The square with a round hole."
      },
      {
       "vi": "B. Hình tròn bị khoét một lỗ vuông.",
       "en": "B. The circle with a square hole."
      },
      {
       "vi": "C. Chỉ còn phần chung của hai hình.",
       "en": "C. Only the shared part."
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
       "vi": "Bổ sung các đối tượng đồ hoạ – trang tự học Tin 10 Bài 13",
       "en": "More graphic objects – Tin 10 Lesson 13 self-study page"
      },
      "url": "../tin-hoc/tin10-bai13.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng thuộc tính và phép ghép, ghi chú giao diện Inkscape mới, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (thuộc tính hình khối), mục 2 (Fill and Stroke, ghi chú màu chuyển trên bản mới), mục 3 (bảng phép ghép trong Path).",
      "ds": [
       {
        "vi": "Vẽ ngôi sao bằng công cụ hình sao, đặt Corners = 5, tăng Rounded để bo đầu cánh.",
        "en": "Draw a star with the star tool, set Corners = 5 and raise Rounded to round the tips."
       },
       {
        "vi": "Chọn nền, mở Fill and Stroke (Shift + Ctrl + F), chọn kiểu tô màu chuyển, đặt hai điểm màu xanh đậm và xanh nhạt.",
        "en": "Select the background, open Fill and Stroke (Shift + Ctrl + F), choose a linear gradient with dark and light green stops."
       },
       {
        "vi": "Vẽ hình vuông rồi hình tròn đè lên, nhân bản sáu lần, thử lần lượt Union, Difference, Intersection, Exclusion, Division, Cut Path trong bảng chọn Path.",
        "en": "Draw a square then a circle on top, duplicate six times and try Union, Difference, Intersection, Exclusion, Division and Cut Path from the Path menu."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Duplicate first, then experiment.",
     "Nhân bản trước rồi thử."
    ]
   ],
   "lenh": [
    [
     "Predict each result before you click.",
     "Dự đoán kết quả trước khi bấm."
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
         "vi": "Tăng Rounded của sao",
         "en": "Raise the star's Rounded"
        },
        {
         "vi": "đầu cánh cong dần",
         "en": "tips become rounder"
        }
       ],
       [
        {
         "vi": "Kiểu tô màu chuyển trên nền",
         "en": "Linear gradient on the background"
        },
        {
         "vi": "màu chuyển dần từ xanh đậm sang nhạt",
         "en": "colour fades dark to light green"
        }
       ],
       [
        {
         "vi": "Difference: vuông dưới, tròn trên",
         "en": "Difference: square below, circle on top"
        },
        {
         "vi": "hình vuông có lỗ tròn",
         "en": "a square with a round hole"
        }
       ],
       [
        {
         "vi": "Intersection",
         "en": "Intersection"
        },
        {
         "vi": "chỉ còn phần chung",
         "en": "only the shared part"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Write what you see, not what you expected.",
     "Ghi điều em thấy, không phải điều em mong."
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
    "vi": "Sáu phép ghép trong bảng chọn Path",
    "en": "Six operations in the Path menu"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phép ghép",
        "en": "Operation"
       },
       {
        "vi": "Phím tắt",
        "en": "Shortcut"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hợp (Union)",
         "en": "Union"
        },
        {
         "vi": "Ctrl + +",
         "en": "Ctrl + +"
        },
        {
         "vi": "mọi phần thuộc một trong các hình",
         "en": "everything in any shape"
        }
       ],
       [
        {
         "vi": "Hiệu (Difference)",
         "en": "Difference"
        },
        {
         "vi": "Ctrl + –",
         "en": "Ctrl + –"
        },
        {
         "vi": "phần lớp dưới không thuộc lớp trên",
         "en": "lower shape minus upper shape"
        }
       ],
       [
        {
         "vi": "Giao (Intersection)",
         "en": "Intersection"
        },
        {
         "vi": "Ctrl + *",
         "en": "Ctrl + *"
        },
        {
         "vi": "phần thuộc cả hai hình",
         "en": "the shared part"
        }
       ],
       [
        {
         "vi": "Hiệu đối xứng (Exclusion)",
         "en": "Exclusion"
        },
        {
         "vi": "Ctrl + ^",
         "en": "Ctrl + ^"
        },
        {
         "vi": "các hình trừ phần giao",
         "en": "both shapes minus the overlap"
        }
       ],
       [
        {
         "vi": "Chia (Division)",
         "en": "Division"
        },
        {
         "vi": "Ctrl + /",
         "en": "Ctrl + /"
        },
        {
         "vi": "lớp dưới bị chia bởi đường nét lớp trên",
         "en": "lower shape split by the upper outline"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Quy tắc: với phép hiệu, chia, cắt, hình lớp dưới là hình bị khoét, bị chia, bị cắt; hình lớp trên là hình dùng để khoét, chia, cắt. Phép cắt (Cut Path, Ctrl + Alt + /) cho các hình mới không có màu.",
      "en": "Rule: for Difference, Division and Cut Path, the lower shape is the one cut; the upper shape does the cutting. Cut Path (Ctrl + Alt + /) leaves new pieces with no colour."
     }
    }
   ],
   "giang": [
    [
     "The top shape is the cutter.",
     "Hình lớp trên là dao cắt."
    ]
   ],
   "meo": "Năng lực số: sáng tạo sản phẩm đồ hoạ có kế hoạch."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thuộc tính, màu và phép ghép",
    "en": "Properties, colours and combining"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thuộc tính hình: hình chữ nhật W, H, Rx, Ry (bo góc); hình tròn, elip Rx, Ry, Start, End; sao, đa giác Corners, Rounded, Spoke ratio, Randomized. Đổi trên thanh điều khiển thuộc tính.",
       "en": "Shape properties: rectangle W, H, Rx, Ry (rounded corners); circle and ellipse Rx, Ry, Start, End; star and polygon Corners, Rounded, Spoke ratio, Randomized. Change them on the tool control bar."
      },
      {
       "vi": "Hộp thoại Fill and Stroke có thẻ Fill (màu tô), Stroke paint (màu vẽ), Stroke style (kiểu nét, độ dày). Kiểu tô: không màu, đồng nhất, màu chuyển, màu chuyển từ tâm, hoa văn. Opacity là độ trong suốt.",
       "en": "Fill and Stroke has Fill, Stroke paint and Stroke style (dash, width). Paint types: none, flat, linear gradient, radial gradient, pattern. Opacity sets transparency."
      },
      {
       "vi": "Hình phức tạp có được bằng cách ghép hình đơn giản bằng các lệnh trong bảng chọn Path.",
       "en": "Complex shapes come from combining simple ones with Path menu commands."
      }
     ]
    }
   ],
   "giang": [
    [
     "Union joins; difference cuts.",
     "Hợp để ghép, hiệu để khoét."
    ]
   ],
   "lenh": [
    [
     "Say union, difference and intersection in English.",
     "Nói hợp, hiệu, giao bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "màu chuyển"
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
    "vi": "Ví dụ: vẽ áo đấu từ hình đơn giản",
    "en": "Example: a shirt from simple shapes"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ một hình chữ nhật làm thân áo và hai hình chữ nhật nhỏ xoay nghiêng làm tay áo.",
       "en": "Draw a rectangle for the body and two small tilted rectangles for the sleeves."
      },
      {
       "vi": "Chọn cả ba, Path > Union để được một hình áo duy nhất.",
       "en": "Select all three, Path > Union to get one shirt shape."
      },
      {
       "vi": "Vẽ hình tròn ở mép trên (lớp trên), chọn áo và hình tròn, Path > Difference để khoét cổ áo.",
       "en": "Draw a circle at the top edge (upper layer), select shirt and circle, Path > Difference to cut the collar."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thêm số áo bằng công cụ chữ, tô màu đội rồi lưu .svg.",
      "en": "Add the shirt number with the text tool, colour it and save as .svg."
     }
    }
   ],
   "giang": [
    [
     "Join first, then cut.",
     "Ghép trước, khoét sau."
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
      "vi": "Câu hỏi: khoét lỗ tròn trên tấm bảng tên thế nào? Chatbot hướng dẫn: Vẽ hình tròn trước, rồi vẽ tấm bảng đè lên trên; chọn cả hai và bấm Path > Difference, tấm bảng sẽ có lỗ tròn.",
      "en": "Question: how do I cut a round hole in the name board? The chatbot says: Draw the circle first, then the board on top; select both and press Path > Difference; the board will have a round hole."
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
        "vi": "Phép hiệu lấy hình lớp dưới trừ hình lớp trên; tấm bảng phải ở lớp dưới, hình tròn ở lớp trên.",
        "en": "Difference takes the lower shape minus the upper one; the board must be below and the circle on top."
       },
       {
        "vi": "Đúng, thứ tự không quan trọng.",
        "en": "It's right; order doesn't matter."
       },
       {
        "vi": "Phải dùng Union.",
        "en": "You must use Union."
       },
       {
        "vi": "Phải dùng Ctrl + S.",
        "en": "You must press Ctrl + S."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử cả hai cách trên máy, đối chiếu bảng phép ghép trên trang tự học.",
       "en": "Try both ways and check the operations table on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the steps on the computer.",
     "Thử các bước trên máy."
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
       "vi": "Muốn viền khung thành là nét đứt, em chọn thẻ nào trong Fill and Stroke?",
       "en": "To make the goal frame's outline dashed, which Fill and Stroke tab do you use?"
      },
      "chon": [
       {
        "vi": "Stroke style.",
        "en": "Stroke style."
       },
       {
        "vi": "Fill.",
        "en": "Fill."
       },
       {
        "vi": "Stroke paint.",
        "en": "Stroke paint."
       },
       {
        "vi": "Cả Fill và Stroke paint.",
        "en": "Fill and Stroke paint."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Stroke style chỉnh kiểu nét và độ dày.",
       "en": "Stroke style sets the dash and width."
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
    "vi": "Bộ biểu tượng cho CLB",
    "en": "An icon set for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ áo đấu có cổ khoét bằng Union và Difference, tô màu chuyển theo màu đội.",
       "en": "Draw a shirt with a collar using Union and Difference and a team-colour gradient."
      },
      {
       "vi": "Vẽ cúp vô địch từ elip, hình chữ nhật và hình sao, dùng phép hợp.",
       "en": "Draw a trophy from an ellipse, rectangles and a star with Union."
      },
      {
       "vi": "Ghi tên tiếng Anh của mỗi phép ghép đã dùng.",
       "en": "Write the English name of each operation used."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào nên dùng Division thay cho Difference?",
      "en": "Discuss: when should you use Division instead of Difference?"
     }
    }
   ],
   "giang": [
    [
     "Plan the layers before you combine.",
     "Lên kế hoạch lớp trước khi ghép."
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
        "shape",
        "hình"
       ],
       [
        "radius",
        "bán kính (bo góc)"
       ],
       [
        "polygon",
        "đa giác"
       ],
       [
        "gradient",
        "màu chuyển sắc"
       ],
       [
        "opacity",
        "độ đục (không trong suốt)"
       ],
       [
        "union",
        "hợp (gộp hình)"
       ],
       [
        "difference",
        "hiệu (trừ hình)"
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
       "vi": "Kể ba thẻ của hộp thoại Fill and Stroke.",
       "en": "Name the three Fill and Stroke tabs."
      },
      {
       "vi": "Trong phép hiệu, hình nào bị khoét?",
       "en": "In Difference, which shape gets cut?"
      },
      {
       "vi": "Phím tắt của phép hợp là gì?",
       "en": "What is the Union shortcut?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: hình ở lớp dưới. Câu 3: Ctrl + +.",
      "en": "Answer to question 2: the lower shape. Question 3: Ctrl + +."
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
      "vi": "Bài sau: làm việc với đối tượng đường và văn bản. Về nhà hoàn thành bộ biểu tượng CLB và làm đề tự luyện.",
      "en": "Next lesson: working with paths and text. At home, finish the club icon set and do the practice test."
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
