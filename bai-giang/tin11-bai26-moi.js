/* Bài giảng song ngữ – Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai26.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: Colors → Brightness-Contrast chỉnh độ sáng, tương phản; Color Balance chọn Shadows, Midtones, Highlights rồi kéo ba thanh màu; Hue-Saturation chỉnh tông màu, độ sáng, độ bão hoà của một trong sáu màu; vùng chọn Rectangle (R), Ellipse (E), Free (F); Shift thêm vào, Ctrl trừ bớt; không có vùng chọn thì lệnh tác động lên toàn bộ ảnh; giá trị vượt 255 bị giữ ở 255.
   Bài cũ tin11-bai26 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai26-moi",
 "tomTat": "../tin-hoc/tin11-bai26.html",
 "tieuDe": {
  "vi": "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn (khung Góc Lý Tin)",
  "en": "Lesson 26. Colour adjustment tools and selection tools (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có GIMP và Python; ảnh thiếu sáng mẫu.",
     "en": "Computers with GIMP and Python; a dark sample photo."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 26. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS mô tả tác động của từng tham số bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 26. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss describe what each setting does in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 26 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "brightness",
     "am": "/ˈbraɪtnəs/",
     "nghia": "độ sáng",
     "cau": "Increase the brightness of the dark photo."
    },
    {
     "tu": "contrast",
     "am": "/ˈkɒntrɑːst/",
     "nghia": "độ tương phản",
     "cau": "More contrast separates light and dark areas."
    },
    {
     "tu": "balance",
     "am": "/ˈbæləns/",
     "nghia": "cân bằng",
     "cau": "Color Balance fixes a colour that is too strong."
    },
    {
     "tu": "hue",
     "am": "/hjuː/",
     "nghia": "tông màu",
     "cau": "Hue moves the colour around the colour wheel."
    },
    {
     "tu": "saturation",
     "am": "/ˌsætʃəˈreɪʃn/",
     "nghia": "độ bão hoà (độ rực màu)",
     "cau": "Raise the saturation to make the flowers brighter."
    },
    {
     "tu": "selection",
     "am": "/sɪˈlekʃn/",
     "nghia": "vùng chọn",
     "cau": "Make a selection around the flowers first."
    },
    {
     "tu": "ellipse",
     "am": "/ɪˈlɪps/",
     "nghia": "hình elip",
     "cau": "Use the Ellipse Select Tool for a round plate."
    },
    {
     "tu": "preview",
     "am": "/ˈpriːvjuː/",
     "nghia": "xem trước",
     "cau": "Tick Preview to see the result."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả tác động",
       "en": "Describing an effect"
      },
      "mau": [
       "When I increase the brightness, the photo gets lighter.",
       "Moving the slider towards Red makes the midtones redder."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu trình tự",
       "en": "Giving a sequence"
      },
      "mau": [
       "First I brighten the whole photo, then I select the flowers.",
       "After that, I open Colors, Hue-Saturation."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích",
       "en": "Explaining"
      },
      "mau": [
       "Without a selection, the command changes the whole image.",
       "I hold Shift to add to the selection."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên lệnh Colors, Brightness-Contrast, Color Balance, Hue-Saturation, các thanh trượt Cyan – Red… và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read Colors, Brightness-Contrast, Color Balance, Hue-Saturation and the sliders Cyan – Red… and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Tham số màu của ảnh số; bảng chọn Colors: Brightness-Contrast, Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation); vùng chọn và ba công cụ chọn; thêm, bớt, di chuyển vùng chọn.",
     "en": "Colour settings of digital images; the Colors menu: Brightness-Contrast, Color Balance (Shadows, Midtones, Highlights), Hue-Saturation (Hue, Lightness, Saturation); selections and three selection tools; adding to, subtracting from and moving selections."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả tác động, nêu trình tự, giải thích.",
     "en": "Use the frames in b) to describe effects, give sequences and explain."
    },
    "cognition": {
     "vi": "Chẩn đoán vấn đề của ảnh (thiếu sáng, xỉn, lệch màu); chọn công cụ và vùng chọn phù hợp; so sánh trước – sau.",
     "en": "Diagnose a photo's problem (dark, dull, colour cast); choose the right tool and selection; compare before and after."
    },
    "culture": {
     "vi": "Vườn hoa Tết, cảnh bình minh; chỉnh ảnh vừa phải, giữ đúng sự thật.",
     "en": "A Tet flower garden and a sunrise; editing in moderation and staying true to reality."
    }
   },
   "phieu": {
    "tomTat": [
     "GIMP's colour tools are in the Colors menu; Preview shows the result and Reset cancels the changes.",
     "Brightness-Contrast changes lightness and contrast; Color Balance adjusts Shadows, Midtones or Highlights with three sliders; Hue-Saturation changes the hue, lightness and saturation of one colour or of all (Master).",
     "A selection limits a command to one part of the image; without a selection, the whole image changes.",
     "Rectangle Select (R), Ellipse Select (E) and Free Select (F) make selections; Shift adds, Ctrl subtracts."
    ],
    "viDu": {
     "de": "Make only the right half of a red apple a different colour.",
     "buoc": [
      "Step 1 – Choose the Rectangle Select Tool (R) and drag a frame over the right half.",
      "Step 2 – Open Colors, Hue-Saturation (or Color Balance) and change the colour; tick Preview to check.",
      "Step 3 – Click OK: only the selected half changes; the left half stays red."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which tool would you use to select a round plate?",
      "chon": [
       "Rectangle Select",
       "Ellipse Select",
       "Free Select",
       "Crop"
      ],
      "dung": 1,
      "dap": "B. Ellipse Select Tool (shortcut E)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "brightness",
        "độ sáng"
       ],
       [
        "contrast",
        "độ tương phản"
       ],
       [
        "saturation",
        "độ bão hoà"
       ],
       [
        "selection",
        "vùng chọn"
       ]
      ],
      "dap": "1 – độ sáng; 2 – độ tương phản; 3 – độ bão hoà; 4 – vùng chọn."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Without a selection, Color Balance changes the whole image.",
        "dung": true
       },
       {
        "en": "Holding Ctrl while drawing a new selection adds to the old one.",
        "dung": false
       },
       {
        "en": "Midtones means the pixels of medium brightness.",
        "dung": true
       },
       {
        "en": "Master in Hue-Saturation changes only the red colour.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "In the textbook's Task 1, which Brightness and Contrast values were used?",
      "dap": "Brightness 42 and Contrast 59 (values that suit that photo only)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how to make only the dahlias redder.",
      "dap": "First select the dahlias with a selection tool, then use Color Balance (move Cyan – Red towards Red) or Hue-Saturation (choose R, raise Saturation); only the selection changes."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 26, trang 122–127; hướng dẫn chính thức GIMP (docs.gimp.org)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Chỉnh được độ sáng, độ tương phản, cân bằng màu, Hue-Saturation cho cả ảnh.",
      "en": "Adjusts brightness, contrast, colour balance and hue-saturation for a whole image."
     },
     {
      "vi": "Tạo được vùng chọn bằng ba công cụ; thêm, bớt vùng chọn.",
      "en": "Makes selections with the three tools; adds to and subtracts from them."
     },
     {
      "vi": "Chỉnh màu riêng cho từng vùng chọn.",
      "en": "Adjusts colours for each selection separately."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng when I…, the photo gets… để mô tả tác động.",
      "en": "Uses when I…, the photo gets… to describe effects."
     },
     {
      "vi": "Dùng đúng brightness, contrast, saturation, selection.",
      "en": "Uses brightness, contrast, saturation and selection correctly."
     }
    ],
    "exit": [
     {
      "vi": "Muốn chỉ đổi màu bầu trời, em làm gì trước?",
      "en": "What do you do first to change only the sky?"
     },
     {
      "vi": "Ba dải độ sáng của Color Balance là gì?",
      "en": "What are the three brightness ranges of Color Balance?"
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
     "vi": "Trang tin-hoc/tin11-bai26.html.",
     "en": "Page tin-hoc/tin11-bai26.html."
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
     "vi": "Kiến thức: công cụ tinh chỉnh màu sắc và công cụ chọn",
     "en": "Explain: colour adjustment and selection tools"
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
    "vi": "Bài 26. Công cụ tinh chỉnh màu sắc và công cụ chọn",
    "en": "Lesson 26. Colour adjustment tools and selection tools"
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
      "vi": "Ảnh trận đấu chụp lúc chiều muộn bị tối, màu áo đội nhà xỉn → làm theo trang tự học: Brightness-Contrast, Color Balance, Hue-Saturation, chương trình sáng và tương phản trên một điểm ảnh (Python), vùng chọn chữ nhật, elip, tự do, chương trình vùng chọn quyết định phần đổi màu → phản biện câu trả lời của AI rằng không cần vùng chọn vẫn chỉ đổi màu được áo",
      "en": "A late-afternoon match photo is dark and the home kit looks dull → follow the self-study page: Brightness-Contrast, Color Balance, Hue-Saturation, a one-pixel brightness program (Python), rectangle, ellipse and free selections, a program showing selections decide what changes → question an AI saying you can recolour just the shirts without a selection"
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
     "Good morning, class. Our kit is bright red, but in the evening photo it looks brown. Today we bring the colours back, and learn to change only the part we want.",
     "Chào cả lớp. Áo đội mình đỏ tươi mà trong ảnh chụp chiều tối lại thành nâu. Hôm nay ta lấy lại màu, và học cách chỉ đổi đúng phần mình muốn."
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
     "brightness",
     "/ˈbraɪtnəs/",
     "độ sáng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai26.html. Tên bảng chọn đúng trên GIMP là Colors (SGK in “Color”). Các con số chỉnh trong SGK chỉ hợp với ảnh mẫu; với ảnh khác, bật Preview và thử dần. Bài cũ (tin11-bai26) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng** Brightness-Contrast, Color Balance, Hue-Saturation để chỉnh sáng và màu ảnh.",
       "en": "**Use** Brightness-Contrast, Color Balance and Hue-Saturation to fix light and colour."
      },
      {
       "vi": "**Tạo** vùng chọn chữ nhật, elip, tự do; thêm, trừ vùng chọn để chỉnh riêng từng phần.",
       "en": "**Make** rectangle, ellipse and free selections; add and subtract them to edit parts."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách sửa một ảnh thiếu sáng.",
       "en": "**Describe in Vietnamese and in English** how to fix a dark photo."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai vai trò vùng chọn.",
       "en": "**Judge an AI answer**: spot a wrong idea about selections."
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
         "vi": "Kiến thức song ngữ: công cụ tinh chỉnh màu sắc và công cụ chọn",
         "en": "Key ideas in two languages: colour adjustment and selection tools"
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
         "vi": "Chẩn đoán và sửa màu ảnh; chỉnh từng vùng bằng vùng chọn.",
         "en": "Diagnose and fix photo colours; edit area by area with selections."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết công cụ tự chỉnh màu bằng AI và tự kiểm tra kết quả.",
         "en": "Know about AI auto-colour tools and check their results yourself."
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
         "vi": "brightness",
         "en": "brightness"
        },
        {
         "vi": "/ˈbraɪtnəs/",
         "en": "/ˈbraɪtnəs/"
        },
        {
         "vi": "độ sáng",
         "en": "độ sáng"
        }
       ],
       [
        {
         "vi": "contrast",
         "en": "contrast"
        },
        {
         "vi": "/ˈkɒntrɑːst/",
         "en": "/ˈkɒntrɑːst/"
        },
        {
         "vi": "độ tương phản",
         "en": "độ tương phản"
        }
       ],
       [
        {
         "vi": "balance",
         "en": "balance"
        },
        {
         "vi": "/ˈbæləns/",
         "en": "/ˈbæləns/"
        },
        {
         "vi": "cân bằng",
         "en": "cân bằng"
        }
       ],
       [
        {
         "vi": "hue",
         "en": "hue"
        },
        {
         "vi": "/hjuː/",
         "en": "/hjuː/"
        },
        {
         "vi": "tông màu",
         "en": "tông màu"
        }
       ],
       [
        {
         "vi": "saturation",
         "en": "saturation"
        },
        {
         "vi": "/ˌsætʃəˈreɪʃn/",
         "en": "/ˌsætʃəˈreɪʃn/"
        },
        {
         "vi": "độ bão hoà (độ rực màu)",
         "en": "độ bão hoà (độ rực màu)"
        }
       ],
       [
        {
         "vi": "selection",
         "en": "selection"
        },
        {
         "vi": "/sɪˈlekʃn/",
         "en": "/sɪˈlekʃn/"
        },
        {
         "vi": "vùng chọn",
         "en": "vùng chọn"
        }
       ],
       [
        {
         "vi": "ellipse",
         "en": "ellipse"
        },
        {
         "vi": "/ɪˈlɪps/",
         "en": "/ɪˈlɪps/"
        },
        {
         "vi": "hình elip",
         "en": "hình elip"
        }
       ],
       [
        {
         "vi": "preview",
         "en": "preview"
        },
        {
         "vi": "/ˈpriːvjuː/",
         "en": "/ˈpriːvjuː/"
        },
        {
         "vi": "xem trước",
         "en": "xem trước"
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
     "brightness",
     "/ˈbraɪtnəs/",
     "độ sáng"
    ],
    [
     "contrast",
     "/ˈkɒntrɑːst/",
     "độ tương phản"
    ],
    [
     "balance",
     "/ˈbæləns/",
     "cân bằng"
    ],
    [
     "hue",
     "/hjuː/",
     "tông màu"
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
    "vi": "Tình huống: ảnh trận đấu chiều muộn",
    "en": "Problem: a late-afternoon match photo"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ảnh đội nhà ăn mừng bàn thắng lúc 17 giờ 30: cả ảnh tối, tương phản thấp, áo đỏ ngả nâu. Thầy muốn ảnh sáng hơn và áo đỏ tươi, nhưng không làm cỏ sân đổi màu.",
      "en": "The goal celebration at 5:30 pm: dark, low contrast, red shirts look brown. The teacher wants it brighter with bright red shirts, but the grass must not change colour."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn chỉ áo đổi màu, trước hết cần làm gì?",
       "en": "To recolour only the shirts, what comes first?"
      },
      "chon": [
       {
        "vi": "Tạo vùng chọn quanh các áo.",
        "en": "Select the shirts."
       },
       {
        "vi": "Tăng sáng cả ảnh.",
        "en": "Brighten the whole image."
       },
       {
        "vi": "Cắt ảnh.",
        "en": "Crop the image."
       },
       {
        "vi": "Xuất tệp jpg.",
        "en": "Export a jpg."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không có vùng chọn thì lệnh tác động lên toàn bộ ảnh.",
       "en": "Without a selection, commands affect the whole image."
      }
     }
    }
   ],
   "giang": [
    [
     "Select first, then adjust.",
     "Chọn vùng trước, chỉnh sau."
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
      "vi": "Tăng độ sáng một điểm ảnh 200 200 200 thêm 80 thì kết quả là gì?",
      "en": "Adding 80 brightness to pixel 200 200 200 gives what?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 255 255 255",
       "en": "A. 255 255 255"
      },
      {
       "vi": "B. 280 280 280",
       "en": "B. 280 280 280"
      },
      {
       "vi": "C. 120 120 120",
       "en": "C. 120 120 120"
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
       "vi": "Công cụ tinh chỉnh màu sắc và công cụ chọn – trang tự học Tin 11 Bài 26",
       "en": "Colour adjustment and selection tools – Tin 11 Lesson 26 self-study page"
      },
      "url": "../tin-hoc/tin11-bai26.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu các lệnh trong bảng chọn Colors, chương trình sáng và tương phản, bảng công cụ chọn và chương trình vùng chọn.",
      "ds": [
       {
        "vi": "Chạy chương trình sáng và tương phản trên một điểm ảnh; thử 200 200 200 80 0 và giải thích kết quả 255.",
        "en": "Run the one-pixel program; try 200 200 200 80 0 and explain the 255."
       },
       {
        "vi": "Mở ảnh bình minh mẫu; dùng Brightness-Contrast rồi Color Balance, bật Preview để so sánh.",
        "en": "Open the sunrise sample; use Brightness-Contrast, then Color Balance, with Preview on."
       },
       {
        "vi": "Chạy chương trình vùng chọn (gõ color G khi chưa chọn và khi đã chọn nửa phải); chỉnh màu riêng từng vùng hoa trong ảnh vườn hoa Tết.",
        "en": "Run the selection program (color G with and without selecting the right half); recolour separate flower areas in the Tết garden photo."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Preview, compare, then apply.",
     "Xem trước, so sánh, rồi mới áp dụng."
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
        "vi": "Lệnh",
        "en": "Command"
       },
       {
        "vi": "Dùng để",
        "en": "Used to"
       }
      ],
      "hang": [
       [
        {
         "vi": "Brightness-Contrast",
         "en": "Brightness-Contrast"
        },
        {
         "vi": "chỉnh độ sáng, độ tương phản",
         "en": "adjust brightness and contrast"
        }
       ],
       [
        {
         "vi": "Color Balance",
         "en": "Color Balance"
        },
        {
         "vi": "sửa màu nổi trội ở vùng tối, trung bình, sáng",
         "en": "fix colour casts in shadows, midtones, highlights"
        }
       ],
       [
        {
         "vi": "Hue-Saturation",
         "en": "Hue-Saturation"
        },
        {
         "vi": "chỉnh tông màu, độ sáng, độ bão hoà từng màu",
         "en": "adjust hue, lightness, saturation per colour"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Small changes look natural.",
     "Chỉnh vừa phải thì ảnh tự nhiên."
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
    "vi": "Công cụ chọn",
    "en": "Selection tools"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Công cụ",
        "en": "Tool"
       },
       {
        "vi": "Vùng chọn; phím",
        "en": "Shape; key"
       }
      ],
      "hang": [
       [
        {
         "vi": "Rectangle Select",
         "en": "Rectangle Select"
        },
        {
         "vi": "chữ nhật, vuông; R",
         "en": "rectangle, square; R"
        }
       ],
       [
        {
         "vi": "Ellipse Select",
         "en": "Ellipse Select"
        },
        {
         "vi": "tròn, elip; E",
         "en": "circle, ellipse; E"
        }
       ],
       [
        {
         "vi": "Free Select",
         "en": "Free Select"
        },
        {
         "vi": "tuỳ ý; F",
         "en": "any shape; F"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Giữ Shift khi tạo vùng mới để thêm vào, Ctrl để trừ bớt; Alt+Ctrl kéo thả để cắt và di chuyển, Alt+Shift để sao chép và di chuyển.",
      "en": "Hold Shift to add, Ctrl to subtract; Alt+Ctrl drag to cut and move, Alt+Shift to copy and move."
     }
    }
   ],
   "giang": [
    [
     "Shift adds, Ctrl subtracts.",
     "Shift thêm, Ctrl bớt."
    ]
   ],
   "meo": "Năng lực số: chỉnh sửa ảnh có chủ đích, trung thực."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Chỉnh màu và chọn vùng",
    "en": "Colour and selections"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Bảng chọn Colors: Brightness-Contrast (sáng, tương phản), Color Balance (cân bằng màu theo vùng tối, trung bình, sáng), Hue-Saturation (tông màu, độ sáng, độ bão hoà).",
       "en": "Colors menu: Brightness-Contrast, Color Balance (shadows, midtones, highlights), Hue-Saturation (hue, lightness, saturation)."
      },
      {
       "vi": "Vùng chọn chia ảnh để xử lí riêng từng phần; không có vùng chọn thì lệnh tác động lên toàn bộ ảnh.",
       "en": "Selections split the image so parts can be edited; without one, commands affect everything."
      },
      {
       "vi": "Công cụ chọn: chữ nhật (R), elip (E), tự do (F); Shift thêm, Ctrl trừ; chỉnh vừa phải, bật Preview vì giá trị vượt 255 làm mất chi tiết.",
       "en": "Selection tools: rectangle (R), ellipse (E), free (F); Shift adds, Ctrl subtracts; adjust gently with Preview, since values over 255 lose detail."
      }
     ]
    }
   ],
   "giang": [
    [
     "Right tool, right area.",
     "Đúng công cụ, đúng vùng."
    ]
   ],
   "lenh": [
    [
     "Say brightness and selection in English.",
     "Nói độ sáng và vùng chọn bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "saturation",
     "/ˌsætʃəˈreɪʃn/",
     "độ bão hoà"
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
    "vi": "Ví dụ: sửa ảnh ăn mừng bàn thắng",
    "en": "Example: fixing the celebration photo"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Brightness-Contrast cho cả ảnh: tăng sáng, tăng tương phản vừa phải.",
       "en": "Brightness-Contrast on the whole image: a little brighter, a little more contrast."
      },
      {
       "vi": "Free Select quanh các áo đỏ (giữ Shift để thêm từng áo), rồi Hue-Saturation chọn R, tăng Saturation.",
       "en": "Free Select around the red shirts (Shift to add each), then Hue-Saturation on R, raise Saturation."
      },
      {
       "vi": "Bỏ vùng chọn (Select → None) trước khi làm việc khác.",
       "en": "Remove the selection (Select → None) before other work."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Deselect when you are done.",
     "Xong việc thì bỏ vùng chọn."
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
      "vi": "Câu hỏi: muốn áo đỏ tươi hơn mà cỏ không đổi màu, làm thế nào? Chatbot trả lời: Cứ dùng Hue-Saturation tăng màu đỏ cho cả ảnh, không cần vùng chọn, vì GIMP tự biết chỉ đổi phần áo.",
      "en": "Question: how do I brighten the red shirts without changing the grass? The chatbot says: Use Hue-Saturation on the whole image; no selection needed, GIMP knows to change only the shirts."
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
        "vi": "Không có vùng chọn thì lệnh tác động lên toàn bộ ảnh; phải chọn vùng áo trước nếu chỉ muốn áo đổi.",
        "en": "Without a selection, the command affects the whole image; select the shirts first."
       },
       {
        "vi": "Đúng, GIMP tự nhận ra áo.",
        "en": "It's right; GIMP finds the shirts."
       },
       {
        "vi": "Sai vì phải dùng công cụ cắt.",
        "en": "Wrong because Crop is needed."
       },
       {
        "vi": "Sai vì không đổi màu được.",
        "en": "Wrong because colours can't change."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy chương trình vùng chọn trên trang tự học để kiểm chứng.",
       "en": "Run the selection program on the self-study page."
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
       "vi": "Muốn chọn quả bóng tròn trong ảnh, dùng công cụ nào?",
       "en": "Which tool selects a round ball?"
      },
      "chon": [
       {
        "vi": "Ellipse Select (E).",
        "en": "Ellipse Select (E)."
       },
       {
        "vi": "Rectangle Select (R).",
        "en": "Rectangle Select (R)."
       },
       {
        "vi": "Crop.",
        "en": "Crop."
       },
       {
        "vi": "Scale.",
        "en": "Scale."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giữ Shift khi kéo để được hình tròn.",
       "en": "Hold Shift while dragging for a circle."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 26 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 26 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sửa một ảnh hoạt động của lớp",
    "en": "Fixing a class activity photo"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một ảnh thiếu sáng của lớp, chỉnh sáng, tương phản, cân bằng màu.",
       "en": "Pick a dark class photo; fix brightness, contrast, colour balance."
      },
      {
       "vi": "Dùng vùng chọn để chỉnh màu riêng một chi tiết.",
       "en": "Use a selection to recolour one detail."
      },
      {
       "vi": "Mô tả từng bước bằng tiếng Anh.",
       "en": "Describe each step in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: chỉnh màu ảnh tin tức thế nào thì vẫn trung thực?",
      "en": "Discuss: how much colour editing keeps a news photo honest?"
     }
    }
   ],
   "giang": [
    [
     "Share before and after.",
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
        "brightness",
        "độ sáng"
       ],
       [
        "contrast",
        "độ tương phản"
       ],
       [
        "balance",
        "cân bằng"
       ],
       [
        "hue",
        "tông màu"
       ],
       [
        "saturation",
        "độ bão hoà (độ rực màu)"
       ],
       [
        "selection",
        "vùng chọn"
       ],
       [
        "ellipse",
        "hình elip"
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
       "vi": "Brightness-Contrast dùng để làm gì?",
       "en": "What is Brightness-Contrast for?"
      },
      {
       "vi": "Không có vùng chọn thì lệnh tác động lên đâu?",
       "en": "Without a selection, what does a command affect?"
      },
      {
       "vi": "Giữ phím gì để thêm vào vùng chọn?",
       "en": "Which key adds to a selection?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: toàn bộ ảnh. Câu 3: Shift.",
      "en": "Answer to question 2: the whole image. Question 3: Shift."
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
      "vi": "Bài sau: công cụ vẽ và một số ứng dụng. Về nhà hoàn thành ảnh và làm đề tự luyện.",
      "en": "Next lesson: painting tools and uses. At home, finish your photo and do the practice test."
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
