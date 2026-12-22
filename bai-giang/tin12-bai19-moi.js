/* Bài giảng song ngữ – Bài 19. Dịch vụ sửa chữa và bảo trì máy tính – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai19.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: sửa chữa khi máy đã gặp sự cố; bảo trì định kì kể cả khi máy chạy bình thường để phòng ngừa. Kiến thức: phần cứng, phần mềm, mạng máy tính; kĩ năng: học hỏi, giải quyết vấn đề, giao tiếp, quản lí thời gian. Đạo đức: trung thực khi báo giá, giữ bí mật dữ liệu khách hàng, an toàn điện. Cảnh giác cuộc gọi, trang web giả danh hỗ trợ kĩ thuật.
   Bài cũ tin12-bai19 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai19-moi",
 "tomTat": "../tin-hoc/tin12-bai19.html",
 "tieuDe": {
  "vi": "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính (khung Góc Lý Tin)",
  "en": "Lesson 19. Computer repair and maintenance services (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 công việc, kiến thức và kĩ năng của nghề; tiết 2 nhu cầu nhân lực, ngành học, luyện tập (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; thẻ sự cố máy tính của CLB in sẵn.",
     "en": "Computers or phones with Internet; printed cards of the club's computer problems."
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
    "vi": "Mức 3: tên công việc và kĩ năng (repair, maintenance, upgrade, technical support) là tiếng Anh; HS đọc tin tuyển dụng ngắn bằng tiếng Anh; bảng từ (slide 4), Worksheet 19. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên công việc bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: job and skill names (repair, maintenance, upgrade, technical support) are English; Ss read short English job ads; word list (slide 4), Worksheet 19. New classes: Level 2 – teach in Vietnamese and read job names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 19; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "repair",
     "am": "/rɪˈpeə/",
     "nghia": "sửa chữa",
     "cau": "We repair computers that have stopped working."
    },
    {
     "tu": "maintenance",
     "am": "/ˈmeɪntənəns/",
     "nghia": "bảo trì",
     "cau": "Regular maintenance keeps a computer running well."
    },
    {
     "tu": "technician",
     "am": "/tekˈnɪʃn/",
     "nghia": "kĩ thuật viên",
     "cau": "The technician replaced the fan."
    },
    {
     "tu": "upgrade",
     "am": "/ˌʌpˈɡreɪd/",
     "nghia": "nâng cấp",
     "cau": "We upgraded the hard drive to an SSD."
    },
    {
     "tu": "recover",
     "am": "/rɪˈkʌvə/",
     "nghia": "khôi phục",
     "cau": "She recovered the deleted file."
    },
    {
     "tu": "malware",
     "am": "/ˈmælweə/",
     "nghia": "phần mềm độc hại",
     "cau": "The scan removed the malware."
    },
    {
     "tu": "troubleshoot",
     "am": "/ˈtrʌblʃuːt/",
     "nghia": "khắc phục sự cố",
     "cau": "He troubleshoots network problems."
    },
    {
     "tu": "technical support",
     "am": "/ˈteknɪkl səˈpɔːt/",
     "nghia": "hỗ trợ kĩ thuật",
     "cau": "Technical support can help you remotely."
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
       "A computer technician repairs and maintains hardware.",
       "She installs and updates software."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh sửa chữa và bảo trì",
       "en": "Comparing repair and maintenance"
      },
      "mau": [
       "Repair happens after a fault, but maintenance happens regularly.",
       "Maintenance prevents problems."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói về kĩ năng của bản thân",
       "en": "Talking about your own skills"
      },
      "mau": [
       "I can install Windows, but I need to learn networking.",
       "I want to study computer engineering."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tin tuyển dụng, mô tả sự cố và trình bày báo cáo hướng nghiệp.",
     "en": "Ss use English when they read job ads, describe faults and present their career reports."
    }
   },
   "c4": {
    "content": {
     "vi": "Vai trò, công việc chính, kiến thức và kĩ năng của nghề sửa chữa, bảo trì máy tính; nhu cầu nhân lực; nhóm nghề và ngành học liên quan.",
     "en": "The role, main jobs, knowledge and skills of computer repair and maintenance; the demand for workers; related jobs and study programmes."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả công việc, so sánh và nói về kĩ năng của mình.",
     "en": "Use the frames in b) to describe jobs, compare and talk about your own skills."
    },
    "cognition": {
     "vi": "Phân loại sự cố theo nhóm công việc; so sánh yêu cầu tuyển dụng với bản thân.",
     "en": "Sort faults into job groups; compare job requirements with yourself."
    },
    "culture": {
     "vi": "Đạo đức nghề nghiệp: trung thực, giữ bí mật dữ liệu khách hàng; cảnh giác lừa đảo giả danh hỗ trợ kĩ thuật.",
     "en": "Work ethics: honesty and keeping customer data private; watching out for fake tech-support scams."
    }
   },
   "phieu": {
    "tomTat": [
     "Repair fixes a computer after a fault; maintenance is done regularly to prevent faults.",
     "Main jobs: hardware repair, software install and update, upgrades, data recovery, troubleshooting, malware protection, advice, user guidance, technical support.",
     "Knowledge: hardware, software and networks. Skills: learning, problem solving, communication, time management.",
     "Demand is rising because of more digital devices, fast-changing technology and remote support."
    ],
    "viDu": {
     "de": "A customer says: \"My laptop is slow and it gets very hot.\" Which jobs are needed?",
     "buoc": [
      "Step 1 – Find the key words: slow, hot.",
      "Step 2 – Hot: clean and check the fan (hardware maintenance). Slow: check software, maybe upgrade to an SSD.",
      "Step 3 – Back up the data before any big change and explain the price honestly."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which job is maintenance, not repair?",
      "chon": [
       "Replacing a broken hard drive",
       "Cleaning the fan every six months",
       "Fixing a computer that will not start",
       "Recovering a deleted file"
      ],
      "dung": 1,
      "dap": "B. Cleaning the fan every six months."
     },
     {
      "loai": "ghep",
      "de": "Match each problem with the job it needs.",
      "cap": [
       [
        "Lots of pop-up ads",
        "malware protection"
       ],
       [
        "A deleted homework file",
        "data recovery"
       ],
       [
        "No Internet connection",
        "network troubleshooting"
       ],
       [
        "The computer is too slow",
        "upgrade"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "You should back up data before reinstalling the operating system.",
        "dung": true
       },
       {
        "en": "A technician may copy a customer's photos for fun.",
        "dung": false
       },
       {
        "en": "Remote support creates new jobs.",
        "dung": true
       },
       {
        "en": "You can open the case while the power is on.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "An ad lists 5 skills and you have 3. What is your match?",
      "dap": "3 / 5 = 60%."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why companies pay for regular maintenance.",
      "dap": "A broken computer can stop work and lose data; regular maintenance finds problems early and costs less than a sudden failure."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 19; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Trình bày được vai trò và công việc chính của nghề.",
      "en": "Explains the role and main jobs of the career."
     },
     {
      "vi": "Nêu được kiến thức, kĩ năng cần có.",
      "en": "States the knowledge and skills needed."
     },
     {
      "vi": "Nêu được nhu cầu nhân lực và ngành học liên quan.",
      "en": "States the demand for workers and related study programmes."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng maintenance, technician, troubleshoot.",
      "en": "Reads maintenance, technician and troubleshoot correctly."
     },
     {
      "vi": "So sánh bằng but; nói về bản thân bằng I can, I need to.",
      "en": "Compares with but; talks about themselves with I can and I need to."
     }
    ],
    "exit": [
     {
      "vi": "Nêu một điểm khác nhau giữa sửa chữa và bảo trì.",
      "en": "Give one difference between repair and maintenance."
     },
     {
      "vi": "Kể ba công việc chính của nghề.",
      "en": "Name three main jobs of the career."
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
     "vi": "Đặt tình huống máy tính của CLB trước mùa giải; dự đoán việc nào là bảo trì.",
     "en": "Set the club's pre-season computer problems; predict which job is maintenance."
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
     "vi": "Đọc mục 1 trên trang tự học; xếp sáu sự cố vào nhóm công việc ở Bảng 19.1.",
     "en": "Read section 1; sort six problems into the work groups in Table 19.1."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai19.html; thẻ sự cố.",
     "en": "Page tin-hoc/tin12-bai19.html; problem cards."
    },
    "sanPham": {
     "vi": "Bảng xếp loại.",
     "en": "A sorting table."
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
     "vi": "Phân biệt sửa chữa và bảo trì; lập lịch bảo trì cho máy của CLB.",
     "en": "Tell repair from maintenance; draw up a maintenance plan for the club computer."
    },
    "noiDung": {
     "vi": "Bảng so sánh.",
     "en": "Comparison table."
    },
    "sanPham": {
     "vi": "Lịch bảo trì.",
     "en": "A maintenance plan."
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
     "vi": "Kiến thức: nghề sửa chữa và bảo trì máy tính",
     "en": "Explain: computer repair and maintenance careers"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu vai trò, công việc, kiến thức kĩ năng, đạo đức, nhu cầu nhân lực, ngành học.",
     "en": "State the role, tasks, knowledge and skills, ethics, demand and courses."
    },
    "noiDung": {
     "vi": "Bảng tóm tắt trên trang.",
     "en": "Summary on the page."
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
     "vi": "Phản biện lời khuyên tải phần mềm tăng tốc lạ, tắt diệt virus.",
     "en": "Question advice to download unknown speed-up tools and disable antivirus."
    },
    "noiDung": {
     "vi": "Lời khuyên của AI, trang tự học.",
     "en": "The AI advice and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách làm đúng.",
     "en": "The error named and the right way."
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
     "vi": "Luyện tập; tìm và so sánh một tin tuyển dụng; củng cố từ vựng.",
     "en": "Practise; find and compare a job ad; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bảng so sánh, phiếu ra lớp.",
     "en": "A comparison table and exit tickets."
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
    "vi": "Bài 19. Dịch vụ sửa chữa và bảo trì máy tính",
    "en": "Lesson 19. Computer repair and maintenance services"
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
      "vi": "Trước mùa giải, máy tính phân tích video của CLB bóng đá trường chạy chậm, máy in không in được qua mạng, ổ cứng đầy video trận đấu → đọc trang tự học về nghề sửa chữa, bảo trì máy tính, xếp từng việc vào nhóm công việc, phân biệt sửa chữa và bảo trì → rút ra kiến thức, kĩ năng, đạo đức nghề → phản biện lời khuyên của AI tải phần mềm tăng tốc lạ và tắt diệt virus",
      "en": "Before the season, the school football club's video analysis computer is slow, the network printer won't print and the disk is full of match videos → read the self-study page on computer repair and maintenance, sort each job into a work group and tell repair from maintenance → identify the knowledge, skills and ethics needed → question AI advice to download unknown speed-up tools and switch off antivirus"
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
     "Good morning, class. A team checks its boots before every match. Computers need the same care. Today we explore the job of repairing and maintaining computers.",
     "Chào cả lớp. Một đội bóng kiểm tra giày trước mỗi trận. Máy tính cũng cần được chăm sóc như vậy. Hôm nay ta tìm hiểu nghề sửa chữa và bảo trì máy tính."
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
     "repair",
     "/rɪˈpeə/",
     "sửa chữa"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai19.html (vai trò, sửa chữa và bảo trì, chín nhóm công việc, kiến thức kĩ năng, đạo đức nghề, nhu cầu nhân lực, ngành học, lưu ý an toàn, luyện tập tìm tin tuyển dụng). Bài hướng nghiệp, không thực hành tháo máy. Bài cũ (tin12-bai19) vẫn giữ để so sánh."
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
       "vi": "**Trình bày được** vai trò và những công việc chính của nghề sửa chữa, bảo trì máy tính.",
       "en": "**Describe** the role and main tasks of computer repair and maintenance."
      },
      {
       "vi": "**Nêu được** yêu cầu về kiến thức, kĩ năng, đạo đức của người làm nghề.",
       "en": "**State** the knowledge, skills and ethics the job requires."
      },
      {
       "vi": "**Biết** nhu cầu nhân lực, ngành học liên quan; tự tìm thông tin hướng nghiệp, trình bày bằng tiếng Việt và tiếng Anh.",
       "en": "**Know** the demand and related courses; research career information and present it in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá lời khuyên của AI**: phát hiện cách làm mất an toàn.",
       "en": "**Judge AI advice**: spot unsafe steps."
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
         "vi": "Tình huống máy tính của CLB; dự đoán",
         "en": "The club computer problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, xếp việc vào nhóm công việc",
         "en": "Read the self-study page and sort jobs"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Phân biệt sửa chữa và bảo trì",
         "en": "Tell repair from maintenance"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Nghề sửa chữa, bảo trì song ngữ",
         "en": "The repair and maintenance job in two languages"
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
         "vi": "Tra cứu tin tuyển dụng và trang tuyển sinh chính thức; nhận ra trang, cuộc gọi lừa đảo.",
         "en": "Look up job ads and official admission pages; spot scam sites and calls."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Nhờ AI tóm tắt một tin tuyển dụng, rồi đối chiếu với tin gốc.",
         "en": "Ask AI to sum up a job ad, then check it against the original."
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
         "vi": "repair",
         "en": "repair"
        },
        {
         "vi": "/rɪˈpeə/",
         "en": "/rɪˈpeə/"
        },
        {
         "vi": "sửa chữa",
         "en": "sửa chữa"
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
         "vi": "technician",
         "en": "technician"
        },
        {
         "vi": "/tekˈnɪʃn/",
         "en": "/tekˈnɪʃn/"
        },
        {
         "vi": "kĩ thuật viên",
         "en": "kĩ thuật viên"
        }
       ],
       [
        {
         "vi": "upgrade",
         "en": "upgrade"
        },
        {
         "vi": "/ˌʌpˈɡreɪd/",
         "en": "/ˌʌpˈɡreɪd/"
        },
        {
         "vi": "nâng cấp",
         "en": "nâng cấp"
        }
       ],
       [
        {
         "vi": "recover",
         "en": "recover"
        },
        {
         "vi": "/rɪˈkʌvə/",
         "en": "/rɪˈkʌvə/"
        },
        {
         "vi": "khôi phục",
         "en": "khôi phục"
        }
       ],
       [
        {
         "vi": "malware",
         "en": "malware"
        },
        {
         "vi": "/ˈmælweə/",
         "en": "/ˈmælweə/"
        },
        {
         "vi": "phần mềm độc hại",
         "en": "phần mềm độc hại"
        }
       ],
       [
        {
         "vi": "troubleshoot",
         "en": "troubleshoot"
        },
        {
         "vi": "/ˈtrʌblʃuːt/",
         "en": "/ˈtrʌblʃuːt/"
        },
        {
         "vi": "khắc phục sự cố",
         "en": "khắc phục sự cố"
        }
       ],
       [
        {
         "vi": "technical support",
         "en": "technical support"
        },
        {
         "vi": "/ˈteknɪkl səˈpɔːt/",
         "en": "/ˈteknɪkl səˈpɔːt/"
        },
        {
         "vi": "hỗ trợ kĩ thuật",
         "en": "hỗ trợ kĩ thuật"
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
     "repair",
     "/rɪˈpeə/",
     "sửa chữa"
    ],
    [
     "maintenance",
     "/ˈmeɪntənəns/",
     "bảo trì"
    ],
    [
     "technician",
     "/tekˈnɪʃn/",
     "kĩ thuật viên"
    ],
    [
     "upgrade",
     "/ˌʌpˈɡreɪd/",
     "nâng cấp"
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
    "vi": "Tình huống: máy tính của CLB trước mùa giải",
    "en": "Problem: the club computer before the season"
   },
   "khoi": [
    {
     "p": {
      "vi": "Máy tính phân tích video của CLB bóng đá trường gặp nhiều vấn đề: khởi động rất lâu, quạt kêu to, ổ cứng gần đầy video trận đấu, máy in mạng không in được danh sách đội. Mùa giải bắt đầu sau hai tuần.",
      "en": "The school football club's video analysis computer has problems: slow start-up, a noisy fan, a disk nearly full of match videos and a network printer that won't print the squad list. The season starts in two weeks."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Việc vệ sinh quạt, kiểm tra nhiệt độ định kì dù máy vẫn chạy được gọi là gì?",
       "en": "What is regular fan cleaning and temperature checking, even when the computer still works?"
      },
      "chon": [
       {
        "vi": "Bảo trì.",
        "en": "Maintenance."
       },
       {
        "vi": "Sửa chữa.",
        "en": "Repair."
       },
       {
        "vi": "Lập trình.",
        "en": "Programming."
       },
       {
        "vi": "Thiết kế đồ hoạ.",
        "en": "Graphic design."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sửa chữa là khi máy đã gặp sự cố.",
       "en": "Repair is after a fault has happened."
      }
     }
    }
   ],
   "giang": [
    [
     "Prevention is cheaper than repair.",
     "Phòng ngừa rẻ hơn sửa chữa."
    ]
   ],
   "meo": "Phát thẻ sự cố."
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
      "vi": "Vì sao nhiều trường, doanh nghiệp trả phí bảo trì định kì dù máy chưa hỏng?",
      "en": "Why do many schools and firms pay for regular maintenance even when nothing is broken?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Vì thích tiêu tiền.",
       "en": "A. They like spending money."
      },
      {
       "vi": "B. Vì bảo trì giúp phát hiện sớm hỏng hóc, giữ dữ liệu an toàn, chi phí thấp hơn thiệt hại khi máy hỏng đột ngột.",
       "en": "B. Maintenance finds faults early, keeps data safe and costs less than a sudden breakdown."
      },
      {
       "vi": "C. Vì luật bắt buộc mọi máy phải sửa mỗi tháng.",
       "en": "C. The law requires monthly repairs."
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
       "vi": "Dịch vụ sửa chữa và bảo trì máy tính – trang tự học Tin 12 Bài 19",
       "en": "Computer repair and maintenance services – Tin 12 Lesson 19 self-study page"
      },
      "url": "../tin-hoc/tin12-bai19.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bảng công việc, bảng kiến thức kĩ năng, lưu ý an toàn và đạo đức nghề, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (vai trò, bảng sửa chữa và bảo trì, Bảng 19.1, kiến thức kĩ năng, đạo đức), mục 2 (nhu cầu nhân lực, ngành học), lưu ý an toàn và mục Luyện tập.",
      "ds": [
       {
        "vi": "Đọc mục 1a, 1b: xếp sáu sự cố của CLB vào nhóm công việc ở Bảng 19.1.",
        "en": "Read 1a and 1b: sort the club's six problems into the groups in Table 19.1."
       },
       {
        "vi": "Đọc mục 1c: ghi kiến thức và kĩ năng cần cho từng việc.",
        "en": "Read 1c: note the knowledge and skills each job needs."
       },
       {
        "vi": "Đọc mục 2 và lưu ý: ghi ba lí do nhu cầu nhân lực tăng và ba điều về an toàn, đạo đức nghề.",
        "en": "Read section 2 and the notes: write three reasons demand is rising and three safety or ethics points."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each problem to a type of work.",
     "Ghép mỗi sự cố với một loại công việc."
    ]
   ],
   "lenh": [
    [
     "Use the job names from Table 19.1.",
     "Dùng tên công việc trong Bảng 19.1."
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
    "vi": "Bảng xếp loại của nhóm",
    "en": "Your group's sorting table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Sự cố của CLB",
        "en": "Club problem"
       },
       {
        "vi": "Nhóm công việc",
        "en": "Work group"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quạt kêu to, máy nóng",
         "en": "Noisy fan, hot computer"
        },
        {
         "vi": "sửa chữa và bảo trì phần cứng",
         "en": "hardware repair and maintenance"
        }
       ],
       [
        {
         "vi": "Khởi động lâu, ổ HDD cũ",
         "en": "Slow start-up, old HDD"
        },
        {
         "vi": "nâng cấp phần cứng (thay SSD)",
         "en": "hardware upgrade (SSD)"
        }
       ],
       [
        {
         "vi": "Lỡ xoá video trận bán kết",
         "en": "Semi-final video deleted"
        },
        {
         "vi": "khôi phục dữ liệu",
         "en": "data recovery"
        }
       ],
       [
        {
         "vi": "Máy in mạng không in được",
         "en": "Network printer won't print"
        },
        {
         "vi": "khắc phục sự cố mạng",
         "en": "network troubleshooting"
        }
       ],
       [
        {
         "vi": "Cửa sổ quảng cáo lạ hiện liên tục",
         "en": "Strange pop-up ads"
        },
        {
         "vi": "bảo vệ khỏi virus, mã độc",
         "en": "virus and malware protection"
        }
       ],
       [
        {
         "vi": "Cần dùng phần mềm phân tích video mới",
         "en": "A new video analysis app"
        },
        {
         "vi": "cài đặt và hướng dẫn sử dụng phần mềm",
         "en": "installing software and training users"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One computer, many kinds of work.",
     "Một máy tính, nhiều loại công việc."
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
    "vi": "Sửa chữa hay bảo trì? Lịch cho CLB",
    "en": "Repair or maintenance? A plan for the club"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Sửa chữa",
        "en": "Repair"
       },
       {
        "vi": "Bảo trì",
        "en": "Maintenance"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khi nào",
         "en": "When"
        },
        {
         "vi": "khi máy đã gặp sự cố",
         "en": "after a fault"
        },
        {
         "vi": "định kì, cả khi máy chạy bình thường",
         "en": "regularly, even when it works"
        }
       ],
       [
        {
         "vi": "Mục đích",
         "en": "Purpose"
        },
        {
         "vi": "khắc phục lỗi, đưa máy hoạt động lại",
         "en": "fix the fault and restore it"
        },
        {
         "vi": "phòng ngừa hỏng hóc, duy trì hiệu năng",
         "en": "prevent faults and keep performance"
        }
       ],
       [
        {
         "vi": "Với máy của CLB",
         "en": "For the club computer"
        },
        {
         "vi": "khôi phục video, sửa máy in mạng",
         "en": "recover the video, fix the printer"
        },
        {
         "vi": "vệ sinh quạt hằng quý, cập nhật, sao lưu video hằng tuần",
         "en": "clean the fan each term, update, back up videos weekly"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: lập lịch bảo trì giúp CLB không bị gián đoạn giữa mùa giải; sao lưu video trận đấu thường xuyên để khỏi phải khôi phục.",
      "en": "Conclusion: a maintenance plan keeps the club running through the season; regular video backups avoid the need for recovery."
     }
    }
   ],
   "giang": [
    [
     "Back up before it's too late.",
     "Sao lưu trước khi quá muộn."
    ]
   ],
   "meo": "Năng lực số: định hướng nghề, an toàn khi dùng thiết bị số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nghề sửa chữa và bảo trì máy tính",
    "en": "The computer repair and maintenance job"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công việc chính: sửa chữa, bảo trì phần cứng; cài đặt, cập nhật, nâng cấp phần mềm; khôi phục dữ liệu; khắc phục sự cố máy tính, mạng; phòng chống virus, mã độc; tư vấn, hướng dẫn, hỗ trợ kĩ thuật.",
       "en": "Main tasks: hardware repair and maintenance; installing, updating and upgrading software; data recovery; fixing computer and network faults; protecting against viruses and malware; advice, training and technical support."
      },
      {
       "vi": "Kiến thức: phần cứng, phần mềm, mạng máy tính. Kĩ năng: học hỏi, cập nhật; giải quyết vấn đề; giao tiếp; quản lí thời gian. Đạo đức: trung thực khi báo giá, giữ bí mật dữ liệu khách hàng, an toàn điện.",
       "en": "Knowledge: hardware, software, networks. Skills: learning, problem solving, communication, time management. Ethics: honest quotes, keeping customer data private, electrical safety."
      },
      {
       "vi": "Nhu cầu nhân lực tăng. Ngành học: Kĩ thuật máy tính, Kĩ thuật sửa chữa, lắp ráp máy tính (trường nghề); Kĩ thuật máy tính, Mạng máy tính, Khoa học máy tính, An toàn thông tin, Công nghệ phần mềm (đại học).",
       "en": "Demand is rising. Courses: computer engineering, computer repair and assembly (vocational); computer engineering, networking, computer science, information security, software engineering (university)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Good technicians are skilled and trustworthy.",
     "Kĩ thuật viên giỏi vừa có tay nghề vừa đáng tin."
    ]
   ],
   "lenh": [
    [
     "Say repair and maintenance in English.",
     "Nói sửa chữa và bảo trì bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "technician",
     "/tekˈnɪʃn/",
     "kĩ thuật viên"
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
    "vi": "Ví dụ: lưu ý an toàn khi làm nghề",
    "en": "Example: safety rules on the job"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Không tháo máy khi còn cắm điện; chạm vỏ kim loại hoặc đeo vòng chống tĩnh điện trước khi chạm linh kiện.",
       "en": "Never open a computer while plugged in; touch metal or wear an anti-static strap before handling parts."
      },
      {
       "vi": "Sao lưu video của CLB trước khi cài lại hệ điều hành hoặc thay ổ đĩa.",
       "en": "Back up the club's videos before reinstalling the OS or changing the disk."
      },
      {
       "vi": "Không xem, sao chép dữ liệu riêng của khách hàng; chỉ cài phần mềm có bản quyền hoặc miễn phí hợp pháp.",
       "en": "Don't view or copy customers' private data; install only licensed or legal free software."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Safety first, data second, speed third.",
     "An toàn trước, dữ liệu sau, tốc độ cuối."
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
      "vi": "Câu hỏi: máy phân tích video chạy chậm, làm sao cho nhanh trước mùa giải? Chatbot khuyên: Tải ba phần mềm tăng tốc miễn phí từ một trang web lạ, tắt hẳn phần mềm diệt virus vì nó làm máy chậm, rồi xoá bớt thư mục hệ thống cho nhẹ ổ.",
      "en": "Question: the video analysis computer is slow; how do I speed it up before the season? The chatbot says: Download three free speed-up tools from an unknown site, switch off antivirus for good because it slows things down, and delete some system folders to free space."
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
        "vi": "Phần mềm từ trang lạ dễ chứa mã độc, tắt diệt virus làm máy mất bảo vệ, xoá thư mục hệ thống có thể làm hỏng máy; nên dọn dữ liệu, sao lưu, nâng cấp SSD hoặc RAM, nhờ kĩ thuật viên.",
        "en": "Unknown downloads may carry malware, disabling antivirus removes protection and deleting system folders can break the computer; clear data, back up, upgrade to SSD or RAM, or ask a technician."
       },
       {
        "vi": "Đúng, càng nhiều phần mềm tăng tốc càng tốt.",
        "en": "It's right; more speed-up tools are better."
       },
       {
        "vi": "Sai vì phải mua máy mới.",
        "en": "Wrong because you must buy a new computer."
       },
       {
        "vi": "Sai vì máy chậm là bình thường.",
        "en": "Wrong because slowness is normal."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu nhóm công việc bảo vệ khỏi virus và lưu ý an toàn trên trang tự học.",
       "en": "Check the virus protection group and safety notes on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Quick fixes can cause bigger problems.",
     "Cách làm nhanh có thể gây hỏng nặng hơn."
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
       "vi": "Thay ổ HDD bằng SSD để máy khởi động nhanh hơn thuộc nhóm công việc nào?",
       "en": "Replacing an HDD with an SSD for faster start-up is which kind of work?"
      },
      "chon": [
       {
        "vi": "Nâng cấp phần cứng.",
        "en": "Hardware upgrade."
       },
       {
        "vi": "Khôi phục dữ liệu.",
        "en": "Data recovery."
       },
       {
        "vi": "Hỗ trợ kĩ thuật từ xa.",
        "en": "Remote support."
       },
       {
        "vi": "Tư vấn pháp luật.",
        "en": "Legal advice."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhớ sao lưu dữ liệu trước khi thay ổ đĩa.",
       "en": "Remember to back up before changing the disk."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 19 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 19 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tìm hiểu tin tuyển dụng thật",
    "en": "Research real job ads"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tìm trên trang tuyển dụng uy tín với từ khoá “tuyển kĩ thuật viên máy tính” hoặc “IT helpdesk”.",
       "en": "Search a reputable job site for “tuyển kĩ thuật viên máy tính” or “IT helpdesk”."
      },
      {
       "vi": "Lập bảng: vị trí, công việc, yêu cầu kiến thức, kĩ năng; đối chiếu với bài học.",
       "en": "Make a table: role, tasks, knowledge and skills; compare with the lesson."
      },
      {
       "vi": "Viết lịch bảo trì một năm cho máy tính của CLB bằng tiếng Việt và tiếng Anh.",
       "en": "Write a one-year maintenance plan for the club computer in Vietnamese and English."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em sẽ làm gì nếu có người gọi điện tự xưng hỗ trợ kĩ thuật, yêu cầu cài phần mềm điều khiển từ xa?",
      "en": "Discuss: what would you do if a caller claiming to be tech support asked you to install remote-control software?"
     }
    }
   ],
   "giang": [
    [
     "Check the job ad against what you learned.",
     "Đối chiếu tin tuyển dụng với bài học."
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
        "repair",
        "sửa chữa"
       ],
       [
        "maintenance",
        "bảo trì"
       ],
       [
        "technician",
        "kĩ thuật viên"
       ],
       [
        "upgrade",
        "nâng cấp"
       ],
       [
        "recover",
        "khôi phục"
       ],
       [
        "malware",
        "phần mềm độc hại"
       ],
       [
        "troubleshoot",
        "khắc phục sự cố"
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
       "vi": "Sửa chữa khác bảo trì thế nào?",
       "en": "How does repair differ from maintenance?"
      },
      {
       "vi": "Kể ba nhóm kiến thức cần có của nghề.",
       "en": "Name the three areas of knowledge the job needs."
      },
      {
       "vi": "Nêu một điều về đạo đức nghề nghiệp.",
       "en": "Give one ethical rule for the job."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: phần cứng, phần mềm, mạng máy tính.",
      "en": "Answer to question 2: hardware, software, networks."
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
      "vi": "Bài sau: nhóm nghề quản trị thuộc ngành Công nghệ thông tin. Về nhà hoàn thành bảng so sánh tin tuyển dụng và làm đề tự luyện.",
      "en": "Next lesson: IT administration careers. At home, finish the job ad comparison and do the practice test."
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
