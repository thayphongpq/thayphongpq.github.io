/* Bài giảng song ngữ – Bài 25. Phần mềm chỉnh sửa ảnh – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai25.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: ảnh bitmap là tập hợp điểm ảnh; độ phân giải là số điểm ảnh trên một inch (dpi, ppi), ảnh in thường ít nhất 300 dpi; megapixel là một triệu điểm ảnh, 2560 × 1920 ≈ 5 megapixel; kích thước in = điểm ảnh ÷ dpi; GIMP lưu tệp riêng xcf, mở được bmp, jpeg, png.
   Bài cũ tin11-bai25 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai25-moi",
 "tomTat": "../tin-hoc/tin11-bai25.html",
 "tieuDe": {
  "vi": "Bài 25. Phần mềm chỉnh sửa ảnh (khung Góc Lý Tin)",
  "en": "Lesson 25. Photo editing software (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có GIMP và Python; ảnh mẫu bị nghiêng.",
     "en": "Computers with GIMP and Python; a tilted sample photo."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 25. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS giải thích phép tính dpi bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 25. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss explain dpi calculations in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 25 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "pixel",
     "am": "/ˈpɪksl/",
     "nghia": "điểm ảnh",
     "cau": "A bitmap image is made of pixels."
    },
    {
     "tu": "resolution",
     "am": "/ˌrezəˈluːʃn/",
     "nghia": "độ phân giải",
     "cau": "Photos for printing need a resolution of 300 dpi."
    },
    {
     "tu": "crop",
     "am": "/krɒp/",
     "nghia": "cắt (ảnh)",
     "cau": "Crop the photo to keep only the houses."
    },
    {
     "tu": "rotate",
     "am": "/rəʊˈteɪt/",
     "nghia": "xoay",
     "cau": "Rotate the photo so the street is straight."
    },
    {
     "tu": "zoom in",
     "am": "/zuːm ɪn/",
     "nghia": "phóng to (khi xem)",
     "cau": "Zoom in to see the details."
    },
    {
     "tu": "scale",
     "am": "/skeɪl/",
     "nghia": "thay đổi kích thước theo tỉ lệ",
     "cau": "Use Scale Image to change the size."
    },
    {
     "tu": "export",
     "am": "/ɪkˈspɔːt/",
     "nghia": "xuất ra (tệp)",
     "cau": "Export the image as a JPG file."
    },
    {
     "tu": "layer",
     "am": "/ˈleɪə(r)/",
     "nghia": "lớp (ảnh)",
     "cau": "An xcf file can store many layers."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Tính toán",
       "en": "Calculating"
      },
      "mau": [
       "The print size is the number of pixels divided by the resolution.",
       "3000 divided by 300 is 10, so the photo is 10 inches wide."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thao tác",
       "en": "Describing actions"
      },
      "mau": [
       "I chose the Crop tool and dragged a frame around the houses.",
       "Then I pressed Enter to crop."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "The higher the resolution, the smaller the printed photo.",
       "This photo is sharper because it has more pixels."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên công cụ Zoom, Crop, Rotate, Scale Image, Export As và khi đọc kết quả hai chương trình trên trang.",
     "en": "Ss use English when they read the tool names Zoom, Crop, Rotate, Scale Image and Export As and the output of the two programs on the page."
    }
   },
   "c4": {
    "content": {
     "vi": "Ảnh số, điểm ảnh, độ phân giải (dpi), megapixel; phần mềm GIMP, giao diện, tệp xcf; phóng to, thu nhỏ, thay đổi kích thước và độ phân giải, xoay, cắt, xuất tệp jpg.",
     "en": "Digital images, pixels, resolution (dpi) and megapixels; GIMP, its interface and xcf files; zooming, scaling, changing resolution, rotating, cropping and exporting to jpg."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để tính toán, mô tả thao tác, so sánh.",
     "en": "Use the frames in b) to calculate, describe actions and compare."
    },
    "cognition": {
     "vi": "Tính kích thước in từ số điểm ảnh và dpi; suy luận khi đổi độ phân giải thì số điểm ảnh không đổi; chọn bố cục khi cắt ảnh.",
     "en": "Calculate print size from pixels and dpi; reason that changing resolution keeps the pixel count; choose a good composition when cropping."
    },
    "culture": {
     "vi": "Ảnh kỉ yếu lớp, cảnh phố phường; trung thực khi chỉnh sửa ảnh, tôn trọng quyền hình ảnh.",
     "en": "Class yearbook photos and street scenes; honesty when editing photos and respect for people's image rights."
    }
   },
   "phieu": {
    "tomTat": [
     "A bitmap image is a set of pixels; each pixel has a position and a colour value.",
     "Resolution is usually given in dots (pixels) per inch; print size = number of pixels ÷ resolution.",
     "GIMP is a free, open-source bitmap editor; its own file type is xcf, which keeps layers.",
     "Basic tools: Zoom, Scale Image (size and resolution), Rotate (Shift+R), Crop (Shift+C, then Enter); File → Export As… makes a jpg or png."
    ],
    "viDu": {
     "de": "A photo has 1200 × 1800 pixels. How big is it printed at 400 dpi?",
     "buoc": [
      "Step 1 – Print size = pixels ÷ resolution.",
      "Step 2 – Width: 1200 ÷ 400 = 3 inches; height: 1800 ÷ 400 = 4.5 inches.",
      "Step 3 – The print is about 3 × 4.5 inches; at 300 dpi it would be 4 × 6 inches."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which software should you use to fix a dark photo?",
      "chon": [
       "GIMP",
       "Inkscape",
       "PowerPoint",
       "HeidiSQL"
      ],
      "dung": 0,
      "dap": "A. GIMP, a bitmap image editor."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "pixel",
        "điểm ảnh"
       ],
       [
        "crop",
        "cắt ảnh"
       ],
       [
        "rotate",
        "xoay"
       ],
       [
        "resolution",
        "độ phân giải"
       ]
      ],
      "dap": "1 – điểm ảnh; 2 – cắt ảnh; 3 – xoay; 4 – độ phân giải."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Changing the resolution in Scale Image keeps the number of pixels.",
        "dung": true
       },
       {
        "en": "Save in GIMP creates a jpg file.",
        "dung": false
       },
       {
        "en": "A 2560 × 1920 photo has about 5 megapixels.",
        "dung": true
       },
       {
        "en": "The higher the dpi, the larger the printed photo.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A photo has 3000 × 2000 pixels. What is its print size at 150 dpi?",
      "dap": "3000 ÷ 150 = 20 inches; 2000 ÷ 150 ≈ 13.33 inches."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a 600 × 600 photo printed at 100 dpi is twice as wide as at 200 dpi.",
      "dap": "Print size = pixels ÷ dpi: 600 ÷ 100 = 6 inches and 600 ÷ 200 = 3 inches, so each side is twice as long (four times the area)."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 25, trang 116–121; hướng dẫn chính thức GIMP (docs.gimp.org)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính được kích thước in, số điểm ảnh, megapixel.",
      "en": "Calculates print size, pixel counts and megapixels."
     },
     {
      "vi": "Phóng to, thu nhỏ, thay đổi kích thước và độ phân giải ảnh trong GIMP.",
      "en": "Zooms, scales and changes the resolution of an image in GIMP."
     },
     {
      "vi": "Xoay, cắt ảnh và xuất được tệp jpg.",
      "en": "Rotates and crops a photo and exports a jpg file."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng divided by, the higher… the smaller khi tính toán, so sánh.",
      "en": "Uses divided by and the higher… the smaller to calculate and compare."
     },
     {
      "vi": "Dùng đúng pixel, resolution, crop, rotate, export.",
      "en": "Uses pixel, resolution, crop, rotate and export correctly."
     }
    ],
    "exit": [
     {
      "vi": "Ảnh 2400 × 1800 điểm ảnh in ở 300 dpi có kích thước bao nhiêu inch?",
      "en": "What is the print size of a 2400 × 1800 photo at 300 dpi?"
     },
     {
      "vi": "Lệnh nào tạo tệp jpg trong GIMP?",
      "en": "Which command makes a jpg file in GIMP?"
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
     "vi": "Đặt tình huống; học sinh dự đoán.",
     "en": "Set the problem; students predict."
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
     "vi": "Làm các bước trên trang tự học, ghi bảng nhận xét.",
     "en": "Follow the steps on the self-study page and fill in the observation table."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin11-bai25.html.",
     "en": "Page tin-hoc/tin11-bai25.html."
    },
    "sanPham": {
     "vi": "Bảng nhận xét.",
     "en": "An observation table."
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
     "vi": "Phân tích, so sánh kết quả, rút ra kết luận.",
     "en": "Analyse and compare results and draw conclusions."
    },
    "noiDung": {
     "vi": "Bảng phân tích.",
     "en": "Analysis table."
    },
    "sanPham": {
     "vi": "Kết luận của nhóm.",
     "en": "The group's conclusion."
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
     "vi": "Kiến thức: phần mềm chỉnh sửa ảnh",
     "en": "Explain: photo editing software"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu kiến thức trọng tâm bằng tiếng Việt và tiếng Anh.",
     "en": "State the key ideas in Vietnamese and English."
    },
    "noiDung": {
     "vi": "Khung ghi nhớ.",
     "en": "Summary box."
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
     "vi": "Phản biện câu trả lời của AI, đối chiếu trang tự học.",
     "en": "Question the AI answer against the self-study page."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI.",
     "en": "The AI answer."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, câu trả lời đúng.",
     "en": "The error named and the right answer."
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
     "vi": "Luyện tập, vận dụng; củng cố từ vựng.",
     "en": "Practise and apply; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Sản phẩm vận dụng, phiếu ra lớp.",
     "en": "An applied product and exit tickets."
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
    "vi": "Chủ đề 7. Phần mềm chỉnh sửa ảnh và làm video",
    "en": "Topic 7. Photo editing and video software"
   },
   "tieu": {
    "vi": "Bài 25. Phần mềm chỉnh sửa ảnh",
    "en": "Lesson 25. Photo editing software"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Ảnh đội bóng chụp bị nghiêng, thừa nhiều khán đài, cần in khổ lớn treo ở phòng truyền thống → làm theo trang tự học: điểm ảnh, độ phân giải, megapixel, chương trình tính kích thước in (Python), giao diện GIMP, xoay, cắt, đổi kích thước, xuất tệp → phản biện câu trả lời của AI rằng tăng dpi làm ảnh có nhiều điểm ảnh hơn",
      "en": "The team photo is tilted, full of empty stands, and must be printed large for the trophy room → follow the self-study page: pixels, resolution, megapixels, a print-size program (Python), the GIMP interface, rotate, crop, scale, export → question an AI saying a higher dpi adds pixels"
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
     "Good morning, class. A great team photo can be ruined by a tilted horizon. Today we learn to straighten, crop and prepare photos with GIMP.",
     "Chào cả lớp. Ảnh đội bóng đẹp có thể hỏng chỉ vì đường chân trời bị nghiêng. Hôm nay ta học cách xoay thẳng, cắt và chuẩn bị ảnh bằng GIMP."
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
     "pixel",
     "/ˈpɪksl/",
     "điểm ảnh"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai25.html. GIMP miễn phí, nguồn mở (gimp.org/downloads). Bản mới bật sẵn chế độ một cửa sổ, SGK ghi mặc định nhiều cửa sổ; tên lệnh có thể khác chút theo phiên bản. Dùng ảnh tự chụp hoặc ảnh mẫu, xin phép trước khi chỉnh ảnh có bạn bè. Bài cũ (tin11-bai25) vẫn giữ để so sánh."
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
       "vi": "**Giải thích** điểm ảnh, độ phân giải, megapixel; tính kích thước in.",
       "en": "**Explain** pixels, resolution and megapixels; calculate print size."
      },
      {
       "vi": "**Sử dụng** GIMP để xoay, cắt, đổi kích thước và xuất ảnh.",
       "en": "**Use** GIMP to rotate, crop, scale and export images."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** các thao tác chỉnh sửa cơ bản.",
       "en": "**Describe in Vietnamese and in English** basic editing steps."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai về dpi và số điểm ảnh.",
       "en": "**Judge an AI answer**: spot a wrong idea about dpi and pixels."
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
         "vi": "Tình huống bóng đá; dự đoán",
         "en": "A football problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động theo trang tự học",
         "en": "Activities on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Phân tích kết quả",
         "en": "Analyse the results"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Kiến thức song ngữ: phần mềm chỉnh sửa ảnh",
         "en": "Key ideas in two languages: photo editing software"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa câu trả lời của AI",
         "en": "Fix the AI answer"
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
        {
         "vi": "Chỉnh sửa ảnh số; chọn kích thước, độ phân giải phù hợp mục đích.",
         "en": "Edit digital photos; choose a size and resolution that fit the purpose."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết công cụ AI sửa ảnh; trung thực, không dùng ảnh sửa để lừa dối.",
         "en": "Know about AI photo tools; be honest and never use edited photos to deceive."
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
         "vi": "pixel",
         "en": "pixel"
        },
        {
         "vi": "/ˈpɪksl/",
         "en": "/ˈpɪksl/"
        },
        {
         "vi": "điểm ảnh",
         "en": "điểm ảnh"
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
         "vi": "crop",
         "en": "crop"
        },
        {
         "vi": "/krɒp/",
         "en": "/krɒp/"
        },
        {
         "vi": "cắt (ảnh)",
         "en": "cắt (ảnh)"
        }
       ],
       [
        {
         "vi": "rotate",
         "en": "rotate"
        },
        {
         "vi": "/rəʊˈteɪt/",
         "en": "/rəʊˈteɪt/"
        },
        {
         "vi": "xoay",
         "en": "xoay"
        }
       ],
       [
        {
         "vi": "zoom in",
         "en": "zoom in"
        },
        {
         "vi": "/zuːm ɪn/",
         "en": "/zuːm ɪn/"
        },
        {
         "vi": "phóng to (khi xem)",
         "en": "phóng to (khi xem)"
        }
       ],
       [
        {
         "vi": "scale",
         "en": "scale"
        },
        {
         "vi": "/skeɪl/",
         "en": "/skeɪl/"
        },
        {
         "vi": "thay đổi kích thước theo tỉ lệ",
         "en": "thay đổi kích thước theo tỉ lệ"
        }
       ],
       [
        {
         "vi": "export",
         "en": "export"
        },
        {
         "vi": "/ɪkˈspɔːt/",
         "en": "/ɪkˈspɔːt/"
        },
        {
         "vi": "xuất ra (tệp)",
         "en": "xuất ra (tệp)"
        }
       ],
       [
        {
         "vi": "layer",
         "en": "layer"
        },
        {
         "vi": "/ˈleɪə(r)/",
         "en": "/ˈleɪə(r)/"
        },
        {
         "vi": "lớp (ảnh)",
         "en": "lớp (ảnh)"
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
     "pixel",
     "/ˈpɪksl/",
     "điểm ảnh"
    ],
    [
     "resolution",
     "/ˌrezəˈluːʃn/",
     "độ phân giải"
    ],
    [
     "crop",
     "/krɒp/",
     "cắt (ảnh)"
    ],
    [
     "rotate",
     "/rəʊˈteɪt/",
     "xoay"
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
    "vi": "Tình huống: ảnh đội bóng bị nghiêng",
    "en": "Problem: a tilted team photo"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ảnh cả đội sau trận chung kết chụp bằng điện thoại, kích thước 3000 × 2000 điểm ảnh, bị nghiêng và thừa nhiều khán đài trống. Nhà trường muốn in khổ 10 × 6,7 inch.",
      "en": "The post-final team photo, 3000 × 2000 pixels from a phone, is tilted with lots of empty stands. The school wants a 10 × 6.7 inch print."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "In 10 inch chiều ngang thì đạt bao nhiêu dpi?",
       "en": "At 10 inches wide, what dpi do we get?"
      },
      "chon": [
       {
        "vi": "300 dpi.",
        "en": "300 dpi."
       },
       {
        "vi": "30 dpi.",
        "en": "30 dpi."
       },
       {
        "vi": "3000 dpi.",
        "en": "3000 dpi."
       },
       {
        "vi": "72 dpi.",
        "en": "72 dpi."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "dpi = điểm ảnh ÷ inch = 3000 ÷ 10.",
       "en": "dpi = pixels ÷ inches = 3000 ÷ 10."
      }
     }
    }
   ],
   "giang": [
    [
     "Pixels divided by inches gives dpi.",
     "Điểm ảnh chia inch ra dpi."
    ]
   ],
   "meo": "Nêu tình huống, cho nhóm thảo luận 2 phút."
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
      "vi": "Ảnh 2560 × 1920 điểm ảnh khoảng bao nhiêu megapixel?",
      "en": "About how many megapixels is 2560 × 1920?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 5",
       "en": "A. 5"
      },
      {
       "vi": "B. 4,5",
       "en": "B. 4.5"
      },
      {
       "vi": "C. 49",
       "en": "C. 49"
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
    "vi": "Theo trang tự học",
    "en": "With the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Phần mềm chỉnh sửa ảnh – trang tự học Tin 11 Bài 25",
       "en": "Photo editing software – Tin 11 Lesson 25 self-study page"
      },
      "url": "../tin-hoc/tin11-bai25.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng công thức kích thước in, chương trình tính kích thước in, giao diện GIMP và các thao tác xoay, cắt, đổi kích thước, xuất ảnh.",
      "ds": [
       {
        "vi": "Chạy chương trình tính kích thước in: gõ 2560 1920 72 rồi 2560 1920 300; nhận xét điều gì không đổi.",
        "en": "Run the print-size program: type 2560 1920 72, then 2560 1920 300; note what stays the same."
       },
       {
        "vi": "Mở ảnh mẫu trong GIMP; nhận biết thanh bảng chọn, bảng công cụ, vùng hiển thị, các hộp chức năng.",
        "en": "Open the sample in GIMP; find the menu bar, toolbox, canvas and dockable dialogs."
       },
       {
        "vi": "Xoay ảnh cho thẳng, cắt bỏ phần thừa, đổi kích thước, xuất ra tệp jpg.",
        "en": "Straighten, crop, scale and export to jpg."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Rotate, crop, scale, export.",
     "Xoay, cắt, đổi kích thước, xuất tệp."
    ]
   ],
   "lenh": [
    [
     "Predict first, then check on the page.",
     "Dự đoán trước, rồi kiểm tra trên trang."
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
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Công thức, ví dụ",
        "en": "Formula, example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số điểm ảnh mỗi chiều",
         "en": "Pixels per side"
        },
        {
         "vi": "inch × dpi: 4 × 300 = 1200",
         "en": "inches × dpi: 4 × 300 = 1200"
        }
       ],
       [
        {
         "vi": "Kích thước in",
         "en": "Print size"
        },
        {
         "vi": "điểm ảnh ÷ dpi: 1800 ÷ 400 = 4,5 inch",
         "en": "pixels ÷ dpi: 1800 ÷ 400 = 4.5 inches"
        }
       ],
       [
        {
         "vi": "Tổng số điểm ảnh",
         "en": "Total pixels"
        },
        {
         "vi": "ngang × dọc: 2560 × 1920 = 4 915 200",
         "en": "width × height: 2560 × 1920 = 4,915,200"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "dpi changes print size, not pixel count.",
     "dpi đổi kích thước in, không đổi số điểm ảnh."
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
    "vi": "Giao diện và tệp của GIMP",
    "en": "GIMP's interface and files"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành phần",
        "en": "Part"
       },
       {
        "vi": "Dùng để",
        "en": "Used for"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thanh bảng chọn",
         "en": "Menu bar"
        },
        {
         "vi": "mở, lưu tệp và các lệnh khác",
         "en": "open, save and other commands"
        }
       ],
       [
        {
         "vi": "Bảng công cụ, hộp tuỳ chọn",
         "en": "Toolbox, tool options"
        },
        {
         "vi": "chọn công cụ và chỉnh tuỳ chọn",
         "en": "pick tools and set options"
        }
       ],
       [
        {
         "vi": "Vùng hiển thị ảnh",
         "en": "Canvas"
        },
        {
         "vi": "xem ảnh, xem trước – sau (Split view)",
         "en": "view, before/after (Split view)"
        }
       ],
       [
        {
         "vi": "Các hộp chức năng",
         "en": "Dockable dialogs"
        },
        {
         "vi": "Brushes, Patterns, Layers…",
         "en": "Brushes, Patterns, Layers…"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "GIMP lưu tệp riêng dạng xcf (giữ nhiều lớp, độ trong suốt); dùng File → Export As để xuất ra jpg, png.",
      "en": "GIMP saves its own xcf files (layers, transparency); use File → Export As for jpg or png."
     }
    }
   ],
   "giang": [
    [
     "Save xcf to keep working, export jpg to share.",
     "Lưu xcf để sửa tiếp, xuất jpg để chia sẻ."
    ]
   ],
   "meo": "Năng lực số: chỉnh sửa ảnh cơ bản; tôn trọng quyền hình ảnh của người khác."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ảnh số và GIMP",
    "en": "Digital images and GIMP"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ảnh bitmap là tập hợp điểm ảnh; độ phân giải là số điểm ảnh trên một inch; megapixel là một triệu điểm ảnh.",
       "en": "A bitmap is a set of pixels; resolution is pixels per inch; a megapixel is a million pixels."
      },
      {
       "vi": "Kích thước in = số điểm ảnh ÷ dpi; ảnh in thường cần ít nhất 300 dpi.",
       "en": "Print size = pixels ÷ dpi; prints usually need at least 300 dpi."
      },
      {
       "vi": "GIMP là phần mềm chỉnh sửa ảnh miễn phí, nguồn mở: xoay, cắt, phóng to, đổi kích thước, xuất tệp jpg, png; tệp riêng là xcf.",
       "en": "GIMP is a free, open-source editor: rotate, crop, zoom, scale, export jpg or png; its own format is xcf."
      }
     ]
    }
   ],
   "giang": [
    [
     "Know your pixels before you print.",
     "Hiểu điểm ảnh trước khi in."
    ]
   ],
   "lenh": [
    [
     "Say crop and resolution in English.",
     "Nói cắt ảnh và độ phân giải bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "resolution",
     "/ˌrezəˈluːʃn/",
     "độ phân giải"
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
    "vi": "Ví dụ: in ảnh đội bóng",
    "en": "Example: printing the team photo"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ảnh 3000 × 2000 điểm ảnh in ở 300 dpi: 10 × 6,7 inch.",
       "en": "3000 × 2000 pixels at 300 dpi: 10 × 6.7 inches."
      },
      {
       "vi": "Cắt bớt khán đài còn 2400 × 1600: in ở 300 dpi được 8 × 5,3 inch.",
       "en": "Cropped to 2400 × 1600: at 300 dpi it prints 8 × 5.3 inches."
      },
      {
       "vi": "Muốn in to hơn mà vẫn nét thì cần ảnh gốc nhiều điểm ảnh hơn, không chỉ tăng dpi.",
       "en": "To print bigger and sharp you need more pixels, not just a higher dpi."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Crop less if you need a big print.",
     "Cần in lớn thì cắt ít thôi."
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
    "vi": "Câu trả lời này của AI đúng hay sai?",
    "en": "Is this AI answer right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: muốn ảnh 2560 × 1920 nét hơn khi in, em làm gì? Chatbot trả lời: Chỉ cần đổi độ phân giải từ 72 lên 300 dpi, ảnh sẽ có thêm nhiều điểm ảnh nên nét hơn.",
      "en": "Question: how do I make a 2560 × 1920 photo print sharper? The chatbot says: Just change 72 dpi to 300 dpi; the photo gains many more pixels, so it gets sharper."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu trả lời sai ở đâu?",
       "en": "What is wrong with the answer?"
      },
      "chon": [
       {
        "vi": "Đổi dpi không thêm điểm ảnh; số điểm ảnh vẫn là 2560 × 1920, chỉ kích thước in nhỏ lại.",
        "en": "Changing dpi adds no pixels; it stays 2560 × 1920, only the print gets smaller."
       },
       {
        "vi": "Đúng, dpi cao thêm điểm ảnh.",
        "en": "It's right; higher dpi adds pixels."
       },
       {
        "vi": "Sai vì phải giảm dpi.",
        "en": "Wrong because dpi must go down."
       },
       {
        "vi": "Sai vì ảnh không in được.",
        "en": "Wrong because photos can't print."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy lại chương trình tính kích thước in với 72 và 300 dpi.",
       "en": "Run the print-size program with 72 and 300 dpi."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the AI against your source.",
     "Đối chiếu AI với nguồn."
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
       "vi": "Ảnh 1800 × 1200 điểm ảnh in ở 300 dpi được kích thước bao nhiêu?",
       "en": "1800 × 1200 pixels at 300 dpi prints at what size?"
      },
      "chon": [
       {
        "vi": "6 × 4 inch.",
        "en": "6 × 4 inches."
       },
       {
        "vi": "18 × 12 inch.",
        "en": "18 × 12 inches."
       },
       {
        "vi": "3 × 2 inch.",
        "en": "3 × 2 inches."
       },
       {
        "vi": "60 × 40 inch.",
        "en": "60 × 40 inches."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chia số điểm ảnh cho dpi.",
       "en": "Divide pixels by dpi."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 25 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 25 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chuẩn bị ảnh cho phòng truyền thống",
    "en": "Preparing a trophy-room photo"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một ảnh hoạt động thể thao của lớp, xoay thẳng và cắt bố cục đẹp.",
       "en": "Pick a class sports photo, straighten and crop it well."
      },
      {
       "vi": "Tính kích thước in lớn nhất ở 300 dpi.",
       "en": "Work out the largest print at 300 dpi."
      },
      {
       "vi": "Mô tả các bước bằng tiếng Anh.",
       "en": "Describe your steps in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào chỉnh ảnh là hợp lí, khi nào là làm sai sự thật?",
      "en": "Discuss: when is editing fair, and when does it mislead?"
     }
    }
   ],
   "giang": [
    [
     "Share your before and after.",
     "Chia sẻ ảnh trước và sau."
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
        "pixel",
        "điểm ảnh"
       ],
       [
        "resolution",
        "độ phân giải"
       ],
       [
        "crop",
        "cắt (ảnh)"
       ],
       [
        "rotate",
        "xoay"
       ],
       [
        "zoom in",
        "phóng to (khi xem)"
       ],
       [
        "scale",
        "thay đổi kích thước theo tỉ lệ"
       ],
       [
        "export",
        "xuất ra (tệp)"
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
       "vi": "Độ phân giải là gì?",
       "en": "What is resolution?"
      },
      {
       "vi": "Tính kích thước in thế nào?",
       "en": "How do you work out print size?"
      },
      {
       "vi": "Tệp riêng của GIMP có đuôi gì?",
       "en": "What is GIMP's own file extension?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: số điểm ảnh ÷ dpi. Câu 3: xcf.",
      "en": "Answer to question 2: pixels ÷ dpi. Question 3: xcf."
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
      "vi": "Bài sau: công cụ tinh chỉnh màu sắc và công cụ chọn. Về nhà hoàn thành ảnh và làm đề tự luyện.",
      "en": "Next lesson: colour adjustment and selection tools. At home, finish your photo and do the practice test."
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
