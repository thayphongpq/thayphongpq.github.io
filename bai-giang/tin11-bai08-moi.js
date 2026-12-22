/* Bài giảng song ngữ – Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai08.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: Gmail tự đánh dấu quan trọng (màu vàng), tìm lại bằng is:important; nhãn do em tạo, một thư gắn được nhiều nhãn, xoá thư là xoá khỏi mọi nhãn; Fanpage để quảng bá tổ chức; quyền riêng tư: chọn người xem, Trang cá nhân và gắn thẻ, Chế độ xem.
   Bài cũ tin11-bai08 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai08-moi",
 "tomTat": "../tin-hoc/tin11-bai08.html",
 "tieuDe": {
  "vi": "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội (khung Góc Lý Tin)",
  "en": "Lesson 8. Advanced practice with email and social networks (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, tài khoản Gmail; tài khoản Facebook của giáo viên để làm mẫu.",
     "en": "Computers with Internet and Gmail; the teacher's Facebook account for the demo."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 8 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và giao diện Gmail tiếng Anh (Inbox, Labels, Create new label, Important). Lớp khá: Mức 3 – nhóm viết lời giới thiệu Fanpage lớp bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 8 in English. New classes: Level 1 – only the word list and Gmail in English (Inbox, Labels, Create new label, Important). Stronger classes: Level 3 – groups write the class Page bio in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 8 và giao diện tiếng Anh của Gmail, Facebook; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "inbox",
     "am": "/ˈɪnbɒks/",
     "nghia": "hộp thư đến",
     "cau": "New emails appear in your inbox."
    },
    {
     "tu": "importance marker",
     "am": "/ɪmˈpɔːtns ˈmɑːkə(r)/",
     "nghia": "dấu quan trọng",
     "cau": "Gmail adds a yellow importance marker to important emails."
    },
    {
     "tu": "label",
     "am": "/ˈleɪbl/",
     "nghia": "nhãn",
     "cau": "I put the label School on all my homework emails."
    },
    {
     "tu": "folder",
     "am": "/ˈfəʊldə(r)/",
     "nghia": "thư mục",
     "cau": "A label is different from a folder."
    },
    {
     "tu": "Page (fanpage)",
     "am": "/peɪdʒ/",
     "nghia": "trang (Fanpage)",
     "cau": "Our class Page shares photos of school events."
    },
    {
     "tu": "privacy",
     "am": "/ˈprɪvəsi/",
     "nghia": "quyền riêng tư",
     "cau": "Check your privacy settings before you post."
    },
    {
     "tu": "audience",
     "am": "/ˈɔːdiəns/",
     "nghia": "đối tượng (người xem)",
     "cau": "Choose Friends as the audience for this post."
    },
    {
     "tu": "tag",
     "am": "/tæɡ/",
     "nghia": "gắn thẻ",
     "cau": "Ask your friends before you tag them in a photo."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách sắp xếp thư",
       "en": "Describing how to organise email"
      },
      "mau": [
       "I created a label called Class 11A and added it to five emails.",
       "When I delete an email, it disappears from every label."
      ]
     },
     {
      "chucNang": {
       "vi": "Giới thiệu một trang",
       "en": "Introducing a Page"
      },
      "mau": [
       "This Page shares news, photos and events of class 11A.",
       "Follow our Page to get updates about school activities."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói về quyền riêng tư",
       "en": "Talking about privacy"
      },
      "mau": [
       "Only my friends can see my future posts.",
       "I review posts I am tagged in before they appear on my profile."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi dùng Gmail tiếng Anh, khi viết tiểu sử cho Fanpage lớp, khi giải thích các lựa chọn quyền riêng tư và khi đọc kết quả chương trình mô phỏng nhãn.",
     "en": "Ss speak and write English when they use Gmail in English, write the class Page bio, explain privacy options and read the output of the label simulation."
    }
   },
   "c4": {
    "content": {
     "vi": "Dấu quan trọng và nhãn trong Gmail; tạo Fanpage trên Facebook; cài đặt người xem bài viết, trang cá nhân và gắn thẻ.",
     "en": "Importance markers and labels in Gmail; creating a Facebook Page; setting post audience, profile and tagging."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả cách sắp xếp thư, giới thiệu trang, nói về quyền riêng tư.",
     "en": "Use the frames in b) to describe organising email, introduce a Page and talk about privacy."
    },
    "cognition": {
     "vi": "Phân biệt nhãn và thư mục; chọn đối tượng người xem phù hợp từng bài; dự đoán hệ quả của mỗi cài đặt.",
     "en": "Tell labels and folders apart; choose a suitable audience for each post; predict the result of each setting."
    },
    "culture": {
     "vi": "Ứng xử văn minh trên mạng; xin phép trước khi đăng ảnh, gắn thẻ bạn; bảo vệ thông tin cá nhân; tuân thủ quy định độ tuổi của mạng xã hội.",
     "en": "Behave politely online; ask before posting photos or tagging friends; protect personal information; follow social networks' age rules."
    }
   },
   "phieu": {
    "tomTat": [
     "Gmail marks important emails with a yellow importance marker; click it to change, and search is:important to list them all.",
     "Labels sort emails by topic; one email can have several labels. A label is not a folder: deleting an email removes it from every label.",
     "A Facebook Page helps organisations promote their image, brand and products; create it from Pages → Create Page.",
     "Privacy settings let you choose who sees your posts (Public, Friends, Friends except…, Specific friends, Only me) and control your profile and tagging. Always test your settings."
    ],
    "viDu": {
     "de": "Find all emails from your English club quickly in future.",
     "buoc": [
      "Step 1 – Next to Labels in the left column, click + (Create new label), type English Club and click Create.",
      "Step 2 – Tick the club's emails, click the Labels icon and choose English Club.",
      "Step 3 – Next time, click English Club in the left column or search label:english-club."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which search shows all important emails in Gmail?",
      "chon": [
       "is: important",
       "is:important",
       "label:important ",
       "+important"
      ],
      "dung": 1,
      "dap": "B. is:important (no space)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "label",
        "nhãn"
       ],
       [
        "audience",
        "đối tượng người xem"
       ],
       [
        "tag",
        "gắn thẻ"
       ],
       [
        "privacy",
        "quyền riêng tư"
       ]
      ],
      "dap": "1 – nhãn; 2 – đối tượng người xem; 3 – gắn thẻ; 4 – quyền riêng tư."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "One email can have more than one label.",
        "dung": true
       },
       {
        "en": "If you delete an email, it stays in its labels.",
        "dung": false
       },
       {
        "en": "Only me means nobody else can see the post.",
        "dung": true
       },
       {
        "en": "Pages are only for famous people.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "You have 120 emails. 35 have the label School, 20 have Club, and 8 of them have both. How many emails have at least one of these labels?",
      "dap": "35 + 20 − 8 = 47 emails."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should turn on tag review.",
      "dap": "So that posts I am tagged in only appear on my profile after I approve them, which protects my privacy."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 8, tr.39–42."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Đổi được dấu quan trọng, tìm được is:important.",
      "en": "Changes the importance marker and searches is:important."
     },
     {
      "vi": "Tạo, gán, sửa, xoá được nhãn; giải thích được nhãn khác thư mục.",
      "en": "Creates, applies, edits and deletes labels; explains how labels differ from folders."
     },
     {
      "vi": "Nêu được các bước tạo Fanpage; thiết lập và kiểm thử được quyền riêng tư.",
      "en": "States the steps to create a Page; sets and tests privacy settings."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng label, audience, tag trong câu.",
      "en": "Uses label, audience and tag correctly in sentences."
     },
     {
      "vi": "Viết được tiểu sử ngắn cho trang bằng tiếng Anh.",
      "en": "Writes a short Page bio in English."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nói nhãn khác thư mục thế nào.",
      "en": "Write one English sentence about how a label differs from a folder."
     },
     {
      "vi": "Chọn đối tượng người xem cho một bài viết về sinh nhật bạn và giải thích.",
      "en": "Choose an audience for a post about a friend's birthday and explain why."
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
     "vi": "Trang tin-hoc/tin11-bai08.html.",
     "en": "Page tin-hoc/tin11-bai08.html."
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
     "vi": "Kiến thức: thư điện tử và mạng xã hội nâng cao",
     "en": "Explain: advanced email and social networks"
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
    "vi": "Bài 8. Thực hành nâng cao sử dụng thư điện tử và mạng xã hội",
    "en": "Lesson 8. Advanced practice with email and social networks"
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
      "vi": "Thư của CLB bóng đá lẫn với thư quảng cáo, khó tìm lại → làm theo trang tự học: dấu quan trọng của Gmail, tạo và gán nhãn, mô phỏng nhãn bằng Python → tìm hiểu Fanpage của lớp và cài đặt quyền riêng tư → phản biện câu trả lời của AI rằng xoá thư ở một nhãn thì thư vẫn còn ở nhãn khác",
      "en": "Football-club emails get lost among adverts → follow the self-study page: Gmail importance markers, creating and applying labels, a Python label model → a class Fanpage and privacy settings → question an AI saying a deleted email stays under its other labels"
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
     "Good morning, class. Your inbox is like a kit bag: if nothing has a place, you cannot find your boots before the match. Today we sort emails and protect our profiles.",
     "Chào cả lớp. Hộp thư giống túi đồ tập: không xếp chỗ thì trước trận không tìm thấy giày. Hôm nay ta phân loại thư và bảo vệ trang cá nhân."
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
     "inbox",
     "/ˈɪnbɒks/",
     "hộp thư đến"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai08.html. Thực hành trên tài khoản Gmail của học sinh; Facebook yêu cầu từ 13 tuổi, em chưa có tài khoản thì quan sát thầy làm mẫu. Tên mục cài đặt của Gmail, Facebook có thể đổi theo phiên bản; đối chiếu màn hình thực tế trước giờ dạy. Bài cũ (tin11-bai08) vẫn giữ để so sánh."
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
       "vi": "**Đánh dấu và phân loại** thư bằng dấu quan trọng và nhãn.",
       "en": "**Mark and sort** emails with importance markers and labels."
      },
      {
       "vi": "**Khai thác** chức năng nâng cao của mạng xã hội: Fanpage, cài đặt quyền riêng tư.",
       "en": "**Use** advanced social network features: Pages and privacy settings."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** cách sắp xếp thư và cài đặt quyền riêng tư.",
       "en": "**Describe in Vietnamese and in English** how to sort emails and set privacy."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai về nhãn khi xoá thư.",
       "en": "**Judge an AI answer**: spot a wrong idea about labels and deleting."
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
         "vi": "Kiến thức song ngữ: thư điện tử và mạng xã hội nâng cao",
         "en": "Key ideas in two languages: advanced email and social networks"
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
         "vi": "Quản lí hộp thư; tạo và quản lí trang trên mạng xã hội; cài đặt quyền riêng tư; ứng xử văn minh trên mạng.",
         "en": "Manage an inbox; create and manage a social media Page; set privacy; behave politely online."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI giúp lọc thư rác, gợi ý trả lời, xếp bảng tin; luôn đọc lại trước khi gửi câu trả lời AI gợi ý.",
         "en": "Know that AI filters spam, suggests replies and ranks news feeds; always reread AI-suggested replies before sending."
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
         "vi": "inbox",
         "en": "inbox"
        },
        {
         "vi": "/ˈɪnbɒks/",
         "en": "/ˈɪnbɒks/"
        },
        {
         "vi": "hộp thư đến",
         "en": "hộp thư đến"
        }
       ],
       [
        {
         "vi": "importance marker",
         "en": "importance marker"
        },
        {
         "vi": "/ɪmˈpɔːtns ˈmɑːkə(r)/",
         "en": "/ɪmˈpɔːtns ˈmɑːkə(r)/"
        },
        {
         "vi": "dấu quan trọng",
         "en": "dấu quan trọng"
        }
       ],
       [
        {
         "vi": "label",
         "en": "label"
        },
        {
         "vi": "/ˈleɪbl/",
         "en": "/ˈleɪbl/"
        },
        {
         "vi": "nhãn",
         "en": "nhãn"
        }
       ],
       [
        {
         "vi": "folder",
         "en": "folder"
        },
        {
         "vi": "/ˈfəʊldə(r)/",
         "en": "/ˈfəʊldə(r)/"
        },
        {
         "vi": "thư mục",
         "en": "thư mục"
        }
       ],
       [
        {
         "vi": "Page (fanpage)",
         "en": "Page (fanpage)"
        },
        {
         "vi": "/peɪdʒ/",
         "en": "/peɪdʒ/"
        },
        {
         "vi": "trang (Fanpage)",
         "en": "trang (Fanpage)"
        }
       ],
       [
        {
         "vi": "privacy",
         "en": "privacy"
        },
        {
         "vi": "/ˈprɪvəsi/",
         "en": "/ˈprɪvəsi/"
        },
        {
         "vi": "quyền riêng tư",
         "en": "quyền riêng tư"
        }
       ],
       [
        {
         "vi": "audience",
         "en": "audience"
        },
        {
         "vi": "/ˈɔːdiəns/",
         "en": "/ˈɔːdiəns/"
        },
        {
         "vi": "đối tượng (người xem)",
         "en": "đối tượng (người xem)"
        }
       ],
       [
        {
         "vi": "tag",
         "en": "tag"
        },
        {
         "vi": "/tæɡ/",
         "en": "/tæɡ/"
        },
        {
         "vi": "gắn thẻ",
         "en": "gắn thẻ"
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
     "inbox",
     "/ˈɪnbɒks/",
     "hộp thư đến"
    ],
    [
     "importance marker",
     "/ɪmˈpɔːtns ˈmɑːkə(r)/",
     "dấu quan trọng"
    ],
    [
     "label",
     "/ˈleɪbl/",
     "nhãn"
    ],
    [
     "folder",
     "/ˈfəʊldə(r)/",
     "thư mục"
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
    "vi": "Tình huống: hộp thư lộn xộn của đội trưởng",
    "en": "Problem: the captain's messy inbox"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội trưởng CLB nhận mỗi tuần hàng chục thư: lịch tập, đăng kí giải, quảng cáo giày. Thư đăng kí giải tuần trước đã trôi xuống rất sâu, gần hết hạn mà chưa tìm thấy.",
      "en": "The club captain gets dozens of emails a week: training times, tournament entries, shoe adverts. Last week's entry email has sunk deep, and the deadline is close."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách nào giúp tìm lại thư cũ nhanh nhất?",
       "en": "Which way finds an old email fastest?"
      },
      "chon": [
       {
        "vi": "Gõ từ khoá vào ô tìm kiếm hoặc dùng nhãn.",
        "en": "Type keywords in the search box or use a label."
       },
       {
        "vi": "Cuộn hết hộp thư từ trên xuống.",
        "en": "Scroll through the whole inbox."
       },
       {
        "vi": "Xoá bớt thư cũ.",
        "en": "Delete old emails."
       },
       {
        "vi": "Đổi mật khẩu.",
        "en": "Change the password."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dấu sao, dấu quan trọng và nhãn cũng giúp tìm lại thư.",
       "en": "Stars, importance markers and labels also help."
      }
     }
    }
   ],
   "giang": [
    [
     "A sorted inbox saves time.",
     "Hộp thư gọn gàng tiết kiệm thời gian."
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
      "vi": "Gõ gì vào ô tìm kiếm của Gmail để xem các thư được đánh dấu quan trọng?",
      "en": "What do you type in Gmail's search box to see important emails?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. is:important",
       "en": "A. is:important"
      },
      {
       "vi": "B. filetype:pdf",
       "en": "B. filetype:pdf"
      },
      {
       "vi": "C. #important",
       "en": "C. #important"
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
       "vi": "Thực hành nâng cao sử dụng thư điện tử và mạng xã hội – trang tự học Tin 11 Bài 8",
       "en": "Advanced email and social networks – Tin 11 Lesson 8 self-study page"
      },
      "url": "../tin-hoc/tin11-bai08.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu Nhiệm vụ 1 (dấu quan trọng), Nhiệm vụ 2 (nhãn), đoạn mã mô phỏng nhãn, các bước tạo Fanpage và bảng người xem bài viết.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: tìm dấu quan trọng màu vàng; nếu không thấy, vào Cài đặt → Xem tất cả cài đặt → Hộp thư đến → Dấu quan trọng; thử tìm is:important.",
        "en": "Task 1: find the yellow importance marker; if hidden, go to Settings → See all settings → Inbox → Importance markers; search is:important."
       },
       {
        "vi": "Nhiệm vụ 2: tạo nhãn “CLB bóng đá”, gán cho thư lịch tập; gán thêm nhãn “Lớp 11A” cho một thư.",
        "en": "Task 2: create a “Football club” label, apply it to a training email; add a second label “Class 11A” to one email."
       },
       {
        "vi": "Chạy đoạn mã mô phỏng nhãn: xem nhãn School, xoá một thư, xem lại nhãn đó và các nhãn khác.",
        "en": "Run the label model: show the School label, delete an email, check that label and the others again."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "One email, many labels.",
     "Một thư, nhiều nhãn."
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
        "vi": "Ai làm và cách tìm lại",
        "en": "Who sets it and how to find it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Dấu quan trọng",
         "en": "Importance marker"
        },
        {
         "vi": "Gmail tự động, em đổi được; is:important",
         "en": "Gmail sets it, you can change it; is:important"
        }
       ],
       [
        {
         "vi": "Nhãn",
         "en": "Label"
        },
        {
         "vi": "em tự tạo và gán; nháy nhãn hoặc label:tên-nhãn",
         "en": "you create it; click it or label:name"
        }
       ],
       [
        {
         "vi": "Xoá thư có hai nhãn",
         "en": "Delete an email with two labels"
        },
        {
         "vi": "thư mất khỏi cả hai nhãn và hộp thư đến",
         "en": "it leaves both labels and the inbox"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Labels are tags, not copies.",
     "Nhãn là thẻ gắn, không phải bản sao."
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
    "vi": "Fanpage và quyền riêng tư",
    "en": "Pages and privacy"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Lựa chọn người xem",
        "en": "Audience"
       },
       {
        "vi": "Ai xem được",
        "en": "Who can see"
       }
      ],
      "hang": [
       [
        {
         "vi": "Công khai",
         "en": "Public"
        },
        {
         "vi": "mọi người, trên hoặc ngoài Facebook",
         "en": "anyone, on or off Facebook"
        }
       ],
       [
        {
         "vi": "Bạn bè",
         "en": "Friends"
        },
        {
         "vi": "bạn bè của em",
         "en": "your friends"
        }
       ],
       [
        {
         "vi": "Bạn bè cụ thể",
         "en": "Specific friends"
        },
        {
         "vi": "chỉ những bạn em chọn",
         "en": "only friends you pick"
        }
       ],
       [
        {
         "vi": "Chỉ mình tôi",
         "en": "Only me"
        },
        {
         "vi": "chỉ mình em",
         "en": "only you"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Fanpage là trang giúp tổ chức quảng bá hình ảnh, sự kiện. Trong Trang cá nhân và gắn thẻ, nên bật xét duyệt bài viết có gắn thẻ em, ẩn bình luận xúc phạm, dùng Chế độ xem để kiểm thử.",
      "en": "A Page lets an organisation promote its image and events. In Profile and tagging, turn on tag review, hide offensive comments and use View as to test."
     }
    }
   ],
   "giang": [
    [
     "Choose your audience before you post.",
     "Chọn người xem trước khi đăng."
    ]
   ],
   "meo": "Năng lực số: quản lí hộp thư, quyền riêng tư, ứng xử văn minh trên mạng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sắp xếp thư và bảo vệ trang cá nhân",
    "en": "Sorting email and protecting your profile"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Gmail đánh dấu thư quan trọng màu vàng dựa vào người gửi, thư hay mở, hay trả lời; em nháy để đổi; tìm lại bằng is:important.",
       "en": "Gmail marks important emails yellow from the sender and what you open or reply to; click to change it; find them with is:important."
      },
      {
       "vi": "Nhãn do em tạo để phân loại thư; một thư gắn được nhiều nhãn nhưng vẫn là một thư, xoá thư là xoá khỏi mọi nhãn.",
       "en": "You create labels to sort email; one email can have many labels but stays one email, so deleting removes it everywhere."
      },
      {
       "vi": "Fanpage quảng bá tổ chức; quyền riêng tư gồm chọn người xem từng bài, Trang cá nhân và gắn thẻ, Chế độ xem; xin phép trước khi đăng ảnh của bạn.",
       "en": "Pages promote organisations; privacy means choosing each post's audience, Profile and tagging, and View as; ask before posting a friend's photo."
      }
     ]
    }
   ],
   "giang": [
    [
     "Sort your mail, guard your profile.",
     "Xếp thư gọn, giữ trang cá nhân an toàn."
    ]
   ],
   "lenh": [
    [
     "Say label and privacy in English.",
     "Nói nhãn và quyền riêng tư bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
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
    "vi": "Ví dụ: nhãn cho CLB và Fanpage của lớp",
    "en": "Example: club labels and a class Page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhãn “CLB bóng đá” cho lịch tập, đăng kí giải; nhãn “Lớp 11A” cho thông báo của lớp.",
       "en": "A “Football club” label for training and entries; a “Class 11A” label for class notices."
      },
      {
       "vi": "Thư đăng kí giải gắn cả hai nhãn: hiện ở hai nơi nhưng chỉ là một thư.",
       "en": "The entry email has both labels: it shows in two places but is one email."
      },
      {
       "vi": "Fanpage của lớp đăng ảnh trận đấu, chọn người xem phù hợp, xin phép bạn trước khi gắn thẻ.",
       "en": "The class Page posts match photos, with a suitable audience, asking friends before tagging."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Ask before you tag.",
     "Xin phép trước khi gắn thẻ."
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
      "vi": "Câu hỏi: một thư gắn hai nhãn “CLB” và “Lớp 11A”, em xoá thư khi đang xem nhãn “CLB” thì sao? Chatbot trả lời: Thư chỉ mất khỏi nhãn “CLB”, ở nhãn “Lớp 11A” vẫn còn một bản sao nên không mất gì.",
      "en": "Question: an email has two labels, “Club” and “Class 11A”; what if I delete it while viewing “Club”? The chatbot says: It only leaves “Club”; a copy stays under “Class 11A”, so nothing is lost."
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
        "vi": "Nhãn không tạo bản sao; xoá thư là xoá khỏi mọi nhãn và hộp thư đến.",
        "en": "Labels make no copies; deleting removes the email from every label and the inbox."
       },
       {
        "vi": "Đúng, mỗi nhãn giữ một bản sao.",
        "en": "It's right; each label keeps a copy."
       },
       {
        "vi": "Sai vì thư không gắn được hai nhãn.",
        "en": "Wrong because an email can't have two labels."
       },
       {
        "vi": "Sai vì xoá thư thì mất cả tài khoản.",
        "en": "Wrong because deleting removes the account."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chạy lại đoạn mã mô phỏng nhãn trên trang tự học để kiểm chứng.",
       "en": "Run the label model on the self-study page to check."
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
       "vi": "Muốn chỉ những bạn em chọn xem được một bài, em chọn gì?",
       "en": "To let only chosen friends see a post, what do you pick?"
      },
      "chon": [
       {
        "vi": "Bạn bè cụ thể.",
        "en": "Specific friends."
       },
       {
        "vi": "Công khai.",
        "en": "Public."
       },
       {
        "vi": "Bạn bè.",
        "en": "Friends."
       },
       {
        "vi": "Chế độ xem.",
        "en": "View as."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chọn người xem ngay dưới tên mình khi đăng bài.",
       "en": "Pick the audience under your name when posting."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 8 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 8 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bộ quy tắc hộp thư và Fanpage của CLB",
    "en": "Inbox and Page rules for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đặt ba nhãn cho thư của CLB và viết quy tắc gán nhãn.",
       "en": "Set three labels for club emails and write the labelling rules."
      },
      {
       "vi": "Lập bảng cài đặt quyền riêng tư nên bật cho Fanpage và trang cá nhân.",
       "en": "Make a table of privacy settings to turn on for the Page and profiles."
      },
      {
       "vi": "Viết hướng dẫn ngắn bằng tiếng Anh: label, importance marker, audience.",
       "en": "Write a short English guide: label, importance marker, audience."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao phải xin phép trước khi đăng ảnh hoặc gắn thẻ bạn?",
      "en": "Discuss: why ask before posting or tagging a friend?"
     }
    }
   ],
   "giang": [
    [
     "Share your club rules.",
     "Chia sẻ bộ quy tắc của CLB."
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
        "inbox",
        "hộp thư đến"
       ],
       [
        "importance marker",
        "dấu quan trọng"
       ],
       [
        "label",
        "nhãn"
       ],
       [
        "folder",
        "thư mục"
       ],
       [
        "Page (fanpage)",
        "trang (Fanpage)"
       ],
       [
        "privacy",
        "quyền riêng tư"
       ],
       [
        "audience",
        "đối tượng (người xem)"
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
       "vi": "Tìm lại thư quan trọng bằng lệnh nào?",
       "en": "Which search finds important emails?"
      },
      {
       "vi": "Một thư gắn hai nhãn, xoá đi thì sao?",
       "en": "An email has two labels; what happens if you delete it?"
      },
      {
       "vi": "Kể hai lựa chọn người xem bài viết.",
       "en": "Name two audience options."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: is:important. Câu 2: thư mất khỏi cả hai nhãn và hộp thư đến.",
      "en": "Answer to question 1: is:important. Question 2: it disappears from both labels and the inbox."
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
      "vi": "Bài sau: giao tiếp an toàn trên Internet. Về nhà sắp xếp hộp thư bằng nhãn và làm đề tự luyện.",
      "en": "Next lesson: communicating safely online. At home, sort your inbox with labels and do the practice test."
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
