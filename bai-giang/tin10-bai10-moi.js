/* Bài giảng song ngữ – Bài 10. Thực hành khai thác tài nguyên trên Internet – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Ba cách nhập: gõ trực tiếp (mặc định), nói qua micro (phải chọn sẵn ngôn ngữ nguồn, không dùng Phát hiện ngôn ngữ), tải tệp (.docx, .xlsx, .pptx, .pdf; không quá 10 MB, PDF không quá 300 trang). Nút loa để nghe; tốc độ đọc chỉnh trong Cài đặt. Bản dịch máy cần người kiểm tra lại thuật ngữ, ví dụ offside là việt vị.
   Bài cũ tin10-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai10-moi",
 "tieuDe": {
  "vi": "Bài 10. Thực hành khai thác tài nguyên trên Internet (khung Góc Lý Tin)",
  "en": "Lesson 10. Practice: Using resources on the Internet (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết thực hành (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet và micro (hoặc điện thoại); một đoạn luật bóng đá tiếng Anh in sẵn.",
     "en": "Computers with Internet and microphones (or phones); a printed extract of the football laws in English."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lệnh thao tác tiếng Anh, luyện nói câu lớp học bằng Google Translate và Worksheet 10. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các nút trên màn hình.",
    "en": "Level 2: the word list (slide 3), English instructions, classroom-English speaking practice with Google Translate and Worksheet 10. Beginner classes: Level 1 – only the word list and the on-screen buttons."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "resource",
     "am": "/rɪˈsɔːs/",
     "nghia": "tài nguyên",
     "cau": "The Internet is a huge learning resource."
    },
    {
     "tu": "translate",
     "am": "/trænzˈleɪt/",
     "nghia": "dịch",
     "cau": "Google Translate can translate a whole document."
    },
    {
     "tu": "source language",
     "am": "/sɔːs ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ nguồn",
     "cau": "Choose Vietnamese as the source language."
    },
    {
     "tu": "target language",
     "am": "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ đích",
     "cau": "English is the target language."
    },
    {
     "tu": "voice input",
     "am": "/vɔɪs ˈɪnpʊt/",
     "nghia": "nhập bằng giọng nói",
     "cau": "Click the microphone to use voice input."
    },
    {
     "tu": "open learning resource",
     "am": "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/",
     "nghia": "học liệu mở",
     "cau": "An open learning resource is free for everyone."
    },
    {
     "tu": "download",
     "am": "/ˌdaʊnˈləʊd/",
     "nghia": "tải về",
     "cau": "Only download files from trusted websites."
    },
    {
     "tu": "search engine",
     "am": "/sɜːtʃ ˈendʒɪn/",
     "nghia": "máy tìm kiếm",
     "cau": "A search engine helps us find information quickly."
    },
    {
     "tu": "check",
     "am": "/tʃek/",
     "nghia": "kiểm tra (đối chiếu)",
     "cau": "Always check AI answers with the textbook."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Open translate.google.com and choose the languages.",
       "Click the speaker icon to hear the translation."
      ]
     },
     {
      "chucNang": {
       "vi": "Hỏi cách nói",
       "en": "Asking how to say something"
      },
      "mau": [
       "How do you say “nộp bài” in English?",
       "Can you repeat that, please?"
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận xét bản dịch",
       "en": "Commenting on a translation"
      },
      "mau": [
       "The translation is correct / not quite right.",
       "This word has another meaning here."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên dùng an toàn",
       "en": "Giving safety advice"
      },
      "mau": [
       "You should download only from trusted websites.",
       "You should check the source of the information."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng Google Translate để luyện phát âm câu tiếng Anh trong lớp học, đọc lệnh tiếng Anh khi thao tác và nói kết quả tìm học liệu bằng tiếng Anh.",
     "en": "Students use Google Translate to practise classroom English, read English instructions while working and report what learning materials they found in English."
    }
   },
   "c4": {
    "content": {
     "vi": "Dịch văn bản, giọng nói, tệp bằng Google Translate; tìm và xem học liệu mở; tìm kiếm thông minh, tải về an toàn; dùng AI có kiểm chứng.",
     "en": "Translating text, voice and files with Google Translate; finding and viewing open learning resources; smart searching, safe downloading; using AI with checking."
    },
    "communication": {
     "vi": "Hướng dẫn thao tác, hỏi cách nói, nhận xét bản dịch, khuyên dùng an toàn.",
     "en": "Give instructions, ask how to say things, comment on translations, give safety advice."
    },
    "cognition": {
     "vi": "Đánh giá độ chính xác của bản dịch; chọn từ khoá tìm kiếm; đối chiếu nguồn.",
     "en": "Judge translation quality; choose search keywords; compare sources."
    },
    "culture": {
     "vi": "Dùng Internet để tự học suốt đời; tôn trọng bản quyền học liệu.",
     "en": "Use the Internet for lifelong self-study; respect the copyright of materials."
    }
   },
   "phieu": {
    "tomTat": [
     "Google Translate (translate.google.com) translates text, voice and documents between many languages: choose the source and target languages, type or speak, then copy the result.",
     "The speaker icon reads the translation aloud – useful for pronunciation practice.",
     "Open learning resources are free materials on the Internet (e.g. igiaoduc.vn, hanhtrangso.nxbgd.vn) organised by grade and subject.",
     "Search smartly: use clear keywords and quotation marks; download only from trusted websites.",
     "AI tools can translate and explain, but always check the answer with reliable sources."
    ],
    "viDu": {
     "de": "Translate the sentence “Hôm nay chúng ta học về Internet” into English and listen to it.",
     "buoc": [
      "Step 1 – Open translate.google.com; choose Vietnamese → English.",
      "Step 2 – Type the sentence in the left box; the translation appears on the right.",
      "Step 3 – Click the speaker icon and repeat: “Today we learn about the Internet.”"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In Google Translate, the language you translate INTO is the …",
      "chon": [
       "source language",
       "target language",
       "default language",
       "keyboard language"
      ],
      "dung": 1,
      "dap": "B. target language."
     },
     {
      "loai": "ghep",
      "de": "Match each icon or word with its meaning.",
      "cap": [
       [
        "microphone",
        "nhập bằng giọng nói"
       ],
       [
        "speaker icon",
        "nghe đọc bản dịch"
       ],
       [
        "swap",
        "đổi chiều ngôn ngữ"
       ],
       [
        "download",
        "tải về"
       ]
      ],
      "dap": "1 – nhập bằng giọng nói; 2 – nghe đọc bản dịch; 3 – đổi chiều ngôn ngữ; 4 – tải về."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Google Translate can translate a Word file.",
        "dung": true
       },
       {
        "en": "Machine translation is always 100% correct.",
        "dung": false
       },
       {
        "en": "Open learning resources are usually free.",
        "dung": true
       },
       {
        "en": "It is safe to download files from any website.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Choose the ______ language and the ______ language, then type your text.",
      "dap": "source; target."
     },
     {
      "loai": "giaiThich",
      "de": "Why should you check an AI answer before using it? Write two English sentences.",
      "dap": "Example: AI can make mistakes or invent facts. I should check the answer with the textbook or a trusted website."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 10 (Thực hành khai thác tài nguyên trên Internet)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dịch được văn bản, giọng nói, tệp bằng Google Translate.",
      "en": "Translates text, voice and files with Google Translate."
     },
     {
      "vi": "Tìm và xem được một học liệu mở theo khối lớp, môn học.",
      "en": "Finds and views an open learning resource by grade and subject."
     },
     {
      "vi": "Biết tìm kiếm thông minh, tải về an toàn, kiểm chứng thông tin.",
      "en": "Searches smartly, downloads safely and checks information."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: translate, source / target language, resource, download.",
      "en": "Uses the key words correctly: translate, source / target language, resource, download."
     },
     {
      "vi": "Đọc to được ít nhất ba câu tiếng Anh trong lớp học sau khi nghe Google Translate.",
      "en": "Reads aloud at least three classroom-English sentences after listening to Google Translate."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh em đã dịch và nghe hôm nay.",
      "en": "Write one English sentence you translated and listened to today."
     },
     {
      "vi": "Nêu một lời khuyên khi tải tệp từ Internet.",
      "en": "Give one piece of advice for downloading files from the Internet."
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
     5
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống đọc luật bóng đá tiếng Anh; dự đoán cách nhập nào cần micro.",
     "en": "Set the English football laws problem; predict which input method needs a microphone."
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
      "vi": "GV giao nhiệm vụ (slide 1–5): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–5): present a real-life situation or puzzle and ask groups to predict the result.",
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
     6,
     7
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Làm Nhiệm vụ 1: dịch đoạn luật bằng ba cách nhập, nghe máy đọc; Nhiệm vụ 2: tìm một bài giảng số Tin học 10.",
     "en": "Task 1: translate the law extract with three input methods and listen to it; Task 2: find a digital Tin học 10 lesson."
    },
    "noiDung": {
     "vi": "Google Dịch; trang tin-hoc/tin10-bai10.html; bảng nhận xét.",
     "en": "Google Translate; page tin-hoc/tin10-bai10.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng thao tác – kết quả.",
     "en": "An action–result table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, do its activities and questions and note the findings.",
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
     8,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "So sánh ba cách nhập; đối chiếu bản dịch các thuật ngữ bóng đá với thuật ngữ đúng.",
     "en": "Compare the three input methods; check translated football terms against the correct ones."
    },
    "noiDung": {
     "vi": "Bảng so sánh, bảng thuật ngữ.",
     "en": "Comparison table, term table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 8–8): ask Ss to compare their prediction with the result and try another example.",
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
     "vi": "Kiến thức: khai thác tài nguyên trên Internet",
     "en": "Explain: using Internet resources"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ngôn ngữ nguồn, ngôn ngữ đích, cách nhập, học liệu mở song ngữ.",
     "en": "State source and target languages, input methods and open learning resources in both languages."
    },
    "noiDung": {
     "vi": "Văn bản, giọng nói, tài liệu; kho học liệu mở.",
     "en": "Text, voice, documents; open resource libraries."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 9–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện hướng dẫn AI: chọn Phát hiện ngôn ngữ rồi nói tiếng Việt vào micro.",
     "en": "Question the AI step: choose Detect language, then speak Vietnamese into the mic."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, Google Dịch.",
     "en": "The AI instructions and Google Translate."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, hướng dẫn đúng.",
     "en": "The error named and the right steps."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập dịch và tìm học liệu; lập bảng thuật ngữ bóng đá song ngữ; củng cố từ vựng.",
     "en": "Practise translating and finding resources; build a bilingual football glossary; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bảng thuật ngữ, phiếu ra lớp.",
     "en": "Glossary and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Chủ đề 2. Mạng máy tính và Internet",
    "en": "Topic 2. Computer networks and the Internet"
   },
   "tieu": {
    "vi": "Bài 10. Thực hành khai thác tài nguyên trên Internet",
    "en": "Lesson 10. Practice: Using resources on the Internet"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Đội cần đọc một đoạn luật bóng đá bằng tiếng Anh và tìm bài giảng số → dùng Google Dịch và kho học liệu mở theo trang tự học → so sánh ba cách nhập văn bản, kiểm tra bản dịch thuật ngữ bóng đá → phản biện hướng dẫn của AI dùng Phát hiện ngôn ngữ khi nhập bằng giọng nói",
      "en": "The team needs to read part of the football laws in English and find digital lessons → use Google Translate and open learning resources with the self-study page → compare three input methods and check translated football terms → question AI instructions that use Detect language for voice input"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết thực hành (90 phút)",
      "en": "Time: 2 periods thực hành"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. The laws of football are written in English. Today we use free online tools to translate them and find digital lessons, and we learn to check what the machine gives us.",
     "Chào cả lớp. Luật bóng đá được viết bằng tiếng Anh. Hôm nay ta dùng công cụ miễn phí trên mạng để dịch và tìm bài giảng số, đồng thời học cách kiểm tra kết quả máy đưa ra."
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
     "resource",
     "/rɪˈsɔːs/",
     "tài nguyên"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai10.html (Nhiệm vụ 1 Google Dịch: chọn ngôn ngữ, ba cách nhập văn bản, giọng nói, tệp; Nhiệm vụ 2 kho học liệu mở). Trang đã ghi chú: igiaoduc.vn không truy cập được từ 08/12/2026, dùng Hành trang số (hanhtrangso.nxbgd.vn) hoặc kho học liệu khác; giao diện Google Dịch có thể khác SGK. Bài cũ (tin10-bai10) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** phần mềm dịch đa ngữ và kho học liệu mở trên Internet phục vụ học tập.",
       "en": "**Recognise** multilingual translation tools and open learning resources on the Internet."
      },
      {
       "vi": "**Sử dụng** Google Dịch với ba cách nhập văn bản và tìm học liệu theo trang tự học.",
       "en": "**Use** Google Translate with three input methods and find learning resources with the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao cần kiểm tra bản dịch máy.",
       "en": "**Explain in Vietnamese and in English** why machine translations need checking."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện bước nhập giọng nói sai.",
       "en": "**Judge AI instructions**: spot a wrong voice input step."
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
         "vi": "Tình huống luật bóng đá tiếng Anh; dự đoán",
         "en": "The English football laws; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Dùng Google Dịch, học liệu mở theo trang tự học",
         "en": "Google Translate and open resources with the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh cách nhập; kiểm tra thuật ngữ",
         "en": "Compare input methods; check terms"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tài nguyên học tập trên Internet song ngữ",
         "en": "Online learning resources in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hướng dẫn của AI",
         "en": "Fix the AI instructions"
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
         "vi": "resource",
         "en": "resource"
        },
        {
         "vi": "/rɪˈsɔːs/",
         "en": "/rɪˈsɔːs/"
        },
        {
         "vi": "tài nguyên",
         "en": "tài nguyên"
        }
       ],
       [
        {
         "vi": "translate",
         "en": "translate"
        },
        {
         "vi": "/trænzˈleɪt/",
         "en": "/trænzˈleɪt/"
        },
        {
         "vi": "dịch",
         "en": "dịch"
        }
       ],
       [
        {
         "vi": "source language",
         "en": "source language"
        },
        {
         "vi": "/sɔːs ˈlæŋɡwɪdʒ/",
         "en": "/sɔːs ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ nguồn",
         "en": "ngôn ngữ nguồn"
        }
       ],
       [
        {
         "vi": "target language",
         "en": "target language"
        },
        {
         "vi": "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/",
         "en": "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ đích",
         "en": "ngôn ngữ đích"
        }
       ],
       [
        {
         "vi": "voice input",
         "en": "voice input"
        },
        {
         "vi": "/vɔɪs ˈɪnpʊt/",
         "en": "/vɔɪs ˈɪnpʊt/"
        },
        {
         "vi": "nhập bằng giọng nói",
         "en": "nhập bằng giọng nói"
        }
       ],
       [
        {
         "vi": "open learning resource",
         "en": "open learning resource"
        },
        {
         "vi": "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/",
         "en": "/ˈəʊpən ˈlɜːnɪŋ rɪˈsɔːs/"
        },
        {
         "vi": "học liệu mở",
         "en": "học liệu mở"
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
         "vi": "tải về",
         "en": "tải về"
        }
       ],
       [
        {
         "vi": "search engine",
         "en": "search engine"
        },
        {
         "vi": "/sɜːtʃ ˈendʒɪn/",
         "en": "/sɜːtʃ ˈendʒɪn/"
        },
        {
         "vi": "máy tìm kiếm",
         "en": "máy tìm kiếm"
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
     "resource",
     "/rɪˈsɔːs/",
     "tài nguyên"
    ],
    [
     "translate",
     "/trænzˈleɪt/",
     "dịch"
    ],
    [
     "source language",
     "/sɔːs ˈlæŋɡwɪdʒ/",
     "ngôn ngữ nguồn"
    ],
    [
     "target language",
     "/ˈtɑːɡɪt ˈlæŋɡwɪdʒ/",
     "ngôn ngữ đích"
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
    "vi": "Tình huống: luật bóng đá bằng tiếng Anh",
    "en": "Problem: the football laws in English"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội cần hiểu đoạn luật: “A player is in an offside position if any part of the head, body or feet is in the opponents' half.” Em muốn dịch, nghe phát âm và tìm thêm bài giảng số về chủ đề này.",
      "en": "The team needs to understand: “A player is in an offside position if any part of the head, body or feet is in the opponents' half.” You want to translate it, hear it read and find digital lessons on it."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc cần làm",
        "en": "Job"
       },
       {
        "vi": "Công cụ",
        "en": "Tool"
       }
      ],
      "hang": [
       [
        {
         "vi": "Dịch sang tiếng Việt",
         "en": "Translate into Vietnamese"
        },
        {
         "vi": "Google Dịch (translate.google.com)",
         "en": "Google Translate (translate.google.com)"
        }
       ],
       [
        {
         "vi": "Nghe phát âm",
         "en": "Hear it read"
        },
        {
         "vi": "nút loa",
         "en": "the speaker button"
        }
       ],
       [
        {
         "vi": "Tìm bài giảng số",
         "en": "Find digital lessons"
        },
        {
         "vi": "kho học liệu mở",
         "en": "open resource libraries"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ngôn ngữ nguồn là gì?",
       "en": "What is the source language?"
      },
      "chon": [
       {
        "vi": "Ngôn ngữ của văn bản cần dịch.",
        "en": "The language of the text to translate."
       },
       {
        "vi": "Ngôn ngữ của bản dịch.",
        "en": "The language of the translation."
       },
       {
        "vi": "Ngôn ngữ lập trình.",
        "en": "A programming language."
       },
       {
        "vi": "Ngôn ngữ ở nước sở tại.",
        "en": "The local language."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ngôn ngữ đích là ngôn ngữ của bản dịch.",
       "en": "The target language is the translation's language."
      }
     }
    }
   ],
   "giang": [
    [
     "Machines translate fast but not always right.",
     "Máy dịch nhanh nhưng không phải lúc nào cũng đúng."
    ]
   ],
   "meo": "Phát đoạn luật tiếng Anh in sẵn."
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
      "vi": "Trong ba cách nhập văn bản vào Google Dịch (gõ trực tiếp, nói, tải tệp), cách nào cần máy có micro và phải chọn sẵn ngôn ngữ nguồn?",
      "en": "Of the three ways to enter text in Google Translate (typing, speaking, uploading a file), which needs a microphone and a preset source language?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Gõ trực tiếp.",
       "en": "A. Typing."
      },
      {
       "vi": "B. Nói qua micro.",
       "en": "B. Speaking into the microphone."
      },
      {
       "vi": "C. Tải tệp.",
       "en": "C. Uploading a file."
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
    "vi": "Thực hành theo trang tự học",
    "en": "Practice with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành khai thác tài nguyên trên Internet – trang tự học Tin 10 Bài 10",
       "en": "Practice using Internet resources – Tin 10 Lesson 10 self-study page"
      },
      "url": "../tin-hoc/tin10-bai10.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hướng dẫn từng bước, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Nhiệm vụ 1 (Google Dịch: chọn ngôn ngữ, ba cách nhập, nghe, cài đặt tốc độ), Nhiệm vụ 2 (học liệu mở) và các ghi chú cập nhật trên trang.",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: gõ đoạn luật vào Google Dịch, chọn tiếng Anh → tiếng Việt; nháy loa để nghe, chỉnh tốc độ đọc chậm hơn trong Cài đặt.",
        "en": "Task 1: type the law extract into Google Translate, English → Vietnamese; press the speaker to listen and slow it down in Settings."
       },
       {
        "vi": "Chọn sẵn tiếng Việt làm ngôn ngữ nguồn, bấm micro và đọc câu “Cầu thủ đứng ở vị trí việt vị”; so sánh bản dịch.",
        "en": "Set Vietnamese as the source language, press the mic and say “Cầu thủ đứng ở vị trí việt vị”; compare the translation."
       },
       {
        "vi": "Nhiệm vụ 2: tìm một bài giảng số Tin học 10 trên kho học liệu mở mà trang tự học gợi ý.",
        "en": "Task 2: find a digital Tin học 10 lesson in an open library suggested by the self-study page."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose the source language before you speak.",
     "Chọn ngôn ngữ nguồn trước khi nói."
    ]
   ],
   "lenh": [
    [
     "Predict the translation before you press Translate.",
     "Dự đoán bản dịch trước khi bấm Dịch."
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
        "vi": "Cách nhập",
        "en": "Input method"
       },
       {
        "vi": "Cần gì",
        "en": "What it needs"
       },
       {
        "vi": "Lưu ý",
        "en": "Note"
       }
      ],
      "hang": [
       [
        {
         "vi": "Gõ trực tiếp",
         "en": "Typing"
        },
        {
         "vi": "bàn phím",
         "en": "a keyboard"
        },
        {
         "vi": "chế độ mặc định",
         "en": "the default"
        }
       ],
       [
        {
         "vi": "Giọng nói",
         "en": "Voice"
        },
        {
         "vi": "micro, cho phép trình duyệt dùng micro",
         "en": "a mic and browser permission"
        },
        {
         "vi": "chọn sẵn ngôn ngữ nguồn",
         "en": "set the source language first"
        }
       ],
       [
        {
         "vi": "Tài liệu",
         "en": "Document"
        },
        {
         "vi": "tệp .docx, .xlsx, .pptx, .pdf",
         "en": "a .docx, .xlsx, .pptx or .pdf file"
        },
        {
         "vi": "không quá 10 MB; dùng trên máy tính",
         "en": "up to 10 MB; on a computer"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each input method has its own needs.",
     "Mỗi cách nhập có yêu cầu riêng."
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
    "vi": "Kiểm tra bản dịch thuật ngữ bóng đá",
    "en": "Checking translated football terms"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiếng Anh",
        "en": "English"
       },
       {
        "vi": "Thuật ngữ đúng",
        "en": "Correct term"
       },
       {
        "vi": "Cần chú ý",
        "en": "Watch out"
       }
      ],
      "hang": [
       [
        {
         "vi": "offside",
         "en": "offside"
        },
        {
         "vi": "việt vị",
         "en": "việt vị"
        },
        {
         "vi": "máy có thể dịch thành “ngoài lề”",
         "en": "a machine may give “ngoài lề”"
        }
       ],
       [
        {
         "vi": "penalty kick",
         "en": "penalty kick"
        },
        {
         "vi": "quả phạt đền",
         "en": "quả phạt đền"
        },
        {
         "vi": "không phải “cú đá phạt” chung chung",
         "en": "not just any free kick"
        }
       ],
       [
        {
         "vi": "corner kick",
         "en": "corner kick"
        },
        {
         "vi": "quả phạt góc",
         "en": "quả phạt góc"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "yellow card",
         "en": "yellow card"
        },
        {
         "vi": "thẻ vàng",
         "en": "thẻ vàng"
        },
        {
         "vi": "–",
         "en": "–"
        }
       ],
       [
        {
         "vi": "extra time",
         "en": "extra time"
        },
        {
         "vi": "hiệp phụ",
         "en": "hiệp phụ"
        },
        {
         "vi": "khác “bù giờ” (added time)",
         "en": "different from added time"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: phần mềm dịch giúp hiểu nhanh ý chính và luyện nghe, nói; thuật ngữ chuyên ngành cần đối chiếu nguồn tin cậy hoặc hỏi người biết. Học liệu mở cho phép học miễn phí mọi lúc, mọi nơi.",
      "en": "Conclusion: translation tools give the gist quickly and help with listening and speaking; specialist terms must be checked against reliable sources or an expert. Open resources let you learn free, anytime, anywhere."
     }
    }
   ],
   "giang": [
    [
     "Check specialist terms yourself.",
     "Tự kiểm tra thuật ngữ chuyên ngành."
    ]
   ],
   "meo": "Năng lực số: khai thác tài nguyên số có chọn lọc, kiểm chứng thông tin."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tài nguyên học tập trên Internet",
    "en": "Learning resources on the Internet"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Google Dịch dịch giữa nhiều ngôn ngữ: chọn ngôn ngữ nguồn và đích; nhập bằng gõ trực tiếp, giọng nói (cần micro, chọn sẵn ngôn ngữ nguồn) hoặc tải tài liệu; nghe bằng nút loa; còn dịch được chữ trong ảnh và cả trang web.",
       "en": "Google Translate works between many languages: choose source and target; enter text by typing, voice (needs a mic and a preset source language) or document upload; listen with the speaker button; it can also translate text in images and whole web pages."
      },
      {
       "vi": "Học liệu mở (từ năm 2002, MIT đưa bài giảng lên mạng miễn phí) là tài nguyên dạy học dùng miễn phí, như kho học liệu số, Hành trang số; tìm theo cây thư mục: loại học liệu → lớp → môn.",
       "en": "Open learning resources (since MIT put its courses online free in 2002) are free teaching materials, such as digital libraries and Hành trang số; browse by type → grade → subject."
      },
      {
       "vi": "Bản dịch máy và tài nguyên trên mạng cần được kiểm tra; tôn trọng bản quyền khi dùng lại học liệu.",
       "en": "Machine translations and online materials need checking; respect copyright when reusing them."
      }
     ]
    }
   ],
   "giang": [
    [
     "Open resources are free to learn from.",
     "Học liệu mở dùng miễn phí để học."
    ]
   ],
   "lenh": [
    [
     "Say source language and target language in English.",
     "Nói ngôn ngữ nguồn, ngôn ngữ đích bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "open educational resources",
     "/ˈəʊpən ˌedʒuˈkeɪʃənl rɪˈzɔːsɪz/",
     "học liệu mở"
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
    "vi": "Ví dụ: dịch điều lệ giải bằng tệp",
    "en": "Example: translating the league rules file"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mở Google Dịch trên máy tính, chọn Tài liệu, tiếng Việt → tiếng Anh.",
       "en": "Open Google Translate on a computer, choose Documents, Vietnamese → English."
      },
      {
       "vi": "Chọn tệp dieu_le_giai.docx (dưới 10 MB), bấm Dịch, rồi Xem bản dịch hoặc Tải bản dịch xuống.",
       "en": "Choose dieu_le_giai.docx (under 10 MB), press Translate, then view or download the translation."
      },
      {
       "vi": "Đọc lại bản dịch, sửa các thuật ngữ như việt vị, phạt đền cho đúng.",
       "en": "Proofread it and fix terms such as offside and penalty."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Always proofread a machine translation.",
     "Luôn đọc lại bản dịch máy."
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
    "vi": "Hướng dẫn này của AI đúng hay sai?",
    "en": "Are these AI instructions right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: dịch lời nói tiếng Việt sang tiếng Anh bằng Google Dịch thế nào? Chatbot hướng dẫn: Để ô nguồn là Phát hiện ngôn ngữ, bấm micro rồi nói tiếng Việt; máy sẽ tự nhận ra.",
      "en": "Question: how do you translate spoken Vietnamese into English with Google Translate? A chatbot says: Leave the source box on Detect language, press the mic and speak Vietnamese; it will work it out."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hướng dẫn sai ở đâu?",
       "en": "What is wrong with the instructions?"
      },
      "chon": [
       {
        "vi": "Khi nhập bằng giọng nói phải chọn sẵn ngôn ngữ nguồn (tiếng Việt), không dùng Phát hiện ngôn ngữ.",
        "en": "For voice input you must set the source language (Vietnamese) first, not Detect language."
       },
       {
        "vi": "Đúng, máy tự nhận ra.",
        "en": "It's right; it detects it."
       },
       {
        "vi": "Phải tải tệp lên.",
        "en": "You must upload a file."
       },
       {
        "vi": "Không dịch giọng nói được.",
        "en": "Voice can't be translated."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu Bước 3, cách nhập bằng giọng nói trên trang tự học.",
       "en": "Check Step 3, voice input, on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the steps yourself.",
     "Tự thử các bước."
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
       "vi": "Muốn nghe Google Dịch đọc bản dịch chậm hơn, em làm thế nào?",
       "en": "How do you make Google Translate read more slowly?"
      },
      "chon": [
       {
        "vi": "Mở Cài đặt (bánh răng), chọn tốc độ Chậm.",
        "en": "Open Settings (gear) and choose Slow."
       },
       {
        "vi": "Bấm micro.",
        "en": "Press the mic."
       },
       {
        "vi": "Tải tệp lên.",
        "en": "Upload a file."
       },
       {
        "vi": "Đổi ngôn ngữ đích.",
        "en": "Change the target language."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giao diện mới chỉnh tốc độ trong Cài đặt.",
       "en": "The new interface sets speed in Settings."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 10 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bảng thuật ngữ bóng đá song ngữ",
    "en": "A bilingual football glossary"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: lập bảng 10 thuật ngữ bóng đá Anh – Việt, dùng Google Dịch để nghe phát âm, đối chiếu nghĩa với nguồn tin cậy.",
       "en": "At home: build a 10-term English–Vietnamese football glossary, use Google Translate for pronunciation and check meanings against reliable sources."
      },
      {
       "vi": "Tìm một video hoặc bài giảng số về luật bóng đá hoặc Tin học 10 trong kho học liệu mở.",
       "en": "Find a video or digital lesson on football laws or Tin học 10 in an open library."
      },
      {
       "vi": "Dịch thử một ảnh biển báo sân vận động bằng nút Hình ảnh.",
       "en": "Translate a photo of a stadium sign with the Images button."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi nào không nên tin hoàn toàn vào phần mềm dịch?",
      "en": "Discuss: when shouldn't you fully trust translation software?"
     }
    }
   ],
   "giang": [
    [
     "Machines help; people check.",
     "Máy hỗ trợ, người kiểm tra."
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
        "resource",
        "tài nguyên"
       ],
       [
        "translate",
        "dịch"
       ],
       [
        "source language",
        "ngôn ngữ nguồn"
       ],
       [
        "target language",
        "ngôn ngữ đích"
       ],
       [
        "voice input",
        "nhập bằng giọng nói"
       ],
       [
        "open learning resource",
        "học liệu mở"
       ],
       [
        "download",
        "tải về"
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
       "vi": "Kể ba cách nhập văn bản vào Google Dịch.",
       "en": "Name three ways to enter text in Google Translate."
      },
      {
       "vi": "Học liệu mở là gì?",
       "en": "What are open learning resources?"
      },
      {
       "vi": "Dịch offside sang tiếng Việt.",
       "en": "Translate offside into Vietnamese."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: gõ trực tiếp, giọng nói, tải tài liệu. Câu 3: việt vị.",
      "en": "Answer to question 1: typing, voice, document upload. Question 3: việt vị."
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
      "vi": "Bài sau: ứng xử trên môi trường số, tôn trọng bản quyền. Về nhà lập bảng thuật ngữ bóng đá và làm đề tự luyện.",
      "en": "Next lesson: digital conduct and copyright. At home, build the football glossary and do the practice test."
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
