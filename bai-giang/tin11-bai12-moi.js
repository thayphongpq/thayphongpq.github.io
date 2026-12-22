/* Bài giảng song ngữ – Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: hệ QTCSDL là phần mềm cung cấp phương thức tạo lập, lưu trữ, cập nhật và truy xuất CSDL, đảm bảo bảo mật, an toàn và cung cấp công cụ để phần mềm ứng dụng khai thác CSDL; hệ CSDL gồm CSDL, hệ QTCSDL và các phần mềm ứng dụng.
   Bài cũ tin11-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai12-moi",
 "tomTat": "../tin-hoc/tin11-bai12.html",
 "tieuDe": {
  "vi": "Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu (khung Góc Lý Tin)",
  "en": "Lesson 12. Database management systems and database systems (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; trang tra cứu kết quả thi (chỉ xem minh hoạ).",
     "en": "Computers with Python; an exam results page (demo only)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 12 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên bốn nhóm chức năng. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh một hệ CSDL thực tế và ba thành phần của nó. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 12 in English. New classes: Level 1 – only the word list and the names of the four function groups. Stronger classes: Level 3 – groups present a real database system and its three parts in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 12; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "DBMS",
     "am": "/ˌdiː biː em ˈes/",
     "nghia": "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)",
     "cau": "MySQL is a DBMS."
    },
    {
     "tu": "define",
     "am": "/dɪˈfaɪn/",
     "nghia": "định nghĩa, khai báo",
     "cau": "First we define the tables and their fields."
    },
    {
     "tu": "constraint",
     "am": "/kənˈstreɪnt/",
     "nghia": "ràng buộc (dữ liệu)",
     "cau": "A constraint says book codes must be unique."
    },
    {
     "tu": "retrieve",
     "am": "/rɪˈtriːv/",
     "nghia": "truy xuất (dữ liệu)",
     "cau": "The DBMS retrieves all books with “11” in the title."
    },
    {
     "tu": "transaction",
     "am": "/trænˈzækʃn/",
     "nghia": "giao dịch",
     "cau": "Borrowing a book is one transaction: both steps happen or neither does."
    },
    {
     "tu": "application",
     "am": "/ˌæplɪˈkeɪʃn/",
     "nghia": "phần mềm ứng dụng",
     "cau": "The school app shows marks to parents."
    },
    {
     "tu": "centralised",
     "am": "/ˈsentrəlaɪzd/",
     "nghia": "tập trung",
     "cau": "A centralised database is stored in one place."
    },
    {
     "tu": "distributed",
     "am": "/dɪˈstrɪbjuːtɪd/",
     "nghia": "phân tán",
     "cau": "A bank uses a distributed database across many branches."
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
       "A DBMS is software that lets us create, update and retrieve a database.",
       "A database system consists of a database, a DBMS and applications."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "Setting a constraint belongs to the data definition group.",
       "Searching for a book is an example of retrieving data."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "A centralised database is simpler, but a distributed one is easier to expand.",
       "Unlike a DBMS, a database system includes applications."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc kết quả chương trình mô phỏng ràng buộc dữ liệu và giao dịch mượn sách, khi xếp chức năng vào nhóm và khi so sánh hệ CSDL tập trung với phân tán.",
     "en": "Ss use English when they read the output of programs on constraints and book-borrowing transactions, when they sort functions into groups and when they compare centralised and distributed systems."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm hệ QTCSDL và bốn nhóm chức năng; khái niệm hệ CSDL và ba thành phần; hệ CSDL tập trung và phân tán.",
     "en": "What a DBMS is and its four function groups; what a database system is and its three parts; centralised and distributed systems."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để định nghĩa, phân loại chức năng, so sánh hai loại hệ CSDL.",
     "en": "Use the frames in b) to define, classify functions and compare the two kinds of system."
    },
    "cognition": {
     "vi": "Xếp chức năng vào nhóm; phân biệt hệ QTCSDL với hệ CSDL; phân tích ưu, nhược điểm của hệ CSDL tập trung và phân tán.",
     "en": "Sort functions into groups; tell a DBMS from a database system; analyse strengths and weaknesses of centralised and distributed systems."
    },
    "culture": {
     "vi": "Tôn trọng quyền truy cập của từng người dùng; hiểu dữ liệu điểm thi, ngân hàng cần được bảo vệ.",
     "en": "Respect each user's access rights; understand that exam and bank data must be protected."
    }
   },
   "phieu": {
    "tomTat": [
     "A database management system (DBMS) is software for creating, storing, updating and retrieving a database, keeping it secure and safe, and letting applications use it.",
     "A DBMS has four function groups: data definition; updating and retrieving data; security and safety; and an application programming interface.",
     "A database system has three parts: the database, the DBMS that manages it, and the database applications.",
     "A centralised system stores all data in one place; a distributed system stores data on many connected computers in different places."
    ],
    "viDu": {
     "de": "Which function group does each job belong to: (1) the end date of a library card must be after the start date; (2) find the Informatics 11 book; (3) a reader may only search for books?",
     "buoc": [
      "Step 1 – A rule that data must follow is a constraint, so (1) is data definition.",
      "Step 2 – Searching is retrieving, so (2) is updating and retrieving data.",
      "Step 3 – Deciding who can do what is access control, so (3) is security and safety."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of these is a DBMS?",
      "chon": [
       "Microsoft Word",
       "MySQL",
       "Google Chrome",
       "Python"
      ],
      "dung": 1,
      "dap": "B. MySQL."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "constraint",
        "ràng buộc"
       ],
       [
        "transaction",
        "giao dịch"
       ],
       [
        "centralised",
        "tập trung"
       ],
       [
        "distributed",
        "phân tán"
       ]
      ],
      "dap": "1 – ràng buộc; 2 – giao dịch; 3 – tập trung; 4 – phân tán."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A DBMS and a database system are the same thing.",
        "dung": false
       },
       {
        "en": "Making regular backups is a security and safety function.",
        "dung": true
       },
       {
        "en": "In a centralised system, users must sit at the server.",
        "dung": false
       },
       {
        "en": "A distributed system keeps working when one site fails.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A library has 1 copy of a book. Two readers try to borrow it at the same time. How many loans can the DBMS accept, and how many copies are left?",
      "dap": "One loan; 0 copies left (the other reader is told there are no copies)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a bank with many branches uses a distributed database.",
      "dap": "Data is kept near each branch, so access is fast; if one site fails the others keep working; and new branches can be added easily."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 12."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm hệ QTCSDL và bốn nhóm chức năng.",
      "en": "States what a DBMS is and its four function groups."
     },
     {
      "vi": "Nêu được ba thành phần của hệ CSDL.",
      "en": "Names the three parts of a database system."
     },
     {
      "vi": "Phân biệt được hệ CSDL tập trung và phân tán.",
      "en": "Tells centralised and distributed systems apart."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng DBMS, constraint, retrieve, transaction.",
      "en": "Uses DBMS, constraint, retrieve and transaction correctly."
     },
     {
      "vi": "So sánh với but / unlike.",
      "en": "Compares with but / unlike."
     }
    ],
    "exit": [
     {
      "vi": "Viết ba thành phần của một hệ CSDL bằng tiếng Anh.",
      "en": "Write the three parts of a database system in English."
     },
     {
      "vi": "Cho một ví dụ về hệ CSDL phân tán.",
      "en": "Give one example of a distributed database system."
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
     "vi": "Trang tin-hoc/tin11-bai12.html.",
     "en": "Page tin-hoc/tin11-bai12.html."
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
     "vi": "Kiến thức: hệ quản trị CSDL và hệ CSDL",
     "en": "Explain: DBMS and database systems"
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
    "vi": "Bài 12. Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu",
    "en": "Lesson 12. Database management systems and database systems"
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
      "vi": "Trang tra cứu lịch thi đấu của giải bóng đá học sinh cần cập nhật tỉ số, cho khán giả tra cứu nhưng không cho sửa → làm theo trang tự học: hệ QTCSDL tí hon kiểm tra ràng buộc, hai bạn cùng mượn cuốn sách cuối cùng (giao dịch), tra cứu điểm thi vào lớp 10 → bốn nhóm chức năng của hệ QTCSDL và ba thành phần của hệ CSDL → phản biện câu trả lời của AI rằng hệ QTCSDL chính là CSDL",
      "en": "The student tournament's results page must update scores and let fans look them up without editing → follow the self-study page: a tiny DBMS checking constraints, two readers borrowing the last copy (transactions), looking up entrance exam results → the four DBMS function groups and three parts of a database system → question an AI saying the DBMS is the database"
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
     "Good morning, class. A stadium has a pitch, a groundskeeper and gates for the fans. A database system has three parts too. Today we meet them.",
     "Chào cả lớp. Sân vận động có mặt sân, người chăm sân và cổng cho khán giả. Hệ CSDL cũng có ba thành phần. Hôm nay ta làm quen với chúng."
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
     "DBMS",
     "/ˌdiː biː em ˈes/",
     "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai12.html. MySQL, SQL Server, Oracle là ví dụ hệ QTCSDL quen thuộc; không bắt buộc cài đặt trong bài này. Hai chương trình Python trên trang mô phỏng ràng buộc và giao dịch, không cần hệ QTCSDL thật. Bài cũ (tin11-bai12) vẫn giữ để so sánh."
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
       "vi": "**Trình bày** chức năng của hệ QTCSDL: định nghĩa dữ liệu, cập nhật và truy xuất, bảo mật và an toàn, giao diện lập trình ứng dụng.",
       "en": "**Present** DBMS functions: data definition, update and retrieval, security, an application programming interface."
      },
      {
       "vi": "**Phân biệt** CSDL, hệ QTCSDL và hệ CSDL; nêu ví dụ hệ CSDL.",
       "en": "**Tell apart** a database, a DBMS and a database system; give examples."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** các thành phần của một hệ CSDL.",
       "en": "**Describe in Vietnamese and in English** the parts of a database system."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm lẫn giữa CSDL và hệ QTCSDL.",
       "en": "**Judge an AI answer**: spot confusion between a database and a DBMS."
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
         "vi": "Kiến thức song ngữ: hệ quản trị CSDL và hệ CSDL",
         "en": "Key ideas in two languages: DBMS and database systems"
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
         "vi": "Nhận ra hệ CSDL trong ứng dụng hằng ngày; thử ràng buộc dữ liệu và giao dịch bằng chương trình; hiểu vì sao cần phân quyền và sao lưu.",
         "en": "Spot database systems in everyday apps; try constraints and transactions with programs; understand why access rights and backups matter."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết trợ lí AI có thể chuyển câu hỏi thành yêu cầu gửi hệ QTCSDL, nhưng vẫn phải theo quyền truy cập và cần được kiểm tra.",
         "en": "Know that AI assistants can turn questions into requests for a DBMS, but they must follow access rights and be checked."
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
         "vi": "DBMS",
         "en": "DBMS"
        },
        {
         "vi": "/ˌdiː biː em ˈes/",
         "en": "/ˌdiː biː em ˈes/"
        },
        {
         "vi": "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)",
         "en": "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)"
        }
       ],
       [
        {
         "vi": "define",
         "en": "define"
        },
        {
         "vi": "/dɪˈfaɪn/",
         "en": "/dɪˈfaɪn/"
        },
        {
         "vi": "định nghĩa, khai báo",
         "en": "định nghĩa, khai báo"
        }
       ],
       [
        {
         "vi": "constraint",
         "en": "constraint"
        },
        {
         "vi": "/kənˈstreɪnt/",
         "en": "/kənˈstreɪnt/"
        },
        {
         "vi": "ràng buộc (dữ liệu)",
         "en": "ràng buộc (dữ liệu)"
        }
       ],
       [
        {
         "vi": "retrieve",
         "en": "retrieve"
        },
        {
         "vi": "/rɪˈtriːv/",
         "en": "/rɪˈtriːv/"
        },
        {
         "vi": "truy xuất (dữ liệu)",
         "en": "truy xuất (dữ liệu)"
        }
       ],
       [
        {
         "vi": "transaction",
         "en": "transaction"
        },
        {
         "vi": "/trænˈzækʃn/",
         "en": "/trænˈzækʃn/"
        },
        {
         "vi": "giao dịch",
         "en": "giao dịch"
        }
       ],
       [
        {
         "vi": "application",
         "en": "application"
        },
        {
         "vi": "/ˌæplɪˈkeɪʃn/",
         "en": "/ˌæplɪˈkeɪʃn/"
        },
        {
         "vi": "phần mềm ứng dụng",
         "en": "phần mềm ứng dụng"
        }
       ],
       [
        {
         "vi": "centralised",
         "en": "centralised"
        },
        {
         "vi": "/ˈsentrəlaɪzd/",
         "en": "/ˈsentrəlaɪzd/"
        },
        {
         "vi": "tập trung",
         "en": "tập trung"
        }
       ],
       [
        {
         "vi": "distributed",
         "en": "distributed"
        },
        {
         "vi": "/dɪˈstrɪbjuːtɪd/",
         "en": "/dɪˈstrɪbjuːtɪd/"
        },
        {
         "vi": "phân tán",
         "en": "phân tán"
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
     "DBMS",
     "/ˌdiː biː em ˈes/",
     "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)"
    ],
    [
     "define",
     "/dɪˈfaɪn/",
     "định nghĩa, khai báo"
    ],
    [
     "constraint",
     "/kənˈstreɪnt/",
     "ràng buộc (dữ liệu)"
    ],
    [
     "retrieve",
     "/rɪˈtriːv/",
     "truy xuất (dữ liệu)"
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
    "vi": "Tình huống: trang kết quả giải đấu",
    "en": "Problem: the tournament results page"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ban tổ chức nhập tỉ số sau mỗi trận; hàng trăm học sinh vào xem cùng lúc. Có bạn muốn tự sửa tỉ số đội mình, có lúc mất điện giữa chừng khi đang nhập.",
      "en": "Organisers enter each score after the match; hundreds of students look at once. Some want to change their own team's score, and power sometimes cuts out mid-entry."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phần mềm nào lo việc lưu, đọc, ghi và phân quyền dữ liệu?",
       "en": "Which software stores, reads, writes and controls access to data?"
      },
      "chon": [
       {
        "vi": "Hệ quản trị CSDL.",
        "en": "The DBMS."
       },
       {
        "vi": "Trình duyệt web.",
        "en": "The web browser."
       },
       {
        "vi": "Phần mềm soạn thảo.",
        "en": "The word processor."
       },
       {
        "vi": "Hệ điều hành điện thoại.",
        "en": "The phone's operating system."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Người dùng chỉ nêu yêu cầu; hệ QTCSDL làm thay.",
       "en": "Users just ask; the DBMS does the work."
      }
     }
    }
   ],
   "giang": [
    [
     "The DBMS stands between users and files.",
     "Hệ QTCSDL đứng giữa người dùng và tệp dữ liệu."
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
      "vi": "Hệ QTCSDL từ chối thẻ thư viện có ngày kết thúc trước ngày bắt đầu là nhờ chức năng nào?",
      "en": "The DBMS rejects a card ending before it starts thanks to which function?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ràng buộc trong định nghĩa dữ liệu",
       "en": "A. Constraints in data definition"
      },
      {
       "vi": "B. Sao lưu dự phòng",
       "en": "B. Backup"
      },
      {
       "vi": "C. Giao diện lập trình ứng dụng",
       "en": "C. The programming interface"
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
       "vi": "Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu – trang tự học Tin 11 Bài 12",
       "en": "DBMS and database systems – Tin 11 Lesson 12 self-study page"
      },
      "url": "../tin-hoc/tin11-bai12.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu hai chương trình Python (ràng buộc; giao dịch), bảng bốn nhóm chức năng và bảng ví dụ hệ CSDL.",
      "ds": [
       {
        "vi": "Chạy hệ QTCSDL tí hon: xem vì sao thẻ T02 bị từ chối; thử thêm một thẻ hợp lệ.",
        "en": "Run the tiny DBMS: see why card T02 is rejected; add a valid card."
       },
       {
        "vi": "Chạy chương trình hai bạn cùng mượn cuốn sách cuối cùng; xem giao dịch quay lui khi mất điện.",
        "en": "Run the last-copy program; watch the transaction roll back when power fails."
       },
       {
        "vi": "Đọc hoạt động tra cứu điểm thi; chỉ ra CSDL, hệ QTCSDL và phần mềm ứng dụng.",
        "en": "Read the exam lookup activity; point out the database, DBMS and application."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "All or nothing: that is a transaction.",
     "Làm trọn hoặc không làm gì: đó là giao dịch."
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
        "vi": "Nhóm chức năng",
        "en": "Function group"
       },
       {
        "vi": "Gồm",
        "en": "Includes"
       }
      ],
      "hang": [
       [
        {
         "vi": "Định nghĩa dữ liệu",
         "en": "Data definition"
        },
        {
         "vi": "khai báo CSDL, sửa kiến trúc, ràng buộc",
         "en": "declare, restructure, constraints"
        }
       ],
       [
        {
         "vi": "Cập nhật và truy xuất",
         "en": "Update and retrieve"
        },
        {
         "vi": "thêm, sửa, xoá; tìm, sắp xếp, lọc, tổng hợp",
         "en": "add, edit, delete; search, sort, filter, total"
        }
       ],
       [
        {
         "vi": "Bảo mật, an toàn",
         "en": "Security"
        },
        {
         "vi": "quyền truy cập, giao dịch, sao lưu",
         "en": "access rights, transactions, backups"
        }
       ],
       [
        {
         "vi": "Giao diện lập trình ứng dụng",
         "en": "API"
        },
        {
         "vi": "phần mềm khác gửi yêu cầu tới hệ QTCSDL",
         "en": "other software sends requests"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Four jobs, one manager.",
     "Bốn nhóm việc, một người quản trị."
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
    "vi": "Hệ cơ sở dữ liệu",
    "en": "Database systems"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Hệ cơ sở dữ liệu** gồm ba thành phần: **CSDL**, **hệ QTCSDL** quản trị CSDL đó và các **phần mềm ứng dụng** CSDL.",
      "en": "A **database system** has three parts: the **database**, the **DBMS** that manages it, and the **database applications**."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Hệ CSDL",
        "en": "System"
       },
       {
        "vi": "CSDL",
        "en": "Database"
       },
       {
        "vi": "Phần mềm ứng dụng",
        "en": "Application"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quản lí điểm",
         "en": "School marks"
        },
        {
         "vi": "học sinh, môn học, điểm",
         "en": "students, subjects, marks"
        },
        {
         "vi": "sổ điểm điện tử, trang tra cứu",
         "en": "e-mark book, lookup site"
        }
       ],
       [
        {
         "vi": "Tra cứu điểm thi lớp 10",
         "en": "Grade 10 exam results"
        },
        {
         "vi": "thí sinh, điểm thi",
         "en": "candidates, scores"
        },
        {
         "vi": "trang web tra cứu",
         "en": "lookup website"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Database + DBMS + apps = database system.",
     "CSDL + hệ QTCSDL + phần mềm ứng dụng = hệ CSDL."
    ]
   ],
   "meo": "Năng lực số: nhận biết hệ CSDL trong ứng dụng hằng ngày; hiểu phân quyền và sao lưu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hệ QTCSDL và hệ CSDL",
    "en": "DBMS and database systems"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hệ QTCSDL là phần mềm tạo lập, lưu trữ, cập nhật, truy xuất CSDL, đảm bảo bảo mật, an toàn và cung cấp công cụ cho phần mềm ứng dụng.",
       "en": "A DBMS creates, stores, updates and retrieves databases, keeps them secure and offers tools to applications."
      },
      {
       "vi": "Bốn nhóm chức năng: định nghĩa dữ liệu; cập nhật và truy xuất; bảo mật, an toàn (quyền truy cập, giao dịch, sao lưu); giao diện lập trình ứng dụng.",
       "en": "Four function groups: data definition; update and retrieval; security (access, transactions, backups); an API."
      },
      {
       "vi": "Hệ CSDL gồm CSDL, hệ QTCSDL và các phần mềm ứng dụng CSDL.",
       "en": "A database system is the database, the DBMS and its applications."
      }
     ]
    }
   ],
   "giang": [
    [
     "Know the three parts.",
     "Nắm chắc ba thành phần."
    ]
   ],
   "lenh": [
    [
     "Say DBMS and transaction in English.",
     "Nói hệ QTCSDL và giao dịch bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "transaction",
     "/trænˈzækʃn/",
     "giao dịch"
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
    "vi": "Ví dụ: hệ CSDL của giải bóng đá",
    "en": "Example: a tournament database system"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "CSDL: các bảng đội, cầu thủ, trận đấu, tỉ số.",
       "en": "Database: teams, players, matches, scores."
      },
      {
       "vi": "Hệ QTCSDL: ví dụ MySQL; ràng buộc tỉ số không âm; ban tổ chức được sửa, khán giả chỉ xem.",
       "en": "DBMS: for example MySQL; scores can't be negative; organisers edit, fans only view."
      },
      {
       "vi": "Phần mềm ứng dụng: trang web lịch thi đấu và bảng xếp hạng.",
       "en": "Application: the fixtures and standings website."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Fans read, organisers write.",
     "Khán giả xem, ban tổ chức sửa."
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
      "vi": "Câu hỏi: CSDL và hệ QTCSDL khác nhau thế nào? Chatbot trả lời: Không khác gì cả, MySQL chính là CSDL điểm của trường, hai từ chỉ cùng một thứ.",
      "en": "Question: how is a database different from a DBMS? The chatbot says: They're the same; MySQL is the school's mark database, both words mean one thing."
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
        "vi": "CSDL là dữ liệu được tổ chức; hệ QTCSDL (như MySQL) là phần mềm quản trị dữ liệu đó; cùng phần mềm ứng dụng chúng tạo thành hệ CSDL.",
        "en": "The database is the organised data; the DBMS (like MySQL) is software managing it; with applications they form a database system."
       },
       {
        "vi": "Đúng, hai từ là một.",
        "en": "It's right; they're the same."
       },
       {
        "vi": "Sai vì MySQL là trình duyệt.",
        "en": "Wrong because MySQL is a browser."
       },
       {
        "vi": "Sai vì CSDL là phần cứng.",
        "en": "Wrong because a database is hardware."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu định nghĩa và bảng ví dụ hệ CSDL trên trang tự học.",
       "en": "Check the definition and examples on the self-study page."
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
       "vi": "Mất điện giữa lúc ghi phiếu mượn, hệ QTCSDL quay lui để dữ liệu vẫn khớp. Đó là chức năng gì?",
       "en": "Power fails mid-loan and the DBMS rolls back so data still matches. Which function is this?"
      },
      "chon": [
       {
        "vi": "Kiểm soát giao dịch.",
        "en": "Transaction control."
       },
       {
        "vi": "Định nghĩa dữ liệu.",
        "en": "Data definition."
       },
       {
        "vi": "Tìm kiếm.",
        "en": "Searching."
       },
       {
        "vi": "Sắp xếp.",
        "en": "Sorting."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giao dịch làm trọn hoặc không làm gì.",
       "en": "A transaction is all or nothing."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 12 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 12 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sơ đồ hệ CSDL của giải đấu",
    "en": "A diagram of the tournament system"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ sơ đồ ba thành phần của hệ CSDL giải đấu và người dùng của từng phần.",
       "en": "Draw the three parts of the tournament system and who uses each."
      },
      {
       "vi": "Ghi hai ràng buộc và hai quyền truy cập cần khai báo.",
       "en": "Write two constraints and two access rules to declare."
      },
      {
       "vi": "Thuyết minh sơ đồ bằng tiếng Anh trong một phút.",
       "en": "Explain the diagram in English in one minute."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao trang tra cứu điểm không cho thí sinh sửa điểm?",
      "en": "Discuss: why can't candidates edit scores on the lookup site?"
     }
    }
   ],
   "giang": [
    [
     "Share your diagram.",
     "Chia sẻ sơ đồ."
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
        "DBMS",
        "hệ quản trị cơ sở dữ liệu (hệ QTCSDL)"
       ],
       [
        "define",
        "định nghĩa, khai báo"
       ],
       [
        "constraint",
        "ràng buộc (dữ liệu)"
       ],
       [
        "retrieve",
        "truy xuất (dữ liệu)"
       ],
       [
        "transaction",
        "giao dịch"
       ],
       [
        "application",
        "phần mềm ứng dụng"
       ],
       [
        "centralised",
        "tập trung"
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
       "vi": "Hệ QTCSDL là gì?",
       "en": "What is a DBMS?"
      },
      {
       "vi": "Hệ CSDL gồm những thành phần nào?",
       "en": "What are the parts of a database system?"
      },
      {
       "vi": "Kể một biện pháp bảo mật, an toàn của hệ QTCSDL.",
       "en": "Name one DBMS security measure."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: CSDL, hệ QTCSDL, phần mềm ứng dụng. Câu 3: ví dụ quyền truy cập, giao dịch, sao lưu.",
      "en": "Answer to question 2: database, DBMS, applications. Question 3: for example access rights, transactions, backups."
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
      "vi": "Bài sau: cơ sở dữ liệu quan hệ. Về nhà hoàn thành sơ đồ và làm đề tự luyện.",
      "en": "Next lesson: relational databases. At home, finish the diagram and do the practice test."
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
