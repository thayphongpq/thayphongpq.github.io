/* Bài giảng song ngữ – Bài 16. Định dạng khung – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai16.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Khối p có width: 200px, padding: 20px, border: 3px: phần nhìn thấy rộng 200 + 2 × 20 + 2 × 3 = 246px; thêm margin: 10px thì chiếm 266px. strong có width: 200px vẫn chỉ rộng vừa chữ vì là phần tử nội tuyến. Mã AI ghi class=".the-cau-thu" (có dấu chấm) nên mẫu .the-cau-thu không áp dụng; sửa thành class="the-cau-thu".
   Bài cũ tin12-bai16 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai16-moi",
 "tomTat": "../tin-hoc/tin12-bai16.html",
 "tieuDe": {
  "vi": "Bài 16. Định dạng khung (khung Góc Lý Tin)",
  "en": "Lesson 16. Styling boxes (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tấm thẻ cầu thủ in sẵn (ảnh, tên, số áo) để học sinh chỉ ra phần nội dung, vùng đệm, viền, lề.",
     "en": "A printed player card (photo, name, number) so students can point out content, padding, border and margin."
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
    "vi": "Mức 3: block, inline, padding, margin, border, class, id là tiếng Anh; mô hình khung dễ minh hoạ bằng hình nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 16. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: block, inline, padding, margin, border, class and id are English; the box model is easy to show in pictures, so much can be taught in English; word list (slide 4), Worksheet 16. New classes: Level 2 – teach in Vietnamese and read properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 16; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "block",
     "am": "/blɒk/",
     "nghia": "khối (phần tử khối)",
     "cau": "A block element starts on a new line."
    },
    {
     "tu": "inline",
     "am": "/ˈɪnlaɪn/",
     "nghia": "nội tuyến",
     "cau": "strong is an inline element."
    },
    {
     "tu": "display",
     "am": "/dɪˈspleɪ/",
     "nghia": "hiển thị",
     "cau": "display: none hides the element."
    },
    {
     "tu": "content",
     "am": "/ˈkɒntent/",
     "nghia": "nội dung",
     "cau": "width sets the width of the content."
    },
    {
     "tu": "padding",
     "am": "/ˈpædɪŋ/",
     "nghia": "vùng đệm",
     "cau": "Padding is inside the border."
    },
    {
     "tu": "margin",
     "am": "/ˈmɑːdʒɪn/",
     "nghia": "lề khung",
     "cau": "Margin is outside the border."
    },
    {
     "tu": "class",
     "am": "/klɑːs/",
     "nghia": "lớp",
     "cau": "Many elements can share one class."
    },
    {
     "tu": "identifier",
     "am": "/aɪˈdentɪfaɪə/",
     "nghia": "mã định danh",
     "cau": "An id identifies only one element."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả khung",
       "en": "Describing a box"
      },
      "mau": [
       "The paragraph has 10px of padding and a 3px double border.",
       "Its margin is 20px on every side."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Padding is inside the border, whereas margin is outside it.",
       "A class can be shared, but an id belongs to one element."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc bộ chọn",
       "en": "Reading a selector"
      },
      "mau": [
       "p.note picks paragraphs in the class note.",
       "#doan1 picks the element with the id doan1."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc bốn phía (top, right, bottom, left), đọc kết quả hai chương trình và khi đọc bộ chọn.",
     "en": "Ss use English when they read the four sides (top, right, bottom, left) and program results and when they read selectors."
    }
   },
   "c4": {
    "content": {
     "vi": "Phần tử khối và nội tuyến, display; mô hình khung (nội dung, padding, border, margin); bộ chọn lớp, mã định danh, thuộc tính.",
     "en": "Block and inline elements, display; the box model (content, padding, border, margin); class, id and attribute selectors."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả khung, so sánh, đọc bộ chọn.",
     "en": "Use the frames in b) to describe boxes, compare and read selectors."
    },
    "cognition": {
     "vi": "Tính chỗ khung chiếm; chọn class hay id cho từng tình huống.",
     "en": "Work out how much room a box takes; choose class or id for each case."
    },
    "culture": {
     "vi": "16 tên màu cơ bản của CSS; trình bày bảng rõ ràng, dễ đọc.",
     "en": "The 16 basic CSS colour names; clear, readable tables."
    }
   },
   "phieu": {
    "tomTat": [
     "Block elements start on a new line and fill the width; inline elements sit in the line. display: block | inline | none.",
     "A box, from inside out: content (width, height), padding, border, margin. border-radius rounds the corners.",
     "padding and margin take 1 to 4 values, clockwise from the top: top, right, bottom, left.",
     "Class selector .name or tag.name; id selector #name; attribute selector [attr] or [attr=\"value\"]."
    ],
    "viDu": {
     "de": "A box has width 200px, padding 10px, border 3px and margin 20px. How much width does it take on the page?",
     "buoc": [
      "Step 1 – Add padding on both sides: 200 + 2 x 10 = 220px.",
      "Step 2 – Add the border on both sides: 220 + 2 x 3 = 226px.",
      "Step 3 – Add the margin on both sides: 226 + 2 x 20 = 266px."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which declaration hides an element and frees its space?",
      "chon": [
       "display: block;",
       "display: inline;",
       "display: none;",
       "border: none;"
      ],
      "dung": 2,
      "dap": "C. display: none; hides it and it takes no space."
     },
     {
      "loai": "ghep",
      "de": "Match each selector with what it picks.",
      "cap": [
       [
        ".note",
        "class note"
       ],
       [
        "#top",
        "id top"
       ],
       [
        "a[target]",
        "links with target"
       ],
       [
        "p.note",
        "p in class note"
       ]
      ],
      "dap": "1 – class note; 2 – id top; 3 – links with target; 4 – p in class note."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "width: 200px; works on strong without changing display.",
        "dung": false
       },
       {
        "en": "One element can belong to two classes.",
        "dung": true
       },
       {
        "en": "The same id may be used for many elements.",
        "dung": false
       },
       {
        "en": "margin: 10px 20px; gives 20px on the left and right.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "Write what margin: 10px 20px 30px 40px; means.",
      "dap": "Top 10px, right 20px, bottom 30px, left 40px."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English the difference between .test .more and .test.more.",
      "dap": ".test .more picks elements in class more inside an element of class test; .test.more picks elements in both classes."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 16; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt phần tử khối, nội tuyến; dùng được display.",
      "en": "Tells block from inline elements; uses display."
     },
     {
      "vi": "Định dạng được khung bằng width, padding, border, margin.",
      "en": "Styles boxes with width, padding, border and margin."
     },
     {
      "vi": "Dùng đúng bộ chọn lớp, mã định danh, thuộc tính.",
      "en": "Uses class, id and attribute selectors correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng padding, margin, top, right, bottom, left.",
      "en": "Uses padding, margin, top, right, bottom and left correctly."
     },
     {
      "vi": "So sánh bằng whereas, but.",
      "en": "Compares with whereas and but."
     }
    ],
    "exit": [
     {
      "vi": "Viết mẫu: mọi div có viền đứt xanh lam 2px, bo góc 10px.",
      "en": "Write a rule: every div has a 2px dashed blue border with 10px rounded corners."
     },
     {
      "vi": "Tô nền vàng cho lớp chu_y; gán lớp cho một đoạn văn.",
      "en": "Give the class chu_y a yellow background; put a paragraph in it."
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
     "vi": "Đặt tình huống làm thẻ cầu thủ; dự đoán width của phần tử nội tuyến.",
     "en": "Set the player-card problem; predict what width does to an inline element."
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
     "vi": "Thử ví dụ bộ chọn lớp, mã định danh; thêm padding, border, border-radius; bảng 16 tên màu.",
     "en": "Try the class and id examples; add padding, border and border-radius; the 16 colour names table."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai16.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai16.html; observation table."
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
     "vi": "Tính chiều rộng khung từ width, padding, border, margin; so sánh khối và nội tuyến; class và id.",
     "en": "Work out box width from width, padding, border and margin; compare block and inline; class and id."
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
     "vi": "Kiến thức: định dạng khung",
     "en": "Explain: the box model"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khối, nội tuyến, display, thông số khung, bộ chọn lớp, mã định danh, thuộc tính song ngữ; đọc mã mẫu.",
     "en": "State block, inline, display, box settings and class, id and attribute selectors in both languages; read sample code."
    },
    "noiDung": {
     "vi": "display; width; padding; border; margin; border-radius; .lop; #ma; [thuoc_tinh].",
     "en": "display; width; padding; border; margin; border-radius; .class; #id; [attribute]."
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
     "vi": "Phản biện mã do AI viết ghi class=\".the-cau-thu\" có dấu chấm.",
     "en": "Question AI code that writes class=\".the-cau-thu\" with a dot."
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
     "vi": "Luyện tập tính khung, chọn class hay id; làm thẻ cầu thủ; củng cố từ vựng.",
     "en": "Practise box sums and choosing class or id; make player cards; review vocabulary."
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
    "vi": "Bài 16. Định dạng khung",
    "en": "Lesson 16. Styling boxes"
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
      "vi": "Làm thẻ cầu thủ có khung, vùng đệm, bo góc cho trang đội bóng → thử khung, class, id trên trang tự học → tính kích thước khung, phân biệt khối và nội tuyến → phản biện mã do AI viết ghi dấu chấm trong thuộc tính class",
      "en": "Make player cards with borders, padding and rounded corners for the team page → try boxes, class and id on the self-study page → work out box sizes and tell block from inline → question AI code that puts a dot inside the class attribute"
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
     "Good morning, class. Every player deserves a neat card on the team page. Today we learn the CSS box: padding, border and margin, plus class and id to style one card differently.",
     "Chào cả lớp. Mỗi cầu thủ cần một thẻ gọn đẹp trên trang của đội. Hôm nay ta học khung trong CSS: vùng đệm, khung viền, lề khung, cùng class và id để định dạng riêng từng thẻ."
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
     "block",
     "/blɒk/",
     "khối (phần tử khối)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai16.html (ô thử mã HTML, CSS: bộ chọn lớp, bộ chọn mã định danh, bảng 16 tên màu). Mẫu khung p và strong trên trang chỉ là CSS, không có thẻ HTML nên không có nút Thử mã; học sinh dán vào thẻ style của một ô thử mã khác. Bài cũ (tin12-bai16) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** phần tử khối và nội tuyến, thuộc tính display; các thông số khung width, padding, border, margin, border-radius; bộ chọn lớp, mã định danh, thuộc tính.",
       "en": "**Recognise** block and inline elements and the display property; the box settings width, padding, border, margin and border-radius; class, id and attribute selectors."
      },
      {
       "vi": "**Thử, sửa khung và bộ chọn class, id trên trang tự học** và quan sát kết quả.",
       "en": "**Try and edit boxes and class and id selectors on the self-study page** and watch the result."
      },
      {
       "vi": "**Tính kích thước khung và giải thích bằng tiếng Việt và tiếng Anh** padding, margin, class, id.",
       "en": "**Work out box sizes and explain padding, margin, class and id in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá mã do AI viết**: phát hiện dấu chấm thừa trong thuộc tính class.",
       "en": "**Judge code written by AI**: spot a stray dot in the class attribute."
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
         "vi": "Tình huống thẻ cầu thủ; dự đoán",
         "en": "Player cards; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử khung, class, id trên trang tự học",
         "en": "Try boxes, class and id on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Tính kích thước khung; khối và nội tuyến",
         "en": "Work out box sizes; block and inline"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Khung và bộ chọn đặc biệt song ngữ",
         "en": "Boxes and special selectors in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã của AI",
         "en": "Fix the AI code"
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
         "vi": "Dùng công cụ Inspect (F12) của trình duyệt để xem khung của từng phần tử.",
         "en": "Use the browser's Inspect tool (F12) to see each element's box."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI giải thích một bộ chọn phức tạp, rồi tự kiểm tra trên trang.",
         "en": "Ask AI to explain a complex selector, then check it on your page."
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
         "vi": "block",
         "en": "block"
        },
        {
         "vi": "/blɒk/",
         "en": "/blɒk/"
        },
        {
         "vi": "khối (phần tử khối)",
         "en": "khối (phần tử khối)"
        }
       ],
       [
        {
         "vi": "inline",
         "en": "inline"
        },
        {
         "vi": "/ˈɪnlaɪn/",
         "en": "/ˈɪnlaɪn/"
        },
        {
         "vi": "nội tuyến",
         "en": "nội tuyến"
        }
       ],
       [
        {
         "vi": "display",
         "en": "display"
        },
        {
         "vi": "/dɪˈspleɪ/",
         "en": "/dɪˈspleɪ/"
        },
        {
         "vi": "hiển thị",
         "en": "hiển thị"
        }
       ],
       [
        {
         "vi": "content",
         "en": "content"
        },
        {
         "vi": "/ˈkɒntent/",
         "en": "/ˈkɒntent/"
        },
        {
         "vi": "nội dung",
         "en": "nội dung"
        }
       ],
       [
        {
         "vi": "padding",
         "en": "padding"
        },
        {
         "vi": "/ˈpædɪŋ/",
         "en": "/ˈpædɪŋ/"
        },
        {
         "vi": "vùng đệm",
         "en": "vùng đệm"
        }
       ],
       [
        {
         "vi": "margin",
         "en": "margin"
        },
        {
         "vi": "/ˈmɑːdʒɪn/",
         "en": "/ˈmɑːdʒɪn/"
        },
        {
         "vi": "lề khung",
         "en": "lề khung"
        }
       ],
       [
        {
         "vi": "class",
         "en": "class"
        },
        {
         "vi": "/klɑːs/",
         "en": "/klɑːs/"
        },
        {
         "vi": "lớp",
         "en": "lớp"
        }
       ],
       [
        {
         "vi": "identifier",
         "en": "identifier"
        },
        {
         "vi": "/aɪˈdentɪfaɪə/",
         "en": "/aɪˈdentɪfaɪə/"
        },
        {
         "vi": "mã định danh",
         "en": "mã định danh"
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
     "block",
     "/blɒk/",
     "khối (phần tử khối)"
    ],
    [
     "inline",
     "/ˈɪnlaɪn/",
     "nội tuyến"
    ],
    [
     "display",
     "/dɪˈspleɪ/",
     "hiển thị"
    ],
    [
     "content",
     "/ˈkɒntent/",
     "nội dung"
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
    "vi": "Tình huống: thẻ cầu thủ trên trang đội",
    "en": "Problem: player cards on the team page"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi cầu thủ có một thẻ: khung viền teal, góc bo tròn, chữ cách viền một khoảng, các thẻ cách nhau. Riêng thẻ đội trưởng có viền vàng.",
      "en": "Each player gets a card: a teal border, rounded corners, space between the text and the border, and gaps between cards. The captain's card alone has a gold border."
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
        "vi": "Thuộc tính / bộ chọn",
        "en": "Property / selector"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chữ cách viền",
         "en": "Space inside the border"
        },
        {
         "vi": "padding",
         "en": "padding"
        }
       ],
       [
        {
         "vi": "Viền, bo góc",
         "en": "Border, rounded corners"
        },
        {
         "vi": "border, border-radius",
         "en": "border. border-radius"
        }
       ],
       [
        {
         "vi": "Các thẻ cách nhau",
         "en": "Gaps between cards"
        },
        {
         "vi": "margin",
         "en": "margin"
        }
       ],
       [
        {
         "vi": "Mọi thẻ cầu thủ",
         "en": "Every player card"
        },
        {
         "vi": "class, bộ chọn .lop",
         "en": "class, the .class selector"
        }
       ],
       [
        {
         "vi": "Riêng thẻ đội trưởng",
         "en": "The captain's card only"
        },
        {
         "vi": "id, bộ chọn #ma",
         "en": "id, the #id selector"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khoảng cách từ nội dung tới đường viền khung gọi là gì?",
       "en": "What is the space between the content and the border called?"
      },
      "chon": [
       {
        "vi": "Vùng đệm (padding)",
        "en": "Padding"
       },
       {
        "vi": "Lề khung (margin)",
        "en": "Margin"
       },
       {
        "vi": "Khung viền (border)",
        "en": "Border"
       },
       {
        "vi": "Chiều rộng (width)",
        "en": "Width"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "padding nằm trong viền, margin nằm ngoài viền.",
       "en": "padding is inside the border; margin is outside it."
      }
     }
    }
   ],
   "giang": [
    [
     "Every element is a box.",
     "Mỗi phần tử là một chiếc hộp."
    ]
   ],
   "meo": "Có thể cho học sinh cầm một thẻ in sẵn và chỉ từng phần."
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
      "vi": "Mẫu strong {width: 200px; border: 1px solid red;} áp dụng cho chữ <strong>Minh</strong> trong một đoạn văn. Khung đỏ rộng bao nhiêu?",
      "en": "The rule strong {width: 200px; border: 1px solid red;} applies to <strong>Minh</strong> inside a paragraph. How wide is the red box?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Rộng 200px.",
       "en": "A. 200px wide."
      },
      {
       "vi": "B. Vừa sát chữ Minh, width bị bỏ qua.",
       "en": "B. Just wide enough for Minh; width is ignored."
      },
      {
       "vi": "C. Rộng hết trang.",
       "en": "C. The full page width."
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
   "meo": "Đáp án B: phần tử nội tuyến không nhận width, height."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử khung, class, id trên trang tự học",
    "en": "Try boxes, class and id on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định dạng khung – trang tự học Tin 12 Bài 16 (ô thử mã HTML, CSS)",
       "en": "The box model – Tin 12 Lesson 16 self-study page (HTML and CSS try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai16.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (bộ chọn lớp, mã định danh, bảng 16 tên màu).",
      "ds": [
       {
        "vi": "Ví dụ bộ chọn lớp: Thử mã này, thêm vào mẫu .test1 các khai báo padding: 10px; border: 2px solid teal; border-radius: 8px;",
        "en": "The class example: Try this code, add padding: 10px; border: 2px solid teal; border-radius: 8px; to the .test1 rule."
       },
       {
        "vi": "Ví dụ mã định danh: thêm margin: 30px; vào #doan1 rồi Xem trang, khoảng cách quanh đoạn thay đổi thế nào?",
        "en": "The id example: add margin: 30px; to #doan1 and view the page; how does the space around the paragraph change?"
       },
       {
        "vi": "Bảng 16 tên màu: đổi border: 4px solid green của table thành 4px dashed navy.",
        "en": "The 16 colour names table: change the table's border: 4px solid green to 4px dashed navy."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Padding is inside, margin is outside.",
     "Vùng đệm ở trong, lề khung ở ngoài."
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
         "vi": "padding: 10px",
         "en": "padding: 10px"
        },
        {
         "vi": "chữ lùi vào, cách viền 10px, nền phủ cả vùng đệm",
         "en": "text moves in 10px from the border; the background fills the padding"
        }
       ],
       [
        {
         "vi": "border-radius: 8px",
         "en": "border-radius: 8px"
        },
        {
         "vi": "góc viền bo tròn",
         "en": "rounded border corners"
        }
       ],
       [
        {
         "vi": "margin: 30px",
         "en": "margin: 30px"
        },
        {
         "vi": "đoạn văn cách các phần tử xung quanh xa hơn",
         "en": "more space between the paragraph and its neighbours"
        }
       ],
       [
        {
         "vi": "class=\"test1 test2\"",
         "en": "class=\"test1 test2\""
        },
        {
         "vi": "phần tử nhận cả hai mẫu",
         "en": "the element gets both rules"
        }
       ],
       [
        {
         "vi": "width trên strong",
         "en": "width on strong"
        },
        {
         "vi": "không có tác dụng (nội tuyến)",
         "en": "no effect (inline)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One element can belong to several classes.",
     "Một phần tử có thể thuộc nhiều lớp."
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
    "vi": "Tính kích thước khung",
    "en": "Working out box sizes"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "width",
        "en": "width"
       },
       {
        "vi": "padding",
        "en": "padding"
       },
       {
        "vi": "border",
        "en": "border"
       },
       {
        "vi": "Phần nhìn thấy",
        "en": "Visible box"
       }
      ],
      "hang": [
       [
        {
         "vi": "200px",
         "en": "200px"
        },
        {
         "vi": "20px",
         "en": "20px"
        },
        {
         "vi": "3px",
         "en": "3px"
        },
        {
         "vi": "200 + 2 × 20 + 2 × 3 = 246px",
         "en": "200 + 2 × 20 + 2 × 3 = 246px"
        }
       ],
       [
        {
         "vi": "300px",
         "en": "300px"
        },
        {
         "vi": "10px",
         "en": "10px"
        },
        {
         "vi": "2px",
         "en": "2px"
        },
        {
         "vi": "300 + 20 + 4 = 324px",
         "en": "300 + 20 + 4 = 324px"
        }
       ],
       [
        {
         "vi": "150px",
         "en": "150px"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "5px",
         "en": "5px"
        },
        {
         "vi": "150 + 10 = 160px",
         "en": "150 + 10 = 160px"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: mặc định width chỉ là vùng nội dung; padding và border cộng thêm hai phía, margin là khoảng trống bên ngoài. Phần tử khối bắt đầu ở dòng mới và nhận width; phần tử nội tuyến nằm trong dòng chữ và bỏ qua width, height.",
      "en": "Conclusion: by default width is only the content area; padding and border are added on both sides, and margin is empty space outside. Block elements start on a new line and accept width; inline elements sit in the text line and ignore width and height."
     }
    }
   ],
   "giang": [
    [
     "Add padding and border on both sides.",
     "Cộng vùng đệm và viền ở cả hai phía."
    ]
   ],
   "meo": "Năng lực số: bố cục rõ ràng giúp người dùng tìm thông tin nhanh."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Khung và các bộ chọn đặc biệt",
    "en": "Boxes and special selectors"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phần tử khối (h1, p, div, ul…) bắt đầu dòng mới, rộng hết khung chứa; nội tuyến (span, a, strong, img…) nằm trong dòng. display: block, inline, none.",
       "en": "Block elements (h1, p, div, ul…) start a new line and fill the container; inline ones (span, a, strong, img…) sit in the line. display: block, inline, none."
      },
      {
       "vi": "Khung từ trong ra: nội dung (width, height), vùng đệm padding, khung viền border, lề khung margin; border-radius bo góc. padding, margin ghi 1–4 giá trị theo chiều kim đồng hồ: trên, phải, dưới, trái.",
       "en": "The box, inside out: content (width, height), padding, border, margin; border-radius rounds the corners. padding and margin take 1–4 values clockwise: top, right, bottom, left."
      },
      {
       "vi": "Bộ chọn lớp .ten_lop (nhiều phần tử, class=\"…\"); mã định danh #ma (một phần tử, id=\"…\"); thuộc tính [thuoc_tinh] hoặc [thuoc_tinh=\"gia_tri\"].",
       "en": "Class selector .name (many elements, class=\"…\"); id selector #name (one element, id=\"…\"); attribute selector [attr] or [attr=\"value\"]."
      }
     ]
    }
   ],
   "giang": [
    [
     "Class for a group, id for one.",
     "class cho một nhóm, id cho một phần tử."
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
     "padding",
     "/ˈpædɪŋ/",
     "vùng đệm"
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
    "vi": "Mã mẫu: thẻ cầu thủ",
    "en": "Sample code: player cards"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> .the {width: 200px; padding: 10px 15px; border: 2px solid teal; border-radius: 10px; margin: 10px; display: inline-block;} #doi-truong {border-color: gold;} </style> <div class=\"the\" id=\"doi-truong\"><b>Minh</b> – số 10, đội trưởng</div> <div class=\"the\"><b>Huy</b> – số 1, thủ môn</div>",
      "en": "<style> .the {width: 200px; padding: 10px 15px; border: 2px solid teal; border-radius: 10px; margin: 10px; display: inline-block;} #doi-truong {border-color: gold;} </style> <div class=\"the\" id=\"doi-truong\"><b>Minh</b> – no. 10, captain</div> <div class=\"the\"><b>Huy</b> – no. 1, goalkeeper</div>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: hai thẻ bo góc nằm cạnh nhau, thẻ của Minh viền vàng.",
       "en": "Paste it into a try-it cell and view the page: two rounded cards side by side, with Minh's border in gold."
      },
      {
       "vi": "display: inline-block cho div nằm cùng dòng mà vẫn nhận width; mẫu #doi-truong có mức ưu tiên cao hơn mẫu lớp nên đổi được màu viền (học kĩ ở Bài 17).",
       "en": "display: inline-block keeps the divs on one line while accepting width; the #doi-truong rule outranks the class rule and changes the border colour (more in Lesson 17)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "An id can override a class.",
     "id có thể ghi đè định dạng của class."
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
    "vi": "Mã này của AI đúng hay sai?",
    "en": "Is this AI code right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: thẻ cầu thủ có viền teal. Chatbot viết: <style> .the-cau-thu {border: 2px solid teal; padding: 10px;} </style> <div class=\".the-cau-thu\">Minh – số 10</div>",
      "en": "Task: a player card with a teal border. A chatbot writes: <style> .the-cau-thu {border: 2px solid teal; padding: 10px;} </style> <div class=\".the-cau-thu\">Minh – số 10</div>"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao thẻ không có viền?",
       "en": "Why does the card have no border?"
      },
      "chon": [
       {
        "vi": "Trong HTML ghi class=\".the-cau-thu\" có dấu chấm nên tên lớp không khớp; dấu chấm chỉ viết trong CSS.",
        "en": "The HTML writes class=\".the-cau-thu\" with a dot, so the class name doesn't match; the dot belongs only in the CSS."
       },
       {
        "vi": "Vì div không có viền.",
        "en": "Because divs can't have borders."
       },
       {
        "vi": "Vì phải dùng id.",
        "en": "Because it must use id."
       },
       {
        "vi": "Vì thiếu margin.",
        "en": "Because margin is missing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã: không có viền. Sửa thành class=\"the-cau-thu\".",
       "en": "Paste the AI code into a try-it cell: no border. Fix it to class=\"the-cau-thu\"."
      }
     }
    }
   ],
   "giang": [
    [
     "Dots and hashes belong in CSS, not in HTML.",
     "Dấu chấm và dấu # chỉ viết trong CSS, không viết trong HTML."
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
       "vi": "Một khối có width: 300px, padding: 10px, border: 2px. Phần nhìn thấy rộng bao nhiêu?",
       "en": "A block has width: 300px, padding: 10px and border: 2px. How wide is the visible box?"
      },
      "chon": [
       {
        "vi": "324px",
        "en": "324px"
       },
       {
        "vi": "312px",
        "en": "312px"
       },
       {
        "vi": "300px",
        "en": "300px"
       },
       {
        "vi": "322px",
        "en": "322px"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "300 + 2 × 10 + 2 × 2 = 324px.",
       "en": "300 + 2 × 10 + 2 × 2 = 324px."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 16 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 16 practice test with solutions on Góc Lý Tin."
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
    "vi": "Trang thẻ cầu thủ của đội",
    "en": "The team's player card page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: làm trang cau_thu.html có ít nhất năm thẻ cầu thủ dùng chung lớp .the; thẻ đội trưởng có id riêng.",
       "en": "At home: build cau_thu.html with at least five player cards sharing the .the class; the captain's card has its own id."
      },
      {
       "vi": "Dùng bộ chọn thuộc tính a[target] để tô màu riêng các liên kết mở ở thẻ mới.",
       "en": "Use the a[target] attribute selector to colour links that open in a new tab."
      },
      {
       "vi": "Thêm các mẫu vào tệp doi_bong.css của website.",
       "en": "Add the rules to the website's doi_bong.css."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào nên dùng class, khi nào nên dùng id?",
      "en": "Discuss: when should you use class, and when id?"
     }
    }
   ],
   "giang": [
    [
     "Reuse classes; keep ids unique.",
     "Dùng lại class; giữ id là duy nhất."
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
        "block",
        "khối (phần tử khối)"
       ],
       [
        "inline",
        "nội tuyến"
       ],
       [
        "display",
        "hiển thị"
       ],
       [
        "content",
        "nội dung"
       ],
       [
        "padding",
        "vùng đệm"
       ],
       [
        "margin",
        "lề khung"
       ],
       [
        "class",
        "lớp"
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
       "vi": "Viết mẫu làm mọi phần tử lớp .the có vùng đệm 10px.",
       "en": "Write a rule giving every .the element 10px padding."
      },
      {
       "vi": "Lề khung khác vùng đệm thế nào?",
       "en": "How does margin differ from padding?"
      },
      {
       "vi": "Kể hai phần tử nội tuyến.",
       "en": "Name two inline elements."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: .the {padding: 10px;}. Câu 2: margin ở ngoài viền, trong suốt; padding ở trong viền, có màu nền. Câu 3: ví dụ span, strong, a.",
      "en": "Answer to question 1: .the {padding: 10px;}. Question 2: margin is outside the border and transparent; padding is inside and takes the background colour. Question 3: for example span, strong, a."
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
      "vi": "Bài sau: các mức ưu tiên của bộ chọn. Về nhà làm trang thẻ cầu thủ và đề tự luyện.",
      "en": "Next lesson: selector priority. At home, build the player card page and do the practice test."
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
