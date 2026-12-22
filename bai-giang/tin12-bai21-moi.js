/* Bài giảng song ngữ – Bài 21. Hội thảo hướng nghiệp – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: sáu câu hỏi tìm hiểu ngành: ngành là gì, CNTT có vai trò gì, nhân lực CNTT làm gì, cần yêu cầu gì, học ở đâu, cơ hội việc làm (ghi rõ nguồn số liệu). Bốn bước hội thảo: chuẩn bị, xây dựng bài trình bày, tổ chức, đánh giá. Thông tin mạng xã hội, diễn đàn chỉ để tham khảo; điểm chuẩn, mức lương thay đổi theo năm, phải ghi rõ nguồn và thời điểm. Bài trình bày mỗi nhóm khoảng 5–7 phút.
   Bài cũ tin12-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai21-moi",
 "tomTat": "../tin-hoc/tin12-bai21.html",
 "tieuDe": {
  "vi": "Bài 21. Hội thảo hướng nghiệp (khung Góc Lý Tin)",
  "en": "Lesson 21. Career workshop (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 tìm hiểu và chuẩn bị; tiết 2 tổ chức và đánh giá hội thảo (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, máy chiếu, loa; phiếu sáu câu hỏi và phiếu đánh giá in sẵn.",
     "en": "Computers with Internet, a projector and speakers; printed six-question and evaluation sheets."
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
    "vi": "Mức 3: HS dùng tiếng Anh cho tên vai trò (presenter, moderator), tên công việc CNTT và mẫu câu trình bày; mỗi nhóm mở đầu hoặc kết thúc bài bằng 2–3 câu tiếng Anh; bảng từ (slide 4), Worksheet 21. Lớp mới làm quen: Mức 2 – trình bày tiếng Việt, tên công việc bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – cả hội thảo bằng tiếng Anh.",
    "en": "Level 3: Ss use English for role names (presenter, moderator), IT job names and presentation phrases; each group opens or closes with 2–3 English sentences; word list (slide 4), Worksheet 21. New classes: Level 2 – present in Vietnamese with English job names. Advanced classes: Level 4 – the whole workshop in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 21; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "workshop",
     "am": "/ˈwɜːkʃɒp/",
     "nghia": "hội thảo",
     "cau": "Our class holds a career workshop."
    },
    {
     "tu": "career guidance",
     "am": "/kəˈrɪə ˈɡaɪdns/",
     "nghia": "hướng nghiệp",
     "cau": "Career guidance helps you choose a job."
    },
    {
     "tu": "presenter",
     "am": "/prɪˈzentə/",
     "nghia": "người trình bày",
     "cau": "Each group has one presenter."
    },
    {
     "tu": "moderator",
     "am": "/ˈmɒdəreɪtə/",
     "nghia": "người dẫn chương trình, điều phối",
     "cau": "The moderator keeps the time."
    },
    {
     "tu": "reliable",
     "am": "/rɪˈlaɪəbl/",
     "nghia": "đáng tin cậy",
     "cau": "University websites are reliable sources."
    },
    {
     "tu": "source",
     "am": "/sɔːs/",
     "nghia": "nguồn",
     "cau": "Write the source of every number."
    },
    {
     "tu": "copyright",
     "am": "/ˈkɒpiraɪt/",
     "nghia": "bản quyền",
     "cau": "Respect copyright when you use pictures."
    },
    {
     "tu": "evaluate",
     "am": "/ɪˈvæljueɪt/",
     "nghia": "đánh giá",
     "cau": "We evaluate each group with a score sheet."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mở đầu bài trình bày",
       "en": "Opening a talk"
      },
      "mau": [
       "Good morning. Our group will talk about IT jobs in banking.",
       "First, we explain the role of IT."
      ]
     },
     {
      "chucNang": {
       "vi": "Giới thiệu công việc và yêu cầu",
       "en": "Presenting jobs and requirements"
      },
      "mau": [
       "A data analyst finds patterns in customer data.",
       "You need SQL, Python and good English."
      ]
     },
     {
      "chucNang": {
       "vi": "Hỏi – đáp",
       "en": "Questions and answers"
      },
      "mau": [
       "Where can I study this?",
       "That's a good question. According to the university website, …"
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi mở đầu, kết thúc bài trình bày, khi hỏi – đáp và khi điều phối hội thảo.",
     "en": "Ss use English to open and close their talks, in the Q&A and to run the workshop."
    }
   },
   "c4": {
    "content": {
     "vi": "Nhân lực CNTT trong các ngành (y tế, công nghiệp, ngân hàng, giáo dục, thương mại, nông nghiệp); sáu câu hỏi khi tìm hiểu nghề; nguồn tin cậy; bốn bước tổ chức hội thảo.",
     "en": "IT workers in many fields (health, industry, banking, education, trade, farming); six questions for exploring a job; reliable sources; four steps to run a workshop."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để trình bày, hỏi – đáp và điều phối.",
     "en": "Use the frames in b) to present, ask and answer and run the event."
    },
    "cognition": {
     "vi": "Chọn lọc, đánh giá nguồn; tóm tắt thông tin thành ý chính; đánh giá theo tiêu chí.",
     "en": "Choose and judge sources; sum up information into key points; evaluate with criteria."
    },
    "culture": {
     "vi": "Tôn trọng bản quyền, ghi nguồn; làm việc nhóm; lắng nghe ý kiến khác; giữ thông tin cá nhân khi chia sẻ trên mạng.",
     "en": "Respect copyright and cite sources; teamwork; listen to other views; keep personal details safe when sharing online."
    }
   },
   "phieu": {
    "tomTat": [
     "Almost every field needs IT workers: health, industry, banking, education, trade and farming.",
     "To explore a job, find: the field, the role of IT, the tasks, the requirements, where to study and job chances.",
     "Use reliable sources: school and university websites, job sites, official news; write the source and the year.",
     "Four steps: prepare, build the talk, hold the workshop, evaluate."
    ],
    "viDu": {
     "de": "Your group explores IT jobs in a hospital. Plan the talk.",
     "buoc": [
      "Step 1 – Role of IT: electronic health records, online booking, health apps.",
      "Step 2 – Jobs and requirements: developers, network and database admins; skills, English, carefulness.",
      "Step 3 – Where to study and job chances, with the source and year of each fact."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which source is the most reliable for a programme's subjects?",
      "chon": [
       "A forum post",
       "The university's official website",
       "A friend's message",
       "An old video"
      ],
      "dung": 1,
      "dap": "B. The university's official website."
     },
     {
      "loai": "ghep",
      "de": "Match each field with an IT job.",
      "cap": [
       [
        "Health",
        "electronic health records"
       ],
       [
        "Banking",
        "fraud detection"
       ],
       [
        "Farming",
        "IoT sensors for watering"
       ],
       [
        "Education",
        "online learning platforms"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Only software companies need IT workers.",
        "dung": false
       },
       {
        "en": "Salaries and cut-off scores change every year, so write the year.",
        "dung": true
       },
       {
        "en": "Copying whole web pages onto slides makes a good talk.",
        "dung": false
       },
       {
        "en": "The moderator keeps the time and runs the Q&A.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A group scores 8, 7, 9, 8 and 10. What is the average?",
      "dap": "(8 + 7 + 9 + 8 + 10) / 5 = 8.4."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should not post a person's phone number with your career poster.",
      "dap": "It is personal information; sharing it without permission can put the person at risk."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 21; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tìm được thông tin hướng nghiệp về một ngành có dùng nhân lực CNTT.",
      "en": "Finds career information about a field that uses IT workers."
     },
     {
      "vi": "Chọn lọc nguồn tin cậy, ghi nguồn.",
      "en": "Chooses reliable sources and cites them."
     },
     {
      "vi": "Chuẩn bị, tổ chức và đánh giá được buổi hội thảo.",
      "en": "Prepares, runs and evaluates the workshop."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Mở đầu hoặc kết thúc bài bằng 2–3 câu tiếng Anh.",
      "en": "Opens or closes the talk with 2–3 English sentences."
     },
     {
      "vi": "Hỏi và trả lời một câu bằng tiếng Anh.",
      "en": "Asks and answers one question in English."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba nguồn thông tin hướng nghiệp đáng tin cậy.",
      "en": "Name three reliable career information sources."
     },
     {
      "vi": "Nêu bốn bước tổ chức hội thảo.",
      "en": "List the four steps of a workshop."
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
     "vi": "Đặt tình huống hội thảo; dự đoán nguồn tin đáng tin cậy nhất cho số liệu tuyển sinh.",
     "en": "Set the workshop task; predict the most reliable source for admissions figures."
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
     "vi": "Đọc mục 1, 2 trên trang tự học; mỗi nhóm nhận một lĩnh vực, trả lời sáu câu hỏi, ghi nguồn.",
     "en": "Read sections 1 and 2; each group takes a field, answers the six questions and records sources."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai21.html; phiếu sáu câu hỏi.",
     "en": "Page tin-hoc/tin12-bai21.html; six-question sheet."
    },
    "sanPham": {
     "vi": "Phiếu tìm hiểu có nguồn.",
     "en": "A sourced research sheet."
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
     "vi": "Chọn lọc thông tin, xây dựng dàn ý 5–7 phút, phân công trình bày.",
     "en": "Select information, build a 5–7 minute outline and assign roles."
    },
    "noiDung": {
     "vi": "Bảng nguồn tin, dàn ý gợi ý.",
     "en": "Sources table, suggested outline."
    },
    "sanPham": {
     "vi": "Dàn ý trình bày.",
     "en": "A presentation outline."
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
     "vi": "Kiến thức: tìm hiểu nghề và tổ chức hội thảo hướng nghiệp",
     "en": "Explain: career research and running a workshop"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu sáu câu hỏi, bốn bước tổ chức, nguyên tắc ghi nguồn.",
     "en": "State the six questions, four steps and the citing rule."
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
     "vi": "Phản biện số liệu lương do AI đưa ra không có nguồn.",
     "en": "Question AI salary figures without a source."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, trang tự học.",
     "en": "The AI answer and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách kiểm chứng.",
     "en": "The error named and how to verify."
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
     "vi": "Tổ chức hội thảo, đánh giá theo tiêu chí; củng cố từ vựng.",
     "en": "Hold the workshop and evaluate with criteria; review vocabulary."
    },
    "noiDung": {
     "vi": "Phiếu đánh giá, ghép thẻ, phiếu ra lớp.",
     "en": "Evaluation sheet, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bài trình bày, phiếu đánh giá.",
     "en": "Presentations and evaluation sheets."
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
    "vi": "Chủ đề 5. Hướng nghiệp với tin học",
    "en": "Topic 5. Careers in computing"
   },
   "tieu": {
    "vi": "Bài 21. Hội thảo hướng nghiệp",
    "en": "Lesson 21. Career workshop"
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
      "vi": "Lớp tổ chức hội thảo hướng nghiệp “Nhân lực CNTT trong các ngành nghề”; một nhóm nhận lĩnh vực thể thao và bóng đá → làm theo trang tự học: trả lời sáu câu hỏi tìm hiểu ngành, chọn nguồn tin đáng tin cậy, xây dựng dàn ý → góp ý bài trình bày theo tiêu chí → phản biện số liệu lương do AI đưa ra không có nguồn",
      "en": "The class runs a careers workshop, “IT people in every industry”; one group takes sport and football → follow the self-study page: answer the six research questions, choose reliable sources and build an outline → give feedback using criteria → question salary figures an AI gives with no source"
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
     "Good morning, class. Football clubs now hire data analysts, app developers and security experts. Today we plan a careers workshop to discover IT jobs in every industry, including sport.",
     "Chào cả lớp. Các CLB bóng đá ngày nay tuyển cả người phân tích dữ liệu, lập trình ứng dụng, chuyên gia bảo mật. Hôm nay ta lên kế hoạch hội thảo hướng nghiệp để khám phá nghề CNTT trong mọi ngành, kể cả thể thao."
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
     "workshop",
     "/ˈwɜːkʃɒp/",
     "hội thảo"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai21.html (nhân lực CNTT trong các ngành, bảng sáu câu hỏi, nhiệm vụ hội thảo bốn bước, bảng nguồn thông tin, dàn ý trình bày). Bài dạy 2 tiết: tiết 1 chuẩn bị, tiết 2 tổ chức hội thảo. Lĩnh vực thể thao là một gợi ý thêm cho một nhóm; các nhóm khác theo SGK (y tế, ngân hàng, giáo dục, thương mại, nông nghiệp, sản xuất). Bài cũ (tin12-bai21) vẫn giữ để so sánh."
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
       "vi": "**Tìm hiểu được** thông tin hướng nghiệp về các ngành có sử dụng nhân lực CNTT: vai trò, công việc, yêu cầu.",
       "en": "**Research** careers information on industries that use IT people: role, tasks, requirements."
      },
      {
       "vi": "**Tìm kiếm, chọn lọc** thông tin hướng nghiệp từ nguồn đáng tin cậy.",
       "en": "**Find and select** careers information from reliable sources."
      },
      {
       "vi": "**Chuẩn bị, trình bày, đánh giá** một buổi hội thảo hướng nghiệp, có phần trình bày tiếng Anh.",
       "en": "**Prepare, present and evaluate** a careers workshop, with part in English."
      },
      {
       "vi": "**Đánh giá thông tin AI đưa ra**: phát hiện số liệu không có nguồn.",
       "en": "**Judge AI information**: spot figures with no source."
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
         "vi": "Tình huống hội thảo hướng nghiệp; dự đoán",
         "en": "The careers workshop; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Theo trang tự học, trả lời sáu câu hỏi",
         "en": "Use the self-study page to answer six questions"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Chọn nguồn tin, xây dựng dàn ý",
         "en": "Choose sources and build an outline"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy trình tổ chức hội thảo song ngữ",
         "en": "Running a workshop in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa thông tin của AI",
         "en": "Fix the AI information"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Câu luyện tập, tổ chức hội thảo",
         "en": "Practice and the workshop"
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
        "—",
        {
         "vi": "Tìm, đánh giá nguồn tin; làm trang chiếu hoặc áp phích; tôn trọng bản quyền; chia sẻ an toàn.",
         "en": "Find and judge sources; make slides or a poster; respect copyright; share safely."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Nhờ AI gợi ý dàn ý hoặc câu hỏi phỏng vấn, rồi tự kiểm chứng số liệu ở nguồn chính thức.",
         "en": "Ask AI for an outline or interview questions, then check every number at an official source."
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
         "vi": "workshop",
         "en": "workshop"
        },
        {
         "vi": "/ˈwɜːkʃɒp/",
         "en": "/ˈwɜːkʃɒp/"
        },
        {
         "vi": "hội thảo",
         "en": "hội thảo"
        }
       ],
       [
        {
         "vi": "career guidance",
         "en": "career guidance"
        },
        {
         "vi": "/kəˈrɪə ˈɡaɪdns/",
         "en": "/kəˈrɪə ˈɡaɪdns/"
        },
        {
         "vi": "hướng nghiệp",
         "en": "hướng nghiệp"
        }
       ],
       [
        {
         "vi": "presenter",
         "en": "presenter"
        },
        {
         "vi": "/prɪˈzentə/",
         "en": "/prɪˈzentə/"
        },
        {
         "vi": "người trình bày",
         "en": "người trình bày"
        }
       ],
       [
        {
         "vi": "moderator",
         "en": "moderator"
        },
        {
         "vi": "/ˈmɒdəreɪtə/",
         "en": "/ˈmɒdəreɪtə/"
        },
        {
         "vi": "người dẫn chương trình, điều phối",
         "en": "người dẫn chương trình, điều phối"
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
       ],
       [
        {
         "vi": "source",
         "en": "source"
        },
        {
         "vi": "/sɔːs/",
         "en": "/sɔːs/"
        },
        {
         "vi": "nguồn",
         "en": "nguồn"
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
         "vi": "bản quyền",
         "en": "bản quyền"
        }
       ],
       [
        {
         "vi": "evaluate",
         "en": "evaluate"
        },
        {
         "vi": "/ɪˈvæljueɪt/",
         "en": "/ɪˈvæljueɪt/"
        },
        {
         "vi": "đánh giá",
         "en": "đánh giá"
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
     "workshop",
     "/ˈwɜːkʃɒp/",
     "hội thảo"
    ],
    [
     "career guidance",
     "/kəˈrɪə ˈɡaɪdns/",
     "hướng nghiệp"
    ],
    [
     "presenter",
     "/prɪˈzentə/",
     "người trình bày"
    ],
    [
     "moderator",
     "/ˈmɒdəreɪtə/",
     "người dẫn chương trình, điều phối"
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
    "vi": "Tình huống: hội thảo hướng nghiệp của lớp",
    "en": "Problem: the class careers workshop"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lớp tổ chức hội thảo “Nhân lực CNTT trong các ngành nghề”. Mỗi nhóm nhận một lĩnh vực: y tế, ngân hàng, giáo dục, thương mại, nông nghiệp, sản xuất và thể thao. Nhóm thể thao phải trả lời: một CLB bóng đá cần những người làm CNTT nào, họ làm gì?",
      "en": "The class holds a workshop, “IT people in every industry”. Each group takes a field: health, banking, education, commerce, farming, manufacturing and sport. The sport group must answer: which IT people does a football club need, and what do they do?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc ở CLB bóng đá",
        "en": "Club job"
       },
       {
        "vi": "Nhân lực CNTT",
        "en": "IT role"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phân tích video, số liệu trận đấu",
         "en": "Analysing match video and data"
        },
        {
         "vi": "người phân tích dữ liệu",
         "en": "data analyst"
        }
       ],
       [
        {
         "vi": "Ứng dụng bán vé, thành viên",
         "en": "Ticket and membership app"
        },
        {
         "vi": "lập trình viên",
         "en": "developer"
        }
       ],
       [
        {
         "vi": "Bảo vệ dữ liệu cổ động viên",
         "en": "Protecting fan data"
        },
        {
         "vi": "chuyên gia bảo mật",
         "en": "security specialist"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Almost every industry needs IT people.",
     "Gần như ngành nào cũng cần nhân lực CNTT."
    ]
   ],
   "meo": "Chia nhóm theo lĩnh vực, tránh trùng."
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
      "vi": "Để biết ngành An toàn thông tin của một trường tuyển sinh thế nào năm nay, nguồn nào đáng tin cậy nhất?",
      "en": "To learn how a university admits students to information security this year, which source is most reliable?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Một bình luận trên diễn đàn.",
       "en": "A. A forum comment."
      },
      {
       "vi": "B. Trang tuyển sinh chính thức của trường đó.",
       "en": "B. That university's official admissions page."
      },
      {
       "vi": "C. Một video ngắn không ghi nguồn.",
       "en": "C. A short video with no source."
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
    "vi": "Tìm hiểu theo trang tự học",
    "en": "Research with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Hội thảo hướng nghiệp – trang tự học Tin 12 Bài 21",
       "en": "Careers workshop – Tin 12 Lesson 21 self-study page"
      },
      "url": "../tin-hoc/tin12-bai21.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng câu hỏi tìm hiểu ngành nghề, bảng nguồn thông tin, bốn bước tổ chức hội thảo, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (nhân lực CNTT trong các ngành, bảng sáu câu hỏi) và mục 2 (bốn bước tổ chức, bảng nguồn thông tin, ghi chú về số liệu).",
      "ds": [
       {
        "vi": "Đọc mục 1: nhóm trả lời sáu câu hỏi cho lĩnh vực được giao.",
        "en": "Read section 1: answer the six questions for your field."
       },
       {
        "vi": "Đọc bảng nguồn thông tin ở Bước 1: mỗi ý trả lời ghi một nguồn và thời điểm.",
        "en": "Read the sources table in Step 1: give a source and date for each answer."
       },
       {
        "vi": "Đọc Bước 2: lập dàn ý 5–7 phút, phân công nhóm trưởng, người tìm tin, người làm trang chiếu, người trình bày, người ghi câu hỏi.",
        "en": "Read Step 2: outline a 5–7 minute talk and assign leader, researchers, slide maker, presenter and note-taker."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Every fact needs a source.",
     "Mỗi thông tin cần có nguồn."
    ]
   ],
   "lenh": [
    [
     "Write the source next to each fact.",
     "Ghi nguồn bên cạnh mỗi thông tin."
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
    "vi": "Phiếu tìm hiểu của nhóm thể thao",
    "en": "The sport group's research sheet"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Ý trả lời (mẫu)",
        "en": "Sample answer"
       }
      ],
      "hang": [
       [
        {
         "vi": "CNTT có vai trò gì?",
         "en": "What does IT do?"
        },
        {
         "vi": "phân tích trận đấu, bán vé trực tuyến, truyền thông số",
         "en": "match analysis, online ticketing, digital media"
        }
       ],
       [
        {
         "vi": "Nhân lực CNTT làm gì?",
         "en": "What do IT people do?"
        },
        {
         "vi": "phân tích dữ liệu, lập trình ứng dụng, quản trị hệ thống, bảo mật",
         "en": "data analysis, app development, system admin, security"
        }
       ],
       [
        {
         "vi": "Cần yêu cầu gì?",
         "en": "What's required?"
        },
        {
         "vi": "toán, lập trình, tiếng Anh, làm việc nhóm, hiểu bóng đá",
         "en": "maths, coding, English, teamwork, football knowledge"
        }
       ],
       [
        {
         "vi": "Học ở đâu?",
         "en": "Where to study?"
        },
        {
         "vi": "ngành Khoa học dữ liệu, CNTT… (tra trang tuyển sinh chính thức)",
         "en": "data science, IT… (check official admissions pages)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Fill the gaps with sourced facts.",
     "Điền chỗ trống bằng thông tin có nguồn."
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
    "vi": "Chọn lọc nguồn tin",
    "en": "Choosing sources"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nguồn",
        "en": "Source"
       },
       {
        "vi": "Dùng để",
        "en": "Use for"
       },
       {
        "vi": "Mức tin cậy",
        "en": "Reliability"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trang tuyển sinh của trường",
         "en": "University admissions page"
        },
        {
         "vi": "ngành, chương trình, tuyển sinh",
         "en": "courses, programmes, admissions"
        },
        {
         "vi": "cao",
         "en": "high"
        }
       ],
       [
        {
         "vi": "Trang tuyển dụng, doanh nghiệp",
         "en": "Job sites, company pages"
        },
        {
         "vi": "vị trí, yêu cầu công việc",
         "en": "roles and requirements"
        },
        {
         "vi": "cao, ghi thời điểm",
         "en": "high, note the date"
        }
       ],
       [
        {
         "vi": "Cổng thông tin cơ quan nhà nước, báo chí chính thống",
         "en": "Official government portals, mainstream press"
        },
        {
         "vi": "nhu cầu nhân lực, xu hướng",
         "en": "demand and trends"
        },
        {
         "vi": "cao",
         "en": "high"
        }
       ],
       [
        {
         "vi": "Mạng xã hội, diễn đàn",
         "en": "Social media, forums"
        },
        {
         "vi": "tham khảo, gợi ý",
         "en": "ideas only"
        },
        {
         "vi": "thấp, cần đối chiếu",
         "en": "low, must be checked"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Điểm chuẩn, mức lương thay đổi theo năm: khi trình bày phải ghi rõ nguồn và thời điểm.",
      "en": "Cut-off scores and salaries change every year: always give the source and date."
     }
    }
   ],
   "giang": [
    [
     "Official first, social media last.",
     "Nguồn chính thức trước, mạng xã hội sau cùng."
    ]
   ],
   "meo": "Năng lực số: tìm kiếm, đánh giá, trích dẫn nguồn thông tin."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tổ chức một hội thảo hướng nghiệp",
    "en": "Running a careers workshop"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nhân lực CNTT làm việc ở hầu hết lĩnh vực: y tế, công nghiệp, tài chính ngân hàng, giáo dục, thương mại, nông nghiệp, khoa học xã hội…",
       "en": "IT people work in almost every field: health, industry, banking, education, commerce, farming, social science…"
      },
      {
       "vi": "Tìm hiểu một ngành theo sáu câu hỏi: ngành là gì; CNTT có vai trò gì; nhân lực CNTT làm gì; cần yêu cầu gì; học ở đâu; cơ hội việc làm (ghi rõ nguồn số liệu).",
       "en": "Research a field with six questions: what it is; IT's role; what IT people do; requirements; where to study; job prospects (cite sources)."
      },
      {
       "vi": "Bốn bước hội thảo: chuẩn bị (chủ đề, chia nhóm, tìm tin, kế hoạch); xây dựng bài trình bày (5–7 phút); tổ chức (dẫn chương trình, trình bày, hỏi đáp); đánh giá (theo tiêu chí, rút kinh nghiệm).",
       "en": "Four steps: prepare (topic, groups, research, plan); build the talk (5–7 minutes); hold it (host, talks, Q&A); evaluate (criteria, lessons learned)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Research, prepare, present, reflect.",
     "Tìm hiểu, chuẩn bị, trình bày, rút kinh nghiệm."
    ]
   ],
   "lenh": [
    [
     "Present one slide in English.",
     "Trình bày một trang chiếu bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "career guidance",
     "/kəˈrɪə ˈɡaɪdns/",
     "hướng nghiệp"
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
    "vi": "Ví dụ: dàn ý bài trình bày nhóm thể thao",
    "en": "Example: the sport group's outline"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mở đầu 1 phút: video ngắn về phân tích trận đấu bằng dữ liệu (ghi nguồn).",
       "en": "1-minute opening: a short sourced video on data-driven match analysis."
      },
      {
       "vi": "Thân bài 4 phút: vai trò CNTT, ba vị trí việc làm, yêu cầu, nơi học.",
       "en": "4-minute body: IT's role, three jobs, requirements, where to study."
      },
      {
       "vi": "Kết 1 phút: cơ hội việc làm có nguồn và thời điểm, một câu hỏi mở cho cả lớp.",
       "en": "1-minute close: sourced, dated job prospects and an open question for the class."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Keep to time: five to seven minutes.",
     "Giữ đúng thời gian: năm đến bảy phút."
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
    "vi": "Thông tin này của AI đúng hay sai?",
    "en": "Is this AI information right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nhóm thể thao hỏi chatbot về nghề phân tích dữ liệu bóng đá ở Việt Nam. Chatbot trả lời: Lương khởi điểm chắc chắn là 50 triệu đồng mỗi tháng và có 10 000 vị trí đang tuyển. Nhóm định đưa nguyên câu này lên trang chiếu.",
      "en": "The sport group asks a chatbot about football data analyst jobs in Vietnam. It says: The starting salary is definitely 50 million dong a month and there are 10,000 vacancies. The group plans to put this straight on a slide."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách làm của nhóm sai ở đâu?",
       "en": "What is wrong with the group's plan?"
      },
      "chon": [
       {
        "vi": "Số liệu không có nguồn, không có thời điểm và có thể sai; phải đối chiếu với trang tuyển dụng, báo cáo chính thức, rồi ghi rõ nguồn và thời điểm.",
        "en": "The figures have no source or date and may be wrong; check job sites and official reports, then cite the source and date."
       },
       {
        "vi": "Đúng, chatbot luôn chính xác.",
        "en": "It's right; chatbots are always accurate."
       },
       {
        "vi": "Sai vì không được nói về lương.",
        "en": "Wrong because salary can't be mentioned."
       },
       {
        "vi": "Sai vì phải làm tròn thành 100 triệu.",
        "en": "Wrong because it should be rounded to 100 million."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu ghi chú về số liệu ở Bước 1 trên trang tự học.",
       "en": "Check the note on figures in Step 1 on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "A number without a source is a guess.",
     "Con số không có nguồn chỉ là phỏng đoán."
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
       "vi": "Thông tin từ mạng xã hội, diễn đàn nên được dùng thế nào?",
       "en": "How should social media and forum information be used?"
      },
      "chon": [
       {
        "vi": "Chỉ để tham khảo, đối chiếu với nguồn chính thức.",
        "en": "As ideas only, checked against official sources."
       },
       {
        "vi": "Đưa thẳng lên trang chiếu.",
        "en": "Put straight on the slides."
       },
       {
        "vi": "Không bao giờ được đọc.",
        "en": "Never read."
       },
       {
        "vi": "Dùng thay cho trang tuyển sinh.",
        "en": "Use instead of admissions pages."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nguồn chính thức có độ tin cậy cao hơn.",
       "en": "Official sources are more reliable."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 21 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 21 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tổ chức và đánh giá hội thảo",
    "en": "Hold and evaluate the workshop"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tổ chức hội thảo: dẫn chương trình giới thiệu, các nhóm trình bày 5–7 phút, hỏi đáp.",
       "en": "Hold the workshop: the host introduces, groups present for 5–7 minutes, then Q&A."
      },
      {
       "vi": "Đánh giá theo tiêu chí: nội dung đủ sáu ý, có nguồn, trình bày rõ, đúng giờ, trả lời câu hỏi tốt.",
       "en": "Evaluate: all six points covered, sources cited, clear delivery, on time, good answers."
      },
      {
       "vi": "Mỗi bạn viết ba câu tiếng Anh về nghề CNTT em quan tâm nhất.",
       "en": "Each student writes three English sentences about the IT job they like most."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: sau hội thảo, em có thay đổi suy nghĩ về nghề nào không?",
      "en": "Discuss: has the workshop changed your view of any job?"
     }
    }
   ],
   "giang": [
    [
     "Learn from every group's talk.",
     "Học từ bài trình bày của mọi nhóm."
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
        "workshop",
        "hội thảo"
       ],
       [
        "career guidance",
        "hướng nghiệp"
       ],
       [
        "presenter",
        "người trình bày"
       ],
       [
        "moderator",
        "người dẫn chương trình, điều phối"
       ],
       [
        "reliable",
        "đáng tin cậy"
       ],
       [
        "source",
        "nguồn"
       ],
       [
        "copyright",
        "bản quyền"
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
       "vi": "Kể sáu câu hỏi khi tìm hiểu một ngành nghề.",
       "en": "Name the six questions for researching a field."
      },
      {
       "vi": "Nguồn nào đáng tin cậy để tra tuyển sinh?",
       "en": "Which source is reliable for admissions?"
      },
      {
       "vi": "Vì sao phải ghi thời điểm của số liệu lương?",
       "en": "Why give the date of salary figures?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: trang tuyển sinh chính thức của trường. Câu 3: vì số liệu thay đổi theo năm.",
      "en": "Answer to question 2: the university's official admissions page. Question 3: because figures change each year."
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
      "vi": "Bài sau: thực hành kết nối các thiết bị số. Về nhà hoàn thiện phiếu đánh giá hội thảo và làm đề tự luyện.",
      "en": "Next lesson: connecting digital devices. At home, finish the workshop evaluation and do the practice test."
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
