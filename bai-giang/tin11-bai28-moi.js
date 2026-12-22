/* Bài giảng song ngữ – Bài 28. Tạo ảnh động – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai28.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: mở tệp làm lớp mới bằng File → Open as Layers; khoá điểm ảnh, vị trí và kích thước, kênh alpha; Ctrl + nháy chọn nhiều lớp; Merge Down gộp với lớp ngay dưới, lớp dưới cùng không Merge Down được; GIMP hiện các lớp từ dưới lên làm khung hình; xuất gif chọn As animation; thời gian khung hình ghi trong tên lớp, ví dụ (1000ms).
   Bài cũ tin11-bai28 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai28-moi",
 "tomTat": "../tin-hoc/tin11-bai28.html",
 "tieuDe": {
  "vi": "Bài 28. Tạo ảnh động (khung Góc Lý Tin)",
  "en": "Lesson 28. Creating animated images (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có GIMP và Python; vài ảnh quả bóng mẫu.",
     "en": "Computers with GIMP and Python; a few sample ball images."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của GIMP và một phần Worksheet 28. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS mô tả các khung hình của một ảnh động bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, GIMP's English interface and part of Worksheet 28. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss describe the frames of an animation in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 28 và giao diện GIMP; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "animation",
     "am": "/ˌænɪˈmeɪʃn/",
     "nghia": "ảnh động, hoạt hình",
     "cau": "A gif animation shows frames one after another."
    },
    {
     "tu": "frame",
     "am": "/freɪm/",
     "nghia": "khung hình",
     "cau": "Each layer becomes one frame."
    },
    {
     "tu": "merge",
     "am": "/mɜːdʒ/",
     "nghia": "gộp",
     "cau": "Merge Down joins a layer with the one below."
    },
    {
     "tu": "lock",
     "am": "/lɒk/",
     "nghia": "khoá",
     "cau": "Lock the pixels so you do not paint by mistake."
    },
    {
     "tu": "delay",
     "am": "/dɪˈleɪ/",
     "nghia": "thời gian chờ",
     "cau": "The delay between frames is 100 milliseconds."
    },
    {
     "tu": "loop",
     "am": "/luːp/",
     "nghia": "lặp lại",
     "cau": "Tick Loop forever to repeat the animation."
    },
    {
     "tu": "duplicate",
     "am": "/ˈdjuːplɪkeɪt/",
     "nghia": "nhân đôi",
     "cau": "Duplicate the layer before you change it."
    },
    {
     "tu": "rotate",
     "am": "/rəʊˈteɪt/",
     "nghia": "xoay",
     "cau": "Rotate the copy by 45 degrees."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả khung hình",
       "en": "Describing frames"
      },
      "mau": [
       "In frame 1, the top stroke is light.",
       "In each new frame, the light stroke moves one step clockwise."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính thời gian",
       "en": "Calculating time"
      },
      "mau": [
       "Frame 2 is shown for 1000 milliseconds, which is one second.",
       "One loop lasts 17.5 seconds."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu trình tự",
       "en": "Giving a sequence"
      },
      "mau": [
       "First I duplicate the layer, then I flip the copy.",
       "After that, I merge it down."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh Open as Layers, Merge Down, Duplicate Layers, Playback, Export As, As animation, Loop forever và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read Open as Layers, Merge Down, Duplicate Layers, Playback, Export As, As animation and Loop forever, and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Ảnh động gif từ lớp ảnh; mở tệp làm lớp, khoá lớp, chọn nhiều lớp, gộp lớp; đặt thời gian khung hình bằng (Xms); xuất gif với As animation, Loop forever; hiệu ứng Blend; vẽ và tạo biểu tượng chờ.",
     "en": "Gif animations from layers; opening files as layers, locking, selecting several layers, merging; setting frame times with (Xms); exporting a gif with As animation and Loop forever; the Blend effect; drawing and animating a loading icon."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả khung hình, tính thời gian, nêu trình tự.",
     "en": "Use the frames in b) to describe frames, calculate time and give sequences."
    },
    "cognition": {
     "vi": "Phân tích ảnh động thành các khung hình; tính thời gian một lượt; suy luận số khung hình Blend tạo ra.",
     "en": "Break an animation into frames; calculate the time of one loop; work out how many frames Blend makes."
    },
    "culture": {
     "vi": "Ảnh gif, nhãn dán trong tin nhắn; tôn trọng bản quyền khi dùng ảnh của người khác làm ảnh động.",
     "en": "Gifs and stickers in messages; respecting copyright when animating other people's pictures."
    }
   },
   "phieu": {
    "tomTat": [
     "GIMP makes a gif from layers: each layer is one frame, shown in order from the bottom layer up.",
     "Useful layer operations: File, Open as Layers; lock a layer; select several layers with Ctrl or Shift; Merge Down joins a layer with the one below.",
     "Add (Xms) after a layer name to show that frame for X milliseconds; other frames use the default delay set when exporting.",
     "File, Export As, a name ending in .gif, then tick As animation (and Loop forever to repeat) and click Export."
    ],
    "viDu": {
     "de": "Layers bottom up: Frame 1, Frame 2 (1000ms), Frame 3 (500ms); default delay 2000 ms. How long is one loop?",
     "buoc": [
      "Step 1 – Frame 1 has no (Xms), so it uses 2000 ms.",
      "Step 2 – Frame 2 uses 1000 ms and Frame 3 uses 500 ms.",
      "Step 3 – One loop lasts 2000 + 1000 + 500 = 3500 ms, that is 3.5 seconds."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which layer cannot use Merge Down?",
      "chon": [
       "The top layer",
       "A hidden layer",
       "The bottom layer",
       "A locked layer"
      ],
      "dung": 2,
      "dap": "C. The bottom layer: there is no layer below it."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "frame",
        "khung hình"
       ],
       [
        "merge",
        "gộp"
       ],
       [
        "loop",
        "lặp lại"
       ],
       [
        "delay",
        "thời gian chờ"
       ]
      ],
      "dap": "1 – khung hình; 2 – gộp; 3 – lặp lại; 4 – thời gian chờ."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The top layer is shown first in the animation.",
        "dung": false
       },
       {
        "en": "A layer named Frame 2 (1500ms) is shown for 1.5 seconds.",
        "dung": true
       },
       {
        "en": "Without As animation, the exported gif does not move.",
        "dung": true
       },
       {
        "en": "The default delay applies to every frame, even those with (Xms).",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "An image has 5 layers. You use Blend with 5 intermediate frames. How many intermediate frames does GIMP make (following the textbook)?",
      "dap": "Layer 1 is the background; 4 source layers give 3 changes; 3 × 5 = 15 intermediate frames."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how the 8 frames of the loading icon are made.",
      "dap": "Each frame is a copy of the circle with one stroke in a different colour; the different stroke moves one step clockwise in each new frame, so the circle seems to spin."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 28, trang 133–136; hướng dẫn chính thức GIMP (docs.gimp.org)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thực hiện được các thao tác mở tệp làm lớp, khoá, gộp lớp.",
      "en": "Opens files as layers, locks and merges layers."
     },
     {
      "vi": "Đặt được thời gian khung hình và xuất được tệp gif động.",
      "en": "Sets frame times and exports an animated gif."
     },
     {
      "vi": "Tạo được biểu tượng chờ 8 khung hình.",
      "en": "Makes an 8-frame loading icon."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng In frame…, … moves one step… để mô tả khung hình.",
      "en": "Uses In frame… and … moves one step… to describe frames."
     },
     {
      "vi": "Dùng đúng frame, delay, loop, merge.",
      "en": "Uses frame, delay, loop and merge correctly."
     }
    ],
    "exit": [
     {
      "vi": "Ảnh động hiện các lớp theo thứ tự nào?",
      "en": "In what order does an animation show the layers?"
     },
     {
      "vi": "Muốn khung hình hiện 0,5 giây, em đặt tên lớp thế nào?",
      "en": "How do you name a layer so its frame shows for half a second?"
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
     "vi": "Trang tin-hoc/tin11-bai28.html.",
     "en": "Page tin-hoc/tin11-bai28.html."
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
     "vi": "Kiến thức: tạo ảnh động",
     "en": "Explain: making animated images"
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
    "vi": "Bài 28. Tạo ảnh động",
    "en": "Lesson 28. Creating animated images"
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
      "vi": "CLB muốn một biểu tượng quả bóng xoay để đặt lên trang web của giải → làm theo trang tự học: ảnh động quanh ta, các thao tác trên lớp (mở làm lớp mới, khoá, chọn nhiều lớp, gộp), xuất gif với As animation, thời gian khung hình từ tên lớp (Python), hiệu ứng Blend → phản biện câu trả lời của AI rằng lớp trên cùng là khung hiện đầu tiên",
      "en": "The club wants a spinning ball icon for the tournament website → follow the self-study page: animations around us, layer operations (open as layers, lock, multi-select, merge), exporting gif with As animation, frame timing from layer names (Python), the Blend effect → question an AI saying the top layer shows first"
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
     "Good morning, class. A loading circle, a waving flag, a bouncing ball: these tiny animations are just layers shown one after another. Today we make our own.",
     "Chào cả lớp. Vòng tròn chờ tải, lá cờ bay, quả bóng nảy: những ảnh động nhỏ ấy chỉ là các lớp hiện lần lượt. Hôm nay ta tự làm một ảnh động."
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
     "ảnh động, hoạt hình"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai28.html. Giao diện khoá lớp khác giữa SGK (dòng Lock, ô dây xích) và bản GIMP mới (ba biểu tượng khoá). Xuất gif phải đánh dấu As animation, nếu không ảnh sẽ đứng yên. Bài cũ (tin11-bai28) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện** các thao tác trên lớp: mở làm lớp mới, khoá, chọn nhiều lớp, gộp lớp.",
       "en": "**Do** layer operations: open as layers, lock, multi-select, merge."
      },
      {
       "vi": "**Tạo** ảnh gif động từ các lớp; đặt thời gian khung hình; dùng hiệu ứng Blend.",
       "en": "**Make** an animated gif from layers; set frame timing; use Blend."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách một ảnh động được tạo ra.",
       "en": "**Describe in Vietnamese and in English** how an animation is made."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai thứ tự khung hình.",
       "en": "**Judge an AI answer**: spot a wrong idea about frame order."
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
         "vi": "Kiến thức song ngữ: tạo ảnh động",
         "en": "Key ideas in two languages: making animated images"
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
         "vi": "Tạo ảnh động gif từ lớp; tính và đặt thời gian khung hình.",
         "en": "Make a gif from layers; calculate and set frame times."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết ứng dụng AI tạo ảnh động, nhãn dán và dùng có trách nhiệm.",
         "en": "Know AI apps that make animations and stickers, and use them responsibly."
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
         "vi": "ảnh động, hoạt hình",
         "en": "ảnh động, hoạt hình"
        }
       ],
       [
        {
         "vi": "frame",
         "en": "frame"
        },
        {
         "vi": "/freɪm/",
         "en": "/freɪm/"
        },
        {
         "vi": "khung hình",
         "en": "khung hình"
        }
       ],
       [
        {
         "vi": "merge",
         "en": "merge"
        },
        {
         "vi": "/mɜːdʒ/",
         "en": "/mɜːdʒ/"
        },
        {
         "vi": "gộp",
         "en": "gộp"
        }
       ],
       [
        {
         "vi": "lock",
         "en": "lock"
        },
        {
         "vi": "/lɒk/",
         "en": "/lɒk/"
        },
        {
         "vi": "khoá",
         "en": "khoá"
        }
       ],
       [
        {
         "vi": "delay",
         "en": "delay"
        },
        {
         "vi": "/dɪˈleɪ/",
         "en": "/dɪˈleɪ/"
        },
        {
         "vi": "thời gian chờ",
         "en": "thời gian chờ"
        }
       ],
       [
        {
         "vi": "loop",
         "en": "loop"
        },
        {
         "vi": "/luːp/",
         "en": "/luːp/"
        },
        {
         "vi": "lặp lại",
         "en": "lặp lại"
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
         "vi": "nhân đôi",
         "en": "nhân đôi"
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
     "ảnh động, hoạt hình"
    ],
    [
     "frame",
     "/freɪm/",
     "khung hình"
    ],
    [
     "merge",
     "/mɜːdʒ/",
     "gộp"
    ],
    [
     "lock",
     "/lɒk/",
     "khoá"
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
    "vi": "Tình huống: biểu tượng quả bóng xoay",
    "en": "Problem: a spinning ball icon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trang web của giải cần một biểu tượng chờ tải hình quả bóng xoay gồm 8 tư thế. Một bạn xuất gif nhưng ảnh đứng yên; bạn khác thì quả bóng quay ngược chiều.",
      "en": "The tournament site needs a loading icon: a ball spinning through 8 positions. One student's gif doesn't move; another's spins backwards."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bạn có ảnh đứng yên đã quên gì?",
       "en": "What did the student with a still gif forget?"
      },
      "chon": [
       {
        "vi": "Đánh dấu As animation khi xuất.",
        "en": "Ticking As animation on export."
       },
       {
        "vi": "Lưu tệp xcf.",
        "en": "Saving an xcf."
       },
       {
        "vi": "Tăng độ phân giải.",
        "en": "Raising resolution."
       },
       {
        "vi": "Thêm kênh alpha.",
        "en": "Adding alpha."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Quả bóng quay ngược là do sắp thứ tự lớp ngược.",
       "en": "Spinning backwards means the layer order is reversed."
      }
     }
    }
   ],
   "giang": [
    [
     "Frames play from the bottom layer up.",
     "Khung hình chạy từ lớp dưới cùng lên."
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
      "vi": "Vòng tròn quay gồm 8 nét, mỗi lần một nét đổi màu. Cần mấy ảnh thành phần?",
      "en": "A loading circle of 8 strokes, one highlighted at a time. How many frames?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 8",
       "en": "A. 8"
      },
      {
       "vi": "B. 1",
       "en": "B. 1"
      },
      {
       "vi": "C. 16",
       "en": "C. 16"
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
       "vi": "Tạo ảnh động – trang tự học Tin 11 Bài 28",
       "en": "Making animated images – Tin 11 Lesson 28 self-study page"
      },
      "url": "../tin-hoc/tin11-bai28.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng thao tác trên lớp, hộp thoại xuất gif, chương trình thời gian khung hình và mục hiệu ứng Blend.",
      "ds": [
       {
        "vi": "Mở các ảnh quả bóng bằng File → Open as Layers; khoá vị trí một lớp; chọn nhiều lớp; thử Merge Down.",
        "en": "Open the ball images with File → Open as Layers; lock one layer's position; multi-select; try Merge Down."
       },
       {
        "vi": "Xuất gif: File → Export As, đuôi .gif, đánh dấu As animation, đặt thời gian khung hình và lặp lại.",
        "en": "Export gif: File → Export As, .gif, tick As animation, set frame delay and loop."
       },
       {
        "vi": "Chạy chương trình thời gian khung hình; đổi mặc định thành 100 và tính thời gian một lượt.",
        "en": "Run the frame-timing program; change the default to 100 and work out one loop's time."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Tick As animation, or nothing moves.",
     "Đánh dấu As animation, nếu không ảnh đứng yên."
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
        "vi": "Thao tác",
        "en": "Operation"
       },
       {
        "vi": "Cách làm",
        "en": "How"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mở tệp làm lớp mới",
         "en": "Open as layers"
        },
        {
         "vi": "File → Open as Layers",
         "en": "File → Open as Layers"
        }
       ],
       [
        {
         "vi": "Khoá lớp",
         "en": "Lock a layer"
        },
        {
         "vi": "ô khoá cạnh con mắt",
         "en": "the lock icon by the eye"
        }
       ],
       [
        {
         "vi": "Chọn nhiều lớp",
         "en": "Select several"
        },
        {
         "vi": "Ctrl + nháy từng lớp; Shift + nháy cả dải",
         "en": "Ctrl-click each; Shift-click a range"
        }
       ],
       [
        {
         "vi": "Gộp lớp",
         "en": "Merge"
        },
        {
         "vi": "nháy phải → Merge Down",
         "en": "right-click → Merge Down"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The bottom layer cannot merge down.",
     "Lớp dưới cùng không gộp xuống được."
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
    "vi": "Thời gian khung hình và hiệu ứng Blend",
    "en": "Frame timing and Blend"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thời gian mỗi khung có thể ghi ngay trong tên lớp, ví dụ “Bóng 1 (1000ms)”; khung chưa ghi thì dùng thời gian mặc định khi xuất. Một lượt dài bằng tổng thời gian các khung.",
      "en": "Each frame's time can be written in the layer name, such as “Ball 1 (1000ms)”; unnamed frames use the export default. One loop lasts the sum of all frame times."
     }
    },
    {
     "p": {
      "vi": "Filters → Animation → Blend tạo thêm các khung trung gian giữa các lớp để chuyển động mượt hơn.",
      "en": "Filters → Animation → Blend adds in-between frames so motion looks smoother."
     }
    }
   ],
   "giang": [
    [
     "Sum the delays to get the loop time.",
     "Cộng thời gian các khung ra thời gian một lượt."
    ]
   ],
   "meo": "Năng lực số: tạo sản phẩm số đa phương tiện."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ảnh động",
    "en": "Animated images"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ảnh động gồm nhiều ảnh thành phần (khung hình) hiện lần lượt; trong GIMP mỗi khung là một lớp, chạy từ lớp dưới cùng lên.",
       "en": "An animation is frames shown in turn; in GIMP each frame is a layer, playing from the bottom up."
      },
      {
       "vi": "Thao tác trên lớp: Open as Layers, khoá (điểm ảnh, vị trí và kích thước, kênh alpha), chọn nhiều lớp, Merge Down.",
       "en": "Layer operations: Open as Layers, locks (pixels, position and size, alpha), multi-select, Merge Down."
      },
      {
       "vi": "Xuất gif phải đánh dấu As animation; đặt thời gian khung, lặp lại; Blend tạo khung trung gian.",
       "en": "Export gif with As animation ticked; set delay and loop; Blend adds in-between frames."
      }
     ]
    }
   ],
   "giang": [
    [
     "Many still frames make motion.",
     "Nhiều khung tĩnh tạo nên chuyển động."
    ]
   ],
   "lenh": [
    [
     "Say frame and animation in English.",
     "Nói khung hình và ảnh động bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "frame",
     "/freɪm/",
     "khung hình"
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
    "vi": "Ví dụ: quả bóng nảy",
    "en": "Example: a bouncing ball"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lớp 1 (dưới cùng): bóng trên cao (200ms); lớp 2: bóng giữa chừng (100ms); lớp 3: bóng chạm đất (200ms); lớp 4: bóng giữa chừng (100ms).",
       "en": "Layer 1 (bottom): ball high (200ms); layer 2: halfway (100ms); layer 3: on the ground (200ms); layer 4: halfway (100ms)."
      },
      {
       "vi": "Một lượt: 200 + 100 + 200 + 100 = 600 ms; đặt lặp lại mãi mãi.",
       "en": "One loop: 200 + 100 + 200 + 100 = 600 ms; set it to loop forever."
      },
      {
       "vi": "Dùng Blend giữa các lớp để bóng nảy mượt hơn.",
       "en": "Use Blend between layers for a smoother bounce."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Fast frames for motion, slow frames for pauses.",
     "Khung nhanh cho chuyển động, khung chậm cho điểm dừng."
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
      "vi": "Câu hỏi: trong GIMP, khi xuất gif động, khung nào hiện đầu tiên? Chatbot trả lời: Lớp trên cùng trong hộp Layers luôn là khung hiện đầu tiên, rồi lần lượt xuống dưới.",
      "en": "Question: when exporting an animated gif in GIMP, which frame shows first? The chatbot says: The top layer in the Layers dialog always shows first, then downwards."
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
        "vi": "GIMP lấy các lớp từ dưới lên: lớp dưới cùng là khung đầu tiên.",
        "en": "GIMP plays layers from the bottom up: the bottom layer is the first frame."
       },
       {
        "vi": "Đúng, lớp trên cùng hiện trước.",
        "en": "It's right; the top layer comes first."
       },
       {
        "vi": "Sai vì các khung hiện cùng lúc.",
        "en": "Wrong because frames show together."
       },
       {
        "vi": "Sai vì gif không có khung.",
        "en": "Wrong because gifs have no frames."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục lỗi thường gặp khi xuất gif trên trang tự học.",
       "en": "Check the common export mistakes on the self-study page."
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
       "vi": "Trong bốn lớp, lớp nào không Merge Down được?",
       "en": "Of four layers, which can't Merge Down?"
      },
      "chon": [
       {
        "vi": "Lớp dưới cùng.",
        "en": "The bottom layer."
       },
       {
        "vi": "Lớp trên cùng.",
        "en": "The top layer."
       },
       {
        "vi": "Lớp đang chọn.",
        "en": "The selected layer."
       },
       {
        "vi": "Lớp có alpha.",
        "en": "A layer with alpha."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bên dưới nó không còn lớp nào.",
       "en": "There is nothing below it."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 28 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 28 practice test with solutions on Góc Lý Tin."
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
    "vi": "Biểu tượng động cho trang web giải đấu",
    "en": "An animated icon for the tournament site"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo ảnh gif quả bóng xoay hoặc nảy từ ít nhất 6 lớp.",
       "en": "Make a spinning or bouncing ball gif from at least 6 layers."
      },
      {
       "vi": "Đặt thời gian khung trong tên lớp và tính thời gian một lượt.",
       "en": "Set frame times in layer names and work out one loop."
      },
      {
       "vi": "Giới thiệu sản phẩm bằng tiếng Anh.",
       "en": "Present it in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ảnh động trên trang web nên nhanh hay chậm để không gây khó chịu?",
      "en": "Discuss: how fast should web animations be so they don't annoy people?"
     }
    }
   ],
   "giang": [
    [
     "Share your gif.",
     "Chia sẻ ảnh động."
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
        "ảnh động, hoạt hình"
       ],
       [
        "frame",
        "khung hình"
       ],
       [
        "merge",
        "gộp"
       ],
       [
        "lock",
        "khoá"
       ],
       [
        "delay",
        "thời gian chờ"
       ],
       [
        "loop",
        "lặp lại"
       ],
       [
        "duplicate",
        "nhân đôi"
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
       "vi": "Khung hình đầu tiên của gif là lớp nào?",
       "en": "Which layer is the gif's first frame?"
      },
      {
       "vi": "Quên As animation thì sao?",
       "en": "What if you forget As animation?"
      },
      {
       "vi": "Thời gian một lượt tính thế nào?",
       "en": "How is one loop's time found?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: lớp dưới cùng. Câu 2: gif đứng yên. Câu 3: cộng thời gian các khung.",
      "en": "Answer to question 1: the bottom layer. Question 2: the gif doesn't move. Question 3: add all frame times."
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
      "vi": "Bài sau: khám phá phần mềm làm phim. Về nhà hoàn thành ảnh động và làm đề tự luyện.",
      "en": "Next lesson: exploring video editing software. At home, finish your gif and do the practice test."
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
