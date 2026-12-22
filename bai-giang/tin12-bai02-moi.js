/* Bài giảng song ngữ – Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai02.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: lĩnh vực AI gồm học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính và nhận dạng, robot thông minh, điều khiển tự động. Nguy cơ: mất việc làm, an ninh thông tin và lừa đảo (giả giọng, deepfake, tin giả), quyền riêng tư, bất bình đẳng, đạo đức và trách nhiệm, vũ khí tự động. Người dùng cần kiểm tra lại thông tin AI đưa ra, không dùng AI để gian lận, lừa đảo, xúc phạm người khác.
   Bài cũ tin12-bai02 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai02-moi",
 "tomTat": "../tin-hoc/tin12-bai02.html",
 "tieuDe": {
  "vi": "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống (khung Góc Lý Tin)",
  "en": "Lesson 2. Artificial intelligence in science and daily life (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; thẻ ví dụ AI trong bóng đá in sẵn.",
     "en": "Computers or phones with Internet; printed cards of AI-in-football examples."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên lĩnh vực tiếng Anh và một phần Worksheet 2. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – nhóm trình bày một nguy cơ của AI bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English field names and part of Worksheet 2. New classes: Level 1 – only the word list. Stronger classes: Level 3 – groups present one AI risk in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 2; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "machine learning",
     "am": "/məˈʃiːn ˌlɜːnɪŋ/",
     "nghia": "học máy",
     "cau": "Machine learning finds patterns in data."
    },
    {
     "tu": "computer vision",
     "am": "/kəmˈpjuːtə ˌvɪʒn/",
     "nghia": "thị giác máy tính",
     "cau": "Computer vision reads number plates on cars."
    },
    {
     "tu": "autonomous",
     "am": "/ɔːˈtɒnəməs/",
     "nghia": "tự hành, tự động",
     "cau": "An autonomous car drives without a driver."
    },
    {
     "tu": "personalise",
     "am": "/ˈpɜːsənəlaɪz/",
     "nghia": "cá nhân hoá",
     "cau": "E-learning systems personalise lessons for each student."
    },
    {
     "tu": "fraud",
     "am": "/frɔːd/",
     "nghia": "gian lận, lừa đảo",
     "cau": "Banks use AI to detect fraud."
    },
    {
     "tu": "deepfake",
     "am": "/ˈdiːpfeɪk/",
     "nghia": "video, giọng nói giả mạo",
     "cau": "A deepfake can copy someone's voice."
    },
    {
     "tu": "privacy",
     "am": "/ˈprɪvəsi/",
     "nghia": "quyền riêng tư",
     "cau": "Do not share private photos with online AI tools to protect your privacy."
    },
    {
     "tu": "bias",
     "am": "/ˈbaɪəs/",
     "nghia": "thiên vị, thiên lệch",
     "cau": "AI trained on biased data can make unfair decisions."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu ví dụ ứng dụng",
       "en": "Giving examples of applications"
      },
      "mau": [
       "In healthcare, AI is used to analyse X-ray images.",
       "For example, banks use AI to detect fraud."
      ]
     },
     {
      "chucNang": {
       "vi": "Cảnh báo nguy cơ",
       "en": "Warning about risks"
      },
      "mau": [
       "One risk of AI is that people may lose their jobs.",
       "AI could be used to make deepfakes."
      ]
     },
     {
      "chucNang": {
       "vi": "Đưa lời khuyên",
       "en": "Giving advice"
      },
      "mau": [
       "We should check AI answers with reliable sources.",
       "You should never share your password with an AI tool."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên lĩnh vực (machine learning, computer vision), tên nguy cơ (fraud, deepfake, privacy, bias) và kết quả hai chương trình.",
     "en": "Ss use English when they read field names (machine learning, computer vision), risk names (fraud, deepfake, privacy, bias) and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Năm lĩnh vực khoa học công nghệ của AI: học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính – nhận dạng, robot thông minh, điều khiển tự động; AI trong y tế, giáo dục, tài chính, sản xuất, giao thông, thương mại, nông nghiệp; sáu nguy cơ: mất việc làm, lừa đảo, quyền riêng tư, bất bình đẳng, đạo đức – trách nhiệm, vũ khí tự động; dùng AI có trách nhiệm.",
     "en": "Five AI fields: machine learning, natural language processing, computer vision and recognition, intelligent robots, automatic control; AI in healthcare, education, finance, manufacturing, transport, commerce and agriculture; six risks: job loss, fraud, privacy, inequality, ethics and responsibility, autonomous weapons; using AI responsibly."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để nêu ví dụ, cảnh báo, khuyên.",
     "en": "Use the frames in b) to give examples, warn and advise."
    },
    "cognition": {
     "vi": "Phân loại ứng dụng theo lĩnh vực; cân nhắc lợi ích và nguy cơ; đề xuất cách dùng AI an toàn.",
     "en": "Classify apps by field; weigh benefits against risks; suggest safe ways to use AI."
    },
    "culture": {
     "vi": "AI ở Việt Nam: ngân hàng cảnh báo giao dịch lạ, lừa đảo giả giọng người thân qua điện thoại; tôn trọng quyền riêng tư của người khác.",
     "en": "AI in Vietnam: banks warning about unusual payments, scams that fake a relative's voice on the phone; respecting other people's privacy."
    }
   },
   "phieu": {
    "tomTat": [
     "AI is used in many areas: healthcare, education, finance and banking, manufacturing, transport, commerce, agriculture and science.",
     "Five AI fields are machine learning, natural language processing, computer vision and recognition, intelligent robots and automatic control.",
     "AI also brings risks: job loss, fraud and deepfakes, loss of privacy, inequality, ethical and responsibility problems, and autonomous weapons.",
     "To keep AI safe we need laws and ethical rules, transparency, data protection, and people must make the final decisions."
    ],
    "viDu": {
     "de": "A bank customer usually spends about 160 thousand dong per payment. A new payment of 5,000 thousand dong is made at 2 a.m. Should the AI flag it?",
     "buoc": [
      "Step 1 – Compare the amount: 5,000 is about 31 times the average, far more than 3 times.",
      "Step 2 – Check the time: 2 a.m. is outside the usual hours of 6 a.m. to 10 p.m.",
      "Step 3 – Conclude: the payment is suspicious; the bank should ask the customer to confirm it."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Turning handwriting in a photo into text belongs to which AI field?",
      "chon": [
       "Machine learning only",
       "Computer vision and recognition",
       "Automatic control",
       "Intelligent robots"
      ],
      "dung": 1,
      "dap": "B. The computer must see and recognise the letters in the image."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "fraud",
        "gian lận"
       ],
       [
        "privacy",
        "quyền riêng tư"
       ],
       [
        "deepfake",
        "video giả mạo"
       ],
       [
        "bias",
        "thiên vị"
       ]
      ],
      "dap": "1 – gian lận; 2 – quyền riêng tư; 3 – video giả mạo; 4 – thiên vị."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Banks use AI to find suspicious payments.",
        "dung": true
       },
       {
        "en": "A chatbot answer is always correct.",
        "dung": false
       },
       {
        "en": "Deepfakes can target anyone, not only IT workers.",
        "dung": true
       },
       {
        "en": "AI should have full control of weapons.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "Without traffic, route A takes 15 minutes and route B takes 16 minutes. A jam adds 10 minutes to route A. Which route is faster now, and by how many minutes?",
      "dap": "Route A: 15 + 10 = 25 minutes; route B: 16 minutes. Route B is faster by 9 minutes."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why we should check information that a chatbot gives us.",
      "dap": "A chatbot can make up information that sounds correct, so we should check it with reliable sources before we use it."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 2; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được ví dụ ứng dụng AI trong ít nhất năm lĩnh vực đời sống.",
      "en": "Gives examples of AI in at least five areas of life."
     },
     {
      "vi": "Gắn được ứng dụng với lĩnh vực khoa học công nghệ của AI.",
      "en": "Links applications with AI fields."
     },
     {
      "vi": "Nêu được các nguy cơ của AI và cách sử dụng AI có trách nhiệm.",
      "en": "States the risks of AI and how to use AI responsibly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng One risk of AI is … và We should … đúng ngữ cảnh.",
      "en": "Uses One risk of AI is … and We should … correctly."
     },
     {
      "vi": "Dùng đúng machine learning, fraud, deepfake, privacy.",
      "en": "Uses machine learning, fraud, deepfake and privacy correctly."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba lĩnh vực đời sống có ứng dụng AI, mỗi lĩnh vực một ví dụ.",
      "en": "Name three areas of life that use AI, with one example each."
     },
     {
      "vi": "Nêu một nguy cơ của AI và một việc em làm để tránh nó.",
      "en": "State one AI risk and one thing you do to avoid it."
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
     "vi": "Đặt tình huống video huấn luyện viên; tranh luận hai quan điểm về AI; dự đoán.",
     "en": "Set the coach video problem; debate the two views on AI; predict."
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
     "vi": "Đọc mục 1, 2 trên trang tự học; xếp sáu thẻ ví dụ vào lợi ích hoặc nguy cơ, ghi lĩnh vực AI.",
     "en": "Read sections 1 and 2; sort six cards into benefits or risks and name the AI field."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai02.html; thẻ ví dụ.",
     "en": "Page tin-hoc/tin12-bai02.html; example cards."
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
     "vi": "Đề xuất quy tắc dùng AI có trách nhiệm cho CLB.",
     "en": "Propose responsible AI rules for the club."
    },
    "noiDung": {
     "vi": "Bảng xếp loại, mục cảnh báo.",
     "en": "Sorting table, warnings section."
    },
    "sanPham": {
     "vi": "Bộ quy tắc.",
     "en": "A set of rules."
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
     "vi": "Kiến thức: ứng dụng và cảnh báo về trí tuệ nhân tạo",
     "en": "Explain: AI applications and warnings"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu năm lĩnh vực AI, các nguy cơ, cách phát triển an toàn.",
     "en": "State the five AI fields, the risks and safe development."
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
     "vi": "Phản biện câu AI khẳng định video là thật.",
     "en": "Question the AI claiming the video is real."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, trang tự học.",
     "en": "The AI answer and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách kiểm chứng.",
     "en": "The error named and how to verify."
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
     "vi": "Luyện tập; viết bài cảnh báo deepfake cho trang cổ động viên; củng cố từ vựng.",
     "en": "Practise; write a deepfake warning for the fan page; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bài cảnh báo, phiếu ra lớp.",
     "en": "A warning post and exit tickets."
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 2. Trí tuệ nhân tạo trong khoa học và đời sống",
    "en": "Lesson 2. Artificial intelligence in science and daily life"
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
      "vi": "Một video lan truyền: huấn luyện viên đội tuyển “tuyên bố” từ chức, giọng nói và khuôn mặt y hệt → đọc trang tự học về lĩnh vực ứng dụng AI và các nguy cơ → xếp các ví dụ AI trong bóng đá vào lợi ích hoặc nguy cơ, nêu cách dùng AI có trách nhiệm → phản biện câu trả lời của AI khẳng định video là thật vì giống hệt",
      "en": "A viral video shows the national coach “announcing” his resignation with a perfect voice and face → read the self-study page on AI fields and risks → sort AI-in-football examples into benefits or risks and state responsible use → question an AI that says the video must be real because it looks identical"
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
     "Good morning, class. AI can help a team win, and it can also fool millions of fans. Today we look at both sides of AI.",
     "Chào cả lớp. AI có thể giúp một đội chiến thắng, cũng có thể đánh lừa hàng triệu cổ động viên. Hôm nay ta xem cả hai mặt của AI."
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
     "machine learning",
     "/məˈʃiːn ˌlɜːnɪŋ/",
     "học máy"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai02.html (lĩnh vực khoa học công nghệ của AI, AI trong đời sống, bảng nguy cơ, cách phát triển và sử dụng AI có trách nhiệm). Khởi động có hai quan điểm về AI thay thế con người: để học sinh tranh luận, chấp nhận lập luận hợp lí. Bài cũ (tin12-bai02) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** ví dụ AI đã và đang được ứng dụng trong khoa học và đời sống.",
       "en": "**Give examples** of AI used in science and daily life."
      },
      {
       "vi": "**Nêu được** những cảnh báo về sự phát triển của AI.",
       "en": "**State** the warnings about AI's development."
      },
      {
       "vi": "**Trình bày bằng tiếng Việt và tiếng Anh** cách sử dụng AI đúng đắn, có trách nhiệm.",
       "en": "**Explain in Vietnamese and in English** how to use AI properly and responsibly."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nguy cơ video giả mạo.",
       "en": "**Judge an AI answer**: spot the deepfake risk."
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
         "vi": "Tình huống video huấn luyện viên; dự đoán",
         "en": "The coach video problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp lợi ích và nguy cơ",
         "en": "Read the self-study page; sort benefits and risks"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Đề xuất cách dùng AI có trách nhiệm",
         "en": "Propose responsible AI use"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Lĩnh vực và nguy cơ của AI song ngữ",
         "en": "AI fields and risks in two languages"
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
        "1.1.NC1a · 1.1.NC1b",
        {
         "vi": "Tìm kiếm, chọn lọc thông tin về ứng dụng AI trên báo chí, Internet.",
         "en": "Search for and filter information about AI applications in the news and on the Internet."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.A1.1 · 12.A2.1",
        {
         "vi": "Nhận biết lợi ích và nguy cơ của AI; dùng AI có trách nhiệm, kiểm tra lại thông tin AI đưa ra.",
         "en": "Recognise the benefits and risks of AI; use AI responsibly and check what it tells you."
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
         "vi": "machine learning",
         "en": "machine learning"
        },
        {
         "vi": "/məˈʃiːn ˌlɜːnɪŋ/",
         "en": "/məˈʃiːn ˌlɜːnɪŋ/"
        },
        {
         "vi": "học máy",
         "en": "học máy"
        }
       ],
       [
        {
         "vi": "computer vision",
         "en": "computer vision"
        },
        {
         "vi": "/kəmˈpjuːtə ˌvɪʒn/",
         "en": "/kəmˈpjuːtə ˌvɪʒn/"
        },
        {
         "vi": "thị giác máy tính",
         "en": "thị giác máy tính"
        }
       ],
       [
        {
         "vi": "autonomous",
         "en": "autonomous"
        },
        {
         "vi": "/ɔːˈtɒnəməs/",
         "en": "/ɔːˈtɒnəməs/"
        },
        {
         "vi": "tự hành, tự động",
         "en": "tự hành, tự động"
        }
       ],
       [
        {
         "vi": "personalise",
         "en": "personalise"
        },
        {
         "vi": "/ˈpɜːsənəlaɪz/",
         "en": "/ˈpɜːsənəlaɪz/"
        },
        {
         "vi": "cá nhân hoá",
         "en": "cá nhân hoá"
        }
       ],
       [
        {
         "vi": "fraud",
         "en": "fraud"
        },
        {
         "vi": "/frɔːd/",
         "en": "/frɔːd/"
        },
        {
         "vi": "gian lận, lừa đảo",
         "en": "gian lận, lừa đảo"
        }
       ],
       [
        {
         "vi": "deepfake",
         "en": "deepfake"
        },
        {
         "vi": "/ˈdiːpfeɪk/",
         "en": "/ˈdiːpfeɪk/"
        },
        {
         "vi": "video, giọng nói giả mạo",
         "en": "video, giọng nói giả mạo"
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
         "vi": "bias",
         "en": "bias"
        },
        {
         "vi": "/ˈbaɪəs/",
         "en": "/ˈbaɪəs/"
        },
        {
         "vi": "thiên vị, thiên lệch",
         "en": "thiên vị, thiên lệch"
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
     "machine learning",
     "/məˈʃiːn ˌlɜːnɪŋ/",
     "học máy"
    ],
    [
     "computer vision",
     "/kəmˈpjuːtə ˌvɪʒn/",
     "thị giác máy tính"
    ],
    [
     "autonomous",
     "/ɔːˈtɒnəməs/",
     "tự hành, tự động"
    ],
    [
     "personalise",
     "/ˈpɜːsənəlaɪz/",
     "cá nhân hoá"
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
    "vi": "Tình huống: video huấn luyện viên từ chức",
    "en": "Problem: the coach's resignation video"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một video đang lan truyền: huấn luyện viên đội tuyển nói sẽ từ chức ngay sau trận tới. Giọng nói, khuôn mặt, cử chỉ y hệt, nhưng chưa trang chính thức nào của liên đoàn đăng tin này.",
      "en": "A viral video shows the national coach saying he will resign after the next match. The voice, face and gestures are identical, but no official federation page reports it."
     }
    },
    {
     "p": {
      "vi": "Hai quan điểm: (1) AI sẽ thay thế hoàn toàn con người; (2) AI làm được nhiều việc nhưng không thể thay thế con người. Em đồng ý với quan điểm nào?",
      "en": "Two views: (1) AI will fully replace humans; (2) AI can do a lot but cannot replace humans. Which do you agree with?"
     }
    }
   ],
   "giang": [
    [
     "Seeing is no longer believing.",
     "Thấy tận mắt chưa chắc đã là thật."
    ]
   ],
   "meo": "Chấp nhận mọi lập luận hợp lí ở câu hai quan điểm."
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
      "vi": "Với video trên, cổ động viên nên làm gì?",
      "en": "What should fans do with the video?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chia sẻ ngay vì giọng và mặt giống hệt.",
       "en": "A. Share it now; the voice and face are identical."
      },
      {
       "vi": "B. Kiểm tra trên trang chính thức của liên đoàn, báo chí uy tín trước khi tin hay chia sẻ.",
       "en": "B. Check the federation's official page and reliable news before believing or sharing."
      },
      {
       "vi": "C. Bình luận chê bai huấn luyện viên.",
       "en": "C. Post insults about the coach."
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
       "vi": "Trí tuệ nhân tạo trong khoa học và đời sống – trang tự học Tin 12 Bài 2",
       "en": "AI in science and daily life – Tin 12 Lesson 2 self-study page"
      },
      "url": "../tin-hoc/tin12-bai02.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng lĩnh vực AI, bảng nguy cơ, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (lĩnh vực khoa học công nghệ của AI, AI trong đời sống) và mục 2 (bảng nguy cơ, cách phát triển và sử dụng AI có trách nhiệm).",
      "ds": [
       {
        "vi": "Đọc mục 1a, ghi năm lĩnh vực khoa học, công nghệ của AI kèm ví dụ.",
        "en": "Read 1a and note the five AI science and technology fields with examples."
       },
       {
        "vi": "Xếp sáu thẻ: camera theo dõi cầu thủ; ứng dụng gợi ý video bàn thắng; video giả giọng huấn luyện viên; phân tích dữ liệu dự báo chấn thương; thu thập khuôn mặt khán giả không xin phép; chatbot bán vé lừa đảo.",
        "en": "Sort six cards: player-tracking cameras; a goal clip recommender; a fake coach voice video; injury risk prediction from data; collecting fans' faces without consent; a scam ticket chatbot."
       },
       {
        "vi": "Đọc mục 2: ghi các nguy cơ và việc người dùng cần làm.",
        "en": "Read section 2: note the risks and what users should do."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Every tool has two sides.",
     "Công cụ nào cũng có hai mặt."
    ]
   ],
   "lenh": [
    [
     "Name the AI field for each card.",
     "Gọi tên lĩnh vực AI của mỗi thẻ."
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
        "vi": "Thẻ",
        "en": "Card"
       },
       {
        "vi": "Lĩnh vực AI",
        "en": "AI field"
       },
       {
        "vi": "Lợi ích hay nguy cơ",
        "en": "Benefit or risk"
       }
      ],
      "hang": [
       [
        {
         "vi": "Camera theo dõi cầu thủ",
         "en": "Player-tracking cameras"
        },
        {
         "vi": "thị giác máy tính",
         "en": "computer vision"
        },
        {
         "vi": "lợi ích",
         "en": "benefit"
        }
       ],
       [
        {
         "vi": "Gợi ý video bàn thắng",
         "en": "Goal clip recommender"
        },
        {
         "vi": "học máy",
         "en": "machine learning"
        },
        {
         "vi": "lợi ích",
         "en": "benefit"
        }
       ],
       [
        {
         "vi": "Dự báo chấn thương",
         "en": "Injury risk prediction"
        },
        {
         "vi": "học máy",
         "en": "machine learning"
        },
        {
         "vi": "lợi ích",
         "en": "benefit"
        }
       ],
       [
        {
         "vi": "Video giả giọng huấn luyện viên",
         "en": "Fake coach voice video"
        },
        {
         "vi": "xử lí ngôn ngữ, thị giác máy tính",
         "en": "language processing, computer vision"
        },
        {
         "vi": "nguy cơ: lừa đảo, tin giả",
         "en": "risk: scams, fake news"
        }
       ],
       [
        {
         "vi": "Thu khuôn mặt khán giả không xin phép",
         "en": "Collecting fans' faces without consent"
        },
        {
         "vi": "nhận dạng",
         "en": "recognition"
        },
        {
         "vi": "nguy cơ: quyền riêng tư",
         "en": "risk: privacy"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The same technology can help or harm.",
     "Cùng một công nghệ có thể giúp hoặc hại."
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
    "vi": "Dùng AI có trách nhiệm",
    "en": "Using AI responsibly"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kiểm tra lại thông tin AI đưa ra hoặc video đáng ngờ bằng nguồn chính thức.",
       "en": "Check AI output or suspicious videos against official sources."
      },
      {
       "vi": "Không dùng AI để gian lận, lừa đảo, xúc phạm người khác.",
       "en": "Don't use AI to cheat, scam or insult others."
      },
      {
       "vi": "Bảo vệ dữ liệu cá nhân: xin phép trước khi thu thập hình ảnh, khuôn mặt.",
       "en": "Protect personal data: ask before collecting images or faces."
      },
      {
       "vi": "Con người giữ quyền quyết định cuối cùng: AI gợi ý đội hình, huấn luyện viên quyết định.",
       "en": "People keep the final decision: AI suggests the line-up, the coach decides."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Để AI phát triển an toàn, xã hội cần luật pháp và quy tắc đạo đức về AI, minh bạch và giám sát các hệ thống AI.",
      "en": "For AI to develop safely, society needs AI laws and ethics, transparency and oversight of AI systems."
     }
    }
   ],
   "giang": [
    [
     "Check before you trust or share.",
     "Kiểm tra trước khi tin hay chia sẻ."
    ]
   ],
   "meo": "Năng lực số: sử dụng AI an toàn, có trách nhiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lĩnh vực ứng dụng và nguy cơ của AI",
    "en": "AI fields and risks"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lĩnh vực khoa học, công nghệ của AI: học máy, xử lí ngôn ngữ tự nhiên, thị giác máy tính và nhận dạng, robot thông minh, điều khiển tự động.",
       "en": "AI science and technology fields: machine learning, natural language processing, computer vision and recognition, intelligent robots, automatic control."
      },
      {
       "vi": "AI có mặt trong y tế, giáo dục, tài chính ngân hàng, sản xuất, giao thông, thương mại dịch vụ, nông nghiệp, nghiên cứu khoa học.",
       "en": "AI is used in health, education, banking, manufacturing, transport, commerce, farming and research."
      },
      {
       "vi": "Nguy cơ: mất việc làm; lừa đảo, mất an ninh thông tin (giả giọng, video giả mạo deepfake, tin giả); xâm phạm quyền riêng tư; bất bình đẳng; vấn đề đạo đức, trách nhiệm; vũ khí tự động.",
       "en": "Risks: job loss; scams and security threats (voice cloning, deepfakes, fake news); privacy invasion; inequality; ethics and responsibility; autonomous weapons."
      }
     ]
    }
   ],
   "giang": [
    [
     "AI is a tool; people stay responsible.",
     "AI là công cụ; con người vẫn chịu trách nhiệm."
    ]
   ],
   "lenh": [
    [
     "Say three AI risks in English.",
     "Nói ba nguy cơ của AI bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "deepfake",
     "/ˈdiːpfeɪk/",
     "video, âm thanh giả mạo bằng AI"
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
    "vi": "Ví dụ: AI hỗ trợ đội bóng trường",
    "en": "Example: AI helping the school team"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dùng ứng dụng dịch để đọc tài liệu chiến thuật tiếng Anh, rồi kiểm tra lại thuật ngữ.",
       "en": "Use a translation app for English tactics notes, then check the terms."
      },
      {
       "vi": "Dùng chatbot gợi ý bài khởi động, rồi hỏi lại thầy giáo thể dục trước khi áp dụng.",
       "en": "Use a chatbot for warm-up ideas, then check with the PE teacher before using them."
      },
      {
       "vi": "Đăng ảnh đội lên mạng chỉ khi các bạn trong ảnh đồng ý.",
       "en": "Post team photos only when everyone in them agrees."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Use AI, then check with people.",
     "Dùng AI, rồi hỏi lại người có chuyên môn."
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
      "vi": "Câu hỏi: video huấn luyện viên tuyên bố từ chức có thật không? Chatbot trả lời: Chắc chắn là thật, vì giọng nói và khuôn mặt giống hệt, công nghệ hiện nay chưa thể làm giả được như vậy. Bạn có thể chia sẻ.",
      "en": "Question: is the coach's resignation video real? The chatbot says: Definitely real, because the voice and face are identical and today's technology can't fake that. You can share it."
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
        "vi": "AI có thể giả giọng nói, làm video giả mạo (deepfake); cần kiểm tra trên nguồn chính thức trước khi tin hay chia sẻ.",
        "en": "AI can clone voices and make deepfake videos; check official sources before believing or sharing."
       },
       {
        "vi": "Đúng, giống hệt thì là thật.",
        "en": "It's right; identical means real."
       },
       {
        "vi": "Sai vì video không thể lan truyền.",
        "en": "Wrong because videos can't go viral."
       },
       {
        "vi": "Sai vì huấn luyện viên không dùng điện thoại.",
        "en": "Wrong because coaches don't use phones."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu dòng An ninh thông tin, lừa đảo trong bảng nguy cơ trên trang tự học.",
       "en": "Check the security and scams row in the risks table on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Don't let one AI vouch for another's output.",
     "Đừng để một AI bảo đảm cho sản phẩm của AI khác."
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
       "vi": "Chatbot trả lời câu hỏi của khán giả về lịch thi đấu thuộc lĩnh vực AI nào?",
       "en": "A chatbot answering fans' fixture questions belongs to which AI field?"
      },
      "chon": [
       {
        "vi": "Xử lí ngôn ngữ tự nhiên.",
        "en": "Natural language processing."
       },
       {
        "vi": "Điều khiển tự động.",
        "en": "Automatic control."
       },
       {
        "vi": "Robot thông minh.",
        "en": "Intelligent robots."
       },
       {
        "vi": "Thị giác máy tính.",
        "en": "Computer vision."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chatbot hiểu và tạo ra ngôn ngữ của con người.",
       "en": "A chatbot understands and produces human language."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 2 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 2 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bài cảnh báo cho cổ động viên",
    "en": "A warning post for fans"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết bài ngắn cho trang cổ động viên: dấu hiệu nhận biết video giả mạo và ba bước kiểm chứng.",
       "en": "Write a short fan page post: signs of a deepfake and three checking steps."
      },
      {
       "vi": "Làm bản tiếng Anh cho bài viết.",
       "en": "Make an English version."
      },
      {
       "vi": "Liệt kê hai nghề có thể thay đổi vì AI và kĩ năng cần học thêm.",
       "en": "List two jobs AI may change and the new skills needed."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nếu AI chọn đội hình sai và đội thua, ai chịu trách nhiệm?",
      "en": "Discuss: if AI picks the wrong line-up and the team loses, who is responsible?"
     }
    }
   ],
   "giang": [
    [
     "Share warnings, not fakes.",
     "Chia sẻ cảnh báo, không chia sẻ tin giả."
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
        "machine learning",
        "học máy"
       ],
       [
        "computer vision",
        "thị giác máy tính"
       ],
       [
        "autonomous",
        "tự hành, tự động"
       ],
       [
        "personalise",
        "cá nhân hoá"
       ],
       [
        "fraud",
        "gian lận, lừa đảo"
       ],
       [
        "deepfake",
        "video, giọng nói giả mạo"
       ],
       [
        "privacy",
        "quyền riêng tư"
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
       "vi": "Kể ba lĩnh vực khoa học, công nghệ của AI.",
       "en": "Name three AI science and technology fields."
      },
      {
       "vi": "Kể ba nguy cơ của AI.",
       "en": "Name three AI risks."
      },
      {
       "vi": "Gặp video đáng ngờ, em làm gì trước khi chia sẻ?",
       "en": "What do you do before sharing a suspicious video?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: kiểm tra trên nguồn chính thức, báo chí uy tín.",
      "en": "Answer to question 3: check official sources and reliable news."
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
      "vi": "Bài sau: một số thiết bị mạng thông dụng. Về nhà hoàn thành bài cảnh báo và làm đề tự luyện.",
      "en": "Next lesson: common network devices. At home, finish the warning post and do the practice test."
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
