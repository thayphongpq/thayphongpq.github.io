/* Bài giảng song ngữ – Bài 34. Nghề phát triển phần mềm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai34.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: bảy công đoạn là điều tra khảo sát, phân tích hệ thống, thiết kế hệ thống, lập trình, kiểm thử, chuyển giao, bảo trì; quản trị dự án bao trùm. Bảo trì có thể là một vòng phát triển mới nên quá trình lặp lại. Kĩ sư phần mềm và lập trình viên khác nhau như kiến trúc sư và thợ xây. Muốn làm kĩ sư phần mềm cần học đại học về tin học hay CNTT.
   Bài cũ tin10-bai34 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai34-moi",
 "tieuDe": {
  "vi": "Bài 34. Nghề phát triển phần mềm (khung Góc Lý Tin)",
  "en": "Lesson 34. Software development as a career (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; phiếu bảy công đoạn và thẻ công việc in sẵn.",
     "en": "Computers or phones with Internet; a seven-stage sheet and printed job cards."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, mô tả các giai đoạn phát triển phần mềm và nói về nghề bằng tiếng Anh, Worksheet 34. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “First, … Then, …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, describing the stages of software development and talking about jobs in English, Worksheet 34. Beginner classes: Level 1 – only the word list and the frame “First, … Then, …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "software development",
     "am": "/ˈsɒftweə(r) dɪˈveləpmənt/",
     "nghia": "phát triển phần mềm",
     "cau": "Software development has seven stages."
    },
    {
     "tu": "developer",
     "am": "/dɪˈveləpə(r)/",
     "nghia": "người phát triển, lập trình viên",
     "cau": "A software developer writes and tests programs."
    },
    {
     "tu": "survey",
     "am": "/ˈsɜːveɪ/",
     "nghia": "khảo sát",
     "cau": "First, we survey what the shop needs."
    },
    {
     "tu": "system analysis",
     "am": "/ˈsɪstəm əˈnæləsɪs/",
     "nghia": "phân tích hệ thống",
     "cau": "System analysis finds the main requirements."
    },
    {
     "tu": "design",
     "am": "/dɪˈzaɪn/",
     "nghia": "thiết kế",
     "cau": "We design the data, functions and interface."
    },
    {
     "tu": "testing",
     "am": "/ˈtestɪŋ/",
     "nghia": "kiểm thử",
     "cau": "Testers look for bugs during testing."
    },
    {
     "tu": "maintenance",
     "am": "/ˈmeɪntənəns/",
     "nghia": "bảo trì",
     "cau": "Maintenance fixes bugs and adds new features."
    },
    {
     "tu": "project manager",
     "am": "/ˈprɒdʒekt ˈmænɪdʒə(r)/",
     "nghia": "người quản lí dự án",
     "cau": "The project manager plans and coordinates the team."
    },
    {
     "tu": "requirement",
     "am": "/rɪˈkwaɪəmənt/",
     "nghia": "yêu cầu",
     "cau": "The shop owner's requirements come first."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả quy trình",
       "en": "Describing a process"
      },
      "mau": [
       "First, we survey the requirements. Then we analyse the system.",
       "After testing, we deliver the software to the user."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả vai trò",
       "en": "Describing roles"
      },
      "mau": [
       "A tester finds bugs before the software is delivered.",
       "A project manager plans the work and checks the quality."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu kĩ năng",
       "en": "Naming skills"
      },
      "mau": [
       "Developers need good knowledge of algorithms and data structures.",
       "Teamwork and English are important for software jobs."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói về nghề nghiệp",
       "en": "Talking about careers"
      },
      "mau": [
       "I want to be a game developer because I love games.",
       "Software jobs are in high demand in Vietnam."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi mô tả các giai đoạn phát triển phần mềm, vai trò trong nhóm và nghề mình muốn làm.",
     "en": "Students use English when they describe the stages of software development, team roles and the job they want."
    }
   },
   "c4": {
    "content": {
     "vi": "Bảy giai đoạn phát triển phần mềm (khảo sát, phân tích, thiết kế, lập trình, kiểm thử, bàn giao, bảo trì); quản lí dự án; ba vai trò chính; kiến thức, kĩ năng; nơi học; các loại công việc; nhu cầu tuyển dụng.",
     "en": "Seven stages of software development (survey, analysis, design, programming, testing, delivery, maintenance); project management; three main roles; knowledge and skills; where to study; kinds of jobs; job demand."
    },
    "communication": {
     "vi": "Mô tả quy trình, mô tả vai trò, nêu kĩ năng, nói về nghề nghiệp.",
     "en": "Describe processes, describe roles, name skills, talk about careers."
    },
    "cognition": {
     "vi": "Sắp xếp các giai đoạn đúng thứ tự; ghép hoạt động với phẩm chất.",
     "en": "Put the stages in order; match activities with qualities."
    },
    "culture": {
     "vi": "Làm việc nhóm như một nhóm phần mềm; dùng trợ lí lập trình AI có trách nhiệm.",
     "en": "Work like a software team; use AI coding assistants responsibly."
    }
   },
   "phieu": {
    "tomTat": [
     "Software development has seven stages: survey, system analysis, design, programming, testing, delivery and maintenance.",
     "Project management plans the work, coordinates the team and controls quality.",
     "Three main roles: software engineers (developers), project managers and business analysts.",
     "Software developers need algorithms, data structures, programming, teamwork and English.",
     "Software jobs (web, mobile, games, AI) are in high demand; AI coding assistants help, but developers must check their code."
    ],
    "viDu": {
     "de": "Put the stages in order for a shop management app: testing, survey, programming, design, delivery.",
     "buoc": [
      "Step 1 – Survey: ask the shop owner what they need.",
      "Step 2 – Design, then programming.",
      "Step 3 – Testing, then delivery (and later maintenance)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which stage finds and fixes bugs before delivery?",
      "chon": [
       "Survey",
       "Design",
       "Testing",
       "Maintenance"
      ],
      "dung": 2,
      "dap": "C. Testing."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "survey",
        "khảo sát"
       ],
       [
        "requirement",
        "yêu cầu"
       ],
       [
        "maintenance",
        "bảo trì"
       ],
       [
        "project manager",
        "người quản lí dự án"
       ]
      ],
      "dap": "1 – khảo sát; 2 – yêu cầu; 3 – bảo trì; 4 – người quản lí dự án."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Software development is only writing code.",
        "dung": false
       },
       {
        "en": "Maintenance happens after delivery.",
        "dung": true
       },
       {
        "en": "Developers do not need to work in teams.",
        "dung": false
       },
       {
        "en": "We should check the code that AI suggests.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "The person who plans the work and coordinates the team is the project ______.",
      "dap": "manager."
     },
     {
      "loai": "giaiThich",
      "de": "Name three stages of software development in order. Write in English.",
      "dap": "Example: First, survey. Then, design. Finally, testing."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 34 (Nghề phát triển phần mềm)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng thứ tự các giai đoạn phát triển phần mềm.",
      "en": "Names the stages of software development in order."
     },
     {
      "vi": "Nêu được vai trò, kiến thức, kĩ năng, nơi học, cơ hội việc làm.",
      "en": "Names the roles, knowledge, skills, places to study and job opportunities."
     },
     {
      "vi": "Đóng vai lập trình viên và người kiểm thử.",
      "en": "Role-plays a programmer and a tester."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: survey, analysis, design, testing, maintenance, developer, project manager.",
      "en": "Uses the key words correctly: survey, analysis, design, testing, maintenance, developer, project manager."
     },
     {
      "vi": "Mô tả quy trình bằng First … Then … After that … Finally …",
      "en": "Describes a process with First … Then … After that … Finally …"
     }
    ],
    "exit": [
     {
      "vi": "Viết bảy giai đoạn phát triển phần mềm bằng tiếng Anh theo thứ tự.",
      "en": "Write the seven stages of software development in English in order."
     },
     {
      "vi": "Viết “I want to be a … because …”.",
      "en": "Write “I want to be a … because …”."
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
     "vi": "Đặt tình huống ứng dụng quản lí giải; dự đoán làm phần mềm có phải chỉ là viết mã.",
     "en": "Set the tournament app problem; predict whether software is only coding."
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
     "vi": "Đọc mục 1; xếp tám thẻ công việc của ứng dụng vào bảy công đoạn.",
     "en": "Read section 1; place eight app job cards into the seven stages."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai34.html; thẻ công việc.",
     "en": "Page tin-hoc/tin10-bai34.html; job cards."
    },
    "sanPham": {
     "vi": "Bảng xếp công đoạn.",
     "en": "A stage table."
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
     "vi": "Đọc mục 2; ghép lập trình viên, kĩ sư phần mềm, quản trị dự án với tố chất.",
     "en": "Read section 2; match programmer, software engineer and project manager to qualities."
    },
    "noiDung": {
     "vi": "Bảng ghép.",
     "en": "Matching table."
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
     "vi": "Kiến thức: nghề phát triển phần mềm",
     "en": "Explain: software development careers"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu công đoạn, vị trí, nơi học, lĩnh vực việc làm.",
     "en": "State the stages, roles, where to study and job areas."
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
     "vi": "Phản biện câu AI nói phần mềm chỉ là viết mã, làm xong là hết.",
     "en": "Question the AI saying software is just code and done once written."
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
     "vi": "Luyện tập; lập kế hoạch dự án ứng dụng nhỏ cho đội bóng lớp; củng cố từ vựng.",
     "en": "Practise; plan a small app project for the class team; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Kế hoạch dự án, phiếu ra lớp.",
     "en": "A project plan and exit tickets."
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
    "vi": "Chủ đề 6. Hướng nghiệp với tin học",
    "en": "Topic 6. Careers in computing"
   },
   "tieu": {
    "vi": "Bài 34. Nghề phát triển phần mềm",
    "en": "Lesson 34. Software development as a career"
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
      "vi": "Đoàn trường muốn có một ứng dụng quản lí giải bóng đá học sinh: đăng kí đội, lịch thi đấu, bảng xếp hạng → đọc trang tự học, xếp các việc làm ứng dụng vào bảy công đoạn phát triển phần mềm → ghép vị trí với tố chất cần có → phản biện câu trả lời của AI rằng làm phần mềm chỉ là viết mã và làm xong là hết việc",
      "en": "The Youth Union wants an app to run the school football tournament: team sign-up, fixtures, league table → read the self-study page and place the app's jobs in the seven development stages → match roles to the qualities they need → question an AI that says software is only coding and is finished once written"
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
     "Good morning, class. Imagine an app that runs our school football tournament. Who would build it, and what would they do besides writing code? Today we explore software development careers.",
     "Chào cả lớp. Hãy tưởng tượng một ứng dụng điều hành giải bóng đá của trường. Ai sẽ làm ra nó, và ngoài viết mã họ còn làm gì? Hôm nay ta tìm hiểu nghề phát triển phần mềm."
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
     "software development",
     "/ˈsɒftweə(r) dɪˈveləpmənt/",
     "phát triển phần mềm"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin10-bai34.html (bảy công đoạn và quản trị dự án, ba vị trí lập trình viên, kĩ sư phần mềm, quản trị dự án, học ở đâu, lĩnh vực công việc). Bài hướng nghiệp, không có thực hành máy. Liên hệ với các bài lập trình Python Tin 10 học sinh vừa học. Bài cũ (tin10-bai34) vẫn giữ để so sánh."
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
       "vi": "**Giới thiệu được** những nét chính của nghề phát triển phần mềm và các công đoạn của nó.",
       "en": "**Describe** the main features of software development and its stages."
      },
      {
       "vi": "**Nêu được** kiến thức, kĩ năng của lập trình viên, kĩ sư phần mềm, người quản trị dự án.",
       "en": "**State** the knowledge and skills of programmers, software engineers and project managers."
      },
      {
       "vi": "**Biết** ngành học và cơ hội nghề nghiệp; trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Know** the courses and job opportunities; present them in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI** về phát triển phần mềm.",
       "en": "**Judge an AI answer** about software development."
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
         "vi": "Tình huống ứng dụng quản lí giải bóng đá; dự đoán",
         "en": "The tournament app problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp việc vào công đoạn",
         "en": "Read the self-study page and place jobs in stages"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Ghép vị trí với tố chất",
         "en": "Match roles to qualities"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Nghề phát triển phần mềm song ngữ",
         "en": "Software development careers in two languages"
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
         "vi": "software development",
         "en": "software development"
        },
        {
         "vi": "/ˈsɒftweə(r) dɪˈveləpmənt/",
         "en": "/ˈsɒftweə(r) dɪˈveləpmənt/"
        },
        {
         "vi": "phát triển phần mềm",
         "en": "phát triển phần mềm"
        }
       ],
       [
        {
         "vi": "developer",
         "en": "developer"
        },
        {
         "vi": "/dɪˈveləpə(r)/",
         "en": "/dɪˈveləpə(r)/"
        },
        {
         "vi": "người phát triển, lập trình viên",
         "en": "người phát triển, lập trình viên"
        }
       ],
       [
        {
         "vi": "survey",
         "en": "survey"
        },
        {
         "vi": "/ˈsɜːveɪ/",
         "en": "/ˈsɜːveɪ/"
        },
        {
         "vi": "khảo sát",
         "en": "khảo sát"
        }
       ],
       [
        {
         "vi": "system analysis",
         "en": "system analysis"
        },
        {
         "vi": "/ˈsɪstəm əˈnæləsɪs/",
         "en": "/ˈsɪstəm əˈnæləsɪs/"
        },
        {
         "vi": "phân tích hệ thống",
         "en": "phân tích hệ thống"
        }
       ],
       [
        {
         "vi": "design",
         "en": "design"
        },
        {
         "vi": "/dɪˈzaɪn/",
         "en": "/dɪˈzaɪn/"
        },
        {
         "vi": "thiết kế",
         "en": "thiết kế"
        }
       ],
       [
        {
         "vi": "testing",
         "en": "testing"
        },
        {
         "vi": "/ˈtestɪŋ/",
         "en": "/ˈtestɪŋ/"
        },
        {
         "vi": "kiểm thử",
         "en": "kiểm thử"
        }
       ],
       [
        {
         "vi": "maintenance",
         "en": "maintenance"
        },
        {
         "vi": "/ˈmeɪntənəns/",
         "en": "/ˈmeɪntənəns/"
        },
        {
         "vi": "bảo trì",
         "en": "bảo trì"
        }
       ],
       [
        {
         "vi": "project manager",
         "en": "project manager"
        },
        {
         "vi": "/ˈprɒdʒekt ˈmænɪdʒə(r)/",
         "en": "/ˈprɒdʒekt ˈmænɪdʒə(r)/"
        },
        {
         "vi": "người quản lí dự án",
         "en": "người quản lí dự án"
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
     "software development",
     "/ˈsɒftweə(r) dɪˈveləpmənt/",
     "phát triển phần mềm"
    ],
    [
     "developer",
     "/dɪˈveləpə(r)/",
     "người phát triển, lập trình viên"
    ],
    [
     "survey",
     "/ˈsɜːveɪ/",
     "khảo sát"
    ],
    [
     "system analysis",
     "/ˈsɪstəm əˈnæləsɪs/",
     "phân tích hệ thống"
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
    "vi": "Tình huống: ứng dụng quản lí giải bóng đá",
    "en": "Problem: a tournament management app"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đoàn trường muốn có ứng dụng trên điện thoại để các lớp đăng kí đội, xem lịch thi đấu, nhập tỉ số và xem bảng xếp hạng tự cập nhật. Em đã học viết chương trình Python nhỏ. Làm ứng dụng này khác gì một bài tập lập trình?",
      "en": "The Youth Union wants a phone app where classes register teams, see fixtures, enter scores and view a self-updating league table. You've written small Python programs. How is this app different from a programming exercise?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phần mềm ứng dụng thường khác bài tập lập trình ở điểm nào?",
       "en": "How does application software usually differ from an exercise?"
      },
      "chon": [
       {
        "vi": "Có thể tới hàng vạn, hàng triệu dòng lệnh và do nhiều người làm.",
        "en": "It can reach tens of thousands to millions of lines and is built by many people."
       },
       {
        "vi": "Luôn ngắn hơn.",
        "en": "It's always shorter."
       },
       {
        "vi": "Không cần kiểm thử.",
        "en": "It needs no testing."
       },
       {
        "vi": "Chỉ một người làm.",
        "en": "One person builds it."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài tập lập trình thường chỉ vài chục câu lệnh, do một người làm.",
       "en": "An exercise is usually a few dozen lines by one person."
      }
     }
    }
   ],
   "giang": [
    [
     "Real software is a team project.",
     "Phần mềm thật là dự án của cả nhóm."
    ]
   ],
   "meo": "Phát thẻ công việc."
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
      "vi": "Phát triển phần mềm có phải chỉ là viết các đoạn mã lệnh để máy tính giải quyết bài toán?",
      "en": "Is software development only writing code for the computer to solve a problem?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Đúng, chỉ là viết mã.",
       "en": "A. Yes, it's only coding."
      },
      {
       "vi": "B. Không, viết mã chỉ là một công đoạn; còn khảo sát, phân tích, thiết kế, kiểm thử, chuyển giao, bảo trì, quản trị dự án.",
       "en": "B. No; coding is one stage among survey, analysis, design, testing, delivery, maintenance and project management."
      },
      {
       "vi": "C. Chỉ là kiểm thử.",
       "en": "C. It's only testing."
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
       "vi": "Nghề phát triển phần mềm – trang tự học Tin 10 Bài 34",
       "en": "Software development careers – Tin 10 Lesson 34 self-study page"
      },
      "url": "../tin-hoc/tin10-bai34.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ vòng công đoạn, sơ đồ ba vị trí, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (bảy công đoạn, bảo trì, quản trị dự án), mục 2 (ba vị trí), mục 3 (học ở đâu, lĩnh vực công việc).",
      "ds": [
       {
        "vi": "Đọc mục 1 và Hình 34.1: vì sao các công đoạn được vẽ thành vòng tròn?",
        "en": "Read section 1 and Figure 34.1: why are the stages drawn as a circle?"
       },
       {
        "vi": "Xếp các thẻ: hỏi các lớp cần gì; viết tài liệu yêu cầu; thiết kế màn hình bảng xếp hạng; viết mã tính điểm; thử nhập tỉ số sai; cài ứng dụng cho các lớp; sửa lỗi sau vòng bảng; lập kế hoạch và phân công.",
        "en": "Place the cards: ask classes what they need; write the requirements; design the table screen; code the points; test wrong scores; install for classes; fix bugs after the group stage; plan and assign work."
       },
       {
        "vi": "Đọc mục 2: kĩ sư phần mềm khác lập trình viên thế nào?",
        "en": "Read section 2: how does a software engineer differ from a programmer?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Coding is one stage of many.",
     "Viết mã là một trong nhiều công đoạn."
    ]
   ],
   "lenh": [
    [
     "Name each stage in English.",
     "Gọi tên mỗi công đoạn bằng tiếng Anh."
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
    "vi": "Bảng xếp công đoạn của nhóm",
    "en": "Your group's stage table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Công đoạn",
        "en": "Stage"
       },
       {
        "vi": "Việc của ứng dụng giải bóng đá",
        "en": "Tournament app job"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Điều tra khảo sát",
         "en": "1. Survey"
        },
        {
         "vi": "hỏi Đoàn trường và các lớp cần gì",
         "en": "ask the Union and classes what they need"
        }
       ],
       [
        {
         "vi": "2–3. Phân tích, thiết kế hệ thống",
         "en": "2–3. Analysis, design"
        },
        {
         "vi": "viết tài liệu yêu cầu; thiết kế dữ liệu đội, trận, màn hình bảng xếp hạng",
         "en": "write requirements; design team and match data and the table screen"
        }
       ],
       [
        {
         "vi": "4. Lập trình",
         "en": "4. Programming"
        },
        {
         "vi": "viết mã tính điểm (thắng 3, hoà 1, thua 0)",
         "en": "code the points (win 3, draw 1, loss 0)"
        }
       ],
       [
        {
         "vi": "5. Kiểm thử",
         "en": "5. Testing"
        },
        {
         "vi": "thử nhập tỉ số âm, trùng trận",
         "en": "try negative scores and duplicate matches"
        }
       ],
       [
        {
         "vi": "6–7. Chuyển giao, bảo trì",
         "en": "6–7. Delivery, maintenance"
        },
        {
         "vi": "cài cho các lớp, hướng dẫn; sửa lỗi, thêm vòng loại trực tiếp",
         "en": "install and train; fix bugs, add knockouts"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Planning and assigning is project management.",
     "Lập kế hoạch, phân công là quản trị dự án."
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
    "vi": "Ba vị trí và tố chất cần có",
    "en": "Three roles and their qualities"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Vị trí",
        "en": "Role"
       },
       {
        "vi": "Việc chính",
        "en": "Main work"
       },
       {
        "vi": "Tố chất",
        "en": "Qualities"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lập trình viên",
         "en": "Programmer"
        },
        {
         "vi": "viết mã theo thiết kế",
         "en": "code to the design"
        },
        {
         "vi": "cẩn thận, tỉ mỉ; hiểu thuật toán; làm chủ ngôn ngữ lập trình",
         "en": "careful, precise; knows algorithms; masters the language"
        }
       ],
       [
        {
         "vi": "Kĩ sư phần mềm",
         "en": "Software engineer"
        },
        {
         "vi": "phân tích, thiết kế, có thể chủ trì dự án",
         "en": "analysis, design, may lead projects"
        },
        {
         "vi": "học hỏi nghiệp vụ lĩnh vực ứng dụng; hiểu toán, logic",
         "en": "learns the application field; maths and logic"
        }
       ],
       [
        {
         "vi": "Người quản trị dự án",
         "en": "Project manager"
        },
        {
         "vi": "lập kế hoạch, điều phối, giám sát",
         "en": "plans, coordinates, supervises"
        },
        {
         "vi": "tầm nhìn, hiểu xu hướng công nghệ, tổ chức, điều phối nguồn lực",
         "en": "vision, technology trends, organising resources"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kĩ sư phần mềm và lập trình viên khác nhau như kiến trúc sư và thợ xây. Người phân tích ứng dụng giải bóng đá phải hiểu luật tính điểm, xếp hạng như một trọng tài giỏi.",
      "en": "A software engineer and a programmer differ like an architect and a builder. The analyst for the tournament app must understand points and ranking rules like a good referee."
     }
    }
   ],
   "giang": [
    [
     "Different roles, one team.",
     "Vai trò khác nhau, cùng một đội."
    ]
   ],
   "meo": "Năng lực số: định hướng nghề nghiệp trong lĩnh vực tin học."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nghề phát triển phần mềm",
    "en": "Software development careers"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phát triển phần mềm gồm điều tra khảo sát, phân tích, thiết kế hệ thống, lập trình, kiểm thử, chuyển giao, bảo trì và quản trị dự án; bảo trì có thể là một vòng phát triển mới nên quá trình lặp lại. Người tham gia gọi là người phát triển phần mềm (Software Developer).",
       "en": "Software development covers survey, analysis, system design, programming, testing, delivery, maintenance and project management; maintenance can start a new cycle. Everyone involved is a software developer."
      },
      {
       "vi": "Lập trình viên, kĩ sư phần mềm, người quản trị dự án đảm nhận những công việc quan trọng nhất; cần kiến thức toán học, cấu trúc dữ liệu, giải thuật, khoa học máy tính ở các mức khác nhau.",
       "en": "Programmers, software engineers and project managers do the key work; they need maths, data structures, algorithms and computer science at different levels."
      },
      {
       "vi": "Học: khoá đào tạo ở trung tâm, trường nghề, công ty; kĩ sư phần mềm học đại học về tin học, CNTT. Lĩnh vực: lập trình ứng dụng, giao diện người dùng, web và phần mềm hệ thống, trí tuệ nhân tạo, trò chơi…",
       "en": "Study: courses at centres, vocational schools, companies; software engineers study computing or IT at university. Fields: applications, user interfaces, web and system software, AI, games…"
      }
     ]
    }
   ],
   "giang": [
    [
     "Testing and maintenance matter as much as coding.",
     "Kiểm thử và bảo trì quan trọng không kém viết mã."
    ]
   ],
   "lenh": [
    [
     "Say the seven stages in English.",
     "Nói bảy công đoạn bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "software developer",
     "/ˈsɒftweə dɪˈveləpə/",
     "người phát triển phần mềm"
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
    "vi": "Ví dụ: vòng bảo trì của ứng dụng",
    "en": "Example: the app's maintenance cycle"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sau vòng bảng, các lớp báo bảng xếp hạng sai khi hai đội bằng điểm.",
       "en": "After the group stage, classes report a wrong table when two teams are level on points."
      },
      {
       "vi": "Nhóm quay lại phân tích luật xếp hạng (hiệu số bàn thắng), sửa thiết kế và mã.",
       "en": "The team re-analyses the ranking rule (goal difference) and fixes the design and code."
      },
      {
       "vi": "Kiểm thử lại, cài bản mới cho các lớp: một vòng phát triển mới bắt đầu.",
       "en": "They retest and install the new version: a new development cycle begins."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Software keeps growing after release.",
     "Phần mềm tiếp tục phát triển sau khi phát hành."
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
      "vi": "Câu hỏi: làm ứng dụng quản lí giải bóng đá cần những ai? Chatbot trả lời: Chỉ cần một lập trình viên giỏi viết mã. Viết xong và chạy được là hoàn thành, không cần khảo sát hay bảo trì, vì máy tính không bao giờ sai.",
      "en": "Question: who is needed to build the tournament app? The chatbot says: Just one good programmer. Once it runs, it's finished; no survey or maintenance, because computers never make mistakes."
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
        "vi": "Phát triển phần mềm gồm nhiều công đoạn và vị trí; phần mềm mới vận hành có thể còn sai sót, cần kiểm thử và bảo trì.",
        "en": "Development has many stages and roles; new software can still have errors and needs testing and maintenance."
       },
       {
        "vi": "Đúng, chỉ cần viết mã.",
        "en": "It's right; only code is needed."
       },
       {
        "vi": "Sai vì không cần lập trình viên.",
        "en": "Wrong because no programmer is needed."
       },
       {
        "vi": "Sai vì phần mềm không chạy trên điện thoại.",
        "en": "Wrong because apps don't run on phones."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục Bảo trì và câu hỏi cuối mục 1 trên trang tự học.",
       "en": "Check the Maintenance part and the question at the end of section 1."
      }
     }
    }
   ],
   "giang": [
    [
     "Check claims against your source.",
     "Đối chiếu khẳng định với nguồn."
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
       "vi": "Phát biểu nào đúng nhất về phát triển phần mềm?",
       "en": "Which statement best describes software development?"
      },
      "chon": [
       {
        "vi": "Là quá trình gồm nhiều công việc và hoạt động, có thể lặp đi lặp lại.",
        "en": "A process of many jobs and activities that can repeat."
       },
       {
        "vi": "Là lập trình.",
        "en": "It's programming."
       },
       {
        "vi": "Là quản trị dự án phần mềm.",
        "en": "It's software project management."
       },
       {
        "vi": "Là quá trình gồm nhiều công việc, làm một lần là xong.",
        "en": "Many jobs, done once."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bảo trì có thể mở ra một vòng phát triển mới.",
       "en": "Maintenance can open a new cycle."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 34 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 34 practice test with solutions on Góc Lý Tin."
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
    "vi": "Kế hoạch dự án cho đội bóng lớp",
    "en": "A project plan for the class team"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một ứng dụng nhỏ cho đội bóng lớp, ví dụ điểm danh buổi tập hoặc thống kê bàn thắng.",
       "en": "Choose a small app for the class team, such as training attendance or goal stats."
      },
      {
       "vi": "Viết kế hoạch theo bảy công đoạn, phân công vai trò trong nhóm.",
       "en": "Write a plan by the seven stages and assign roles in your group."
      },
      {
       "vi": "Tìm một tin tuyển dụng lập trình viên và ghi ba yêu cầu bằng tiếng Anh.",
       "en": "Find a programmer job ad and write three requirements in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em hợp với vị trí nào nhất, vì sao?",
      "en": "Discuss: which role suits you best, and why?"
     }
    }
   ],
   "giang": [
    [
     "Plan before you code.",
     "Lên kế hoạch trước khi viết mã."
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
        "software development",
        "phát triển phần mềm"
       ],
       [
        "developer",
        "người phát triển, lập trình viên"
       ],
       [
        "survey",
        "khảo sát"
       ],
       [
        "system analysis",
        "phân tích hệ thống"
       ],
       [
        "design",
        "thiết kế"
       ],
       [
        "testing",
        "kiểm thử"
       ],
       [
        "maintenance",
        "bảo trì"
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
       "vi": "Kể bảy công đoạn phát triển phần mềm.",
       "en": "Name the seven development stages."
      },
      {
       "vi": "Kĩ sư phần mềm khác lập trình viên thế nào?",
       "en": "How does a software engineer differ from a programmer?"
      },
      {
       "vi": "Muốn làm kĩ sư phần mềm em cần học ở đâu?",
       "en": "Where should you study to become a software engineer?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: như kiến trúc sư và thợ xây. Câu 3: đại học về tin học hay công nghệ thông tin.",
      "en": "Answer to question 2: like an architect and a builder. Question 3: a university course in computing or IT."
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
      "vi": "Đây là bài cuối của Tin học 10. Về nhà hoàn thành kế hoạch dự án và làm đề tự luyện; ôn tập theo hướng dẫn của thầy cô.",
      "en": "This is the last lesson of Computer Science 10. At home, finish the project plan and do the practice test; revise as your teacher guides."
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
