/* Bài giảng song ngữ – Bài 1. Làm quen với Trí tuệ nhân tạo – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai01.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: thuật ngữ AI do John McCarthy đề xuất, chính thức tại Hội thảo Dartmouth năm 1956. Năm đặc trưng: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề. Tự động hoá làm đúng thao tác định sẵn theo quy tắc cố định. AI hẹp làm tốt một nhiệm vụ; AI tổng quát làm nhiều việc trí tuệ như con người, theo SGK hiện chưa đạt được.
   Bài cũ tin12-bai01 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai01-moi",
 "tomTat": "../tin-hoc/tin12-bai01.html",
 "tieuDe": {
  "vi": "Bài 1. Làm quen với Trí tuệ nhân tạo (khung Góc Lý Tin)",
  "en": "Lesson 1. Getting to know artificial intelligence (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; thẻ hình các thiết bị ở sân vận động.",
     "en": "Computers or phones with Internet; picture cards of stadium devices."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên ứng dụng tiếng Anh và một phần Worksheet 1. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS trình bày một ứng dụng AI bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English app names and part of Worksheet 1. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss present an AI app in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 1; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "artificial intelligence",
     "am": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "nghia": "trí tuệ nhân tạo",
     "cau": "Artificial intelligence lets computers do tasks that need human intelligence."
    },
    {
     "tu": "automation",
     "am": "/ˌɔːtəˈmeɪʃn/",
     "nghia": "tự động hoá",
     "cau": "An automatic door is automation, not AI."
    },
    {
     "tu": "learn",
     "am": "/lɜːn/",
     "nghia": "học",
     "cau": "A spam filter learns from emails marked as spam."
    },
    {
     "tu": "reasoning",
     "am": "/ˈriːzənɪŋ/",
     "nghia": "suy luận",
     "cau": "An expert system uses reasoning to reach a conclusion."
    },
    {
     "tu": "perception",
     "am": "/pəˈsepʃn/",
     "nghia": "nhận thức, cảm nhận",
     "cau": "A self-driving car uses perception to see the road."
    },
    {
     "tu": "natural language",
     "am": "/ˌnætʃrəl ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ tự nhiên",
     "cau": "Virtual assistants understand natural language."
    },
    {
     "tu": "narrow AI",
     "am": "/ˌnærəʊ eɪ ˈaɪ/",
     "nghia": "AI hẹp",
     "cau": "A chess program is narrow AI."
    },
    {
     "tu": "expert system",
     "am": "/ˈekspɜːt ˌsɪstəm/",
     "nghia": "hệ chuyên gia",
     "cau": "MYCIN was an early expert system in medicine."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "AI is the ability of computers to do intelligent tasks.",
       "Narrow AI is AI that does one specific task well."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại, so sánh",
       "en": "Classifying and comparing"
      },
      "mau": [
       "This is automation because it follows a fixed rule.",
       "Unlike automation, AI can learn and adapt."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu ví dụ",
       "en": "Giving examples"
      },
      "mau": [
       "For example, face recognition unlocks my phone.",
       "Google Translate shows natural language understanding."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên ứng dụng (Google Translate, Siri, Alexa), tên đặc trưng (learning, reasoning, perception) và kết quả hai chương trình.",
     "en": "Ss use English when they read app names (Google Translate, Siri, Alexa), feature names (learning, reasoning, perception) and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm AI, Hội thảo Dartmouth 1956; năm đặc trưng: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề; AI khác tự động hoá; AI hẹp và AI tổng quát; ứng dụng: MYCIN, ASIMO, Google Dịch, trợ lí ảo, nhận dạng khuôn mặt, chữ viết tay.",
     "en": "The concept of AI and the 1956 Dartmouth workshop; five features: learning, reasoning, perception, language understanding, problem solving; AI versus automation; narrow and general AI; applications: MYCIN, ASIMO, Google Translate, virtual assistants, face and handwriting recognition."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để định nghĩa, phân loại, nêu ví dụ.",
     "en": "Use the frames in b) to define, classify and give examples."
    },
    "cognition": {
     "vi": "Phân biệt AI với tự động hoá; gắn ứng dụng với đặc trưng trí tuệ; đánh giá vai trò của con người khi dùng AI.",
     "en": "Tell AI from automation; link apps with intelligent features; judge the human role when using AI."
    },
    "culture": {
     "vi": "AI trong đời sống Việt Nam: trợ lí ảo tiếng Việt, nhận dạng khuôn mặt khi điểm danh; dùng AI có trách nhiệm.",
     "en": "AI in Vietnamese life: Vietnamese voice assistants, face recognition for attendance; using AI responsibly."
    }
   },
   "phieu": {
    "tomTat": [
     "Artificial intelligence (AI) is the ability of computers to do intelligent human tasks such as reading, understanding speech, translating, driving, learning and making decisions.",
     "The term AI was formally introduced at the Dartmouth workshop in 1956.",
     "AI has five main features: learning, reasoning, perception, language understanding and problem solving; automation only follows fixed rules.",
     "Narrow AI does one task well and is what we have today; general AI would do many intelligent tasks like humans and has not been achieved."
    ],
    "viDu": {
     "de": "Decide whether an automatic door is an AI application.",
     "buoc": [
      "Step 1 – Describe what it does: a sensor sees a person and the door opens.",
      "Step 2 – Check the five features: it does not learn, reason or understand language.",
      "Step 3 – Conclude: it follows one fixed rule, so it is automation, not AI."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of these is an AI application?",
      "chon": [
       "A kettle that switches off when water boils",
       "A search engine that understands misspelt queries",
       "An automatic door",
       "A water wheel"
      ],
      "dung": 1,
      "dap": "B. It understands natural language, reasons and learns from users."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "automation",
        "tự động hoá"
       ],
       [
        "reasoning",
        "suy luận"
       ],
       [
        "perception",
        "nhận thức"
       ],
       [
        "narrow AI",
        "AI hẹp"
       ]
      ],
      "dap": "1 – tự động hoá; 2 – suy luận; 3 – nhận thức; 4 – AI hẹp."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "General AI already exists in today's phones.",
        "dung": false
       },
       {
        "en": "MYCIN was an expert system in medicine.",
        "dung": true
       },
       {
        "en": "Face recognition mainly shows perception.",
        "dung": true
       },
       {
        "en": "Every automatic device uses AI.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "How many years passed between the Dartmouth workshop and 2026?",
      "dap": "2026 - 1956 = 70 years."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a chess program is called narrow AI.",
      "dap": "It can play chess very well, even better than people, but it cannot do other intelligent tasks such as translating a sentence."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 1; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được sơ lược khái niệm AI và năm đặc trưng chính.",
      "en": "Explains the concept of AI and its five main features."
     },
     {
      "vi": "Phân biệt được AI với tự động hoá, AI hẹp với AI tổng quát.",
      "en": "Tells AI from automation, and narrow from general AI."
     },
     {
      "vi": "Nêu được ví dụ ứng dụng AI và năng lực trí tuệ của nó.",
      "en": "Gives examples of AI apps and the intelligence they show."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng This is … because … để phân loại.",
      "en": "Uses This is … because … to classify."
     },
     {
      "vi": "Dùng đúng learning, reasoning, perception, narrow AI.",
      "en": "Uses learning, reasoning, perception and narrow AI correctly."
     }
    ],
    "exit": [
     {
      "vi": "Kể năm đặc trưng chính của AI.",
      "en": "Name the five main features of AI."
     },
     {
      "vi": "Vì sao cửa tự động không phải ứng dụng AI?",
      "en": "Why is an automatic door not an AI application?"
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
     "vi": "Đặt tình huống thiết bị ở sân vận động; dự đoán thiết bị nào là AI.",
     "en": "Set the stadium devices problem; predict which are AI."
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
     "vi": "Đọc mục 1 trên trang tự học; xếp sáu thiết bị vào tự động hoá hoặc AI.",
     "en": "Read section 1 on the self-study page; sort six devices into automation or AI."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai01.html; thẻ hình.",
     "en": "Page tin-hoc/tin12-bai01.html; picture cards."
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
     "vi": "Chỉ ra đặc trưng AI thể hiện ở mỗi ứng dụng.",
     "en": "Name the AI feature each application shows."
    },
    "noiDung": {
     "vi": "Bảng đặc trưng.",
     "en": "Features table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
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
     "vi": "Kiến thức: khái niệm và đặc trưng của trí tuệ nhân tạo",
     "en": "Explain: what AI is and its features"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm, năm đặc trưng, AI hẹp và AI tổng quát, ứng dụng điển hình.",
     "en": "State the concept, five features, narrow and general AI and typical uses."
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
     "vi": "Phản biện câu AI gọi cửa tự động là trí tuệ nhân tạo.",
     "en": "Question the AI calling an automatic gate artificial intelligence."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, trang tự học.",
     "en": "The AI answer and the self-study page."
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
     "vi": "Luyện tập; khảo sát ứng dụng AI trong thể thao; củng cố từ vựng.",
     "en": "Practise; survey AI uses in sport; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bảng khảo sát, phiếu ra lớp.",
     "en": "A survey table and exit tickets."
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
    "vi": "Bài 1. Làm quen với Trí tuệ nhân tạo",
    "en": "Lesson 1. Getting to know artificial intelligence"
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
      "vi": "Sân vận động hiện đại có nhiều thiết bị tự hoạt động: cửa tự mở, đèn tự bật, phần mềm phân tích video theo dõi cầu thủ, ứng dụng gợi ý video bàn thắng → đọc trang tự học, xếp mỗi thứ vào tự động hoá hay AI và chỉ ra đặc trưng → phân biệt AI hẹp và AI tổng quát → phản biện câu trả lời của AI gọi cửa tự động là trí tuệ nhân tạo",
      "en": "A modern stadium has many self-running devices: automatic gates, lights that switch on, video software tracking players, an app suggesting goal clips → read the self-study page, sort each into automation or AI and name the feature → tell narrow from general AI → question an AI that calls an automatic gate artificial intelligence"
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
     "Good morning, class. Many things at a stadium work by themselves. But which of them are really intelligent? Today we learn what artificial intelligence is, and what it is not.",
     "Chào cả lớp. Ở sân vận động có nhiều thứ tự hoạt động. Nhưng thứ nào thật sự thông minh? Hôm nay ta tìm hiểu trí tuệ nhân tạo là gì, và không phải là gì."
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
     "artificial intelligence",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai01.html (khái niệm AI, năm đặc trưng, AI và tự động hoá, AI hẹp và AI tổng quát, bảng ứng dụng MYCIN, ASIMO, Google Dịch, trợ lí ảo, nhận dạng khuôn mặt, chữ viết tay). Bài không có thực hành mã. Bài cũ (tin12-bai01) vẫn giữ để so sánh."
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
       "vi": "**Giải thích được** sơ lược khái niệm AI và các đặc trưng chính của AI.",
       "en": "**Explain** briefly what AI is and its main features."
      },
      {
       "vi": "**Phân biệt được** ứng dụng AI với thiết bị chỉ tự động hoá; AI hẹp với AI tổng quát.",
       "en": "**Tell** AI applications from mere automation, and narrow from general AI."
      },
      {
       "vi": "**Nêu ví dụ** ứng dụng AI điển hình, trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Give examples** of typical AI applications in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm tự động hoá với AI.",
       "en": "**Judge an AI answer**: spot automation mistaken for AI."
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
         "vi": "Tình huống sân vận động; dự đoán",
         "en": "The stadium problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp loại thiết bị",
         "en": "Read the self-study page and sort the devices"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Chỉ ra đặc trưng AI của mỗi ứng dụng",
         "en": "Name each application's AI feature"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Khái niệm, đặc trưng, AI hẹp và tổng quát song ngữ",
         "en": "Concept, features, narrow and general AI in two languages"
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
        "2.2.NC1a · 5.2.NC1a · 5.2.NC1b",
        {
         "vi": "Nhận biết, dùng công nghệ số và AI phù hợp nhu cầu.",
         "en": "Recognise and use digital tools and AI that fit your needs."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C3.1 · 12.A1.2",
        {
         "vi": "Biết công cụ miễn phí làm quen AI; phân tích vai trò của con người và AI khi ra quyết định.",
         "en": "Know free tools for trying AI; analyse the roles of people and AI in decisions."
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
         "vi": "artificial intelligence",
         "en": "artificial intelligence"
        },
        {
         "vi": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
         "en": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/"
        },
        {
         "vi": "trí tuệ nhân tạo",
         "en": "trí tuệ nhân tạo"
        }
       ],
       [
        {
         "vi": "automation",
         "en": "automation"
        },
        {
         "vi": "/ˌɔːtəˈmeɪʃn/",
         "en": "/ˌɔːtəˈmeɪʃn/"
        },
        {
         "vi": "tự động hoá",
         "en": "tự động hoá"
        }
       ],
       [
        {
         "vi": "learn",
         "en": "learn"
        },
        {
         "vi": "/lɜːn/",
         "en": "/lɜːn/"
        },
        {
         "vi": "học",
         "en": "học"
        }
       ],
       [
        {
         "vi": "reasoning",
         "en": "reasoning"
        },
        {
         "vi": "/ˈriːzənɪŋ/",
         "en": "/ˈriːzənɪŋ/"
        },
        {
         "vi": "suy luận",
         "en": "suy luận"
        }
       ],
       [
        {
         "vi": "perception",
         "en": "perception"
        },
        {
         "vi": "/pəˈsepʃn/",
         "en": "/pəˈsepʃn/"
        },
        {
         "vi": "nhận thức, cảm nhận",
         "en": "nhận thức, cảm nhận"
        }
       ],
       [
        {
         "vi": "natural language",
         "en": "natural language"
        },
        {
         "vi": "/ˌnætʃrəl ˈlæŋɡwɪdʒ/",
         "en": "/ˌnætʃrəl ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ tự nhiên",
         "en": "ngôn ngữ tự nhiên"
        }
       ],
       [
        {
         "vi": "narrow AI",
         "en": "narrow AI"
        },
        {
         "vi": "/ˌnærəʊ eɪ ˈaɪ/",
         "en": "/ˌnærəʊ eɪ ˈaɪ/"
        },
        {
         "vi": "AI hẹp",
         "en": "AI hẹp"
        }
       ],
       [
        {
         "vi": "expert system",
         "en": "expert system"
        },
        {
         "vi": "/ˈekspɜːt ˌsɪstəm/",
         "en": "/ˈekspɜːt ˌsɪstəm/"
        },
        {
         "vi": "hệ chuyên gia",
         "en": "hệ chuyên gia"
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
     "artificial intelligence",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
    ],
    [
     "automation",
     "/ˌɔːtəˈmeɪʃn/",
     "tự động hoá"
    ],
    [
     "learn",
     "/lɜːn/",
     "học"
    ],
    [
     "reasoning",
     "/ˈriːzənɪŋ/",
     "suy luận"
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
    "vi": "Tình huống: sân vận động thông minh?",
    "en": "Problem: a smart stadium?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một sân vận động có: cửa soát vé tự mở khi quét vé hợp lệ; đèn sân tự bật lúc 18 giờ; phần mềm phân tích video nhận ra từng cầu thủ và vẽ bản đồ di chuyển; ứng dụng điện thoại học sở thích để gợi ý video bàn thắng; bảng tỉ số điện tử; trợ lí ảo trả lời câu hỏi của khán giả bằng giọng nói.",
      "en": "A stadium has: ticket gates that open for a valid scan; pitch lights that switch on at 6 p.m.; video software that recognises each player and maps their runs; a phone app that learns your taste to suggest goal clips; an electronic scoreboard; a voice assistant answering fans' questions."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thiết bị nào chỉ là tự động hoá?",
       "en": "Which device is only automation?"
      },
      "chon": [
       {
        "vi": "Đèn sân tự bật lúc 18 giờ.",
        "en": "Lights that switch on at 6 p.m."
       },
       {
        "vi": "Phần mềm nhận ra từng cầu thủ.",
        "en": "Software recognising each player."
       },
       {
        "vi": "Ứng dụng học sở thích để gợi ý video.",
        "en": "An app learning your taste."
       },
       {
        "vi": "Trợ lí ảo trả lời bằng giọng nói.",
        "en": "A voice assistant."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đèn làm đúng một việc theo quy tắc cố định, không học, không suy luận.",
       "en": "The lights follow one fixed rule; they don't learn or reason."
      }
     }
    }
   ],
   "giang": [
    [
     "Working by itself is not the same as intelligence.",
     "Tự hoạt động không có nghĩa là thông minh."
    ]
   ],
   "meo": "Phát thẻ hình."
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
      "vi": "Điều gì phân biệt một ứng dụng AI với một thiết bị tự động hoá?",
      "en": "What separates an AI application from an automated device?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. AI chạy nhanh hơn.",
       "en": "A. AI runs faster."
      },
      {
       "vi": "B. AI thể hiện năng lực trí tuệ như học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề.",
       "en": "B. AI shows intelligent abilities such as learning, reasoning, perceiving, understanding language and solving problems."
      },
      {
       "vi": "C. AI luôn có hình người.",
       "en": "C. AI always looks human."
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
       "vi": "Làm quen với Trí tuệ nhân tạo – trang tự học Tin 12 Bài 1",
       "en": "Introducing Artificial Intelligence – Tin 12 Lesson 1 self-study page"
      },
      "url": "../tin-hoc/tin12-bai01.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ đặc trưng của AI, bảng ứng dụng, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (khái niệm, năm đặc trưng, AI và tự động hoá, AI hẹp và tổng quát) và mục 2 (bảng ứng dụng).",
      "ds": [
       {
        "vi": "Đọc mục 1a, ghi năm đặc trưng chính của AI kèm một ví dụ.",
        "en": "Read section 1a and write the five main features with an example each."
       },
       {
        "vi": "Đọc mục 1b, 1c: xếp sáu thiết bị ở sân vận động vào tự động hoá hoặc AI.",
        "en": "Read 1b and 1c: sort the six stadium devices into automation or AI."
       },
       {
        "vi": "Đọc mục 2: chọn hai ứng dụng trong bảng, ghi năng lực trí tuệ thể hiện.",
        "en": "Read section 2: choose two applications from the table and note the abilities they show."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Look for learning, reasoning and understanding.",
     "Tìm dấu hiệu học, suy luận, hiểu."
    ]
   ],
   "lenh": [
    [
     "Give a reason for each choice.",
     "Nêu lí do cho mỗi lựa chọn."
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
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Loại",
        "en": "Type"
       },
       {
        "vi": "Lí do",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cửa soát vé",
         "en": "Ticket gate"
        },
        {
         "vi": "tự động hoá",
         "en": "automation"
        },
        {
         "vi": "quét vé hợp lệ thì mở, quy tắc cố định",
         "en": "opens for a valid scan; fixed rule"
        }
       ],
       [
        {
         "vi": "Đèn sân",
         "en": "Pitch lights"
        },
        {
         "vi": "tự động hoá",
         "en": "automation"
        },
        {
         "vi": "bật theo giờ định sẵn",
         "en": "switch on at a set time"
        }
       ],
       [
        {
         "vi": "Bảng tỉ số điện tử",
         "en": "Scoreboard"
        },
        {
         "vi": "tự động hoá",
         "en": "automation"
        },
        {
         "vi": "hiển thị số được nhập",
         "en": "shows the numbers entered"
        }
       ],
       [
        {
         "vi": "Phân tích video cầu thủ",
         "en": "Player video analysis"
        },
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "nhận thức qua camera",
         "en": "perceives through cameras"
        }
       ],
       [
        {
         "vi": "Gợi ý video",
         "en": "Clip suggestions"
        },
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "học sở thích người xem",
         "en": "learns viewers' taste"
        }
       ],
       [
        {
         "vi": "Trợ lí ảo",
         "en": "Voice assistant"
        },
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "hiểu ngôn ngữ tự nhiên",
         "en": "understands natural language"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Fixed rule means automation.",
     "Quy tắc cố định là tự động hoá."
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
    "vi": "AI hẹp hay AI tổng quát?",
    "en": "Narrow AI or general AI?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Phần mềm phân tích video theo dõi cầu thủ rất giỏi, nhưng không biết dịch một câu tiếng Anh hay trả lời câu hỏi về luật việt vị. Trợ lí ảo hiểu giọng nói nhưng không phân tích được video trận đấu.",
      "en": "The player-tracking software is excellent but can't translate an English sentence or answer an offside question. The voice assistant understands speech but can't analyse match video."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Loại",
        "en": "Type"
       },
       {
        "vi": "Đặc điểm",
        "en": "Feature"
       },
       {
        "vi": "Hiện nay",
        "en": "Today"
       }
      ],
      "hang": [
       [
        {
         "vi": "AI hẹp (AI yếu)",
         "en": "Narrow AI (weak AI)"
        },
        {
         "vi": "làm tốt một nhiệm vụ cụ thể",
         "en": "does one specific task well"
        },
        {
         "vi": "hầu hết ứng dụng AI",
         "en": "most AI applications"
        }
       ],
       [
        {
         "vi": "AI tổng quát (AI mạnh)",
         "en": "General AI (strong AI)"
        },
        {
         "vi": "tự học, thích nghi, làm nhiều việc trí tuệ như con người",
         "en": "learns, adapts and does many intelligent tasks like a human"
        },
        {
         "vi": "theo SGK, chưa đạt được",
         "en": "not yet achieved, per the textbook"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: các ứng dụng ở sân vận động đều là AI hẹp.",
      "en": "Conclusion: the stadium applications are all narrow AI."
     }
    }
   ],
   "giang": [
    [
     "Narrow AI is good at one job.",
     "AI hẹp giỏi một việc."
    ]
   ],
   "meo": "Năng lực số: hiểu và đánh giá được ứng dụng AI."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Trí tuệ nhân tạo là gì?",
    "en": "What is artificial intelligence?"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trí tuệ nhân tạo (AI) là khả năng của máy tính làm những công việc mang tính trí tuệ của con người như đọc chữ, hiểu tiếng nói, dịch thuật, lái xe, học và ra quyết định. Thuật ngữ được John McCarthy đề xuất, chính thức đề cập tại Hội thảo Dartmouth năm 1956.",
       "en": "Artificial intelligence (AI) is a computer's ability to do intelligent human work such as reading, understanding speech, translating, driving, learning and deciding. John McCarthy proposed the term; it was formally introduced at the Dartmouth workshop in 1956."
      },
      {
       "vi": "Năm đặc trưng chính: khả năng học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề. Tự động hoá chỉ làm thao tác định sẵn theo quy tắc cố định.",
       "en": "Five main features: learning, reasoning, perception, language understanding, problem solving. Automation only follows fixed, preset steps."
      },
      {
       "vi": "Ứng dụng điển hình: hệ chuyên gia MYCIN, robot ASIMO, Google Dịch, trợ lí ảo, nhận dạng khuôn mặt, nhận dạng chữ viết tay.",
       "en": "Typical applications: the MYCIN expert system, the ASIMO robot, Google Translate, virtual assistants, face recognition, handwriting recognition."
      }
     ]
    }
   ],
   "giang": [
    [
     "AI learns, reasons, perceives, understands and solves.",
     "AI học, suy luận, nhận thức, hiểu và giải quyết vấn đề."
    ]
   ],
   "lenh": [
    [
     "Say the five features in English.",
     "Nói năm đặc trưng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "artificial intelligence",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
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
    "vi": "Ví dụ: từ tự động hoá đến AI",
    "en": "Example: from automation to AI"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Máy bắn bóng tập luyện bắn bóng theo một tốc độ cài sẵn: tự động hoá.",
       "en": "A training ball machine fires at a preset speed: automation."
      },
      {
       "vi": "Máy bắn bóng có camera, nhận ra vị trí thủ môn và chọn góc bắn khó nhất: thể hiện nhận thức và giải quyết vấn đề.",
       "en": "A machine with a camera that spots the keeper and picks the hardest angle: shows perception and problem solving."
      },
      {
       "vi": "Máy ghi nhớ thủ môn hay để thủng góc nào và điều chỉnh sau mỗi buổi: thể hiện khả năng học.",
       "en": "A machine that remembers which corner the keeper misses and adjusts after each session: shows learning."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Add learning and perception, and automation becomes AI.",
     "Thêm khả năng học và nhận thức, tự động hoá trở thành AI."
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
      "vi": "Câu hỏi: cửa soát vé ở sân vận động tự mở khi quét vé có phải là ứng dụng AI không? Chatbot trả lời: Có. Mọi thiết bị tự hoạt động mà không cần người điều khiển đều là trí tuệ nhân tạo.",
      "en": "Question: is the stadium gate that opens when a ticket is scanned an AI application? The chatbot says: Yes. Any device that works without a human controlling it is artificial intelligence."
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
        "vi": "Cửa chỉ làm đúng thao tác định sẵn theo quy tắc cố định, đó là tự động hoá; AI phải thể hiện năng lực trí tuệ như học, suy luận, hiểu ngôn ngữ.",
        "en": "The gate follows a fixed preset rule, which is automation; AI must show intelligent abilities such as learning, reasoning or understanding language."
       },
       {
        "vi": "Đúng, tự hoạt động là AI.",
        "en": "It's right; self-running means AI."
       },
       {
        "vi": "Sai vì cửa không có điện.",
        "en": "Wrong because gates have no power."
       },
       {
        "vi": "Sai vì AI chỉ có trên điện thoại.",
        "en": "Wrong because AI is only on phones."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục 1b, AI khác tự động hoá như thế nào, trên trang tự học.",
       "en": "Check section 1b, how AI differs from automation, on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Even an AI can mix up AI and automation.",
     "Ngay cả AI cũng có thể nhầm AI với tự động hoá."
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
       "vi": "Phần mềm dịch máy thể hiện đặc trưng nào rõ nhất?",
       "en": "Which feature does machine translation show most clearly?"
      },
      "chon": [
       {
        "vi": "Khả năng hiểu ngôn ngữ.",
        "en": "Language understanding."
       },
       {
        "vi": "Khả năng nhận thức qua camera.",
        "en": "Perception through cameras."
       },
       {
        "vi": "Không đặc trưng nào, chỉ là tự động hoá.",
        "en": "None; it's automation."
       },
       {
        "vi": "Chỉ khả năng lưu trữ.",
        "en": "Only storage."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phần mềm dịch còn học từ lượng lớn văn bản song ngữ.",
       "en": "It also learns from large amounts of bilingual text."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 1 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 1 practice test with solutions on Góc Lý Tin."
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
    "vi": "AI trong bóng đá và đời sống",
    "en": "AI in football and daily life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kể ba ứng dụng AI em dùng hằng ngày, ghi đặc trưng thể hiện của mỗi ứng dụng.",
       "en": "List three AI apps you use daily and the feature each shows."
      },
      {
       "vi": "Tìm hiểu một ứng dụng AI trong bóng đá (phân tích trận đấu, theo dõi thể lực…), ghi rõ nguồn tin.",
       "en": "Research one AI use in football (match analysis, fitness tracking…) and cite the source."
      },
      {
       "vi": "Viết ba câu tiếng Anh: tên ứng dụng, việc nó làm, đặc trưng AI.",
       "en": "Write three English sentences: the app, what it does, its AI feature."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao mọi ứng dụng em kể đều là AI hẹp?",
      "en": "Discuss: why are all the apps you listed narrow AI?"
     }
    }
   ],
   "giang": [
    [
     "Name the feature, not just the app.",
     "Gọi tên đặc trưng, không chỉ tên ứng dụng."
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
        "artificial intelligence",
        "trí tuệ nhân tạo"
       ],
       [
        "automation",
        "tự động hoá"
       ],
       [
        "learn",
        "học"
       ],
       [
        "reasoning",
        "suy luận"
       ],
       [
        "perception",
        "nhận thức, cảm nhận"
       ],
       [
        "natural language",
        "ngôn ngữ tự nhiên"
       ],
       [
        "narrow AI",
        "AI hẹp"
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
       "vi": "AI là gì?",
       "en": "What is AI?"
      },
      {
       "vi": "Kể năm đặc trưng chính của AI.",
       "en": "Name the five main features of AI."
      },
      {
       "vi": "AI hẹp khác AI tổng quát thế nào?",
       "en": "How does narrow AI differ from general AI?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: học, suy luận, nhận thức, hiểu ngôn ngữ, giải quyết vấn đề.",
      "en": "Answer to question 2: learning, reasoning, perception, language understanding, problem solving."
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
      "vi": "Bài sau: trí tuệ nhân tạo trong khoa học và đời sống. Về nhà hoàn thành khảo sát ứng dụng AI và làm đề tự luyện.",
      "en": "Next lesson: AI in science and daily life. At home, finish the AI survey and do the practice test."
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
