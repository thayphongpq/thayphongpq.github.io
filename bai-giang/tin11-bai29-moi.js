/* Bài giảng song ngữ – Bài 29. Khám phá phần mềm làm phim – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai29.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: phần mềm làm phim tạo phân cảnh từ ảnh, video clip, đặt thời lượng, chuyển cảnh, ghép âm thanh (nhạc nền, lồng tiếng, phụ đề); giao diện VideoPad: thanh công cụ, ngăn tư liệu, ngăn xem trước, con trỏ thời điểm, ngăn tiến trình; hai chế độ Phân cảnh (Story board) và Dòng thời gian (Timeline); thời gian ghi giờ:phút:giây.mili-giây.
   Bài cũ tin11-bai29 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai29-moi",
 "tomTat": "../tin-hoc/tin11-bai29.html",
 "tieuDe": {
  "vi": "Bài 29. Khám phá phần mềm làm phim (khung Góc Lý Tin)",
  "en": "Lesson 29. Exploring video making software (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có VideoPad và Python; ảnh, video, nhạc của CLB.",
     "en": "Computers with VideoPad and Python; the club's photos, clips and music."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 29. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS trình bày kịch bản phim bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 29. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss present their film script in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 29 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "scene",
     "am": "/siːn/",
     "nghia": "phân cảnh",
     "cau": "Each photo becomes one scene of the film."
    },
    {
     "tu": "storyboard",
     "am": "/ˈstɔːribɔːd/",
     "nghia": "bảng phân cảnh",
     "cau": "The storyboard shows the scenes in order."
    },
    {
     "tu": "timeline",
     "am": "/ˈtaɪmlaɪn/",
     "nghia": "dòng thời gian",
     "cau": "The timeline shows every track in time order."
    },
    {
     "tu": "track",
     "am": "/træk/",
     "nghia": "lớp (rãnh) phim",
     "cau": "Background music is on the audio track."
    },
    {
     "tu": "transition",
     "am": "/trænˈzɪʃn/",
     "nghia": "chuyển cảnh",
     "cau": "Add a fade transition between two scenes."
    },
    {
     "tu": "duration",
     "am": "/djuˈreɪʃn/",
     "nghia": "thời lượng",
     "cau": "The duration of this scene is three seconds."
    },
    {
     "tu": "template",
     "am": "/ˈtemplət/",
     "nghia": "mẫu có sẵn",
     "cau": "Choose the Vacation template in the wizard."
    },
    {
     "tu": "export",
     "am": "/ɪkˈspɔːt/",
     "nghia": "xuất (tệp)",
     "cau": "Export the video as an mp4 file."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả kịch bản",
       "en": "Describing a script"
      },
      "mau": [
       "The film opens with a title scene.",
       "Then we see five photos and one video clip."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu thời lượng",
       "en": "Giving durations"
      },
      "mau": [
       "Each photo lasts three seconds.",
       "The whole film is about 27 seconds long."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân biệt",
       "en": "Distinguishing"
      },
      "mau": [
       "The project file is for editing, while the mp4 file is for watching.",
       "The storyboard is simpler than the timeline."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh Video Maker, Add Files, Use Theme Music, Next, Create, Export Video và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read Video Maker, Add Files, Use Theme Music, Next, Create and Export Video, and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Tính năng cơ bản của phần mềm làm phim; giao diện 5 thành phần; hai chế độ ngăn tiến trình (Story board, Timeline), lớp Video track, Audio track; tạo phim bằng Video Maker Wizard; lưu dự án .vpj, xuất phim .mp4.",
     "en": "Basic features of video making software; the 5-part interface; the two timeline views (Story board, Timeline) and video and audio tracks; making a film with the Video Maker Wizard; saving a .vpj project and exporting an .mp4."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả kịch bản, nêu thời lượng, phân biệt.",
     "en": "Use the frames in b) to describe a script, give durations and distinguish."
    },
    "cognition": {
     "vi": "Lên kịch bản, sắp thứ tự phân cảnh; tính thời lượng phim; ước tính dung lượng tệp theo độ dài và định dạng.",
     "en": "Plan a script and order the scenes; calculate the film's duration; estimate the file size from length and format."
    },
    "culture": {
     "vi": "Phim kỉ niệm kì nghỉ hè, buổi ngoại khoá; tôn trọng bản quyền ảnh, video, nhạc tải trên mạng.",
     "en": "Films about a summer holiday or a class trip; respecting the copyright of photos, videos and music from the Internet."
    }
   },
   "phieu": {
    "tomTat": [
     "Video making software turns photos, video clips and sound into scenes, sets each scene's duration, adds transitions and adds music, voice or subtitles.",
     "The interface has a toolbar, a media bin, a preview pane, a playhead and a timeline pane.",
     "The timeline pane has two views: Story board (scenes in order with durations) and Timeline (all tracks in time order, such as Video track 1 and Audio track 1).",
     "Save the project (.vpj) to edit later; use Export Video to make a film file such as .mp4."
    ],
    "viDu": {
     "de": "Make a short holiday film with the Video Maker Wizard.",
     "buoc": [
      "Step 1 – Click Video Maker, choose a Full Video template (e.g. Vacation) and Select.",
      "Step 2 – Add Files (photos and a clip), Use Theme Music, edit the Intro and Outro texts, preview, Create.",
      "Step 3 – Save the project as Name.Date.vpj, then Export Video as an .mp4 file."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which view shows all the tracks in time order?",
      "chon": [
       "Story board",
       "Timeline",
       "Media bin",
       "Preview"
      ],
      "dung": 1,
      "dap": "B. Timeline."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "scene",
        "phân cảnh"
       ],
       [
        "track",
        "lớp (rãnh) phim"
       ],
       [
        "transition",
        "chuyển cảnh"
       ],
       [
        "duration",
        "thời lượng"
       ]
      ],
      "dap": "1 – phân cảnh; 2 – lớp phim; 3 – chuyển cảnh; 4 – thời lượng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A friend can watch your .vpj file like a normal film.",
        "dung": false
       },
       {
        "en": "Export Video creates a film file such as .mp4.",
        "dung": true
       },
       {
        "en": "At each moment, the film plays all its tracks together.",
        "dung": true
       },
       {
        "en": "Photos from the Internet can always be used freely.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A film has an intro of 4 s, five photos of 3 s each, a 6 s clip and an outro of 4 s. How long is it?",
      "dap": "4 + 5 × 3 + 6 + 4 = 29 seconds (transitions may make it a little shorter)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English the difference between saving the project and exporting the video.",
      "dap": "The project file (.vpj) keeps all the media and settings so you can edit again; exporting makes a finished film file (e.g. .mp4) that anyone can watch."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 29, trang 137–142; trợ giúp chính thức VideoPad (nchsoftware.com)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được tính năng cơ bản và các thành phần giao diện phần mềm làm phim.",
      "en": "Names the basic features and interface parts of video making software."
     },
     {
      "vi": "Tạo được đoạn phim từ ảnh, video bằng Video Maker Wizard.",
      "en": "Makes a film from photos and video with the Video Maker Wizard."
     },
     {
      "vi": "Lưu được dự án và xuất được tệp phim .mp4.",
      "en": "Saves the project and exports an .mp4 file."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng The film opens with…, Then…, Each… lasts… để mô tả kịch bản.",
      "en": "Uses The film opens with…, Then… and Each… lasts… to describe a script."
     },
     {
      "vi": "Dùng đúng scene, storyboard, timeline, track, export.",
      "en": "Uses scene, storyboard, timeline, track and export correctly."
     }
    ],
    "exit": [
     {
      "vi": "Hai chế độ của ngăn tiến trình là gì?",
      "en": "What are the two views of the timeline pane?"
     },
     {
      "vi": "Muốn gửi phim cho bạn xem, em gửi tệp nào?",
      "en": "Which file do you send so a friend can watch your film?"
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
     "vi": "Trang tin-hoc/tin11-bai29.html.",
     "en": "Page tin-hoc/tin11-bai29.html."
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
     "vi": "Kiến thức: khám phá phần mềm làm phim",
     "en": "Explain: exploring video editing software"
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
    "vi": "Bài 29. Khám phá phần mềm làm phim",
    "en": "Lesson 29. Exploring video making software"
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
      "vi": "CLB muốn làm phim ngắn tổng kết mùa giải từ ảnh và video đã quay → làm theo trang tự học: phim “Kì nghỉ hè đáng nhớ” của Nam, tính năng cơ bản và giao diện VideoPad, hai chế độ Phân cảnh và Dòng thời gian, chương trình dựng bảng phân cảnh (Python), chuẩn bị tư liệu, tạo phim theo mẫu → phản biện câu trả lời của AI rằng 0:00:03.000 là 3 phút",
      "en": "The club wants a season review film from its photos and clips → follow the self-study page: Nam's “Memorable summer” film, VideoPad's basic features and interface, Storyboard and Timeline modes, a storyboard program (Python), preparing media, making a film from a template → question an AI reading 0:00:03.000 as 3 minutes"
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
     "Good morning, class. Every season has moments worth remembering: the first goal, the last whistle. Today we start turning those moments into a short film.",
     "Chào cả lớp. Mùa giải nào cũng có khoảnh khắc đáng nhớ: bàn thắng đầu tiên, tiếng còi kết thúc. Hôm nay ta bắt đầu biến những khoảnh khắc đó thành một bộ phim ngắn."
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
     "scene",
     "/siːn/",
     "phân cảnh"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai29.html. Thực hành trên VideoPad (bản miễn phí cho mục đích không thương mại) hoặc phần mềm làm phim có sẵn trên máy. Nhắc học sinh dùng ảnh, video, nhạc của mình hoặc được phép sử dụng. Bài cũ (tin11-bai29) vẫn giữ để so sánh."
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
       "vi": "**Nêu** các tính năng cơ bản và thành phần giao diện của phần mềm làm phim.",
       "en": "**State** the basic features and interface parts of video editing software."
      },
      {
       "vi": "**Phân biệt** chế độ Phân cảnh và Dòng thời gian; tạo phim theo mẫu từ tư liệu đã chuẩn bị.",
       "en": "**Tell apart** Storyboard and Timeline; make a film from a template with prepared media."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cấu trúc một đoạn phim ngắn.",
       "en": "**Describe in Vietnamese and in English** the structure of a short film."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện đọc sai mốc thời gian.",
       "en": "**Judge an AI answer**: spot a misread timestamp."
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
         "vi": "Kiến thức song ngữ: khám phá phần mềm làm phim",
         "en": "Key ideas in two languages: exploring video editing software"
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
         "vi": "Lên kịch bản, tạo phim, lưu dự án, xuất mp4; tôn trọng bản quyền tư liệu.",
         "en": "Plan a script, make a film, save the project, export an mp4; respect media copyright."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết công cụ AI tạo phim, giọng đọc và dùng có trách nhiệm.",
         "en": "Know AI tools that make films and voices, and use them responsibly."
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
         "vi": "scene",
         "en": "scene"
        },
        {
         "vi": "/siːn/",
         "en": "/siːn/"
        },
        {
         "vi": "phân cảnh",
         "en": "phân cảnh"
        }
       ],
       [
        {
         "vi": "storyboard",
         "en": "storyboard"
        },
        {
         "vi": "/ˈstɔːribɔːd/",
         "en": "/ˈstɔːribɔːd/"
        },
        {
         "vi": "bảng phân cảnh",
         "en": "bảng phân cảnh"
        }
       ],
       [
        {
         "vi": "timeline",
         "en": "timeline"
        },
        {
         "vi": "/ˈtaɪmlaɪn/",
         "en": "/ˈtaɪmlaɪn/"
        },
        {
         "vi": "dòng thời gian",
         "en": "dòng thời gian"
        }
       ],
       [
        {
         "vi": "track",
         "en": "track"
        },
        {
         "vi": "/træk/",
         "en": "/træk/"
        },
        {
         "vi": "lớp (rãnh) phim",
         "en": "lớp (rãnh) phim"
        }
       ],
       [
        {
         "vi": "transition",
         "en": "transition"
        },
        {
         "vi": "/trænˈzɪʃn/",
         "en": "/trænˈzɪʃn/"
        },
        {
         "vi": "chuyển cảnh",
         "en": "chuyển cảnh"
        }
       ],
       [
        {
         "vi": "duration",
         "en": "duration"
        },
        {
         "vi": "/djuˈreɪʃn/",
         "en": "/djuˈreɪʃn/"
        },
        {
         "vi": "thời lượng",
         "en": "thời lượng"
        }
       ],
       [
        {
         "vi": "template",
         "en": "template"
        },
        {
         "vi": "/ˈtemplət/",
         "en": "/ˈtemplət/"
        },
        {
         "vi": "mẫu có sẵn",
         "en": "mẫu có sẵn"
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
         "vi": "xuất (tệp)",
         "en": "xuất (tệp)"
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
     "scene",
     "/siːn/",
     "phân cảnh"
    ],
    [
     "storyboard",
     "/ˈstɔːribɔːd/",
     "bảng phân cảnh"
    ],
    [
     "timeline",
     "/ˈtaɪmlaɪn/",
     "dòng thời gian"
    ],
    [
     "track",
     "/træk/",
     "lớp (rãnh) phim"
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
    "vi": "Tình huống: phim tổng kết mùa giải",
    "en": "Problem: a season review film"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội có 40 ảnh và 6 video clip ngắn của cả mùa. Thầy muốn một phim khoảng một phút có tiêu đề mở đầu, các khoảnh khắc chính, nhạc nền và lời cảm ơn ở cuối.",
      "en": "The team has 40 photos and 6 short clips from the season. The teacher wants a one-minute film with an opening title, highlights, music and thanks at the end."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phim nên gồm những phần nào?",
       "en": "What parts should the film have?"
      },
      "chon": [
       {
        "vi": "Đoạn mở đầu, đoạn chính, đoạn kết thúc.",
        "en": "An opening, the main part and an ending."
       },
       {
        "vi": "Chỉ có nhạc.",
        "en": "Only music."
       },
       {
        "vi": "Chỉ một ảnh.",
        "en": "Just one photo."
       },
       {
        "vi": "Chỉ có chữ.",
        "en": "Only text."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giống phim “Kì nghỉ hè đáng nhớ” của Nam.",
       "en": "Like Nam's “Memorable summer” film."
      }
     }
    }
   ],
   "giang": [
    [
     "Plan the story before you edit.",
     "Lên câu chuyện trước khi dựng."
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
      "vi": "Ở chế độ nào phim hiện các thành phần dưới dạng lớp (track) theo thời gian?",
      "en": "Which mode shows media as tracks over time?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Dòng thời gian (Timeline)",
       "en": "A. Timeline"
      },
      {
       "vi": "B. Phân cảnh (Story board)",
       "en": "B. Storyboard"
      },
      {
       "vi": "C. Ngăn tư liệu",
       "en": "C. The media bin"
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
       "vi": "Khám phá phần mềm làm phim – trang tự học Tin 11 Bài 29",
       "en": "Exploring video editing software – Tin 11 Lesson 29 self-study page"
      },
      "url": "../tin-hoc/tin11-bai29.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu phim của Nam, danh sách tính năng, sơ đồ giao diện VideoPad, bảng hai chế độ và chương trình dựng bảng phân cảnh.",
      "ds": [
       {
        "vi": "Nhận biết năm thành phần giao diện VideoPad; đọc mốc 0:00:03.000 trên con trỏ thời điểm.",
        "en": "Find VideoPad's five interface parts; read 0:00:03.000 on the time cursor."
       },
       {
        "vi": "Chạy chương trình dựng bảng phân cảnh; thêm cảnh Anh 6 3 trước Outro và tính thời lượng phim.",
        "en": "Run the storyboard program; add Anh 6 3 before Outro and find the film length."
       },
       {
        "vi": "Chuẩn bị khoảng 5 ảnh, 1 video clip; tạo phim theo mẫu bằng Video Maker Wizard, chọn nhạc.",
        "en": "Prepare about 5 photos and 1 clip; make a film with Video Maker Wizard and choose music."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Name files in order: Ảnh 1, Ảnh 2, Video 1.",
     "Đặt tên tệp theo thứ tự: Ảnh 1, Ảnh 2, Video 1."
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
        "vi": "Chế độ",
        "en": "Mode"
       },
       {
        "vi": "Hiển thị",
        "en": "Shows"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phân cảnh (Story board)",
         "en": "Storyboard"
        },
        {
         "vi": "chuỗi phân cảnh, thời lượng mỗi cảnh, nút chuyển cảnh",
         "en": "scenes in order, durations, transition buttons"
        }
       ],
       [
        {
         "vi": "Dòng thời gian (Timeline)",
         "en": "Timeline"
        },
        {
         "vi": "các lớp Video track, Audio track theo thời gian",
         "en": "video and audio tracks over time"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Storyboard for order, Timeline for timing.",
     "Phân cảnh để xếp thứ tự, dòng thời gian để căn thời gian."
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
    "vi": "Tính năng và giao diện",
    "en": "Features and interface"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tính năng",
        "en": "Feature"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tạo phân cảnh",
         "en": "Scenes"
        },
        {
         "vi": "từ ảnh, video clip",
         "en": "from photos and clips"
        }
       ],
       [
        {
         "vi": "Thời lượng",
         "en": "Duration"
        },
        {
         "vi": "đặt cho mỗi phân cảnh",
         "en": "set for each scene"
        }
       ],
       [
        {
         "vi": "Chuyển cảnh",
         "en": "Transitions"
        },
        {
         "vi": "hiệu ứng giữa hai cảnh",
         "en": "effects between scenes"
        }
       ],
       [
        {
         "vi": "Âm thanh",
         "en": "Audio"
        },
        {
         "vi": "nhạc nền, lồng tiếng, phụ đề",
         "en": "music, voice-over, subtitles"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Giao diện VideoPad: thanh công cụ, ngăn tư liệu, ngăn xem trước, con trỏ thời điểm, ngăn tiến trình. Mốc thời gian ghi giờ:phút:giây.mili-giây, ví dụ 0:00:03.000 là 3 giây.",
      "en": "VideoPad's interface: toolbar, media bin, preview, time cursor, sequence pane. Times read hours:minutes:seconds.milliseconds; 0:00:03.000 is 3 seconds."
     }
    }
   ],
   "giang": [
    [
     "Read time from left to right: h, m, s, ms.",
     "Đọc thời gian từ trái sang: giờ, phút, giây, mili-giây."
    ]
   ],
   "meo": "Năng lực số: tạo sản phẩm video; tôn trọng bản quyền tư liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phần mềm làm phim",
    "en": "Video editing software"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phần mềm làm phim tạo phân cảnh từ ảnh, video clip; đặt thời lượng; thiết lập chuyển cảnh; ghép nhạc nền, lồng tiếng, phụ đề.",
       "en": "Video editors build scenes from photos and clips; set durations and transitions; add music, voice-over and subtitles."
      },
      {
       "vi": "Giao diện VideoPad: thanh công cụ, ngăn tư liệu, ngăn xem trước, con trỏ thời điểm, ngăn tiến trình.",
       "en": "VideoPad: toolbar, media bin, preview, time cursor, sequence pane."
      },
      {
       "vi": "Hai chế độ: Phân cảnh hiện chuỗi cảnh và thời lượng; Dòng thời gian hiện các lớp video, âm thanh theo thời gian, phát đồng thời.",
       "en": "Two modes: Storyboard shows scenes and durations; Timeline shows video and audio tracks played together over time."
      }
     ]
    }
   ],
   "giang": [
    [
     "Collect, order, time, share.",
     "Thu thập, sắp xếp, căn thời gian, chia sẻ."
    ]
   ],
   "lenh": [
    [
     "Say storyboard and timeline in English.",
     "Nói bảng phân cảnh và dòng thời gian bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "storyboard",
     "/ˈstɔːribɔːd/",
     "bảng phân cảnh"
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
    "vi": "Ví dụ: kịch bản phim tổng kết mùa giải",
    "en": "Example: a season review plan"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mở đầu (4 giây): chữ “Mùa giải 2026 của chúng ta”.",
       "en": "Opening (4 s): the title “Our 2026 season”."
      },
      {
       "vi": "Đoạn chính (50 giây): 8 ảnh mỗi ảnh 4 giây, 2 video clip bàn thắng, chuyển cảnh mờ dần, nhạc nền.",
       "en": "Main part (50 s): 8 photos of 4 s each, 2 goal clips, fade transitions, background music."
      },
      {
       "vi": "Kết thúc (6 giây): “Cảm ơn thầy và các bạn!”.",
       "en": "Ending (6 s): “Thank you, coach and friends!”."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Time each part before you edit.",
     "Tính thời lượng từng phần trước khi dựng."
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
      "vi": "Câu hỏi: con trỏ thời điểm hiện 0:00:03.000 nghĩa là gì? Chatbot trả lời: Đó là 3 phút, vì số 3 nằm ở vị trí của phút.",
      "en": "Question: what does 0:00:03.000 on the time cursor mean? The chatbot says: 3 minutes, because the 3 is in the minutes place."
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
        "vi": "Định dạng là giờ:phút:giây.mili-giây, nên 0:00:03.000 là 3 giây.",
        "en": "The format is hours:minutes:seconds.milliseconds, so 0:00:03.000 is 3 seconds."
       },
       {
        "vi": "Đúng, đó là 3 phút.",
        "en": "It's right; 3 minutes."
       },
       {
        "vi": "Sai vì đó là 3 giờ.",
        "en": "Wrong because it's 3 hours."
       },
       {
        "vi": "Sai vì đó là 3 mili-giây.",
        "en": "Wrong because it's 3 milliseconds."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục đọc giao diện phim của Nam trên trang tự học.",
       "en": "Check the interface reading section on the self-study page."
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
       "vi": "Phim có các cảnh dài 4, 5, 6, 3, 4 và 7 giây. Chưa tính chuyển cảnh, phim dài bao lâu?",
       "en": "Scenes of 4, 5, 6, 3, 4 and 7 s. Ignoring transitions, how long is the film?"
      },
      "chon": [
       {
        "vi": "29 giây.",
        "en": "29 seconds."
       },
       {
        "vi": "32 giây.",
        "en": "32 seconds."
       },
       {
        "vi": "24 giây.",
        "en": "24 seconds."
       },
       {
        "vi": "35 giây.",
        "en": "35 seconds."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cộng thời lượng các cảnh.",
       "en": "Add the scene durations."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 29 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 29 practice test with solutions on Góc Lý Tin."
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
    "vi": "Kế hoạch phim của CLB",
    "en": "The club film plan"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết kịch bản ba phần cho phim tổng kết của lớp hoặc CLB.",
       "en": "Write a three-part plan for a class or club review film."
      },
      {
       "vi": "Chuẩn bị tư liệu, đặt tên theo thứ tự, ghi rõ nguồn và quyền sử dụng.",
       "en": "Prepare media, name files in order, note sources and permissions."
      },
      {
       "vi": "Tạo bản phim thử theo mẫu và giới thiệu bằng tiếng Anh.",
       "en": "Make a template draft and present it in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao phải để ý bản quyền nhạc nền khi đăng phim lên mạng?",
      "en": "Discuss: why check music rights before posting a film online?"
     }
    }
   ],
   "giang": [
    [
     "Share your draft.",
     "Chia sẻ bản phim thử."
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
        "scene",
        "phân cảnh"
       ],
       [
        "storyboard",
        "bảng phân cảnh"
       ],
       [
        "timeline",
        "dòng thời gian"
       ],
       [
        "track",
        "lớp (rãnh) phim"
       ],
       [
        "transition",
        "chuyển cảnh"
       ],
       [
        "duration",
        "thời lượng"
       ],
       [
        "template",
        "mẫu có sẵn"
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
       "vi": "Kể bốn tính năng cơ bản của phần mềm làm phim.",
       "en": "Name four basic features of video editors."
      },
      {
       "vi": "Chế độ Phân cảnh và Dòng thời gian khác nhau thế nào?",
       "en": "How do Storyboard and Timeline differ?"
      },
      {
       "vi": "0:00:03.000 nghĩa là gì?",
       "en": "What does 0:00:03.000 mean?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 3 giây.",
      "en": "Answer to question 3: 3 seconds."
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
      "vi": "Bài sau: biên tập phim. Về nhà hoàn thành kế hoạch phim và làm đề tự luyện.",
      "en": "Next lesson: editing films. At home, finish the film plan and do the practice test."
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
