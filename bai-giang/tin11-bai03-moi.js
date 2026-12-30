/* Bài giảng song ngữ – Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai03.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: phần mềm thương mại để bán, hầu hết nguồn đóng (Word, Photoshop); phần mềm nguồn mở cung cấp mã nguồn để sửa, phát triển, phân phối lại theo giấy phép (Inkscape, GIMP, Python); Acrobat Reader miễn phí, dạng mã máy. Giấy phép nguồn mở quy định quyền sử dụng, việc ghi tác giả trước, bản sửa đổi có phải công khai nguồn hay không.
   Bài cũ tin11-bai03 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai03-moi",
 "tomTat": "../tin-hoc/tin11-bai03.html",
 "tieuDe": {
  "vi": "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet (khung Góc Lý Tin)",
  "en": "Lesson 3. Open-source software and software on the Internet (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet; trang tải GIMP, Inkscape và một trang phần mềm thương mại để so sánh.",
     "en": "Computers with Internet; the GIMP and Inkscape download pages and a commercial software page to compare."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 3 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “Open-source software comes with its source code”. Lớp khá: Mức 3 – tranh luận ngắn bằng tiếng Anh “Can open-source software replace commercial software?”. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 3 in English. New classes: Level 1 – only the word list and the frame “Open-source software comes with its source code”. Stronger classes: Level 3 – a short English debate “Can open-source software replace commercial software?”. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 3 (SGK có sẵn các thuật ngữ tiếng Anh commercial software, free software, open-source software, license); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "source code",
     "am": "/ˈsɔːs kəʊd/",
     "nghia": "mã nguồn",
     "cau": "Source code is a program written in a high-level language that people can read."
    },
    {
     "tu": "machine code",
     "am": "/məˈʃiːn kəʊd/",
     "nghia": "mã máy",
     "cau": "Machine code is very hard for people to read."
    },
    {
     "tu": "commercial software",
     "am": "/kəˈmɜːʃl ˈsɒftweə(r)/",
     "nghia": "phần mềm thương mại",
     "cau": "Commercial software is made to be sold."
    },
    {
     "tu": "free software",
     "am": "/ˌfriː ˈsɒftweə(r)/",
     "nghia": "phần mềm tự do",
     "cau": "Free software can be used without asking for permission."
    },
    {
     "tu": "open-source software",
     "am": "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/",
     "nghia": "phần mềm nguồn mở",
     "cau": "Open-source software comes with its source code, so users can change and share it."
    },
    {
     "tu": "licence (license)",
     "am": "/ˈlaɪsns/",
     "nghia": "giấy phép",
     "cau": "Users must follow the licence of the software they use."
    },
    {
     "tu": "custom software",
     "am": "/ˈkʌstəm ˈsɒftweə(r)/",
     "nghia": "phần mềm đặt hàng",
     "cau": "Custom software is designed for the needs of one customer."
    },
    {
     "tu": "online software",
     "am": "/ˌɒnˈlaɪn ˈsɒftweə(r)/",
     "nghia": "phần mềm trực tuyến",
     "cau": "You can use online software anywhere without installing it."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, phân loại",
       "en": "Defining and classifying"
      },
      "mau": [
       "Open-source software is software that comes with its source code.",
       "Microsoft Word is an example of commercial software."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh ưu, nhược điểm",
       "en": "Comparing advantages and disadvantages"
      },
      "mau": [
       "Open-source software is cheaper than commercial software, but it usually has no warranty.",
       "Commercial software offers technical support, whereas open-source software relies on the community."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu quan điểm và lí do",
       "en": "Giving an opinion with reasons"
      },
      "mau": [
       "I think open-source software cannot replace commercial software because custom needs are very different.",
       "In my opinion, online software is useful because we can use it anywhere."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi ghép thẻ, sửa câu sai trong trò Đúng/Sai, đọc kết quả chương trình Python (allowed, not allowed) và nêu quan điểm trong phần thảo luận.",
     "en": "Ss speak and write English when they match cards, correct false statements, read the Python output (allowed, not allowed) and give opinions in the discussion."
    }
   },
   "c4": {
    "content": {
     "vi": "Phần mềm thương mại, tự do, nguồn mở; giấy phép GNU GPL; vai trò của phần mềm thương mại và nguồn mở; phần mềm chạy trên Internet.",
     "en": "Commercial, free and open-source software; the GNU GPL licence; the roles of commercial and open-source software; software on the Internet."
    },
    "communication": {
     "vi": "Dùng mẫu câu định nghĩa, so sánh, nêu quan điểm ở mục b khi thảo luận nhóm và báo cáo.",
     "en": "Use the defining, comparing and opinion frames in b) in group discussions and reports."
    },
    "cognition": {
     "vi": "Phân loại phần mềm; so sánh theo bảng tiêu chí; lập luận vì sao nguồn mở không thay thế hoàn toàn được phần mềm thương mại.",
     "en": "Classify software; compare with a table of criteria; argue why open source cannot fully replace commercial software."
    },
    "culture": {
     "vi": "Tôn trọng bản quyền và giấy phép; ý thức chia sẻ trong cộng đồng nguồn mở; không dùng phần mềm bẻ khoá.",
     "en": "Respect copyright and licences; the culture of sharing in the open-source community; never use cracked software."
    }
   },
   "phieu": {
    "tomTat": [
     "Source code is written in a high-level language; machine code is what the computer runs. Software delivered only as machine code is closed-source.",
     "Commercial software is made to be sold (Word, Photoshop). Free software can be used without permission (Acrobat Reader in the textbook). Open-source software comes with its source code and can be changed and shared under a licence (Inkscape, GIMP, Python).",
     "The GNU GPL is the most widely used open-source licence: you may copy, share and change the software and charge for delivery, but changed versions must also be open under the GPL.",
     "Commercial software (custom or packaged) brings support and money for software makers; open-source software is cheap and transparent. Online software runs on the Internet without installation (Google Docs, Sheets, Slides)."
    ],
    "viDu": {
     "de": "A company changes a program licensed under the GNU GPL and wants to sell the new version as closed-source software. Is this allowed? Explain.",
     "buoc": [
      "Step 1 – The GPL allows copying, changing and charging for delivery.",
      "Step 2 – But any software changed from GPL software must also be open under the GPL, with its source code published.",
      "Step 3 – So selling it as closed-source software is not allowed; the company may sell it only with its source code under the GPL."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which one is open-source software?",
      "chon": [
       "Photoshop",
       "GIMP",
       "Microsoft Word",
       "Acrobat Pro"
      ],
      "dung": 1,
      "dap": "B. GIMP is open source; the others are commercial."
     },
     {
      "loai": "ghep",
      "de": "Match each commercial program with an open-source program that does the same job.",
      "cap": [
       [
        "Word",
        "Writer"
       ],
       [
        "Photoshop",
        "GIMP"
       ],
       [
        "Windows",
        "Ubuntu"
       ],
       [
        "SQL Server",
        "MySQL"
       ]
      ],
      "dap": "Word – Writer; Photoshop – GIMP; Windows – Ubuntu; SQL Server – MySQL."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Open-source software usually comes with a warranty.",
        "dung": false
       },
       {
        "en": "Under the GPL you may charge for delivering the software.",
        "dung": true
       },
       {
        "en": "Custom software is designed for one customer.",
        "dung": true
       },
       {
        "en": "The software in an ATM is online software.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Software that you can use through the Internet without ______ it is called ______ software.",
      "dap": "installing; online."
     },
     {
      "loai": "giaiThich",
      "de": "Can open-source software completely replace commercial software? Give one reason in English.",
      "dap": "No. Open-source software meets common needs, but special needs require custom (commercial) software; commercial software also pays for software companies."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 3, tr.15–20; www.gnu.org/licenses/gpl.html."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được phần mềm thương mại, tự do, nguồn mở và cho ví dụ.",
      "en": "Tells commercial, free and open-source software apart and gives examples."
     },
     {
      "vi": "Nêu được nội dung chính của giấy phép GNU GPL và lí do cần giấy phép.",
      "en": "States the main points of the GNU GPL and why a licence is needed."
     },
     {
      "vi": "Nêu được vai trò của hai loại phần mềm và ưu điểm của phần mềm chạy trên Internet.",
      "en": "Explains the roles of both kinds of software and the advantages of online software."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: source code, open-source, commercial, licence, online software.",
      "en": "Uses the key words correctly: source code, open-source, commercial, licence, online software."
     },
     {
      "vi": "Nói được câu so sánh và câu nêu quan điểm có lí do.",
      "en": "Says comparison sentences and opinions with reasons."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nêu một ưu điểm của phần mềm nguồn mở.",
      "en": "Write one English sentence about an advantage of open-source software."
     },
     {
      "vi": "Kể tên một phần mềm trực tuyến em dùng và nêu một ưu điểm của nó.",
      "en": "Name one online program you use and give one advantage of it."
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
     "vi": "Trang tin-hoc/tin11-bai03.html.",
     "en": "Page tin-hoc/tin11-bai03.html."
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
     "vi": "Kiến thức: phần mềm nguồn mở và phần mềm chạy trên Internet",
     "en": "Explain: open-source and online software"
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 3. Phần mềm nguồn mở và phần mềm chạy trên Internet",
    "en": "Lesson 3. Open-source software and software on the Internet"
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
      "vi": "CLB bóng đá trường cần phần mềm chỉnh ảnh, vẽ logo, soạn lịch thi đấu nhưng không có kinh phí → đọc trang tự học, phân loại phần mềm thương mại, tự do, nguồn mở, phần mềm chạy trên Internet → so sánh quyền của người dùng, vai trò của giấy phép → phản biện câu trả lời của AI rằng phần mềm nguồn mở thì làm gì cũng được",
      "en": "The school football club needs software for photos, a logo and fixtures but has no budget → read the self-study page and classify commercial, free, open-source and online software → compare users' rights and the role of licences → question an AI saying open-source software can be used any way at all"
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
     "Good morning, class. Our club has no money for software. Good news: many excellent tools are open source or run in a browser. Today we learn what that means and what rules come with it.",
     "Chào cả lớp. CLB không có tiền mua phần mềm. Tin vui là nhiều công cụ tốt là phần mềm nguồn mở hoặc chạy ngay trên trình duyệt. Hôm nay ta tìm hiểu điều đó nghĩa là gì và đi kèm quy định nào."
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
     "source code",
     "/ˈsɔːs kəʊd/",
     "mã nguồn"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai03.html. Nội dung: mã nguồn, mã máy, nguồn đóng; ba cách chuyển giao (thương mại, tự do, nguồn mở); ghi chú hai nghĩa của “phần mềm tự do”; giấy phép nguồn mở; vai trò của hai loại; phần mềm chạy trên Internet. Trang cập nhật tên Acrobat Pro (kiểm 08/12/2026). Bài cũ (tin11-bai03) vẫn giữ để so sánh."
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
       "vi": "**Trình bày được** khái niệm, so sánh phần mềm nguồn mở với phần mềm thương mại.",
       "en": "**Explain** and compare open-source and commercial software."
      },
      {
       "vi": "**Nêu được** vai trò của hai loại phần mềm với sự phát triển của CNTT; làm quen phần mềm chạy trên Internet.",
       "en": "**State** the role of both kinds in IT's growth; get to know online software."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao cần giấy phép nguồn mở.",
       "en": "**Explain in Vietnamese and in English** why open-source licences are needed."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện bỏ qua giấy phép nguồn mở.",
       "en": "**Judge an AI answer**: spot an answer that ignores open-source licences."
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
         "vi": "Kiến thức song ngữ: phần mềm nguồn mở và phần mềm chạy trên Internet",
         "en": "Key ideas in two languages: open-source and online software"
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
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.1.NC1c",
         "en": "1.1.NC1c"
        },
        {
         "vi": "Tìm, đánh giá và chọn phần mềm phù hợp (thương mại, nguồn mở, trực tuyến) từ nguồn tải chính thức.",
         "en": "Find, judge and choose suitable software (commercial, open-source, online) from official download sources."
        }
       ],
       [
        {
         "vi": "AI 11.A2.1",
         "en": "AI 11.A2.1"
        },
        {
         "vi": "Nhận biết công cụ AI cũng có giấy phép, điều khoản sử dụng; dùng trợ lí AI trong phần mềm trực tuyến có trách nhiệm.",
         "en": "Know that AI tools also have licences and terms of use; use AI assistants in online software responsibly."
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
         "vi": "source code",
         "en": "source code"
        },
        {
         "vi": "/ˈsɔːs kəʊd/",
         "en": "/ˈsɔːs kəʊd/"
        },
        {
         "vi": "mã nguồn",
         "en": "mã nguồn"
        }
       ],
       [
        {
         "vi": "machine code",
         "en": "machine code"
        },
        {
         "vi": "/məˈʃiːn kəʊd/",
         "en": "/məˈʃiːn kəʊd/"
        },
        {
         "vi": "mã máy",
         "en": "mã máy"
        }
       ],
       [
        {
         "vi": "commercial software",
         "en": "commercial software"
        },
        {
         "vi": "/kəˈmɜːʃl ˈsɒftweə(r)/",
         "en": "/kəˈmɜːʃl ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm thương mại",
         "en": "phần mềm thương mại"
        }
       ],
       [
        {
         "vi": "free software",
         "en": "free software"
        },
        {
         "vi": "/ˌfriː ˈsɒftweə(r)/",
         "en": "/ˌfriː ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm tự do",
         "en": "phần mềm tự do"
        }
       ],
       [
        {
         "vi": "open-source software",
         "en": "open-source software"
        },
        {
         "vi": "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/",
         "en": "/ˌəʊpən ˈsɔːs ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm nguồn mở",
         "en": "phần mềm nguồn mở"
        }
       ],
       [
        {
         "vi": "licence (license)",
         "en": "licence (license)"
        },
        {
         "vi": "/ˈlaɪsns/",
         "en": "/ˈlaɪsns/"
        },
        {
         "vi": "giấy phép",
         "en": "giấy phép"
        }
       ],
       [
        {
         "vi": "custom software",
         "en": "custom software"
        },
        {
         "vi": "/ˈkʌstəm ˈsɒftweə(r)/",
         "en": "/ˈkʌstəm ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm đặt hàng",
         "en": "phần mềm đặt hàng"
        }
       ],
       [
        {
         "vi": "online software",
         "en": "online software"
        },
        {
         "vi": "/ˌɒnˈlaɪn ˈsɒftweə(r)/",
         "en": "/ˌɒnˈlaɪn ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm trực tuyến",
         "en": "phần mềm trực tuyến"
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
     "source code",
     "/ˈsɔːs kəʊd/",
     "mã nguồn"
    ],
    [
     "machine code",
     "/məˈʃiːn kəʊd/",
     "mã máy"
    ],
    [
     "commercial software",
     "/kəˈmɜːʃl ˈsɒftweə(r)/",
     "phần mềm thương mại"
    ],
    [
     "free software",
     "/ˌfriː ˈsɒftweə(r)/",
     "phần mềm tự do"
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
    "vi": "Tình huống: CLB cần phần mềm miễn phí",
    "en": "Problem: the club needs free software"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB cần chỉnh ảnh đội, vẽ logo và soạn lịch thi đấu chung cho ban tổ chức. Một bạn đề nghị mua Photoshop; bạn khác đề nghị dùng GIMP, Inkscape và một ứng dụng soạn thảo trên trình duyệt.",
      "en": "The club needs to edit team photos, draw a logo and share a fixtures document with organisers. One student suggests buying Photoshop; another suggests GIMP, Inkscape and a browser-based editor."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần mềm",
        "en": "Software"
       },
       {
        "vi": "Loại",
        "en": "Type"
       }
      ],
      "hang": [
       [
        {
         "vi": "Photoshop",
         "en": "Photoshop"
        },
        {
         "vi": "thương mại",
         "en": "commercial"
        }
       ],
       [
        {
         "vi": "GIMP, Inkscape",
         "en": "GIMP. Inkscape"
        },
        {
         "vi": "nguồn mở",
         "en": "open source"
        }
       ],
       [
        {
         "vi": "Ứng dụng soạn thảo trên trình duyệt",
         "en": "A browser-based editor"
        },
        {
         "vi": "chạy trên Internet",
         "en": "online software"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Văn bản chương trình viết bằng ngôn ngữ lập trình bậc cao gọi là gì?",
       "en": "What is a program written in a high-level language called?"
      },
      "chon": [
       {
        "vi": "Mã nguồn.",
        "en": "Source code."
       },
       {
        "vi": "Mã máy.",
        "en": "Machine code."
       },
       {
        "vi": "Giấy phép.",
        "en": "A licence."
       },
       {
        "vi": "Phần cứng.",
        "en": "Hardware."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mã nguồn được dịch thành mã máy để máy chạy.",
       "en": "Source code is translated into machine code to run."
      }
     }
    }
   ],
   "giang": [
    [
     "Free to use is not the same as free to change.",
     "Được dùng miễn phí chưa chắc được sửa."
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
      "vi": "Loại phần mềm nào cho người dùng nhiều quyền nhất?",
      "en": "Which kind gives users the most rights?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Phần mềm thương mại, nguồn đóng.",
       "en": "A. Commercial, closed source."
      },
      {
       "vi": "B. Phần mềm miễn phí chỉ có mã máy.",
       "en": "B. Free software as machine code only."
      },
      {
       "vi": "C. Phần mềm nguồn mở có mã nguồn, được sửa và phân phối lại theo giấy phép.",
       "en": "C. Open source with code you may change and redistribute under its licence."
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
    "vi": "Theo trang tự học",
    "en": "With the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Phần mềm nguồn mở và phần mềm chạy trên Internet – trang tự học Tin 11 Bài 3",
       "en": "Open-source and online software – Tin 11 Lesson 3 self-study page"
      },
      "url": "../tin-hoc/tin11-bai03.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu ba cách chuyển giao, bảng so sánh, ghi chú hai nghĩa “phần mềm tự do”, giấy phép nguồn mở, phần mềm chạy trên Internet.",
      "ds": [
       {
        "vi": "Đọc Hoạt động 1: xếp ba cách chuyển giao theo hướng mở dần, ghi quyền của người dùng ở mỗi cách.",
        "en": "Read Activity 1: order the three ways of supplying software and note users' rights in each."
       },
       {
        "vi": "Đọc mục a, b: điền bảng so sánh thương mại, tự do, nguồn mở cho phần mềm CLB định dùng.",
        "en": "Read parts a and b: fill a comparison of commercial, free and open source for the club's software."
       },
       {
        "vi": "Đọc mục “phần mềm chạy trên Internet”: nêu lợi ích khi ban tổ chức cùng soạn lịch thi đấu trực tuyến.",
        "en": "Read the online software part: give the benefits of organisers editing fixtures online together."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Look for who owns the code and what you may do.",
     "Xem ai giữ mã nguồn và em được làm gì."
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
        "vi": "",
        "en": ""
       },
       {
        "vi": "Trả tiền?",
        "en": "Pay?"
       },
       {
        "vi": "Có mã nguồn?",
        "en": "Source code?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thương mại (Photoshop)",
         "en": "Commercial (Photoshop)"
        },
        {
         "vi": "có",
         "en": "yes"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "Miễn phí mã máy (Acrobat Reader)",
         "en": "Free machine code (Acrobat Reader)"
        },
        {
         "vi": "không",
         "en": "no"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "Nguồn mở (GIMP, Inkscape)",
         "en": "Open source (GIMP, Inkscape)"
        },
        {
         "vi": "thường không",
         "en": "usually no"
        },
        {
         "vi": "có, theo giấy phép",
         "en": "yes, under a licence"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "More open means more rights.",
     "Càng mở, người dùng càng nhiều quyền."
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
    "vi": "Vì sao cần giấy phép nguồn mở?",
    "en": "Why do open-source licences exist?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Theo quy định bản quyền, quyền sao chép, sửa đổi, chuyển giao phần mềm thuộc tác giả. Với phần mềm nguồn mở, người dùng lại được sửa đổi, phân phối. Giấy phép giải quyết mâu thuẫn này: nêu rõ người dùng được làm gì, có phải ghi tên tác giả trước không, bản sửa đổi có phải công khai nguồn không.",
      "en": "Copyright gives authors the right to copy, change and distribute software, yet open source lets users do these things. A licence resolves this: it says what users may do, whether earlier authors must be credited and whether changes must stay open."
     }
    },
    {
     "p": {
      "vi": "Vai trò: phần mềm thương mại tạo nguồn đầu tư, sản phẩm chất lượng; phần mềm nguồn mở giúp cộng đồng học hỏi, cùng sửa lỗi, giảm chi phí, thúc đẩy CNTT phát triển.",
      "en": "Roles: commercial software funds investment and quality products; open source lets communities learn, fix bugs together, cut costs and drive IT forward."
     }
    }
   ],
   "giang": [
    [
     "Open source has rules too: read the licence.",
     "Nguồn mở cũng có quy định: đọc giấy phép."
    ]
   ],
   "meo": "Năng lực số: hiểu bản quyền phần mềm, lựa chọn phần mềm hợp pháp."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phân loại phần mềm theo cách chuyển giao",
    "en": "Software by how it is supplied"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phần mềm thương mại để bán, thường nguồn đóng. Phần mềm nguồn mở cung cấp mã nguồn để sửa, phát triển, phân phối lại theo giấy phép (ví dụ Inkscape, GIMP, Python).",
       "en": "Commercial software is sold, usually closed source. Open-source software provides code to change, develop and redistribute under a licence (e.g. Inkscape, GIMP, Python)."
      },
      {
       "vi": "“Phần mềm tự do” có hai cách hiểu: SGK dùng nghĩa miễn phí, tự do sử dụng; theo FSF là bốn quyền tự do (chạy, nghiên cứu, phân phối, sửa đổi). Cần xem tài liệu dùng nghĩa nào.",
       "en": "“Free software” has two meanings: the textbook means free of charge and free to use; the FSF means four freedoms (run, study, share, modify). Check which meaning a text uses."
      },
      {
       "vi": "Phần mềm chạy trên Internet dùng qua trình duyệt, không cần cài đặt, cho phép nhiều người cùng làm việc, dữ liệu lưu trên mạng.",
       "en": "Online software runs in a browser, needs no installation, lets many people work together and stores data online."
      }
     ]
    }
   ],
   "giang": [
    [
     "Choose legal tools that fit the job.",
     "Chọn công cụ hợp pháp, hợp việc."
    ]
   ],
   "lenh": [
    [
     "Say open source and licence in English.",
     "Nói nguồn mở, giấy phép bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "open-source software",
     "/ˌəʊpən ˈsɔːs ˈsɒftweə/",
     "phần mềm nguồn mở"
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
    "vi": "Ví dụ: bộ công cụ hợp pháp cho CLB",
    "en": "Example: a legal toolkit for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chỉnh ảnh đội: GIMP (nguồn mở).",
       "en": "Team photos: GIMP (open source)."
      },
      {
       "vi": "Vẽ logo: Inkscape (nguồn mở).",
       "en": "Logo: Inkscape (open source)."
      },
      {
       "vi": "Cùng soạn lịch thi đấu: ứng dụng soạn thảo chạy trên trình duyệt, chia sẻ cho ban tổ chức.",
       "en": "Shared fixtures: a browser-based editor shared with organisers."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Free and legal can go together.",
     "Miễn phí và hợp pháp có thể đi cùng nhau."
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
      "vi": "Câu hỏi: CLB sửa mã nguồn của một phần mềm nguồn mở để làm ứng dụng quản lí đội, có điều gì cần tuân theo? Chatbot trả lời: Không. Nguồn mở nghĩa là làm gì cũng được, kể cả đóng lại để bán mà không ghi tên tác giả.",
      "en": "Question: the club changes an open-source program to build a team app; are there rules? The chatbot says: No. Open source means anything goes, even closing it to sell without crediting the authors."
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
        "vi": "Phần mềm nguồn mở đi kèm giấy phép, có thể yêu cầu ghi tên tác giả trước và công khai bản sửa đổi dưới dạng nguồn mở.",
        "en": "Open-source software comes with a licence that may require crediting earlier authors and keeping changes open."
       },
       {
        "vi": "Đúng, nguồn mở không có quy định.",
        "en": "It's right; open source has no rules."
       },
       {
        "vi": "Sai vì không được sửa mã nguồn.",
        "en": "Wrong because code can't be changed."
       },
       {
        "vi": "Sai vì nguồn mở luôn phải trả tiền.",
        "en": "Wrong because open source always costs money."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục b, giấy phép đối với phần mềm nguồn mở, trên trang tự học.",
       "en": "Check part b, open-source licences, on the self-study page."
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
       "vi": "Phần mềm nào là phần mềm nguồn mở?",
       "en": "Which is open-source software?"
      },
      "chon": [
       {
        "vi": "Inkscape.",
        "en": "Inkscape."
       },
       {
        "vi": "Photoshop.",
        "en": "Photoshop."
       },
       {
        "vi": "Microsoft Word.",
        "en": "Microsoft Word."
       },
       {
        "vi": "Acrobat Pro.",
        "en": "Acrobat Pro."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "GIMP, Python cũng là nguồn mở.",
       "en": "GIMP and Python are open source too."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 3 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 3 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chọn phần mềm cho CLB",
    "en": "Choose software for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lập bảng năm phần mềm CLB cần, ghi loại, có trả tiền không, nơi tải chính thức.",
       "en": "List five programs the club needs with type, cost and official download site."
      },
      {
       "vi": "Tìm và ghi tên giấy phép của GIMP hoặc Inkscape trên trang chính thức.",
       "en": "Find the licence name of GIMP or Inkscape on its official site."
      },
      {
       "vi": "Viết ba câu tiếng Anh so sánh nguồn mở và thương mại.",
       "en": "Write three English sentences comparing open source and commercial."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: dùng phần mềm bẻ khoá có vi phạm gì không?",
      "en": "Discuss: what's wrong with cracked software?"
     }
    }
   ],
   "giang": [
    [
     "Use software legally.",
     "Dùng phần mềm hợp pháp."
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
        "source code",
        "mã nguồn"
       ],
       [
        "machine code",
        "mã máy"
       ],
       [
        "commercial software",
        "phần mềm thương mại"
       ],
       [
        "free software",
        "phần mềm tự do"
       ],
       [
        "open-source software",
        "phần mềm nguồn mở"
       ],
       [
        "licence (license)",
        "giấy phép"
       ],
       [
        "custom software",
        "phần mềm đặt hàng"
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
       "vi": "Phần mềm thương mại khác phần mềm nguồn mở thế nào?",
       "en": "How does commercial differ from open source?"
      },
      {
       "vi": "Vì sao cần giấy phép nguồn mở?",
       "en": "Why are open-source licences needed?"
      },
      {
       "vi": "Kể một phần mềm chạy trên Internet.",
       "en": "Name one online program."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: để giải quyết mâu thuẫn với quy định bản quyền, nêu rõ quyền và nghĩa vụ người dùng.",
      "en": "Answer to question 2: to resolve the conflict with copyright and state users' rights and duties."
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
      "vi": "Bài sau: bên trong máy tính. Về nhà lập bảng phần mềm cho CLB và làm đề tự luyện.",
      "en": "Next lesson: inside the computer. At home, make the club software table and do the practice test."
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
