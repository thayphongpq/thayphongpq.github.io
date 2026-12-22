/* Bài giảng song ngữ – Bài 9. An toàn trên không gian mạng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai09.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Tin nhắn đòi mã OTP để nhận quà là lừa đảo; không bao giờ gửi OTP, mật khẩu. Không phải phần mềm độc hại nào cũng là virus: virus là đoạn mã gắn vào phần mềm khác; worm là phần mềm hoàn chỉnh tự lây qua lỗ hổng hoặc lừa người dùng; trojan (spyware, keylogger, backdoor, rootkit) chủ yếu nội gián, ít lây. Khi bị bắt nạt: không đáp trả, lưu bằng chứng, báo bố mẹ, thầy cô.
   Bài cũ tin10-bai09 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai09-moi",
 "tieuDe": {
  "vi": "Bài 9. An toàn trên không gian mạng (khung Góc Lý Tin)",
  "en": "Lesson 9. Safety in cyberspace (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Ảnh chụp màn hình vài tin nhắn lừa đảo mẫu (đã che thông tin) để học sinh nhận diện.",
     "en": "Screenshots of sample scam messages (details hidden) for students to analyse."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, tình huống “What would you do?” bằng tiếng Anh và Worksheet 9. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “I would …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the English “What would you do?” situations and Worksheet 9. Beginner classes: Level 1 – only the word list and the frame “I would …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "cyberspace",
     "am": "/ˈsaɪbəspeɪs/",
     "nghia": "không gian mạng",
     "cau": "We must behave well in cyberspace too."
    },
    {
     "tu": "scam",
     "am": "/skæm/",
     "nghia": "lừa đảo",
     "cau": "Never send money to a stranger online – it may be a scam."
    },
    {
     "tu": "personal information",
     "am": "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
     "nghia": "thông tin cá nhân",
     "cau": "Do not post your personal information on social networks."
    },
    {
     "tu": "cyberbullying",
     "am": "/ˈsaɪbəbʊliɪŋ/",
     "nghia": "bắt nạt trên mạng",
     "cau": "Tell a trusted adult if you see cyberbullying."
    },
    {
     "tu": "password",
     "am": "/ˈpɑːswɜːd/",
     "nghia": "mật khẩu",
     "cau": "A strong password has letters, numbers and symbols."
    },
    {
     "tu": "malware",
     "am": "/ˈmælweə(r)/",
     "nghia": "phần mềm độc hại",
     "cau": "Malware can steal or delete your data."
    },
    {
     "tu": "virus",
     "am": "/ˈvaɪrəs/",
     "nghia": "virus máy tính",
     "cau": "A virus attaches itself to other files."
    },
    {
     "tu": "trojan",
     "am": "/ˈtrəʊdʒən/",
     "nghia": "phần mềm trojan",
     "cau": "A trojan looks useful but does harm secretly."
    },
    {
     "tu": "antivirus",
     "am": "/ˈæntivaɪrəs/",
     "nghia": "phần mềm diệt virus",
     "cau": "Keep your antivirus software up to date."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Khuyên bảo",
       "en": "Giving advice"
      },
      "mau": [
       "You should use a strong password.",
       "You shouldn't open links from strangers."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu cách xử lí tình huống",
       "en": "Saying what you would do"
      },
      "mau": [
       "I would block the person and take a screenshot.",
       "I would tell my parents or my teacher."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả tác hại",
       "en": "Describing harm"
      },
      "mau": [
       "A trojan can steal your passwords.",
       "Ransomware encrypts your files and asks for money."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Open Windows Security and choose Virus & threat protection.",
       "Right-click the folder and choose Scan."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi xử lí tình huống “What would you do?”, khi kiểm tra độ mạnh mật khẩu, khi đọc các bước quét virus và khi chơi trò chơi ôn tập.",
     "en": "Students use English when they handle “What would you do?” situations, test password strength, read the scanning steps and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Nguy cơ trên mạng: tin giả, lừa đảo, lộ thông tin, bắt nạt, nghiện; phần mềm độc hại: virus, sâu, trojan; phòng chống bằng Windows Defender.",
     "en": "Online risks: fake news, scams, leaked information, cyberbullying, addiction; malware: viruses, worms, trojans; protection with Windows Defender."
    },
    "communication": {
     "vi": "Dùng mẫu câu khuyên bảo, xử lí tình huống, mô tả tác hại, hướng dẫn.",
     "en": "Use frames to give advice, say what you would do, describe harm and give instructions."
    },
    "cognition": {
     "vi": "Nhận diện rủi ro; so sánh ba loại phần mềm độc hại; đánh giá mật khẩu.",
     "en": "Recognise risks; compare three kinds of malware; judge passwords."
    },
    "culture": {
     "vi": "Ứng xử văn minh, an toàn trên mạng; nhận biết video giả mạo (deepfake); báo người lớn tin cậy.",
     "en": "Behave safely and politely online; recognise deepfakes; tell a trusted adult."
    }
   },
   "phieu": {
    "tomTat": [
     "Online risks: fake news, scams, leaked personal information, cyberbullying and Internet addiction. Stay safe: protect personal information, do not trust strangers, keep evidence and report to trusted adults.",
     "Use strong passwords (letters, numbers, symbols) and two-step verification; never share an OTP.",
     "Malware is software made to do harm. A virus attaches to other files; a worm spreads by itself through networks; a trojan looks useful but does harm secretly.",
     "Malware can delete data, steal information, encrypt files for ransom or slow down networks.",
     "Protect yourself: no cracked software, scan USB drives, don't click strange links, keep antivirus (e.g. Windows Defender) up to date."
    ],
    "viDu": {
     "de": "A stranger sends you a message: “You won a phone! Click this link and enter your OTP.” What should you do?",
     "buoc": [
      "Step 1 – Notice the warning signs: a prize from a stranger, a link, a request for an OTP.",
      "Step 2 – Do not click the link and never share the OTP.",
      "Step 3 – Block the sender, take a screenshot and tell a trusted adult."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which kind of malware spreads by itself through networks?",
      "chon": [
       "virus",
       "worm",
       "trojan",
       "antivirus"
      ],
      "dung": 1,
      "dap": "B. worm."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "scam",
        "lừa đảo"
       ],
       [
        "malware",
        "phần mềm độc hại"
       ],
       [
        "password",
        "mật khẩu"
       ],
       [
        "cyberbullying",
        "bắt nạt trên mạng"
       ]
      ],
      "dap": "1 – lừa đảo; 2 – phần mềm độc hại; 3 – mật khẩu; 4 – bắt nạt trên mạng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "It is safe to share your OTP with a friend.",
        "dung": false
       },
       {
        "en": "A trojan looks like useful software.",
        "dung": true
       },
       {
        "en": "Cracked software is a common way to get malware.",
        "dung": true
       },
       {
        "en": "A deepfake video is always easy to recognise.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: You ______ use the same password for every account. You ______ turn on two-step verification.",
      "dap": "shouldn't; should."
     },
     {
      "loai": "giaiThich",
      "de": "Someone posts mean comments about your friend online. What would you do? Write two English sentences.",
      "dap": "Example: I would take screenshots as evidence and block the person. Then I would tell my teacher or my parents."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 9 (An toàn trên không gian mạng)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được một số nguy cơ trên mạng và cách phòng tránh.",
      "en": "Names some online risks and how to avoid them."
     },
     {
      "vi": "Phân biệt được virus, sâu, trojan và tác hại.",
      "en": "Tells viruses, worms and trojans apart and describes their harm."
     },
     {
      "vi": "Dùng được Windows Defender để quét máy, quét thư mục.",
      "en": "Uses Windows Defender to scan the computer and a folder."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: scam, malware, virus, worm, trojan, password.",
      "en": "Uses the key words correctly: scam, malware, virus, worm, trojan, password."
     },
     {
      "vi": "Nói được câu khuyên bảo với should / shouldn't và câu “I would …”.",
      "en": "Gives advice with should / shouldn't and says “I would …” sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết một lời khuyên bằng tiếng Anh để giữ an toàn tài khoản.",
      "en": "Write one English piece of advice to keep an account safe."
     },
     {
      "vi": "Nêu một điểm khác nhau giữa virus và sâu máy tính.",
      "en": "Give one difference between a virus and a worm."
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
     "vi": "Đặt tình huống tin nhắn trúng vé đòi mã OTP; dự đoán đây là gì và nên làm gì.",
     "en": "Set the OTP prize message problem; predict what it is and what to do."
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
     "vi": "Làm Hoạt động 1, 2 và câu hỏi về lộ mật khẩu, lừa đảo trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activities 1 and 2 and the password and scam questions on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai09.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai09.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng câu trả lời.",
     "en": "An answer table."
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
     "vi": "Phân loại năm tình huống của đội bóng theo nguy cơ và chọn cách phòng tránh; so sánh virus, worm, trojan.",
     "en": "Classify five team situations by risk and pick defences; compare viruses, worms and trojans."
    },
    "noiDung": {
     "vi": "Bảng tình huống, bảng so sánh.",
     "en": "Situation table, comparison table."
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
     "vi": "Kiến thức: an toàn trên không gian mạng",
     "en": "Explain: staying safe online"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các nguy cơ, biện pháp bảo vệ thông tin, cách phòng vệ khi bị bắt nạt, các loại phần mềm độc hại song ngữ.",
     "en": "State the risks, data protection steps, responses to bullying and the kinds of malware in both languages."
    },
    "noiDung": {
     "vi": "Không gửi OTP, mật khẩu; lưu bằng chứng; báo người lớn.",
     "en": "Never send OTPs or passwords; keep evidence; tell an adult."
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
     "vi": "Phản biện câu trả lời AI: mọi phần mềm độc hại đều là virus.",
     "en": "Question the AI claim that all malware is a virus."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, trang tự học.",
     "en": "The AI answer and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, giải thích đúng.",
     "en": "The error named and the right explanation."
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
     "vi": "Luyện tập nhận diện lừa đảo; lập quy tắc an toàn mạng cho nhóm Zalo của đội; củng cố từ vựng.",
     "en": "Practise spotting scams; write online safety rules for the team's Zalo group; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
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
    "vi": "Bài 9. An toàn trên không gian mạng",
    "en": "Lesson 9. Safety in cyberspace"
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
      "vi": "Tin nhắn báo trúng vé xem chung kết, chỉ cần gửi mã OTP → nhận biết nguy cơ trên mạng và phần mềm độc hại trên trang tự học → phân loại tình huống, chọn cách phòng tránh; so sánh virus, worm, trojan → phản biện câu trả lời của AI cho rằng mọi phần mềm độc hại đều là virus",
      "en": "A message says you won final tickets and only need to send an OTP code → recognise online risks and malware on the self-study page → classify situations and choose defences; compare viruses, worms and trojans → question an AI answer that calls all malware viruses"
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
     "Good morning, class. Yesterday someone got a message: you've won two final tickets, just send your OTP code. Today we learn to spot traps like this and keep safe online.",
     "Chào cả lớp. Hôm qua có bạn nhận tin nhắn: bạn trúng hai vé xem chung kết, chỉ cần gửi mã OTP. Hôm nay ta học cách nhận ra những cái bẫy như vậy và an toàn trên mạng."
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
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai09.html (Hoạt động 1 nguy cơ khi kết bạn, xem tin, tải phần mềm; lừa đảo, lộ thông tin, bắt nạt, nghiện mạng; Hoạt động 2 virus, worm, trojan; câu hỏi có đáp án). Khi nói về bắt nạt trên mạng, giáo viên nhắc học sinh có thể chia sẻ riêng với thầy cô, bố mẹ. Bài cũ (tin10-bai09) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các nguy cơ trên mạng (tin giả, lừa đảo, lộ thông tin, bắt nạt, nghiện mạng) và các loại phần mềm độc hại.",
       "en": "**Recognise** online risks (fake news, scams, data leaks, bullying, addiction) and the kinds of malware."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học**, chọn được cách phòng tránh cho từng tình huống.",
       "en": "**Do the activities on the self-study page** and choose a defence for each situation."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** cách bảo vệ dữ liệu cá nhân và phòng vệ khi bị bắt nạt.",
       "en": "**Explain in Vietnamese and in English** how to protect personal data and respond to cyberbullying."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện coi mọi phần mềm độc hại là virus.",
       "en": "**Judge an AI answer**: spot all malware being called viruses."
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
         "vi": "Tình huống tin nhắn trúng vé; dự đoán",
         "en": "The prize-ticket message; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Nguy cơ và phần mềm độc hại trên trang tự học",
         "en": "Risks and malware on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Phân loại tình huống, cách phòng tránh",
         "en": "Classify situations and defences"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "An toàn trên mạng song ngữ",
         "en": "Online safety in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa câu trả lời của AI",
         "en": "Correct the AI answer"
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
         "vi": "scam",
         "en": "scam"
        },
        {
         "vi": "/skæm/",
         "en": "/skæm/"
        },
        {
         "vi": "lừa đảo",
         "en": "lừa đảo"
        }
       ],
       [
        {
         "vi": "personal information",
         "en": "personal information"
        },
        {
         "vi": "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
         "en": "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/"
        },
        {
         "vi": "thông tin cá nhân",
         "en": "thông tin cá nhân"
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
         "vi": "password",
         "en": "password"
        },
        {
         "vi": "/ˈpɑːswɜːd/",
         "en": "/ˈpɑːswɜːd/"
        },
        {
         "vi": "mật khẩu",
         "en": "mật khẩu"
        }
       ],
       [
        {
         "vi": "malware",
         "en": "malware"
        },
        {
         "vi": "/ˈmælweə(r)/",
         "en": "/ˈmælweə(r)/"
        },
        {
         "vi": "phần mềm độc hại",
         "en": "phần mềm độc hại"
        }
       ],
       [
        {
         "vi": "virus",
         "en": "virus"
        },
        {
         "vi": "/ˈvaɪrəs/",
         "en": "/ˈvaɪrəs/"
        },
        {
         "vi": "virus máy tính",
         "en": "virus máy tính"
        }
       ],
       [
        {
         "vi": "trojan",
         "en": "trojan"
        },
        {
         "vi": "/ˈtrəʊdʒən/",
         "en": "/ˈtrəʊdʒən/"
        },
        {
         "vi": "phần mềm trojan",
         "en": "phần mềm trojan"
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
     "scam",
     "/skæm/",
     "lừa đảo"
    ],
    [
     "personal information",
     "/ˈpɜːsənl ˌɪnfəˈmeɪʃn/",
     "thông tin cá nhân"
    ],
    [
     "cyberbullying",
     "/ˈsaɪbəbʊliɪŋ/",
     "bắt nạt trên mạng"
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
    "vi": "Tình huống: tin nhắn trúng vé chung kết",
    "en": "Problem: a prize-ticket message"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một bạn trong đội nhận tin nhắn: “Chúc mừng bạn trúng 2 vé xem chung kết. Gửi mã OTP vừa nhận để xác nhận.” Cùng lúc có người lạ xin kết bạn, tự nhận là huấn luyện viên đội tuyển tỉnh.",
      "en": "A teammate gets a message: “Congratulations, you've won 2 final tickets. Send the OTP code you just received to confirm.” At the same time a stranger claiming to be the provincial team coach sends a friend request."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Nguy cơ",
        "en": "Risk"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tin nhắn trúng vé đòi OTP",
         "en": "Prize message asking for an OTP"
        },
        {
         "vi": "lừa đảo, mất tiền",
         "en": "scam, losing money"
        }
       ],
       [
        {
         "vi": "Người lạ tự nhận là huấn luyện viên",
         "en": "Stranger claiming to be a coach"
        },
        {
         "vi": "mạo danh, dụ dỗ",
         "en": "impersonation, grooming"
        }
       ],
       [
        {
         "vi": "Tải trò chơi bóng đá bẻ khoá",
         "en": "Downloading a cracked football game"
        },
        {
         "vi": "nhiễm phần mềm độc hại",
         "en": "malware infection"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em nên làm gì với tin nhắn đòi mã OTP?",
       "en": "What should you do with a message asking for your OTP?"
      },
      "chon": [
       {
        "vi": "Không gửi; báo bố mẹ hoặc thầy cô; chặn và xoá tin nhắn.",
        "en": "Don't send it; tell a parent or teacher; block and delete it."
       },
       {
        "vi": "Gửi ngay để nhận vé.",
        "en": "Send it now to get the tickets."
       },
       {
        "vi": "Gửi cho bạn thân trước.",
        "en": "Send it to a friend first."
       },
       {
        "vi": "Đăng lên mạng xã hội hỏi mọi người.",
        "en": "Post it on social media to ask."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mã OTP, mật khẩu là bí mật, không gửi cho ai.",
       "en": "OTP codes and passwords are secret; never send them."
      }
     }
    }
   ],
   "giang": [
    [
     "Never share your password or OTP.",
     "Không bao giờ chia sẻ mật khẩu hay mã OTP."
    ]
   ],
   "meo": "Chiếu ảnh tin nhắn mẫu đã che thông tin."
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
      "vi": "Có phải mọi phần mềm độc hại đều là virus máy tính không?",
      "en": "Is every piece of malware a computer virus?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Đúng, phần mềm độc hại nào cũng là virus.",
       "en": "A. Yes, all malware is a virus."
      },
      {
       "vi": "B. Không, còn có worm và trojan.",
       "en": "B. No, there are also worms and trojans."
      },
      {
       "vi": "C. Phần mềm độc hại không tồn tại.",
       "en": "C. Malware doesn't exist."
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
    "vi": "Hoạt động trên trang tự học",
    "en": "Activities on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "An toàn trên không gian mạng – trang tự học Tin 10 Bài 9",
       "en": "Staying safe online – Tin 10 Lesson 9 self-study page"
      },
      "url": "../tin-hoc/tin10-bai09.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, 2, các mục lừa đảo, lộ thông tin, bắt nạt, nghiện mạng, virus, worm, trojan và câu hỏi có đáp án trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: nêu nguy cơ khi kết bạn, xem tin tức, tải phần mềm; so với Gợi ý.",
        "en": "Activity 1: name the risks of making friends, reading news and downloading software; compare with the hint."
       },
       {
        "vi": "Câu hỏi mục 1: kể tình huống làm lộ mật khẩu và một cách lừa đảo trên mạng, rồi mở Đáp án.",
        "en": "Section 1 questions: give situations that leak passwords and one online scam, then open the answer."
       },
       {
        "vi": "Hoạt động 2: đọc phần virus, worm, trojan; ghi điểm khác nhau chính của ba loại.",
        "en": "Activity 2: read about viruses, worms and trojans; note the main difference between them."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Think before you click.",
     "Suy nghĩ trước khi bấm."
    ]
   ],
   "lenh": [
    [
     "Predict before you open the answer.",
     "Dự đoán trước khi mở đáp án."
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
        "vi": "Loại",
        "en": "Type"
       },
       {
        "vi": "Đặc điểm chính",
        "en": "Key feature"
       }
      ],
      "hang": [
       [
        {
         "vi": "Virus",
         "en": "Virus"
        },
        {
         "vi": "đoạn mã gắn vào phần mềm khác để lây",
         "en": "code attached to other software to spread"
        }
       ],
       [
        {
         "vi": "Worm (sâu)",
         "en": "Worm"
        },
        {
         "vi": "phần mềm hoàn chỉnh, tự lây qua lỗ hổng hoặc lừa người dùng",
         "en": "a complete program spreading through flaws or tricks"
        }
       ],
       [
        {
         "vi": "Trojan",
         "en": "Trojan"
        },
        {
         "vi": "nội gián: ăn trộm thông tin, chiếm quyền",
         "en": "a spy: steals data or takes control"
        }
       ],
       [
        {
         "vi": "Lộ mật khẩu",
         "en": "Password leaks"
        },
        {
         "vi": "ghi ra giấy, quên đăng xuất, liên kết giả, wifi công cộng",
         "en": "written down, not logged out, fake links, public wifi"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Not all malware is a virus.",
     "Không phải phần mềm độc hại nào cũng là virus."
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
    "vi": "Năm tình huống của đội bóng",
    "en": "Five team situations"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Nguy cơ",
        "en": "Risk"
       },
       {
        "vi": "Cách xử lí",
        "en": "Response"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tin nhắn đòi OTP để nhận vé",
         "en": "Message asking for an OTP for tickets"
        },
        {
         "vi": "lừa đảo",
         "en": "scam"
        },
        {
         "vi": "không gửi, báo người lớn",
         "en": "don't send, tell an adult"
        }
       ],
       [
        {
         "vi": "Bình luận chế giễu sau trận thua",
         "en": "Mocking comments after a loss"
        },
        {
         "vi": "bắt nạt trên mạng",
         "en": "cyberbullying"
        },
        {
         "vi": "không đáp trả, lưu bằng chứng, báo thầy cô",
         "en": "don't reply, keep evidence, tell a teacher"
        }
       ],
       [
        {
         "vi": "Tin “cầu thủ nổi tiếng giải nghệ” không nguồn",
         "en": "Unsourced “star retires” post"
        },
        {
         "vi": "tin giả",
         "en": "fake news"
        },
        {
         "vi": "kiểm tra trang tin chính thống",
         "en": "check official news"
        }
       ],
       [
        {
         "vi": "Dùng wifi công cộng đăng nhập tài khoản",
         "en": "Logging in on public wifi"
        },
        {
         "vi": "lộ thông tin",
         "en": "data leak"
        },
        {
         "vi": "tránh đăng nhập, dùng mạng tin cậy",
         "en": "avoid it, use a trusted network"
        }
       ],
       [
        {
         "vi": "Chơi game bóng đá suốt đêm",
         "en": "Playing football games all night"
        },
        {
         "vi": "nghiện mạng",
         "en": "addiction"
        },
        {
         "vi": "đặt giới hạn thời gian",
         "en": "set time limits"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: mỗi nguy cơ có cách phòng tránh riêng; nguyên tắc chung là cảnh giác, giữ bí mật thông tin cá nhân và chia sẻ với người lớn khi gặp chuyện.",
      "en": "Conclusion: each risk has its own defence; the general rule is to stay alert, keep personal data private and tell an adult when something happens."
     }
    }
   ],
   "giang": [
    [
     "Keep evidence and tell someone you trust.",
     "Lưu bằng chứng và kể với người em tin."
    ]
   ],
   "meo": "Năng lực số: sử dụng Internet an toàn, có trách nhiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nguy cơ trên mạng và phần mềm độc hại",
    "en": "Online risks and malware"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nguy cơ trên mạng: tin giả, tin phản văn hoá; lừa đảo; lộ thông tin cá nhân; bắt nạt trên mạng; nghiện mạng. Chỉ truy cập trang tin cậy, giữ bí mật thông tin, kết bạn có chọn lọc, không dùng Internet quá nhiều.",
       "en": "Online risks: fake and harmful news, scams, personal data leaks, cyberbullying and addiction. Use trusted sites, keep data private, choose friends carefully and limit Internet time."
      },
      {
       "vi": "Khi bị bắt nạt: không kết bạn dễ dãi, không đáp trả, lưu giữ bằng chứng, chia sẻ với bố mẹ, thầy cô; việc nghiêm trọng thì báo công an kèm bằng chứng.",
       "en": "If bullied: don't add strangers, don't reply, keep evidence, tell parents or teachers; report serious cases to the police with the evidence."
      },
      {
       "vi": "Phần mềm độc hại (malware): virus (đoạn mã gắn vào phần mềm khác), worm (phần mềm hoàn chỉnh tự lây), trojan (spyware, keylogger, backdoor, rootkit). Phòng chống bằng phần mềm diệt mã độc, cập nhật hệ điều hành, không mở tệp, liên kết lạ.",
       "en": "Malware: viruses (code attached to other software), worms (complete self-spreading programs) and trojans (spyware, keyloggers, backdoors, rootkits). Defend with anti-malware software, system updates and by not opening strange files or links."
      }
     ]
    }
   ],
   "giang": [
    [
     "Update your system and don't open strange links.",
     "Cập nhật hệ thống và không mở liên kết lạ."
    ]
   ],
   "lenh": [
    [
     "Name three kinds of malware in English.",
     "Gọi tên ba loại phần mềm độc hại bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "malware",
     "/ˈmælweə/",
     "phần mềm độc hại"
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
    "vi": "Ví dụ: một trang Facebook giả",
    "en": "Example: a fake Facebook page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kẻ xấu lấy ảnh, tin trên trang Facebook của một cầu thủ để lập trang giống hệt.",
       "en": "A scammer copies a player's photos and posts to build an identical page."
      },
      {
       "vi": "Trang giả kết bạn với bạn bè của cầu thủ rồi nhắn mượn tiền gấp.",
       "en": "The fake page befriends the player's friends and asks to borrow money urgently."
      },
      {
       "vi": "Cách phòng: gọi điện hỏi trực tiếp người thật trước khi chuyển tiền; báo cáo trang giả.",
       "en": "Defence: call the real person before sending money; report the fake page."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Check by calling the real person.",
     "Kiểm tra bằng cách gọi cho người thật."
    ]
   ],
   "meo": "Có thể hỏi học sinh đã gặp tình huống tương tự chưa."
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
      "vi": "Câu hỏi: máy tính của đội bị một phần mềm ngầm ghi lại mọi phím gõ. Đó có phải virus không? Chatbot trả lời: Đúng, mọi phần mềm độc hại đều là virus.",
      "en": "Question: the team's computer has hidden software logging every keystroke. Is that a virus? A chatbot answers: Yes, all malware is a virus."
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
        "vi": "Phần mềm ghi phím là keylogger, một loại trojan nội gián; không phải phần mềm độc hại nào cũng là virus.",
        "en": "Keystroke-logging software is a keylogger, a kind of spying trojan; not all malware is a virus."
       },
       {
        "vi": "Đúng, đó là virus.",
        "en": "It's right; it's a virus."
       },
       {
        "vi": "Đó là phần mềm diệt virus.",
        "en": "It's anti-virus software."
       },
       {
        "vi": "Đó là hệ điều hành.",
        "en": "It's the operating system."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu Hoạt động 2 và mục trojan trên trang tự học.",
       "en": "Check Activity 2 and the trojan section on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Name the threat correctly to fight it.",
     "Gọi đúng tên mối đe doạ để phòng chống."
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
       "vi": "Khi bị bắt nạt trên mạng, việc nào KHÔNG nên làm?",
       "en": "Which should you NOT do when bullied online?"
      },
      "chon": [
       {
        "vi": "Trả lời, tranh cãi với kẻ bắt nạt.",
        "en": "Reply and argue with the bully."
       },
       {
        "vi": "Lưu giữ bằng chứng.",
        "en": "Keep the evidence."
       },
       {
        "vi": "Chia sẻ với bố mẹ, thầy cô.",
        "en": "Tell parents or teachers."
       },
       {
        "vi": "Chặn tài khoản kẻ bắt nạt.",
        "en": "Block the bully's account."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không đáp trả, không tranh luận với kẻ bắt nạt.",
       "en": "Don't reply or argue with the bully."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 9 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 9 practice test with solutions on Góc Lý Tin."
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
    "vi": "Quy tắc an toàn cho nhóm của đội",
    "en": "Safety rules for the team group"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: viết năm quy tắc an toàn mạng cho nhóm Zalo của đội bóng.",
       "en": "At home: write five online safety rules for the team's Zalo group."
      },
      {
       "vi": "Kiểm tra máy tính, điện thoại gia đình đã có phần mềm phòng chống mã độc và cập nhật hệ điều hành chưa.",
       "en": "Check whether your family's computer and phone have anti-malware and up-to-date systems."
      },
      {
       "vi": "Đặt một mật khẩu mạnh (chữ hoa, chữ thường, số, kí hiệu, đủ dài) cho tài khoản của em.",
       "en": "Set a strong password (upper and lower case, numbers, symbols, long enough) for your account."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nếu thấy một bạn trong đội bị bắt nạt trên mạng, em sẽ giúp bạn như thế nào?",
      "en": "Discuss: if a teammate is bullied online, how would you help?"
     }
    }
   ],
   "giang": [
    [
     "Stand up for your teammates.",
     "Hãy đứng về phía đồng đội."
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
        "scam",
        "lừa đảo"
       ],
       [
        "personal information",
        "thông tin cá nhân"
       ],
       [
        "cyberbullying",
        "bắt nạt trên mạng"
       ],
       [
        "password",
        "mật khẩu"
       ],
       [
        "malware",
        "phần mềm độc hại"
       ],
       [
        "virus",
        "virus máy tính"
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
       "vi": "Kể ba nguy cơ trên mạng.",
       "en": "Name three online risks."
      },
      {
       "vi": "Worm khác virus ở điểm nào?",
       "en": "How does a worm differ from a virus?"
      },
      {
       "vi": "Khi bị bắt nạt trên mạng em cần làm gì?",
       "en": "What should you do if bullied online?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: worm là phần mềm hoàn chỉnh, virus chỉ là đoạn mã gắn vào phần mềm khác. Câu 3: không đáp trả, lưu bằng chứng, báo bố mẹ, thầy cô.",
      "en": "Answer to question 2: a worm is a complete program; a virus is code attached to other software. Question 3: don't reply, keep evidence, tell parents or teachers."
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
      "vi": "Bài sau: thực hành khai thác tài nguyên trên Internet. Về nhà viết quy tắc an toàn mạng và làm đề tự luyện.",
      "en": "Next lesson: practice using Internet resources. At home, write the safety rules and do the practice test."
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
