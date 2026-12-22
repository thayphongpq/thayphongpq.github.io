/* Bài giảng song ngữ – Bài 30. Biên tập phim – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai30.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: thay ảnh bằng Replace File…; Fade Out cho âm thanh ở chế độ Timeline; chuyển cảnh ở Storyboard; thời lượng ở ô Duration (Storyboard) hoặc kéo độ rộng (Timeline); phụ đề ở Sequence → Subtitles; muốn chỉnh âm lượng nhạc cần chế độ Timeline; clip hiện ở giây 10, chữ từ giây 12 đến 18 cần căn chỉnh thời gian và phụ đề.
   Bài cũ tin11-bai30 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai30-moi",
 "tomTat": "../tin-hoc/tin11-bai30.html",
 "tieuDe": {
  "vi": "Bài 30. Biên tập phim (khung Góc Lý Tin)",
  "en": "Lesson 30. Video editing (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có VideoPad và Python; dự án phim thử của Bài 29.",
     "en": "Computers with VideoPad and Python; the Lesson 29 draft project."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, giao diện tiếng Anh của VideoPad và một phần Worksheet 30. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên lệnh. Lớp khá: Mức 3 – HS viết phụ đề tiếng Anh cho phim. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, VideoPad's English interface and part of Worksheet 30. New classes: Level 1 – only the word list and the command names. Stronger classes: Level 3 – Ss write English subtitles for their film. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 30 và giao diện VideoPad; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "edit",
     "am": "/ˈedɪt/",
     "nghia": "biên tập, chỉnh sửa",
     "cau": "Edit your film to make it more interesting."
    },
    {
     "tu": "replace",
     "am": "/rɪˈpleɪs/",
     "nghia": "thay thế",
     "cau": "Replace photo 5 with a new photo."
    },
    {
     "tu": "subtitle",
     "am": "/ˈsʌbtaɪtl/",
     "nghia": "phụ đề",
     "cau": "Add a subtitle under the beach scene."
    },
    {
     "tu": "fade out",
     "am": "/feɪd aʊt/",
     "nghia": "nhỏ dần, mờ dần",
     "cau": "The music fades out in the last two seconds."
    },
    {
     "tu": "volume",
     "am": "/ˈvɒljuːm/",
     "nghia": "âm lượng",
     "cau": "Lower the volume of the background music."
    },
    {
     "tu": "rotate",
     "am": "/rəʊˈteɪt/",
     "nghia": "xoay",
     "cau": "Rotate the clip if it was filmed sideways."
    },
    {
     "tu": "apply",
     "am": "/əˈplaɪ/",
     "nghia": "áp dụng",
     "cau": "Click Apply to save the subtitles."
    },
    {
     "tu": "drag",
     "am": "/dræɡ/",
     "nghia": "kéo thả",
     "cau": "Drag the end of the scene to make it longer."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đề nghị chỉnh sửa",
       "en": "Suggesting edits"
      },
      "mau": [
       "This scene is too short to read the subtitle.",
       "We should replace this blurry photo."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu thời điểm",
       "en": "Giving times"
      },
      "mau": [
       "The clip appears at second 10.",
       "The subtitle shows from second 12 to second 18."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu lí do",
       "en": "Giving reasons"
      },
      "mau": [
       "The music fades out so the film ends gently.",
       "A transition makes the change smoother."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc lệnh Replace File, Fade Out, From the end of the clip, Duration, Storyboard, Timeline, Subtitles, Add, Apply và khi đọc kết quả hai chương trình.",
     "en": "Ss use English when they read Replace File, Fade Out, From the end of the clip, Duration, Storyboard, Timeline, Subtitles, Add and Apply, and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Năm công cụ biên tập: chỉnh sửa hình ảnh, âm thanh, hiệu ứng chuyển cảnh, căn chỉnh thời gian, tạo phụ đề; thực hành Replace File, Fade Out, chuyển cảnh, ô Duration, Subtitles.",
     "en": "Five editing tools: editing images and sound, transitions, timing and subtitles; practising Replace File, Fade Out, transitions, the Duration box and Subtitles."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để đề nghị chỉnh sửa, nêu thời điểm, nêu lí do.",
     "en": "Use the frames in b) to suggest edits, give times and give reasons."
    },
    "cognition": {
     "vi": "Chọn công cụ theo yêu cầu kịch bản; khớp thời lượng phân cảnh với phụ đề; kiểm tra tốc độ đọc.",
     "en": "Choose tools for a script requirement; match scene durations with subtitles; check reading speed."
    },
    "culture": {
     "vi": "Phim kỉ niệm Nha Trang, kì nghỉ hè; phụ đề giúp người khiếm thính và người nước ngoài theo dõi; dùng nhạc đúng bản quyền.",
     "en": "Holiday films such as a trip to Nha Trang; subtitles help deaf viewers and foreigners follow; using music legally."
    }
   },
   "phieu": {
    "tomTat": [
     "Video software offers five basic editing tools: editing images, editing sound, transitions, timing and subtitles.",
     "Right-click a photo in the media bin for commands such as Replace File; the scene that uses it changes too.",
     "In Timeline view, right-click the audio, choose Fade Out, From the end of the clip, and set the duration; transitions and the Duration box are in Storyboard view.",
     "Sequence, Subtitles: place the cursor, type the text, set the start and end times, Add, then Apply."
    ],
    "viDu": {
     "de": "Make the music fade out in the last 2 seconds of the film.",
     "buoc": [
      "Step 1 – Switch the timeline pane from Storyboard to Timeline.",
      "Step 2 – Right-click the music on Audio track 1 and choose Fade Out.",
      "Step 3 – Choose From the end of the clip, type 2 in Duration (seconds) and click OK."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A clip appears at second 10 and a caption shows from second 12 to 18. Which tools are needed?",
      "chon": [
       "Sound and subtitles",
       "Subtitles and timing",
       "Sound and timing",
       "All three"
      ],
      "dung": 1,
      "dap": "B. Subtitles and timing; nothing is asked about sound."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "subtitle",
        "phụ đề"
       ],
       [
        "fade out",
        "nhỏ dần"
       ],
       [
        "replace",
        "thay thế"
       ],
       [
        "volume",
        "âm lượng"
       ]
      ],
      "dap": "1 – phụ đề; 2 – nhỏ dần; 3 – thay thế; 4 – âm lượng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Fade Out is set in Storyboard view.",
        "dung": false
       },
       {
        "en": "After Replace File, the scene uses the new photo.",
        "dung": true
       },
       {
        "en": "Without Add, a typed subtitle is not added to the list.",
        "dung": true
       },
       {
        "en": "Transitions are set by right-clicking the music.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A subtitle has 60 characters. At about 15 characters per second, how long should it stay on screen?",
      "dap": "60 / 15 = 4 seconds at least."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why music should fade out at the end of a film.",
      "dap": "If loud music stops suddenly when the film ends, it feels abrupt; fading out makes the ending gentle and professional."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 30, trang 143–147; trợ giúp chính thức VideoPad (nchsoftware.com)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được năm công cụ biên tập và chọn đúng công cụ theo yêu cầu.",
      "en": "Names the five editing tools and chooses the right one for a requirement."
     },
     {
      "vi": "Thay ảnh, cho nhạc nhỏ dần, thêm chuyển cảnh, chỉnh thời lượng.",
      "en": "Replaces a photo, fades out music, adds transitions and sets durations."
     },
     {
      "vi": "Tạo được phụ đề khớp với phân cảnh.",
      "en": "Makes subtitles that match the scenes."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng appears at second…, shows from… to… để nêu thời điểm.",
      "en": "Uses appears at second… and shows from… to… to give times."
     },
     {
      "vi": "Dùng đúng subtitle, fade out, replace, apply.",
      "en": "Uses subtitle, fade out, replace and apply correctly."
     }
    ],
    "exit": [
     {
      "vi": "Fade Out được đặt ở chế độ nào của ngăn tiến trình?",
      "en": "In which view of the timeline pane do you set Fade Out?"
     },
     {
      "vi": "Hai nút nào cần nhấn khi tạo phụ đề?",
      "en": "Which two buttons must you click when making subtitles?"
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
     "vi": "Trang tin-hoc/tin11-bai30.html.",
     "en": "Page tin-hoc/tin11-bai30.html."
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
     "vi": "Kiến thức: biên tập phim",
     "en": "Explain: editing films"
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
    "vi": "Bài 30. Biên tập phim",
    "en": "Lesson 30. Video editing"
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
      "vi": "Bản phim thử của CLB còn thô: thời lượng cảnh do máy đặt, nhạc dừng đột ngột, chưa có chú thích → làm theo trang tự học: năm công cụ biên tập trong VideoPad (thay ảnh, Fade Out, chuyển cảnh, thời lượng, phụ đề), chương trình tạo tệp phụ đề SRT và kiểm tra tốc độ đọc (Python), bài toán clip ở giây 10 và chữ từ giây 12 đến 18 → phản biện câu trả lời của AI rằng chỉnh âm lượng nhạc làm ở chế độ Phân cảnh",
      "en": "The club's draft film is rough: machine-set durations, music that stops abruptly, no captions → follow the self-study page: five VideoPad editing tools (replace, Fade Out, transitions, duration, subtitles), an SRT subtitle and reading-speed program (Python), the clip-at-10-s, text-from-12-to-18-s task → question an AI saying music volume is set in Storyboard mode"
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
     "Good morning, class. A good match report is edited: the boring minutes are cut, the goals are slowed down, the names appear on screen. Today we edit our film.",
     "Chào cả lớp. Một phóng sự trận đấu hay đều được biên tập: cắt bớt đoạn nhạt, làm chậm bàn thắng, hiện tên cầu thủ. Hôm nay ta biên tập phim của mình."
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
     "edit",
     "/ˈedɪt/",
     "biên tập, chỉnh sửa"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai30.html. Dự án VideoPad lưu đuôi .vpj; bản mới có Auto Generate (tự tạo phụ đề) và đọc, lưu tệp phụ đề SRT, VTT, SSA. Phụ đề cần hiện đủ lâu để người xem đọc kịp. Bài cũ (tin11-bai30) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng** năm công cụ biên tập: thay hình ảnh, âm thanh, chuyển cảnh, thời gian, phụ đề.",
       "en": "**Use** five editing tools: images, audio, transitions, timing, subtitles."
      },
      {
       "vi": "**Căn chỉnh** thời lượng cảnh và phụ đề cho khớp, đủ thời gian đọc.",
       "en": "**Match** scene durations and subtitles with enough reading time."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** các bước biên tập phim.",
       "en": "**Describe in Vietnamese and in English** the editing steps."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện chọn sai chế độ làm việc.",
       "en": "**Judge an AI answer**: spot the wrong editing mode."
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
         "vi": "Kiến thức song ngữ: biên tập phim",
         "en": "Key ideas in two languages: editing films"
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
         "vi": "Biên tập phim theo kịch bản; phụ đề dễ đọc; dùng nhạc đúng bản quyền.",
         "en": "Edit a film to a script; readable subtitles; legal music."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết phụ đề tự động bằng nhận dạng giọng nói và kiểm tra lại.",
         "en": "Know automatic subtitles from speech recognition and check them."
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
         "vi": "edit",
         "en": "edit"
        },
        {
         "vi": "/ˈedɪt/",
         "en": "/ˈedɪt/"
        },
        {
         "vi": "biên tập, chỉnh sửa",
         "en": "biên tập, chỉnh sửa"
        }
       ],
       [
        {
         "vi": "replace",
         "en": "replace"
        },
        {
         "vi": "/rɪˈpleɪs/",
         "en": "/rɪˈpleɪs/"
        },
        {
         "vi": "thay thế",
         "en": "thay thế"
        }
       ],
       [
        {
         "vi": "subtitle",
         "en": "subtitle"
        },
        {
         "vi": "/ˈsʌbtaɪtl/",
         "en": "/ˈsʌbtaɪtl/"
        },
        {
         "vi": "phụ đề",
         "en": "phụ đề"
        }
       ],
       [
        {
         "vi": "fade out",
         "en": "fade out"
        },
        {
         "vi": "/feɪd aʊt/",
         "en": "/feɪd aʊt/"
        },
        {
         "vi": "nhỏ dần, mờ dần",
         "en": "nhỏ dần, mờ dần"
        }
       ],
       [
        {
         "vi": "volume",
         "en": "volume"
        },
        {
         "vi": "/ˈvɒljuːm/",
         "en": "/ˈvɒljuːm/"
        },
        {
         "vi": "âm lượng",
         "en": "âm lượng"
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
         "vi": "apply",
         "en": "apply"
        },
        {
         "vi": "/əˈplaɪ/",
         "en": "/əˈplaɪ/"
        },
        {
         "vi": "áp dụng",
         "en": "áp dụng"
        }
       ],
       [
        {
         "vi": "drag",
         "en": "drag"
        },
        {
         "vi": "/dræɡ/",
         "en": "/dræɡ/"
        },
        {
         "vi": "kéo thả",
         "en": "kéo thả"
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
     "edit",
     "/ˈedɪt/",
     "biên tập, chỉnh sửa"
    ],
    [
     "replace",
     "/rɪˈpleɪs/",
     "thay thế"
    ],
    [
     "subtitle",
     "/ˈsʌbtaɪtl/",
     "phụ đề"
    ],
    [
     "fade out",
     "/feɪd aʊt/",
     "nhỏ dần, mờ dần"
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
    "vi": "Tình huống: nhạc dừng đột ngột",
    "en": "Problem: music that stops suddenly"
   },
   "khoi": [
    {
     "p": {
      "vi": "Phim tổng kết mùa giải kết thúc mà nhạc nền tắt phụt; cảnh bàn thắng quan trọng chỉ hiện 2 giây; khán giả không biết cầu thủ nào ghi bàn vì không có chữ chú thích.",
      "en": "The season film ends with the music cutting off; the key goal shows for only 2 seconds; viewers can't tell who scored because there are no captions."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cần dùng những công cụ nào?",
       "en": "Which tools are needed?"
      },
      "chon": [
       {
        "vi": "Fade Out cho nhạc, Duration cho cảnh, Subtitles cho chú thích.",
        "en": "Fade Out for music, Duration for the scene, Subtitles for captions."
       },
       {
        "vi": "Chỉ cần đổi mẫu phim.",
        "en": "Just change the template."
       },
       {
        "vi": "Xoá hết nhạc.",
        "en": "Delete all music."
       },
       {
        "vi": "Xuất phim ngay.",
        "en": "Export now."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi vấn đề một công cụ.",
       "en": "One tool per problem."
      }
     }
    }
   ],
   "giang": [
    [
     "Fix one problem at a time.",
     "Sửa từng vấn đề một."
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
      "vi": "Muốn chỉnh âm lượng và làm nhạc nhỏ dần, cần chế độ nào?",
      "en": "To adjust volume and fade out music, which mode?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Timeline",
       "en": "A. Timeline"
      },
      {
       "vi": "B. Storyboard",
       "en": "B. Storyboard"
      },
      {
       "vi": "C. Ngăn xem trước",
       "en": "C. The preview pane"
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
       "vi": "Biên tập phim – trang tự học Tin 11 Bài 30",
       "en": "Editing films – Tin 11 Lesson 30 self-study page"
      },
      "url": "../tin-hoc/tin11-bai30.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng năm công cụ biên tập, chương trình tạo tệp SRT và kiểm tra tốc độ đọc, bài toán clip ở giây 10 và hộp thoại phụ đề.",
      "ds": [
       {
        "vi": "Mở dự án phim thử; thay một ảnh bằng Replace File…; đặt thời lượng cảnh bàn thắng ở ô Duration.",
        "en": "Open the draft; replace a photo with Replace File…; set the goal scene's Duration."
       },
       {
        "vi": "Chuyển sang Timeline, nháy phải đoạn nhạc → Fade Out; thêm chuyển cảnh ở Storyboard.",
        "en": "Switch to Timeline, right-click the music → Fade Out; add transitions in Storyboard."
       },
       {
        "vi": "Chạy chương trình tạo tệp SRT; sửa phụ đề bị cảnh báo đọc không kịp; thêm phụ đề ghi tên cầu thủ bằng Sequence → Subtitles.",
        "en": "Run the SRT program; fix the subtitle flagged as too fast; add a scorer caption with Sequence → Subtitles."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Give viewers time to read.",
     "Cho người xem đủ thời gian đọc."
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
        "vi": "Công cụ",
        "en": "Tool"
       },
       {
        "vi": "Làm ở đâu trong VideoPad",
        "en": "Where in VideoPad"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thay hình ảnh",
         "en": "Replace images"
        },
        {
         "vi": "nháy phải tư liệu → Replace File…",
         "en": "right-click media → Replace File…"
        }
       ],
       [
        {
         "vi": "Âm thanh",
         "en": "Audio"
        },
        {
         "vi": "Timeline, nháy phải đoạn âm thanh → Fade Out",
         "en": "Timeline, right-click audio → Fade Out"
        }
       ],
       [
        {
         "vi": "Chuyển cảnh",
         "en": "Transitions"
        },
        {
         "vi": "Storyboard, nút giữa hai cảnh",
         "en": "Storyboard, the button between scenes"
        }
       ],
       [
        {
         "vi": "Thời gian",
         "en": "Timing"
        },
        {
         "vi": "ô Duration hoặc kéo độ rộng cảnh",
         "en": "Duration box or drag the scene width"
        }
       ],
       [
        {
         "vi": "Phụ đề",
         "en": "Subtitles"
        },
        {
         "vi": "Sequence → Subtitles",
         "en": "Sequence → Subtitles"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Five tools, five fixes.",
     "Năm công cụ, năm cách sửa."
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
    "vi": "Căn thời gian cho clip và phụ đề",
    "en": "Timing clips and subtitles"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bài toán: giây thứ 10 video clip số 1 hiện ra; từ giây 12 đến 18 dòng chữ “Video clip này được thực hiện tại Nha Trang, ngày 20/6/2021” hiện ra. Cần công cụ căn chỉnh thời gian và phụ đề; đề không nhắc âm thanh.",
      "en": "Task: clip 1 appears at second 10; from 12 to 18 s the caption “This clip was filmed in Nha Trang on 20/6/2021” appears. You need timing and subtitles; audio isn't mentioned."
     }
    },
    {
     "p": {
      "vi": "Tệp phụ đề SRT ghi số thứ tự, thời điểm bắt đầu --> kết thúc và nội dung. Câu dài cần hiện lâu hơn hoặc rút gọn để người xem đọc kịp.",
      "en": "An SRT file lists a number, start --> end times and the text. Long lines need more time or fewer words so viewers can read them."
     }
    }
   ],
   "giang": [
    [
     "Short lines, enough seconds.",
     "Câu ngắn, đủ giây."
    ]
   ],
   "meo": "Năng lực số: biên tập sản phẩm video; trình bày thông tin rõ ràng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Biên tập phim",
    "en": "Editing films"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Năm công cụ biên tập: thay hình ảnh (Replace File…), âm thanh (Fade Out ở Timeline), chuyển cảnh (Storyboard), thời gian (Duration hoặc kéo ở Timeline), phụ đề (Sequence → Subtitles).",
       "en": "Five tools: replace images, audio (Fade Out in Timeline), transitions (Storyboard), timing (Duration or drag in Timeline), subtitles (Sequence → Subtitles)."
      },
      {
       "vi": "Chỉnh âm lượng, độ dài âm thanh phải ở chế độ Timeline vì chỉ ở đó mới thấy lớp Audio track.",
       "en": "Volume and audio length need Timeline, where the audio track is visible."
      },
      {
       "vi": "Phụ đề phải khớp thời lượng cảnh và hiện đủ lâu để đọc; lưu dự án .vpj, xuất phim .mp4.",
       "en": "Subtitles must match scenes and stay long enough to read; save .vpj, export .mp4."
      }
     ]
    }
   ],
   "giang": [
    [
     "Edit until it tells the story clearly.",
     "Biên tập đến khi câu chuyện rõ ràng."
    ]
   ],
   "lenh": [
    [
     "Say subtitle and fade out in English.",
     "Nói phụ đề và nhỏ dần bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "subtitle",
     "/ˈsʌbtaɪtl/",
     "phụ đề"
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
    "vi": "Ví dụ: hoàn thiện phim tổng kết",
    "en": "Example: finishing the season film"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cảnh bàn thắng quyết định: Duration 6 giây.",
       "en": "The winning goal: Duration 6 seconds."
      },
      {
       "vi": "Phụ đề “Minh ghi bàn phút 78” hiện từ giây 0:00:41 đến 0:00:45.",
       "en": "Subtitle “Minh scores in the 78th minute” from 0:00:41 to 0:00:45."
      },
      {
       "vi": "Nhạc nền Fade Out ở 5 giây cuối; chuyển cảnh mờ dần giữa các cảnh.",
       "en": "Music fades out over the last 5 seconds; fade transitions between scenes."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Polish makes the difference.",
     "Chỉnh chu tạo nên khác biệt."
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
      "vi": "Câu hỏi: muốn nhạc nền nhỏ dần ở cuối phim, em làm ở đâu trong VideoPad? Chatbot trả lời: Ở chế độ Storyboard, nháy vào nút chuyển cảnh cuối cùng là chỉnh được âm lượng nhạc.",
      "en": "Question: where do I make the music fade at the end in VideoPad? The chatbot says: In Storyboard, click the last transition button to change the music volume."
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
        "vi": "Âm lượng nhạc chỉnh ở chế độ Timeline: nháy phải đoạn âm thanh trên Audio track → Fade Out; nút chuyển cảnh chỉ đổi hiệu ứng hình.",
        "en": "Music is adjusted in Timeline: right-click the audio track → Fade Out; transition buttons change picture effects only."
       },
       {
        "vi": "Đúng, nút chuyển cảnh chỉnh âm lượng.",
        "en": "It's right; transitions set volume."
       },
       {
        "vi": "Sai vì phải dùng phụ đề.",
        "en": "Wrong because subtitles are needed."
       },
       {
        "vi": "Sai vì không chỉnh được nhạc.",
        "en": "Wrong because music can't be changed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng công cụ biên tập trên trang tự học.",
       "en": "Check the editing tools table on the self-study page."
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
       "vi": "Phụ đề bị cảnh báo không đủ thời gian đọc. Em sửa thế nào?",
       "en": "A subtitle is flagged as too fast. How do you fix it?"
      },
      "chon": [
       {
        "vi": "Kéo dài thời gian hiện hoặc rút gọn câu.",
        "en": "Show it longer or shorten the line."
       },
       {
        "vi": "Cho chữ to hơn.",
        "en": "Make the text bigger."
       },
       {
        "vi": "Bỏ chuyển cảnh.",
        "en": "Remove transitions."
       },
       {
        "vi": "Tăng âm lượng.",
        "en": "Turn up the volume."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Người xem cần đủ thời gian đọc.",
       "en": "Viewers need time to read."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 30 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 30 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bản phim hoàn chỉnh của CLB",
    "en": "The club's finished film"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Biên tập bản phim thử: thời lượng hợp lí, nhạc Fade Out, chuyển cảnh.",
       "en": "Edit the draft: sensible durations, music fade-out, transitions."
      },
      {
       "vi": "Thêm ít nhất ba phụ đề ghi tên người, trận, thời gian.",
       "en": "Add at least three subtitles with names, matches and dates."
      },
      {
       "vi": "Xuất phim .mp4 và giới thiệu bằng tiếng Anh.",
       "en": "Export to .mp4 and present it in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: phụ đề giúp những người xem nào?",
      "en": "Discuss: which viewers do subtitles help?"
     }
    }
   ],
   "giang": [
    [
     "Share your film.",
     "Chia sẻ phim."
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
        "edit",
        "biên tập, chỉnh sửa"
       ],
       [
        "replace",
        "thay thế"
       ],
       [
        "subtitle",
        "phụ đề"
       ],
       [
        "fade out",
        "nhỏ dần, mờ dần"
       ],
       [
        "volume",
        "âm lượng"
       ],
       [
        "rotate",
        "xoay"
       ],
       [
        "apply",
        "áp dụng"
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
       "vi": "Kể năm công cụ biên tập phim.",
       "en": "Name the five editing tools."
      },
      {
       "vi": "Fade Out làm ở chế độ nào?",
       "en": "Which mode is Fade Out in?"
      },
      {
       "vi": "Dự án VideoPad lưu đuôi gì?",
       "en": "What extension do VideoPad projects use?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Timeline. Câu 3: .vpj.",
      "en": "Answer to question 2: Timeline. Question 3: .vpj."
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
      "vi": "Bài sau: thực hành tạo phim hoạt hình. Về nhà hoàn thành phim và làm đề tự luyện.",
      "en": "Next lesson: making an animated film. At home, finish the film and do the practice test."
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
