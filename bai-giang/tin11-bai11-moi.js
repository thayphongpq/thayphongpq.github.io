/* Bài giảng song ngữ – Bài 11. Cơ sở dữ liệu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai11.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: dư thừa dữ liệu là lưu lặp lại, dẫn tới lỗi không nhất quán; dữ liệu cần độc lập với phần mềm; CSDL là tập hợp các dữ liệu có liên quan với nhau, được lưu trữ có tổ chức trên hệ thống máy tính; thuộc tính: không dư thừa, độc lập, toàn vẹn, nhất quán, bảo mật và an toàn.
   Bài cũ tin11-bai11 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai11-moi",
 "tomTat": "../tin-hoc/tin11-bai11.html",
 "tieuDe": {
  "vi": "Bài 11. Cơ sở dữ liệu (khung Góc Lý Tin)",
  "en": "Lesson 11. Databases (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; bảng điểm ví dụ trên trang tự học.",
     "en": "Computers with Python; the sample mark tables on the self-study page."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 11 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên năm thuộc tính. Lớp khá: Mức 3 – nhóm giải thích bằng tiếng Anh một thuộc tính với ví dụ thư viện trường. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 11 in English. New classes: Level 1 – only the word list and the names of the five properties. Stronger classes: Level 3 – groups explain one property in English with the school library example. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "database",
     "am": "/ˈdeɪtəbeɪs/",
     "nghia": "cơ sở dữ liệu (CSDL)",
     "cau": "The school database stores students, subjects and marks."
    },
    {
     "tu": "redundancy",
     "am": "/rɪˈdʌndənsi/",
     "nghia": "sự dư thừa (dữ liệu)",
     "cau": "Storing the same mark twice is data redundancy."
    },
    {
     "tu": "inconsistency",
     "am": "/ˌɪnkənˈsɪstənsi/",
     "nghia": "sự không nhất quán",
     "cau": "Redundancy can lead to inconsistency."
    },
    {
     "tu": "consistency",
     "am": "/kənˈsɪstənsi/",
     "nghia": "tính nhất quán",
     "cau": "Consistency means one piece of data has one value everywhere."
    },
    {
     "tu": "independence",
     "am": "/ˌɪndɪˈpendəns/",
     "nghia": "tính độc lập",
     "cau": "Data independence lets many programs share the same data."
    },
    {
     "tu": "integrity",
     "am": "/ɪnˈteɡrəti/",
     "nghia": "tính toàn vẹn",
     "cau": "Integrity means a mark must be from 0 to 10."
    },
    {
     "tu": "security",
     "am": "/sɪˈkjʊərəti/",
     "nghia": "tính bảo mật, an toàn",
     "cau": "Security stops students from editing their own marks."
    },
    {
     "tu": "backup",
     "am": "/ˈbækʌp/",
     "nghia": "bản sao lưu",
     "cau": "The school makes a backup of the database every week."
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
       "A database is a collection of related data stored in an organised way on a computer system.",
       "Redundancy means the same data is stored more than once."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu nguyên nhân – hậu quả",
       "en": "Cause and effect"
      },
      "mau": [
       "If we store the mark twice, we may forget to update one copy.",
       "Because the file format changed, the old program cannot read it."
      ]
     },
     {
      "chucNang": {
       "vi": "Cho ví dụ",
       "en": "Giving examples"
      },
      "mau": [
       "For example, a mark of 12 breaks the integrity rule.",
       "For example, only the Maths teacher can edit Maths marks."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc kết quả các chương trình mô phỏng dư thừa, phụ thuộc phần mềm, kiểm tra toàn vẹn và quyền truy cập, và khi lấy ví dụ với CSDL thư viện.",
     "en": "Ss use English when they read the output of programs on redundancy, software dependence, integrity and access rights, and when they give library database examples."
    }
   },
   "c4": {
    "content": {
     "vi": "Yêu cầu lưu trữ khoa học: hạn chế dư thừa, khắc phục không nhất quán, độc lập với phần mềm; khái niệm CSDL; năm thuộc tính cơ bản.",
     "en": "Requirements for organised storage: less redundancy, no inconsistency, independence from software; the idea of a database; five basic properties."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để định nghĩa, nêu nguyên nhân – hậu quả, cho ví dụ.",
     "en": "Use the frames in b) to define, explain cause and effect and give examples."
    },
    "cognition": {
     "vi": "Phân tích nguyên nhân mất nhất quán; phân biệt toàn vẹn và nhất quán; phân biệt lưu trùng lặp và sao lưu.",
     "en": "Analyse why data becomes inconsistent; tell integrity from consistency; tell duplicated storage from backups."
    },
    "culture": {
     "vi": "Tôn trọng quyền truy cập; không tự ý xem, sửa dữ liệu của người khác; có thói quen sao lưu.",
     "en": "Respect access rights; don't view or change other people's data without permission; make backups a habit."
    }
   },
   "phieu": {
    "tomTat": [
     "Storing data on a computer is not just copying paper records: it must be organised scientifically.",
     "Redundancy (storing data more than once) wastes space and can cause inconsistency (one piece of data with different values).",
     "Data should be stored independently of the programs that use it, so changing the storage does not break the programs.",
     "A database is a collection of related data stored in an organised way on a computer system. Its basic properties: no redundancy, independence, integrity, consistency, security and safety."
    ],
    "viDu": {
     "de": "Should we store the average mark column in the subject mark table?",
     "buoc": [
      "Step 1 – The average can be calculated from the other marks.",
      "Step 2 – Storing it is redundancy: if a mark changes and we forget the average, the data becomes inconsistent.",
      "Step 3 – So we do not store it; we calculate it when needed."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A mark of 12 is typed into the database. Which property is broken?",
      "chon": [
       "Independence",
       "Integrity",
       "Redundancy",
       "Backup"
      ],
      "dung": 1,
      "dap": "B. Integrity (a mark must be from 0 to 10)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "database",
        "cơ sở dữ liệu"
       ],
       [
        "redundancy",
        "dư thừa"
       ],
       [
        "integrity",
        "toàn vẹn"
       ],
       [
        "backup",
        "sao lưu"
       ]
      ],
      "dap": "1 – cơ sở dữ liệu; 2 – dư thừa; 3 – toàn vẹn; 4 – sao lưu."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Storing many copies inside the database makes it safer.",
        "dung": false
       },
       {
        "en": "Data that can be calculated does not need to be stored.",
        "dung": true
       },
       {
        "en": "With data independence, many programs can share one database.",
        "dung": true
       },
       {
        "en": "Integrity and consistency mean the same thing.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "Le Thai Anh has 9, 7, 8 and 9 in four subjects. What is the average, and should it be stored?",
      "dap": "(9 + 7 + 8 + 9) : 4 = 8.25; no, it can be calculated."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English how redundancy causes inconsistency.",
      "dap": "When the same data is stored in two places, we may update one place and forget the other, so the data has two different values."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 11."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được các yêu cầu tổ chức lưu trữ khoa học.",
      "en": "States the requirements for organised storage."
     },
     {
      "vi": "Phát biểu được khái niệm CSDL.",
      "en": "States the definition of a database."
     },
     {
      "vi": "Nêu và cho ví dụ được các thuộc tính cơ bản của CSDL.",
      "en": "Names and gives examples of the basic database properties."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng redundancy, consistency, integrity, security.",
      "en": "Uses redundancy, consistency, integrity and security correctly."
     },
     {
      "vi": "Nêu nguyên nhân – hậu quả với if / because.",
      "en": "Explains cause and effect with if / because."
     }
    ],
    "exit": [
     {
      "vi": "Viết định nghĩa CSDL bằng tiếng Anh.",
      "en": "Write the definition of a database in English."
     },
     {
      "vi": "Cho một ví dụ về tính toàn vẹn với CSDL thư viện.",
      "en": "Give one integrity example for a library database."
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
     "vi": "Trang tin-hoc/tin11-bai11.html.",
     "en": "Page tin-hoc/tin11-bai11.html."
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
     "vi": "Kiến thức: cơ sở dữ liệu",
     "en": "Explain: databases"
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
    "vi": "Bài 11. Cơ sở dữ liệu",
    "en": "Lesson 11. Databases"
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
      "vi": "Ban huấn luyện lưu danh sách cầu thủ ở ba tệp khác nhau, sửa chỗ này quên chỗ kia → làm theo trang tự học: dư thừa gây không nhất quán (Python), tệp đổi dấu phân cách làm phần mềm đọc sai, kiểm tra toàn vẹn và quyền truy cập → khái niệm và năm thuộc tính của CSDL → phản biện câu trả lời của AI rằng nên lưu thêm bản sao bảng điểm lớp cho tiện",
      "en": "The coaches keep the player list in three files and fix one but forget the others → follow the self-study page: redundancy causing inconsistency (Python), a changed separator breaking software, integrity and access checks → the definition and five properties of a database → question an AI advising an extra copy of the class mark table"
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
     "Good morning, class. If the team sheet says one thing and the coach's notebook says another, who plays on Saturday? Today we learn how databases keep one true version of the data.",
     "Chào cả lớp. Nếu danh sách đội ghi một đằng, sổ của huấn luyện viên ghi một nẻo, thứ Bảy ai ra sân? Hôm nay ta học cách cơ sở dữ liệu giữ một phiên bản đúng duy nhất của dữ liệu."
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
     "database",
     "/ˈdeɪtəbeɪs/",
     "cơ sở dữ liệu (CSDL)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai11.html. Bảng điểm trên trang là ví dụ của SGK. Khi nói về tính bảo mật, nhấn mạnh học sinh chỉ xem điểm của mình, không thử truy cập tài khoản người khác. Bài cũ (tin11-bai11) vẫn giữ để so sánh."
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
       "vi": "**Nêu** các yêu cầu tổ chức lưu trữ dữ liệu khoa học: hạn chế dư thừa, khắc phục không nhất quán, độc lập với phần mềm.",
       "en": "**State** what good data storage needs: little redundancy, no inconsistency, independence from software."
      },
      {
       "vi": "**Trình bày** khái niệm và các thuộc tính cơ bản của CSDL.",
       "en": "**Present** the definition and basic properties of a database."
      },
      {
       "vi": "**Định nghĩa và cho ví dụ bằng tiếng Việt và tiếng Anh**.",
       "en": "**Define and give examples in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện lời khuyên gây dư thừa dữ liệu.",
       "en": "**Judge an AI answer**: spot advice that causes redundancy."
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
         "vi": "Kiến thức song ngữ: cơ sở dữ liệu",
         "en": "Key ideas in two languages: databases"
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
         "vi": "Nhận ra dư thừa, lỗi không nhất quán; kiểm tra dữ liệu hợp lệ bằng chương trình; tôn trọng quyền truy cập; sao lưu dữ liệu.",
         "en": "Spot redundancy and inconsistency; check valid data with programs; respect access rights; back up data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI có thể giúp viết câu truy vấn CSDL nhưng phải tuân theo quyền truy cập và không được đưa dữ liệu cá nhân lên công cụ công cộng.",
         "en": "Know that AI can help write database queries but must follow access rights, and personal data must not go into public tools."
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
         "vi": "database",
         "en": "database"
        },
        {
         "vi": "/ˈdeɪtəbeɪs/",
         "en": "/ˈdeɪtəbeɪs/"
        },
        {
         "vi": "cơ sở dữ liệu (CSDL)",
         "en": "cơ sở dữ liệu (CSDL)"
        }
       ],
       [
        {
         "vi": "redundancy",
         "en": "redundancy"
        },
        {
         "vi": "/rɪˈdʌndənsi/",
         "en": "/rɪˈdʌndənsi/"
        },
        {
         "vi": "sự dư thừa (dữ liệu)",
         "en": "sự dư thừa (dữ liệu)"
        }
       ],
       [
        {
         "vi": "inconsistency",
         "en": "inconsistency"
        },
        {
         "vi": "/ˌɪnkənˈsɪstənsi/",
         "en": "/ˌɪnkənˈsɪstənsi/"
        },
        {
         "vi": "sự không nhất quán",
         "en": "sự không nhất quán"
        }
       ],
       [
        {
         "vi": "consistency",
         "en": "consistency"
        },
        {
         "vi": "/kənˈsɪstənsi/",
         "en": "/kənˈsɪstənsi/"
        },
        {
         "vi": "tính nhất quán",
         "en": "tính nhất quán"
        }
       ],
       [
        {
         "vi": "independence",
         "en": "independence"
        },
        {
         "vi": "/ˌɪndɪˈpendəns/",
         "en": "/ˌɪndɪˈpendəns/"
        },
        {
         "vi": "tính độc lập",
         "en": "tính độc lập"
        }
       ],
       [
        {
         "vi": "integrity",
         "en": "integrity"
        },
        {
         "vi": "/ɪnˈteɡrəti/",
         "en": "/ɪnˈteɡrəti/"
        },
        {
         "vi": "tính toàn vẹn",
         "en": "tính toàn vẹn"
        }
       ],
       [
        {
         "vi": "security",
         "en": "security"
        },
        {
         "vi": "/sɪˈkjʊərəti/",
         "en": "/sɪˈkjʊərəti/"
        },
        {
         "vi": "tính bảo mật, an toàn",
         "en": "tính bảo mật, an toàn"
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
         "vi": "bản sao lưu",
         "en": "bản sao lưu"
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
     "database",
     "/ˈdeɪtəbeɪs/",
     "cơ sở dữ liệu (CSDL)"
    ],
    [
     "redundancy",
     "/rɪˈdʌndənsi/",
     "sự dư thừa (dữ liệu)"
    ],
    [
     "inconsistency",
     "/ˌɪnkənˈsɪstənsi/",
     "sự không nhất quán"
    ],
    [
     "consistency",
     "/kənˈsɪstənsi/",
     "tính nhất quán"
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
    "vi": "Tình huống: ba danh sách cầu thủ",
    "en": "Problem: three player lists"
   },
   "khoi": [
    {
     "p": {
      "vi": "Số áo của Minh được ghi trong danh sách đội, phiếu đăng kí giải và sổ của huấn luyện viên. Minh đổi từ số 7 sang số 10, nhưng chỉ phiếu đăng kí được sửa. Ngày thi đấu, trọng tài và đội nhà dùng hai số khác nhau.",
      "en": "Minh's shirt number is in the team list, the entry form and the coach's book. He changes from 7 to 10, but only the entry form is updated. On match day the referee and the team use different numbers."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi này gọi là gì?",
       "en": "What is this error called?"
      },
      "chon": [
       {
        "vi": "Lỗi không nhất quán do dư thừa dữ liệu.",
        "en": "Inconsistency caused by redundancy."
       },
       {
        "vi": "Lỗi cú pháp.",
        "en": "A syntax error."
       },
       {
        "vi": "Lỗi bảo mật.",
        "en": "A security error."
       },
       {
        "vi": "Lỗi phần cứng.",
        "en": "A hardware error."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một dữ liệu lưu ở nhiều nơi, sửa một nơi là có hai giá trị.",
       "en": "One data item in many places; fix one and there are two values."
      }
     }
    }
   ],
   "giang": [
    [
     "Store it once, use it everywhere.",
     "Lưu một lần, dùng mọi nơi."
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
      "vi": "Phần mềm đọc tệp dấu phẩy bị lỗi khi tệp đổi sang dấu chấm phẩy. Yêu cầu nào bị vi phạm?",
      "en": "Software built for commas fails when the file uses semicolons. Which requirement is broken?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Độc lập với phần mềm",
       "en": "A. Independence from software"
      },
      {
       "vi": "B. Toàn vẹn",
       "en": "B. Integrity"
      },
      {
       "vi": "C. Bảo mật",
       "en": "C. Security"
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
       "vi": "Cơ sở dữ liệu – trang tự học Tin 11 Bài 11",
       "en": "Databases – Tin 11 Lesson 11 self-study page"
      },
      "url": "../tin-hoc/tin11-bai11.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu ba chương trình Python (dư thừa, cách lưu tệp, toàn vẹn và quyền truy cập) và bảng năm thuộc tính của CSDL.",
      "ds": [
       {
        "vi": "Chạy chương trình dư thừa: nhập điểm Toán mới cho Bình, xem dòng Inconsistent; đọc cách sửa bằng class_view.",
        "en": "Run the redundancy program: enter a new Maths mark for Bình, see the Inconsistent line; read the class_view fix."
       },
       {
        "vi": "Chạy chương trình cách lưu tệp: chọn old rồi new, ghi điều xảy ra.",
        "en": "Run the file-format program: choose old, then new, and note what happens."
       },
       {
        "vi": "Chạy chương trình kiểm tra toàn vẹn và quyền truy cập; thử nhập điểm 12 và xem điểm của bạn khác.",
        "en": "Run the integrity and access program; try a mark of 12 and try viewing another student's mark."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Constraints keep data honest.",
     "Ràng buộc giữ dữ liệu đúng."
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
        "vi": "Hiện tượng",
        "en": "What happens"
       },
       {
        "vi": "Yêu cầu",
        "en": "Requirement"
       }
      ],
      "hang": [
       [
        {
         "vi": "Sửa một bản, bản kia còn số cũ",
         "en": "One copy updated, the other not"
        },
        {
         "vi": "không dư thừa, nhất quán",
         "en": "no redundancy, consistency"
        }
       ],
       [
        {
         "vi": "Đổi dấu phân cách, phần mềm đọc sai",
         "en": "New separator breaks the software"
        },
        {
         "vi": "độc lập với phần mềm",
         "en": "independence from software"
        }
       ],
       [
        {
         "vi": "Nhập điểm 12 bị từ chối",
         "en": "A mark of 12 is rejected"
        },
        {
         "vi": "toàn vẹn",
         "en": "integrity"
        }
       ],
       [
        {
         "vi": "Học sinh không xem được điểm bạn khác",
         "en": "Students can't see others' marks"
        },
        {
         "vi": "bảo mật, an toàn",
         "en": "security"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each property solves one problem.",
     "Mỗi thuộc tính giải quyết một vấn đề."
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
    "vi": "Khái niệm và thuộc tính của CSDL",
    "en": "Database definition and properties"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Cơ sở dữ liệu** (CSDL, database) là một tập hợp các dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức trên hệ thống máy tính.",
      "en": "A **database** is a collection of related data stored in an organised way on a computer system."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thuộc tính",
        "en": "Property"
       },
       {
        "vi": "Ví dụ CSDL điểm",
        "en": "Mark database example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Không dư thừa",
         "en": "No redundancy"
        },
        {
         "vi": "không lưu bảng điểm lớp, cột điểm TB",
         "en": "no class table, no average column"
        }
       ],
       [
        {
         "vi": "Độc lập",
         "en": "Independence"
        },
        {
         "vi": "nhiều phần mềm dùng chung",
         "en": "many programs share it"
        }
       ],
       [
        {
         "vi": "Toàn vẹn",
         "en": "Integrity"
        },
        {
         "vi": "điểm từ 0 đến 10",
         "en": "marks from 0 to 10"
        }
       ],
       [
        {
         "vi": "Nhất quán",
         "en": "Consistency"
        },
        {
         "vi": "sửa điểm thì mọi nơi thấy điểm mới",
         "en": "a fixed mark shows everywhere"
        }
       ],
       [
        {
         "vi": "Bảo mật, an toàn",
         "en": "Security"
        },
        {
         "vi": "phân quyền, sao lưu định kì",
         "en": "access rights, regular backups"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One collection, organised and protected.",
     "Một tập hợp, có tổ chức, được bảo vệ."
    ]
   ],
   "meo": "Năng lực số: nhận ra dư thừa, kiểm tra dữ liệu hợp lệ, tôn trọng quyền truy cập, sao lưu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lưu trữ dữ liệu khoa học",
    "en": "Storing data scientifically"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lưu trữ trên máy phải tổ chức khoa học: hạn chế dư thừa, khắc phục lỗi không nhất quán, dữ liệu độc lập với phần mềm, lưu theo cấu trúc xác định.",
       "en": "Storage must be organised: little redundancy, no inconsistency, independence from software, a fixed structure."
      },
      {
       "vi": "CSDL là tập hợp các dữ liệu có liên quan với nhau, được lưu trữ có tổ chức trên hệ thống máy tính.",
       "en": "A database is a collection of related data stored in an organised way on a computer system."
      },
      {
       "vi": "Thuộc tính cơ bản: không dư thừa, độc lập, toàn vẹn, nhất quán, bảo mật và an toàn.",
       "en": "Basic properties: no redundancy, independence, integrity, consistency, security."
      }
     ]
    }
   ],
   "giang": [
    [
     "One truth, well kept.",
     "Một phiên bản đúng, được giữ cẩn thận."
    ]
   ],
   "lenh": [
    [
     "Say database and redundancy in English.",
     "Nói cơ sở dữ liệu và dư thừa bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "database",
     "/ˈdeɪtəbeɪs/",
     "cơ sở dữ liệu"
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
    "vi": "Ví dụ: CSDL của CLB bóng đá",
    "en": "Example: a football club database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bảng Cầu thủ lưu số áo một lần; danh sách đội, phiếu đăng kí đều lấy từ bảng này, nên đổi số áo là mọi nơi đổi theo.",
       "en": "A Players table stores the shirt number once; team lists and entry forms read it, so a change shows everywhere."
      },
      {
       "vi": "Ràng buộc: số áo từ 1 đến 99, không trùng nhau (toàn vẹn).",
       "en": "Constraint: shirt numbers 1 to 99, no duplicates (integrity)."
      },
      {
       "vi": "Cầu thủ chỉ xem thông tin của mình; huấn luyện viên mới được sửa (bảo mật).",
       "en": "Players see only their own data; only coaches can edit (security)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Design it once, trust it always.",
     "Thiết kế một lần, tin cậy lâu dài."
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
      "vi": "Câu hỏi: trong CSDL điểm, có nên lưu thêm một bảng điểm lớp và cột điểm trung bình cho tiện xem không? Chatbot trả lời: Nên, lưu càng nhiều bản sao càng an toàn, lúc cần thì có ngay mà không phải tính.",
      "en": "Question: in a mark database, should I also store a class table and an average column for convenience? The chatbot says: Yes, the more copies the safer, and you never need to calculate."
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
        "vi": "Lưu thêm bản sao và dữ liệu tính được gây dư thừa, dễ không nhất quán; bảng điểm lớp và điểm TB nên truy xuất khi cần; an toàn là nhờ sao lưu, không phải lưu trùng.",
        "en": "Extra copies and derived data cause redundancy and inconsistency; build the class table and averages when needed; safety comes from backups, not duplicates."
       },
       {
        "vi": "Đúng, càng nhiều bản sao càng tốt.",
        "en": "It's right; more copies are better."
       },
       {
        "vi": "Sai vì CSDL không lưu được điểm.",
        "en": "Wrong because databases can't store marks."
       },
       {
        "vi": "Sai vì phải in ra giấy.",
        "en": "Wrong because it must be printed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu thuộc tính Không dư thừa trên trang tự học.",
       "en": "Check the No redundancy property on the self-study page."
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
       "vi": "Điểm 12 bị từ chối khi nhập là nhờ thuộc tính nào?",
       "en": "Which property rejects a mark of 12?"
      },
      "chon": [
       {
        "vi": "Toàn vẹn.",
        "en": "Integrity."
       },
       {
        "vi": "Độc lập.",
        "en": "Independence."
       },
       {
        "vi": "Dư thừa.",
        "en": "Redundancy."
       },
       {
        "vi": "Chia sẻ.",
        "en": "Sharing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ràng buộc điểm từ 0 đến 10.",
       "en": "The 0 to 10 constraint."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 11 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 11 practice test with solutions on Góc Lý Tin."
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
    "vi": "Thiết kế CSDL cho CLB",
    "en": "Designing a club database"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Liệt kê các bảng cần có trong CSDL của CLB (cầu thủ, trận đấu, điểm thể lực).",
       "en": "List the tables a club database needs (players, matches, fitness scores)."
      },
      {
       "vi": "Với mỗi bảng, ghi một ràng buộc toàn vẹn và một quy định quyền truy cập.",
       "en": "For each table, write one integrity constraint and one access rule."
      },
      {
       "vi": "Viết định nghĩa CSDL và năm thuộc tính bằng tiếng Anh.",
       "en": "Write the database definition and five properties in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: sao lưu khác lưu trùng ở điểm nào?",
      "en": "Discuss: how is a backup different from a duplicate?"
     }
    }
   ],
   "giang": [
    [
     "Share your design.",
     "Chia sẻ thiết kế của nhóm."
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
        "database",
        "cơ sở dữ liệu (CSDL)"
       ],
       [
        "redundancy",
        "sự dư thừa (dữ liệu)"
       ],
       [
        "inconsistency",
        "sự không nhất quán"
       ],
       [
        "consistency",
        "tính nhất quán"
       ],
       [
        "independence",
        "tính độc lập"
       ],
       [
        "integrity",
        "tính toàn vẹn"
       ],
       [
        "security",
        "tính bảo mật, an toàn"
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
       "vi": "CSDL là gì?",
       "en": "What is a database?"
      },
      {
       "vi": "Dư thừa dữ liệu dẫn tới lỗi gì?",
       "en": "What error does redundancy lead to?"
      },
      {
       "vi": "Kể ba thuộc tính cơ bản của CSDL.",
       "en": "Name three basic properties of a database."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: lỗi không nhất quán. Câu 3: ví dụ toàn vẹn, nhất quán, bảo mật.",
      "en": "Answer to question 2: inconsistency. Question 3: for example integrity, consistency, security."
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
      "vi": "Bài sau: hệ quản trị CSDL và hệ CSDL. Về nhà hoàn thành thiết kế CSDL của CLB và làm đề tự luyện.",
      "en": "Next lesson: database management systems and database systems. At home, finish the club database design and do the practice test."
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
