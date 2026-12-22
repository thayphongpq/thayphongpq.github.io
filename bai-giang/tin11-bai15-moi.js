/* Bài giảng song ngữ – Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: bảo mật hệ CSDL là ngăn truy cập không được phép; người dùng có tài khoản, được xác thực, được cấp quyền (GRANT, REVOKE); bảo đảm an toàn là để dữ liệu không sai lệch, mất mát khi có sự cố; sự cố: mất điện, thiết bị hết tuổi thọ, lỗi phần mềm, thao tác nhầm, virus, tấn công mạng, cháy nổ, thiên tai; cất bản sao lưu ở nơi khác.
   Bài cũ tin11-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai15-moi",
 "tomTat": "../tin-hoc/tin11-bai15.html",
 "tieuDe": {
  "vi": "Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu (khung Góc Lý Tin)",
  "en": "Lesson 15. Database system security and safety (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python (sqlite3 có sẵn).",
     "en": "Computers with Python (sqlite3 built in)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 15 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các nhóm người dùng. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh chính sách bảo mật cho CSDL của lớp. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 15 in English. New classes: Level 1 – only the word list and the names of the user groups. Stronger classes: Level 3 – groups present a security policy for a class database in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 15; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "account",
     "am": "/əˈkaʊnt/",
     "nghia": "tài khoản",
     "cau": "Each teacher has an account with a user name and a password."
    },
    {
     "tu": "authenticate",
     "am": "/ɔːˈθentɪkeɪt/",
     "nghia": "xác thực",
     "cau": "The DBMS authenticates you when you log in."
    },
    {
     "tu": "permission",
     "am": "/pəˈmɪʃn/",
     "nghia": "quyền (được phép làm gì)",
     "cau": "Guests only have permission to view the data."
    },
    {
     "tu": "policy",
     "am": "/ˈpɒləsi/",
     "nghia": "chính sách",
     "cau": "Our security policy says: never share your password."
    },
    {
     "tu": "log",
     "am": "/lɒɡ/",
     "nghia": "nhật kí (hoạt động)",
     "cau": "The log shows who changed the marks and when."
    },
    {
     "tu": "incident",
     "am": "/ˈɪnsɪdənt/",
     "nghia": "sự cố",
     "cau": "A power cut is an incident that can damage data."
    },
    {
     "tu": "backup",
     "am": "/ˈbækʌp/",
     "nghia": "bản sao lưu; sao lưu",
     "cau": "We make a backup of the database every night."
    },
    {
     "tu": "restore",
     "am": "/rɪˈstɔː(r)/",
     "nghia": "khôi phục",
     "cau": "After the disk failed, we restored the data from the backup."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nêu quy định",
       "en": "Stating rules"
      },
      "mau": [
       "Users must not share their passwords.",
       "Only the admin is allowed to drop a table."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguyên nhân – cách khắc phục",
       "en": "Giving causes and solutions"
      },
      "mau": [
       "If the power goes off suddenly, data may be damaged, so we use a UPS.",
       "To prevent data loss, we back up the database every day."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân biệt",
       "en": "Distinguishing"
      },
      "mau": [
       "Security is about who can access data; safety is about not losing data.",
       "A backup is a copy; restoring means using that copy to get the data back."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc thông báo của chương trình kiểm tra quyền và chương trình sao lưu – khôi phục, khi đề xuất cách phân quyền cho trung tâm tiếng Anh và khi nêu sự cố – cách khắc phục.",
     "en": "Ss use English when they read the messages of the permission-check and backup–restore programs, when they propose rights for the English centre and when they match incidents with solutions."
    }
   },
   "c4": {
    "content": {
     "vi": "Bảo mật hệ CSDL: tài khoản, xác thực, phân quyền theo nhóm, chính sách bảo mật. An toàn dữ liệu: sự cố, cách hạn chế và khắc phục, sao lưu – khôi phục định kì.",
     "en": "Database security: accounts, authentication, rights by group, security policy. Data safety: incidents, how to prevent and fix them, regular backup and restore."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để nêu quy định, nêu nguyên nhân – cách khắc phục, phân biệt bảo mật với an toàn.",
     "en": "Use the frames in b) to state rules, give causes and solutions and tell security from safety."
    },
    "cognition": {
     "vi": "Thiết kế bảng phân quyền theo nguyên tắc quyền tối thiểu; tính lượng dữ liệu mất theo chu kì sao lưu; đánh giá rủi ro.",
     "en": "Design a rights table using least privilege; work out how much data is lost for a backup cycle; judge risks."
    },
    "culture": {
     "vi": "Có ý thức giữ tài khoản, tôn trọng dữ liệu cá nhân của người khác, cảnh giác với lừa đảo lấy mật khẩu.",
     "en": "Take care of your account, respect other people's personal data and watch out for password scams."
    }
   },
   "phieu": {
    "tomTat": [
     "Database security means stopping access that is not allowed: people without rights cannot view, add, change or delete data.",
     "A DBMS gives each user an account, authenticates users when they log in, puts users into groups and gives each group only the rights it needs (GRANT, REVOKE).",
     "A security policy includes rules for users, rules about the network, hardware and software, a list of groups, accounts and rights, and monitoring with a log and an incident plan.",
     "Data safety means data is not wrong or lost when hardware or software fails. Besides a stable power supply and good equipment, the key measure is a regular backup, so data can be restored."
    ],
    "viDu": {
     "de": "A school backs up its marks database every Sunday night. The disk fails on Friday afternoon. Which marks are lost, and how could the school lose less?",
     "buoc": [
      "Step 1 – The last backup was made on Sunday night, so the restored database is as it was on Sunday.",
      "Step 2 – All marks entered from Monday to Friday afternoon are lost (almost five school days).",
      "Step 3 – Back up more often (for example every night) and keep the copy on another device, so at most one day of changes is lost."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement gives a user the right to view every table of the music database?",
      "chon": [
       "REVOKE SELECT ON music.* FROM 'guest';",
       "GRANT SELECT ON music.* TO 'guest';",
       "DELETE FROM music;",
       "CREATE USER music;"
      ],
      "dung": 1,
      "dap": "B. GRANT SELECT ON music.* TO 'guest';"
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "authenticate",
        "xác thực"
       ],
       [
        "permission",
        "quyền"
       ],
       [
        "backup",
        "sao lưu"
       ],
       [
        "restore",
        "khôi phục"
       ]
      ],
      "dap": "1 – xác thực; 2 – quyền; 3 – sao lưu; 4 – khôi phục."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A strong password alone is enough to keep a database secure.",
        "dung": false
       },
       {
        "en": "The group with the most rights should have the fewest people.",
        "dung": true
       },
       {
        "en": "Keeping the backup on the same disk as the data is safe.",
        "dung": false
       },
       {
        "en": "A log helps find unusual access.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A shop backs up its database every 3 days (day 0, day 3, day 6, …). A virus destroys the data at the end of day 8. How many days of changes are lost?",
      "dap": "The last backup was on day 6, so the changes of days 7 and 8 are lost: 2 days."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why guests of a music website should not be allowed to delete songs.",
      "dap": "Anyone can be a guest without logging in, so if guests could delete songs, any stranger could destroy the data and nobody would know who did it."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 15."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thế nào là bảo mật hệ CSDL và các biện pháp: tài khoản, xác thực, phân quyền theo nhóm.",
      "en": "Explains database security and its measures: accounts, authentication, rights by group."
     },
     {
      "vi": "Kể được bốn nội dung của chính sách bảo mật.",
      "en": "Lists the four parts of a security policy."
     },
     {
      "vi": "Nêu được một số sự cố, cách hạn chế, khắc phục và vì sao phải sao lưu định kì.",
      "en": "Names some incidents, how to prevent and fix them, and why regular backups matter."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng mẫu câu If …, … so … để nêu sự cố và cách khắc phục.",
      "en": "Uses If …, … so … to give an incident and its solution."
     },
     {
      "vi": "Dùng đúng account, permission, backup, restore.",
      "en": "Uses account, permission, backup and restore correctly."
     }
    ],
    "exit": [
     {
      "vi": "Nêu một lí do khiến phân quyền vô tác dụng nếu người dùng thiếu ý thức.",
      "en": "Give one reason why rights are useless if users are careless."
     },
     {
      "vi": "Sao lưu và khôi phục khác nhau thế nào?",
      "en": "How are backup and restore different?"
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
     "vi": "Trang tin-hoc/tin11-bai15.html.",
     "en": "Page tin-hoc/tin11-bai15.html."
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
     "vi": "Kiến thức: bảo mật và an toàn hệ CSDL",
     "en": "Explain: database security and safety"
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
    "vi": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
    "en": "Topic 4. Introduction to database systems"
   },
   "tieu": {
    "vi": "Bài 15. Bảo mật và an toàn hệ cơ sở dữ liệu",
    "en": "Lesson 15. Database system security and safety"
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
      "vi": "Trang kết quả giải bóng đá bị một bạn đăng nhập bằng tài khoản ban tổ chức để sửa tỉ số → làm theo trang tự học: phân quyền theo nhóm người dùng, GRANT và REVOKE, chương trình kiểm tra quyền, bảng sự cố và cách khắc phục, sao lưu và khôi phục bằng SQLite → phản biện câu trả lời của AI rằng sao lưu ngay trên cùng ổ đĩa là đủ an toàn",
      "en": "Someone logs into the organisers' account and changes a score → follow the self-study page: access rights by user group, GRANT and REVOKE, a permission checker, incidents and remedies, backup and restore with SQLite → question an AI saying a backup on the same disk is safe enough"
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
     "Good morning, class. A stadium has stewards at every gate: fans may watch, only staff may enter the dressing room. Today we put stewards on our databases.",
     "Chào cả lớp. Sân vận động có người gác ở mỗi cổng: khán giả được xem, chỉ ban huấn luyện được vào phòng thay đồ. Hôm nay ta đặt người gác cho CSDL."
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
     "account",
     "/əˈkaʊnt/",
     "tài khoản"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai15.html. Không thử đăng nhập tài khoản của người khác, kể cả để làm bài. Mục Phân quyền thôi chưa đủ trên trang là phần mở rộng, không có trong SGK. Bài cũ (tin11-bai15) vẫn giữ để so sánh."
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
       "vi": "**Nêu** các biện pháp bảo mật: tài khoản, xác thực, phân quyền theo nhóm người dùng.",
       "en": "**State** security measures: accounts, authentication, rights by user group."
      },
      {
       "vi": "**Nêu** các sự cố thường gặp và biện pháp bảo đảm an toàn, nhất là sao lưu.",
       "en": "**State** common incidents and safety measures, especially backups."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** khác nhau giữa bảo mật và an toàn.",
       "en": "**Explain in Vietnamese and in English** the difference between security and safety."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện cách sao lưu chưa an toàn.",
       "en": "**Judge an AI answer**: spot an unsafe backup idea."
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
         "vi": "Kiến thức song ngữ: bảo mật và an toàn hệ CSDL",
         "en": "Key ideas in two languages: database security and safety"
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
         "vi": "Thiết kế bảng phân quyền; chạy thử sao lưu – khôi phục với SQLite; giữ tài khoản và mật khẩu của mình an toàn.",
         "en": "Design a rights table; try backup and restore with SQLite; keep your own account and password safe."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI giúp phát hiện truy cập bất thường nhưng kẻ xấu cũng dùng AI để lừa lấy mật khẩu.",
         "en": "Know that AI helps spot unusual access, but criminals also use AI to trick people into giving passwords."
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
         "vi": "account",
         "en": "account"
        },
        {
         "vi": "/əˈkaʊnt/",
         "en": "/əˈkaʊnt/"
        },
        {
         "vi": "tài khoản",
         "en": "tài khoản"
        }
       ],
       [
        {
         "vi": "authenticate",
         "en": "authenticate"
        },
        {
         "vi": "/ɔːˈθentɪkeɪt/",
         "en": "/ɔːˈθentɪkeɪt/"
        },
        {
         "vi": "xác thực",
         "en": "xác thực"
        }
       ],
       [
        {
         "vi": "permission",
         "en": "permission"
        },
        {
         "vi": "/pəˈmɪʃn/",
         "en": "/pəˈmɪʃn/"
        },
        {
         "vi": "quyền (được phép làm gì)",
         "en": "quyền (được phép làm gì)"
        }
       ],
       [
        {
         "vi": "policy",
         "en": "policy"
        },
        {
         "vi": "/ˈpɒləsi/",
         "en": "/ˈpɒləsi/"
        },
        {
         "vi": "chính sách",
         "en": "chính sách"
        }
       ],
       [
        {
         "vi": "log",
         "en": "log"
        },
        {
         "vi": "/lɒɡ/",
         "en": "/lɒɡ/"
        },
        {
         "vi": "nhật kí (hoạt động)",
         "en": "nhật kí (hoạt động)"
        }
       ],
       [
        {
         "vi": "incident",
         "en": "incident"
        },
        {
         "vi": "/ˈɪnsɪdənt/",
         "en": "/ˈɪnsɪdənt/"
        },
        {
         "vi": "sự cố",
         "en": "sự cố"
        }
       ],
       [
        {
         "vi": "backup",
         "en": "backup"
        },
        {
         "vi": "/ˈbækʌp/",
         "en": "/ˈbækʌp/"
        },
        {
         "vi": "bản sao lưu; sao lưu",
         "en": "bản sao lưu; sao lưu"
        }
       ],
       [
        {
         "vi": "restore",
         "en": "restore"
        },
        {
         "vi": "/rɪˈstɔː(r)/",
         "en": "/rɪˈstɔː(r)/"
        },
        {
         "vi": "khôi phục",
         "en": "khôi phục"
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
     "account",
     "/əˈkaʊnt/",
     "tài khoản"
    ],
    [
     "authenticate",
     "/ɔːˈθentɪkeɪt/",
     "xác thực"
    ],
    [
     "permission",
     "/pəˈmɪʃn/",
     "quyền (được phép làm gì)"
    ],
    [
     "policy",
     "/ˈpɒləsi/",
     "chính sách"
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
    "vi": "Tình huống: tỉ số bị sửa",
    "en": "Problem: a changed score"
   },
   "khoi": [
    {
     "p": {
      "vi": "Sau trận chung kết, tỉ số trên trang bị đổi từ 2–1 thành 1–2. Hoá ra mật khẩu tài khoản ban tổ chức là 123456 và được dán trên bàn. Hôm sau ổ cứng máy chủ hỏng, chưa ai sao lưu.",
      "en": "After the final, the score on the site changes from 2–1 to 1–2. The organisers' password was 123456, stuck on a desk. The next day the server disk fails, with no backup."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai vấn đề ở đây là gì?",
       "en": "What two problems are there?"
      },
      "chon": [
       {
        "vi": "Bảo mật kém (mật khẩu yếu, lộ) và chưa bảo đảm an toàn (không sao lưu).",
        "en": "Weak security (a weak, exposed password) and no safety (no backup)."
       },
       {
        "vi": "Máy tính chạy chậm.",
        "en": "A slow computer."
       },
       {
        "vi": "Thiếu cầu thủ.",
        "en": "Not enough players."
       },
       {
        "vi": "Sai kiểu dữ liệu.",
        "en": "Wrong data types."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bảo mật: ai được làm gì. An toàn: dữ liệu không sai, không mất.",
       "en": "Security: who may do what. Safety: data not wrong or lost."
      }
     }
    }
   ],
   "giang": [
    [
     "Who may do what, and what if it breaks?",
     "Ai được làm gì, và hỏng thì sao?"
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
      "vi": "Lệnh nào cho tài khoản guest chỉ được xem dữ liệu CSDL music?",
      "en": "Which statement lets guest only view the music database?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. GRANT SELECT ON music.* TO 'guest';",
       "en": "A. GRANT SELECT ON music.* TO 'guest';"
      },
      {
       "vi": "B. GRANT ALL PRIVILEGES ON music.* TO 'guest';",
       "en": "B. GRANT ALL PRIVILEGES ON music.* TO 'guest';"
      },
      {
       "vi": "C. DELETE FROM music;",
       "en": "C. DELETE FROM music;"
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
       "vi": "Bảo mật và an toàn hệ cơ sở dữ liệu – trang tự học Tin 11 Bài 15",
       "en": "Database security and safety – Tin 11 Lesson 15 self-study page"
      },
      "url": "../tin-hoc/tin11-bai15.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng phân quyền bốn nhóm, các câu GRANT, chương trình kiểm tra quyền, bảng sự cố và chương trình sao lưu, khôi phục.",
      "ds": [
       {
        "vi": "Đọc bảng phân quyền bốn nhóm người dùng của trang web âm nhạc; ghi nhóm nào cần đăng nhập.",
        "en": "Read the four user groups of the music site; note which must log in."
       },
       {
        "vi": "Chạy chương trình kiểm tra quyền; thử cho guest xoá dữ liệu và xem bị từ chối.",
        "en": "Run the permission checker; try a guest delete and see it refused."
       },
       {
        "vi": "Chạy chương trình sao lưu và khôi phục bằng SQLite: xoá nhầm một dòng rồi khôi phục từ bản sao.",
        "en": "Run the SQLite backup and restore: delete a row by mistake, then restore it."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Least privilege: give only what is needed.",
     "Chỉ cấp đúng quyền cần dùng."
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
        "vi": "Sự cố",
        "en": "Incident"
       },
       {
        "vi": "Cách hạn chế, khắc phục",
        "en": "Prevention and remedy"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mất điện, điện yếu",
         "en": "Power cut, low voltage"
        },
        {
         "vi": "bộ lưu điện (UPS)",
         "en": "a UPS"
        }
       ],
       [
        {
         "vi": "Thiết bị lưu trữ hết tuổi thọ",
         "en": "Worn-out storage"
        },
        {
         "vi": "theo dõi, thay kịp thời, có dự phòng",
         "en": "monitor, replace, keep spares"
        }
       ],
       [
        {
         "vi": "Lỗi phần mềm, thao tác nhầm",
         "en": "Software bugs, mistakes"
        },
        {
         "vi": "phân quyền chặt, sao lưu định kì",
         "en": "strict rights, regular backups"
        }
       ],
       [
        {
         "vi": "Virus, tấn công mạng",
         "en": "Viruses, attacks"
        },
        {
         "vi": "tường lửa, diệt virus, cập nhật",
         "en": "firewall, antivirus, updates"
        }
       ],
       [
        {
         "vi": "Cháy nổ, thiên tai",
         "en": "Fire, disasters"
        },
        {
         "vi": "cất bản sao lưu ở nơi khác",
         "en": "keep backups elsewhere"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Back up, and keep a copy elsewhere.",
     "Sao lưu, và cất một bản ở nơi khác."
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
    "vi": "Tài khoản, xác thực và phân quyền",
    "en": "Accounts, authentication and rights"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tài khoản",
        "en": "Account"
       },
       {
        "vi": "Quyền (ví dụ)",
        "en": "Rights (example)"
       }
      ],
      "hang": [
       [
        {
         "vi": "guest",
         "en": "guest"
        },
        {
         "vi": "chỉ xem: SELECT",
         "en": "view only: SELECT"
        }
       ],
       [
        {
         "vi": "moderator",
         "en": "moderator"
        },
        {
         "vi": "SELECT, INSERT, UPDATE, DELETE; không đổi cấu trúc bảng",
         "en": "SELECT, INSERT, UPDATE, DELETE; no table changes"
        }
       ],
       [
        {
         "vi": "admin",
         "en": "admin"
        },
        {
         "vi": "toàn quyền; cấp, thu hồi quyền cho người khác",
         "en": "full rights; grants and revokes for others"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Bảo mật hệ CSDL là ngăn chặn các truy cập không được phép. Người dùng phải có tài khoản và đăng nhập (xác thực) để hệ thống biết họ thuộc nhóm nào; quyền được cấp bằng GRANT, thu hồi bằng REVOKE.",
      "en": "Database security blocks unauthorised access. Users need accounts and must log in (authenticate) so the system knows their group; rights are given with GRANT and removed with REVOKE."
     }
    }
   ],
   "giang": [
    [
     "Log in, then act within your rights.",
     "Đăng nhập, rồi làm trong phạm vi quyền."
    ]
   ],
   "meo": "Năng lực số: bảo vệ tài khoản, tôn trọng quyền truy cập, sao lưu dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Bảo mật và an toàn",
    "en": "Security and safety"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Bảo mật hệ CSDL là ngăn chặn truy cập không được phép: tài khoản, xác thực, phân quyền theo nhóm (GRANT, REVOKE).",
       "en": "Database security blocks unauthorised access: accounts, authentication, group rights (GRANT, REVOKE)."
      },
      {
       "vi": "Bảo đảm an toàn là để dữ liệu không sai lệch, mất mát khi có sự cố phần cứng, phần mềm, thao tác nhầm, tấn công, thiên tai.",
       "en": "Safety keeps data from errors and loss during hardware or software faults, mistakes, attacks or disasters."
      },
      {
       "vi": "Sao lưu định kì và cất bản sao ở nơi khác là biện pháp quan trọng nhất để khôi phục dữ liệu.",
       "en": "Regular backups kept somewhere else are the key to restoring data."
      }
     ]
    }
   ],
   "giang": [
    [
     "Lock the gate, keep a spare key elsewhere.",
     "Khoá cổng cẩn thận, cất chìa dự phòng ở nơi khác."
    ]
   ],
   "lenh": [
    [
     "Say backup and restore in English.",
     "Nói sao lưu và khôi phục bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "authenticate",
     "/ɔːˈθentɪkeɪt/",
     "xác thực"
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
    "vi": "Ví dụ: phân quyền cho trang giải đấu",
    "en": "Example: rights for the tournament site"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Khán giả (guest): chỉ SELECT xem lịch và tỉ số.",
       "en": "Fans (guest): SELECT only, to view fixtures and scores."
      },
      {
       "vi": "Trọng tài (moderator): INSERT, UPDATE tỉ số trận mình bắt.",
       "en": "Referees (moderator): INSERT, UPDATE scores of their matches."
      },
      {
       "vi": "Trưởng ban tổ chức (admin): toàn quyền, sao lưu mỗi tối, cất bản sao trên một ổ khác.",
       "en": "Head organiser (admin): full rights, backs up nightly to another drive."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Match rights to roles.",
     "Quyền theo vai trò."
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
      "vi": "Câu hỏi: sao lưu CSDL giải đấu thế nào cho an toàn? Chatbot trả lời: Chỉ cần chép tệp CSDL thành một tệp khác trong cùng thư mục trên ổ cứng máy chủ là đủ an toàn.",
      "en": "Question: how should I back up the tournament database safely? The chatbot says: Just copy the database file to another file in the same folder on the server disk; that's safe enough."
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
        "vi": "Bản sao nằm cùng ổ cứng sẽ mất cùng lúc khi ổ hỏng, cháy nổ hay bị tấn công; phải sao lưu định kì và cất ở nơi khác.",
        "en": "A copy on the same disk is lost with it in a failure, fire or attack; back up regularly and store elsewhere."
       },
       {
        "vi": "Đúng, cùng thư mục là an toàn.",
        "en": "It's right; the same folder is safe."
       },
       {
        "vi": "Sai vì không cần sao lưu.",
        "en": "Wrong because backups aren't needed."
       },
       {
        "vi": "Sai vì phải in ra giấy.",
        "en": "Wrong because it must be printed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu dòng Cháy nổ, thiên tai trong bảng sự cố.",
       "en": "Check the fire and disasters row in the incidents table."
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
       "vi": "Mất điện đột ngột làm hỏng dữ liệu đang ghi. Biện pháp hạn chế là gì?",
       "en": "A sudden power cut damages data being written. What helps?"
      },
      "chon": [
       {
        "vi": "Dùng bộ lưu điện (UPS).",
        "en": "Use a UPS."
       },
       {
        "vi": "Cấp quyền admin cho mọi người.",
        "en": "Give everyone admin rights."
       },
       {
        "vi": "Xoá bớt bảng.",
        "en": "Delete some tables."
       },
       {
        "vi": "Đổi kiểu dữ liệu.",
        "en": "Change data types."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi sự cố có cách hạn chế riêng.",
       "en": "Each incident has its own remedy."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 15 practice test with solutions on Góc Lý Tin."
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
    "vi": "Kế hoạch bảo mật, an toàn cho CLB",
    "en": "A security and safety plan for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập bảng tài khoản và quyền cho CSDL của CLB (cầu thủ, huấn luyện viên, quản trị).",
       "en": "Make an accounts and rights table for the club database (players, coaches, admin)."
      },
      {
       "vi": "Viết các câu GRANT tương ứng.",
       "en": "Write the matching GRANT statements."
      },
      {
       "vi": "Lập lịch sao lưu và nơi cất bản sao; trình bày bằng tiếng Anh.",
       "en": "Plan backup times and storage places; present it in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên cấp quyền xoá bảng cho mọi người dù họ tin cậy?",
      "en": "Discuss: why not give everyone the right to drop tables, even trusted people?"
     }
    }
   ],
   "giang": [
    [
     "Share your plan.",
     "Chia sẻ kế hoạch."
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
        "account",
        "tài khoản"
       ],
       [
        "authenticate",
        "xác thực"
       ],
       [
        "permission",
        "quyền (được phép làm gì)"
       ],
       [
        "policy",
        "chính sách"
       ],
       [
        "log",
        "nhật kí (hoạt động)"
       ],
       [
        "incident",
        "sự cố"
       ],
       [
        "backup",
        "bản sao lưu; sao lưu"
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
       "vi": "Bảo mật khác an toàn hệ CSDL thế nào?",
       "en": "How does security differ from safety?"
      },
      {
       "vi": "GRANT dùng để làm gì?",
       "en": "What does GRANT do?"
      },
      {
       "vi": "Vì sao cất bản sao lưu ở nơi khác?",
       "en": "Why keep backups somewhere else?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: bảo mật ngăn truy cập trái phép; an toàn giữ dữ liệu không sai, không mất khi có sự cố.",
      "en": "Answer to question 1: security blocks unauthorised access; safety keeps data correct and safe from loss in incidents."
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
      "vi": "Bài sau: công việc quản trị CSDL. Về nhà hoàn thành kế hoạch và làm đề tự luyện.",
      "en": "Next lesson: database administration. At home, finish the plan and do the practice test."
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
