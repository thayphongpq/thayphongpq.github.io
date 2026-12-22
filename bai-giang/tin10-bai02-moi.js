/* Bài giảng song ngữ – Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai02.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Thiết bị thông minh phải vừa hoạt động tự chủ nhờ phần mềm cài sẵn, vừa tự kết nối với thiết bị khác để trao đổi dữ liệu. Điện thoại di động, camera kết nối Internet, đồng hồ kết nối điện thoại qua bluetooth là thiết bị thông minh; đồng hồ lịch vạn niên, cân điện tử, máy tính cầm tay, máy ảnh số thì không.
   Bài cũ tin10-bai02 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai02-moi",
 "tieuDe": {
  "vi": "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội (khung Góc Lý Tin)",
  "en": "Lesson 2. The role of smart devices and informatics in society (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Ảnh hoặc thiết bị thật: đồng hồ thông minh, đồng hồ lịch vạn niên, cân điện tử, máy tính cầm tay.",
     "en": "Photos or real devices: a smartwatch, a digital calendar clock, an electronic scale, a calculator."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ và Worksheet 2 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A smart device can …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk and Worksheet 2 in English. Beginner classes: Level 1 – only the word list and the frame “A smart device can …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "smart device",
     "am": "/smɑːt dɪˈvaɪs/",
     "nghia": "thiết bị thông minh",
     "cau": "A smart device can connect to other devices and work on its own."
    },
    {
     "tu": "artificial intelligence (AI)",
     "am": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "nghia": "trí tuệ nhân tạo",
     "cau": "Artificial intelligence lets machines imitate some human abilities."
    },
    {
     "tu": "sensor",
     "am": "/ˈsensə(r)/",
     "nghia": "cảm biến",
     "cau": "A sensor detects movement, light or heat."
    },
    {
     "tu": "Internet of Things (IoT)",
     "am": "/ˌɪntənet əv ˈθɪŋz/",
     "nghia": "Internet vạn vật",
     "cau": "In the Internet of Things, devices send data to each other."
    },
    {
     "tu": "Industry 4.0",
     "am": "/ˈɪndəstri fɔː pɔɪnt ˈəʊ/",
     "nghia": "cách mạng công nghiệp lần thứ tư",
     "cau": "Industry 4.0 joins the real world and the digital world."
    },
    {
     "tu": "automation",
     "am": "/ˌɔːtəˈmeɪʃn/",
     "nghia": "tự động hoá",
     "cau": "Automation makes factories work faster."
    },
    {
     "tu": "operating system",
     "am": "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
     "nghia": "hệ điều hành",
     "cau": "An operating system manages the hardware."
    },
    {
     "tu": "programming language",
     "am": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ lập trình",
     "cau": "Python is a high-level programming language."
    },
    {
     "tu": "database",
     "am": "/ˈdeɪtəbeɪs/",
     "nghia": "cơ sở dữ liệu",
     "cau": "A school keeps students' marks in a database."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả khả năng",
       "en": "Describing abilities"
      },
      "mau": [
       "A smart device can work on its own.",
       "A robot vacuum cleaner can detect obstacles."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "A calculator is not a smart device because it cannot connect or learn.",
       "A smartwatch is a smart device."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu vai trò",
       "en": "Talking about roles"
      },
      "mau": [
       "Informatics helps doctors find diseases earlier.",
       "Computers make weather forecasts more accurate."
      ]
     },
     {
      "chucNang": {
       "vi": "Giả định",
       "en": "Imagining"
      },
      "mau": [
       "If there were no computers, banks would work much more slowly.",
       "Without the Internet, we could not study online."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi làm “giám khảo” đánh giá câu trả lời của AI, khi tưởng tượng thế giới không có máy tính và khi chơi Ghép thẻ, Đúng/Sai.",
     "en": "Students use English when they solve the crossword, act as the AI's examiner, imagine a world without computers and play the matching and true/false games."
    }
   },
   "c4": {
    "content": {
     "vi": "Thiết bị thông minh; trí tuệ nhân tạo; Cách mạng công nghiệp 4.0, IoT; thành tựu của tin học: hệ điều hành, mạng, ngôn ngữ lập trình, cơ sở dữ liệu.",
     "en": "Smart devices; artificial intelligence; Industry 4.0 and IoT; achievements of informatics: operating systems, networks, programming languages, databases."
    },
    "communication": {
     "vi": "Dùng mẫu câu mô tả khả năng, phân loại, nêu vai trò, giả định; trình bày ngắn trong nhóm.",
     "en": "Use frames to describe abilities, classify, give roles and imagine; give short group talks."
    },
    "cognition": {
     "vi": "Phân loại thiết bị; đánh giá câu trả lời của AI theo tiêu chí; suy luận về lợi ích và rủi ro của xe tự lái.",
     "en": "Classify devices; judge AI answers against criteria; reason about the benefits and risks of self-driving cars."
    },
    "culture": {
     "vi": "Là công dân số có trách nhiệm; kiểm tra thông tin do AI tạo ra; tôn trọng luật giao thông và bản quyền.",
     "en": "Be a responsible digital citizen; check AI-generated information; respect traffic law and licences."
    }
   },
   "phieu": {
    "tomTat": [
     "A smart device is an electronic device that can work on its own, connect to other devices and exchange data; some can imitate human abilities with AI.",
     "Industry 4.0 joins the real world and the digital world. Key achievements: IoT, cloud computing, big data and smart manufacturing.",
     "In the knowledge economy, knowledge gives products most of their value.",
     "Informatics helps in management, automation, science, engineering, communication and daily life.",
     "Main achievements of informatics: operating systems, computer networks and the Internet, high-level programming languages and database management systems."
    ],
    "viDu": {
     "de": "Is a robot vacuum cleaner a smart device? Explain.",
     "buoc": [
      "Step 1 – Check: can it work on its own? Yes, it cleans without a person.",
      "Step 2 – Check: can it detect and connect? Yes, it detects obstacles and connects to a phone app.",
      "Step 3 – Conclusion: it is a smart device."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which device is a smart device?",
      "chon": [
       "a calculator",
       "a mechanical watch",
       "a smartwatch",
       "an electronic scale"
      ],
      "dung": 2,
      "dap": "C. a smartwatch."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "sensor",
        "cảm biến"
       ],
       [
        "automation",
        "tự động hoá"
       ],
       [
        "database",
        "cơ sở dữ liệu"
       ],
       [
        "artificial intelligence",
        "trí tuệ nhân tạo"
       ]
      ],
      "dap": "1 – cảm biến; 2 – tự động hoá; 3 – cơ sở dữ liệu; 4 – trí tuệ nhân tạo."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Every electronic device is a smart device.",
        "dung": false
       },
       {
        "en": "IoT is one of the achievements of Industry 4.0.",
        "dung": true
       },
       {
        "en": "An answer from AI is always correct.",
        "dung": false
       },
       {
        "en": "Python is a high-level programming language.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A self-driving car uses ______ to detect obstacles and ______ to make decisions.",
      "dap": "sensors; artificial intelligence (AI)."
     },
     {
      "loai": "giaiThich",
      "de": "Write two English sentences: what would happen if there were no computers in hospitals?",
      "dap": "Example: Doctors would find diseases more slowly. Patients' records would be lost more easily."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 2 (Vai trò của thiết bị thông minh và tin học đối với xã hội)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhận biết được thiết bị thông minh và giải thích vì sao.",
      "en": "Recognises smart devices and explains why."
     },
     {
      "vi": "Nêu được vai trò của thiết bị thông minh trong Cách mạng công nghiệp 4.0.",
      "en": "Describes the role of smart devices in Industry 4.0."
     },
     {
      "vi": "Kể được một số thành tựu và ứng dụng của tin học.",
      "en": "Names some achievements and applications of informatics."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: smart device, AI, sensor, IoT, automation.",
      "en": "Uses the key words correctly: smart device, AI, sensor, IoT, automation."
     },
     {
      "vi": "Nói được câu mô tả khả năng và câu giả định theo mẫu.",
      "en": "Says ability and imagining sentences with the frames."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh giải thích vì sao điện thoại thông minh là thiết bị thông minh.",
      "en": "Write one English sentence that explains why a smartphone is a smart device."
     },
     {
      "vi": "Kể một thành tựu của tin học mà em dùng hằng ngày.",
      "en": "Name one achievement of informatics that you use every day."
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
     "vi": "Đặt tình huống đồng hồ thông minh và camera VAR; dự đoán đồng hồ lịch vạn niên có phải thiết bị thông minh.",
     "en": "Set the smartwatch and VAR problem; predict whether a digital calendar clock is smart."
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
     "vi": "Làm Hoạt động 1, câu hỏi Hình 2.3 và Hoạt động 2 trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activity 1, the Figure 2.3 question and Activity 2 on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai02.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai02.html; observation table."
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
     "vi": "Xếp thiết bị thể thao theo hai tiêu chí; ghép bốn thành tựu 4.0 với ví dụ bóng đá.",
     "en": "Sort sports devices by the two criteria; match the four Industry 4.0 technologies with football examples."
    },
    "noiDung": {
     "vi": "Bảng phân loại.",
     "en": "Sorting table."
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
     "vi": "Kiến thức: vai trò của thiết bị thông minh và tin học",
     "en": "Explain: smart devices and the role of computing"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu thiết bị thông minh, IoT, cách mạng công nghiệp 4.0, kinh tế tri thức và vai trò tin học song ngữ.",
     "en": "State smart devices, IoT, Industry 4.0, the knowledge economy and the role of computing in both languages."
    },
    "noiDung": {
     "vi": "Tự chủ + kết nối; AI, IoT, điện toán đám mây, dữ liệu lớn.",
     "en": "Autonomy + connectivity; AI, IoT, cloud computing, big data."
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
     "vi": "Phản biện câu trả lời AI: đồng hồ lịch vạn niên có màn hình LED nên là thiết bị thông minh.",
     "en": "Question the AI claim that an LED calendar clock is smart because of its screen."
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
     "vi": "Luyện tập nhận biết thiết bị thông minh; tìm thiết bị thông minh trong nhà và trên sân bóng; củng cố từ vựng.",
     "en": "Practise spotting smart devices; find them at home and at the pitch; review vocabulary."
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 2. Vai trò của thiết bị thông minh và tin học đối với xã hội",
    "en": "Lesson 2. The role of smart devices and informatics in society"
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
      "vi": "Đồng hồ thông minh đếm bước chạy, camera VAR trên sân bóng → nhận biết thiết bị thông minh trên trang tự học → xếp thiết bị theo hai tiêu chí tự chủ và kết nối; bốn thành tựu của cách mạng công nghiệp 4.0 → phản biện câu trả lời của AI coi mọi thiết bị có màn hình số là thông minh",
      "en": "A smartwatch counting a runner's steps and VAR cameras at a stadium → spot smart devices on the self-study page → sort devices by autonomy and connectivity; the four technologies of Industry 4.0 → question an AI answer that calls every device with a digital screen smart"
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
     "Good morning, class. A smartwatch tracks your running in training and sends it to your phone. Today we ask: what makes a device smart?",
     "Chào cả lớp. Đồng hồ thông minh ghi lại quãng chạy khi tập và gửi sang điện thoại. Hôm nay ta tìm hiểu: thế nào là thiết bị thông minh?"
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
     "smart device",
     "/smɑːt dɪˈvaɪs/",
     "thiết bị thông minh"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai02.html (Hoạt động 1 nhận biết thiết bị thông minh, bảng bốn thành tựu của cách mạng công nghiệp 4.0, Hoạt động 2 vai trò của tin học, câu hỏi có đáp án ẩn). Bài cũ (tin10-bai02) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** thiết bị thông minh qua hai dấu hiệu: hoạt động tự chủ và tự kết nối trao đổi dữ liệu.",
       "en": "**Recognise** a smart device by two signs: it works on its own and connects to other devices to exchange data."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học**, xếp loại thiết bị và nêu vai trò của tin học trong các lĩnh vực.",
       "en": "**Do the activities on the self-study page**, sort devices and state the role of computing in different fields."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** AI, IoT, điện toán đám mây, dữ liệu lớn trong cách mạng công nghiệp 4.0.",
       "en": "**Explain AI, IoT, cloud computing and big data in Industry 4.0 in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm thiết bị có màn hình số với thiết bị thông minh.",
       "en": "**Judge an AI answer**: spot a device with a digital screen mistaken for a smart device."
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
         "vi": "Tình huống đồng hồ thông minh, camera VAR; dự đoán",
         "en": "Smartwatch and VAR cameras; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động nhận biết thiết bị thông minh trên trang tự học",
         "en": "Spot smart devices on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Xếp thiết bị theo hai tiêu chí; bốn thành tựu 4.0",
         "en": "Sort devices by two criteria; the four Industry 4.0 technologies"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thiết bị thông minh, vai trò tin học song ngữ",
         "en": "Smart devices and the role of computing in two languages"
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
         "vi": "smart device",
         "en": "smart device"
        },
        {
         "vi": "/smɑːt dɪˈvaɪs/",
         "en": "/smɑːt dɪˈvaɪs/"
        },
        {
         "vi": "thiết bị thông minh",
         "en": "thiết bị thông minh"
        }
       ],
       [
        {
         "vi": "artificial intelligence (AI)",
         "en": "artificial intelligence (AI)"
        },
        {
         "vi": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
         "en": "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/"
        },
        {
         "vi": "trí tuệ nhân tạo",
         "en": "trí tuệ nhân tạo"
        }
       ],
       [
        {
         "vi": "sensor",
         "en": "sensor"
        },
        {
         "vi": "/ˈsensə(r)/",
         "en": "/ˈsensə(r)/"
        },
        {
         "vi": "cảm biến",
         "en": "cảm biến"
        }
       ],
       [
        {
         "vi": "Internet of Things (IoT)",
         "en": "Internet of Things (IoT)"
        },
        {
         "vi": "/ˌɪntənet əv ˈθɪŋz/",
         "en": "/ˌɪntənet əv ˈθɪŋz/"
        },
        {
         "vi": "Internet vạn vật",
         "en": "Internet vạn vật"
        }
       ],
       [
        {
         "vi": "Industry 4.0",
         "en": "Industry 4.0"
        },
        {
         "vi": "/ˈɪndəstri fɔː pɔɪnt ˈəʊ/",
         "en": "/ˈɪndəstri fɔː pɔɪnt ˈəʊ/"
        },
        {
         "vi": "cách mạng công nghiệp lần thứ tư",
         "en": "cách mạng công nghiệp lần thứ tư"
        }
       ],
       [
        {
         "vi": "automation",
         "en": "automation"
        },
        {
         "vi": "/ˌɔːtəˈmeɪʃn/",
         "en": "/ˌɔːtəˈmeɪʃn/"
        },
        {
         "vi": "tự động hoá",
         "en": "tự động hoá"
        }
       ],
       [
        {
         "vi": "operating system",
         "en": "operating system"
        },
        {
         "vi": "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
         "en": "/ˈɒpəreɪtɪŋ ˈsɪstəm/"
        },
        {
         "vi": "hệ điều hành",
         "en": "hệ điều hành"
        }
       ],
       [
        {
         "vi": "programming language",
         "en": "programming language"
        },
        {
         "vi": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/",
         "en": "/ˈprəʊɡræmɪŋ ˈlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ lập trình",
         "en": "ngôn ngữ lập trình"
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
     "smart device",
     "/smɑːt dɪˈvaɪs/",
     "thiết bị thông minh"
    ],
    [
     "artificial intelligence (AI)",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "Internet of Things (IoT)",
     "/ˌɪntənet əv ˈθɪŋz/",
     "Internet vạn vật"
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
    "vi": "Tình huống: thiết bị thông minh trên sân bóng",
    "en": "Problem: smart devices at the pitch"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khi tập, cầu thủ đeo đồng hồ thông minh ghi quãng chạy, nhịp tim rồi tự gửi sang điện thoại. Ở các giải lớn, camera VAR gửi hình về phòng trọng tài video. Bảng tỉ số điện tử ở sân trường thì chỉ hiện số khi người trực bấm nút.",
      "en": "In training, players wear smartwatches that log distance and heart rate and send them to a phone. At big tournaments, VAR cameras send footage to the video room. The school's electronic scoreboard only shows numbers when someone presses a button."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Tự hoạt động?",
        "en": "Works on its own?"
       },
       {
        "vi": "Tự kết nối?",
        "en": "Connects by itself?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đồng hồ thông minh",
         "en": "Smartwatch"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có (bluetooth)",
         "en": "yes (bluetooth)"
        }
       ],
       [
        {
         "vi": "Camera VAR",
         "en": "VAR camera"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Bảng tỉ số bấm tay",
         "en": "Push-button scoreboard"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thiết bị thông minh cần có những dấu hiệu nào?",
       "en": "What signs must a smart device have?"
      },
      "chon": [
       {
        "vi": "Hoạt động tự chủ nhờ phần mềm cài sẵn và tự kết nối với thiết bị khác để trao đổi dữ liệu.",
        "en": "It works on its own using built-in software and connects to other devices to exchange data."
       },
       {
        "vi": "Có màn hình số.",
        "en": "It has a digital screen."
       },
       {
        "vi": "Chạy bằng điện.",
        "en": "It runs on electricity."
       },
       {
        "vi": "Có giá đắt.",
        "en": "It is expensive."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Màn hình số hay chạy bằng điện chưa đủ để là thiết bị thông minh.",
       "en": "A digital screen or electricity is not enough to make a device smart."
      }
     }
    }
   ],
   "giang": [
    [
     "Smart means autonomous and connected.",
     "Thông minh nghĩa là tự chủ và kết nối."
    ]
   ],
   "meo": "Có thể cho học sinh xem đồng hồ thông minh thật."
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
      "vi": "Đồng hồ lịch vạn niên treo ở phòng thay đồ có màn hình LED, tự chạy giờ, hiện ngày âm lịch nhưng không kết nối với thiết bị nào. Nó có phải thiết bị thông minh không?",
      "en": "A calendar clock in the changing room has an LED screen, keeps time and shows the lunar date, but connects to nothing. Is it a smart device?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Có, vì có màn hình số.",
       "en": "A. Yes, because it has a digital screen."
      },
      {
       "vi": "B. Không, vì không có khả năng kết nối để trao đổi dữ liệu.",
       "en": "B. No, because it cannot connect to exchange data."
      },
      {
       "vi": "C. Có, vì chạy bằng điện.",
       "en": "C. Yes, because it runs on electricity."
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
       "vi": "Vai trò của thiết bị thông minh và tin học đối với xã hội – trang tự học Tin 10 Bài 2",
       "en": "Smart devices and the role of computing in society – Tin 10 Lesson 2 self-study page"
      },
      "url": "../tin-hoc/tin10-bai02.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, câu hỏi Hình 2.3, Hoạt động 2 và bảng lĩnh vực ứng dụng trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: chọn thiết bị thông minh trong bốn thiết bị (lịch vạn niên, điện thoại, camera kết nối Internet, máy ảnh số) rồi mở Đáp án.",
        "en": "Activity 1: pick the smart devices among four (calendar clock, mobile phone, Internet camera, digital camera), then open the answer."
       },
       {
        "vi": "Câu hỏi Hình 2.3: cân điện tử, đồng hồ kết nối điện thoại, máy tính cầm tay, thiết bị nào thông minh và vì sao?",
        "en": "Figure 2.3 question: an electronic scale, a phone-linked watch and a calculator; which is smart and why?"
       },
       {
        "vi": "Hoạt động 2: cuộc sống thay đổi thế nào nếu không có máy tính; đọc bảng năm lĩnh vực ứng dụng tin học.",
        "en": "Activity 2: how would life change without computers; read the table of five application fields."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Check both signs: autonomy and connection.",
     "Kiểm tra cả hai dấu hiệu: tự chủ và kết nối."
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
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Thông minh?",
        "en": "Smart?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Điện thoại di động",
         "en": "Mobile phone"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Camera kết nối Internet",
         "en": "Internet camera"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Đồng hồ kết nối điện thoại",
         "en": "Phone-linked watch"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Đồng hồ lịch vạn niên, máy ảnh số",
         "en": "Calendar clock, digital camera"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "Cân điện tử, máy tính cầm tay",
         "en": "Electronic scale, calculator"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A screen alone doesn't make a device smart.",
     "Chỉ có màn hình thì chưa phải thiết bị thông minh."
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
    "vi": "Cách mạng công nghiệp 4.0 trên sân bóng",
    "en": "Industry 4.0 at the stadium"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành tựu",
        "en": "Technology"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       },
       {
        "vi": "Ví dụ bóng đá",
        "en": "Football example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trí tuệ nhân tạo (AI)",
         "en": "Artificial intelligence (AI)"
        },
        {
         "vi": "máy bắt chước tư duy con người",
         "en": "machines imitating human thinking"
        },
        {
         "vi": "phần mềm tự nhận diện việt vị",
         "en": "software that detects offside"
        }
       ],
       [
        {
         "vi": "Internet vạn vật (IoT)",
         "en": "Internet of Things (IoT)"
        },
        {
         "vi": "thiết bị thông minh kết nối, tự thu thập dữ liệu",
         "en": "smart devices linked to collect data"
        },
        {
         "vi": "cảm biến trong bóng, đồng hồ cầu thủ",
         "en": "sensors in the ball, players' watches"
        }
       ],
       [
        {
         "vi": "Điện toán đám mây",
         "en": "Cloud computing"
        },
        {
         "vi": "dùng tài nguyên tính toán, lưu trữ qua mạng",
         "en": "computing and storage over the network"
        },
        {
         "vi": "lưu video trận đấu trên mạng",
         "en": "match videos stored online"
        }
       ],
       [
        {
         "vi": "Dữ liệu lớn",
         "en": "Big data"
        },
        {
         "vi": "xử lí khối dữ liệu cực lớn, biến đổi liên tục",
         "en": "processing huge, fast-changing data"
        },
        {
         "vi": "thống kê hàng triệu đường chuyền",
         "en": "statistics on millions of passes"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: thiết bị thông minh là thành phần chủ chốt của IoT; tin học thay đổi quản lí, tự động hoá, khoa học kĩ thuật, cách làm việc và giao tiếp cộng đồng.",
      "en": "Conclusion: smart devices are the key part of IoT; computing changes management, automation, science, how people work and how communities communicate."
     }
    }
   ],
   "giang": [
    [
     "Smart devices are the heart of the Internet of Things.",
     "Thiết bị thông minh là trung tâm của Internet vạn vật."
    ]
   ],
   "meo": "Năng lực số: nhận biết công nghệ số quanh mình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thiết bị thông minh và vai trò của tin học",
    "en": "Smart devices and the role of computing"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thiết bị thông minh là thiết bị điện tử hoạt động tự chủ ở mức độ nhất định nhờ phần mềm cài sẵn và tự kết nối không dây (bluetooth, wifi) để tiếp nhận, xử lí, truyền dữ liệu. Khả năng máy móc bắt chước tư duy con người gọi là trí tuệ nhân tạo (AI).",
       "en": "A smart device is an electronic device that works on its own to some degree using built-in software and connects wirelessly (bluetooth, wifi) to receive, process and send data. Machines imitating human thinking is called artificial intelligence (AI)."
      },
      {
       "vi": "Cách mạng công nghiệp 4.0 dựa trên công nghệ số: AI, IoT, điện toán đám mây, dữ liệu lớn; xoá mờ ranh giới thế giới thực và thế giới số; thúc đẩy kinh tế tri thức.",
       "en": "Industry 4.0 rests on digital technology: AI, IoT, cloud computing and big data; it blurs the line between the physical and digital worlds and drives the knowledge economy."
      },
      {
       "vi": "Tin học đóng góp vào quản lí, tự động hoá, giải bài toán khoa học kĩ thuật, thay đổi cách làm việc, giao tiếp cộng đồng; thành tựu như hệ điều hành, Internet, điện thoại thông minh.",
       "en": "Computing contributes to management, automation, scientific problems, new ways of working and community communication; milestones include operating systems, the Internet and smartphones."
      }
     ]
    }
   ],
   "giang": [
    [
     "Industry four point zero is built on digital technology.",
     "Cách mạng công nghiệp 4.0 dựa trên công nghệ số."
    ]
   ],
   "lenh": [
    [
     "Say the four technologies in English.",
     "Nói bốn thành tựu bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "Internet of Things",
     "/ˌɪntənet əv ˈθɪŋz/",
     "Internet vạn vật"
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
    "vi": "Ví dụ: hệ thống công nghệ đường biên",
    "en": "Example: goal-line technology"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhiều camera tốc độ cao quanh khung thành tự ghi hình (thiết bị hoạt động tự chủ).",
       "en": "Several high-speed cameras around the goal record by themselves (devices working on their own)."
      },
      {
       "vi": "Hình ảnh truyền qua mạng về máy tính xử lí trong chưa đầy một giây (kết nối, xử lí dữ liệu).",
       "en": "Footage travels over the network to a computer that processes it in under a second (connection and processing)."
      },
      {
       "vi": "Kết quả bóng đã qua vạch được gửi thẳng tới đồng hồ của trọng tài (truyền dữ liệu tới thiết bị thông minh khác).",
       "en": "The goal decision goes straight to the referee's watch (data sent to another smart device)."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Đây là một hệ thống IoT nhỏ: các thiết bị thông minh tự thu thập, xử lí và trao đổi thông tin.",
      "en": "This is a small IoT system: smart devices collect, process and share information by themselves."
     }
    }
   ],
   "giang": [
    [
     "The cameras and the watch talk to each other.",
     "Camera và đồng hồ trao đổi dữ liệu với nhau."
    ]
   ],
   "meo": "Có thể chiếu một đoạn video về công nghệ đường biên nếu có."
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
      "vi": "Câu hỏi: đồng hồ lịch vạn niên có phải thiết bị thông minh không? Chatbot trả lời: Có, vì nó có màn hình LED, chạy bằng điện và tự hiện ngày âm lịch.",
      "en": "Question: is a calendar clock a smart device? A chatbot answers: Yes, because it has an LED screen, runs on electricity and shows the lunar date by itself."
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
        "vi": "Màn hình số và chạy bằng điện chưa đủ; đồng hồ lịch vạn niên không kết nối để trao đổi dữ liệu nên không phải thiết bị thông minh.",
        "en": "A digital screen and electricity are not enough; the clock cannot connect to exchange data, so it isn't smart."
       },
       {
        "vi": "Đúng, nó là thiết bị thông minh.",
        "en": "It's right; it is smart."
       },
       {
        "vi": "Sai vì nó không chạy bằng điện.",
        "en": "Wrong because it doesn't run on electricity."
       },
       {
        "vi": "Sai vì nó không có màn hình.",
        "en": "Wrong because it has no screen."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục Lỗi hay gặp trên trang tự học: thiết bị có màn hình số chưa chắc là thiết bị thông minh.",
       "en": "Check Common mistakes on the self-study page: a device with a digital screen isn't necessarily smart."
      }
     }
    }
   ],
   "giang": [
    [
     "Check AI answers against the definition.",
     "Đối chiếu câu trả lời của AI với định nghĩa."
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
       "vi": "IoT là gì?",
       "en": "What is IoT?"
      },
      "chon": [
       {
        "vi": "Kết nối các thiết bị thông minh với nhau để thu thập, xử lí thông tin tự động.",
        "en": "Linking smart devices to collect and process information automatically."
       },
       {
        "vi": "Chỉ kết nối các máy tính để bàn.",
        "en": "Linking only desktop computers."
       },
       {
        "vi": "Một loại máy tính bảng.",
        "en": "A kind of tablet."
       },
       {
        "vi": "Một mạng xã hội.",
        "en": "A social network."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "IoT kết nối các thiết bị thông minh, không chỉ các máy tính.",
       "en": "IoT links smart devices, not just computers."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 2 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 2 practice test with solutions on Góc Lý Tin."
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
    "vi": "Thiết bị thông minh quanh em",
    "en": "Smart devices around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: liệt kê ba thiết bị thông minh trong gia đình, ghi rõ nó tự làm việc gì và kết nối với thiết bị nào.",
       "en": "At home: list three smart devices in your family, noting what each does by itself and what it connects to."
      },
      {
       "vi": "Tìm hiểu một công nghệ thông minh trong bóng đá (VAR, công nghệ đường biên, áo có cảm biến) và trình bày bằng ba câu tiếng Anh.",
       "en": "Research one smart football technology (VAR, goal-line technology, sensor vests) and present it in three English sentences."
      },
      {
       "vi": "Nêu một lĩnh vực mà tin học làm thay đổi cách làm việc của người thân em.",
       "en": "Name one field where computing changed how a relative of yours works."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thiết bị thông minh giúp ích nhiều, nhưng em cần chú ý gì về dữ liệu cá nhân?",
      "en": "Discuss: smart devices help a lot, but what should you watch out for with personal data?"
     }
    }
   ],
   "giang": [
    [
     "Smart devices collect data about you.",
     "Thiết bị thông minh thu thập dữ liệu về em."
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
        "smart device",
        "thiết bị thông minh"
       ],
       [
        "artificial intelligence (AI)",
        "trí tuệ nhân tạo"
       ],
       [
        "sensor",
        "cảm biến"
       ],
       [
        "Internet of Things (IoT)",
        "Internet vạn vật"
       ],
       [
        "Industry 4.0",
        "cách mạng công nghiệp lần thứ tư"
       ],
       [
        "automation",
        "tự động hoá"
       ],
       [
        "operating system",
        "hệ điều hành"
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
       "vi": "Nêu hai dấu hiệu của thiết bị thông minh.",
       "en": "Give two signs of a smart device."
      },
      {
       "vi": "Kể bốn thành tựu của cách mạng công nghiệp 4.0.",
       "en": "Name the four Industry 4.0 technologies."
      },
      {
       "vi": "Cân điện tử có phải thiết bị thông minh không?",
       "en": "Is an electronic scale a smart device?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: tự chủ nhờ phần mềm, tự kết nối trao đổi dữ liệu. Câu 2: AI, IoT, điện toán đám mây, dữ liệu lớn. Câu 3: không.",
      "en": "Answer to question 1: works on its own with software, connects to exchange data. Question 2: AI, IoT, cloud computing, big data. Question 3: no."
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
      "vi": "Bài sau: một số kiểu dữ liệu và dữ liệu văn bản. Về nhà liệt kê thiết bị thông minh trong nhà và làm đề tự luyện.",
      "en": "Next lesson: data types and text data. At home, list the smart devices at home and do the practice test."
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
