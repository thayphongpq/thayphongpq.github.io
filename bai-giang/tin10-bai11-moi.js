/* Bài giảng song ngữ – Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai11.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang (đối chiếu SGK và mục Cập nhật): chia sẻ lại thông tin sai sự thật, bịa đặt cũng bị xử phạt; tin thật chưa chắc được phép đăng (thông tin cá nhân người khác khi chưa được phép, cảnh chém giết…); chia sẻ tác phẩm khi chưa được chủ thể quyền đồng ý là vi phạm. Quyền tác giả gồm quyền nhân thân và quyền tài sản.
   Bài cũ tin10-bai11 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai11-moi",
 "tieuDe": {
  "vi": "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền (khung Góc Lý Tin)",
  "en": "Lesson 11. Behaviour in the digital environment. Respecting copyright (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; phiếu tình huống trang cổ động viên in sẵn.",
     "en": "Computers or phones with Internet; printed fan page scenario cards."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, thảo luận “legal or not?” bằng tiếng Anh và Worksheet 11. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “It is (not) allowed …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, English “legal or not?” discussions and Worksheet 11. Beginner classes: Level 1 – only the word list and the frame “It is (not) allowed …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "digital environment",
     "am": "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
     "nghia": "môi trường số",
     "cau": "We should behave politely in the digital environment."
    },
    {
     "tu": "behaviour",
     "am": "/bɪˈheɪvjə(r)/",
     "nghia": "cách ứng xử",
     "cau": "Bad behaviour online can hurt other people."
    },
    {
     "tu": "illegal",
     "am": "/ɪˈliːɡl/",
     "nghia": "vi phạm pháp luật",
     "cau": "Spreading false information is illegal."
    },
    {
     "tu": "unethical",
     "am": "/ʌnˈeθɪkl/",
     "nghia": "trái đạo đức",
     "cau": "Laughing at someone online is unethical."
    },
    {
     "tu": "fake news",
     "am": "/feɪk njuːz/",
     "nghia": "tin giả",
     "cau": "Check the source before you share – it may be fake news."
    },
    {
     "tu": "netiquette",
     "am": "/ˈnetɪket/",
     "nghia": "phép lịch sự trên mạng",
     "cau": "Good netiquette means being kind and polite online."
    },
    {
     "tu": "copyright",
     "am": "/ˈkɒpiraɪt/",
     "nghia": "quyền tác giả, bản quyền",
     "cau": "This song is protected by copyright."
    },
    {
     "tu": "infringement",
     "am": "/ɪnˈfrɪndʒmənt/",
     "nghia": "sự vi phạm",
     "cau": "Using cracked software is copyright infringement."
    },
    {
     "tu": "licence",
     "am": "/ˈlaɪsns/",
     "nghia": "giấy phép",
     "cau": "Read the licence before you use a picture."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu điều được/không được làm",
       "en": "Saying what is allowed"
      },
      "mau": [
       "It is illegal to post false information.",
       "You are not allowed to share other people's secrets."
      ]
     },
     {
      "chucNang": {
       "vi": "Bày tỏ ý kiến",
       "en": "Giving opinions"
      },
      "mau": [
       "I agree / disagree because …",
       "In my opinion, this is unethical."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên bảo",
       "en": "Giving advice"
      },
      "mau": [
       "You should check the source before sharing.",
       "You should give credit to the author."
      ]
     },
     {
      "chucNang": {
       "vi": "Trích dẫn luật",
       "en": "Quoting a law"
      },
      "mau": [
       "According to Article 8 of the Cybersecurity Law, …",
       "Decree 15 says the fine is …"
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi xếp hành vi vào nhóm “illegal / unethical”, khi tranh luận ba ý kiến về đăng bài và khi luyện nói về phép lịch sự trên mạng.",
     "en": "Students use English when they sort behaviours into “illegal / unethical”, debate three opinions about posting and practise talking about netiquette."
    }
   },
   "c4": {
    "content": {
     "vi": "Hành vi xấu trên mạng; văn bản pháp luật về môi trường số; chia sẻ thông tin an toàn; quyền tác giả, bản quyền và vi phạm bản quyền; AI và bản quyền.",
     "en": "Bad behaviour online; laws on the digital environment; sharing information safely; authors' rights, copyright and infringement; AI and copyright."
    },
    "communication": {
     "vi": "Nêu điều được/không được làm, bày tỏ ý kiến, khuyên bảo, trích dẫn luật.",
     "en": "Say what is allowed, give opinions, give advice, quote laws."
    },
    "cognition": {
     "vi": "Phân loại hành vi phạm luật/trái đạo đức; đánh giá hậu quả của chia sẻ thông tin.",
     "en": "Classify illegal and unethical acts; judge the consequences of sharing."
    },
    "culture": {
     "vi": "Ứng xử văn minh, tôn trọng bản quyền; ghi nguồn; dùng phần mềm có giấy phép hoặc mã nguồn mở.",
     "en": "Behave politely, respect copyright, cite sources, use licensed or open-source software."
    }
   },
   "phieu": {
    "tomTat": [
     "Bad behaviour online includes spam, cyberbullying, scams, insulting others and posting other people's information without permission. Some acts are illegal, others are unethical.",
     "Vietnam has laws for the digital environment: the IT Law, the Cybersecurity Law, Decree 15/2020/ND-CP (fines) and the Code of Conduct on social networks (2021).",
     "Before sharing: check the source, think about the consequences, do not spread fake news.",
     "Authors have moral rights and economic rights. Using cracked software or re-uploading others' work without permission is copyright infringement.",
     "Cite your sources, follow licences (e.g. Creative Commons) and use AI honestly and responsibly."
    ],
    "viDu": {
     "de": "A friend shares a shocking post: “A new disease is spreading in our town!” with no source. What should you do?",
     "buoc": [
      "Step 1 – Check: Who posted it? Is there an official source (Ministry of Health, government websites)?",
      "Step 2 – If there is no official source, do not share it – it may be fake news and sharing it can be illegal.",
      "Step 3 – Tell your friend politely: “Let's wait for official news before sharing.”"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which act is copyright infringement?",
      "chon": [
       "Using open-source software",
       "Citing the author of a picture",
       "Selling copies of a pirated game",
       "Reading a free e-book"
      ],
      "dung": 2,
      "dap": "C. Selling copies of a pirated game."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "illegal",
        "vi phạm pháp luật"
       ],
       [
        "unethical",
        "trái đạo đức"
       ],
       [
        "fake news",
        "tin giả"
       ],
       [
        "licence",
        "giấy phép"
       ]
      ],
      "dap": "1 – vi phạm pháp luật; 2 – trái đạo đức; 3 – tin giả; 4 – giấy phép."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Posting false information can be fined under Decree 15/2020.",
        "dung": true
       },
       {
        "en": "Sharing a post is never your fault – only the writer is responsible.",
        "dung": false
       },
       {
        "en": "Moral rights include the right to have your name on your work.",
        "dung": true
       },
       {
        "en": "Any picture on the Internet is free to use.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: You should ______ the source before sharing, and give ______ to the author.",
      "dap": "check; credit."
     },
     {
      "loai": "giaiThich",
      "de": "Your classmate uses cracked Office software. What would you tell him or her? Write two English sentences.",
      "dap": "Example: Using cracked software is copyright infringement and it may contain malware. You should use licensed software or free open-source software like LibreOffice."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 11 (Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhận biết được hành vi vi phạm pháp luật, trái đạo đức trên mạng.",
      "en": "Recognises illegal and unethical behaviour online."
     },
     {
      "vi": "Nêu được một số quy định pháp luật về môi trường số và chia sẻ thông tin.",
      "en": "Names some legal rules about the digital environment and sharing information."
     },
     {
      "vi": "Phân biệt quyền nhân thân, quyền tài sản; nhận biết vi phạm bản quyền.",
      "en": "Tells moral and economic rights apart; recognises copyright infringement."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: illegal, unethical, fake news, copyright, infringement.",
      "en": "Uses the key words correctly: illegal, unethical, fake news, copyright, infringement."
     },
     {
      "vi": "Nói được ý kiến với “I agree / disagree because …” và lời khuyên với should.",
      "en": "Gives opinions with “I agree / disagree because …” and advice with should."
     }
    ],
    "exit": [
     {
      "vi": "Viết một quy tắc ứng xử trên mạng bằng tiếng Anh.",
      "en": "Write one rule for online behaviour in English."
     },
     {
      "vi": "Nêu một ví dụ vi phạm bản quyền.",
      "en": "Give one example of copyright infringement."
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
     "vi": "Đặt tình huống trang cổ động viên; dự đoán hành vi nào vi phạm.",
     "en": "Set the fan page problem; predict which behaviour is a breach."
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
     "vi": "Đọc mục 1, 2 trên trang tự học; xếp sáu hành vi vào ba nhóm.",
     "en": "Read sections 1 and 2 on the self-study page; sort six behaviours into three groups."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai11.html; bảng xếp loại.",
     "en": "Page tin-hoc/tin10-bai11.html; sorting table."
    },
    "sanPham": {
     "vi": "Bảng xếp loại.",
     "en": "A sorting table."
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
     "vi": "Rút ra các nguyên tắc trước khi đăng và chia sẻ tin.",
     "en": "Draw rules to follow before posting and sharing."
    },
    "noiDung": {
     "vi": "Bảng xếp loại, mục nguyên tắc trên trang.",
     "en": "Sorting table, rules section on the page."
    },
    "sanPham": {
     "vi": "Danh sách nguyên tắc.",
     "en": "A list of rules."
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
     "vi": "Kiến thức: ứng xử và pháp luật trên môi trường số",
     "en": "Explain: conduct and law online"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu quy định đưa tin, quyền tác giả (nhân thân, tài sản), lưu ý văn bản đã cập nhật.",
     "en": "State posting rules and copyright (moral and economic rights), noting updated laws."
    },
    "noiDung": {
     "vi": "Văn bản pháp luật, quyền tác giả.",
     "en": "Laws and copyright."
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
     "vi": "Phản biện câu AI nói chia sẻ lại thì không vi phạm.",
     "en": "Question the AI saying resharing is never a breach."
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
     "vi": "Luyện tập xếp loại; soạn nội quy trang cổ động viên; củng cố từ vựng.",
     "en": "Practise sorting; write the fan page rules; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Nội quy, phiếu ra lớp.",
     "en": "Page rules and exit tickets."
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
    "vi": "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số",
    "en": "Topic 3. Ethics, law and culture in the digital environment"
   },
   "tieu": {
    "vi": "Bài 11. Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền",
    "en": "Lesson 11. Behaviour in the digital environment. Respecting copyright"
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
      "vi": "Trang cổ động viên của đội trường đăng tin chuyển nhượng chưa kiểm chứng và một đoạn video trận đấu cắt từ kênh truyền hình trả phí → đọc trang tự học, xếp các hành vi vào vi phạm pháp luật, đạo đức, văn hoá → rút ra nguyên tắc đưa tin và tôn trọng quyền tác giả → phản biện câu trả lời của AI rằng chỉ chia sẻ lại thì không vi phạm",
      "en": "The school team's fan page posts an unverified transfer rumour and a match clip cut from a pay-TV channel → read the self-study page and sort behaviours into legal, ethical and cultural breaches → draw rules for posting and respecting copyright → question an AI that says resharing is never a breach"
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
     "Good morning, class. A fan page can spread news to thousands of people in minutes. Today we ask: what may we post, what may we share, and whose work are we using?",
     "Chào cả lớp. Một trang cổ động viên có thể lan truyền tin tới hàng nghìn người trong vài phút. Hôm nay ta hỏi: được đăng gì, được chia sẻ gì, và ta đang dùng tác phẩm của ai?"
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
     "digital environment",
     "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
     "môi trường số"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin10-bai11.html (vấn đề đạo đức, pháp luật, văn hoá; văn bản pháp luật theo SGK kèm mục Cập nhật 08/12/2026 các văn bản hiện hành; quyền tác giả, bản quyền). Khi dạy, nêu tên luật theo SGK nhưng nhắc học sinh số điều, khoản nay đã đổi (xem mục Cập nhật trên trang). Bài cũ (tin10-bai11) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** những vấn đề đạo đức, pháp luật, văn hoá nảy sinh khi giao tiếp qua mạng.",
       "en": "**State** the ethical, legal and cultural issues that arise in online communication."
      },
      {
       "vi": "**Giải thích được** một số quy định về đưa tin lên mạng và tôn trọng quyền tác giả.",
       "en": "**Explain** some rules on posting online and respecting copyright."
      },
      {
       "vi": "**Phân biệt bằng tiếng Việt và tiếng Anh** vi phạm pháp luật, vi phạm đạo đức, ứng xử thiếu văn hoá.",
       "en": "**Distinguish in Vietnamese and in English** legal breaches, ethical breaches and uncivil behaviour."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện lập luận sai về chia sẻ lại tin.",
       "en": "**Judge an AI answer**: spot a wrong argument about resharing."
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
         "vi": "Tình huống trang cổ động viên; dự đoán",
         "en": "The fan page problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp loại hành vi",
         "en": "Read the self-study page and sort behaviours"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Rút ra nguyên tắc đưa tin",
         "en": "Draw posting rules"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy định pháp lí và quyền tác giả song ngữ",
         "en": "Legal rules and copyright in two languages"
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
         "vi": "digital environment",
         "en": "digital environment"
        },
        {
         "vi": "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
         "en": "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/"
        },
        {
         "vi": "môi trường số",
         "en": "môi trường số"
        }
       ],
       [
        {
         "vi": "behaviour",
         "en": "behaviour"
        },
        {
         "vi": "/bɪˈheɪvjə(r)/",
         "en": "/bɪˈheɪvjə(r)/"
        },
        {
         "vi": "cách ứng xử",
         "en": "cách ứng xử"
        }
       ],
       [
        {
         "vi": "illegal",
         "en": "illegal"
        },
        {
         "vi": "/ɪˈliːɡl/",
         "en": "/ɪˈliːɡl/"
        },
        {
         "vi": "vi phạm pháp luật",
         "en": "vi phạm pháp luật"
        }
       ],
       [
        {
         "vi": "unethical",
         "en": "unethical"
        },
        {
         "vi": "/ʌnˈeθɪkl/",
         "en": "/ʌnˈeθɪkl/"
        },
        {
         "vi": "trái đạo đức",
         "en": "trái đạo đức"
        }
       ],
       [
        {
         "vi": "fake news",
         "en": "fake news"
        },
        {
         "vi": "/feɪk njuːz/",
         "en": "/feɪk njuːz/"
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
       ],
       [
        {
         "vi": "copyright",
         "en": "copyright"
        },
        {
         "vi": "/ˈkɒpiraɪt/",
         "en": "/ˈkɒpiraɪt/"
        },
        {
         "vi": "quyền tác giả, bản quyền",
         "en": "quyền tác giả, bản quyền"
        }
       ],
       [
        {
         "vi": "infringement",
         "en": "infringement"
        },
        {
         "vi": "/ɪnˈfrɪndʒmənt/",
         "en": "/ɪnˈfrɪndʒmənt/"
        },
        {
         "vi": "sự vi phạm",
         "en": "sự vi phạm"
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
     "digital environment",
     "/ˈdɪdʒɪtl ɪnˈvaɪrənmənt/",
     "môi trường số"
    ],
    [
     "behaviour",
     "/bɪˈheɪvjə(r)/",
     "cách ứng xử"
    ],
    [
     "illegal",
     "/ɪˈliːɡl/",
     "vi phạm pháp luật"
    ],
    [
     "unethical",
     "/ʌnˈeθɪkl/",
     "trái đạo đức"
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
    "vi": "Tình huống: trang cổ động viên của đội trường",
    "en": "Problem: the school team's fan page"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trang cổ động viên vừa đăng ba bài: tin “thủ môn đội bạn bị bắt vì bán độ” chưa ai kiểm chứng; đoạn video bàn thắng cắt từ kênh truyền hình trả phí; và một bình luận chế giễu, gọi tên một cầu thủ đối phương.",
      "en": "The fan page has just posted three things: an unverified story that the rival goalkeeper was arrested for match-fixing; a goal clip cut from a pay-TV channel; and a comment mocking a named rival player."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bài nào có thể vi phạm quyền tác giả?",
       "en": "Which post may breach copyright?"
      },
      "chon": [
       {
        "vi": "Đoạn video cắt từ kênh truyền hình trả phí.",
        "en": "The clip cut from the pay-TV channel."
       },
       {
        "vi": "Tin chưa kiểm chứng.",
        "en": "The unverified story."
       },
       {
        "vi": "Bình luận chế giễu.",
        "en": "The mocking comment."
       },
       {
        "vi": "Không bài nào.",
        "en": "None of them."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai bài còn lại có vấn đề khác: tin sai sự thật và ứng xử thiếu văn hoá.",
       "en": "The other two have different problems: false news and uncivil behaviour."
      }
     }
    }
   ],
   "giang": [
    [
     "Online, one click can reach thousands.",
     "Trên mạng, một cú nhấp có thể tới hàng nghìn người."
    ]
   ],
   "meo": "Phát phiếu tình huống."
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
      "vi": "Một bạn chỉ bấm Chia sẻ tin “thủ môn bị bắt” mà không tự viết. Bạn ấy có vi phạm không?",
      "en": "A student only pressed Share on the “goalkeeper arrested” story without writing it. Is that a breach?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Không, vì không phải mình viết.",
       "en": "A. No, because they didn't write it."
      },
      {
       "vi": "B. Có, chia sẻ tin sai sự thật cũng bị xử phạt.",
       "en": "B. Yes, sharing false news is also penalised."
      },
      {
       "vi": "C. Chỉ vi phạm nếu có trên 1000 lượt xem.",
       "en": "C. Only if it gets over 1000 views."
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
       "vi": "Đạo đức, pháp luật và văn hoá trong môi trường số – trang tự học Tin 10 Bài 11",
       "en": "Ethics, law and culture online – Tin 10 Lesson 11 self-study page"
      },
      "url": "../tin-hoc/tin10-bai11.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, tình huống, câu hỏi có đáp án ẩn, mục Cập nhật văn bản hiện hành, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (vấn đề đạo đức, pháp luật, văn hoá), mục 2 (quy định pháp lí và mục Cập nhật 08/12/2026), mục 3 (quyền tác giả).",
      "ds": [
       {
        "vi": "Đọc mục 1, ghi bảy loại hành vi xấu khi giao tiếp trên mạng.",
        "en": "Read section 1 and list the seven kinds of bad behaviour online."
       },
       {
        "vi": "Đọc mục 2 và mục Cập nhật: những luật nào SGK nêu đã được thay thế?",
        "en": "Read section 2 and the Update box: which laws in the textbook have been replaced?"
       },
       {
        "vi": "Đọc mục 3: tác giả có những quyền gì với tác phẩm của mình?",
        "en": "Read section 3: what rights does an author have over their work?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Laws change; check the current version.",
     "Luật thay đổi; hãy tra văn bản hiện hành."
    ]
   ],
   "lenh": [
    [
     "Read, then sort each behaviour into a group.",
     "Đọc rồi xếp mỗi hành vi vào một nhóm."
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
        "vi": "Hành vi",
        "en": "Behaviour"
       },
       {
        "vi": "Nhóm",
        "en": "Group"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đăng tin cầu thủ bán độ chưa kiểm chứng",
         "en": "Posting an unverified match-fixing story"
        },
        {
         "vi": "vi phạm pháp luật",
         "en": "legal breach"
        }
       ],
       [
        {
         "vi": "Đăng video trận đấu từ kênh trả phí khi chưa được phép",
         "en": "Posting a pay-TV clip without permission"
        },
        {
         "vi": "vi phạm quyền tác giả",
         "en": "copyright breach"
        }
       ],
       [
        {
         "vi": "Bình luận chế giễu, chửi tục cầu thủ đối phương",
         "en": "Mocking or swearing at a rival player"
        },
        {
         "vi": "ứng xử thiếu văn hoá",
         "en": "uncivil behaviour"
        }
       ],
       [
        {
         "vi": "Đăng số điện thoại riêng của trọng tài",
         "en": "Posting the referee's private phone number"
        },
        {
         "vi": "vi phạm pháp luật",
         "en": "legal breach"
        }
       ],
       [
        {
         "vi": "Gửi tin nhắn quảng cáo áo đấu liên tục cho người đã từ chối",
         "en": "Repeatedly sending kit ads to people who said no"
        },
        {
         "vi": "thư, tin nhắn rác",
         "en": "spam"
        }
       ],
       [
        {
         "vi": "Không ngăn mà còn quay video ẩu đả sau trận rồi đăng lên",
         "en": "Filming a fight after the match and posting it instead of stopping it"
        },
        {
         "vi": "vi phạm đạo đức",
         "en": "ethical breach"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Some acts are against the law; others are against good manners.",
     "Có hành vi trái pháp luật, có hành vi trái chuẩn mực đạo đức."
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
    "vi": "Nguyên tắc trước khi đăng và chia sẻ",
    "en": "Rules before posting and sharing"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kiểm tra tin có đúng sự thật và có vi phạm pháp luật không.",
       "en": "Check that the news is true and lawful."
      },
      {
       "vi": "Không chia sẻ tin vi phạm: chia sẻ một tin vi phạm luật cũng là vi phạm luật.",
       "en": "Don't share unlawful posts: sharing one is itself a breach."
      },
      {
       "vi": "Tin thật chưa chắc được phép đăng, ví dụ thông tin cá nhân của người khác.",
       "en": "True news isn't always allowed, such as someone's personal details."
      },
      {
       "vi": "Cân nhắc hậu quả về đạo đức ngay cả khi không phạm luật.",
       "en": "Weigh the ethical harm even when it's lawful."
      },
      {
       "vi": "Chỉ dùng tác phẩm của người khác khi được phép, ghi rõ nguồn.",
       "en": "Use others' work only with permission, and credit it."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Vì sao hành vi xấu trên mạng trầm trọng hơn ngoài đời? Tin lan nhanh, rộng, lưu lâu; ai cũng xem được; người viết có thể ẩn danh.",
      "en": "Why is bad behaviour online more serious? News spreads fast and wide and stays; anyone can see it; writers can hide their names."
     }
    }
   ],
   "giang": [
    [
     "Think before you post.",
     "Nghĩ trước khi đăng."
    ]
   ],
   "meo": "Năng lực số: ứng xử có trách nhiệm, tôn trọng bản quyền."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quy định pháp lí và quyền tác giả",
    "en": "Legal rules and copyright"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hành vi xấu trên mạng: đưa tin không phù hợp, công bố thông tin cá nhân không được phép, thư rác, vi phạm bản quyền, bắt nạt, lừa đảo, ứng xử thiếu văn hoá.",
       "en": "Bad online behaviour: improper posts, publishing personal data without consent, spam, copyright breaches, bullying, scams, uncivil behaviour."
      },
      {
       "vi": "Luật và nghị định cấm cung cấp, chia sẻ thông tin sai sự thật, bịa đặt gây hoang mang, xúc phạm danh dự người khác. SGK nêu Luật Công nghệ thông tin, Luật An ninh mạng, Nghị định 15/2020; từ 01/7/2026 nhiều văn bản đã được thay thế (xem mục Cập nhật).",
       "en": "Laws ban providing or sharing false or fabricated news that alarms people or insults others. The textbook cites earlier laws; many were replaced from 1 July 2026 (see the Update box)."
      },
      {
       "vi": "Quyền tác giả là quyền của tổ chức, cá nhân với tác phẩm mình sáng tạo hoặc sở hữu, gồm quyền nhân thân (đặt tên, đứng tên, công bố…) và quyền tài sản (sao chép, làm tác phẩm phái sinh, truyền đạt tới công chúng…).",
       "en": "Copyright is a person's or organisation's right over the work they create or own: moral rights (naming, attribution, publishing…) and economic rights (copying, derivative works, communicating to the public…)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Sharing false news is also a breach.",
     "Chia sẻ tin sai sự thật cũng là vi phạm."
    ]
   ],
   "lenh": [
    [
     "Say legal breach and ethical breach in English.",
     "Nói vi phạm pháp luật, vi phạm đạo đức bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "copyright",
     "/ˈkɒpiraɪt/",
     "quyền tác giả, bản quyền"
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
    "vi": "Ví dụ: dùng ảnh trận đấu cho trang đội",
    "en": "Example: using match photos for the team page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ảnh do bạn trong đội chụp: xin phép bạn ấy và ghi tên tác giả.",
       "en": "A teammate's photo: ask them and credit them."
      },
      {
       "vi": "Ảnh trên báo điện tử: không tự đăng lại; có thể chia sẻ đường dẫn bài báo, ghi nguồn.",
       "en": "A news site's photo: don't repost it; share the article link and credit the source."
      },
      {
       "vi": "Ảnh có giấy phép sử dụng tự do: dùng theo điều kiện của giấy phép, ghi nguồn.",
       "en": "A freely licensed photo: follow the licence terms and credit it."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Ask, credit, or link.",
     "Xin phép, ghi nguồn hoặc chia sẻ liên kết."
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
      "vi": "Câu hỏi: tôi chỉ chia sẻ lại tin “thủ môn bị bắt vì bán độ” do người khác viết, tôi có vi phạm không? Chatbot trả lời: Không. Người chịu trách nhiệm là người viết ra tin; bạn chỉ chia sẻ thì không sao.",
      "en": "Question: I only reshared someone else's “goalkeeper arrested for match-fixing” story. Is that a breach? The chatbot says: No. The writer is responsible; sharing is fine."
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
        "vi": "Pháp luật xử phạt cả hành vi chia sẻ thông tin sai sự thật, bịa đặt, không chỉ người viết.",
        "en": "The law penalises sharing false or fabricated news too, not only the writer."
       },
       {
        "vi": "Đúng, chỉ người viết bị phạt.",
        "en": "It's right; only the writer is penalised."
       },
       {
        "vi": "Chỉ sai nếu tin là thật.",
        "en": "It's only wrong if the news is true."
       },
       {
        "vi": "Chia sẻ trong nhóm kín thì luôn được.",
        "en": "Sharing in a private group is always fine."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục nguyên tắc trên trang tự học: “Tôi chỉ chia sẻ lại” không phải lí do để được miễn.",
       "en": "Check the rules on the self-study page: “I only reshared it” is no excuse."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the law, not just the chatbot.",
     "Tra luật, không chỉ hỏi chatbot."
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
       "vi": "Một bạn đăng ảnh thẻ học sinh có địa chỉ nhà của đồng đội lên trang đội khi chưa được phép. Đó là hành vi gì?",
       "en": "A student posts a teammate's student card with their home address without permission. What is it?"
      },
      "chon": [
       {
        "vi": "Công bố thông tin cá nhân khi không được phép, vi phạm pháp luật.",
        "en": "Publishing personal data without consent, a legal breach."
       },
       {
        "vi": "Vi phạm quyền tác giả.",
        "en": "A copyright breach."
       },
       {
        "vi": "Thư rác.",
        "en": "Spam."
       },
       {
        "vi": "Không vi phạm vì là bạn cùng đội.",
        "en": "No breach, they're teammates."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thông tin thật vẫn có thể bị cấm đăng.",
       "en": "True information can still be banned from posting."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 11 practice test with solutions on Góc Lý Tin."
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
    "vi": "Nội quy trang cổ động viên",
    "en": "Rules for the fan page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Soạn 5 điều nội quy cho trang cổ động viên đội trường, mỗi điều viết bằng tiếng Việt và tiếng Anh.",
       "en": "Write 5 rules for the school team's fan page, each in Vietnamese and English."
      },
      {
       "vi": "Tìm một bài đăng về bóng đá vi phạm nguyên tắc đưa tin, nêu cách sửa (không chia sẻ lại bài đó).",
       "en": "Find a football post that breaks the posting rules and say how to fix it (don't reshare it)."
      },
      {
       "vi": "Liệt kê ba nguồn ảnh, video bóng đá được phép dùng cho trang đội.",
       "en": "List three sources of football photos or videos the team page may use."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: tin thật về một cầu thủ có phải lúc nào cũng nên đăng không?",
      "en": "Discuss: should true news about a player always be posted?"
     }
    }
   ],
   "giang": [
    [
     "Be kind and lawful online.",
     "Tử tế và đúng luật trên mạng."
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
        "digital environment",
        "môi trường số"
       ],
       [
        "behaviour",
        "cách ứng xử"
       ],
       [
        "illegal",
        "vi phạm pháp luật"
       ],
       [
        "unethical",
        "trái đạo đức"
       ],
       [
        "fake news",
        "tin giả"
       ],
       [
        "netiquette",
        "phép lịch sự trên mạng"
       ],
       [
        "copyright",
        "quyền tác giả, bản quyền"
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
       "vi": "Kể ba hành vi xấu khi giao tiếp trên mạng.",
       "en": "Name three kinds of bad behaviour online."
      },
      {
       "vi": "Chia sẻ lại tin sai sự thật có vi phạm không?",
       "en": "Is resharing false news a breach?"
      },
      {
       "vi": "Quyền tác giả gồm những nhóm quyền nào?",
       "en": "What groups of rights make up copyright?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: có. Câu 3: quyền nhân thân và quyền tài sản.",
      "en": "Answer to question 2: yes. Question 3: moral rights and economic rights."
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
      "vi": "Bài sau: phần mềm thiết kế đồ hoạ. Về nhà soạn nội quy trang cổ động viên và làm đề tự luyện.",
      "en": "Next lesson: graphic design software. At home, write the fan page rules and do the practice test."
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
