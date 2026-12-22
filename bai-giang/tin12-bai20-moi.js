/* Bài giảng song ngữ – Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai20.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: WannaCry (tháng 5/2017) khai thác lỗ hổng Windows ở máy chưa cập nhật bản vá. Nhóm nghề quản trị: quản trị mạng, bảo mật hệ thống thông tin, quản trị và bảo trì hệ thống, quản trị cơ sở dữ liệu, quản lí dự án CNTT. Việc khi có sự cố: phòng ngừa (bản vá, chống mã độc, tường lửa, sao lưu tách biệt, hướng dẫn người dùng), phát hiện (giám sát), ứng phó (cô lập máy nhiễm, thông báo), khôi phục (cài lại, khôi phục từ bản sao lưu, phân tích nguyên nhân).
   Bài cũ tin12-bai20 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai20-moi",
 "tomTat": "../tin-hoc/tin12-bai20.html",
 "tieuDe": {
  "vi": "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin (khung Góc Lý Tin)",
  "en": "Lesson 20. IT administration careers (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 công việc, kiến thức và kĩ năng; tiết 2 nhu cầu nhân lực, ngành học, luyện tập (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; thẻ việc làm khi có sự cố in sẵn.",
     "en": "Computers or phones with Internet; printed incident task cards."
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
    "vi": "Mức 3: tên nghề (network administrator, security specialist, system administrator) và từ bảo mật là tiếng Anh; HS đọc tình huống ngắn bằng tiếng Anh; bảng từ (slide 4), Worksheet 20. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên nghề bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: job names (network administrator, security specialist, system administrator) and security words are English; Ss read short English cases; word list (slide 4), Worksheet 20. New classes: Level 2 – teach in Vietnamese and read job names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 20; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "administrator",
     "am": "/ədˈmɪnɪstreɪtə/",
     "nghia": "người quản trị",
     "cau": "The network administrator set up the school Wi-Fi."
    },
    {
     "tu": "security",
     "am": "/sɪˈkjʊərəti/",
     "nghia": "an ninh, bảo mật",
     "cau": "Information security protects customer data."
    },
    {
     "tu": "firewall",
     "am": "/ˈfaɪəwɔːl/",
     "nghia": "tường lửa",
     "cau": "The firewall blocks strange traffic."
    },
    {
     "tu": "patch",
     "am": "/pætʃ/",
     "nghia": "bản vá",
     "cau": "Install the patch to close the hole."
    },
    {
     "tu": "ransomware",
     "am": "/ˈrænsəmweə/",
     "nghia": "mã độc tống tiền",
     "cau": "Ransomware locks your files and asks for money."
    },
    {
     "tu": "backup",
     "am": "/ˈbækʌp/",
     "nghia": "bản sao lưu",
     "cau": "We restored the data from a backup."
    },
    {
     "tu": "monitor",
     "am": "/ˈmɒnɪtə/",
     "nghia": "giám sát",
     "cau": "Admins monitor the system all day."
    },
    {
     "tu": "digital transformation",
     "am": "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/",
     "nghia": "chuyển đổi số",
     "cau": "Digital transformation needs more IT staff."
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
       "A network administrator sets up and monitors the network.",
       "A security specialist finds and fixes security holes."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói trước, trong, sau sự cố",
       "en": "Before, during and after an incident"
      },
      "mau": [
       "Before an attack, we install patches and back up data.",
       "After the attack, we restore the system from a backup."
      ]
     },
     {
      "chucNang": {
       "vi": "Đề xuất tuyển dụng",
       "en": "Recommending a hire"
      },
      "mau": [
       "I would hire a security specialist because customer data was at risk.",
       "The company also needs a system administrator."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tình huống, ghép sự cố với nghề và khi đề xuất tuyển dụng.",
     "en": "Ss use English when they read cases, match incidents to jobs and recommend hires."
    }
   },
   "c4": {
    "content": {
     "vi": "Công việc chính của quản trị mạng, bảo mật hệ thống thông tin, quản trị và bảo trì hệ thống (mở rộng: quản trị CSDL, quản lí dự án); kiến thức, kĩ năng; nhu cầu nhân lực; ngành học.",
     "en": "The main jobs of network administration, information security and system administration (extensions: database administration and project management); knowledge and skills; demand; study programmes."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả công việc, nói về sự cố và đề xuất tuyển dụng.",
     "en": "Use the frames in b) to describe jobs, talk about incidents and recommend hires."
    },
    "cognition": {
     "vi": "Phân tích sự cố theo giai đoạn phòng ngừa – phát hiện – ứng phó – khôi phục.",
     "en": "Analyse an incident by stages: prevent – detect – respond – recover."
    },
    "culture": {
     "vi": "Pháp luật về an toàn thông tin; đạo đức của người có quyền quản trị; chỉ dùng kiến thức tấn công để phòng thủ.",
     "en": "Information security law; the ethics of people with admin rights; using attack knowledge only for defence."
    }
   },
   "phieu": {
    "tomTat": [
     "IT administrators keep an organisation's network, servers, data and services stable, safe and efficient.",
     "Main jobs: network administration, information security, system administration and maintenance; also database administration and IT project management.",
     "Knowledge: networks, systems, security and the law. Soft skills: communication, teamwork, time management, self-study, calm under pressure.",
     "Demand is rising because of digital transformation, online services and more cyber attacks."
    ],
    "viDu": {
     "de": "WannaCry locked files on unpatched Windows computers. What should administrators do?",
     "buoc": [
      "Step 1 – Before: install patches, configure the firewall, back up data to a separate place.",
      "Step 2 – During: monitor traffic, isolate infected machines, tell the people affected.",
      "Step 3 – After: clean or reinstall systems, restore from backups, find the cause."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Who sets up and monitors the school Wi-Fi?",
      "chon": [
       "A database administrator",
       "A network administrator",
       "An IT project manager",
       "A programmer"
      ],
      "dung": 1,
      "dap": "B. A network administrator."
     },
     {
      "loai": "ghep",
      "de": "Match each job with its main task.",
      "cap": [
       [
        "Network administrator",
        "configures network devices"
       ],
       [
        "Security specialist",
        "finds unauthorized access"
       ],
       [
        "System administrator",
        "updates servers and manages accounts"
       ],
       [
        "Database administrator",
        "backs up and restores the database"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "WannaCry spread on computers that had not installed a patch.",
        "dung": true
       },
       {
        "en": "Scanning someone else's system \"just to test\" is legal.",
        "dung": false
       },
       {
        "en": "Administrators must keep backups in a separate place.",
        "dung": true
       },
       {
        "en": "IT administration and programming are exactly the same job.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A school has 40 computers and 10 are not patched. What percentage is at risk?",
      "dap": "10 / 40 = 25%."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why an administrator needs to know the law.",
      "dap": "To follow the rules on information security and personal data, and to know the limits of their own rights."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 20; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Trình bày được công việc chính của các nghề quản trị.",
      "en": "Explains the main jobs of IT administration."
     },
     {
      "vi": "Nêu được kiến thức, kĩ năng cần có.",
      "en": "States the knowledge and skills needed."
     },
     {
      "vi": "Nêu được nhu cầu nhân lực và ngành học liên quan.",
      "en": "States the demand and related programmes."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng administrator, security, firewall, ransomware.",
      "en": "Reads administrator, security, firewall and ransomware correctly."
     },
     {
      "vi": "Dùng before, during, after khi mô tả sự cố.",
      "en": "Uses before, during and after to describe an incident."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba nghề trong nhóm nghề quản trị.",
      "en": "Name three IT administration jobs."
     },
     {
      "vi": "Nêu một việc phòng ngừa mã độc tống tiền.",
      "en": "Give one way to prevent ransomware."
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
     "vi": "Đặt tình huống hệ thống bán vé bị mã độc tống tiền; dự đoán việc phòng ngừa quan trọng nhất.",
     "en": "Set the ransomware ticket problem; predict the key prevention step."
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
     "vi": "Đọc mục 1 trên trang tự học; giao tám thẻ việc cho đúng nghề.",
     "en": "Read section 1; assign eight task cards to the right job."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai20.html; thẻ việc.",
     "en": "Page tin-hoc/tin12-bai20.html; task cards."
    },
    "sanPham": {
     "vi": "Bảng phân công.",
     "en": "An assignment table."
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
     "vi": "Xếp các việc vào trước, trong, sau sự cố.",
     "en": "Order the tasks before, during and after the incident."
    },
    "noiDung": {
     "vi": "Hình 20.2.",
     "en": "Figure 20.2."
    },
    "sanPham": {
     "vi": "Dòng thời gian.",
     "en": "A timeline."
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
     "vi": "Kiến thức: nhóm nghề quản trị thuộc ngành CNTT",
     "en": "Explain: IT administration careers"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu công việc, kiến thức kĩ năng, nhu cầu nhân lực, ngành học.",
     "en": "State the work, knowledge and skills, demand and courses."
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
     "vi": "Phản biện lời khuyên trả tiền chuộc, bỏ qua sao lưu, bản vá.",
     "en": "Question advice to pay the ransom and skip backups and patches."
    },
    "noiDung": {
     "vi": "Lời khuyên của AI, trang tự học.",
     "en": "The AI advice and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, quy trình đúng.",
     "en": "The error named and the right process."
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
     "vi": "Luyện tập; tra nơi đào tạo ngành An toàn thông tin; củng cố từ vựng.",
     "en": "Practise; find where information security is taught; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bảng tra cứu, phiếu ra lớp.",
     "en": "A research table and exit tickets."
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
    "vi": "Bài 20. Nhóm nghề quản trị thuộc ngành Công nghệ thông tin",
    "en": "Lesson 20. IT administration careers"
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
      "vi": "Hệ thống bán vé trực tuyến của giải bóng đá tỉnh bị mã độc tống tiền mã hoá cơ sở dữ liệu cổ động viên đúng ngày mở bán vé chung kết → đọc trang tự học về nhóm nghề quản trị CNTT, chia việc của quản trị mạng, bảo mật, quản trị hệ thống, quản trị CSDL theo trước, trong, sau sự cố → rút ra kiến thức, kĩ năng cần có, nhu cầu nhân lực, ngành học → phản biện lời khuyên của AI cứ trả tiền chuộc là xong",
      "en": "The provincial league's online ticket system is hit by ransomware that encrypts the fan database on the day final tickets go on sale → read the self-study page on IT administration careers and split the work of network, security, system and database administrators into before, during and after the incident → identify the knowledge, skills, demand and courses → question AI advice to just pay the ransom"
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
     "Good morning, class. When a ticket website goes down on cup final day, a team of people works behind the scenes to bring it back. Today we meet them: IT administrators.",
     "Chào cả lớp. Khi trang bán vé sập đúng ngày chung kết, một đội ngũ làm việc thầm lặng để khôi phục nó. Hôm nay ta gặp họ: những người làm nghề quản trị công nghệ thông tin."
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
     "/ədˈmɪnɪstreɪtə/",
     "người quản trị"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai20.html (vụ WannaCry 2017, Bảng 20.1 công việc, yêu cầu kiến thức kĩ năng, Hình 20.2 trước, trong, sau sự cố, nhu cầu nhân lực, Bảng 20.2 ngành học). Tình huống bán vé là giả định. Trang nêu luật theo SGK; từ 01/7/2026 một số luật đã được thay (xem Bài 11 Tin 10), nên khi dạy chỉ nói chung là các quy định về an toàn thông tin, an ninh mạng, bảo vệ dữ liệu cá nhân. Bài cũ (tin12-bai20) vẫn giữ để so sánh."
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
       "vi": "**Trình bày được** công việc chính của nhóm nghề quản trị CNTT: quản trị mạng, bảo mật, quản trị hệ thống, quản trị CSDL.",
       "en": "**Describe** the main work of IT administration: network, security, system and database administration."
      },
      {
       "vi": "**Nêu được** yêu cầu về kiến thức, kĩ năng của người làm nghề.",
       "en": "**State** the knowledge and skills the jobs require."
      },
      {
       "vi": "**Biết** nhu cầu nhân lực, ngành học, nơi đào tạo; trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Know** the demand, courses and where to study; present them in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá lời khuyên của AI** khi gặp sự cố an ninh mạng.",
       "en": "**Judge AI advice** on a security incident."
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
         "vi": "Tình huống mã độc tống tiền hệ thống bán vé; dự đoán",
         "en": "The ransomware ticket problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, chia việc theo vai trò",
         "en": "Read the self-study page and split work by role"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Sắp việc theo trước, trong, sau sự cố",
         "en": "Order the work before, during, after"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Nhóm nghề quản trị song ngữ",
         "en": "IT administration careers in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời khuyên của AI",
         "en": "Fix the AI advice"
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
         "vi": "Bảo vệ máy của mình: cập nhật bản vá, sao lưu, không mở tệp lạ; tra cứu ngành học trên trang chính thức.",
         "en": "Protect your own device: install patches, back up, don't open strange files; look up programmes on official sites."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Tìm hiểu cách AI giúp giám sát hệ thống, phát hiện hành vi bất thường.",
         "en": "Learn how AI helps monitor systems and spot unusual behaviour."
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
         "vi": "/ədˈmɪnɪstreɪtə/",
         "en": "/ədˈmɪnɪstreɪtə/"
        },
        {
         "vi": "người quản trị",
         "en": "người quản trị"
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
         "vi": "an ninh, bảo mật",
         "en": "an ninh, bảo mật"
        }
       ],
       [
        {
         "vi": "firewall",
         "en": "firewall"
        },
        {
         "vi": "/ˈfaɪəwɔːl/",
         "en": "/ˈfaɪəwɔːl/"
        },
        {
         "vi": "tường lửa",
         "en": "tường lửa"
        }
       ],
       [
        {
         "vi": "patch",
         "en": "patch"
        },
        {
         "vi": "/pætʃ/",
         "en": "/pætʃ/"
        },
        {
         "vi": "bản vá",
         "en": "bản vá"
        }
       ],
       [
        {
         "vi": "ransomware",
         "en": "ransomware"
        },
        {
         "vi": "/ˈrænsəmweə/",
         "en": "/ˈrænsəmweə/"
        },
        {
         "vi": "mã độc tống tiền",
         "en": "mã độc tống tiền"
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
       ],
       [
        {
         "vi": "monitor",
         "en": "monitor"
        },
        {
         "vi": "/ˈmɒnɪtə/",
         "en": "/ˈmɒnɪtə/"
        },
        {
         "vi": "giám sát",
         "en": "giám sát"
        }
       ],
       [
        {
         "vi": "digital transformation",
         "en": "digital transformation"
        },
        {
         "vi": "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/",
         "en": "/ˈdɪdʒɪtl ˌtrænsfəˈmeɪʃn/"
        },
        {
         "vi": "chuyển đổi số",
         "en": "chuyển đổi số"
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
     "/ədˈmɪnɪstreɪtə/",
     "người quản trị"
    ],
    [
     "security",
     "/sɪˈkjʊərəti/",
     "an ninh, bảo mật"
    ],
    [
     "firewall",
     "/ˈfaɪəwɔːl/",
     "tường lửa"
    ],
    [
     "patch",
     "/pætʃ/",
     "bản vá"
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
    "vi": "Tình huống: hệ thống bán vé bị tấn công",
    "en": "Problem: the ticket system is attacked"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đúng ngày mở bán vé chung kết giải bóng đá tỉnh, màn hình máy chủ bán vé hiện thông báo: dữ liệu cổ động viên đã bị mã hoá, phải trả tiền chuộc mới được giải mã. Năm 2017, mã độc WannaCry từng làm hàng trăm nghìn máy tính trên thế giới gặp cảnh tương tự, khai thác lỗ hổng ở máy chưa cập nhật bản vá.",
      "en": "On the day final tickets go on sale, the ticket server shows a message: the fan data is encrypted and a ransom is demanded. In 2017 the WannaCry malware did the same to hundreds of thousands of computers worldwide, exploiting unpatched machines."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Loại mã độc mã hoá dữ liệu rồi đòi tiền chuộc gọi là gì?",
       "en": "What is malware that encrypts data and demands payment called?"
      },
      "chon": [
       {
        "vi": "Mã độc tống tiền (ransomware).",
        "en": "Ransomware."
       },
       {
        "vi": "Thư rác.",
        "en": "Spam."
       },
       {
        "vi": "Phần mềm diệt virus.",
        "en": "Antivirus."
       },
       {
        "vi": "Tường lửa.",
        "en": "A firewall."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ransomware khiến nhiều bệnh viện, doanh nghiệp phải tạm ngừng hoạt động.",
       "en": "Ransomware forced many hospitals and firms to stop work."
      }
     }
    }
   ],
   "giang": [
    [
     "Behind every website is a team keeping it safe.",
     "Đằng sau mỗi trang web là đội ngũ giữ nó an toàn."
    ]
   ],
   "meo": "Tình huống bán vé là giả định; WannaCry là sự kiện có thật."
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
      "vi": "Việc phòng ngừa nào giúp ban tổ chức không phải trả tiền chuộc mà vẫn lấy lại dữ liệu?",
      "en": "Which prevention step lets organisers recover data without paying?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Mua màn hình to hơn.",
       "en": "A. Buy a bigger screen."
      },
      {
       "vi": "B. Sao lưu dữ liệu định kì và cất bản sao ở nơi tách biệt; cập nhật bản vá.",
       "en": "B. Back up regularly, store copies separately and install patches."
      },
      {
       "vi": "C. Đổi tên máy chủ.",
       "en": "C. Rename the server."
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
       "vi": "Nhóm nghề quản trị thuộc ngành Công nghệ thông tin – trang tự học Tin 12 Bài 20",
       "en": "IT administration careers – Tin 12 Lesson 20 self-study page"
      },
      "url": "../tin-hoc/tin12-bai20.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng công việc nhóm nghề quản trị, sơ đồ trước, trong và sau sự cố, bảng ngành học, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (Bảng 20.1, yêu cầu kiến thức kĩ năng, Hình 20.2) và mục 2 (nhu cầu nhân lực, Bảng 20.2 ngành học).",
      "ds": [
       {
        "vi": "Đọc Bảng 20.1, giao tám thẻ việc cho đúng nghề: cấu hình tường lửa; theo dõi lưu lượng bất thường; cập nhật bản vá máy chủ; sao lưu CSDL cổ động viên; phục hồi CSDL từ bản sao; cô lập máy bị nhiễm; phân quyền tài khoản nhân viên bán vé; lập kế hoạch nâng cấp hệ thống.",
        "en": "Using Table 20.1, assign eight task cards: configure the firewall; watch for unusual traffic; patch the server; back up the fan database; restore it from backup; isolate infected machines; set ticket staff permissions; plan a system upgrade."
       },
       {
        "vi": "Xem Hình 20.2: xếp các thẻ vào trước, trong, sau sự cố.",
        "en": "Use Figure 20.2: put the cards before, during or after the incident."
       },
       {
        "vi": "Đọc mục 2: ghi ba lí do nhu cầu nhân lực tăng và hai ngành học em quan tâm.",
        "en": "Read section 2: write three reasons demand is rising and two courses you're interested in."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Different admins, one goal: a safe system.",
     "Nhiều người quản trị, một mục tiêu: hệ thống an toàn."
    ]
   ],
   "lenh": [
    [
     "Use the job names in English too.",
     "Gọi tên nghề bằng cả tiếng Anh."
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
    "vi": "Bảng phân công của nhóm",
    "en": "Your group's assignment table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nghề",
        "en": "Job"
       },
       {
        "vi": "Việc trong sự cố bán vé",
        "en": "Task in the ticket incident"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quản trị mạng",
         "en": "Network administrator"
        },
        {
         "vi": "cấu hình tường lửa, theo dõi lưu lượng, cô lập máy nhiễm",
         "en": "firewall, traffic monitoring, isolating infected machines"
        }
       ],
       [
        {
         "vi": "Bảo mật hệ thống thông tin",
         "en": "Information security"
        },
        {
         "vi": "phân tích rủi ro, xử lí sự cố an ninh",
         "en": "risk analysis, handling the security incident"
        }
       ],
       [
        {
         "vi": "Quản trị và bảo trì hệ thống",
         "en": "System administrator"
        },
        {
         "vi": "cập nhật bản vá, phân quyền tài khoản",
         "en": "patching, account permissions"
        }
       ],
       [
        {
         "vi": "Quản trị cơ sở dữ liệu",
         "en": "Database administrator"
        },
        {
         "vi": "sao lưu, phục hồi CSDL cổ động viên",
         "en": "back up and restore the fan database"
        }
       ],
       [
        {
         "vi": "Quản lí dự án CNTT",
         "en": "IT project manager"
        },
        {
         "vi": "lập kế hoạch nâng cấp hệ thống",
         "en": "plan the system upgrade"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In a small club, one person may do all of this.",
     "Ở CLB nhỏ, một người có thể làm tất cả."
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
    "vi": "Trước, trong và sau sự cố",
    "en": "Before, during and after"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Giai đoạn",
        "en": "Stage"
       },
       {
        "vi": "Việc của người quản trị",
        "en": "Administrators' work"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phòng ngừa",
         "en": "Prevent"
        },
        {
         "vi": "cập nhật bản vá, chống mã độc, tường lửa, sao lưu tách biệt, hướng dẫn người dùng không mở tệp lạ",
         "en": "patches, anti-malware, firewall, separate backups, training users not to open strange files"
        }
       ],
       [
        {
         "vi": "Phát hiện",
         "en": "Detect"
        },
        {
         "vi": "giám sát hệ thống, lưu lượng mạng",
         "en": "monitor systems and traffic"
        }
       ],
       [
        {
         "vi": "Ứng phó",
         "en": "Respond"
        },
        {
         "vi": "cô lập máy bị nhiễm, thông báo các bên liên quan",
         "en": "isolate infected machines, inform those affected"
        }
       ],
       [
        {
         "vi": "Khôi phục",
         "en": "Recover"
        },
        {
         "vi": "làm sạch, cài lại, khôi phục từ bản sao lưu, phân tích nguyên nhân",
         "en": "clean, reinstall, restore from backup, find the cause"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: nếu đã sao lưu tách biệt, ban tổ chức khôi phục được dữ liệu cổ động viên mà không cần trả tiền chuộc.",
      "en": "Conclusion: with separate backups, organisers can restore the fan data without paying."
     }
    }
   ],
   "giang": [
    [
     "Prepare before, act fast during, learn after.",
     "Chuẩn bị trước, xử lí nhanh trong, rút kinh nghiệm sau."
    ]
   ],
   "meo": "Năng lực số: an toàn thông tin, định hướng nghề."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nhóm nghề quản trị CNTT",
    "en": "IT administration careers"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công việc chính: quản trị mạng; bảo mật hệ thống thông tin; quản trị và bảo trì hệ thống; quản trị cơ sở dữ liệu; quản lí dự án CNTT. Mục tiêu: hệ thống hoạt động ổn định, an toàn, hiệu quả.",
       "en": "Main jobs: network administration; information security; system administration and maintenance; database administration; IT project management. Goal: stable, safe, efficient systems."
      },
      {
       "vi": "Kiến thức: mạng máy tính, hệ thống (hệ điều hành máy chủ, dịch vụ, CSDL, sao lưu), bảo mật (các kiểu tấn công và cách phòng chống), hiểu biết pháp luật về an toàn thông tin, an ninh mạng, bảo vệ dữ liệu cá nhân. Kĩ năng: giao tiếp, làm việc nhóm, tự học, bình tĩnh xử lí khẩn cấp, đọc tài liệu tiếng Anh chuyên ngành.",
       "en": "Knowledge: networks, systems (server OS, services, databases, backup), security (attack types and defences), laws on information security, cybersecurity and personal data. Skills: communication, teamwork, self-study, calm in emergencies, reading technical English."
      },
      {
       "vi": "Nhu cầu nhân lực tăng do chuyển đổi số, dịch vụ trực tuyến, tấn công mạng ngày càng nhiều. Ngành học: Quản trị mạng, Quản trị CSDL (trung cấp, cao đẳng); Mạng máy tính và truyền thông dữ liệu, An toàn thông tin, Hệ thống thông tin, CNTT (đại học).",
       "en": "Demand grows with digital transformation, online services and more attacks. Courses: network and database administration (vocational); networking, information security, information systems, IT (university)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Administrators keep the digital world running.",
     "Người quản trị giữ cho thế giới số vận hành."
    ]
   ],
   "lenh": [
    [
     "Say three administrator jobs in English.",
     "Nói ba nghề quản trị bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "ransomware",
     "/ˈrænsəmweə/",
     "mã độc tống tiền"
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
    "vi": "Ví dụ: một ca trực của người quản trị",
    "en": "Example: an administrator's shift"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "8 giờ: kiểm tra bản sao lưu đêm qua của CSDL vé đã hoàn tất.",
       "en": "8 a.m.: check last night's ticket database backup finished."
      },
      {
       "vi": "10 giờ: thấy lưu lượng tăng bất thường, xác định là cổ động viên vào mua vé, không phải tấn công.",
       "en": "10 a.m.: unusual traffic turns out to be fans buying tickets, not an attack."
      },
      {
       "vi": "15 giờ: cài bản vá bảo mật mới cho máy chủ ngoài giờ cao điểm.",
       "en": "3 p.m.: install a new security patch outside peak hours."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Most of the job is careful routine.",
     "Phần lớn công việc là những việc đều đặn, cẩn thận."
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
    "vi": "Lời khuyên này của AI đúng hay sai?",
    "en": "Is this AI advice right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: hệ thống bán vé bị mã độc tống tiền, ban tổ chức nên làm gì? Chatbot khuyên: Trả tiền chuộc ngay là nhanh nhất. Sau này cũng không cần sao lưu hay cập nhật bản vá, nếu bị nữa thì lại trả tiền.",
      "en": "Question: the ticket system is hit by ransomware; what should organisers do? The chatbot says: Pay the ransom now, it's fastest. You don't need backups or patches later; if it happens again, just pay again."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời khuyên sai ở đâu?",
       "en": "What is wrong with the advice?"
      },
      "chon": [
       {
        "vi": "Trả tiền không bảo đảm lấy lại dữ liệu và khuyến khích kẻ tấn công; cần cô lập máy nhiễm, khôi phục từ bản sao lưu, cập nhật bản vá và báo cho bên có trách nhiệm.",
        "en": "Paying doesn't guarantee recovery and rewards attackers; isolate infected machines, restore from backup, patch, and report to the proper authorities."
       },
       {
        "vi": "Đúng, trả tiền là cách duy nhất.",
        "en": "It's right; paying is the only way."
       },
       {
        "vi": "Sai vì phải tắt máy vĩnh viễn.",
        "en": "Wrong because servers must be shut down forever."
       },
       {
        "vi": "Sai vì mã độc tự biến mất.",
        "en": "Wrong because malware disappears by itself."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu Hình 20.2 và đáp án câu hỏi về WannaCry trên trang tự học.",
       "en": "Check Figure 20.2 and the WannaCry answer on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Prevention beats paying.",
     "Phòng ngừa tốt hơn trả tiền."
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
       "vi": "Việc sao lưu, phục hồi dữ liệu và phân quyền truy cập CSDL thuộc nghề nào?",
       "en": "Backing up, restoring and setting access to a database is whose job?"
      },
      "chon": [
       {
        "vi": "Quản trị cơ sở dữ liệu.",
        "en": "Database administrator."
       },
       {
        "vi": "Thiết kế đồ hoạ.",
        "en": "Graphic designer."
       },
       {
        "vi": "Sửa chữa máy in.",
        "en": "Printer repair."
       },
       {
        "vi": "Phát triển trò chơi.",
        "en": "Game developer."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Người quản trị CSDL còn tối ưu hiệu năng và bảo mật dữ liệu.",
       "en": "They also tune performance and secure the data."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 20 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 20 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tìm hiểu nơi đào tạo",
    "en": "Find where to study"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tra trang tuyển sinh chính thức của hai trường có ngành An toàn thông tin hoặc Mạng máy tính; ghi tên trường, ngành, trình độ, thời gian học.",
       "en": "Check two institutions' official admissions pages for information security or networking; note the school, course, level and duration."
      },
      {
       "vi": "Viết quy trình ứng phó mã độc tống tiền cho CLB bóng đá trường gồm bốn bước, bằng tiếng Việt và tiếng Anh.",
       "en": "Write a four-step ransomware response plan for the school football club, in Vietnamese and English."
      },
      {
       "vi": "Tự kiểm tra máy của em: đã bật cập nhật tự động và sao lưu ảnh, video quan trọng chưa?",
       "en": "Check your own device: are automatic updates on and important photos and videos backed up?"
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao người quản trị cần đọc được tài liệu tiếng Anh chuyên ngành?",
      "en": "Discuss: why do administrators need to read technical English?"
     }
    }
   ],
   "giang": [
    [
     "Use official sources for admissions.",
     "Dùng nguồn chính thức khi tra tuyển sinh."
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
        "người quản trị"
       ],
       [
        "security",
        "an ninh, bảo mật"
       ],
       [
        "firewall",
        "tường lửa"
       ],
       [
        "patch",
        "bản vá"
       ],
       [
        "ransomware",
        "mã độc tống tiền"
       ],
       [
        "backup",
        "bản sao lưu"
       ],
       [
        "monitor",
        "giám sát"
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
       "vi": "Kể ba nghề trong nhóm nghề quản trị CNTT.",
       "en": "Name three IT administration jobs."
      },
      {
       "vi": "Nêu hai việc phòng ngừa mã độc tống tiền.",
       "en": "Give two ways to prevent ransomware."
      },
      {
       "vi": "Kể một ngành học liên quan.",
       "en": "Name one related course."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: cập nhật bản vá; sao lưu định kì, cất bản sao ở nơi tách biệt.",
      "en": "Answer to question 2: install patches; back up regularly and store copies separately."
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
      "vi": "Bài sau: hội thảo hướng nghiệp. Về nhà hoàn thành bảng tra cứu nơi đào tạo và làm đề tự luyện.",
      "en": "Next lesson: a careers workshop. At home, finish the course research and do the practice test."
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
