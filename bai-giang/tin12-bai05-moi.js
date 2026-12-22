/* Bài giảng song ngữ – Bài 5. Thực hành chia sẻ tài nguyên trên mạng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai05.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: mạng phải là Private, bật Network discovery và File and printer sharing. Chia sẻ: Properties > Sharing > Share…, thêm Everyone, chọn Read hoặc Read/Write, nháy Share; đường dẫn dạng \\MAY_1\ChiaSe12A (hai dấu gạch ngược). Dừng: Advanced Sharing, bỏ Share this folder, hoặc Give access to > Remove access. Chỉ cấp quyền ghi khi thật cần; tắt tường lửa để thử thì phải bật lại.
   Bài cũ tin12-bai05 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai05-moi",
 "tomTat": "../tin-hoc/tin12-bai05.html",
 "tieuDe": {
  "vi": "Bài 5. Thực hành chia sẻ tài nguyên trên mạng (khung Góc Lý Tin)",
  "en": "Lesson 5. Practice: sharing resources on a network (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT ghi 4 tiết (1LT+3TH), thầy có thể dùng thêm 2 tiết cho HS thực hành lại các nhiệm vụ và phần luyện tập",
  "thietBi": {
   "gv": [
    {
     "vi": "Phòng máy Windows 10/11 nối cùng mạng; một máy in nối USB vào MAY_1; tệp lịch thi đấu mẫu.",
     "en": "A Windows 10/11 lab on one network; a USB printer on MAY_1; a sample fixtures file."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên nút và hộp thoại tiếng Anh của Windows, một phần Worksheet 5. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS hướng dẫn bạn chia sẻ thư mục bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, Windows button and dialog names in English, part of Worksheet 5. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss guide a partner through sharing a folder in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 5; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "share",
     "am": "/ʃeə/",
     "nghia": "chia sẻ",
     "cau": "Share the folder with Everyone."
    },
    {
     "tu": "resource",
     "am": "/rɪˈzɔːs/",
     "nghia": "tài nguyên",
     "cau": "Folders and printers are network resources."
    },
    {
     "tu": "permission",
     "am": "/pəˈmɪʃn/",
     "nghia": "quyền truy cập",
     "cau": "Choose the permission level Read."
    },
    {
     "tu": "read-only",
     "am": "/ˌriːd ˈəʊnli/",
     "nghia": "chỉ đọc",
     "cau": "A read-only folder cannot be changed by others."
    },
    {
     "tu": "network discovery",
     "am": "/ˈnetwɜːk dɪˈskʌvəri/",
     "nghia": "phát hiện mạng",
     "cau": "Turn on network discovery so computers can see each other."
    },
    {
     "tu": "firewall",
     "am": "/ˈfaɪəwɔːl/",
     "nghia": "tường lửa",
     "cau": "Always turn the firewall back on."
    },
    {
     "tu": "driver",
     "am": "/ˈdraɪvə/",
     "nghia": "trình điều khiển",
     "cau": "Windows installs the printer driver automatically."
    },
    {
     "tu": "network path",
     "am": "/ˈnetwɜːk ˌpɑːθ/",
     "nghia": "đường dẫn mạng",
     "cau": "The network path starts with two backslashes."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Right-click the folder and choose Properties.",
       "Select Everyone, then click Add."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo kết quả kiểm tra",
       "en": "Reporting test results"
      },
      "mau": [
       "I can open the file, but I can't save it.",
       "Windows says Access denied."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu điều kiện",
       "en": "Stating conditions"
      },
      "mau": [
       "If the network is Public, other computers can't see MAY_1.",
       "MAY_1 must be on so that MAY_2 can print."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên nút, hộp thoại Windows (Properties, Sharing, Share, Everyone, Read/Write, Done), thông báo lỗi và kết quả hai chương trình.",
     "en": "Ss use English when they read Windows buttons and dialogs (Properties, Sharing, Share, Everyone, Read/Write, Done), error messages and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Tài nguyên mạng, điều kiện chia sẻ; bật Private, Network discovery, File and printer sharing; chia sẻ thư mục với quyền Read, Read/Write, truy cập bằng \\\\tên_máy\\tên_chia_sẻ, dừng chia sẻ; chia sẻ và kết nối máy in; lỗi thường gặp.",
     "en": "Network resources and sharing conditions; turning on Private, network discovery, file and printer sharing; sharing a folder with Read or Read/Write, opening it with \\\\computer\\share, stopping sharing; sharing and connecting a printer; common mistakes."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để hướng dẫn, báo kết quả, nêu điều kiện.",
     "en": "Use the frames in b) to give instructions, report results and state conditions."
    },
    "cognition": {
     "vi": "Chọn mức quyền phù hợp; tìm nguyên nhân khi không thấy máy, không mở được thư mục; cân nhắc an toàn dữ liệu.",
     "en": "Choose suitable permissions; find causes when a computer or folder cannot be reached; think about data safety."
    },
    "culture": {
     "vi": "Tiết kiệm thiết bị, giấy mực trong văn phòng, trường học; tôn trọng dữ liệu của người khác trên thư mục chung.",
     "en": "Saving devices, paper and ink in offices and schools; respecting other people's data in shared folders."
    }
   },
   "phieu": {
    "tomTat": [
     "Network resources are things one computer lets others use: folders, files, drives, printers and scanners.",
     "To share, computers must be on the same LAN with a Private network profile, network discovery and file and printer sharing turned on.",
     "Share a folder: right-click → Properties → Sharing → Share → Everyone → Add → choose Read or Read/Write → Share → Done; open it with \\\\computer\\share.",
     "Share a printer: Devices and Printers → Printer properties → Sharing → Share this printer; other computers add it in Printers & scanners."
    ],
    "viDu": {
     "de": "MAY_2 can open files in \\\\MAY_1\\ChiaSe12A but cannot save changes. Find the reason and fix it.",
     "buoc": [
      "Step 1 – Opening works, so the network and sharing are fine.",
      "Step 2 – Saving fails with Access denied, so the permission level is Read.",
      "Step 3 – On MAY_1, change Everyone to Read/Write (only if editing is really needed), then test again."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which condition is needed for a computer to use a folder on another computer in a LAN?",
      "chon": [
       "Both computers are the same brand",
       "The users are friends on social media",
       "The users pay the Internet provider",
       "The owner shares the folder and gives access permission"
      ],
      "dung": 3,
      "dap": "D. Sharing is a setting inside the LAN; it works even without the Internet."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "permission",
        "quyền truy cập"
       ],
       [
        "firewall",
        "tường lửa"
       ],
       [
        "driver",
        "trình điều khiển"
       ],
       [
        "network path",
        "đường dẫn mạng"
       ]
      ],
      "dap": "1 – quyền truy cập; 2 – tường lửa; 3 – trình điều khiển; 4 – đường dẫn mạng."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A Public network profile hides computers from each other by default.",
        "dung": true
       },
       {
        "en": "With Read permission you can delete files.",
        "dung": false
       },
       {
        "en": "A network path uses two backslashes.",
        "dung": true
       },
       {
        "en": "MAY_2 can print to a shared printer while MAY_1 is switched off.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "An office has 5 computers. A printer costs 3 million dong. How much is saved by sharing one printer instead of buying one for each computer?",
      "dap": "5 × 3 = 15 million; 15 − 3 = 12 million dong saved."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should not give Read/Write to Everyone on an important folder.",
      "dap": "Anyone on the network could change or delete the data, so give write permission only when it is really needed."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 5; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được điều kiện, thiết lập cần có để chia sẻ tài nguyên trong LAN.",
      "en": "States the conditions and settings needed to share resources in a LAN."
     },
     {
      "vi": "Chia sẻ thư mục với quyền chỉ đọc, đọc/ghi và dừng chia sẻ được.",
      "en": "Shares a folder as Read or Read/Write and stops sharing."
     },
     {
      "vi": "Chia sẻ máy in và kết nối tới máy in chia sẻ được.",
      "en": "Shares a printer and connects to a shared printer."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng câu mệnh lệnh (Right-click…, Select…, Click…) đúng trình tự.",
      "en": "Uses imperatives (Right-click…, Select…, Click…) in the right order."
     },
     {
      "vi": "Dùng đúng share, permission, read-only, network path.",
      "en": "Uses share, permission, read-only and network path correctly."
     }
    ],
    "exit": [
     {
      "vi": "Kể ba thiết lập cần bật trước khi chia sẻ.",
      "en": "Name three settings to turn on before sharing."
     },
     {
      "vi": "Viết đường dẫn mạng tới thư mục TaiLieu trên máy MAY_3.",
      "en": "Write the network path to the folder TaiLieu on MAY_3."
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
     "vi": "Đặt tình huống lịch thi đấu và máy in chung; dự đoán mức quyền cho các lớp.",
     "en": "Set the shared fixtures and printer problem; predict the permission for classes."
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
     "vi": "Làm Nhiệm vụ 1 (chia sẻ thư mục, đổi quyền, dừng chia sẻ) và Nhiệm vụ 2 (chia sẻ máy in) trên hai máy.",
     "en": "Do Task 1 (share a folder, change permissions, stop sharing) and Task 2 (share the printer) on two computers."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai05.html; phòng máy, máy in.",
     "en": "Page tin-hoc/tin12-bai05.html; the lab and printer."
    },
    "sanPham": {
     "vi": "Bảng thao tác – kết quả.",
     "en": "An action–result table."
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
     "vi": "So sánh Read và Read/Write; rút ra nguyên tắc cấp quyền tối thiểu.",
     "en": "Compare Read and Read/Write; draw the least-privilege rule."
    },
    "noiDung": {
     "vi": "Bảng mức quyền.",
     "en": "Permissions table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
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
     "vi": "Kiến thức: chia sẻ tài nguyên trên mạng cục bộ",
     "en": "Explain: sharing resources on a LAN"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu điều kiện chia sẻ, các bước chia sẻ và dừng chia sẻ, đường dẫn mạng.",
     "en": "State the conditions, the share and stop-sharing steps and network paths."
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
     "vi": "Phản biện hướng dẫn cấp Read/Write cho mọi người và tắt hẳn tường lửa.",
     "en": "Question steps giving everyone Read/Write and disabling the firewall."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, trang tự học.",
     "en": "The AI steps and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, các bước an toàn.",
     "en": "The errors named and safe steps."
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
     "vi": "Luyện tập; lập phương án chia sẻ cho giải bóng đá; củng cố từ vựng.",
     "en": "Practise; plan sharing for the tournament; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Phương án, phiếu ra lớp.",
     "en": "A plan and exit tickets."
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
    "vi": "Chủ đề 2. Mạng máy tính và Internet",
    "en": "Topic 2. Computer networks and the Internet"
   },
   "tieu": {
    "vi": "Bài 5. Thực hành chia sẻ tài nguyên trên mạng",
    "en": "Lesson 5. Practice: sharing resources on a network"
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
      "vi": "Ban tổ chức giải bóng đá trường cần các máy trong phòng máy cùng xem lịch thi đấu, chỉ ban tổ chức được sửa, và cùng in phiếu thi đấu từ một máy in → làm theo trang tự học: bật phát hiện mạng, chia sẻ thư mục với quyền Read rồi Read/Write, truy cập từ máy khác, dừng chia sẻ, chia sẻ máy in → rút ra nguyên tắc cấp quyền tối thiểu → phản biện hướng dẫn của AI cấp Read/Write cho mọi người và tắt hẳn tường lửa",
      "en": "The tournament organisers need lab computers to view the fixtures, only organisers to edit them, and one printer for match sheets → follow the self-study page: turn on discovery, share a folder as Read then Read/Write, open it from another computer, stop sharing, share the printer → draw the least-privilege rule → question AI steps that give everyone Read/Write and switch the firewall off for good"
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
     "Good morning, class. One printer, one fixtures folder, many computers. Today we share them over the school network, and we decide carefully who may read and who may change.",
     "Chào cả lớp. Một máy in, một thư mục lịch thi đấu, nhiều máy tính. Hôm nay ta chia sẻ chúng qua mạng của trường, và cân nhắc kĩ ai được đọc, ai được sửa."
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
     "share",
     "/ʃeə/",
     "chia sẻ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai05.html (MAY_1 chia sẻ, MAY_2 truy cập; Windows 10/11). Chuẩn bị: các máy cùng mạng, đặt Network profile Private. Nếu buộc phải tạm tắt tường lửa khi thực hành, nhắc học sinh bật lại ngay sau giờ học. Không đưa dữ liệu học sinh thật vào thư mục chia sẻ; dùng tệp mẫu. Bài cũ (tin12-bai05) vẫn giữ để so sánh."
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
       "vi": "**Biết** điều kiện và thiết lập cần có để chia sẻ tài nguyên trong mạng LAN.",
       "en": "**Know** the conditions and settings needed to share resources on a LAN."
      },
      {
       "vi": "**Chia sẻ được** thư mục với quyền chỉ đọc hoặc đọc/ghi, biết dừng chia sẻ; chia sẻ và kết nối máy in.",
       "en": "**Share** a folder as read-only or read/write, stop sharing, and share and connect to a printer."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao chỉ cấp quyền ghi khi cần.",
       "en": "**Explain in Vietnamese and in English** why write access should be given only when needed."
      },
      {
       "vi": "**Đánh giá hướng dẫn của AI**: phát hiện bước làm mất an toàn.",
       "en": "**Judge AI instructions**: spot unsafe steps."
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
         "vi": "Tình huống lịch thi đấu và máy in chung; dự đoán",
         "en": "Shared fixtures and printer; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Làm hai nhiệm vụ theo trang tự học",
         "en": "Do the two tasks on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh mức quyền, rút ra nguyên tắc",
         "en": "Compare permissions and draw a rule"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Chia sẻ tài nguyên mạng song ngữ",
         "en": "Sharing network resources in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hướng dẫn của AI",
         "en": "Fix the AI instructions"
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
         "vi": "Thiết lập chia sẻ, cấp quyền phù hợp, bảo vệ dữ liệu khi dùng chung.",
         "en": "Set up sharing, give suitable permissions and protect shared data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.D2.MR2",
        {
         "vi": "Hiểu cách dữ liệu được dùng chung trong mạng, nền tảng của các dịch vụ AI dùng chung.",
         "en": "Understand how data is shared on a network, the basis of shared AI services."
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
         "vi": "share",
         "en": "share"
        },
        {
         "vi": "/ʃeə/",
         "en": "/ʃeə/"
        },
        {
         "vi": "chia sẻ",
         "en": "chia sẻ"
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
         "vi": "permission",
         "en": "permission"
        },
        {
         "vi": "/pəˈmɪʃn/",
         "en": "/pəˈmɪʃn/"
        },
        {
         "vi": "quyền truy cập",
         "en": "quyền truy cập"
        }
       ],
       [
        {
         "vi": "read-only",
         "en": "read-only"
        },
        {
         "vi": "/ˌriːd ˈəʊnli/",
         "en": "/ˌriːd ˈəʊnli/"
        },
        {
         "vi": "chỉ đọc",
         "en": "chỉ đọc"
        }
       ],
       [
        {
         "vi": "network discovery",
         "en": "network discovery"
        },
        {
         "vi": "/ˈnetwɜːk dɪˈskʌvəri/",
         "en": "/ˈnetwɜːk dɪˈskʌvəri/"
        },
        {
         "vi": "phát hiện mạng",
         "en": "phát hiện mạng"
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
         "vi": "driver",
         "en": "driver"
        },
        {
         "vi": "/ˈdraɪvə/",
         "en": "/ˈdraɪvə/"
        },
        {
         "vi": "trình điều khiển",
         "en": "trình điều khiển"
        }
       ],
       [
        {
         "vi": "network path",
         "en": "network path"
        },
        {
         "vi": "/ˈnetwɜːk ˌpɑːθ/",
         "en": "/ˈnetwɜːk ˌpɑːθ/"
        },
        {
         "vi": "đường dẫn mạng",
         "en": "đường dẫn mạng"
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
     "share",
     "/ʃeə/",
     "chia sẻ"
    ],
    [
     "resource",
     "/rɪˈzɔːs/",
     "tài nguyên"
    ],
    [
     "permission",
     "/pəˈmɪʃn/",
     "quyền truy cập"
    ],
    [
     "read-only",
     "/ˌriːd ˈəʊnli/",
     "chỉ đọc"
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
    "vi": "Tình huống: lịch thi đấu và máy in chung",
    "en": "Problem: shared fixtures and printer"
   },
   "khoi": [
    {
     "p": {
      "vi": "Giải bóng đá trường có 12 đội. Ban tổ chức để lịch thi đấu trên máy MAY_1 ở phòng máy. Các lớp cần xem lịch từ máy khác nhưng không được sửa; chỉ ban tổ chức được cập nhật tỉ số. Phòng chỉ có một máy in nối USB vào MAY_1 để in phiếu thi đấu.",
      "en": "The school tournament has 12 teams. The organisers keep the fixtures on MAY_1 in the lab. Classes must view them from other computers but not edit; only organisers update scores. There is one USB printer on MAY_1 for match sheets."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thay cho chép lịch qua USB, nên làm gì?",
       "en": "Instead of copying the fixtures by USB, what should we do?"
      },
      "chon": [
       {
        "vi": "Chia sẻ thư mục lịch thi đấu trên mạng cục bộ.",
        "en": "Share the fixtures folder on the LAN."
       },
       {
        "vi": "Mua thêm 11 máy in.",
        "en": "Buy 11 more printers."
       },
       {
        "vi": "Gửi ảnh chụp màn hình cho từng lớp.",
        "en": "Send screenshots to each class."
       },
       {
        "vi": "In ra giấy cho từng máy.",
        "en": "Print a copy for each computer."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dữ liệu chỉ một bản nên không bị lệch nhau.",
       "en": "There's only one copy, so versions can't differ."
      }
     }
    }
   ],
   "giang": [
    [
     "Share once, use everywhere.",
     "Chia sẻ một lần, dùng ở mọi máy."
    ]
   ],
   "meo": "Chuẩn bị tệp lịch thi đấu mẫu, không dùng dữ liệu học sinh thật."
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
      "vi": "Các lớp chỉ được xem lịch, không được sửa. Chọn mức quyền nào cho Everyone?",
      "en": "Classes may only view the fixtures. Which permission for Everyone?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Read (chỉ đọc).",
       "en": "A. Read."
      },
      {
       "vi": "B. Read/Write (đọc/ghi).",
       "en": "B. Read/Write."
      },
      {
       "vi": "C. Remove.",
       "en": "C. Remove."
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
   "phut": 15,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thực hành theo trang tự học",
    "en": "Practice with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành chia sẻ tài nguyên trên mạng – trang tự học Tin 12 Bài 5",
       "en": "Sharing resources on a network – Tin 12 Lesson 5 self-study page"
      },
      "url": "../tin-hoc/tin12-bai05.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, các bước chia sẻ thư mục và máy in trên Windows 10/11, bảng mức quyền, lỗi thường gặp, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục Chuẩn bị, Nhiệm vụ 1 (bật phát hiện mạng, chia sẻ thư mục, truy cập, dừng chia sẻ, lỗi thường gặp) và Nhiệm vụ 2 (chia sẻ máy in).",
      "ds": [
       {
        "vi": "Trên MAY_1, MAY_2: đặt mạng Private, bật Network discovery và File and printer sharing.",
        "en": "On MAY_1 and MAY_2: set the network to Private and turn on Network discovery and File and printer sharing."
       },
       {
        "vi": "Trên MAY_1: tạo thư mục LichThiDau, chia sẻ cho Everyone quyền Read; trên MAY_2 mở \\\\MAY_1\\LichThiDau, thử sửa tệp; đổi sang Read/Write, thử lại; cuối cùng dừng chia sẻ.",
        "en": "On MAY_1: create LichThiDau, share it to Everyone as Read; on MAY_2 open \\\\MAY_1\\LichThiDau and try editing; switch to Read/Write and retry; finally stop sharing."
       },
       {
        "vi": "Làm Nhiệm vụ 2: chia sẻ máy in trên MAY_1, kết nối và in thử phiếu thi đấu từ MAY_2.",
        "en": "Do Task 2: share the printer on MAY_1, connect from MAY_2 and print a test match sheet."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Two backslashes start a network path.",
     "Hai dấu gạch ngược mở đầu đường dẫn mạng."
    ]
   ],
   "lenh": [
    [
     "Record what happens at each permission.",
     "Ghi điều xảy ra ở mỗi mức quyền."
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
        "vi": "Thao tác trên MAY_2",
        "en": "Action on MAY_2"
       },
       {
        "vi": "Quyền Read",
        "en": "Read"
       },
       {
        "vi": "Quyền Read/Write",
        "en": "Read/Write"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mở, xem tệp lịch",
         "en": "Open and view the fixtures"
        },
        {
         "vi": "được",
         "en": "yes"
        },
        {
         "vi": "được",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Sửa tỉ số rồi lưu đè",
         "en": "Edit a score and save"
        },
        {
         "vi": "Windows báo không có quyền",
         "en": "Windows says no permission"
        },
        {
         "vi": "được",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Tạo tệp mới, xoá tệp",
         "en": "Create or delete files"
        },
        {
         "vi": "không được",
         "en": "no"
        },
        {
         "vi": "được",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Sau khi dừng chia sẻ",
         "en": "After sharing stops"
        },
        {
         "vi": "không mở được",
         "en": "can't open"
        },
        {
         "vi": "không mở được",
         "en": "can't open"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Permissions decide what others can do.",
     "Mức quyền quyết định người khác làm được gì."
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
    "vi": "Cấp quyền tối thiểu",
    "en": "Least privilege"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Các lớp: Read, vì chỉ cần xem lịch.",
       "en": "Classes: Read, as they only view."
      },
      {
       "vi": "Ban tổ chức: quyền ghi, nhưng chỉ cấp cho đúng tài khoản của ban tổ chức (dùng Advanced Sharing, Permissions) thay vì Everyone.",
       "en": "Organisers: write access, but only for the organisers' account (Advanced Sharing, Permissions) rather than Everyone."
      },
      {
       "vi": "Cấp Read/Write cho Everyone với thư mục quan trọng: bất kì ai trong mạng cũng xoá được dữ liệu.",
       "en": "Read/Write for Everyone on an important folder lets anyone on the network delete it."
      },
      {
       "vi": "Tạm tắt tường lửa để thử thì bật lại ngay sau khi xong.",
       "en": "If you switch the firewall off to test, switch it back on straight after."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Nguyên tắc: chỉ cấp quyền vừa đủ cho việc cần làm, và dừng chia sẻ khi không còn cần.",
      "en": "Rule: give only the access the job needs, and stop sharing when it's no longer needed."
     }
    }
   ],
   "giang": [
    [
     "Give the least access that works.",
     "Cấp quyền ít nhất mà vẫn làm được việc."
    ]
   ],
   "meo": "Năng lực số: chia sẻ an toàn, bảo vệ dữ liệu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Chia sẻ tài nguyên trong mạng LAN",
    "en": "Sharing resources on a LAN"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tài nguyên mạng: thư mục, tệp, ổ đĩa, máy in, máy quét… Điều kiện: các máy cùng mạng cục bộ và thấy nhau; máy chia sẻ bật chia sẻ và cấp quyền; máy dùng biết tên máy hoặc địa chỉ IP của máy chia sẻ.",
       "en": "Network resources: folders, files, drives, printers, scanners… Conditions: computers on one LAN that see each other; the sharing computer turns sharing on and grants access; users know its name or IP address."
      },
      {
       "vi": "Chia sẻ thư mục: Properties > Sharing > Share…, thêm Everyone, chọn Read hoặc Read/Write, nháy Share. Truy cập: Network trong File Explorer hoặc gõ \\\\tên_máy\\tên_thư_mục. Dừng: bỏ Share this folder hoặc Remove access.",
       "en": "Share a folder: Properties > Sharing > Share…, add Everyone, choose Read or Read/Write, click Share. Open: Network in File Explorer or type \\\\computer\\folder. Stop: untick Share this folder or Remove access."
      },
      {
       "vi": "Chia sẻ máy in: Devices and Printers, Printer properties, thẻ Sharing, đánh dấu Share this printer; máy khác thêm máy in qua mạng.",
       "en": "Share a printer: Devices and Printers, Printer properties, Sharing tab, tick Share this printer; other computers add the network printer."
      }
     ]
    }
   ],
   "giang": [
    [
     "Share with care.",
     "Chia sẻ có cân nhắc."
    ]
   ],
   "lenh": [
    [
     "Say read-only and read/write in English.",
     "Nói chỉ đọc, đọc/ghi bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "permission",
     "/pəˈmɪʃn/",
     "quyền truy cập"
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
    "vi": "Ví dụ: lỗi thường gặp và cách sửa",
    "en": "Example: common faults and fixes"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hiện tượng",
        "en": "Symptom"
       },
       {
        "vi": "Nguyên nhân",
        "en": "Cause"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mục Network không hiện máy khác",
         "en": "Network shows no other computers"
        },
        {
         "vi": "mạng đang Public hoặc chưa bật Network discovery",
         "en": "network is Public or discovery is off"
        }
       ],
       [
        {
         "vi": "Thư mục chưa được chia sẻ",
         "en": "The folder isn't shared"
        },
        {
         "vi": "thêm Everyone nhưng quên nháy Share",
         "en": "added Everyone but didn't click Share"
        }
       ],
       [
        {
         "vi": "Đường dẫn không mở được",
         "en": "The path won't open"
        },
        {
         "vi": "gõ // thay cho \\\\",
         "en": "typed // instead of \\\\"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Check the profile, then the steps, then the path.",
     "Kiểm tra chế độ mạng, rồi các bước, rồi đường dẫn."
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
    "vi": "Hướng dẫn này của AI đúng hay sai?",
    "en": "Are these AI instructions right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: chia sẻ thư mục lịch thi đấu cho các lớp xem thế nào cho nhanh? Chatbot hướng dẫn: Chia sẻ cho Everyone quyền Read/Write cho tiện, rồi tắt hẳn tường lửa Windows để khỏi bị chặn sau này.",
      "en": "Question: how do I quickly share the fixtures folder for classes to view? The chatbot says: Share to Everyone with Read/Write for convenience, then turn the Windows firewall off for good so nothing blocks it later."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hướng dẫn sai ở đâu?",
       "en": "What is wrong with the instructions?"
      },
      "chon": [
       {
        "vi": "Các lớp chỉ cần Read; cấp Read/Write cho Everyone để ai cũng xoá, sửa được lịch; tắt hẳn tường lửa làm máy dễ bị tấn công.",
        "en": "Classes only need Read; Read/Write for Everyone lets anyone delete or change the fixtures; disabling the firewall for good leaves the computer open to attack."
       },
       {
        "vi": "Đúng, càng nhiều quyền càng tiện.",
        "en": "It's right; more access is easier."
       },
       {
        "vi": "Sai vì phải dùng USB.",
        "en": "Wrong because USB must be used."
       },
       {
        "vi": "Sai vì Everyone không tồn tại.",
        "en": "Wrong because Everyone doesn't exist."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục lỗi thường gặp và ghi chú tường lửa trên trang tự học.",
       "en": "Check the common faults list and the firewall note on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Convenient is not the same as safe.",
     "Tiện không có nghĩa là an toàn."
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
       "vi": "Điều kiện nào cần để MAY_2 dùng được thư mục trên MAY_1?",
       "en": "What is needed for MAY_2 to use a folder on MAY_1?"
      },
      "chon": [
       {
        "vi": "MAY_1 chia sẻ thư mục và cấp quyền truy cập.",
        "en": "MAY_1 shares the folder and grants access."
       },
       {
        "vi": "Hai máy cùng hãng.",
        "en": "Both from the same maker."
       },
       {
        "vi": "Hai người kết bạn trên mạng xã hội.",
        "en": "The users are social media friends."
       },
       {
        "vi": "Trả phí Internet.",
        "en": "Paying for Internet."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mạng LAN không có Internet vẫn chia sẻ được.",
       "en": "A LAN without Internet can still share."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 5 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 5 practice test with solutions on Góc Lý Tin."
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
    "vi": "Phương án chia sẻ cho giải bóng đá",
    "en": "A sharing plan for the tournament"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập bảng: mỗi thư mục (lịch thi đấu, kết quả, ảnh trận đấu), ai được đọc, ai được ghi, khi nào dừng chia sẻ.",
       "en": "Make a table: each folder (fixtures, results, match photos), who reads, who writes, when sharing stops."
      },
      {
       "vi": "Ghi đường dẫn mạng của từng thư mục theo mẫu \\\\MAY_1\\…",
       "en": "Write each folder's network path like \\\\MAY_1\\…"
      },
      {
       "vi": "Viết ba quy tắc chia sẻ an toàn bằng tiếng Anh.",
       "en": "Write three safe-sharing rules in English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ảnh trận đấu có mặt học sinh nên chia sẻ cho ai, vì sao?",
      "en": "Discuss: who should see match photos showing students, and why?"
     }
    }
   ],
   "giang": [
    [
     "Plan permissions before you share.",
     "Lên kế hoạch quyền trước khi chia sẻ."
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
        "share",
        "chia sẻ"
       ],
       [
        "resource",
        "tài nguyên"
       ],
       [
        "permission",
        "quyền truy cập"
       ],
       [
        "read-only",
        "chỉ đọc"
       ],
       [
        "network discovery",
        "phát hiện mạng"
       ],
       [
        "firewall",
        "tường lửa"
       ],
       [
        "driver",
        "trình điều khiển"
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
       "vi": "Nêu ba điều kiện để chia sẻ tài nguyên trong mạng LAN.",
       "en": "Give three conditions for sharing on a LAN."
      },
      {
       "vi": "Quyền Read khác Read/Write thế nào?",
       "en": "How does Read differ from Read/Write?"
      },
      {
       "vi": "Đường dẫn mạng bắt đầu bằng kí hiệu nào?",
       "en": "What starts a network path?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: hai dấu gạch ngược \\\\.",
      "en": "Answer to question 3: two backslashes \\\\."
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
      "vi": "Bài sau: giao tiếp và ứng xử trong không gian mạng. Về nhà hoàn thành phương án chia sẻ và làm đề tự luyện.",
      "en": "Next lesson: communication and conduct online. At home, finish the sharing plan and do the practice test."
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
