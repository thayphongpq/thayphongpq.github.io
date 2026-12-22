/* Bài giảng song ngữ – Bài 16. Công việc quản trị cơ sở dữ liệu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai16.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: quản trị CSDL là các hoạt động bảo đảm việc sử dụng CSDL thông suốt, an toàn, hiệu quả, CSDL luôn sẵn sàng khi cần; người làm là nhà quản trị CSDL (DBA); việc chính: cài đặt và cập nhật hệ QTCSDL, tạo lập và điều chỉnh CSDL, bảo đảm tài nguyên, bảo đảm an toàn bảo mật; người làm phần mềm thiết kế dữ liệu, người sử dụng cập nhật dữ liệu, DBA sao lưu dữ liệu.
   Bài cũ tin11-bai16 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai16-moi",
 "tomTat": "../tin-hoc/tin11-bai16.html",
 "tieuDe": {
  "vi": "Bài 16. Công việc quản trị cơ sở dữ liệu (khung Góc Lý Tin)",
  "en": "Lesson 16. Database administration (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; trang tuyển dụng việc làm (chỉ xem minh hoạ).",
     "en": "Computers with Python; a job website (demo only)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 16 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên các công việc của DBA. Lớp khá: Mức 3 – nhóm đọc một tin tuyển dụng tiếng Anh và trình bày yêu cầu bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 16 in English. New classes: Level 1 – only the word list and the names of the DBA's jobs. Stronger classes: Level 3 – groups read an English job advert and present its requirements in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 16; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "administrator",
     "am": "/ədˈmɪnɪstreɪtə(r)/",
     "nghia": "nhà quản trị",
     "cau": "A database administrator keeps the database running."
    },
    {
     "tu": "install",
     "am": "/ɪnˈstɔːl/",
     "nghia": "cài đặt",
     "cau": "First the DBA installs MySQL on the server."
    },
    {
     "tu": "resource",
     "am": "/rɪˈzɔːs/",
     "nghia": "tài nguyên",
     "cau": "Storage, servers and the network are resources."
    },
    {
     "tu": "performance",
     "am": "/pəˈfɔːməns/",
     "nghia": "hiệu năng",
     "cau": "The DBA checks the performance of slow queries."
    },
    {
     "tu": "responsibility",
     "am": "/rɪˌspɒnsəˈbɪləti/",
     "nghia": "trách nhiệm",
     "cau": "Backing up data is the DBA's responsibility."
    },
    {
     "tu": "skill",
     "am": "/skɪl/",
     "nghia": "kĩ năng",
     "cau": "Problem-solving is an important skill."
    },
    {
     "tu": "certificate",
     "am": "/səˈtɪfɪkət/",
     "nghia": "chứng chỉ",
     "cau": "She has an Oracle database certificate."
    },
    {
     "tu": "recruit",
     "am": "/rɪˈkruːt/",
     "nghia": "tuyển dụng",
     "cau": "Banks are recruiting database administrators."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả công việc",
       "en": "Describing a job"
      },
      "mau": [
       "A DBA is responsible for installing and updating the DBMS.",
       "Every day, a DBA checks the backups and the log."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu yêu cầu",
       "en": "Stating requirements"
      },
      "mau": [
       "A DBA needs to be good at SQL.",
       "Employers require a degree in IT and good English."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói về dự định",
       "en": "Talking about plans"
      },
      "mau": [
       "I would like to study Information Systems because I enjoy working with data.",
       "To become a DBA, I need to practise SQL and improve my English."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc cảnh báo của chương trình kiểm tra CSDL hằng ngày, khi so khớp kĩ năng của mình với một tin tuyển dụng tiếng Anh và khi nói về dự định nghề nghiệp.",
     "en": "Ss use English when they read the warnings of a daily database check program, when they match their own skills with an English job advert and when they talk about career plans."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm quản trị CSDL, nhà quản trị CSDL (DBA) và các công việc chính; kiến thức, kĩ năng, phẩm chất cần có; nơi đào tạo; nhu cầu nhân lực.",
     "en": "What database administration and a DBA are, and the main jobs; the knowledge, skills and qualities needed; where to study; demand for workers."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả công việc, nêu yêu cầu tuyển dụng, nói về dự định của bản thân.",
     "en": "Use the frames in b) to describe the job, state job requirements and talk about your own plans."
    },
    "cognition": {
     "vi": "Phân loại công việc theo người chịu trách nhiệm; so sánh yêu cầu tuyển dụng với năng lực bản thân; đánh giá độ tin cậy của thông tin tuyển dụng.",
     "en": "Sort jobs by who is responsible; compare job requirements with your own skills; judge how reliable job information is."
    },
    "culture": {
     "vi": "Tôn trọng nghề hỗ trợ “thầm lặng”; có ý thức trách nhiệm với dữ liệu; cảnh giác với tin tuyển dụng đòi nộp tiền.",
     "en": "Respect behind-the-scenes jobs; take responsibility for data; watch out for job adverts that ask for money."
    }
   },
   "phieu": {
    "tomTat": [
     "Database administration means making sure a database is used smoothly, safely and efficiently, and is always ready when needed. The person who does it is a database administrator (DBA).",
     "A DBA installs and updates the DBMS, creates and adjusts the database, makes sure there are enough resources, and keeps the data safe and secure.",
     "A DBA needs knowledge of databases, DBMSs, SQL, database design, operating systems, networks and hardware, and should be careful, responsible, good at solving problems, at teamwork, at self-study and at English.",
     "DBAs study Information Technology, Information Systems, Management Information Systems or Data Science, or take certificate courses. Demand is growing because of digital transformation."
    ],
    "viDu": {
     "de": "Who is mainly responsible for each job: (1) designing the data; (2) entering new data; (3) backing up the data?",
     "buoc": [
      "Step 1 – Designing tables and keys is part of building the software, so (1) belongs to the software developers.",
      "Step 2 – Entering data is daily use of the management software, so (2) belongs to the users.",
      "Step 3 – Keeping data safe is administration, so (3) belongs to the database administrator."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which job belongs to a database administrator?",
      "chon": [
       "Selling the software",
       "Backing up the database regularly",
       "Entering every student's marks",
       "Teaching English"
      ],
      "dung": 1,
      "dap": "B. Backing up the database regularly."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "administrator",
        "nhà quản trị"
       ],
       [
        "resource",
        "tài nguyên"
       ],
       [
        "certificate",
        "chứng chỉ"
       ],
       [
        "recruit",
        "tuyển dụng"
       ]
      ],
      "dap": "1 – nhà quản trị; 2 – tài nguyên; 3 – chứng chỉ; 4 – tuyển dụng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A DBA must be careful because one wrong action can delete a whole organisation's data.",
        "dung": true
       },
       {
        "en": "A DBA never needs to talk to other people.",
        "dung": false
       },
       {
        "en": "Most DBMS documents and certificates are in English.",
        "dung": true
       },
       {
        "en": "A job advert that asks you to pay a fee first is always safe.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A job advert lists 8 requirements. You meet 5 of them. What percentage do you meet, and how many skills do you still need?",
      "dap": "5 / 8 = 62.5%; 3 skills still needed."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the demand for DBAs keeps growing.",
      "dap": "Because of digital transformation, almost every organisation now has a database, and databases are getting bigger and more complex, with higher security needs, so organisations need professional administrators."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 16; bài giảng của thầy."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm quản trị CSDL và các công việc chính của nhà quản trị CSDL.",
      "en": "Explains database administration and the main jobs of a DBA."
     },
     {
      "vi": "Kể được kiến thức, kĩ năng, phẩm chất cần có và nơi đào tạo.",
      "en": "Lists the knowledge, skills and qualities needed and where to study."
     },
     {
      "vi": "Tìm kiếm và đánh giá được thông tin tuyển dụng, hướng nghiệp.",
      "en": "Searches for and judges job and career information."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng be responsible for, need to, would like to để nói về nghề và dự định.",
      "en": "Uses be responsible for, need to and would like to about jobs and plans."
     },
     {
      "vi": "Dùng đúng administrator, install, certificate, recruit.",
      "en": "Uses administrator, install, certificate and recruit correctly."
     }
    ],
    "exit": [
     {
      "vi": "Kể hai công việc chính của nhà quản trị CSDL.",
      "en": "Name two main jobs of a DBA."
     },
     {
      "vi": "Viết một câu tiếng Anh về một kĩ năng em cần rèn để làm DBA.",
      "en": "Write one English sentence about a skill you need to become a DBA."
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
     "vi": "Trang tin-hoc/tin11-bai16.html.",
     "en": "Page tin-hoc/tin11-bai16.html."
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
     "vi": "Kiến thức: công việc quản trị CSDL",
     "en": "Explain: database administration"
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
    "vi": "Bài 16. Công việc quản trị cơ sở dữ liệu",
    "en": "Lesson 16. Database administration"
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
      "vi": "Giải bóng đá học sinh mở rộng ra cả tỉnh, CSDL lớn dần, cần người chuyên trách → làm theo trang tự học: các công việc chính của nhà quản trị CSDL (DBA), chương trình một buổi sáng của DBA, ba nhóm đối tượng và trách nhiệm, kiến thức kĩ năng cần có → phản biện câu trả lời của AI rằng cập nhật dữ liệu hằng ngày là việc chính của DBA",
      "en": "The student tournament grows province-wide and its database needs a specialist → follow the self-study page: a DBA's main jobs, a DBA's morning program, three groups and their responsibilities, the skills needed → question an AI saying daily data entry is the DBA's main job"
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
     "Good morning, class. Every team has a kit manager the fans never see, but without him there are no boots or shirts on match day. Databases have one too: the database administrator.",
     "Chào cả lớp. Đội bóng nào cũng có người lo trang phục mà khán giả không thấy, nhưng thiếu người đó thì ngày thi đấu không có giày, áo. CSDL cũng có một người như vậy: nhà quản trị CSDL."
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
     "administrator",
     "/ədˈmɪnɪstreɪtə(r)/",
     "nhà quản trị"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai16.html. Dòng Nghiên cứu, tư vấn trong bảng công việc là phần thêm của bài giảng, không có trong SGK. Có thể giới thiệu thêm chứng chỉ quản trị CSDL của các hãng như phần đọc thêm, không bắt buộc. Bài cũ (tin11-bai16) vẫn giữ để so sánh."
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
       "vi": "**Nêu** các công việc chính của nhà quản trị CSDL.",
       "en": "**State** the main jobs of a database administrator."
      },
      {
       "vi": "**Phân biệt** trách nhiệm chính của ba nhóm: người làm phần mềm, người sử dụng, DBA; nêu kiến thức, kĩ năng cần có.",
       "en": "**Tell apart** the main responsibilities of developers, users and DBAs; list the skills needed."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** nghề quản trị CSDL.",
       "en": "**Describe in Vietnamese and in English** the job of a DBA."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện mô tả sai công việc của DBA.",
       "en": "**Judge an AI answer**: spot a wrong job description for a DBA."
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
         "vi": "Kiến thức song ngữ: công việc quản trị CSDL",
         "en": "Key ideas in two languages: database administration"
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
         "vi": "Tìm kiếm thông tin hướng nghiệp, tuyển dụng trên mạng; đánh giá độ tin cậy; tránh tin tuyển dụng lừa đảo.",
         "en": "Search online for career and job information; judge how reliable it is; avoid fake job adverts."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI đang thay đổi công việc của nhà quản trị CSDL và kĩ năng nào vẫn cần con người.",
         "en": "Know how AI is changing the DBA's work and which skills still need people."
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
         "vi": "administrator",
         "en": "administrator"
        },
        {
         "vi": "/ədˈmɪnɪstreɪtə(r)/",
         "en": "/ədˈmɪnɪstreɪtə(r)/"
        },
        {
         "vi": "nhà quản trị",
         "en": "nhà quản trị"
        }
       ],
       [
        {
         "vi": "install",
         "en": "install"
        },
        {
         "vi": "/ɪnˈstɔːl/",
         "en": "/ɪnˈstɔːl/"
        },
        {
         "vi": "cài đặt",
         "en": "cài đặt"
        }
       ],
       [
        {
         "vi": "resource",
         "en": "resource"
        },
        {
         "vi": "/rɪˈzɔːs/",
         "en": "/rɪˈzɔːs/"
        },
        {
         "vi": "tài nguyên",
         "en": "tài nguyên"
        }
       ],
       [
        {
         "vi": "performance",
         "en": "performance"
        },
        {
         "vi": "/pəˈfɔːməns/",
         "en": "/pəˈfɔːməns/"
        },
        {
         "vi": "hiệu năng",
         "en": "hiệu năng"
        }
       ],
       [
        {
         "vi": "responsibility",
         "en": "responsibility"
        },
        {
         "vi": "/rɪˌspɒnsəˈbɪləti/",
         "en": "/rɪˌspɒnsəˈbɪləti/"
        },
        {
         "vi": "trách nhiệm",
         "en": "trách nhiệm"
        }
       ],
       [
        {
         "vi": "skill",
         "en": "skill"
        },
        {
         "vi": "/skɪl/",
         "en": "/skɪl/"
        },
        {
         "vi": "kĩ năng",
         "en": "kĩ năng"
        }
       ],
       [
        {
         "vi": "certificate",
         "en": "certificate"
        },
        {
         "vi": "/səˈtɪfɪkət/",
         "en": "/səˈtɪfɪkət/"
        },
        {
         "vi": "chứng chỉ",
         "en": "chứng chỉ"
        }
       ],
       [
        {
         "vi": "recruit",
         "en": "recruit"
        },
        {
         "vi": "/rɪˈkruːt/",
         "en": "/rɪˈkruːt/"
        },
        {
         "vi": "tuyển dụng",
         "en": "tuyển dụng"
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
     "administrator",
     "/ədˈmɪnɪstreɪtə(r)/",
     "nhà quản trị"
    ],
    [
     "install",
     "/ɪnˈstɔːl/",
     "cài đặt"
    ],
    [
     "resource",
     "/rɪˈzɔːs/",
     "tài nguyên"
    ],
    [
     "performance",
     "/pəˈfɔːməns/",
     "hiệu năng"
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
    "vi": "Tình huống: CSDL giải đấu cấp tỉnh",
    "en": "Problem: a province-wide tournament database"
   },
   "khoi": [
    {
     "p": {
      "vi": "Giải đấu có 120 đội, hàng nghìn cầu thủ. Có hôm máy chủ đầy ổ đĩa, trang không cập nhật được; có lúc cần thêm bảng thẻ phạt mà không ai dám sửa cấu trúc CSDL.",
      "en": "The tournament has 120 teams and thousands of players. One day the server disk fills up and nothing updates; later a red-card table is needed but nobody dares change the structure."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ai nên lo những việc này?",
       "en": "Who should handle this?"
      },
      "chon": [
       {
        "vi": "Nhà quản trị CSDL chuyên trách.",
        "en": "A dedicated database administrator."
       },
       {
        "vi": "Khán giả.",
        "en": "The fans."
       },
       {
        "vi": "Trọng tài.",
        "en": "The referees."
       },
       {
        "vi": "Mỗi đội tự lo.",
        "en": "Each team on its own."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "CSDL lớn cần người hiểu hết và chịu trách nhiệm.",
       "en": "A big database needs someone who understands it and is responsible."
      }
     }
    }
   ],
   "giang": [
    [
     "Big data needs a keeper.",
     "CSDL lớn cần người trông coi."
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
      "vi": "Trong ba nhóm đối tượng, ai chịu trách nhiệm chính việc sao lưu dữ liệu?",
      "en": "Of the three groups, who is mainly responsible for backups?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Người quản trị CSDL",
       "en": "A. The database administrator"
      },
      {
       "vi": "B. Người sử dụng phần mềm",
       "en": "B. The software user"
      },
      {
       "vi": "C. Người làm phần mềm",
       "en": "C. The software developer"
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
       "vi": "Công việc quản trị cơ sở dữ liệu – trang tự học Tin 11 Bài 16",
       "en": "Database administration – Tin 11 Lesson 16 self-study page"
      },
      "url": "../tin-hoc/tin11-bai16.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng công việc của DBA, chương trình một buổi sáng của DBA, bảng ba nhóm đối tượng và bảng kiến thức cần có.",
      "ds": [
       {
        "vi": "Đọc bảng các công việc chính của DBA; với mỗi việc, nêu một ví dụ ở CSDL giải đấu.",
        "en": "Read the DBA jobs table; give a tournament example for each job."
       },
       {
        "vi": "Chạy chương trình một buổi sáng của DBA với 40 0 2 rồi với 90 3 15; ghi các cảnh báo.",
        "en": "Run the DBA morning program with 40 0 2, then 90 3 15; note the warnings."
       },
       {
        "vi": "Đọc bảng ba nhóm đối tượng và kiến thức cần có; tìm trên mạng một tin tuyển dụng DBA (chỉ đọc).",
        "en": "Read the three groups and the skills table; find one DBA job advert online (read only)."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Check, warn, act.",
     "Kiểm tra, cảnh báo, xử lí."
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
        "vi": "Việc của DBA",
        "en": "DBA job"
       },
       {
        "vi": "Ví dụ ở CSDL giải đấu",
        "en": "Tournament example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cài đặt, cập nhật hệ QTCSDL",
         "en": "Install and update the DBMS"
        },
        {
         "vi": "cài MySQL, cài bản vá lỗi",
         "en": "install MySQL and patches"
        }
       ],
       [
        {
         "vi": "Tạo lập, điều chỉnh CSDL",
         "en": "Create and adjust the database"
        },
        {
         "vi": "thêm bảng thẻ phạt khi giải đổi điều lệ",
         "en": "add a red-card table when rules change"
        }
       ],
       [
        {
         "vi": "Bảo đảm tài nguyên",
         "en": "Ensure resources"
        },
        {
         "vi": "theo dõi dung lượng ổ đĩa, đường truyền",
         "en": "watch disk space and bandwidth"
        }
       ],
       [
        {
         "vi": "Bảo đảm an toàn, bảo mật",
         "en": "Ensure safety and security"
        },
        {
         "vi": "phân quyền, ghi nhật kí, sao lưu",
         "en": "rights, logs, backups"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Behind every smooth website is a DBA.",
     "Sau mỗi trang web chạy êm là một DBA."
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
    "vi": "Ba nhóm đối tượng và kiến thức của DBA",
    "en": "Three groups and a DBA's knowledge"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nhóm",
        "en": "Group"
       },
       {
        "vi": "Trách nhiệm chính",
        "en": "Main responsibility"
       }
      ],
      "hang": [
       [
        {
         "vi": "Người làm phần mềm",
         "en": "Software developers"
        },
        {
         "vi": "thiết kế dữ liệu",
         "en": "design the data"
        }
       ],
       [
        {
         "vi": "Người sử dụng phần mềm quản lí",
         "en": "Software users"
        },
        {
         "vi": "cập nhật dữ liệu",
         "en": "update the data"
        }
       ],
       [
        {
         "vi": "Người quản trị CSDL",
         "en": "Database administrators"
        },
        {
         "vi": "sao lưu dữ liệu",
         "en": "back up the data"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "DBA cần hiểu hệ điều hành, phần cứng, hệ QTCSDL; mô hình dữ liệu (nhất là mô hình quan hệ), thiết kế CSDL, SQL; mạng máy tính và bảo mật. SQL là công cụ làm việc hằng ngày của nhà quản trị.",
      "en": "A DBA needs operating systems, hardware and DBMSs; data models (especially relational), database design and SQL; networks and security. SQL is a DBA's everyday tool."
     }
    }
   ],
   "giang": [
    [
     "Design, use, administer.",
     "Thiết kế, sử dụng, quản trị."
    ]
   ],
   "meo": "Năng lực số: hiểu vai trò nghề nghiệp; trách nhiệm với dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quản trị CSDL",
    "en": "Database administration"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Quản trị CSDL là các hoạt động bảo đảm CSDL dùng thông suốt, an toàn, hiệu quả, luôn sẵn sàng; người làm là nhà quản trị CSDL (DBA).",
       "en": "Database administration keeps a database running smoothly, safely and efficiently, always available; the person is the DBA."
      },
      {
       "vi": "Việc chính: cài đặt và cập nhật hệ QTCSDL; tạo lập và điều chỉnh CSDL; bảo đảm tài nguyên; bảo đảm an toàn, bảo mật.",
       "en": "Main jobs: install and update the DBMS; create and adjust the database; ensure resources; ensure safety and security."
      },
      {
       "vi": "Người làm phần mềm thiết kế dữ liệu, người sử dụng cập nhật dữ liệu, DBA sao lưu dữ liệu.",
       "en": "Developers design the data, users update it, DBAs back it up."
      }
     ]
    }
   ],
   "giang": [
    [
     "A quiet job that keeps data alive.",
     "Nghề lặng lẽ giữ cho dữ liệu sống."
    ]
   ],
   "lenh": [
    [
     "Say database administrator in English.",
     "Nói nhà quản trị CSDL bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "administrator",
     "/ədˈmɪnɪstreɪtə(r)/",
     "nhà quản trị"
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
    "vi": "Ví dụ: chương trình một buổi sáng của DBA",
    "en": "Example: a DBA's morning program"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập 40 0 2: ổ đĩa dùng 40% (dưới 80%), bản sao lưu cũ 0 ngày (không quá 1), 2 lần đăng nhập sai (dưới 10): không có cảnh báo.",
       "en": "Enter 40 0 2: disk 40% used (under 80%), backup 0 days old (not over 1), 2 failed logins (under 10): no warnings."
      },
      {
       "vi": "Nhập 90 3 15: ba cảnh báo về ổ đĩa, sao lưu trễ và đăng nhập sai nhiều lần.",
       "en": "Enter 90 3 15: three warnings about the disk, a late backup and many failed logins."
      },
      {
       "vi": "Mỗi cảnh báo ứng với một việc của DBA: bảo đảm tài nguyên, sao lưu, bảo mật.",
       "en": "Each warning matches a DBA job: resources, backups, security."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Each warning, one job.",
     "Mỗi cảnh báo, một việc cần làm."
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
      "vi": "Câu hỏi: nhà quản trị CSDL ở giải đấu làm việc gì là chính? Chatbot trả lời: Việc chính của DBA là ngồi nhập tỉ số các trận hằng ngày, còn sao lưu là việc của trọng tài.",
      "en": "Question: what is the tournament DBA's main job? The chatbot says: The DBA mainly types in match scores every day; backups are the referees' job."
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
        "vi": "Cập nhật dữ liệu là việc chính của người sử dụng; DBA lo cài đặt, điều chỉnh CSDL, tài nguyên, an toàn bảo mật và sao lưu.",
        "en": "Updating data is mainly the users' job; the DBA handles installation, structure, resources, security and backups."
       },
       {
        "vi": "Đúng, DBA chủ yếu nhập dữ liệu.",
        "en": "It's right; DBAs mostly enter data."
       },
       {
        "vi": "Sai vì DBA thiết kế áo đấu.",
        "en": "Wrong because DBAs design kits."
       },
       {
        "vi": "Sai vì giải đấu không cần CSDL.",
        "en": "Wrong because tournaments need no database."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng ba nhóm đối tượng trên trang tự học.",
       "en": "Check the three groups table on the self-study page."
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
       "vi": "Theo dõi dung lượng ổ đĩa máy chủ thuộc công việc nào của DBA?",
       "en": "Watching server disk space is which DBA job?"
      },
      "chon": [
       {
        "vi": "Bảo đảm tài nguyên.",
        "en": "Ensuring resources."
       },
       {
        "vi": "Thiết kế dữ liệu.",
        "en": "Designing data."
       },
       {
        "vi": "Nhập tỉ số.",
        "en": "Entering scores."
       },
       {
        "vi": "Làm phần mềm ứng dụng.",
        "en": "Building apps."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tài nguyên gồm dung lượng, máy chủ, đường truyền.",
       "en": "Resources include storage, servers and bandwidth."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 16 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 16 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hồ sơ nghề quản trị CSDL",
    "en": "A DBA career profile"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập hồ sơ nghề DBA: công việc, kiến thức, kĩ năng, phẩm chất.",
       "en": "Make a DBA career profile: jobs, knowledge, skills, qualities."
      },
      {
       "vi": "Đọc một tin tuyển dụng DBA và gạch chân các yêu cầu đã học trong chủ đề.",
       "en": "Read a DBA job advert and underline requirements met in this topic."
      },
      {
       "vi": "Giới thiệu nghề bằng tiếng Anh trong một phút.",
       "en": "Present the job in English in one minute."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: phẩm chất nào quan trọng nhất với người giữ dữ liệu của người khác?",
      "en": "Discuss: which quality matters most for someone who keeps other people's data?"
     }
    }
   ],
   "giang": [
    [
     "Share your career profile.",
     "Chia sẻ hồ sơ nghề."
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
        "administrator",
        "nhà quản trị"
       ],
       [
        "install",
        "cài đặt"
       ],
       [
        "resource",
        "tài nguyên"
       ],
       [
        "performance",
        "hiệu năng"
       ],
       [
        "responsibility",
        "trách nhiệm"
       ],
       [
        "skill",
        "kĩ năng"
       ],
       [
        "certificate",
        "chứng chỉ"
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
       "vi": "Quản trị CSDL là gì?",
       "en": "What is database administration?"
      },
      {
       "vi": "Kể hai công việc chính của DBA.",
       "en": "Name two main DBA jobs."
      },
      {
       "vi": "Ai chịu trách nhiệm chính việc thiết kế dữ liệu?",
       "en": "Who is mainly responsible for designing data?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: người làm phần mềm.",
      "en": "Answer to question 3: software developers."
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
      "vi": "Bài sau: thực hành quản trị CSDL trên máy tính. Về nhà hoàn thành hồ sơ nghề và làm đề tự luyện.",
      "en": "Next lesson: practising database administration on a computer. At home, finish the career profile and do the practice test."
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
