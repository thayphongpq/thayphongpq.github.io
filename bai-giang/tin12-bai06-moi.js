/* Bài giảng song ngữ – Bài 6. Giao tiếp và ứng xử trong không gian mạng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai06.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: không gian mạng là môi trường con người giao tiếp, trao đổi thông tin qua phương tiện truyền thông dựa trên công nghệ số và nền tảng trực tuyến. Ưu điểm: thuận tiện, tiết kiệm, mở rộng kết nối, công cụ đa dạng. Nhược điểm: thiếu tín hiệu phi ngôn ngữ, nguy cơ bảo mật và quyền riêng tư, thiếu gắn bó, sự cố kĩ thuật. Ứng xử nhân văn: cảm thông, giúp đỡ, ngôn từ lịch sự, tôn trọng quyền riêng tư và quan điểm khác.
   Bài cũ tin12-bai06 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai06-moi",
 "tomTat": "../tin-hoc/tin12-bai06.html",
 "tieuDe": {
  "vi": "Bài 6. Giao tiếp và ứng xử trong không gian mạng (khung Góc Lý Tin)",
  "en": "Lesson 6. Communication and behaviour in cyberspace (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; phiếu tình huống các bình luận giả định in sẵn.",
     "en": "Computers or phones with Internet; printed cards of made-up comments."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, bảng ưu, nhược điểm và tình huống bằng tiếng Anh, Worksheet 6. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS viết thư điện tử bằng tiếng Anh (slide 16). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, the pros and cons table and situations in English, Worksheet 6. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss write the email in English (slide 16). Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 6; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "cyberspace",
     "am": "/ˈsaɪbəspeɪs/",
     "nghia": "không gian mạng",
     "cau": "People meet and talk in cyberspace every day."
    },
    {
     "tu": "non-verbal cue",
     "am": "/ˌnɒn ˈvɜːbl kjuː/",
     "nghia": "tín hiệu phi ngôn ngữ",
     "cau": "Text messages have no non-verbal cues."
    },
    {
     "tu": "privacy",
     "am": "/ˈprɪvəsi/",
     "nghia": "quyền riêng tư",
     "cau": "Respect other people's privacy."
    },
    {
     "tu": "empathy",
     "am": "/ˈempəθi/",
     "nghia": "sự đồng cảm",
     "cau": "Show empathy when a friend is sad."
    },
    {
     "tu": "humane",
     "am": "/hjuːˈmeɪn/",
     "nghia": "nhân văn",
     "cau": "A humane reply helps, not hurts."
    },
    {
     "tu": "cyberbullying",
     "am": "/ˈsaɪbəbʊliɪŋ/",
     "nghia": "bắt nạt trên mạng",
     "cau": "Report cyberbullying to a teacher."
    },
    {
     "tu": "fake news",
     "am": "/ˌfeɪk ˈnjuːz/",
     "nghia": "tin giả",
     "cau": "Check the source to avoid fake news."
    },
    {
     "tu": "netiquette",
     "am": "/ˈnetɪket/",
     "nghia": "phép lịch sự trên mạng",
     "cau": "Good netiquette means no shouting in capitals."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu ưu điểm, nhược điểm",
       "en": "Giving pros and cons"
      },
      "mau": [
       "One advantage is that we can talk anytime.",
       "A disadvantage is that we cannot see faces."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên nên, không nên",
       "en": "Giving advice"
      },
      "mau": [
       "You should check the source before sharing.",
       "You shouldn't reply when you are angry."
      ]
     },
     {
      "chucNang": {
       "vi": "Đề nghị lịch sự",
       "en": "Making polite requests"
      },
      "mau": [
       "Could you lend me your notes, please?",
       "Would you mind sending me the photos?"
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tình huống, kết quả hai chương trình, và khi viết thư điện tử ở phần Vận dụng.",
     "en": "Ss use English when they read the situations, the output of the two programs, and when they write the email in the application task."
    }
   },
   "c4": {
    "content": {
     "vi": "Không gian mạng và các hình thức giao tiếp; ưu điểm, nhược điểm; tính nhân văn và ứng xử trong các tình huống cụ thể; viết thư điện tử lịch sự.",
     "en": "Cyberspace and ways of communicating; pros and cons; humane behaviour in specific situations; writing a polite email."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để nêu ưu, nhược điểm, khuyên và đề nghị.",
     "en": "Use the frames in b) to give pros and cons, advice and requests."
    },
    "cognition": {
     "vi": "Phân biệt hành vi nhân văn và thiếu nhân văn; đánh giá tin trước khi chia sẻ; chọn cách xử lí tình huống.",
     "en": "Tell humane from unkind behaviour; judge news before sharing; choose how to handle a situation."
    },
    "culture": {
     "vi": "Văn hoá ứng xử trên mạng của người Việt; Bộ Quy tắc ứng xử trên mạng xã hội; tôn trọng sự khác biệt vùng miền, tôn giáo, giới tính.",
     "en": "Vietnamese online culture; the Code of Conduct on social networks; respecting differences in region, religion and gender."
    }
   },
   "phieu": {
    "tomTat": [
     "Cyberspace is where people communicate through digital media and online platforms: social networks, email, messaging, video calls, forums and blogs.",
     "Advantages: convenient, saves time and money, widens social connections, many tools.",
     "Disadvantages: no non-verbal cues, risks to security and privacy, weaker personal ties, technical problems.",
     "Humane behaviour: empathy, help, polite words, respect for privacy and other opinions; treat others as you want to be treated."
    ],
    "viDu": {
     "de": "A classmate posts an angry comment about you in the class group. What do you do?",
     "buoc": [
      "Step 1 – Stay calm; do not reply while you are angry.",
      "Step 2 – Message your classmate privately and politely to understand the problem.",
      "Step 3 – If the comments continue or become bullying, save the evidence and tell your teacher."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which is NOT communication in cyberspace?",
      "chon": [
       "Asking a university chatbot",
       "Joining an online class",
       "Video calling a relative",
       "Chatting with a friend in a cafe"
      ],
      "dung": 3,
      "dap": "D. It is face-to-face communication."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "privacy",
        "quyền riêng tư"
       ],
       [
        "empathy",
        "sự đồng cảm"
       ],
       [
        "cyberbullying",
        "bắt nạt trên mạng"
       ],
       [
        "fake news",
        "tin giả"
       ]
      ],
      "dap": "1 – quyền riêng tư; 2 – sự đồng cảm; 3 – bắt nạt trên mạng; 4 – tin giả."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Writing in all capitals can look like shouting.",
        "dung": true
       },
       {
        "en": "Anonymous accounts can say anything without legal risk.",
        "dung": false
       },
       {
        "en": "You should check the source before sharing news.",
        "dung": true
       },
       {
        "en": "Posting a friend's private message is fine if it is funny.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A rumour is shared by 3 people, and each new person shares it with 3 more every hour. How many new people receive it in the third hour?",
      "dap": "3 × 3 × 3 = 27 new people in the third hour; fake news spreads very fast."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why misunderstandings happen more often in text messages.",
      "dap": "Text messages have no facial expressions, gestures or tone of voice, so a joke can look serious or rude."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 6; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm không gian mạng và các hình thức giao tiếp phổ biến.",
      "en": "States what cyberspace is and its common ways of communicating."
     },
     {
      "vi": "Nêu được ưu, nhược điểm của giao tiếp trong không gian mạng và cách tận dụng ưu điểm.",
      "en": "States the pros and cons of online communication and how to use the advantages."
     },
     {
      "vi": "Chọn được cách ứng xử nhân văn trong các tình huống cụ thể.",
      "en": "Chooses humane behaviour in specific situations."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng should, shouldn't, could you…",
      "en": "Uses should, shouldn't and could you… correctly."
     },
     {
      "vi": "Dùng đúng privacy, empathy, cyberbullying, fake news.",
      "en": "Uses privacy, empathy, cyberbullying and fake news correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết một ưu điểm, một nhược điểm của giao tiếp trên mạng.",
      "en": "Write one advantage and one disadvantage of online communication."
     },
     {
      "vi": "Viết một điều em sẽ làm trước khi chia sẻ một tin bài.",
      "en": "Write one thing you will do before sharing a news post."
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
     "vi": "Đặt tình huống thủ môn đá hỏng luân lưu; dự đoán phản ứng nào nhân văn.",
     "en": "Set the missed penalty problem; predict which response is humane."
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
     "vi": "Đọc mục 1, 2 trên trang tự học; xếp sáu phản ứng vào nhân văn hoặc không, nêu lí do.",
     "en": "Read sections 1 and 2; sort six responses into humane or not, with reasons."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai06.html; thẻ phản ứng.",
     "en": "Page tin-hoc/tin12-bai06.html; response cards."
    },
    "sanPham": {
     "vi": "Bảng xếp loại.",
     "en": "A sorting table."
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
     "vi": "Liên hệ nhược điểm thiếu tín hiệu phi ngôn ngữ; soạn lời động viên thủ môn.",
     "en": "Link to the lack of non-verbal cues; write support for the keeper."
    },
    "noiDung": {
     "vi": "Bảng ưu nhược điểm.",
     "en": "Pros and cons table."
    },
    "sanPham": {
     "vi": "Lời động viên.",
     "en": "A supportive message."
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
     "vi": "Kiến thức: giao tiếp và ứng xử trong không gian mạng",
     "en": "Explain: communication and conduct in cyberspace"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm, hình thức, ưu nhược điểm, biểu hiện ứng xử nhân văn.",
     "en": "State the concept, forms, pros and cons and humane conduct."
    },
    "noiDung": {
     "vi": "Bảng trên trang tự học.",
     "en": "Tables on the self-study page."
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
     "vi": "Phản biện lời khuyên công khai thông tin cá nhân người bình luận.",
     "en": "Question advice to publish commenters' personal details."
    },
    "noiDung": {
     "vi": "Lời khuyên của AI, trang tự học.",
     "en": "The AI advice and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách xử lí đúng.",
     "en": "The error named and the right response."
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
     "vi": "Luyện tập; soạn quy tắc bình luận cho trang cổ động viên; củng cố từ vựng.",
     "en": "Practise; write commenting rules for the fan page; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Quy tắc bình luận, phiếu ra lớp.",
     "en": "Commenting rules and exit tickets."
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
    "vi": "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số",
    "en": "Topic 3. Ethics, law and culture in the digital environment"
   },
   "tieu": {
    "vi": "Bài 6. Giao tiếp và ứng xử trong không gian mạng",
    "en": "Lesson 6. Communication and behaviour in cyberspace"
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
      "vi": "Thủ môn lớp 12A đá hỏng quả luân lưu quyết định ở trận chung kết, trang cổ động viên ngập bình luận chế giễu → đọc trang tự học về không gian mạng, ưu nhược điểm của giao tiếp trên mạng, ứng xử nhân văn → xếp các phản ứng vào nhân văn hoặc không, soạn lời động viên → phản biện lời khuyên của AI công khai thông tin cá nhân của người bình luận xấu",
      "en": "The 12A goalkeeper misses the deciding penalty in the final and the fan page fills with mocking comments → read the self-study page on cyberspace, the pros and cons of online communication and humane conduct → sort responses into humane or not and write a supportive message → question AI advice to publish the personal details of the nasty commenters"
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
     "Good morning, class. In football we win and lose together. Online, one missed penalty can bring a flood of cruel words. Today we learn to communicate kindly in cyberspace.",
     "Chào cả lớp. Trong bóng đá, ta thắng thua cùng nhau. Trên mạng, một quả phạt đền hỏng có thể kéo theo cơn mưa lời cay nghiệt. Hôm nay ta học cách giao tiếp tử tế trong không gian mạng."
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
     "cyberspace",
     "/ˈsaɪbəspeɪs/",
     "không gian mạng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai06.html (khái niệm không gian mạng, hình thức giao tiếp, bảng ưu nhược điểm, ứng xử nhân văn, tình huống). Tình huống bóng đá là giả định; tránh nêu tên học sinh thật. Nếu học sinh kể chuyện bị bắt nạt qua mạng, lắng nghe và hướng dẫn tìm người lớn tin cậy hỗ trợ. Bài cũ (tin12-bai06) vẫn giữ để so sánh."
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
       "vi": "**Biết** không gian mạng là gì và các hình thức giao tiếp phổ biến.",
       "en": "**Know** what cyberspace is and common ways to communicate there."
      },
      {
       "vi": "**Nêu được** ưu điểm, nhược điểm của giao tiếp trong không gian mạng và vận dụng ưu điểm vào học tập, cuộc sống.",
       "en": "**State** the pros and cons of online communication and use the pros in study and life."
      },
      {
       "vi": "**Thể hiện** tính nhân văn khi giao tiếp trên mạng, viết lời động viên bằng tiếng Việt và tiếng Anh.",
       "en": "**Show** humanity online and write a supportive message in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá lời khuyên của AI**: phát hiện cách xử lí xâm phạm quyền riêng tư.",
       "en": "**Judge AI advice**: spot a response that invades privacy."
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
         "vi": "Tình huống thủ môn đá hỏng luân lưu; dự đoán",
         "en": "The missed penalty problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp loại phản ứng",
         "en": "Read the self-study page and sort responses"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Soạn lời động viên, quy tắc bình luận",
         "en": "Write support and commenting rules"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Giao tiếp, ứng xử nhân văn song ngữ",
         "en": "Humane online conduct in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời khuyên của AI",
         "en": "Fix the AI advice"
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
        "1.1.NC1a · 2.1.NC1a · 2.3.NC1b",
        {
         "vi": "Tìm, đánh giá thông tin trước khi chia sẻ; chọn công cụ giao tiếp phù hợp; tham gia cộng đồng mạng có trách nhiệm.",
         "en": "Find and judge information before sharing; choose suitable tools; take part responsibly in online communities."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.A3.1 · 12.B2.1 · 12.B3.1",
        {
         "vi": "Nhận ra khi đang trò chuyện với chatbot; cẩn trọng với ảnh, video do AI tạo; dùng AI có đạo đức.",
         "en": "Notice when you are talking to a chatbot; be careful with AI-made photos and videos; use AI ethically."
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
         "vi": "cyberspace",
         "en": "cyberspace"
        },
        {
         "vi": "/ˈsaɪbəspeɪs/",
         "en": "/ˈsaɪbəspeɪs/"
        },
        {
         "vi": "không gian mạng",
         "en": "không gian mạng"
        }
       ],
       [
        {
         "vi": "non-verbal cue",
         "en": "non-verbal cue"
        },
        {
         "vi": "/ˌnɒn ˈvɜːbl kjuː/",
         "en": "/ˌnɒn ˈvɜːbl kjuː/"
        },
        {
         "vi": "tín hiệu phi ngôn ngữ",
         "en": "tín hiệu phi ngôn ngữ"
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
         "vi": "empathy",
         "en": "empathy"
        },
        {
         "vi": "/ˈempəθi/",
         "en": "/ˈempəθi/"
        },
        {
         "vi": "sự đồng cảm",
         "en": "sự đồng cảm"
        }
       ],
       [
        {
         "vi": "humane",
         "en": "humane"
        },
        {
         "vi": "/hjuːˈmeɪn/",
         "en": "/hjuːˈmeɪn/"
        },
        {
         "vi": "nhân văn",
         "en": "nhân văn"
        }
       ],
       [
        {
         "vi": "cyberbullying",
         "en": "cyberbullying"
        },
        {
         "vi": "/ˈsaɪbəbʊliɪŋ/",
         "en": "/ˈsaɪbəbʊliɪŋ/"
        },
        {
         "vi": "bắt nạt trên mạng",
         "en": "bắt nạt trên mạng"
        }
       ],
       [
        {
         "vi": "fake news",
         "en": "fake news"
        },
        {
         "vi": "/ˌfeɪk ˈnjuːz/",
         "en": "/ˌfeɪk ˈnjuːz/"
        },
        {
         "vi": "tin giả",
         "en": "tin giả"
        }
       ],
       [
        {
         "vi": "netiquette",
         "en": "netiquette"
        },
        {
         "vi": "/ˈnetɪket/",
         "en": "/ˈnetɪket/"
        },
        {
         "vi": "phép lịch sự trên mạng",
         "en": "phép lịch sự trên mạng"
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
     "cyberspace",
     "/ˈsaɪbəspeɪs/",
     "không gian mạng"
    ],
    [
     "non-verbal cue",
     "/ˌnɒn ˈvɜːbl kjuː/",
     "tín hiệu phi ngôn ngữ"
    ],
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
    ],
    [
     "empathy",
     "/ˈempəθi/",
     "sự đồng cảm"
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
    "vi": "Tình huống: quả luân lưu hỏng",
    "en": "Problem: the missed penalty"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trận chung kết giải trường hoà, phải đá luân lưu. Thủ môn lớp 12A sút hỏng quả quyết định. Tối đó, bài đăng của trang cổ động viên có hàng trăm bình luận: có người chế ảnh, có người dùng lời lẽ thô tục, có người nhắn động viên.",
      "en": "The school final is drawn and goes to penalties. The 12A goalkeeper misses the deciding kick. That night the fan page post has hundreds of comments: some memes, some swearing, some messages of support."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hình thức nào là giao tiếp trong không gian mạng?",
       "en": "Which is communication in cyberspace?"
      },
      "chon": [
       {
        "vi": "Bình luận dưới bài đăng của trang cổ động viên.",
        "en": "Commenting under the fan page post."
       },
       {
        "vi": "Ôm động viên bạn ngay trên sân.",
        "en": "Hugging your friend on the pitch."
       },
       {
        "vi": "Nói chuyện trong phòng thay đồ.",
        "en": "Talking in the changing room."
       },
       {
        "vi": "Hô cổ vũ trên khán đài.",
        "en": "Chanting in the stand."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các cách còn lại là giao tiếp trực tiếp.",
       "en": "The others are face to face."
      }
     }
    }
   ],
   "giang": [
    [
     "Behind every profile is a real person.",
     "Sau mỗi tài khoản là một con người thật."
    ]
   ],
   "meo": "Tình huống giả định, không nêu tên học sinh thật."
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
      "vi": "Vì sao một câu đùa trên mạng dễ làm người khác tổn thương hơn khi nói trực tiếp?",
      "en": "Why can an online joke hurt more than one said face to face?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Vì chữ trên mạng to hơn.",
       "en": "A. Online text is bigger."
      },
      {
       "vi": "B. Vì thiếu nét mặt, cử chỉ, giọng điệu nên dễ hiểu lầm, lại lan nhanh và lưu lâu.",
       "en": "B. There are no faces, gestures or tone, so it's easily misread, and it spreads fast and stays."
      },
      {
       "vi": "C. Vì mạng xã hội cấm đùa.",
       "en": "C. Social media bans jokes."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc theo trang tự học",
    "en": "Read with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Giao tiếp và ứng xử trong không gian mạng – trang tự học Tin 12 Bài 6",
       "en": "Communication and conduct in cyberspace – Tin 12 Lesson 6 self-study page"
      },
      "url": "../tin-hoc/tin12-bai06.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng ưu điểm và nhược điểm, tình huống ứng xử, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (khái niệm, hình thức, bảng ưu nhược điểm) và mục 2 (tính nhân văn, ứng xử nhân văn, tình huống).",
      "ds": [
       {
        "vi": "Đọc mục 1: ghi khái niệm không gian mạng và bốn ưu điểm, bốn nhược điểm.",
        "en": "Read section 1: note the definition of cyberspace and four pros and four cons."
       },
       {
        "vi": "Đọc mục 2: xếp sáu phản ứng: chế ảnh thủ môn; nhắn riêng động viên; bình luận thô tục; báo cáo bình luận xúc phạm với quản trị trang; chụp tin nhắn riêng của thủ môn gửi người khác; đề nghị cả đội đăng ảnh ôm nhau.",
        "en": "Read section 2 and sort six responses: a meme of the keeper; a private message of support; a crude comment; reporting insulting comments to the page admin; screenshotting the keeper's private messages to others; suggesting the team post a group hug photo."
       },
       {
        "vi": "Ghi lí do cho mỗi lựa chọn.",
        "en": "Give a reason for each choice."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Put yourself in the keeper's boots.",
     "Đặt mình vào vị trí của thủ môn."
    ]
   ],
   "lenh": [
    [
     "Explain each choice in one sentence.",
     "Giải thích mỗi lựa chọn bằng một câu."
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
    "vi": "Bảng xếp loại của nhóm",
    "en": "Your group's sorting table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phản ứng",
        "en": "Response"
       },
       {
        "vi": "Nhân văn?",
        "en": "Humane?"
       },
       {
        "vi": "Lí do",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chế ảnh thủ môn",
         "en": "A meme of the keeper"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "làm bạn xấu hổ",
         "en": "humiliates them"
        }
       ],
       [
        {
         "vi": "Bình luận thô tục",
         "en": "A crude comment"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "thiếu tôn trọng",
         "en": "disrespectful"
        }
       ],
       [
        {
         "vi": "Chụp tin nhắn riêng gửi người khác",
         "en": "Sharing private messages"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "xâm phạm quyền riêng tư",
         "en": "invades privacy"
        }
       ],
       [
        {
         "vi": "Nhắn riêng động viên",
         "en": "A private message of support"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "cảm thông, chia sẻ",
         "en": "shows empathy"
        }
       ],
       [
        {
         "vi": "Báo cáo bình luận xúc phạm với quản trị",
         "en": "Reporting insults to the admin"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "bảo vệ bạn đúng cách",
         "en": "protects them properly"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Kind words travel fast too.",
     "Lời tử tế cũng lan nhanh."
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
    "vi": "Lời động viên của nhóm",
    "en": "Your group's message of support"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vì thiếu tín hiệu phi ngôn ngữ, lời viết cần rõ ý, lịch sự, ấm áp. Nhóm em soạn một tin nhắn động viên thủ môn, gồm: ghi nhận điều bạn đã làm tốt, chia sẻ cảm xúc, hẹn cùng tập luyện.",
      "en": "Without non-verbal cues, written words must be clear, polite and warm. Write a message to the keeper that recognises what they did well, shares feelings and offers to train together."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nên",
        "en": "Do"
       },
       {
        "vi": "Không nên",
        "en": "Don't"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ghi nhận cố gắng: “Cậu đã cứu hai quả trước đó”",
         "en": "Recognise effort: “You saved two before that”"
        },
        {
         "vi": "Nhắc lại lỗi: “Chỉ tại cậu”",
         "en": "Blame: “It's all your fault”"
        }
       ],
       [
        {
         "vi": "Nhắn riêng hoặc bình luận tích cực",
         "en": "Message privately or comment positively"
        },
        {
         "vi": "Gắn thẻ bạn vào ảnh chế",
         "en": "Tag them in a meme"
        }
       ],
       [
        {
         "vi": "Báo cáo bình luận xúc phạm",
         "en": "Report insults"
        },
        {
         "vi": "Cãi nhau tay đôi bằng lời thô tục",
         "en": "Fight back with crude words"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Write as if you were face to face.",
     "Viết như đang nói trực tiếp."
    ]
   ],
   "meo": "Năng lực số: giao tiếp, ứng xử văn minh, nhân văn trên mạng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Không gian mạng và ứng xử nhân văn",
    "en": "Cyberspace and humane conduct"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Không gian mạng là môi trường con người giao tiếp, trao đổi thông tin qua phương tiện truyền thông dựa trên công nghệ số và các nền tảng trực tuyến: mạng xã hội, thư điện tử, nhắn tin, gọi thoại, gọi video, diễn đàn, blog, lớp học và họp trực tuyến.",
       "en": "Cyberspace is where people communicate through digital media and online platforms: social media, email, messaging, voice and video calls, forums, blogs, online classes and meetings."
      },
      {
       "vi": "Ưu điểm: thuận tiện, tiết kiệm thời gian và chi phí, mở rộng kết nối, công cụ đa dạng. Nhược điểm: thiếu tín hiệu phi ngôn ngữ, nguy cơ bảo mật và quyền riêng tư, thiếu gắn bó, sự cố kĩ thuật.",
       "en": "Pros: convenience, saving time and money, wider connections, varied tools. Cons: no non-verbal cues, security and privacy risks, weaker bonds, technical problems."
      },
      {
       "vi": "Ứng xử nhân văn: cảm thông, giúp đỡ người gặp khó khăn, ngôn từ đúng mực, tôn trọng quyền riêng tư và quan điểm khác mình.",
       "en": "Humane conduct: empathy, helping people in difficulty, respectful language, respecting privacy and different views."
      }
     ]
    }
   ],
   "giang": [
    [
     "Be the teammate online that you are on the pitch.",
     "Hãy là đồng đội tốt trên mạng như trên sân."
    ]
   ],
   "lenh": [
    [
     "Say empathy and privacy in English.",
     "Nói cảm thông, quyền riêng tư bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "cyberspace",
     "/ˈsaɪbəspeɪs/",
     "không gian mạng"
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
    "vi": "Ví dụ: tận dụng ưu điểm của mạng",
    "en": "Example: using the pros of going online"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đội lập nhóm nhắn tin để hẹn lịch tập, chia sẻ video kĩ thuật thủ môn.",
       "en": "The team uses a chat group to plan training and share goalkeeping videos."
      },
      {
       "vi": "Họp trực tuyến với huấn luyện viên vào tối mưa bão thay vì đến sân.",
       "en": "Meet the coach online on a stormy evening instead of going to the pitch."
      },
      {
       "vi": "Tham gia cộng đồng học tập về luật bóng đá, hỏi đáp lịch sự.",
       "en": "Join a learning community on football laws and ask questions politely."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Use the network to bring the team closer.",
     "Dùng mạng để gắn kết đội."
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
    "vi": "Lời khuyên này của AI đúng hay sai?",
    "en": "Is this AI advice right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: làm sao bênh vực thủ môn trước những bình luận chế giễu? Chatbot khuyên: Hãy tìm tên thật, trường học, số điện thoại của những người bình luận xấu rồi đăng công khai để mọi người cùng lên án họ.",
      "en": "Question: how can I stand up for the keeper against the mocking comments? The chatbot says: Find the commenters' real names, schools and phone numbers and post them publicly so everyone can condemn them."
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
        "vi": "Công khai thông tin cá nhân người khác là xâm phạm quyền riêng tư, có thể vi phạm pháp luật và làm mâu thuẫn lớn hơn; nên báo cáo bình luận, nhờ quản trị và người lớn hỗ trợ.",
        "en": "Publishing others' personal details invades privacy, may break the law and escalates the conflict; report the comments and ask admins and adults for help."
       },
       {
        "vi": "Đúng, cần trả đũa.",
        "en": "It's right; strike back."
       },
       {
        "vi": "Sai vì phải đăng ảnh của họ nữa.",
        "en": "Wrong because their photos should be posted too."
       },
       {
        "vi": "Sai vì không ai đọc bình luận.",
        "en": "Wrong because nobody reads comments."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục ứng xử nhân văn: tôn trọng quyền riêng tư của người khác.",
       "en": "Check the humane conduct section: respect others' privacy."
      }
     }
    }
   ],
   "giang": [
    [
     "Two wrongs don't make a right.",
     "Lấy sai đáp sai không thành đúng."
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
       "vi": "Hành vi nào thể hiện ứng xử nhân văn trên mạng?",
       "en": "Which shows humane conduct online?"
      },
      "chon": [
       {
        "vi": "Khuyên bạn đừng đăng video cầu thủ ẩu đả lên mạng.",
        "en": "Advising a friend not to post a video of players fighting."
       },
       {
        "vi": "Đăng ảnh bạn ngã xấu để trêu.",
        "en": "Posting an embarrassing photo of a friend."
       },
       {
        "vi": "Dùng lời khiếm nhã khi không đồng tình.",
        "en": "Using rude words when you disagree."
       },
       {
        "vi": "Chụp nhật kí của bạn gửi người khác.",
        "en": "Sharing a friend's diary."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tránh lan truyền nội dung bạo lực, bảo vệ người trong video.",
       "en": "It avoids spreading violence and protects those in the video."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 6 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 6 practice test with solutions on Góc Lý Tin."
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
    "vi": "Quy tắc bình luận cho trang cổ động viên",
    "en": "Commenting rules for the fan page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Soạn 5 quy tắc bình luận cho trang cổ động viên, mỗi quy tắc bằng tiếng Việt và tiếng Anh.",
       "en": "Write 5 commenting rules for the fan page, in Vietnamese and English."
      },
      {
       "vi": "Viết một bài đăng ghi nhận nỗ lực của cả hai đội sau trận chung kết.",
       "en": "Write a post recognising both teams' efforts after the final."
      },
      {
       "vi": "Ghi cách xử lí khi em hoặc bạn bị bắt nạt qua mạng: lưu bằng chứng, chặn, báo cáo, nói với người lớn tin cậy.",
       "en": "Note what to do if you or a friend is bullied online: keep evidence, block, report, tell a trusted adult."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em sẽ làm gì nếu thấy bạn thân đang hùa theo bình luận chế giễu?",
      "en": "Discuss: what would you do if your best friend joined the mocking?"
     }
    }
   ],
   "giang": [
    [
     "Rules help, but kindness starts with you.",
     "Quy tắc giúp ích, nhưng tử tế bắt đầu từ chính em."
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
        "cyberspace",
        "không gian mạng"
       ],
       [
        "non-verbal cue",
        "tín hiệu phi ngôn ngữ"
       ],
       [
        "privacy",
        "quyền riêng tư"
       ],
       [
        "empathy",
        "sự đồng cảm"
       ],
       [
        "humane",
        "nhân văn"
       ],
       [
        "cyberbullying",
        "bắt nạt trên mạng"
       ],
       [
        "fake news",
        "tin giả"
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
       "vi": "Không gian mạng là gì?",
       "en": "What is cyberspace?"
      },
      {
       "vi": "Nêu hai nhược điểm của giao tiếp trên mạng.",
       "en": "Give two cons of online communication."
      },
      {
       "vi": "Nêu hai biểu hiện của ứng xử nhân văn trên mạng.",
       "en": "Give two signs of humane conduct online."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: thiếu tín hiệu phi ngôn ngữ; nguy cơ lộ thông tin cá nhân.",
      "en": "Answer to question 2: no non-verbal cues; personal data risks."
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
      "vi": "Bài sau: bắt đầu tạo trang web với HTML. Về nhà hoàn thành quy tắc bình luận và làm đề tự luyện.",
      "en": "Next lesson: starting web pages with HTML. At home, finish the commenting rules and do the practice test."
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
