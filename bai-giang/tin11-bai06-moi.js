/* Bài giảng song ngữ – Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai06.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: dịch vụ: Google Drive, OneDrive, iCloud, Dropbox. Ba quyền: chỉ xem (Người xem), được nhận xét (Người nhận xét), chỉnh sửa (Người chỉnh sửa, cao nhất: xem, nhận xét, chỉnh sửa, xoá, tạo mới, đổi tên). Chủ sở hữu có thể huỷ chia sẻ hoặc đổi chế độ bất cứ lúc nào.
   Bài cũ tin11-bai06 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai06-moi",
 "tomTat": "../tin-hoc/tin11-bai06.html",
 "tieuDe": {
  "vi": "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet (khung Góc Lý Tin)",
  "en": "Lesson 6. Storing and sharing files on the Internet (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, tài khoản Google của trường; tệp video, ảnh mẫu nhỏ.",
     "en": "Computers with Internet and school Google accounts; small sample video and photo files."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 6 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và chuyển giao diện Google Drive sang tiếng Anh (New, File upload, Share, Viewer, Commenter, Editor). Lớp khá: Mức 3 – nhóm so sánh hai dịch vụ lưu trữ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 6 in English. New classes: Level 1 – only the word list and Google Drive in English (New, File upload, Share, Viewer, Commenter, Editor). Stronger classes: Level 3 – groups compare two storage services in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 6 và giao diện tiếng Anh của Google Drive; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "cloud storage",
     "am": "/klaʊd ˈstɔːrɪdʒ/",
     "nghia": "lưu trữ đám mây",
     "cau": "Cloud storage keeps your files on servers on the Internet."
    },
    {
     "tu": "upload",
     "am": "/ˌʌpˈləʊd/",
     "nghia": "tải lên",
     "cau": "Upload the group plan to Google Drive."
    },
    {
     "tu": "download",
     "am": "/ˌdaʊnˈləʊd/",
     "nghia": "tải xuống",
     "cau": "You can download the file to your laptop at home."
    },
    {
     "tu": "share",
     "am": "/ʃeə(r)/",
     "nghia": "chia sẻ",
     "cau": "Share the file with every member of your group."
    },
    {
     "tu": "viewer",
     "am": "/ˈvjuːə(r)/",
     "nghia": "người xem",
     "cau": "A viewer can only open and read the file."
    },
    {
     "tu": "commenter",
     "am": "/ˈkɒmentə(r)/",
     "nghia": "người nhận xét",
     "cau": "A commenter can read the file and add comments."
    },
    {
     "tu": "editor",
     "am": "/ˈedɪtə(r)/",
     "nghia": "người chỉnh sửa",
     "cau": "An editor can change, rename and delete the file."
    },
    {
     "tu": "access",
     "am": "/ˈækses/",
     "nghia": "quyền truy cập",
     "cau": "The owner can remove access at any time."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả quyền",
       "en": "Describing permissions"
      },
      "mau": [
       "A viewer can read the file but cannot change it.",
       "An editor can do everything, including deleting the file."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Click New, then choose File upload.",
       "Right-click the file, choose Share and type your friend's email address."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu ưu, nhược điểm",
       "en": "Giving advantages and disadvantages"
      },
      "mau": [
       "One advantage is that we can open the file anywhere.",
       "One disadvantage is that we need an Internet connection."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đặt Google Drive sang giao diện tiếng Anh, khi hướng dẫn bạn chia sẻ tệp, khi kiểm tra sự khác nhau giữa các quyền và khi nêu ưu, nhược điểm.",
     "en": "Ss speak and write English when they use Google Drive in English, guide a partner to share a file, test the differences between permissions and give advantages and disadvantages."
    }
   },
   "c4": {
    "content": {
     "vi": "Dịch vụ lưu trữ và chia sẻ tệp trên Internet; ổ đĩa trực tuyến: tải lên, tạo và quản lí tệp, thư mục, chia sẻ với ba quyền; thực hành trên Google Drive.",
     "en": "File storage and sharing services on the Internet; online drives: upload, create and manage files and folders, share with three permission levels; practice on Google Drive."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả quyền, hướng dẫn thao tác, nêu ưu và nhược điểm.",
     "en": "Use the frames in b) to describe permissions, give instructions and give advantages and disadvantages."
    },
    "cognition": {
     "vi": "Giải thích vì sao gọi là “lưu trữ đám mây”; chọn quyền phù hợp cho từng người; đánh giá ưu, nhược điểm.",
     "en": "Explain why it is called “cloud storage”; choose the right permission for each person; evaluate advantages and disadvantages."
    },
    "culture": {
     "vi": "Chia sẻ có trách nhiệm: đúng người, đúng quyền; bảo vệ mật khẩu; không tải lên thông tin riêng tư của người khác.",
     "en": "Share responsibly: the right people, the right permission; protect your password; do not upload other people's private information."
    }
   },
   "phieu": {
    "tomTat": [
     "Cloud storage services (Google Drive, OneDrive, iCloud, Dropbox) give each user an online drive on servers on the Internet.",
     "On an online drive you can upload files and folders, create and organise them, and often open and edit office files online.",
     "When sharing, the owner chooses a permission: viewer (view only), commenter (view and comment) or editor (the highest: view, comment, edit, delete, rename).",
     "The owner can stop sharing or change the permission at any time."
    ],
    "viDu": {
     "de": "Share the group plan so that Lan can only read it and Minh can correct it.",
     "buoc": [
      "Step 1 – Right-click the file and choose Share.",
      "Step 2 – Type Lan's email address and choose Viewer; type Minh's email address and choose Editor.",
      "Step 3 – Write a short message and click Send; check who has access in the file's details."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which permission is the highest?",
      "chon": [
       "Viewer",
       "Commenter",
       "Editor",
       "Guest"
      ],
      "dung": 2,
      "dap": "C. Editor."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "upload",
        "tải lên"
       ],
       [
        "share",
        "chia sẻ"
       ],
       [
        "commenter",
        "người nhận xét"
       ],
       [
        "access",
        "quyền truy cập"
       ]
      ],
      "dap": "1 – tải lên; 2 – chia sẻ; 3 – người nhận xét; 4 – quyền truy cập."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Cloud storage needs an Internet connection.",
        "dung": true
       },
       {
        "en": "A commenter can delete the file.",
        "dung": false
       },
       {
        "en": "The owner can change the permission after sharing.",
        "dung": true
       },
       {
        "en": "Free cloud storage has no limit.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A free plan gives 15 GB. Your photos use 9.6 GB and your documents use 2.4 GB. How much space is left?",
      "dap": "15 − (9.6 + 2.4) = 3 GB."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why it is called “cloud storage”.",
      "dap": "Files are kept on the provider's servers somewhere on the Internet; we do not need to know where, and the Internet is often drawn as a cloud."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 6, tr.32–35."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được tính năng của ổ đĩa trực tuyến và giải thích tên gọi “lưu trữ đám mây”.",
      "en": "States the features of an online drive and explains the name “cloud storage”."
     },
     {
      "vi": "Tải được tệp lên Google Drive và chia sẻ với quyền phù hợp.",
      "en": "Uploads a file to Google Drive and shares it with a suitable permission."
     },
     {
      "vi": "Kiểm tra, thay đổi, huỷ được việc chia sẻ; nêu được ưu, nhược điểm.",
      "en": "Checks, changes and removes sharing; states advantages and disadvantages."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng viewer, commenter, editor trong câu “… can … but cannot …”.",
      "en": "Uses viewer, commenter and editor correctly in “… can … but cannot …”."
     },
     {
      "vi": "Hướng dẫn được thao tác bằng câu mệnh lệnh.",
      "en": "Gives instructions with imperative sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nêu điều người nhận xét làm được và không làm được.",
      "en": "Write one English sentence about what a commenter can and cannot do."
     },
     {
      "vi": "Nêu một ưu điểm và một nhược điểm của lưu trữ đám mây.",
      "en": "Name one advantage and one disadvantage of cloud storage."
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
     "vi": "Trang tin-hoc/tin11-bai06.html.",
     "en": "Page tin-hoc/tin11-bai06.html."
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
     "vi": "Kiến thức: lưu trữ và chia sẻ tệp trên Internet",
     "en": "Explain: storing and sharing files online"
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
    "vi": "Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin",
    "en": "Topic 2. Storing, searching and exchanging information"
   },
   "tieu": {
    "vi": "Bài 6. Lưu trữ và chia sẻ tệp tin trên Internet",
    "en": "Lesson 6. Storing and sharing files on the Internet"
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
      "vi": "Video các trận đấu của CLB nặng, cần chia sẻ cho cả đội và ban huấn luyện → làm theo trang tự học: tải lên ổ đĩa trực tuyến, tạo thư mục, chia sẻ với quyền người xem, người nhận xét, người chỉnh sửa → chọn quyền phù hợp cho từng nhóm → phản biện lời khuyên của AI cấp quyền chỉnh sửa cho mọi người",
      "en": "The club's match videos are large and must be shared with the squad and coaches → follow the self-study page: upload to a cloud drive, create folders, share as viewer, commenter or editor → choose the right access for each group → question AI advice to give everyone edit access"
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
     "Good morning, class. Match videos are too big for USB sticks passed around the changing room. Today we store them online and share them with the right people, in the right way.",
     "Chào cả lớp. Video trận đấu quá nặng để chuyền USB trong phòng thay đồ. Hôm nay ta lưu chúng trên mạng và chia sẻ đúng người, đúng cách."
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
     "cloud storage",
     "/klaʊd ˈstɔːrɪdʒ/",
     "lưu trữ đám mây"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai06.html. Thực hành trên Google Drive bằng tài khoản Google của trường (hoặc OneDrive, Dropbox). Dùng tệp mẫu, không dùng video có hình học sinh chưa xin phép. Trang có bảng đối chiếu tên quyền trong SGK với Google Drive. Bài cũ (tin11-bai06) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng** ổ đĩa trực tuyến (Google Drive, Dropbox…) để tải lên, tạo, quản lí thư mục, tệp.",
       "en": "**Use** a cloud drive (Google Drive, Dropbox…) to upload, create and manage folders and files."
      },
      {
       "vi": "**Chia sẻ** thư mục, tệp với quyền phù hợp; huỷ, đổi chế độ chia sẻ.",
       "en": "**Share** folders and files with suitable access; remove or change sharing."
      },
      {
       "vi": "**Nêu bằng tiếng Việt và tiếng Anh** ưu, nhược điểm của lưu trữ trực tuyến.",
       "en": "**State in Vietnamese and in English** the pros and cons of online storage."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện cấp quyền quá mức.",
       "en": "**Judge an AI answer**: spot excessive access."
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
         "vi": "Kiến thức song ngữ: lưu trữ và chia sẻ tệp trên Internet",
         "en": "Key ideas in two languages: storing and sharing files online"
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
         "vi": "Lưu trữ, sắp xếp và chia sẻ tệp trên ổ đĩa trực tuyến; cấp quyền đúng mức; bảo vệ tài khoản.",
         "en": "Store, organise and share files on an online drive; give the right permission; protect your account."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết ổ đĩa trực tuyến có trợ lí AI tóm tắt, tìm tệp; cân nhắc quyền riêng tư trước khi cho AI đọc tệp.",
         "en": "Know that online drives have AI assistants to summarise and find files; think about privacy before letting AI read your files."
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
         "vi": "cloud storage",
         "en": "cloud storage"
        },
        {
         "vi": "/klaʊd ˈstɔːrɪdʒ/",
         "en": "/klaʊd ˈstɔːrɪdʒ/"
        },
        {
         "vi": "lưu trữ đám mây",
         "en": "lưu trữ đám mây"
        }
       ],
       [
        {
         "vi": "upload",
         "en": "upload"
        },
        {
         "vi": "/ˌʌpˈləʊd/",
         "en": "/ˌʌpˈləʊd/"
        },
        {
         "vi": "tải lên",
         "en": "tải lên"
        }
       ],
       [
        {
         "vi": "download",
         "en": "download"
        },
        {
         "vi": "/ˌdaʊnˈləʊd/",
         "en": "/ˌdaʊnˈləʊd/"
        },
        {
         "vi": "tải xuống",
         "en": "tải xuống"
        }
       ],
       [
        {
         "vi": "share",
         "en": "share"
        },
        {
         "vi": "/ʃeə(r)/",
         "en": "/ʃeə(r)/"
        },
        {
         "vi": "chia sẻ",
         "en": "chia sẻ"
        }
       ],
       [
        {
         "vi": "viewer",
         "en": "viewer"
        },
        {
         "vi": "/ˈvjuːə(r)/",
         "en": "/ˈvjuːə(r)/"
        },
        {
         "vi": "người xem",
         "en": "người xem"
        }
       ],
       [
        {
         "vi": "commenter",
         "en": "commenter"
        },
        {
         "vi": "/ˈkɒmentə(r)/",
         "en": "/ˈkɒmentə(r)/"
        },
        {
         "vi": "người nhận xét",
         "en": "người nhận xét"
        }
       ],
       [
        {
         "vi": "editor",
         "en": "editor"
        },
        {
         "vi": "/ˈedɪtə(r)/",
         "en": "/ˈedɪtə(r)/"
        },
        {
         "vi": "người chỉnh sửa",
         "en": "người chỉnh sửa"
        }
       ],
       [
        {
         "vi": "access",
         "en": "access"
        },
        {
         "vi": "/ˈækses/",
         "en": "/ˈækses/"
        },
        {
         "vi": "quyền truy cập",
         "en": "quyền truy cập"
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
     "cloud storage",
     "/klaʊd ˈstɔːrɪdʒ/",
     "lưu trữ đám mây"
    ],
    [
     "upload",
     "/ˌʌpˈləʊd/",
     "tải lên"
    ],
    [
     "download",
     "/ˌdaʊnˈləʊd/",
     "tải xuống"
    ],
    [
     "share",
     "/ʃeə(r)/",
     "chia sẻ"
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
    "vi": "Tình huống: chia sẻ video trận đấu",
    "en": "Problem: sharing match videos"
   },
   "khoi": [
    {
     "p": {
      "vi": "Video trận bán kết dung lượng 4 GB. Các cầu thủ cần xem lại; ban huấn luyện cần ghi nhận xét vào bảng phân tích; chỉ đội trưởng và huấn luyện viên được sắp xếp, đổi tên, xoá tệp.",
      "en": "The semi-final video is 4 GB. Players need to watch it; coaches need to comment on the analysis sheet; only the captain and coach may organise, rename and delete files."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đưa tệp từ máy tính lên ổ đĩa trực tuyến gọi là gì?",
       "en": "What is copying a file from your computer to a cloud drive called?"
      },
      "chon": [
       {
        "vi": "Tải lên (upload).",
        "en": "Upload."
       },
       {
        "vi": "Tải xuống (download).",
        "en": "Download."
       },
       {
        "vi": "Nén tệp.",
        "en": "Compress."
       },
       {
        "vi": "Định dạng đĩa.",
        "en": "Format."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tải xuống là lấy tệp từ ổ đĩa trực tuyến về máy.",
       "en": "Download brings a file from the cloud to your device."
      }
     }
    }
   ],
   "giang": [
    [
     "Store once, share safely.",
     "Lưu một lần, chia sẻ an toàn."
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
      "vi": "Cầu thủ chỉ cần xem video. Chọn quyền nào?",
      "en": "Players only need to watch. Which access?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Người xem (chỉ xem).",
       "en": "A. Viewer."
      },
      {
       "vi": "B. Người nhận xét.",
       "en": "B. Commenter."
      },
      {
       "vi": "C. Người chỉnh sửa.",
       "en": "C. Editor."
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
       "vi": "Lưu trữ và chia sẻ tệp tin trên Internet – trang tự học Tin 11 Bài 6",
       "en": "Storing and sharing files online – Tin 11 Lesson 6 self-study page"
      },
      "url": "../tin-hoc/tin11-bai06.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu mục 1 (ổ đĩa trực tuyến, tải lên, tạo, chia sẻ, bảng ba quyền) và mục 2 (thực hành).",
      "ds": [
       {
        "vi": "Đăng nhập Google Drive bằng tài khoản trường; tạo thư mục CLB_Video, tải lên một tệp mẫu.",
        "en": "Sign in to Google Drive with your school account; create CLB_Video and upload a sample file."
       },
       {
        "vi": "Chia sẻ thư mục: cầu thủ quyền Người xem, ban huấn luyện quyền Người nhận xét, đội trưởng quyền Người chỉnh sửa (dùng địa chỉ bạn cùng lớp).",
        "en": "Share the folder: players as Viewer, coaches as Commenter, captain as Editor (use classmates' addresses)."
       },
       {
        "vi": "Đổi quyền một bạn, rồi huỷ chia sẻ; bạn đó thử mở lại.",
        "en": "Change one classmate's access, then remove it; they try to open it again."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Give the lowest access that does the job.",
     "Cấp quyền thấp nhất mà vẫn làm được việc."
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
        "vi": "Người dùng",
        "en": "User"
       },
       {
        "vi": "Quyền",
        "en": "Access"
       },
       {
        "vi": "Làm được",
        "en": "Can"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cầu thủ",
         "en": "Players"
        },
        {
         "vi": "Người xem",
         "en": "Viewer"
        },
        {
         "vi": "xem video",
         "en": "watch"
        }
       ],
       [
        {
         "vi": "Ban huấn luyện",
         "en": "Coaches"
        },
        {
         "vi": "Người nhận xét",
         "en": "Commenter"
        },
        {
         "vi": "xem, nhận xét",
         "en": "watch, comment"
        }
       ],
       [
        {
         "vi": "Đội trưởng",
         "en": "Captain"
        },
        {
         "vi": "Người chỉnh sửa",
         "en": "Editor"
        },
        {
         "vi": "xem, nhận xét, sửa, xoá, đổi tên, tạo mới",
         "en": "watch, comment, edit, delete, rename, create"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Editors can delete: choose them carefully.",
     "Người chỉnh sửa xoá được: chọn cẩn thận."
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
    "vi": "Ưu và nhược điểm của lưu trữ trực tuyến",
    "en": "Pros and cons of online storage"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ưu điểm",
        "en": "Pros"
       },
       {
        "vi": "Nhược điểm",
        "en": "Cons"
       }
      ],
      "hang": [
       [
        {
         "vi": "không phụ thuộc dung lượng đĩa của máy",
         "en": "not limited by your own disk"
        },
        {
         "vi": "cần Internet; mạng chậm thì tải chậm",
         "en": "needs Internet; slow networks mean slow transfers"
        }
       ],
       [
        {
         "vi": "truy cập mọi lúc, mọi nơi, nhiều thiết bị",
         "en": "access anywhere, any time, any device"
        },
        {
         "vi": "dung lượng miễn phí có giới hạn",
         "en": "free space is limited"
        }
       ],
       [
        {
         "vi": "máy hỏng vẫn còn dữ liệu; chia sẻ dễ",
         "en": "data survives a broken computer; easy sharing"
        },
        {
         "vi": "nguy cơ lộ thông tin nếu chia sẻ sai, mất tài khoản",
         "en": "leaks if shared wrongly or the account is lost"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Convenient, but protect your account.",
     "Tiện lợi nhưng phải bảo vệ tài khoản."
    ]
   ],
   "meo": "Năng lực số: lưu trữ, chia sẻ dữ liệu an toàn."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ổ đĩa trực tuyến",
    "en": "Cloud drives"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dịch vụ lưu trữ trực tuyến (Google Drive, OneDrive, iCloud, Dropbox) cung cấp ổ đĩa trực tuyến: tải lên, tải xuống, tạo, quản lí thư mục, tệp, có thể chỉnh sửa trực tuyến.",
       "en": "Online storage services (Google Drive, OneDrive, iCloud, Dropbox) provide a cloud drive: upload, download, create and manage folders and files, sometimes edit online."
      },
      {
       "vi": "Chia sẻ với ba quyền: chỉ xem; được nhận xét; chỉnh sửa (cao nhất, gồm xoá, đổi tên, tạo mới).",
       "en": "Share with three levels: view only; comment; edit (highest, includes delete, rename, create)."
      },
      {
       "vi": "Chủ sở hữu có thể huỷ chia sẻ hoặc đổi chế độ chia sẻ bất cứ lúc nào.",
       "en": "The owner can remove or change sharing at any time."
      }
     ]
    }
   ],
   "giang": [
    [
     "Share the file, not your password.",
     "Chia sẻ tệp, không chia sẻ mật khẩu."
    ]
   ],
   "lenh": [
    [
     "Say upload, download and share in English.",
     "Nói tải lên, tải xuống, chia sẻ bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "cloud storage",
     "/klaʊd ˈstɔːrɪdʒ/",
     "lưu trữ đám mây"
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
    "vi": "Ví dụ: tổ chức ổ đĩa của CLB",
    "en": "Example: organising the club drive"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "CLB_Video → 2026_GiaiTruong → BanKet.mp4, ChungKet.mp4",
       "en": "CLB_Video → 2026_GiaiTruong → BanKet.mp4, ChungKet.mp4"
      },
      {
       "vi": "CLB_PhanTich → BangPhanTich_ChungKet (ban huấn luyện nhận xét)",
       "en": "CLB_PhanTich → BangPhanTich_ChungKet (coaches comment)"
      },
      {
       "vi": "Hết mùa giải: huỷ chia sẻ với cầu thủ đã ra trường.",
       "en": "End of season: remove access for players who have graduated."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Review who has access each season.",
     "Mỗi mùa xem lại ai đang có quyền."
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
      "vi": "Câu hỏi: chia sẻ thư mục video cho 25 cầu thủ xem thế nào cho nhanh? Chatbot khuyên: Cấp quyền Người chỉnh sửa cho tất cả để khỏi bị hỏi quyền, ai cũng sắp xếp được.",
      "en": "Question: how do I quickly share the video folder for 25 players to watch? The chatbot says: Make everyone Editor so nobody has to ask; everyone can organise."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời khuyên sai ở đâu?",
       "en": "What is wrong with the advice?"
      },
      "chon": [
       {
        "vi": "Người chỉnh sửa có thể xoá, đổi tên, sửa tệp; cầu thủ chỉ cần xem nên cấp quyền Người xem.",
        "en": "Editors can delete, rename and change files; players only need Viewer."
       },
       {
        "vi": "Đúng, càng nhiều quyền càng tốt.",
        "en": "It's right; more access is better."
       },
       {
        "vi": "Sai vì không chia sẻ được video.",
        "en": "Wrong because videos can't be shared."
       },
       {
        "vi": "Sai vì phải gửi mật khẩu cho cả đội.",
        "en": "Wrong because the password must be sent to all."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng ba quyền và lỗi thường gặp trên trang tự học.",
       "en": "Check the access table and common mistakes on the self-study page."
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
       "vi": "Quyền nào cho phép xem và góp ý nhưng không sửa được tệp?",
       "en": "Which access allows viewing and commenting but not editing?"
      },
      "chon": [
       {
        "vi": "Người nhận xét.",
        "en": "Commenter."
       },
       {
        "vi": "Người xem.",
        "en": "Viewer."
       },
       {
        "vi": "Người chỉnh sửa.",
        "en": "Editor."
       },
       {
        "vi": "Chủ sở hữu.",
        "en": "Owner."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Người xem chỉ xem được.",
       "en": "A viewer can only view."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 6 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 6 practice test with solutions on Góc Lý Tin."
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
    "vi": "Lập kế hoạch chia sẻ cho CLB",
    "en": "Plan the club's sharing"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập bảng: mỗi thư mục của CLB, ai được quyền gì, khi nào huỷ.",
       "en": "Make a table: each club folder, who gets which access, when to remove it."
      },
      {
       "vi": "Kiểm tra dung lượng miễn phí còn lại trong ổ đĩa trực tuyến của em.",
       "en": "Check the free space left in your cloud drive."
      },
      {
       "vi": "Viết ba câu tiếng Anh giải thích ba quyền chia sẻ.",
       "en": "Write three English sentences explaining the three access levels."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: có nên chia sẻ thư mục bằng liên kết “ai có đường liên kết cũng xem được”?",
      "en": "Discuss: should a folder be shared as “anyone with the link”?"
     }
    }
   ],
   "giang": [
    [
     "Least access, least risk.",
     "Quyền ít nhất, rủi ro ít nhất."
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
        "cloud storage",
        "lưu trữ đám mây"
       ],
       [
        "upload",
        "tải lên"
       ],
       [
        "download",
        "tải xuống"
       ],
       [
        "share",
        "chia sẻ"
       ],
       [
        "viewer",
        "người xem"
       ],
       [
        "commenter",
        "người nhận xét"
       ],
       [
        "editor",
        "người chỉnh sửa"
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
       "vi": "Kể hai dịch vụ lưu trữ trực tuyến.",
       "en": "Name two online storage services."
      },
      {
       "vi": "Kể ba quyền chia sẻ.",
       "en": "Name the three sharing levels."
      },
      {
       "vi": "Có lấy lại quyền đã chia sẻ được không?",
       "en": "Can you take back shared access?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: được, chủ sở hữu huỷ hoặc đổi chế độ chia sẻ bất cứ lúc nào.",
      "en": "Answer to question 3: yes, the owner can remove or change it at any time."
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
      "vi": "Bài sau: thực hành tìm kiếm thông tin trên Internet. Về nhà lập kế hoạch chia sẻ và làm đề tự luyện.",
      "en": "Next lesson: searching the Internet. At home, make the sharing plan and do the practice test."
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
