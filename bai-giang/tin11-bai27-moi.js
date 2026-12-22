/* Bài giảng song ngữ – Bài 27. Công cụ vẽ và một số ứng dụng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai27.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: lớp ảnh giúp xử lí riêng từng phần; lớp hiển thị từ dưới lên, hình con mắt là lớp hiện; Paintbrush (P), Bucket Fill (Shift+B), Gradient (G), Eraser (Shift+E), Clone (C), Heal (H); Clone sao chép chính xác, Heal hoà điểm ảnh nguồn với chỗ sửa; kênh alpha cho điểm ảnh trong suốt, mặc định chỉ lớp dưới cùng không có alpha; Ctrl + nháy để chọn nguồn.
   Bài cũ tin11-bai27 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai27-moi",
 "tomTat": "../tin-hoc/tin11-bai27.html",
 "tieuDe": {
  "vi": "Bài 27. Công cụ vẽ và một số ứng dụng (khung Góc Lý Tin)",
  "en": "Lesson 27. Drawing tools and some applications (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 1 tiết, thầy có thể dạy slide 1–11 và Nhiệm vụ 2, giao Nhiệm vụ 1 và phần vận dụng về nhà",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có GIMP và Python; ảnh mẫu có dây điện, vạch đen.",
     "en": "Computers with GIMP and Python; sample photo with a wire and a black mark."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 27. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên công cụ. Lớp khá: Mức 3 – HS so sánh Clone và Heal bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 27. New classes: Level 1 – only the word list and the tool names. Stronger classes: Level 3 – Ss compare Clone and Heal in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 27 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "layer",
     "am": "/ˈleɪə(r)/",
     "nghia": "lớp (ảnh)",
     "cau": "Each layer holds part of the image."
    },
    {
     "tu": "transparent",
     "am": "/trænsˈpærənt/",
     "nghia": "trong suốt",
     "cau": "A transparent pixel shows the layer below."
    },
    {
     "tu": "alpha channel",
     "am": "/ˈælfə ˈtʃænl/",
     "nghia": "kênh alpha",
     "cau": "Add an alpha channel to make pixels transparent."
    },
    {
     "tu": "foreground",
     "am": "/ˈfɔːɡraʊnd/",
     "nghia": "màu nổi (màu vẽ)",
     "cau": "The brush paints with the foreground colour."
    },
    {
     "tu": "background",
     "am": "/ˈbækɡraʊnd/",
     "nghia": "màu nền",
     "cau": "The background colour is like the paper."
    },
    {
     "tu": "eraser",
     "am": "/ɪˈreɪzə(r)/",
     "nghia": "cục tẩy",
     "cau": "The eraser removes pixels from a layer."
    },
    {
     "tu": "clone",
     "am": "/kləʊn/",
     "nghia": "sao chép (con dấu)",
     "cau": "Clone copies pixels exactly from the source."
    },
    {
     "tu": "heal",
     "am": "/hiːl/",
     "nghia": "chữa (hoà điểm ảnh)",
     "cau": "Heal blends the copied pixels with the area around them."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Clone copies exactly, whereas Heal blends the pixels.",
       "Heal looks more natural on a large area of one colour."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu điều kiện",
       "en": "Giving conditions"
      },
      "mau": [
       "If the layer has an alpha channel, the erased area becomes transparent.",
       "If not, it takes the background colour."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu trình tự",
       "en": "Giving a sequence"
      },
      "mau": [
       "First I duplicate the layer, then I add an alpha channel.",
       "Finally I fill the new layer with a gradient."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên công cụ Paintbrush, Bucket Fill, Gradient, Eraser, Clone, Heal, lệnh Add Alpha Channel, New Layer, Duplicate Layers và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read the tools Paintbrush, Bucket Fill, Gradient, Eraser, Clone and Heal, the commands Add Alpha Channel, New Layer and Duplicate Layers, and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Lớp ảnh, thứ tự hiển thị từ dưới lên, ẩn/hiện; ba nhóm công cụ vẽ (vẽ thêm, tẩy, vẽ bằng vùng chọn); kênh alpha; màu nổi và màu nền; xoá dây điện, vạch đen bằng Heal và Clone; thay nền trời bằng lớp màu chuyển.",
     "en": "Layers, bottom-to-top display order, showing and hiding; three groups of paint tools (adding, erasing, painting from a source); the alpha channel; foreground and background colours; removing a power line and a black stroke with Heal and Clone; replacing a sky with a gradient layer."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để so sánh, nêu điều kiện, nêu trình tự.",
     "en": "Use the frames in b) to compare, give conditions and give sequences."
    },
    "cognition": {
     "vi": "Suy luận ảnh tổng thể từ thứ tự lớp và kênh alpha; chọn Clone hay Heal theo vị trí cần sửa.",
     "en": "Work out the final picture from the layer order and alpha channels; choose Clone or Heal according to the area to repair."
    },
    "culture": {
     "vi": "Kĩ thuật phông xanh trong làm phim; ảnh tô màu tay thế kỉ 19 của Kusakabe Kimbei; sửa ảnh trung thực, không dùng để lừa dối.",
     "en": "Green-screen filming; Kusakabe Kimbei's hand-coloured photos of the 1870s; editing honestly, never to deceive."
    }
   },
   "phieu": {
    "tomTat": [
     "A layer holds part of the image; layers are displayed from bottom to top, and the eye icon shows or hides a layer.",
     "Paint tools (Tools, Paint Tools) add paint (Paintbrush, Bucket Fill, Gradient), erase (Eraser) or paint from a source (Clone, Heal).",
     "With an alpha channel, erased pixels become transparent; without it, they take the background colour. By default only the bottom layer has no alpha channel.",
     "The foreground colour is used by the paint tools; the background colour is the paper. Color Picker takes a colour from a pixel."
    ],
    "viDu": {
     "de": "Replace the grey sky in a flower field photo with a blue gradient.",
     "buoc": [
      "Step 1 – Duplicate the layer, rename it phong_canh and add an alpha channel; select the sky and press Delete.",
      "Step 2 – Make a new layer bau_troi under phong_canh; set the colours 4b9dde and c1e6fb.",
      "Step 3 – Use the Gradient tool (FG to BG) from the top down; show phong_canh again."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which tool copies pixels exactly from the source area?",
      "chon": [
       "Heal",
       "Clone",
       "Gradient",
       "Eraser"
      ],
      "dung": 1,
      "dap": "B. Clone (shortcut C)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "layer",
        "lớp"
       ],
       [
        "transparent",
        "trong suốt"
       ],
       [
        "foreground",
        "màu nổi"
       ],
       [
        "eraser",
        "cục tẩy"
       ]
      ],
      "dap": "1 – lớp; 2 – trong suốt; 3 – màu nổi; 4 – cục tẩy."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Layers are displayed from top to bottom.",
        "dung": false
       },
       {
        "en": "By default, the bottom layer has no alpha channel.",
        "dung": true
       },
       {
        "en": "You choose the source for Clone by holding Ctrl and clicking.",
        "dung": true
       },
       {
        "en": "Heal is the best tool next to an area of a very different colour.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "The background colour is (225, 225, 0). You clear the sky on the original layer (no alpha channel). What colour is the sky now?",
      "dap": "Yellow (225, 225, 0), because a layer without an alpha channel takes the background colour."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why Heal smudges the sky next to the leaves.",
      "dap": "Heal blends the copied pixels with the pixels around the repaired spot, so the dark leaf colour mixes into the sky; Clone with a small brush copies the sky exactly."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 27, trang 128–132; hướng dẫn chính thức GIMP (docs.gimp.org)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được vai trò của lớp, thứ tự lớp, kênh alpha.",
      "en": "Explains layers, layer order and the alpha channel."
     },
     {
      "vi": "Xoá được chi tiết thừa bằng Heal và Clone, chọn đúng công cụ theo vị trí.",
      "en": "Removes unwanted details with Heal and Clone, choosing the right tool for each spot."
     },
     {
      "vi": "Thay được nền trời bằng lớp màu chuyển.",
      "en": "Replaces a sky with a gradient layer."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng whereas, if… để so sánh và nêu điều kiện.",
      "en": "Uses whereas and if… to compare and give conditions."
     },
     {
      "vi": "Dùng đúng layer, transparent, alpha channel, foreground, background.",
      "en": "Uses layer, transparent, alpha channel, foreground and background correctly."
     }
    ],
    "exit": [
     {
      "vi": "Khi nào nên dùng Clone thay cho Heal?",
      "en": "When should you use Clone instead of Heal?"
     },
     {
      "vi": "Xoá trên lớp không có kênh alpha thì chỗ xoá thành gì?",
      "en": "What does an erased area become on a layer with no alpha channel?"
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
     "vi": "Trang tin-hoc/tin11-bai27.html.",
     "en": "Page tin-hoc/tin11-bai27.html."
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
     "vi": "Kiến thức: công cụ vẽ và một số ứng dụng",
     "en": "Explain: painting tools and uses"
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
    "vi": "Bài 27. Công cụ vẽ và một số ứng dụng",
    "en": "Lesson 27. Drawing tools and some applications"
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
      "vi": "Ảnh đội bóng đẹp nhưng có dây điện vắt ngang trời và một vạch đen trên tường → làm theo trang tự học: lớp ảnh, hộp Layers, công cụ vẽ (Paintbrush, Bucket Fill, Gradient, Eraser, Clone, Heal), chương trình chồng lớp và kênh alpha (Python), màu nổi và màu nền, xoá chi tiết thừa bằng Heal và Clone → phản biện câu trả lời của AI rằng lớp trên cùng không có alpha vẫn nhìn xuyên được",
      "en": "A great team photo has a power line across the sky and a black mark on a wall → follow the self-study page: layers and the Layers dialog, painting tools (Paintbrush, Bucket Fill, Gradient, Eraser, Clone, Heal), a layer and alpha program (Python), foreground and background colours, removing details with Heal and Clone → question an AI saying a top layer without alpha is see-through"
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
     "Good morning, class. Film crews shoot players in front of a green screen and add the stadium later. Today we learn the layers behind that trick and how to clean up photos.",
     "Chào cả lớp. Đoàn làm phim quay cầu thủ trước phông xanh rồi mới ghép sân vận động vào sau. Hôm nay ta học về lớp ảnh đứng sau mẹo đó và cách làm sạch ảnh."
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
     "layer",
     "/ˈleɪə(r)/",
     "lớp (ảnh)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai27.html. SGK gọi công cụ Heal là Healing và in “Add Alpha Chanel” (đúng là Channel). Tên gọi “phông xanh” là phần mở rộng, SGK không nêu. Nhắc học sinh: chỉ xoá chi tiết thừa, không sửa ảnh để làm sai sự thật. Bài cũ (tin11-bai27) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng** lớp ảnh: thêm, ẩn, đổi thứ tự; hiểu kênh alpha.",
       "en": "**Use** layers: add, hide, reorder; understand the alpha channel."
      },
      {
       "vi": "**Dùng** các công cụ vẽ và Clone, Heal để tô màu, xoá chi tiết thừa.",
       "en": "**Use** painting tools, Clone and Heal to colour and remove details."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách ghép và làm sạch ảnh.",
       "en": "**Describe in Vietnamese and in English** how to combine and clean up photos."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai về kênh alpha.",
       "en": "**Judge an AI answer**: spot a wrong idea about alpha."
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
         "vi": "Kiến thức song ngữ: công cụ vẽ và một số ứng dụng",
         "en": "Key ideas in two languages: painting tools and uses"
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
         "vi": "Sửa ảnh bằng lớp, giữ ảnh gốc; chọn đúng công cụ vẽ.",
         "en": "Repair photos with layers, keeping the original; choose the right paint tool."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết công cụ AI xoá vật thể, tạo nền và dùng có trách nhiệm.",
         "en": "Know AI tools that remove objects or make backgrounds, and use them responsibly."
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
       ],
       [
        {
         "vi": "transparent",
         "en": "transparent"
        },
        {
         "vi": "/trænsˈpærənt/",
         "en": "/trænsˈpærənt/"
        },
        {
         "vi": "trong suốt",
         "en": "trong suốt"
        }
       ],
       [
        {
         "vi": "alpha channel",
         "en": "alpha channel"
        },
        {
         "vi": "/ˈælfə ˈtʃænl/",
         "en": "/ˈælfə ˈtʃænl/"
        },
        {
         "vi": "kênh alpha",
         "en": "kênh alpha"
        }
       ],
       [
        {
         "vi": "foreground",
         "en": "foreground"
        },
        {
         "vi": "/ˈfɔːɡraʊnd/",
         "en": "/ˈfɔːɡraʊnd/"
        },
        {
         "vi": "màu nổi (màu vẽ)",
         "en": "màu nổi (màu vẽ)"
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
         "vi": "màu nền",
         "en": "màu nền"
        }
       ],
       [
        {
         "vi": "eraser",
         "en": "eraser"
        },
        {
         "vi": "/ɪˈreɪzə(r)/",
         "en": "/ɪˈreɪzə(r)/"
        },
        {
         "vi": "cục tẩy",
         "en": "cục tẩy"
        }
       ],
       [
        {
         "vi": "clone",
         "en": "clone"
        },
        {
         "vi": "/kləʊn/",
         "en": "/kləʊn/"
        },
        {
         "vi": "sao chép (con dấu)",
         "en": "sao chép (con dấu)"
        }
       ],
       [
        {
         "vi": "heal",
         "en": "heal"
        },
        {
         "vi": "/hiːl/",
         "en": "/hiːl/"
        },
        {
         "vi": "chữa (hoà điểm ảnh)",
         "en": "chữa (hoà điểm ảnh)"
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
     "layer",
     "/ˈleɪə(r)/",
     "lớp (ảnh)"
    ],
    [
     "transparent",
     "/trænsˈpærənt/",
     "trong suốt"
    ],
    [
     "alpha channel",
     "/ˈælfə ˈtʃænl/",
     "kênh alpha"
    ],
    [
     "foreground",
     "/ˈfɔːɡraʊnd/",
     "màu nổi (màu vẽ)"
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
    "vi": "Tình huống: dây điện trên ảnh đội bóng",
    "en": "Problem: a wire across the team photo"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ảnh cả đội trên sân rất đẹp, chỉ có một sợi dây điện vắt ngang bầu trời và một vạch đen trên bức tường cạnh lá cây.",
      "en": "The team photo is lovely except for a power line across the sky and a black mark on a wall beside some leaves."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Công cụ nào phù hợp để xoá dây điện trên nền trời?",
       "en": "Which tool removes the wire from the sky?"
      },
      "chon": [
       {
        "vi": "Heal: sao chép và hoà điểm ảnh với chỗ sửa.",
        "en": "Heal: copies and blends pixels."
       },
       {
        "vi": "Bucket Fill tô cả ảnh.",
        "en": "Bucket Fill on everything."
       },
       {
        "vi": "Crop cắt ảnh.",
        "en": "Crop."
       },
       {
        "vi": "Gradient.",
        "en": "Gradient."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sát lá cây thì dùng Clone để không lem màu.",
       "en": "Near leaves, use Clone to avoid smudging."
      }
     }
    }
   ],
   "giang": [
    [
     "Heal blends, Clone copies.",
     "Heal hoà màu, Clone sao chép."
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
      "vi": "Lớp 1 hoa, lớp 2 táo, lớp 3 bàn (từ dưới lên); chỉ lớp 2 có alpha, Opacity đều 100. Em thấy gì?",
      "en": "Layer 1 flower, 2 apple, 3 table (bottom up); only layer 2 has alpha, all Opacity 100. What do you see?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chỉ chiếc bàn",
       "en": "A. Only the table"
      },
      {
       "vi": "B. Cả ba hình",
       "en": "B. All three"
      },
      {
       "vi": "C. Hoa và táo",
       "en": "C. Flower and apple"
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
       "vi": "Công cụ vẽ và một số ứng dụng – trang tự học Tin 11 Bài 27",
       "en": "Painting tools and uses – Tin 11 Lesson 27 self-study page"
      },
      "url": "../tin-hoc/tin11-bai27.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu mục lớp ảnh, bảng công cụ vẽ, chương trình chồng lớp và kênh alpha, mục màu nổi, màu nền và các bước xoá dây điện, vạch đen.",
      "ds": [
       {
        "vi": "Mở hộp Layers; thêm lớp, ẩn hiện bằng con mắt, đổi thứ tự lớp; trả lời câu hỏi lớp nào bị ẩn.",
        "en": "Open Layers; add a layer, toggle the eye, reorder; answer which layer is hidden."
       },
       {
        "vi": "Chạy chương trình chồng lớp và kênh alpha; thử noalpha 3 và giải thích.",
        "en": "Run the layer and alpha program; try noalpha 3 and explain."
       },
       {
        "vi": "Xoá dây điện bằng Heal (Ctrl + nháy chọn nguồn) và vạch đen bằng Clone, giảm cỡ cọ sát lá cây.",
        "en": "Remove the wire with Heal (Ctrl-click a source) and the mark with Clone, using a small brush near leaves."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Pick a source with Ctrl + click.",
     "Chọn nguồn bằng Ctrl + nháy."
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
        "vi": "Công cụ (phím)",
        "en": "Tool (key)"
       },
       {
        "vi": "Chức năng",
        "en": "Function"
       }
      ],
      "hang": [
       [
        {
         "vi": "Paintbrush (P)",
         "en": "Paintbrush (P)"
        },
        {
         "vi": "vẽ thêm lên lớp đang chọn",
         "en": "paint on the current layer"
        }
       ],
       [
        {
         "vi": "Bucket Fill (Shift+B)",
         "en": "Bucket Fill (Shift+B)"
        },
        {
         "vi": "tô màu vùng chọn",
         "en": "fill a selection"
        }
       ],
       [
        {
         "vi": "Eraser (Shift+E)",
         "en": "Eraser (Shift+E)"
        },
        {
         "vi": "xoá: có alpha thành trong suốt, không có thì thành màu nền",
         "en": "erase: transparent with alpha, background colour without"
        }
       ],
       [
        {
         "vi": "Clone (C)",
         "en": "Clone (C)"
        },
        {
         "vi": "sao chép chính xác vùng nguồn",
         "en": "copy the source exactly"
        }
       ],
       [
        {
         "vi": "Heal (H)",
         "en": "Heal (H)"
        },
        {
         "vi": "sao chép và hoà với chỗ cần sửa",
         "en": "copy and blend into the spot"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose by what is around the spot.",
     "Chọn công cụ theo vùng xung quanh."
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
    "vi": "Lớp ảnh và kênh alpha",
    "en": "Layers and the alpha channel"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lớp ảnh giúp xử lí riêng từng phần; các lớp hiển thị từ dưới lên, lớp trên che lớp dưới. Kênh alpha cho phép điểm ảnh trong suốt như tấm kính; lớp không có alpha như tờ giấy che kín lớp dưới. Mặc định chỉ lớp dưới cùng không có alpha; thêm bằng Add Alpha Channel.",
      "en": "Layers let you edit parts separately; they stack from the bottom up and upper layers cover lower ones. Alpha makes pixels transparent like glass; a layer without alpha is like paper. By default only the bottom layer lacks alpha; add it with Add Alpha Channel."
     }
    },
    {
     "p": {
      "vi": "Màu nổi (Foreground) là màu nét vẽ; màu nền (Background) là màu giấy vẽ; Color Picker lấy màu từ một điểm ảnh.",
      "en": "Foreground is the brush colour; background is the paper colour; Color Picker takes a colour from a pixel."
     }
    }
   ],
   "giang": [
    [
     "Glass or paper: that is alpha.",
     "Kính hay giấy: đó là alpha."
    ]
   ],
   "meo": "Năng lực số: ghép, làm sạch ảnh có trách nhiệm, không làm sai sự thật."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lớp ảnh và công cụ vẽ",
    "en": "Layers and painting tools"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lớp ảnh (Layer) giúp xử lí riêng từng phần; lớp hiển thị từ dưới lên; con mắt cho biết lớp đang hiện.",
       "en": "Layers let you edit parts separately; they stack bottom up; the eye shows visible layers."
      },
      {
       "vi": "Kênh alpha cho điểm ảnh trong suốt; lớp trên cùng không có alpha và Opacity 100 sẽ che kín các lớp dưới.",
       "en": "Alpha allows transparent pixels; a top layer without alpha at 100% opacity hides everything below."
      },
      {
       "vi": "Công cụ vẽ: Paintbrush, Bucket Fill, Gradient, Eraser; Clone sao chép chính xác, Heal hoà điểm ảnh; chọn nguồn bằng Ctrl + nháy.",
       "en": "Painting tools: Paintbrush, Bucket Fill, Gradient, Eraser; Clone copies exactly, Heal blends; Ctrl-click to set a source."
      }
     ]
    }
   ],
   "giang": [
    [
     "Layer by layer, cleanly.",
     "Từng lớp một, gọn gàng."
    ]
   ],
   "lenh": [
    [
     "Say layer and transparent in English.",
     "Nói lớp ảnh và trong suốt bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "layer",
     "/ˈleɪə(r)/",
     "lớp (ảnh)"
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
    "vi": "Ví dụ: ghép cầu thủ vào sân vận động",
    "en": "Example: putting a player into a stadium"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lớp dưới: ảnh sân vận động; lớp trên: ảnh cầu thủ chụp trước nền một màu.",
       "en": "Bottom layer: the stadium; top layer: the player shot against a plain background."
      },
      {
       "vi": "Thêm kênh alpha cho lớp cầu thủ, chọn nền một màu rồi xoá để thành trong suốt.",
       "en": "Add alpha to the player layer, select the plain background and delete it to make it transparent."
      },
      {
       "vi": "Sân vận động hiện ra phía sau cầu thủ; ghi rõ là ảnh ghép khi đăng.",
       "en": "The stadium shows behind the player; label it as a composite when posting."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Label edited photos honestly.",
     "Ghi rõ khi đăng ảnh đã ghép."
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
      "vi": "Câu hỏi: ba lớp hoa, táo, bàn chồng lên nhau, lớp bàn trên cùng không có kênh alpha. Em có thấy hoa và táo không? Chatbot trả lời: Có, lớp nào trong GIMP cũng trong suốt nên nhìn xuyên được xuống mọi lớp dưới.",
      "en": "Question: flower, apple and table layers are stacked; the top table layer has no alpha. Can I see the flower and apple? The chatbot says: Yes, every GIMP layer is transparent, so you see through to all lower layers."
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
        "vi": "Lớp không có kênh alpha như tờ giấy, Opacity 100 thì che kín lớp dưới: chỉ thấy chiếc bàn.",
        "en": "A layer without alpha is like paper; at 100% opacity it hides lower layers: you see only the table."
       },
       {
        "vi": "Đúng, mọi lớp đều trong suốt.",
        "en": "It's right; all layers are transparent."
       },
       {
        "vi": "Sai vì chỉ thấy hoa.",
        "en": "Wrong because only the flower shows."
       },
       {
        "vi": "Sai vì GIMP không có lớp.",
        "en": "Wrong because GIMP has no layers."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy chương trình chồng lớp với noalpha 3 trên trang tự học.",
       "en": "Run the layer program with noalpha 3 on the self-study page."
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
       "vi": "Dùng Heal sát lá cây bị lem màu. Nên đổi sang công cụ nào?",
       "en": "Heal smudges near leaves. Which tool instead?"
      },
      "chon": [
       {
        "vi": "Clone, sao chép chính xác vùng nguồn.",
        "en": "Clone, copying the source exactly."
       },
       {
        "vi": "Bucket Fill.",
        "en": "Bucket Fill."
       },
       {
        "vi": "Gradient.",
        "en": "Gradient."
       },
       {
        "vi": "Scale.",
        "en": "Scale."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Heal hoà màu nên lem khi sát vùng khác màu.",
       "en": "Heal blends, so it smudges near other colours."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 27 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 27 practice test with solutions on Góc Lý Tin."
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
    "vi": "Làm sạch ảnh cho kỉ yếu CLB",
    "en": "Cleaning photos for the club yearbook"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một ảnh của CLB có chi tiết thừa; xoá bằng Heal hoặc Clone.",
       "en": "Pick a club photo with a stray detail; remove it with Heal or Clone."
      },
      {
       "vi": "Thêm một lớp chữ tên CLB, dùng Gradient làm nền dòng chữ.",
       "en": "Add a text layer with the club name over a Gradient band."
      },
      {
       "vi": "Thuyết minh các lớp bằng tiếng Anh.",
       "en": "Explain your layers in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: xoá chi tiết nào trong ảnh là chấp nhận được, chi tiết nào thì không?",
      "en": "Discuss: which details are fine to remove, and which are not?"
     }
    }
   ],
   "giang": [
    [
     "Share your yearbook page.",
     "Chia sẻ trang kỉ yếu."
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
        "layer",
        "lớp (ảnh)"
       ],
       [
        "transparent",
        "trong suốt"
       ],
       [
        "alpha channel",
        "kênh alpha"
       ],
       [
        "foreground",
        "màu nổi (màu vẽ)"
       ],
       [
        "background",
        "màu nền"
       ],
       [
        "eraser",
        "cục tẩy"
       ],
       [
        "clone",
        "sao chép (con dấu)"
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
       "vi": "Lớp ảnh hiển thị theo thứ tự nào?",
       "en": "In what order do layers display?"
      },
      {
       "vi": "Clone khác Heal thế nào?",
       "en": "How does Clone differ from Heal?"
      },
      {
       "vi": "Kênh alpha dùng để làm gì?",
       "en": "What is the alpha channel for?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Clone sao chép chính xác, Heal hoà điểm ảnh nguồn với chỗ sửa.",
      "en": "Answer to question 2: Clone copies exactly; Heal blends the source into the spot."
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
      "vi": "Bài sau: tạo ảnh động. Về nhà hoàn thành trang kỉ yếu và làm đề tự luyện.",
      "en": "Next lesson: making animated images. At home, finish the yearbook page and do the practice test."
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
