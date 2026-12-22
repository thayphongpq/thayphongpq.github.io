/* Bài giảng song ngữ – Bài 9. Giao tiếp an toàn trên Internet – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai09.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: ba nguyên tắc Hãy chậm lại, Kiểm tra ngay, Dừng lại không gửi; bốn dạng lừa đảo: hỗ trợ kĩ thuật, thông báo tin tốt, thông báo tin xấu, trang web giả; không dùng thông tin liên hệ người gọi đưa; không bao giờ trả phí trước để nhận thưởng sau; không cho ai mã OTP.
   Bài cũ tin11-bai09 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai09-moi",
 "tomTat": "../tin-hoc/tin11-bai09.html",
 "tieuDe": {
  "vi": "Bài 9. Giao tiếp an toàn trên Internet (khung Góc Lý Tin)",
  "en": "Lesson 9. Communicating safely on the Internet (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; thẻ tình huống đóng vai (tin nhắn giả, không dùng thông tin thật).",
     "en": "Computers with Python; role-play cards (fake messages, no real details)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 9 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và ba câu khẩu hiệu Slow down – Check – Stop, don't send. Lớp khá: Mức 3 – nhóm đóng vai nạn nhân và kẻ gian bằng tiếng Anh, người còn lại vận dụng ba nguyên tắc. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 9 in English. New classes: Level 1 – only the word list and the three slogans Slow down – Check – Stop, don't send. Stronger classes: Level 3 – groups role-play a scammer and a target in English while others apply the three rules. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 9; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "scam",
     "am": "/skæm/",
     "nghia": "trò lừa đảo",
     "cau": "The prize message was a scam."
    },
    {
     "tu": "scammer",
     "am": "/ˈskæmə(r)/",
     "nghia": "kẻ lừa đảo",
     "cau": "Scammers often pretend to be the police."
    },
    {
     "tu": "urgent",
     "am": "/ˈɜːdʒənt/",
     "nghia": "khẩn cấp, gấp",
     "cau": "Scammers make everything sound urgent."
    },
    {
     "tu": "verify",
     "am": "/ˈverɪfaɪ/",
     "nghia": "xác minh",
     "cau": "Verify the phone number on the official website."
    },
    {
     "tu": "fake website",
     "am": "/feɪk ˈwebsaɪt/",
     "nghia": "trang web giả mạo",
     "cau": "A fake website often has many spelling mistakes."
    },
    {
     "tu": "OTP (one-time password)",
     "am": "/ˌəʊ tiː ˈpiː/",
     "nghia": "mã OTP (mật khẩu dùng một lần)",
     "cau": "Never share your OTP with anyone."
    },
    {
     "tu": "digital citizen",
     "am": "/ˈdɪdʒɪtl ˈsɪtɪzn/",
     "nghia": "công dân số",
     "cau": "A good digital citizen respects others online."
    },
    {
     "tu": "code of conduct",
     "am": "/kəʊd əv ˈkɒndʌkt/",
     "nghia": "bộ quy tắc ứng xử",
     "cau": "The code of conduct has four main rules."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nhận ra dấu hiệu lừa đảo",
       "en": "Spotting signs of a scam"
      },
      "mau": [
       "This message is suspicious because it asks me to pay now.",
       "The website has many spelling mistakes, so it may be fake."
      ]
     },
     {
      "chucNang": {
       "vi": "Khuyên bạn cách xử lí",
       "en": "Giving advice"
      },
      "mau": [
       "You should slow down and ask your parents first.",
       "Don't send any money until you verify it."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói về quy tắc ứng xử",
       "en": "Talking about rules of behaviour"
      },
      "mau": [
       "We should share only official and positive information.",
       "We shouldn't use rude or hateful words online."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi phân tích tin nhắn lừa đảo mẫu, chạy chương trình tìm dấu hiệu đáng ngờ, đóng vai xử lí tình huống và lập bảng nên làm, không nên làm.",
     "en": "Ss use English when they analyse sample scam messages, run the red-flag program, role-play situations and list do's and don'ts."
    }
   },
   "c4": {
    "content": {
     "vi": "Ba nguyên tắc phòng tránh lừa đảo; bốn dạng lừa đảo thường gặp; bốn quy tắc ứng xử trên mạng xã hội; điều nên làm, không nên làm.",
     "en": "Three rules against scams; four common types of scams; the four rules of the social media code of conduct; do's and don'ts."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để chỉ ra dấu hiệu lừa đảo, khuyên bạn, nói về quy tắc ứng xử.",
     "en": "Use the frames in b) to point out signs of a scam, give advice and talk about rules of behaviour."
    },
    "cognition": {
     "vi": "Phân tích tình huống, nhận ra dấu hiệu bất thường; vận dụng ba nguyên tắc; đánh giá một hành vi trên mạng là nên hay không nên.",
     "en": "Analyse situations and spot unusual signs; apply the three rules; judge whether an online action is a do or a don't."
    },
    "culture": {
     "vi": "Trở thành công dân số có trách nhiệm; tôn trọng khác biệt vùng miền, tôn giáo, tuổi tác; bảo vệ người thân lớn tuổi khỏi lừa đảo.",
     "en": "Become a responsible digital citizen; respect differences of region, religion and age; protect older relatives from scams."
    }
   },
   "phieu": {
    "tomTat": [
     "Scammers want money or to hurt their victims. They often make you feel that you must act urgently.",
     "Three rules: Slow down! Check now! Stop, don't send! Verify by finding the official contact yourself, not the one the caller gives.",
     "Common scams: fake tech support, good news (prizes that need a fee), bad news (fake officials asking for money) and fake shopping websites.",
     "The social media code of conduct has four rules: respect and obey the law; be healthy; keep information safe and secure; be responsible."
    ],
    "viDu": {
     "de": "A message says: You won a phone! Pay a 50,000 VND delivery fee now to get it.",
     "buoc": [
      "Slow down – a prize you never entered and a fee to pay now are both warning signs.",
      "Check now – search the shop's official website or ask your family; there is no such programme.",
      "Stop, don't send – never pay a fee first to get a prize later."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which is NOT one of the three rules against scams?",
      "chon": [
       "Slow down",
       "Check now",
       "Stop, don't send",
       "Pay quickly"
      ],
      "dung": 3,
      "dap": "D. Pay quickly."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "scam",
        "trò lừa đảo"
       ],
       [
        "verify",
        "xác minh"
       ],
       [
        "urgent",
        "khẩn cấp"
       ],
       [
        "digital citizen",
        "công dân số"
       ]
      ],
      "dap": "1 – trò lừa đảo; 2 – xác minh; 3 – khẩn cấp; 4 – công dân số."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Real security warnings never ask you to pay immediately.",
        "dung": true
       },
       {
        "en": "You should call the number the caller gives you to check.",
        "dung": false
       },
       {
        "en": "Everything posted online can be deleted completely.",
        "dung": false
       },
       {
        "en": "Cash on delivery is a safer way to pay online.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "A scammer asks for 20 phone cards of 200,000 VND and 20 cards of 500,000 VND. How much money is that?",
      "dap": "20 × 200,000 + 20 × 500,000 = 14,000,000 VND."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why scammers create a feeling of urgency.",
      "dap": "So that the victim has no time to think clearly or check, and acts quickly."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 9, tr.43–48; Quyết định 874/QĐ-BTTTT (17/6/2021)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được ba nguyên tắc và bốn dạng lừa đảo thường gặp.",
      "en": "States the three rules and the four common types of scams."
     },
     {
      "vi": "Vận dụng được ba nguyên tắc vào một tình huống cụ thể.",
      "en": "Applies the three rules to a real situation."
     },
     {
      "vi": "Nêu được bốn quy tắc ứng xử; phân biệt điều nên làm, không nên làm.",
      "en": "States the four rules of behaviour; tells do's from don'ts."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng scam, verify, urgent trong câu.",
      "en": "Uses scam, verify and urgent correctly in sentences."
     },
     {
      "vi": "Đưa ra lời khuyên với should / shouldn't.",
      "en": "Gives advice with should / shouldn't."
     }
    ],
    "exit": [
     {
      "vi": "Viết ba nguyên tắc phòng tránh lừa đảo bằng tiếng Anh.",
      "en": "Write the three rules against scams in English."
     },
     {
      "vi": "Viết một điều nên làm và một điều không nên làm khi dùng mạng xã hội.",
      "en": "Write one do and one don't for using social media."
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
     "vi": "Trang tin-hoc/tin11-bai09.html.",
     "en": "Page tin-hoc/tin11-bai09.html."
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
     "vi": "Kiến thức: giao tiếp an toàn trên Internet",
     "en": "Explain: communicating safely online"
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
    "vi": "Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số",
    "en": "Topic 3. Ethics, law and culture in the digital environment"
   },
   "tieu": {
    "vi": "Bài 9. Giao tiếp an toàn trên Internet",
    "en": "Lesson 9. Communicating safely on the Internet"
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
      "vi": "Một tài khoản mang tên bạn trong đội nhắn hỏi vay tiền gấp → làm theo trang tự học: ba nguyên tắc Hãy chậm lại, Kiểm tra ngay, Dừng lại không gửi; bốn dạng lừa đảo; chạy chương trình Python tìm dấu hiệu đáng ngờ → bốn quy tắc ứng xử theo Quyết định 874/QĐ-BTTTT → phản biện câu trả lời của AI rằng cứ gọi lại số người lạ đưa để kiểm tra",
      "en": "An account with a teammate's name asks to borrow money urgently → follow the self-study page: Slow down, Check now, Stop and don't send; four scam types; a Python red-flag checker → four rules of conduct (Decision 874/QĐ-BTTTT) → question an AI saying to verify by calling the number the stranger gave"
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
     "Good morning, class. A good defender reads the attacker's trick before it happens. Online, scammers have tricks too, and today we learn to read them.",
     "Chào cả lớp. Hậu vệ giỏi đọc được đường lừa của tiền đạo trước khi nó xảy ra. Trên mạng, kẻ lừa đảo cũng có đường lừa, hôm nay ta học cách đọc chúng."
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
     "scam",
     "/skæm/",
     "trò lừa đảo"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai09.html. Không dùng ảnh, số điện thoại hay tài khoản thật của học sinh khi đóng vai. Trang ghi: nguồn là SGK tr.44 và Quyết định 874/QĐ-BTTTT ngày 17/6/2021; kẻ gian có thể dùng AI giả giọng, giả hình người quen. Bài cũ (tin11-bai09) vẫn giữ để so sánh."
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
       "vi": "**Nêu** một số dạng lừa đảo phổ biến trên không gian số và biện pháp phòng tránh.",
       "en": "**Name** common online scams and how to avoid them."
      },
      {
       "vi": "**Giao tiếp** văn minh, đúng quy tắc ứng xử trong môi trường số.",
       "en": "**Communicate** politely, following codes of conduct online."
      },
      {
       "vi": "**Chỉ ra bằng tiếng Việt và tiếng Anh** dấu hiệu lừa đảo và khuyên bạn.",
       "en": "**Point out in Vietnamese and in English** the signs of a scam and advise a friend."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện lời khuyên xác minh sai cách.",
       "en": "**Judge an AI answer**: spot wrong advice on how to verify."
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
         "vi": "Kiến thức song ngữ: giao tiếp an toàn trên Internet",
         "en": "Key ideas in two languages: communicating safely online"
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
         "vi": "Nhận biết, phòng tránh lừa đảo; bảo vệ thông tin cá nhân; ứng xử văn minh, có trách nhiệm trên mạng.",
         "en": "Spot and avoid scams; protect personal information; behave politely and responsibly online."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết kẻ gian có thể dùng AI giả giọng, giả hình người quen; luôn xác minh qua kênh em đã biết.",
         "en": "Know that scammers can use AI to fake the voice or face of someone you know; always verify through a channel you already know."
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
         "vi": "scam",
         "en": "scam"
        },
        {
         "vi": "/skæm/",
         "en": "/skæm/"
        },
        {
         "vi": "trò lừa đảo",
         "en": "trò lừa đảo"
        }
       ],
       [
        {
         "vi": "scammer",
         "en": "scammer"
        },
        {
         "vi": "/ˈskæmə(r)/",
         "en": "/ˈskæmə(r)/"
        },
        {
         "vi": "kẻ lừa đảo",
         "en": "kẻ lừa đảo"
        }
       ],
       [
        {
         "vi": "urgent",
         "en": "urgent"
        },
        {
         "vi": "/ˈɜːdʒənt/",
         "en": "/ˈɜːdʒənt/"
        },
        {
         "vi": "khẩn cấp, gấp",
         "en": "khẩn cấp, gấp"
        }
       ],
       [
        {
         "vi": "verify",
         "en": "verify"
        },
        {
         "vi": "/ˈverɪfaɪ/",
         "en": "/ˈverɪfaɪ/"
        },
        {
         "vi": "xác minh",
         "en": "xác minh"
        }
       ],
       [
        {
         "vi": "fake website",
         "en": "fake website"
        },
        {
         "vi": "/feɪk ˈwebsaɪt/",
         "en": "/feɪk ˈwebsaɪt/"
        },
        {
         "vi": "trang web giả mạo",
         "en": "trang web giả mạo"
        }
       ],
       [
        {
         "vi": "OTP (one-time password)",
         "en": "OTP (one-time password)"
        },
        {
         "vi": "/ˌəʊ tiː ˈpiː/",
         "en": "/ˌəʊ tiː ˈpiː/"
        },
        {
         "vi": "mã OTP (mật khẩu dùng một lần)",
         "en": "mã OTP (mật khẩu dùng một lần)"
        }
       ],
       [
        {
         "vi": "digital citizen",
         "en": "digital citizen"
        },
        {
         "vi": "/ˈdɪdʒɪtl ˈsɪtɪzn/",
         "en": "/ˈdɪdʒɪtl ˈsɪtɪzn/"
        },
        {
         "vi": "công dân số",
         "en": "công dân số"
        }
       ],
       [
        {
         "vi": "code of conduct",
         "en": "code of conduct"
        },
        {
         "vi": "/kəʊd əv ˈkɒndʌkt/",
         "en": "/kəʊd əv ˈkɒndʌkt/"
        },
        {
         "vi": "bộ quy tắc ứng xử",
         "en": "bộ quy tắc ứng xử"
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
     "scam",
     "/skæm/",
     "trò lừa đảo"
    ],
    [
     "scammer",
     "/ˈskæmə(r)/",
     "kẻ lừa đảo"
    ],
    [
     "urgent",
     "/ˈɜːdʒənt/",
     "khẩn cấp, gấp"
    ],
    [
     "verify",
     "/ˈverɪfaɪ/",
     "xác minh"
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
    "vi": "Tình huống: bạn trong đội hỏi vay tiền gấp",
    "en": "Problem: a teammate asks for money urgently"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tối trước trận, em nhận tin nhắn từ tài khoản mang tên một bạn trong đội: “Tớ cần gấp 500 nghìn, chuyển ngay vào số này giúp tớ, mai trả.” Số điện thoại nhận tiền là số lạ.",
      "en": "The night before a match, an account with a teammate's name messages you: “I urgently need 500,000 dong, send it to this number now, I'll repay tomorrow.” The number is unknown."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Việc làm đầu tiên nên là gì?",
       "en": "What should you do first?"
      },
      "chon": [
       {
        "vi": "Gọi cho bạn qua số em đã biết từ trước để hỏi.",
        "en": "Call your friend on the number you already know."
       },
       {
        "vi": "Chuyển tiền ngay vì bạn cần gấp.",
        "en": "Send the money now because it's urgent."
       },
       {
        "vi": "Nhắn lại hỏi số tài khoản khác.",
        "en": "Ask for another account number."
       },
       {
        "vi": "Gửi mã OTP để bạn tự rút tiền.",
        "en": "Send your OTP so they can withdraw it."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chữ “gấp” là dấu hiệu đáng ngờ; tài khoản có thể bị chiếm.",
       "en": "“Urgent” is a red flag; the account may be hacked."
      }
     }
    }
   ],
   "giang": [
    [
     "Urgent messages need extra care.",
     "Tin nhắn “gấp” cần cẩn thận gấp đôi."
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
      "vi": "Một tin nhắn báo em trúng điện thoại, chỉ cần nộp phí vận chuyển trước. Đó là dạng lừa đảo nào?",
      "en": "A message says you won a phone and only need to pay delivery first. What scam is this?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Thông báo tin tốt",
       "en": "A. Good-news scam"
      },
      {
       "vi": "B. Hỗ trợ kĩ thuật",
       "en": "B. Tech-support scam"
      },
      {
       "vi": "C. Thông báo tin xấu",
       "en": "C. Bad-news scam"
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
       "vi": "Giao tiếp an toàn trên Internet – trang tự học Tin 11 Bài 9",
       "en": "Communicating safely online – Tin 11 Lesson 9 self-study page"
      },
      "url": "../tin-hoc/tin11-bai09.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu bảng ba nguyên tắc với bốn dạng lừa đảo, chương trình tìm dấu hiệu đáng ngờ, tình huống vay tiền và bốn quy tắc ứng xử.",
      "ds": [
       {
        "vi": "Đọc bảng bốn dạng lừa đảo; với mỗi dạng, nêu một việc ứng với từng nguyên tắc.",
        "en": "Read the four scam types; for each, give one action for each rule."
       },
       {
        "vi": "Chạy chương trình Python, dán thử hai tin nhắn (một đáng ngờ, một bình thường) và ghi các Red flag.",
        "en": "Run the Python program, paste two messages (one suspicious, one normal) and note the red flags."
       },
       {
        "vi": "Đóng vai tình huống vay tiền theo ba nguyên tắc; viết lời khuyên bạn bằng tiếng Anh.",
        "en": "Role-play the loan message using the three rules; write advice to a friend in English."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Slow down, check now, stop and don't send.",
     "Hãy chậm lại, kiểm tra ngay, dừng lại không gửi."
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
        "vi": "Dạng lừa đảo",
        "en": "Scam type"
       },
       {
        "vi": "Dấu hiệu",
        "en": "Sign"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hỗ trợ kĩ thuật",
         "en": "Tech support"
        },
        {
         "vi": "báo máy hỏng, đòi trả tiền ngay để sửa",
         "en": "says your device is broken, wants money now"
        }
       ],
       [
        {
         "vi": "Thông báo tin tốt",
         "en": "Good news"
        },
        {
         "vi": "báo trúng thưởng, đòi nộp phí trước",
         "en": "says you won, wants a fee first"
        }
       ],
       [
        {
         "vi": "Thông báo tin xấu",
         "en": "Bad news"
        },
        {
         "vi": "tự xưng cơ quan chức năng, đòi nộp tiền",
         "en": "claims to be an authority, wants money"
        }
       ],
       [
        {
         "vi": "Trang web giả",
         "en": "Fake website"
        },
        {
         "vi": "giá rẻ bất ngờ, nhiều lỗi chính tả",
         "en": "too cheap, many spelling mistakes"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Never pay first to get a prize.",
     "Không bao giờ trả phí trước để nhận thưởng."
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
    "vi": "Bốn quy tắc ứng xử trên mạng xã hội",
    "en": "Four rules of conduct on social media"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Quy tắc",
        "en": "Rule"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tôn trọng, tuân thủ pháp luật",
         "en": "Respect and obey the law"
        },
        {
         "vi": "tôn trọng người khác, làm theo quy định",
         "en": "respect others and follow the rules"
        }
       ],
       [
        {
         "vi": "Lành mạnh",
         "en": "Healthy"
        },
        {
         "vi": "đăng, chia sẻ nội dung tích cực",
         "en": "post and share positive content"
        }
       ],
       [
        {
         "vi": "An toàn, bảo mật thông tin",
         "en": "Safety and data security"
        },
        {
         "vi": "giữ thông tin cá nhân, không cho mã OTP",
         "en": "protect personal data, never share an OTP"
        }
       ],
       [
        {
         "vi": "Trách nhiệm",
         "en": "Responsibility"
        },
        {
         "vi": "chịu trách nhiệm về điều mình đăng",
         "en": "take responsibility for what you post"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Theo Quyết định 874/QĐ-BTTTT ngày 17/6/2021 về Bộ Quy tắc ứng xử trên mạng xã hội. Kẻ gian có thể dùng AI giả giọng, giả hình người quen, nên luôn xác minh qua kênh em đã biết.",
      "en": "From Decision 874/QĐ-BTTTT of 17/6/2021, the Code of Conduct on social media. Scammers can use AI to fake a familiar voice or face, so always verify through a channel you know."
     }
    }
   ],
   "giang": [
    [
     "Verify through a channel you know.",
     "Xác minh qua kênh em đã biết."
    ]
   ],
   "meo": "Năng lực số: nhận biết, phòng tránh lừa đảo, bảo vệ thông tin cá nhân, ứng xử có trách nhiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phòng tránh lừa đảo và ứng xử văn minh",
    "en": "Avoiding scams and behaving well online"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ba nguyên tắc phòng tránh lừa đảo: Hãy chậm lại, Kiểm tra ngay, Dừng lại không gửi.",
       "en": "Three rules against scams: Slow down, Check now, Stop and don't send."
      },
      {
       "vi": "Bốn dạng lừa đảo phổ biến: hỗ trợ kĩ thuật, thông báo tin tốt, thông báo tin xấu, trang web giả; không dùng thông tin liên hệ người lạ đưa, không cho ai mã OTP.",
       "en": "Four common scams: tech support, good news, bad news, fake websites; never use contact details a stranger gives, never share an OTP."
      },
      {
       "vi": "Bốn quy tắc ứng xử trên mạng xã hội: tôn trọng, tuân thủ pháp luật; lành mạnh; an toàn, bảo mật thông tin; trách nhiệm.",
       "en": "Four rules of conduct: respect and obey the law; be healthy; stay safe and secure; be responsible."
      }
     ]
    }
   ],
   "giang": [
    [
     "Think twice, click once.",
     "Nghĩ hai lần, bấm một lần."
    ]
   ],
   "lenh": [
    [
     "Say scam and verify in English.",
     "Nói lừa đảo và xác minh bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "scam",
     "/skæm/",
     "trò lừa đảo"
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
    "vi": "Ví dụ: chương trình tìm dấu hiệu đáng ngờ",
    "en": "Example: the red-flag checker"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tin “You won a prize! Pay a small fee now” có các từ won, prize, fee, now: chương trình báo nhiều Red flag và kết luận Looks like a SCAM.",
       "en": "“You won a prize! Pay a small fee now” contains won, prize, fee, now: the program finds several red flags and says Looks like a SCAM."
      },
      {
       "vi": "Tin “Training moves to 5 pm today” không có từ nào trong danh sách: chương trình báo không thấy dấu hiệu.",
       "en": "“Training moves to 5 pm today” has no listed words: the program finds no red flags."
      },
      {
       "vi": "Chương trình chỉ dò từ khoá, không thay được việc em tự kiểm tra.",
       "en": "It only looks for keywords; it can't replace your own check."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Tools help, but you decide.",
     "Công cụ hỗ trợ, em là người quyết định."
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
      "vi": "Câu hỏi: có người gọi tự xưng công an, bảo em nộp tiền phạt ngay. Kiểm tra thế nào? Chatbot trả lời: Em gọi lại số mà người đó vừa đọc cho em; nếu có người nghe máy thì đúng là cơ quan chức năng, cứ chuyển tiền.",
      "en": "Question: a caller says he is the police and I must pay a fine now. How do I check? The chatbot says: Call back the number he gave you; if someone answers, it's really the police, so pay."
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
        "vi": "Không dùng thông tin liên hệ người gọi đưa; phải tự tra số chính thức hoặc gọi đường dây nóng, kể với bố mẹ, thầy cô.",
        "en": "Never use the caller's contact details; look up the official number or hotline yourself and tell parents or teachers."
       },
       {
        "vi": "Đúng, có người nghe máy là đáng tin.",
        "en": "It's right; if someone answers, it's real."
       },
       {
        "vi": "Sai vì phải chuyển tiền trước rồi mới gọi.",
        "en": "Wrong because you must pay before calling."
       },
       {
        "vi": "Sai vì phải gửi mã OTP cho người gọi.",
        "en": "Wrong because you must send the caller your OTP."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu dòng Kiểm tra ngay ở bảng lừa đảo thông báo tin xấu.",
       "en": "Check the Check now row for bad-news scams."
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
       "vi": "Trang bán giày “giá rẻ bất ngờ”, nhiều lỗi chính tả, đòi mã OTP. Em làm gì?",
       "en": "A shoe site is “unbelievably cheap”, full of typos and asks for your OTP. What do you do?"
      },
      "chon": [
       {
        "vi": "Không nhập thông tin, rời trang, chọn nơi bán uy tín, nhận hàng rồi trả tiền.",
        "en": "Enter nothing, leave, buy from a trusted shop and pay on delivery."
       },
       {
        "vi": "Mua ngay kẻo hết hàng.",
        "en": "Buy now before it sells out."
       },
       {
        "vi": "Gửi mã OTP để được giảm giá.",
        "en": "Send the OTP for a discount."
       },
       {
        "vi": "Chia sẻ trang cho cả đội.",
        "en": "Share the site with the team."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đây là dấu hiệu của trang web giả.",
       "en": "These are signs of a fake website."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 9 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 9 practice test with solutions on Góc Lý Tin."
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
    "vi": "Áp phích chống lừa đảo cho CLB",
    "en": "An anti-scam poster for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thiết kế áp phích ba nguyên tắc kèm một ví dụ tin nhắn lừa đảo.",
       "en": "Design a poster of the three rules with one scam message example."
      },
      {
       "vi": "Thêm hai từ khoá mới vào chương trình Python và thử lại.",
       "en": "Add two new keywords to the Python program and test it."
      },
      {
       "vi": "Viết ba câu khuyên bạn bằng tiếng Anh: slow down, verify, don't send.",
       "en": "Write three pieces of advice in English: slow down, verify, don't send."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi lỡ bị lừa hoặc bị mạo danh, em nên làm gì tiếp theo?",
      "en": "Discuss: if you are tricked or impersonated, what should you do next?"
     }
    }
   ],
   "giang": [
    [
     "Share your poster.",
     "Chia sẻ áp phích."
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
        "scam",
        "trò lừa đảo"
       ],
       [
        "scammer",
        "kẻ lừa đảo"
       ],
       [
        "urgent",
        "khẩn cấp, gấp"
       ],
       [
        "verify",
        "xác minh"
       ],
       [
        "fake website",
        "trang web giả mạo"
       ],
       [
        "OTP (one-time password)",
        "mã OTP (mật khẩu dùng một lần)"
       ],
       [
        "digital citizen",
        "công dân số"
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
       "vi": "Nêu ba nguyên tắc phòng tránh lừa đảo.",
       "en": "Name the three anti-scam rules."
      },
      {
       "vi": "Vì sao không gọi lại số người lạ đưa?",
       "en": "Why not call back the number a stranger gives?"
      },
      {
       "vi": "Kể hai quy tắc ứng xử trên mạng xã hội.",
       "en": "Name two rules of conduct on social media."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: số đó có thể do kẻ lừa đảo nghe máy; phải tự tra số chính thức.",
      "en": "Answer to question 2: the scammer may answer that number; look up the official one yourself."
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
      "vi": "Bài sau: lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí. Về nhà hoàn thành áp phích và làm đề tự luyện.",
      "en": "Next lesson: storing data and using information for management. At home, finish the poster and do the practice test."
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
