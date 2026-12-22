/* Bài giảng song ngữ – Bài 31. Thực hành tạo phim hoạt hình – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai31.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: kịch bản phải khả thi, phù hợp tính năng của phần mềm làm phim; bảng kịch bản gồm phân cảnh, hình ảnh, lời thoại hoặc âm thanh, phụ đề; ảnh nhân vật đặt tên Anh 1, Anh 2, Anh 3; phân cảnh thiếu thời gian thì tăng Duration (Storyboard) hoặc kéo rộng (Timeline); ghi âm lời thoại bằng Record Narration.
   Bài cũ tin11-bai31 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai31-moi",
 "tomTat": "../tin-hoc/tin11-bai31.html",
 "tieuDe": {
  "vi": "Bài 31. Thực hành tạo phim hoạt hình (khung Góc Lý Tin)",
  "en": "Lesson 31. Practice: making an animated film (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 3 tiết, thầy có thể tách phần luyện tập, vận dụng sang tiết 3",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có VideoPad, micro và Python; ảnh nhân vật tự vẽ.",
     "en": "Computers with VideoPad, a microphone and Python; self-drawn characters."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 31. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS viết kịch bản và lời thoại bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 31. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss write the script and dialogue in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 31 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "animation",
     "am": "/ˌænɪˈmeɪʃn/",
     "nghia": "phim hoạt hình",
     "cau": "Our animation is about keeping the school clean."
    },
    {
     "tu": "script",
     "am": "/skrɪpt/",
     "nghia": "kịch bản",
     "cau": "Write the script before you make the film."
    },
    {
     "tu": "character",
     "am": "/ˈkærəktə(r)/",
     "nghia": "nhân vật",
     "cau": "Each character has a short line of dialogue."
    },
    {
     "tu": "dialogue",
     "am": "/ˈdaɪəlɒɡ/",
     "nghia": "lời thoại, hội thoại",
     "cau": "The dialogue must match the scene."
    },
    {
     "tu": "narration",
     "am": "/nəˈreɪʃn/",
     "nghia": "lời thuyết minh, lời đọc",
     "cau": "Record the narration while you watch the preview."
    },
    {
     "tu": "record",
     "am": "/rɪˈkɔːd/",
     "nghia": "ghi âm",
     "cau": "Click the red button to record."
    },
    {
     "tu": "feasible",
     "am": "/ˈfiːzəbl/",
     "nghia": "khả thi",
     "cau": "A good script is feasible with the software we have."
    },
    {
     "tu": "feedback",
     "am": "/ˈfiːdbæk/",
     "nghia": "góp ý, phản hồi",
     "cau": "Give your friends feedback on their films."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả phân cảnh",
       "en": "Describing a scene"
      },
      "mau": [
       "In scene 1, Tu and Lan are in the corridor.",
       "The subtitle says: Saturday noon, at the club."
      ]
     },
     {
      "chucNang": {
       "vi": "Góp ý phim",
       "en": "Giving feedback"
      },
      "mau": [
       "The dialogue is clear, but scene 2 is too short.",
       "I suggest adding a transition here."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu trình tự",
       "en": "Describing a sequence"
      },
      "mau": [
       "First we record, then we add subtitles.",
       "Finally we export the film."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh Video Maker Wizard, Record Narration, At the end of sequence, Audio filename, Close, Subtitles, Apply, Export Video và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read Video Maker Wizard, Record Narration, At the end of sequence, Audio filename, Close, Subtitles, Apply and Export Video, and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Ba nhiệm vụ: xây dựng kịch bản 4 cột và chuẩn bị tư liệu; tạo phim bằng Video Maker Wizard; ghi âm lời thoại (Record Narration), căn chỉnh thời lượng, thêm phụ đề, lưu và xuất phim.",
     "en": "Three tasks: writing a 4-column script and preparing media; making the film with Video Maker Wizard; recording dialogue (Record Narration), timing scenes, adding subtitles, saving and exporting."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả phân cảnh, góp ý, nêu trình tự.",
     "en": "Use the frames in b) to describe scenes, give feedback and describe a sequence."
    },
    "cognition": {
     "vi": "Lập kịch bản khả thi; ước lượng thời lượng lời thoại; khớp lời thoại, phụ đề với phân cảnh; tự đánh giá và góp ý.",
     "en": "Plan a feasible script; estimate speaking time; match dialogue and subtitles with scenes; self-assess and give feedback."
    },
    "culture": {
     "vi": "Chủ đề phim: bảo vệ môi trường, nếp sống văn minh, ứng xử nơi công cộng, tình bạn; tôn trọng bản quyền ảnh và nhạc.",
     "en": "Film topics: the environment, civilised behaviour, public manners, friendship; respecting image and music copyright."
    }
   },
   "phieu": {
    "tomTat": [
     "A detailed script has four columns: scene, image, dialogue or sound, and subtitle; it must be feasible with the software.",
     "Make the film from the images with Video Maker Wizard, then set scene durations and transitions in Storyboard view.",
     "Home, Record, Record Narration: choose At the end of sequence, type the audio filename, click the red button and speak while watching the preview.",
     "Match scene widths with the dialogue in Timeline, add subtitles (Sequence, Subtitles, Add, Apply), save the .vpj and use Export Video."
    ],
    "viDu": {
     "de": "Record the dialogue for a 3-scene film and save it as Loi thoai.",
     "buoc": [
      "Step 1 – Home, the arrow next to Record, Record Narration.",
      "Step 2 – Choose At the end of sequence and type Loi thoai in Audio filename.",
      "Step 3 – Click the red button, read each line while watching the scene, click the square button, then Close."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which command opens the dialog for recording dialogue?",
      "chon": [
       "Export Video",
       "Record Narration",
       "Subtitles",
       "Video Maker"
      ],
      "dung": 1,
      "dap": "B. Home, Record, Record Narration."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "script",
        "kịch bản"
       ],
       [
        "character",
        "nhân vật"
       ],
       [
        "narration",
        "lời thuyết minh"
       ],
       [
        "feedback",
        "góp ý"
       ]
      ],
      "dap": "1 – kịch bản; 2 – nhân vật; 3 – lời thuyết minh; 4 – góp ý."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A .vpj project file can be played on any phone.",
        "dung": false
       },
       {
        "en": "After you stop recording, the audio file appears in the media bin.",
        "dung": true
       },
       {
        "en": "To match dialogue, change scene widths in Timeline.",
        "dung": true
       },
       {
        "en": "A script does not need to fit the software's features.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A film has 8 scenes of 15 seconds and an intro and outro of 10 seconds each. Is it under 3 minutes?",
      "dap": "8 x 15 + 10 + 10 = 140 seconds, which is under 180 seconds."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should watch the preview while you record the dialogue.",
      "dap": "So each line is spoken during its own scene; otherwise the dialogue drifts away from the pictures."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 31, trang 148–150; trợ giúp chính thức VideoPad (nchsoftware.com)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết được kịch bản 4 cột khả thi và chuẩn bị đủ tư liệu.",
      "en": "Writes a feasible 4-column script and prepares the media."
     },
     {
      "vi": "Tạo phim từ ảnh, ghi âm lời thoại khớp phân cảnh.",
      "en": "Makes a film from images and records dialogue that matches the scenes."
     },
     {
      "vi": "Thêm phụ đề, lưu dự án và xuất bản phim.",
      "en": "Adds subtitles, saves the project and exports the film."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng In scene…, First… then… finally… để mô tả.",
      "en": "Uses In scene… and First… then… finally… to describe."
     },
     {
      "vi": "Dùng đúng script, dialogue, narration, feedback.",
      "en": "Uses script, dialogue, narration and feedback correctly."
     }
    ],
    "exit": [
     {
      "vi": "Kịch bản chi tiết gồm những cột nào?",
      "en": "Which columns does a detailed script have?"
     },
     {
      "vi": "Ba bước của Nhiệm vụ 3 theo thứ tự?",
      "en": "What are the three steps of Task 3, in order?"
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
     "vi": "Trang tin-hoc/tin11-bai31.html.",
     "en": "Page tin-hoc/tin11-bai31.html."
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
     "vi": "Kiến thức: tạo phim hoạt hình",
     "en": "Explain: making an animated film"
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
    "vi": "Bài 31. Thực hành tạo phim hoạt hình",
    "en": "Lesson 31. Practice: making an animated film"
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
      "vi": "CLB muốn một phim hoạt hình ngắn nhắc cầu thủ chơi đẹp, không cãi trọng tài → làm theo trang tự học: phim hoạt hình của Nam, xây dựng kịch bản khả thi, ví dụ kịch bản nếp sống văn minh, chuẩn bị ảnh nhân vật, chương trình kiểm tra lời thoại có kịp nói trong phân cảnh (Python), ghi âm lời thoại (Record Narration), phụ đề, xuất phim → phản biện câu trả lời của AI rằng lời thoại dài thì cứ nói nhanh hơn",
      "en": "The club wants a short cartoon reminding players to play fair and respect referees → follow the self-study page: Nam's cartoon, writing a feasible script, a civic-behaviour script example, preparing character images, a program checking dialogue fits each scene (Python), Record Narration, subtitles, export → question an AI saying long lines should just be spoken faster"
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
     "Good morning, class. Fair play is easier to remember when a funny cartoon shows it. Today we write, voice and build our own short animated film.",
     "Chào cả lớp. Tinh thần chơi đẹp dễ nhớ hơn khi có một phim hoạt hình vui kể lại. Hôm nay ta viết kịch bản, lồng tiếng và dựng phim hoạt hình ngắn của mình."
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
     "animation",
     "/ˌænɪˈmeɪʃn/",
     "phim hoạt hình"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai31.html. Ảnh nhân vật tự vẽ bằng Inkscape (Tin 10) hoặc GIMP; ảnh trên Internet cần chú ý bản quyền. Ghi âm cần micro và nơi yên tĩnh; chỉ dùng giọng của học sinh khi các em đồng ý. Bài cũ (tin11-bai31) vẫn giữ để so sánh."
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
       "vi": "**Xây dựng** kịch bản phim hoạt hình khả thi và chuẩn bị tư liệu.",
       "en": "**Write** a feasible cartoon script and prepare media."
      },
      {
       "vi": "**Tạo** phim hoạt hình có nhân vật, lời thoại ghi âm, phụ đề, thời lượng hợp lí.",
       "en": "**Make** a cartoon with characters, recorded dialogue, subtitles and good timing."
      },
      {
       "vi": "**Trình bày bằng tiếng Việt và tiếng Anh** kịch bản và sản phẩm của nhóm.",
       "en": "**Present in Vietnamese and in English** the script and film."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện cách xử lí sai khi lời thoại quá dài.",
       "en": "**Judge an AI answer**: spot a bad fix for long dialogue."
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
         "vi": "Kiến thức song ngữ: tạo phim hoạt hình",
         "en": "Key ideas in two languages: making an animated film"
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
         "vi": "Làm sản phẩm số theo kịch bản; hợp tác nhóm; tôn trọng bản quyền ảnh, nhạc.",
         "en": "Make a digital product from a script; work in teams; respect image and music copyright."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết giọng đọc AI (chuyển văn bản thành giọng nói) và dùng có trách nhiệm.",
         "en": "Know AI voices (text to speech) and use them responsibly."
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
         "vi": "animation",
         "en": "animation"
        },
        {
         "vi": "/ˌænɪˈmeɪʃn/",
         "en": "/ˌænɪˈmeɪʃn/"
        },
        {
         "vi": "phim hoạt hình",
         "en": "phim hoạt hình"
        }
       ],
       [
        {
         "vi": "script",
         "en": "script"
        },
        {
         "vi": "/skrɪpt/",
         "en": "/skrɪpt/"
        },
        {
         "vi": "kịch bản",
         "en": "kịch bản"
        }
       ],
       [
        {
         "vi": "character",
         "en": "character"
        },
        {
         "vi": "/ˈkærəktə(r)/",
         "en": "/ˈkærəktə(r)/"
        },
        {
         "vi": "nhân vật",
         "en": "nhân vật"
        }
       ],
       [
        {
         "vi": "dialogue",
         "en": "dialogue"
        },
        {
         "vi": "/ˈdaɪəlɒɡ/",
         "en": "/ˈdaɪəlɒɡ/"
        },
        {
         "vi": "lời thoại, hội thoại",
         "en": "lời thoại, hội thoại"
        }
       ],
       [
        {
         "vi": "narration",
         "en": "narration"
        },
        {
         "vi": "/nəˈreɪʃn/",
         "en": "/nəˈreɪʃn/"
        },
        {
         "vi": "lời thuyết minh, lời đọc",
         "en": "lời thuyết minh, lời đọc"
        }
       ],
       [
        {
         "vi": "record",
         "en": "record"
        },
        {
         "vi": "/rɪˈkɔːd/",
         "en": "/rɪˈkɔːd/"
        },
        {
         "vi": "ghi âm",
         "en": "ghi âm"
        }
       ],
       [
        {
         "vi": "feasible",
         "en": "feasible"
        },
        {
         "vi": "/ˈfiːzəbl/",
         "en": "/ˈfiːzəbl/"
        },
        {
         "vi": "khả thi",
         "en": "khả thi"
        }
       ],
       [
        {
         "vi": "feedback",
         "en": "feedback"
        },
        {
         "vi": "/ˈfiːdbæk/",
         "en": "/ˈfiːdbæk/"
        },
        {
         "vi": "góp ý, phản hồi",
         "en": "góp ý, phản hồi"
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
     "animation",
     "/ˌænɪˈmeɪʃn/",
     "phim hoạt hình"
    ],
    [
     "script",
     "/skrɪpt/",
     "kịch bản"
    ],
    [
     "character",
     "/ˈkærəktə(r)/",
     "nhân vật"
    ],
    [
     "dialogue",
     "/ˈdaɪəlɒɡ/",
     "lời thoại, hội thoại"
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
    "vi": "Tình huống: phim hoạt hình chơi đẹp",
    "en": "Problem: a fair-play cartoon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhóm viết kịch bản 3 cảnh: cầu thủ cãi trọng tài, đồng đội khuyên bình tĩnh, hai bên bắt tay. Cảnh 2 có lời thoại dài nhưng chỉ đặt 3 giây, chưa nói hết đã sang cảnh khác.",
      "en": "The group writes 3 scenes: a player argues with the referee, a teammate calms him, they shake hands. Scene 2 has long dialogue but only 3 seconds, so it cuts off."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sửa thế nào cho hợp lí?",
       "en": "What is the right fix?"
      },
      "chon": [
       {
        "vi": "Tăng thời lượng cảnh 2 ở ô Duration hoặc rút gọn lời thoại.",
        "en": "Lengthen scene 2 in Duration or shorten the line."
       },
       {
        "vi": "Nói thật nhanh.",
        "en": "Speak very fast."
       },
       {
        "vi": "Xoá cảnh 2.",
        "en": "Delete scene 2."
       },
       {
        "vi": "Bỏ phụ đề.",
        "en": "Remove subtitles."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Kịch bản phải khả thi và khớp thời lượng.",
       "en": "The script must be feasible and fit the timing."
      }
     }
    }
   ],
   "giang": [
    [
     "Let the scene breathe.",
     "Cho phân cảnh đủ thời gian."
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
      "vi": "Thành phần nào của phim hoạt hình chưa học ở Bài 29, 30?",
      "en": "Which part of the cartoon wasn't covered in Lessons 29–30?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ghi âm lời thoại",
       "en": "A. Recording dialogue"
      },
      {
       "vi": "B. Phụ đề",
       "en": "B. Subtitles"
      },
      {
       "vi": "C. Chuyển cảnh",
       "en": "C. Transitions"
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
       "vi": "Thực hành tạo phim hoạt hình – trang tự học Tin 11 Bài 31",
       "en": "Making an animated film – Tin 11 Lesson 31 self-study page"
      },
      "url": "../tin-hoc/tin11-bai31.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng kịch bản của Nam, ví dụ kịch bản nếp sống văn minh, chương trình kiểm tra lời thoại và các bước ghi âm, phụ đề, xuất phim.",
      "ds": [
       {
        "vi": "Viết kịch bản 3–4 phân cảnh theo bảng: hình ảnh, lời thoại hoặc âm thanh, phụ đề; kiểm tra tính khả thi.",
        "en": "Write a 3–4 scene script: image, dialogue or sound, subtitle; check it is feasible."
       },
       {
        "vi": "Chạy chương trình kiểm tra lời thoại có kịp nói; sửa phân cảnh bị báo thiếu thời gian.",
        "en": "Run the dialogue-timing program; fix any scene flagged as too short."
       },
       {
        "vi": "Đưa ảnh nhân vật vào VideoPad, ghi âm lời thoại bằng Record Narration, thêm phụ đề, xuất phim .mp4.",
        "en": "Add characters in VideoPad, record dialogue with Record Narration, add subtitles, export .mp4."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Script, check, record, export.",
     "Viết kịch bản, kiểm tra, ghi âm, xuất phim."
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
        "vi": "Cảnh",
        "en": "Scene"
       },
       {
        "vi": "Hình ảnh; lời thoại; phụ đề",
        "en": "Image; dialogue; subtitle"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Minh cầm vỏ hộp sữa cạnh bồn hoa; “Ném tạm vào bồn hoa cho nhanh!”; Giờ ra chơi, sân trường",
         "en": "Minh with a milk carton by a flowerbed; “I'll just toss it here!”; Break time, schoolyard"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Hoa chỉ tay về thùng rác; “Thùng rác ở ngay kia kìa, cậu ơi!”; không có",
         "en": "Hoa points to the bin; “The bin's right there!”; none"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "Minh bỏ rác vào thùng, hai bạn cười; “Cảm ơn cậu nhé!”; Giữ gìn trường lớp xanh – sạch – đẹp",
         "en": "Minh uses the bin, both smile; “Thanks!”; Keep our school green and clean"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Short scenes, clear message.",
     "Cảnh ngắn, thông điệp rõ."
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
    "vi": "Kịch bản khả thi và chuẩn bị tư liệu",
    "en": "A feasible script and media"
   },
   "khoi": [
    {
     "p": {
      "vi": "Kịch bản phải khả thi, phù hợp với tính năng của phần mềm làm phim đang dùng: nhân vật là ảnh tĩnh, chuyển động bằng chuyển cảnh, lời thoại bằng ghi âm và phụ đề.",
      "en": "A script must be feasible for the software: characters are still images, movement comes from transitions, dialogue from recordings and subtitles."
     }
    },
    {
     "p": {
      "vi": "Chủ đề gợi ý: môi trường, nếp sống văn minh, ứng xử nơi công cộng, tấm gương đạo đức, tình bạn. Ảnh nhân vật tự vẽ bằng Inkscape hoặc GIMP, đặt tên Anh 1, Anh 2, Anh 3.",
      "en": "Suggested themes: environment, civic behaviour, public manners, role models, friendship. Draw characters in Inkscape or GIMP and name them Anh 1, Anh 2, Anh 3."
     }
    }
   ],
   "giang": [
    [
     "Plan within what the tool can do.",
     "Lên kế hoạch trong khả năng của công cụ."
    ]
   ],
   "meo": "Năng lực số: sáng tạo sản phẩm số; tôn trọng bản quyền; hợp tác nhóm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phim hoạt hình",
    "en": "Animated films"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phim hoạt hình gồm các phân cảnh có nhân vật, lời thoại (ghi âm bằng Record Narration), phụ đề, nhạc và chuyển cảnh.",
       "en": "A cartoon has scenes with characters, dialogue (Record Narration), subtitles, music and transitions."
      },
      {
       "vi": "Kịch bản phải khả thi; bảng kịch bản ghi hình ảnh, lời thoại hoặc âm thanh, phụ đề cho từng phân cảnh.",
       "en": "The script must be feasible; the table lists image, dialogue or sound and subtitle per scene."
      },
      {
       "vi": "Lời thoại phải kịp nói trong phân cảnh: tăng Duration hoặc kéo rộng trên Timeline; lưu .vpj, xuất .mp4.",
       "en": "Dialogue must fit the scene: raise Duration or drag on Timeline; save .vpj, export .mp4."
      }
     ]
    }
   ],
   "giang": [
    [
     "Tell a small story well.",
     "Kể tốt một câu chuyện nhỏ."
    ]
   ],
   "lenh": [
    [
     "Say script and narration in English.",
     "Nói kịch bản và lời thuyết minh bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "script",
     "/skrɪpt/",
     "kịch bản"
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
    "vi": "Ví dụ: phim chơi đẹp của CLB",
    "en": "Example: the club's fair-play cartoon"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cảnh 1 (5 giây): cầu thủ áo đỏ chỉ tay vào trọng tài; phụ đề “Phút 80, trận bán kết”.",
       "en": "Scene 1 (5 s): a red-shirted player points at the referee; subtitle “80th minute, semi-final”."
      },
      {
       "vi": "Cảnh 2 (7 giây): đội trưởng: “Bình tĩnh nào, mình tôn trọng trọng tài nhé!”",
       "en": "Scene 2 (7 s): the captain: “Calm down, let's respect the referee!”"
      },
      {
       "vi": "Cảnh 3 (5 giây): hai đội bắt tay; phụ đề “Chơi đẹp là chiến thắng lớn nhất”.",
       "en": "Scene 3 (5 s): the teams shake hands; subtitle “Fair play is the biggest win”."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Fair play on screen, fair play on the pitch.",
     "Chơi đẹp trên phim, chơi đẹp trên sân."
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
      "vi": "Câu hỏi: lời thoại cảnh 2 không kịp nói trong 3 giây, em xử lí sao? Chatbot trả lời: Cứ ghi âm với tốc độ thật nhanh cho vừa 3 giây, không cần đổi thời lượng cảnh.",
      "en": "Question: scene 2's line doesn't fit in 3 seconds; what do I do? The chatbot says: Record it really fast to fit 3 seconds; don't change the scene length."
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
        "vi": "Nói quá nhanh khiến người xem không nghe, không đọc kịp; nên tăng thời lượng (Duration hoặc kéo trên Timeline) hoặc rút gọn câu.",
        "en": "Speaking too fast leaves viewers unable to follow; lengthen the scene (Duration or Timeline) or shorten the line."
       },
       {
        "vi": "Đúng, nói nhanh là cách tốt nhất.",
        "en": "It's right; speak fast."
       },
       {
        "vi": "Sai vì phải xoá lời thoại.",
        "en": "Wrong because dialogue must go."
       },
       {
        "vi": "Sai vì phim hoạt hình không có tiếng.",
        "en": "Wrong because cartoons are silent."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy chương trình kiểm tra lời thoại trên trang tự học.",
       "en": "Run the dialogue-timing program on the self-study page."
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
       "vi": "Ghi âm lời thoại trong VideoPad dùng chức năng nào?",
       "en": "Which VideoPad feature records dialogue?"
      },
      "chon": [
       {
        "vi": "Record Narration.",
        "en": "Record Narration."
       },
       {
        "vi": "Replace File.",
        "en": "Replace File."
       },
       {
        "vi": "Subtitles.",
        "en": "Subtitles."
       },
       {
        "vi": "Video Maker Wizard.",
        "en": "Video Maker Wizard."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cần micro và nơi yên tĩnh.",
       "en": "You need a microphone and a quiet room."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 31 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 31 practice test with solutions on Góc Lý Tin."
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
    "vi": "Dự án phim hoạt hình của nhóm",
    "en": "The group's cartoon project"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn chủ đề (chơi đẹp, môi trường, nếp sống văn minh) và viết kịch bản 3–4 cảnh.",
       "en": "Choose a theme (fair play, environment, civic behaviour) and write 3–4 scenes."
      },
      {
       "vi": "Vẽ nhân vật, ghi âm lời thoại, thêm phụ đề, xuất phim .mp4.",
       "en": "Draw characters, record dialogue, add subtitles, export .mp4."
      },
      {
       "vi": "Giới thiệu phim bằng tiếng Anh và nhận góp ý của lớp.",
       "en": "Present the film in English and collect feedback."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: làm sao để phim ngắn mà thông điệp vẫn rõ?",
      "en": "Discuss: how can a short film still send a clear message?"
     }
    }
   ],
   "giang": [
    [
     "Show your film and give feedback.",
     "Chiếu phim và góp ý cho nhau."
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
        "animation",
        "phim hoạt hình"
       ],
       [
        "script",
        "kịch bản"
       ],
       [
        "character",
        "nhân vật"
       ],
       [
        "dialogue",
        "lời thoại, hội thoại"
       ],
       [
        "narration",
        "lời thuyết minh, lời đọc"
       ],
       [
        "record",
        "ghi âm"
       ],
       [
        "feasible",
        "khả thi"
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
       "vi": "Vì sao kịch bản phải khả thi?",
       "en": "Why must the script be feasible?"
      },
      {
       "vi": "Lời thoại không kịp nói thì làm gì?",
       "en": "What if dialogue doesn't fit?"
      },
      {
       "vi": "Ghi âm lời thoại bằng chức năng nào?",
       "en": "Which feature records dialogue?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: tăng thời lượng hoặc rút gọn câu. Câu 3: Record Narration.",
      "en": "Answer to question 2: lengthen the scene or shorten the line. Question 3: Record Narration."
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
      "vi": "Kết thúc chương trình Tin học 11. Về nhà hoàn thiện phim của nhóm và làm đề tự luyện.",
      "en": "This completes Informatics 11. At home, finish your group film and do the practice test."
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
