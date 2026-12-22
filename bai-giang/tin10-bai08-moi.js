/* Bài giảng song ngữ – Bài 8. Mạng máy tính trong cuộc sống hiện đại – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai08.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Internet có phạm vi toàn cầu; điện thoại vào Internet qua 3G, 4G, 5G hoặc wifi. Hub, Switch chỉ chuyển tiếp dữ liệu trong LAN; Router nối các LAN, dữ liệu có địa chỉ nơi nhận không trong LAN thì gửi theo cổng Internet. Internet là một mạng diện rộng (WAN) quy mô toàn cầu, không có chủ sở hữu nhưng có tổ chức điều phối.
   Bài cũ tin10-bai08 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai08-moi",
 "tieuDe": {
  "vi": "Bài 8. Mạng máy tính trong cuộc sống hiện đại (khung Góc Lý Tin)",
  "en": "Lesson 8. Computer networks in modern life (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Ảnh hoặc thiết bị thật: bộ định tuyến wifi có cổng LAN và cổng INTERNET, bộ chuyển mạch, cáp mạng.",
     "en": "Photos or real devices: a wifi router with LAN and INTERNET ports, a switch, network cables."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, hai thảo luận bằng tiếng Anh và Worksheet 8. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “A LAN is … , but the Internet is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, two English discussions and Worksheet 8. Beginner classes: Level 1 – only the word list and the frame “A LAN is …, but the Internet is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "computer network",
     "am": "/kəmˈpjuːtə ˈnetwɜːk/",
     "nghia": "mạng máy tính",
     "cau": "A computer network lets devices share data and printers."
    },
    {
     "tu": "local area network (LAN)",
     "am": "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
     "nghia": "mạng cục bộ",
     "cau": "Our school computer room has a LAN."
    },
    {
     "tu": "wide area network (WAN)",
     "am": "/waɪd ˈeəriə ˈnetwɜːk/",
     "nghia": "mạng diện rộng",
     "cau": "A bank uses a WAN to link its branches."
    },
    {
     "tu": "Internet service provider (ISP)",
     "am": "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/",
     "nghia": "nhà cung cấp dịch vụ Internet",
     "cau": "We pay an ISP to access the Internet."
    },
    {
     "tu": "router",
     "am": "/ˈruːtə(r)/",
     "nghia": "bộ định tuyến",
     "cau": "The router connects our home network to the Internet."
    },
    {
     "tu": "cloud computing",
     "am": "/klaʊd kəmˈpjuːtɪŋ/",
     "nghia": "điện toán đám mây",
     "cau": "With cloud computing, we rent resources on demand."
    },
    {
     "tu": "Software as a Service (SaaS)",
     "am": "/ˈsɒftweər əz ə ˈsɜːvɪs/",
     "nghia": "phần mềm như một dịch vụ",
     "cau": "Gmail is an example of SaaS."
    },
    {
     "tu": "Internet of Things (IoT)",
     "am": "/ˌɪntənet əv ˈθɪŋz/",
     "nghia": "Internet vạn vật",
     "cau": "In the Internet of Things, smart devices collect and exchange data."
    },
    {
     "tu": "sensor",
     "am": "/ˈsensə(r)/",
     "nghia": "cảm biến",
     "cau": "A sensor in a smart home detects people in the room."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "A LAN covers a small area, but the Internet is global.",
       "Nobody owns the whole Internet, whereas a school owns its LAN."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu vai trò",
       "en": "Describing roles"
      },
      "mau": [
       "The Internet helps us study online.",
       "A router forwards data between networks."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "Google Docs is SaaS because we use the software online.",
       "A digital map for delivery apps is PaaS."
      ]
     },
     {
      "chucNang": {
       "vi": "Giả định, đề xuất",
       "en": "Imagining and suggesting"
      },
      "mau": [
       "Without the Internet, we could not send email.",
       "In a smart classroom, sensors could take attendance."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi so sánh LAN và Internet, khi thảo luận “một ngày không có Internet”, khi thiết kế lớp học thông minh và khi chơi trò chơi ôn tập.",
     "en": "Students use English when they compare a LAN with the Internet, discuss “a day without the Internet”, design a smart classroom and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Mạng máy tính, LAN, WAN, Internet; thiết bị đầu cuối, thiết bị kết nối; vai trò của Internet; điện toán đám mây (SaaS, PaaS, IaaS); Internet vạn vật.",
     "en": "Computer networks, LAN, WAN, the Internet; end and connecting devices; the role of the Internet; cloud computing (SaaS, PaaS, IaaS); the Internet of Things."
    },
    "communication": {
     "vi": "Dùng mẫu câu so sánh, nêu vai trò, phân loại, giả định, đề xuất.",
     "en": "Use frames to compare, describe roles, classify, imagine and suggest."
    },
    "cognition": {
     "vi": "So sánh mạng; phân loại dịch vụ đám mây; suy luận lợi ích của công tơ điện tử; thiết kế giải pháp IoT.",
     "en": "Compare networks; classify cloud services; reason about electronic meters; design an IoT solution."
    },
    "culture": {
     "vi": "Dùng Internet an toàn, cân bằng; tôn trọng quyền riêng tư khi dùng camera, cảm biến.",
     "en": "Use the Internet safely and in balance; respect privacy with cameras and sensors."
    }
   },
   "phieu": {
    "tomTat": [
     "A computer network connects devices so they can share data and resources. A LAN covers a small area; a WAN links LANs over a large area. The Internet is a global network of networks that nobody owns.",
     "End devices (computers, phones) send and receive data; connecting devices (switches, routers) forward it. We access the Internet through an ISP.",
     "The Internet supports communication, education, entertainment and health care.",
     "Cloud computing provides resources on demand for a fee: SaaS (software), PaaS (platforms), IaaS (infrastructure). Benefits: flexibility, availability, quality, lower cost.",
     "The Internet of Things connects smart devices that collect and exchange data in real time, e.g. electronic toll collection and smart homes."
    ],
    "viDu": {
     "de": "Classify three cloud services: Google Docs, a digital map for a delivery app, and renting a virtual server.",
     "buoc": [
      "Step 1 – Google Docs: we use ready-made software online → SaaS.",
      "Step 2 – A digital map that developers build their app on → PaaS.",
      "Step 3 – Renting a virtual server (hardware, storage) → IaaS."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which device forwards data between networks?",
      "chon": [
       "a printer",
       "a router",
       "a smartphone",
       "a monitor"
      ],
      "dung": 1,
      "dap": "B. a router."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "LAN",
        "mạng cục bộ"
       ],
       [
        "ISP",
        "nhà cung cấp dịch vụ Internet"
       ],
       [
        "cloud computing",
        "điện toán đám mây"
       ],
       [
        "sensor",
        "cảm biến"
       ]
      ],
      "dap": "1 – mạng cục bộ; 2 – nhà cung cấp dịch vụ Internet; 3 – điện toán đám mây; 4 – cảm biến."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "One company owns the whole Internet.",
        "dung": false
       },
       {
        "en": "Gmail is an example of SaaS.",
        "dung": true
       },
       {
        "en": "IoT devices can only connect through the Internet.",
        "dung": false
       },
       {
        "en": "A WAN can link LANs in different provinces.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Electronic toll collection uses an ______ tag on the car, so the car does not need to ______ at the toll gate.",
      "dap": "RFID; stop."
     },
     {
      "loai": "giaiThich",
      "de": "Suggest one IoT idea for your classroom in one or two English sentences.",
      "dap": "Example: A sensor could turn off the lights and fans when the classroom is empty, so the school saves energy."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 8 (Mạng máy tính trong cuộc sống hiện đại)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được LAN, WAN và Internet; nêu vai trò thiết bị đầu cuối, thiết bị kết nối.",
      "en": "Tells LAN, WAN and the Internet apart; describes end and connecting devices."
     },
     {
      "vi": "Nêu được vai trò của Internet và một số dịch vụ điện toán đám mây.",
      "en": "Describes the role of the Internet and some cloud services."
     },
     {
      "vi": "Giải thích được IoT qua ví dụ.",
      "en": "Explains IoT with examples."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: LAN, WAN, ISP, router, cloud computing, IoT.",
      "en": "Uses the key words correctly: LAN, WAN, ISP, router, cloud computing, IoT."
     },
     {
      "vi": "Nói được câu so sánh và câu đề xuất theo mẫu.",
      "en": "Says comparison and suggestion sentences with the frames."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh so sánh LAN và Internet.",
      "en": "Write one English sentence comparing a LAN and the Internet."
     },
     {
      "vi": "Kể một dịch vụ đám mây em dùng và cho biết nó thuộc loại nào.",
      "en": "Name one cloud service you use and say which type it is."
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
     "vi": "Đặt tình huống phát trực tiếp trận chung kết; dự đoán cách điện thoại phụ huynh vào Internet.",
     "en": "Set the live-stream problem; predict how parents' phones get on the Internet."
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
     "vi": "Làm Hoạt động 1, đọc bảng so sánh LAN – Internet, bảng thiết bị mạng và câu hỏi nhà cung cấp dịch vụ trên trang tự học.",
     "en": "Do Activity 1, read the LAN–Internet comparison, the network device table and the ISP question on the self-study page."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai08.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai08.html; observation table."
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
     "vi": "Vẽ đường đi dữ liệu từ camera sân bóng tới điện thoại phụ huynh; nêu vai trò từng thiết bị.",
     "en": "Draw the data path from the pitch camera to a parent's phone; give each device's role."
    },
    "noiDung": {
     "vi": "Sơ đồ đường đi, bảng thiết bị.",
     "en": "Path diagram, device table."
    },
    "sanPham": {
     "vi": "Sơ đồ hoàn chỉnh.",
     "en": "A completed diagram."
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
     "vi": "Kiến thức: mạng máy tính trong cuộc sống hiện đại",
     "en": "Explain: computer networks in modern life"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu LAN, WAN, Internet, thiết bị mạng, vai trò Internet, đám mây, IoT song ngữ.",
     "en": "State LAN, WAN, the Internet, network devices, the Internet's role, the cloud and IoT in both languages."
    },
    "noiDung": {
     "vi": "Router: không có trong LAN thì gửi theo cổng Internet.",
     "en": "Router: if the address isn't in the LAN, send it out the Internet port."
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
     "vi": "Phản biện câu trả lời AI: dùng Switch để nối mạng LAN của trường với Internet.",
     "en": "Question the AI claim that a switch connects the school LAN to the Internet."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, bảng thiết bị.",
     "en": "The AI answer and the device table."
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
     "vi": "Luyện tập phân loại mạng, thiết bị; tìm dịch vụ đám mây, IoT quanh em; củng cố từ vựng.",
     "en": "Practise classifying networks and devices; find cloud and IoT services around you; review vocabulary."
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
    "vi": "Bài 8. Mạng máy tính trong cuộc sống hiện đại",
    "en": "Lesson 8. Computer networks in modern life"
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
      "vi": "Phòng máy của trường phát trực tiếp trận chung kết lên mạng → phân biệt LAN, Internet và thiết bị mạng trên trang tự học → vẽ đường đi của dữ liệu từ camera tới khán giả ở xa; điện toán đám mây, IoT → phản biện câu trả lời của AI cho rằng Switch nối các mạng LAN với nhau",
      "en": "The school's computer room live-streams the final → tell LAN from the Internet and name network devices on the self-study page → trace the data from the camera to far-away viewers; cloud computing and IoT → question an AI answer that says a switch joins LANs together"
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
     "Good morning, class. Our final will be streamed live so parents can watch from home. Today we follow the data through the school network to the Internet.",
     "Chào cả lớp. Trận chung kết sẽ được phát trực tiếp để phụ huynh xem ở nhà. Hôm nay ta theo dấu dữ liệu đi qua mạng của trường ra Internet."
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
     "computer network",
     "/kəmˈpjuːtə ˈnetwɜːk/",
     "mạng máy tính"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai08.html (Hoạt động 1 phân biệt LAN và Internet, Hình 8.1, 8.2, bảng so sánh, bảng thiết bị mạng, vai trò của Internet, điện toán đám mây, IoT, câu hỏi có đáp án). Bài cũ (tin10-bai08) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** mạng LAN, mạng diện rộng WAN, Internet và vai trò của thiết bị đầu cuối, Hub, Switch, Router.",
       "en": "**Recognise** LANs, WANs, the Internet and the roles of end devices, hubs, switches and routers."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học** và mô tả đường đi của dữ liệu qua mạng.",
       "en": "**Do the activities on the self-study page** and describe how data travels through a network."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vai trò của Internet, điện toán đám mây, IoT trong đời sống.",
       "en": "**Explain in Vietnamese and in English** the role of the Internet, cloud computing and IoT in daily life."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm Switch với Router.",
       "en": "**Judge an AI answer**: spot a switch mistaken for a router."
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
         "vi": "Tình huống phát trực tiếp trận chung kết; dự đoán",
         "en": "Live-streaming the final; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Phân biệt LAN, Internet trên trang tự học",
         "en": "LAN versus Internet on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Đường đi của dữ liệu; đám mây, IoT",
         "en": "The data's path; cloud and IoT"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Mạng máy tính song ngữ",
         "en": "Computer networks in two languages"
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
         "vi": "computer network",
         "en": "computer network"
        },
        {
         "vi": "/kəmˈpjuːtə ˈnetwɜːk/",
         "en": "/kəmˈpjuːtə ˈnetwɜːk/"
        },
        {
         "vi": "mạng máy tính",
         "en": "mạng máy tính"
        }
       ],
       [
        {
         "vi": "local area network (LAN)",
         "en": "local area network (LAN)"
        },
        {
         "vi": "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
         "en": "/ˈləʊkl ˈeəriə ˈnetwɜːk/"
        },
        {
         "vi": "mạng cục bộ",
         "en": "mạng cục bộ"
        }
       ],
       [
        {
         "vi": "wide area network (WAN)",
         "en": "wide area network (WAN)"
        },
        {
         "vi": "/waɪd ˈeəriə ˈnetwɜːk/",
         "en": "/waɪd ˈeəriə ˈnetwɜːk/"
        },
        {
         "vi": "mạng diện rộng",
         "en": "mạng diện rộng"
        }
       ],
       [
        {
         "vi": "Internet service provider (ISP)",
         "en": "Internet service provider (ISP)"
        },
        {
         "vi": "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/",
         "en": "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/"
        },
        {
         "vi": "nhà cung cấp dịch vụ Internet",
         "en": "nhà cung cấp dịch vụ Internet"
        }
       ],
       [
        {
         "vi": "router",
         "en": "router"
        },
        {
         "vi": "/ˈruːtə(r)/",
         "en": "/ˈruːtə(r)/"
        },
        {
         "vi": "bộ định tuyến",
         "en": "bộ định tuyến"
        }
       ],
       [
        {
         "vi": "cloud computing",
         "en": "cloud computing"
        },
        {
         "vi": "/klaʊd kəmˈpjuːtɪŋ/",
         "en": "/klaʊd kəmˈpjuːtɪŋ/"
        },
        {
         "vi": "điện toán đám mây",
         "en": "điện toán đám mây"
        }
       ],
       [
        {
         "vi": "Software as a Service (SaaS)",
         "en": "Software as a Service (SaaS)"
        },
        {
         "vi": "/ˈsɒftweər əz ə ˈsɜːvɪs/",
         "en": "/ˈsɒftweər əz ə ˈsɜːvɪs/"
        },
        {
         "vi": "phần mềm như một dịch vụ",
         "en": "phần mềm như một dịch vụ"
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
     "computer network",
     "/kəmˈpjuːtə ˈnetwɜːk/",
     "mạng máy tính"
    ],
    [
     "local area network (LAN)",
     "/ˈləʊkl ˈeəriə ˈnetwɜːk/",
     "mạng cục bộ"
    ],
    [
     "wide area network (WAN)",
     "/waɪd ˈeəriə ˈnetwɜːk/",
     "mạng diện rộng"
    ],
    [
     "Internet service provider (ISP)",
     "/ˈɪntənet ˈsɜːvɪs prəˈvaɪdə(r)/",
     "nhà cung cấp dịch vụ Internet"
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
    "vi": "Tình huống: phát trực tiếp trận chung kết",
    "en": "Problem: live-streaming the final"
   },
   "khoi": [
    {
     "p": {
      "vi": "Camera ở sân trường nối vào máy tính phòng máy; phòng máy có bộ chuyển mạch và bộ định tuyến nối ra nhà cung cấp dịch vụ Internet. Phụ huynh ở xa xem trực tiếp trên điện thoại.",
      "en": "A camera at the school pitch feeds a computer in the computer room; the room has a switch and a router connected to an Internet service provider. Parents far away watch live on their phones."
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
        "vi": "Loại",
        "en": "Type"
       }
      ],
      "hang": [
       [
        {
         "vi": "Camera, máy tính, điện thoại",
         "en": "Camera, computer, phone"
        },
        {
         "vi": "thiết bị đầu cuối",
         "en": "end devices"
        }
       ],
       [
        {
         "vi": "Bộ chuyển mạch (Switch)",
         "en": "Switch"
        },
        {
         "vi": "thiết bị kết nối trong LAN",
         "en": "connects devices inside the LAN"
        }
       ],
       [
        {
         "vi": "Bộ định tuyến (Router)",
         "en": "Router"
        },
        {
         "vi": "nối LAN ra ngoài",
         "en": "connects the LAN to the outside"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phạm vi của Internet là gì?",
       "en": "What is the Internet's reach?"
      },
      "chon": [
       {
        "vi": "Toàn cầu.",
        "en": "Global."
       },
       {
        "vi": "Chỉ trong gia đình.",
        "en": "Only a home."
       },
       {
        "vi": "Chỉ trong một cơ quan.",
        "en": "Only an organisation."
       },
       {
        "vi": "Chỉ trong một tỉnh.",
        "en": "Only a province."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Internet là mạng diện rộng có quy mô toàn cầu.",
       "en": "The Internet is a wide area network on a global scale."
      }
     }
    }
   ],
   "giang": [
    [
     "Data travels from device to device.",
     "Dữ liệu đi từ thiết bị này sang thiết bị khác."
    ]
   ],
   "meo": "Cho học sinh xem bộ định tuyến thật, chỉ cổng LAN và cổng INTERNET."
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
      "vi": "Điện thoại của phụ huynh kết nối Internet để xem trận đấu bằng cách nào?",
      "en": "How does a parent's phone connect to the Internet to watch the match?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chỉ qua dịch vụ 3G, 4G, 5G.",
       "en": "A. Only through 3G, 4G or 5G."
      },
      {
       "vi": "B. Chỉ qua wifi.",
       "en": "B. Only through wifi."
      },
      {
       "vi": "C. Qua 3G, 4G, 5G hoặc gián tiếp qua wifi.",
       "en": "C. Through 3G, 4G, 5G or indirectly through wifi."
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
   "meo": "Đáp án C."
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
       "vi": "Mạng máy tính trong cuộc sống hiện đại – trang tự học Tin 10 Bài 8",
       "en": "Computer networks in modern life – Tin 10 Lesson 8 self-study page"
      },
      "url": "../tin-hoc/tin10-bai08.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, Hình 8.1, 8.2, bảng so sánh LAN – Internet, bảng thiết bị mạng và câu hỏi có đáp án trên trang.",
      "ds": [
       {
        "vi": "Khởi động: xem Hình 8.1, giải thích vì sao bộ định tuyến phân biệt cổng LAN và cổng INTERNET.",
        "en": "Engage: look at Figure 8.1 and explain why the router has separate LAN and INTERNET ports."
       },
       {
        "vi": "Hoạt động 1: trả lời hai câu về phạm vi Internet và cách điện thoại vào mạng, rồi mở Đáp án.",
        "en": "Activity 1: answer the two questions on the Internet's reach and how phones connect, then open the answer."
       },
       {
        "vi": "Đọc bảng so sánh LAN – Internet và bảng thiết bị; trả lời câu hỏi về nhà cung cấp dịch vụ Internet gia đình em dùng.",
        "en": "Read the LAN–Internet comparison and the device table; answer the question about your family's Internet provider."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The router decides where data goes.",
     "Bộ định tuyến quyết định dữ liệu đi đâu."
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
        "vi": "Tiêu chí",
        "en": "Criterion"
       },
       {
        "vi": "Mạng cục bộ (LAN)",
        "en": "LAN"
       },
       {
        "vi": "Internet",
        "en": "Internet"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phạm vi",
         "en": "Reach"
        },
        {
         "vi": "gia đình, cơ quan",
         "en": "home, organisation"
        },
        {
         "vi": "toàn cầu",
         "en": "global"
        }
       ],
       [
        {
         "vi": "Cách kết nối",
         "en": "Connection"
        },
        {
         "vi": "Hub, Switch, wifi",
         "en": "hubs, switches, wifi"
        },
        {
         "vi": "qua Router và nhà cung cấp dịch vụ",
         "en": "via routers and providers"
        }
       ],
       [
        {
         "vi": "Sở hữu",
         "en": "Ownership"
        },
        {
         "vi": "có chủ sở hữu",
         "en": "owned"
        },
        {
         "vi": "không có chủ sở hữu",
         "en": "no owner"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A LAN has an owner; the Internet does not.",
     "LAN có chủ sở hữu; Internet thì không."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đường đi của hình ảnh trận đấu",
    "en": "How the match pictures travel"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Việc làm",
        "en": "What it does"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Camera, máy tính phòng máy",
         "en": "Camera, computer-room PC"
        },
        {
         "vi": "ghi và gửi dữ liệu hình",
         "en": "records and sends the video data"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Bộ chuyển mạch",
         "en": "Switch"
        },
        {
         "vi": "chuyển tiếp trong LAN của trường",
         "en": "forwards it inside the school LAN"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "Bộ định tuyến",
         "en": "Router"
        },
        {
         "vi": "thấy nơi nhận không ở trong LAN, gửi theo cổng Internet",
         "en": "sees the address isn't in the LAN and sends it out the Internet port"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "Nhà cung cấp dịch vụ, Internet",
         "en": "Provider, Internet"
        },
        {
         "vi": "chuyển qua nhiều mạng tới nơi nhận",
         "en": "carries it across many networks"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "Điện thoại phụ huynh (4G, wifi)",
         "en": "Parent's phone (4G, wifi)"
        },
        {
         "vi": "nhận và phát hình",
         "en": "receives and plays it"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: Switch và Hub chỉ làm việc trong LAN; Router nối LAN với các mạng khác. Video lưu trên dịch vụ đám mây để xem lại; camera, cảm biến tự kết nối là một phần của IoT.",
      "en": "Conclusion: switches and hubs work only inside a LAN; a router joins the LAN to other networks. Videos stored in a cloud service can be watched again; cameras and sensors that connect by themselves are part of IoT."
     }
    }
   ],
   "giang": [
    [
     "Inside the LAN, a switch; out to the world, a router.",
     "Trong LAN dùng switch; ra thế giới dùng router."
    ]
   ],
   "meo": "Năng lực số: hiểu cách mạng hoạt động để khắc phục lỗi kết nối đơn giản."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Mạng LAN, Internet và vai trò của Internet",
    "en": "LANs, the Internet and its role"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Theo phạm vi, mạng chia thành mạng cục bộ (LAN) và mạng diện rộng (WAN); Internet là WAN quy mô toàn cầu, không có chủ sở hữu nhưng có tổ chức phi lợi nhuận điều phối địa chỉ, tên miền, tiêu chuẩn.",
       "en": "By reach, networks are local (LAN) or wide area (WAN); the Internet is a global WAN with no owner, though non-profit bodies coordinate addresses, domain names and standards."
      },
      {
       "vi": "Thiết bị đầu cuối gửi, nhận dữ liệu; Hub, Switch chuyển tiếp trong LAN; Router nối các LAN, dữ liệu có nơi nhận không trong LAN thì gửi theo cổng Internet.",
       "en": "End devices send and receive data; hubs and switches forward it inside a LAN; routers join LANs and send data whose address isn't in the LAN out the Internet port."
      },
      {
       "vi": "Internet thay đổi giao tiếp cộng đồng, giáo dục, kinh doanh, làm việc; công nghệ dựa trên Internet gồm điện toán đám mây (dùng tài nguyên qua mạng) và IoT (thiết bị thông minh kết nối với nhau).",
       "en": "The Internet changes communication, education, business and work; Internet-based technologies include cloud computing (resources over the network) and IoT (smart devices linked together)."
      }
     ]
    }
   ],
   "giang": [
    [
     "The Internet is a network of networks.",
     "Internet là mạng của các mạng."
    ]
   ],
   "lenh": [
    [
     "Say LAN and WAN in full in English.",
     "Nói đầy đủ LAN, WAN bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "router",
     "/ˈruːtə/",
     "bộ định tuyến"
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
    "vi": "Ví dụ: Internet trong bóng đá học đường",
    "en": "Example: the Internet in school football"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Giao tiếp: nhóm Zalo của đội báo lịch tập, gửi ảnh, video ngay lập tức.",
       "en": "Communication: the team's Zalo group shares training times, photos and videos instantly."
      },
      {
       "vi": "Học tập: xem video kĩ thuật trên YouTube, bài giảng trực tuyến về luật bóng đá.",
       "en": "Learning: technique videos on YouTube and online lessons on the laws of the game."
      },
      {
       "vi": "Đám mây: lưu video trận đấu trên Google Drive để cả đội xem lại; IoT: đồng hồ thông minh gửi số liệu chạy sang điện thoại.",
       "en": "Cloud: match videos on Google Drive for the whole team; IoT: smartwatches send running data to phones."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The cloud keeps our videos safe and shared.",
     "Đám mây giữ video an toàn và chia sẻ được."
    ]
   ],
   "meo": "Cho học sinh kể thêm ví dụ của lớp mình."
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
      "vi": "Câu hỏi: thiết bị nào nối mạng LAN của phòng máy với Internet để phát trực tiếp? Chatbot trả lời: Bộ chuyển mạch (Switch), vì nó chuyển dữ liệu giữa các mạng.",
      "en": "Question: which device connects the computer-room LAN to the Internet for the live stream? A chatbot answers: The switch, because it moves data between networks."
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
        "vi": "Switch chỉ chuyển tiếp dữ liệu trong nội bộ LAN; thiết bị nối LAN với mạng khác là bộ định tuyến (Router).",
        "en": "A switch only forwards data inside the LAN; the device that joins the LAN to other networks is the router."
       },
       {
        "vi": "Đúng, Switch nối LAN với Internet.",
        "en": "It's right; a switch connects to the Internet."
       },
       {
        "vi": "Phải dùng máy in.",
        "en": "It must be a printer."
       },
       {
        "vi": "Phải dùng Hub.",
        "en": "It must be a hub."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng thiết bị mạng và mục Lỗi hay gặp trên trang tự học.",
       "en": "Check the device table and Common mistakes on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Check device roles against the table.",
     "Đối chiếu vai trò thiết bị với bảng."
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
       "vi": "Phát biểu nào về Internet là đúng?",
       "en": "Which statement about the Internet is true?"
      },
      "chon": [
       {
        "vi": "Internet là mạng diện rộng quy mô toàn cầu.",
        "en": "The Internet is a global wide area network."
       },
       {
        "vi": "Internet là một loại mạng thứ ba, khác LAN và WAN.",
        "en": "The Internet is a third kind of network, unlike LAN and WAN."
       },
       {
        "vi": "Internet có một chủ sở hữu duy nhất.",
        "en": "The Internet has one owner."
       },
       {
        "vi": "Internet chỉ dùng trong một trường.",
        "en": "The Internet is used only in one school."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Internet là WAN quy mô toàn cầu, không có chủ sở hữu.",
       "en": "The Internet is a global WAN with no owner."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 8 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 8 practice test with solutions on Góc Lý Tin."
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
    "vi": "Mạng ở nhà em",
    "en": "Your home network"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: vẽ sơ đồ mạng gia đình (bộ định tuyến, các thiết bị nối wifi, nhà cung cấp dịch vụ).",
       "en": "At home: draw your family network (router, wifi devices, provider)."
      },
      {
       "vi": "Kể hai dịch vụ đám mây và một thiết bị IoT em hoặc gia đình đang dùng.",
       "en": "Name two cloud services and one IoT device you or your family use."
      },
      {
       "vi": "Viết ba câu tiếng Anh mô tả cách video trận đấu đến được điện thoại của em.",
       "en": "Write three English sentences on how a match video reaches your phone."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: Internet giúp học tập nhiều, nhưng em cần chú ý gì để không mất thời gian vô ích?",
      "en": "Discuss: the Internet helps learning a lot, but how do you avoid wasting time?"
     }
    }
   ],
   "giang": [
    [
     "Use the Internet wisely.",
     "Dùng Internet thông minh."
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
        "computer network",
        "mạng máy tính"
       ],
       [
        "local area network (LAN)",
        "mạng cục bộ"
       ],
       [
        "wide area network (WAN)",
        "mạng diện rộng"
       ],
       [
        "Internet service provider (ISP)",
        "nhà cung cấp dịch vụ Internet"
       ],
       [
        "router",
        "bộ định tuyến"
       ],
       [
        "cloud computing",
        "điện toán đám mây"
       ],
       [
        "Software as a Service (SaaS)",
        "phần mềm như một dịch vụ"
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
       "vi": "Thiết bị nào nối các mạng LAN với nhau?",
       "en": "Which device joins LANs together?"
      },
      {
       "vi": "Nêu hai điểm khác nhau giữa LAN và Internet.",
       "en": "Give two differences between a LAN and the Internet."
      },
      {
       "vi": "Kể một dịch vụ điện toán đám mây.",
       "en": "Name a cloud computing service."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: bộ định tuyến (Router). Câu 2: ví dụ phạm vi, chủ sở hữu. Câu 3: ví dụ Google Drive, OneDrive.",
      "en": "Answer to question 1: the router. Question 2: e.g. reach and ownership. Question 3: e.g. Google Drive, OneDrive."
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
      "vi": "Bài sau: an toàn trên không gian mạng. Về nhà vẽ sơ đồ mạng gia đình và làm đề tự luyện.",
      "en": "Next lesson: staying safe online. At home, draw your home network and do the practice test."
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
