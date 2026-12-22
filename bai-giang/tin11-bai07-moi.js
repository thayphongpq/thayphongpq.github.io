/* Bài giảng song ngữ – Bài 7. Thực hành tìm kiếm thông tin trên Internet – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai07.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: tìm bằng từ khoá gõ, bằng tiếng nói (biểu tượng micro, cần cho phép micro); chọn dạng kết quả (tin tức, hình ảnh, video); thêm filetype:pdf để tìm tệp PDF; đặt cụm từ trong dấu nháy kép để thu hẹp, kết quả chính xác hơn.
   Bài cũ tin11-bai07 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai07-moi",
 "tomTat": "../tin-hoc/tin11-bai07.html",
 "tieuDe": {
  "vi": "Bài 7. Thực hành tìm kiếm thông tin trên Internet (khung Góc Lý Tin)",
  "en": "Lesson 7. Practice: searching for information on the Internet (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet, micro.",
     "en": "Computers or phones with Internet and a microphone."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 7 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các nhãn tiếng Anh của máy tìm kiếm (All, News, Images, Videos). Lớp khá: Mức 3 – học sinh tìm kiếm bằng tiếng nói với từ khoá tiếng Anh và báo cáo bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 7 in English. New classes: Level 1 – only the word list and the search engine's English labels (All, News, Images, Videos). Stronger classes: Level 3 – Ss do voice searches with English keywords and report in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 7 và trang trợ giúp tìm kiếm của Google; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "search engine",
     "am": "/ˈsɜːtʃ endʒɪn/",
     "nghia": "máy tìm kiếm",
     "cau": "Google and Bing are popular search engines."
    },
    {
     "tu": "keyword",
     "am": "/ˈkiːwɜːd/",
     "nghia": "từ khoá",
     "cau": "Choose short keywords that match what you need."
    },
    {
     "tu": "voice search",
     "am": "/ˈvɔɪs sɜːtʃ/",
     "nghia": "tìm kiếm bằng tiếng nói",
     "cau": "Click the microphone icon to start a voice search."
    },
    {
     "tu": "search result",
     "am": "/ˈsɜːtʃ rɪˌzʌlt/",
     "nghia": "kết quả tìm kiếm",
     "cau": "Click Images to see only picture results."
    },
    {
     "tu": "file type",
     "am": "/ˈfaɪl taɪp/",
     "nghia": "dạng tệp",
     "cau": "Add filetype:pdf to find PDF documents."
    },
    {
     "tu": "quotation marks",
     "am": "/kwəʊˈteɪʃn mɑːks/",
     "nghia": "dấu nháy kép",
     "cau": "Put the school's name in quotation marks."
    },
    {
     "tu": "narrow down",
     "am": "/ˈnærəʊ daʊn/",
     "nghia": "thu hẹp",
     "cau": "Quotation marks narrow down the search."
    },
    {
     "tu": "reliable",
     "am": "/rɪˈlaɪəbl/",
     "nghia": "đáng tin cậy",
     "cau": "Check whether the website is reliable."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách tìm",
       "en": "Describing how to search"
      },
      "mau": [
       "I typed the keywords and pressed Enter.",
       "I added filetype:pdf to get only PDF files."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh máy tìm kiếm",
       "en": "Comparing search engines"
      },
      "mau": [
       "Both Google and Bing support voice search.",
       "Engine A gives more news results than engine B."
      ]
     },
     {
      "chucNang": {
       "vi": "Đánh giá nguồn tin",
       "en": "Evaluating sources"
      },
      "mau": [
       "This information comes from an official website, so it is reliable.",
       "I am not sure this is true, so I will check another source."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi tìm bằng tiếng nói với từ khoá tiếng Anh, khi điền bảng so sánh máy tìm kiếm, khi đọc câu truy vấn do chương trình tạo và khi đánh giá nguồn.",
     "en": "Ss speak and write English when they do voice searches with English keywords, fill in the comparison table, read the query built by the program and evaluate sources."
    }
   },
   "c4": {
    "content": {
     "vi": "Tìm kiếm bằng từ khoá và tiếng nói; chọn dạng kết quả; filetype:pdf; dấu nháy kép; xây dựng từ khoá; so sánh máy tìm kiếm.",
     "en": "Searching with keywords and voice; choosing result types; filetype:pdf; quotation marks; building keywords; comparing search engines."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả cách tìm, so sánh và đánh giá nguồn.",
     "en": "Use the frames in b) to describe searches, compare engines and evaluate sources."
    },
    "cognition": {
     "vi": "Chọn tiêu chí phù hợp với mục đích tìm; so sánh và rút ra kết luận về các máy tìm kiếm; đánh giá độ tin cậy.",
     "en": "Choose criteria that suit the purpose; compare and draw conclusions about search engines; judge reliability."
    },
    "culture": {
     "vi": "Ghi nguồn khi dùng thông tin; kiểm tra chéo trước khi tin và chia sẻ; dùng tìm kiếm để định hướng nghề nghiệp.",
     "en": "Cite sources; cross-check before believing and sharing; use search to explore future careers."
    }
   },
   "phieu": {
    "tomTat": [
     "Open a browser, go to a search engine, type the keywords and press Enter; if the results are not good, try other keywords.",
     "For a voice search, click the microphone icon, say the keywords and check the words that appear in the search box.",
     "Choose a result type (News, Images, Videos), add filetype:pdf to find PDF files, and put a phrase in quotation marks to narrow down the search.",
     "Different search engines have different features; always check that information comes from a reliable source."
    ],
    "viDu": {
     "de": "Find the official 2027 admission notice of Hanoi University of Pharmacy as a PDF file.",
     "buoc": [
      "Step 1 – Put the school's name in quotation marks: \"đại học Dược Hà Nội\".",
      "Step 2 – Add the other keywords and the file type: tuyển sinh 2027 \"đại học Dược Hà Nội\" filetype:pdf.",
      "Step 3 – Press Enter and open a result from the school's official website."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which operator finds only PDF files?",
      "chon": [
       "site:pdf",
       "filetype:pdf",
       "+pdf",
       "\"pdf\""
      ],
      "dung": 1,
      "dap": "B. filetype:pdf."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "keyword",
        "từ khoá"
       ],
       [
        "search engine",
        "máy tìm kiếm"
       ],
       [
        "quotation marks",
        "dấu nháy kép"
       ],
       [
        "reliable",
        "đáng tin cậy"
       ]
      ],
      "dap": "1 – từ khoá; 2 – máy tìm kiếm; 3 – dấu nháy kép; 4 – đáng tin cậy."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "All information in the world can be found on the Internet.",
        "dung": false
       },
       {
        "en": "A voice search needs a microphone.",
        "dung": true
       },
       {
        "en": "You should write filetype: pdf with a space after the colon.",
        "dung": false
       },
       {
        "en": "Quotation marks make the results more accurate.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "Write a search query to find PowerPoint files about the solar system.",
      "dap": "solar system filetype:pptx (or hệ Mặt Trời filetype:pptx)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why two people searching for the same thing can get different quality results.",
      "dap": "One person may choose better keywords and use criteria such as result types, filetype and quotation marks."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 7, tr.36–38."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tìm kiếm được bằng từ khoá gõ từ bàn phím và bằng tiếng nói trên PC và thiết bị thông minh.",
      "en": "Searches with typed keywords and with voice on a PC and a smart device."
     },
     {
      "vi": "Xác lập được tiêu chí: dạng kết quả, filetype:pdf, dấu nháy kép.",
      "en": "Sets criteria: result type, filetype:pdf, quotation marks."
     },
     {
      "vi": "So sánh được ít nhất hai máy tìm kiếm theo bảng.",
      "en": "Compares at least two search engines using the table."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Mô tả được thao tác tìm kiếm ở thì quá khứ.",
      "en": "Describes searches in the past tense."
     },
     {
      "vi": "So sánh được bằng “Both … and …”, “more … than …”.",
      "en": "Compares with “Both … and …” and “more … than …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu truy vấn tìm tệp PDF về một chủ đề em chọn.",
      "en": "Write a query to find a PDF file on a topic of your choice."
     },
     {
      "vi": "Viết một câu tiếng Anh nêu cách kiểm tra thông tin tìm được.",
      "en": "Write one English sentence about how to check information you found."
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
     "vi": "Trang tin-hoc/tin11-bai07.html.",
     "en": "Page tin-hoc/tin11-bai07.html."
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
     "vi": "Kiến thức: tìm kiếm thông tin trên Internet",
     "en": "Explain: searching the Internet"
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
    "vi": "Bài 7. Thực hành tìm kiếm thông tin trên Internet",
    "en": "Lesson 7. Practice: searching for information on the Internet"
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
      "vi": "Ban tổ chức cần tìm điều lệ giải bóng đá học sinh dạng tệp PDF và luật bóng đá mới nhất → làm theo trang tự học: tìm bằng từ khoá, bằng tiếng nói, chọn dạng kết quả, filetype:pdf, đặt cụm từ trong dấu nháy kép → so sánh độ chính xác kết quả → phản biện câu trả lời của AI rằng dấu nháy kép làm kết quả rộng hơn",
      "en": "Organisers need the student tournament rules as a PDF and the latest football laws → follow the self-study page: keyword and voice search, result types, filetype:pdf, quoted phrases → compare how precise the results are → question an AI saying quotes widen results"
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
     "Good morning, class. The Internet holds the rules of every tournament, but only good searchers find them fast. Today we practise searching like professionals.",
     "Chào cả lớp. Internet có điều lệ của mọi giải đấu, nhưng chỉ người biết tìm mới tìm nhanh. Hôm nay ta luyện tìm kiếm như người chuyên nghiệp."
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
     "search engine",
     "/ˈsɜːtʃ endʒɪn/",
     "máy tìm kiếm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai07.html. Thực hành trên máy tính hoặc điện thoại có Internet; Nhiệm vụ 2 cần micro. Trang ghi: ví dụ SGK có năm 2022, nên thay bằng năm hiện tại; cú pháp filetype theo trang trợ giúp của Google (kiểm 08/12/2026). Bài cũ (tin11-bai07) vẫn giữ để so sánh."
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
       "vi": "**Sử dụng** máy tìm kiếm trên máy tính và thiết bị thông minh bằng từ khoá gõ hoặc tiếng nói.",
       "en": "**Use** a search engine on computers and smart devices by typing or by voice."
      },
      {
       "vi": "**Xác lập** các lựa chọn theo tiêu chí (dạng kết quả, filetype, dấu nháy kép) để tìm hiệu quả hơn.",
       "en": "**Set** criteria (result type, filetype, quotes) to search more effectively."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** tác dụng của từng tiêu chí.",
       "en": "**Explain in Vietnamese and in English** what each criterion does."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai tác dụng của dấu nháy kép.",
       "en": "**Judge an AI answer**: spot a wrong idea about quotes."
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
         "vi": "Kiến thức song ngữ: tìm kiếm thông tin trên Internet",
         "en": "Key ideas in two languages: searching the Internet"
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
         "vi": "Tìm kiếm hiệu quả bằng từ khoá, tiếng nói, tiêu chí; đánh giá độ tin cậy và ghi nguồn.",
         "en": "Search effectively with keywords, voice and criteria; judge reliability and cite sources."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhận biết phần tóm tắt do AI tạo trên trang kết quả và kiểm tra lại bằng nguồn gốc.",
         "en": "Recognise AI-generated overviews on result pages and check them against original sources."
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
         "vi": "search engine",
         "en": "search engine"
        },
        {
         "vi": "/ˈsɜːtʃ endʒɪn/",
         "en": "/ˈsɜːtʃ endʒɪn/"
        },
        {
         "vi": "máy tìm kiếm",
         "en": "máy tìm kiếm"
        }
       ],
       [
        {
         "vi": "keyword",
         "en": "keyword"
        },
        {
         "vi": "/ˈkiːwɜːd/",
         "en": "/ˈkiːwɜːd/"
        },
        {
         "vi": "từ khoá",
         "en": "từ khoá"
        }
       ],
       [
        {
         "vi": "voice search",
         "en": "voice search"
        },
        {
         "vi": "/ˈvɔɪs sɜːtʃ/",
         "en": "/ˈvɔɪs sɜːtʃ/"
        },
        {
         "vi": "tìm kiếm bằng tiếng nói",
         "en": "tìm kiếm bằng tiếng nói"
        }
       ],
       [
        {
         "vi": "search result",
         "en": "search result"
        },
        {
         "vi": "/ˈsɜːtʃ rɪˌzʌlt/",
         "en": "/ˈsɜːtʃ rɪˌzʌlt/"
        },
        {
         "vi": "kết quả tìm kiếm",
         "en": "kết quả tìm kiếm"
        }
       ],
       [
        {
         "vi": "file type",
         "en": "file type"
        },
        {
         "vi": "/ˈfaɪl taɪp/",
         "en": "/ˈfaɪl taɪp/"
        },
        {
         "vi": "dạng tệp",
         "en": "dạng tệp"
        }
       ],
       [
        {
         "vi": "quotation marks",
         "en": "quotation marks"
        },
        {
         "vi": "/kwəʊˈteɪʃn mɑːks/",
         "en": "/kwəʊˈteɪʃn mɑːks/"
        },
        {
         "vi": "dấu nháy kép",
         "en": "dấu nháy kép"
        }
       ],
       [
        {
         "vi": "narrow down",
         "en": "narrow down"
        },
        {
         "vi": "/ˈnærəʊ daʊn/",
         "en": "/ˈnærəʊ daʊn/"
        },
        {
         "vi": "thu hẹp",
         "en": "thu hẹp"
        }
       ],
       [
        {
         "vi": "reliable",
         "en": "reliable"
        },
        {
         "vi": "/rɪˈlaɪəbl/",
         "en": "/rɪˈlaɪəbl/"
        },
        {
         "vi": "đáng tin cậy",
         "en": "đáng tin cậy"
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
     "search engine",
     "/ˈsɜːtʃ endʒɪn/",
     "máy tìm kiếm"
    ],
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "voice search",
     "/ˈvɔɪs sɜːtʃ/",
     "tìm kiếm bằng tiếng nói"
    ],
    [
     "search result",
     "/ˈsɜːtʃ rɪˌzʌlt/",
     "kết quả tìm kiếm"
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
    "vi": "Tình huống: tìm điều lệ giải đấu",
    "en": "Problem: finding the tournament rules"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ban tổ chức giải bóng đá học sinh cần bản điều lệ chính thức dạng PDF của năm nay, không phải bài báo hay bài đăng mạng xã hội. Gõ “điều lệ giải bóng đá học sinh” ra rất nhiều kết quả lẫn lộn.",
      "en": "Organisers need this year's official student football rules as a PDF, not news articles or social posts. Typing “điều lệ giải bóng đá học sinh” gives many mixed results."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn tìm bằng tiếng nói, em nháy vào đâu?",
       "en": "Where do you click to search by voice?"
      },
      "chon": [
       {
        "vi": "Biểu tượng micro cạnh ô tìm kiếm.",
        "en": "The microphone icon by the search box."
       },
       {
        "vi": "Nút Hình ảnh.",
        "en": "The Images tab."
       },
       {
        "vi": "Thanh địa chỉ.",
        "en": "The address bar."
       },
       {
        "vi": "Nút Tải xuống.",
        "en": "The Download button."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lần đầu, máy hỏi cho phép dùng micro.",
       "en": "The first time, the device asks to allow the microphone."
      }
     }
    }
   ],
   "giang": [
    [
     "Good keywords save time.",
     "Từ khoá tốt tiết kiệm thời gian."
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
      "vi": "Thêm gì vào từ khoá để chỉ nhận kết quả là tệp PDF?",
      "en": "What do you add to get only PDF files?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. filetype:pdf",
       "en": "A. filetype:pdf"
      },
      {
       "vi": "B. #pdf",
       "en": "B. #pdf"
      },
      {
       "vi": "C. www.pdf",
       "en": "C. www.pdf"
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
       "vi": "Thực hành tìm kiếm thông tin trên Internet – trang tự học Tin 11 Bài 7",
       "en": "Searching the Internet – Tin 11 Lesson 7 self-study page"
      },
      "url": "../tin-hoc/tin11-bai07.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu Nhiệm vụ 1 (từ khoá), Nhiệm vụ 2 (tiếng nói), Nhiệm vụ 3 (filetype:pdf, dấu nháy kép, bảng tiêu chí).",
      "ds": [
       {
        "vi": "Nhiệm vụ 1: gõ “điều lệ giải bóng đá học sinh” và năm hiện tại; ghi số kết quả phù hợp ở trang đầu.",
        "en": "Task 1: type “điều lệ giải bóng đá học sinh” plus this year; count the useful results on page one."
       },
       {
        "vi": "Nhiệm vụ 2: nháy micro, đọc từ khoá “luật bóng đá mới nhất”; kiểm tra từ khoá tự điền có đúng không.",
        "en": "Task 2: click the mic and say “luật bóng đá mới nhất”; check the filled-in keywords."
       },
       {
        "vi": "Nhiệm vụ 3: thêm filetype:pdf; đặt tên giải hoặc tên đơn vị tổ chức trong dấu nháy kép; so sánh kết quả.",
        "en": "Task 3: add filetype:pdf; put the tournament or organiser name in quotes; compare results."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one thing at a time and compare.",
     "Mỗi lần đổi một yếu tố rồi so sánh."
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
        "vi": "Cách tìm",
        "en": "Search"
       },
       {
        "vi": "Kết quả",
        "en": "Results"
       }
      ],
      "hang": [
       [
        {
         "vi": "Từ khoá gõ thường",
         "en": "Plain keywords"
        },
        {
         "vi": "nhiều, lẫn bài báo, bài đăng",
         "en": "many, mixed with articles and posts"
        }
       ],
       [
        {
         "vi": "Thêm filetype:pdf",
         "en": "Add filetype:pdf"
        },
        {
         "vi": "chỉ còn tệp PDF",
         "en": "PDF files only"
        }
       ],
       [
        {
         "vi": "Thêm cụm từ trong dấu nháy kép",
         "en": "Add a quoted phrase"
        },
        {
         "vi": "ít hơn, sát hơn",
         "en": "fewer, more precise"
        }
       ],
       [
        {
         "vi": "Tìm bằng tiếng nói",
         "en": "Voice search"
        },
        {
         "vi": "nhanh, cần kiểm tra từ khoá tự điền",
         "en": "fast; check the keywords"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Narrow the search step by step.",
     "Thu hẹp tìm kiếm từng bước."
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
    "vi": "Tiêu chí tìm kiếm và độ chính xác",
    "en": "Criteria and precision"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí",
        "en": "Criterion"
       },
       {
        "vi": "Cách làm",
        "en": "How"
       },
       {
        "vi": "Tác dụng",
        "en": "Effect"
       }
      ],
      "hang": [
       [
        {
         "vi": "Dạng kết quả",
         "en": "Result type"
        },
        {
         "vi": "chọn Tin tức, Hình ảnh, Video",
         "en": "choose News, Images, Videos"
        },
        {
         "vi": "chỉ hiện dạng cần tìm",
         "en": "shows only that type"
        }
       ],
       [
        {
         "vi": "Dạng tệp",
         "en": "File type"
        },
        {
         "vi": "thêm filetype:pdf",
         "en": "add filetype:pdf"
        },
        {
         "vi": "chỉ hiện tệp PDF",
         "en": "PDF files only"
        }
       ],
       [
        {
         "vi": "Cụm từ chính xác",
         "en": "Exact phrase"
        },
        {
         "vi": "đặt trong dấu nháy kép",
         "en": "put in double quotes"
        },
        {
         "vi": "thu hẹp, chính xác hơn",
         "en": "narrower, more precise"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Không phải mọi thông tin đều có trên Internet (thông tin cá nhân, bí mật, tài liệu chưa số hoá). Kết quả tìm được vẫn cần kiểm tra nguồn.",
      "en": "Not everything is online (personal, secret or undigitised information). Results still need source checks."
     }
    }
   ],
   "giang": [
    [
     "Quotes narrow; filetype filters.",
     "Dấu nháy kép thu hẹp, filetype lọc dạng tệp."
    ]
   ],
   "meo": "Năng lực số: tìm kiếm, đánh giá thông tin."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tìm kiếm hiệu quả",
    "en": "Searching effectively"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dùng máy tìm kiếm bằng từ khoá gõ từ bàn phím hoặc bằng tiếng nói (biểu tượng micro); kiểm tra từ khoá rồi đọc kết quả, chưa ưng thì đổi từ khoá.",
       "en": "Search by typing or by voice (the mic icon); check the keywords, read the results and change keywords if needed."
      },
      {
       "vi": "Tiêu chí nâng cao hiệu quả: chọn dạng kết quả (tin tức, hình ảnh, video); thêm filetype:pdf; đặt cụm từ trong dấu nháy kép.",
       "en": "Criteria for better results: result type (news, images, videos); filetype:pdf; quoted phrases."
      },
      {
       "vi": "Từ khoá ngắn gọn, đặc trưng, có tên riêng, năm, địa danh giúp tìm chính xác hơn.",
       "en": "Short, specific keywords with names, years and places give more precise results."
      }
     ]
    }
   ],
   "giang": [
    [
     "Search smart, then check the source.",
     "Tìm thông minh, rồi kiểm tra nguồn."
    ]
   ],
   "lenh": [
    [
     "Say keyword and search engine in English.",
     "Nói từ khoá, máy tìm kiếm bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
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
    "vi": "Ví dụ: từ khoá tốt cho CLB",
    "en": "Example: good keywords for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tìm video kĩ thuật sút phạt: chọn tab Video, từ khoá “kĩ thuật sút phạt cho học sinh”.",
       "en": "Free-kick technique videos: Videos tab, keywords “kĩ thuật sút phạt cho học sinh”."
      },
      {
       "vi": "Tìm điều lệ: tên giải trong dấu nháy kép, năm hiện tại, filetype:pdf.",
       "en": "The rules: tournament name in quotes, this year, filetype:pdf."
      },
      {
       "vi": "Tìm tin kết quả trận: chọn tab Tin tức.",
       "en": "Match results: the News tab."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Pick the tab that matches what you need.",
     "Chọn thẻ hợp với điều cần tìm."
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
      "vi": "Câu hỏi: tìm đúng điều lệ của một giải cụ thể thế nào? Chatbot trả lời: Đặt tên giải trong dấu nháy kép sẽ làm kết quả rộng hơn, ra nhiều giải khác nữa, nên đừng dùng.",
      "en": "Question: how do I find one specific tournament's rules? The chatbot says: Quoting the tournament name widens the results to other tournaments, so don't."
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
        "vi": "Đặt cụm từ trong dấu nháy kép giúp thu hẹp phạm vi, kết quả chính xác hơn.",
        "en": "Quoting a phrase narrows the search and gives more precise results."
       },
       {
        "vi": "Đúng, dấu nháy kép mở rộng kết quả.",
        "en": "It's right; quotes widen results."
       },
       {
        "vi": "Sai vì máy tìm kiếm không đọc dấu nháy.",
        "en": "Wrong because engines ignore quotes."
       },
       {
        "vi": "Sai vì phải tìm bằng tiếng nói.",
        "en": "Wrong because only voice search works."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu gợi ý ở Nhiệm vụ 3 trên trang tự học.",
       "en": "Check the tip in Task 3 on the self-study page."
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
       "vi": "Muốn chỉ thấy ảnh cầu thủ, em chọn gì?",
       "en": "To see only player photos, what do you choose?"
      },
      "chon": [
       {
        "vi": "Dạng kết quả Hình ảnh.",
        "en": "The Images result type."
       },
       {
        "vi": "filetype:pdf.",
        "en": "filetype:pdf."
       },
       {
        "vi": "Tab Tin tức.",
        "en": "The News tab."
       },
       {
        "vi": "Dấu nháy kép.",
        "en": "Quotes."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi dạng kết quả hiện một loại nội dung.",
       "en": "Each result type shows one kind of content."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 7 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 7 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bộ từ khoá cho ban tổ chức",
    "en": "A keyword guide for organisers"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Soạn ba câu từ khoá tối ưu: điều lệ giải (PDF), video kĩ thuật, tin kết quả.",
       "en": "Write three optimised searches: rules (PDF), technique videos, result news."
      },
      {
       "vi": "Thử tìm bằng tiếng nói trên điện thoại, ghi lần nào máy nghe sai.",
       "en": "Try voice search on a phone and note any mishearing."
      },
      {
       "vi": "Viết hướng dẫn ngắn bằng tiếng Anh về filetype và dấu nháy kép.",
       "en": "Write a short English guide to filetype and quotes."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không phải mọi thông tin đều tìm được trên Internet?",
      "en": "Discuss: why can't everything be found online?"
     }
    }
   ],
   "giang": [
    [
     "Share your best searches.",
     "Chia sẻ cách tìm hiệu quả."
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
        "search engine",
        "máy tìm kiếm"
       ],
       [
        "keyword",
        "từ khoá"
       ],
       [
        "voice search",
        "tìm kiếm bằng tiếng nói"
       ],
       [
        "search result",
        "kết quả tìm kiếm"
       ],
       [
        "file type",
        "dạng tệp"
       ],
       [
        "quotation marks",
        "dấu nháy kép"
       ],
       [
        "narrow down",
        "thu hẹp"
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
       "vi": "Kể hai cách nhập từ khoá tìm kiếm.",
       "en": "Name two ways to enter a search."
      },
      {
       "vi": "filetype:pdf có tác dụng gì?",
       "en": "What does filetype:pdf do?"
      },
      {
       "vi": "Dấu nháy kép có tác dụng gì?",
       "en": "What do quotes do?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: chỉ hiện tệp PDF. Câu 3: thu hẹp, tìm đúng cụm từ.",
      "en": "Answer to question 2: shows only PDFs. Question 3: narrows to the exact phrase."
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
      "vi": "Bài sau: thực hành nâng cao sử dụng thư điện tử và mạng xã hội. Về nhà hoàn thành bộ từ khoá và làm đề tự luyện.",
      "en": "Next lesson: advanced email and social media. At home, finish the keyword guide and do the practice test."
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
