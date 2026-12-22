/* Bài giảng song ngữ – Bài 1. Hệ điều hành – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai01.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: năm nhóm chức năng của hệ điều hành; plug & play lần đầu ở Windows 95; Windows 1 (1985) có giao diện đồ hoạ; Windows 3 (1990) đa nhiệm; Windows XP (2001) chạy bộ xử lí 64 bit; Windows 10 hết hỗ trợ từ 14/10/2025.
   Bài cũ tin11-bai01 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai01-moi",
 "tomTat": "../tin-hoc/tin11-bai01.html",
 "tieuDe": {
  "vi": "Bài 1. Hệ điều hành (khung Góc Lý Tin)",
  "en": "Lesson 1. Operating systems (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính Windows, một điện thoại hoặc máy tính bảng; một chuột hoặc máy quay USB để thử cắm và chạy.",
     "en": "A Windows computer, a phone or tablet; a USB mouse or camera to test plug and play."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 1 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “An operating system manages the hardware”. Lớp khá: Mức 3 – nhóm trình bày 1 phút bằng tiếng Anh về một tính năng AI của hệ điều hành. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 1 in English. New classes: Level 1 – only the word list and the frame “An operating system manages the hardware”. Stronger classes: Level 3 – groups give a one-minute English talk about one AI feature of an operating system. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 1 (tài liệu tập huấn dạy học bằng tiếng Anh của Bộ chưa có bảng từ riêng cho bài này); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "operating system (OS)",
     "am": "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
     "nghia": "hệ điều hành",
     "cau": "An operating system manages the hardware and provides services for application software."
    },
    {
     "tu": "graphical user interface (GUI)",
     "am": "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/",
     "nghia": "giao diện đồ hoạ",
     "cau": "A graphical user interface uses windows, icons and a mouse instead of typed commands."
    },
    {
     "tu": "command line",
     "am": "/kəˈmɑːnd laɪn/",
     "nghia": "dòng lệnh",
     "cau": "In DOS, users typed instructions on the command line."
    },
    {
     "tu": "multitasking",
     "am": "/ˌmʌltiˈtɑːskɪŋ/",
     "nghia": "đa nhiệm",
     "cau": "Multitasking lets a computer run several programs at the same time."
    },
    {
     "tu": "plug and play",
     "am": "/ˌplʌɡ ən ˈpleɪ/",
     "nghia": "cắm là chạy",
     "cau": "With plug and play, the system recognises a new device automatically."
    },
    {
     "tu": "open source",
     "am": "/ˌəʊpən ˈsɔːs/",
     "nghia": "nguồn mở",
     "cau": "Linux is open source, so anyone can read and change its code."
    },
    {
     "tu": "kernel",
     "am": "/ˈkɜːnl/",
     "nghia": "nhân (hệ điều hành)",
     "cau": "Android is built on the Linux kernel."
    },
    {
     "tu": "application software",
     "am": "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/",
     "nghia": "phần mềm ứng dụng",
     "cau": "Application software asks the operating system to open and save files."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chức năng",
       "en": "Describing functions"
      },
      "mau": [
       "An operating system manages files, memory and devices.",
       "A virtual assistant can set alarms and answer questions."
      ]
     },
     {
      "chucNang": {
       "vi": "Kể mốc lịch sử",
       "en": "Talking about history"
      },
      "mau": [
       "Windows 95 was released in 1995.",
       "Linus Torvalds wrote the first Linux kernel in 1991."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "A GUI is easier to use than a command line.",
       "iOS runs only on Apple devices, whereas Android runs on many brands."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích quan hệ nhân quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "A microwave oven does not need an OS because it runs only one program.",
       "The application requests a service, so the OS writes the data to the disk."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi chơi ghép thẻ, khi sửa câu sai trong trò Đúng/Sai, khi viết một câu mô tả tính năng AI tìm được trên điện thoại và khi đọc kết quả chương trình Python (years ago, App, OS).",
     "en": "Ss speak and write English when they match cards, correct false statements in the true/false game, write one sentence about an AI feature they find on a phone, and read the output of the Python programs (years ago, App, OS)."
    }
   },
   "c4": {
    "content": {
     "vi": "Lịch sử hệ điều hành Windows và Linux; đặc điểm hệ điều hành di động; quan hệ phần cứng – hệ điều hành – phần mềm ứng dụng; AI trong hệ điều hành.",
     "en": "The history of Windows and Linux; features of mobile operating systems; the relationship between hardware, the OS and applications; AI in operating systems."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để kể mốc lịch sử, so sánh, giải thích; trình bày ngắn trong nhóm.",
     "en": "Use the key words and sentence frames in b) to talk about history, compare and explain; give short talks in groups."
    },
    "cognition": {
     "vi": "Sắp xếp theo thời gian, so sánh dòng lệnh – giao diện đồ hoạ, iOS – Android; suy luận vì sao thiết bị đơn chức năng không cần hệ điều hành.",
     "en": "Order events in time; compare the command line with the GUI and iOS with Android; reason why single-purpose devices need no OS."
    },
    "culture": {
     "vi": "Phần mềm thương mại và nguồn mở; tôn trọng bản quyền; dùng nguồn tin chính thức khi tìm hiểu công nghệ.",
     "en": "Commercial and open-source software; respecting licences; using official sources when learning about technology."
    }
   },
   "phieu": {
    "tomTat": [
     "Operating systems have become more user-friendly: command line (DOS) → graphical user interface (Windows) → touch and voice.",
     "Windows (Microsoft) is commercial: Windows 1 (1985), Windows 3 multitasking (1990), Windows 95 Start button and plug and play, XP 64-bit (2001), Windows 11 (2021).",
     "Linux is open source: based on UNIX (1969); Linus Torvalds wrote the kernel in 1991; distributions such as Ubuntu; Android uses the Linux kernel.",
     "Mobile OSs: wireless connections, touch screens and sensors, personal utilities, battery saving. Applications request services from the OS, and the OS controls the hardware."
    ],
    "viDu": {
     "de": "Explain what happens, layer by layer, when you click Save in a word processor.",
     "buoc": [
      "Step 1 – The user clicks Save in the application (application software layer).",
      "Step 2 – The application requests the OS services: find the file, open it, write the data, close it.",
      "Step 3 – The operating system controls the disk (hardware) and writes the data; then it reports success to the application."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which Windows version first had plug and play?",
      "chon": [
       "Windows 1",
       "Windows 3.1",
       "Windows 95",
       "Windows XP"
      ],
      "dung": 2,
      "dap": "C. Windows 95 (1995)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "kernel",
        "nhân hệ điều hành"
       ],
       [
        "multitasking",
        "đa nhiệm"
       ],
       [
        "open source",
        "nguồn mở"
       ],
       [
        "command line",
        "dòng lệnh"
       ]
      ],
      "dap": "1 – nhân hệ điều hành; 2 – đa nhiệm; 3 – nguồn mở; 4 – dòng lệnh."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Linux is a commercial operating system.",
        "dung": false
       },
       {
        "en": "Android is built on the Linux kernel.",
        "dung": true
       },
       {
        "en": "A microwave oven needs an operating system.",
        "dung": false
       },
       {
        "en": "Mobile operating systems support wireless connections.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Applications do not control the hardware directly. They request ______ from the operating system, and the OS controls the ______.",
      "dap": "services; hardware."
     },
     {
      "loai": "giaiThich",
      "de": "Name one AI feature of the operating system on your phone and explain in one or two English sentences what it does.",
      "dap": "Example: The virtual assistant understands my voice and sets an alarm. / Adaptive battery learns which apps I use and saves energy."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 1, tr.5–9."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Trình bày được các mốc chính của Windows và Linux, phân biệt thương mại – nguồn mở.",
      "en": "Describes the main milestones of Windows and Linux and tells commercial from open-source software."
     },
     {
      "vi": "Nêu được ít nhất ba đặc điểm của hệ điều hành di động.",
      "en": "Gives at least three features of mobile operating systems."
     },
     {
      "vi": "Giải thích được quan hệ phần cứng – hệ điều hành – phần mềm ứng dụng qua một ví dụ.",
      "en": "Explains the relationship between hardware, the OS and applications with an example."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: operating system, GUI, multitasking, open source, kernel.",
      "en": "Uses the key words correctly: operating system, GUI, multitasking, open source, kernel."
     },
     {
      "vi": "Nói hoặc viết được câu so sánh và câu giải thích theo mẫu.",
      "en": "Says or writes comparison and explanation sentences with the frames."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nêu một điểm khác nhau giữa Windows và Linux.",
      "en": "Write one English sentence about a difference between Windows and Linux."
     },
     {
      "vi": "Vì sao điện thoại thông minh cần hệ điều hành còn lò vi sóng thì không?",
      "en": "Why does a smartphone need an operating system while a microwave oven does not?"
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
     "vi": "Trang tin-hoc/tin11-bai01.html.",
     "en": "Page tin-hoc/tin11-bai01.html."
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
     "vi": "Kiến thức: hệ điều hành",
     "en": "Explain: operating systems"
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
    "vi": "Bài 1. Hệ điều hành",
    "en": "Lesson 1. Operating systems"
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
      "vi": "Máy tính và máy tính bảng của CLB bóng đá trường dùng hệ điều hành khác nhau → đọc trang tự học về chức năng, lịch sử hệ điều hành PC, hệ điều hành thiết bị di động → xếp các việc vào phần cứng, hệ điều hành, phần mềm ứng dụng → phản biện câu trả lời của AI rằng ứng dụng điều khiển thẳng phần cứng",
      "en": "The school football club's computer and tablet run different operating systems → read the self-study page on OS functions, PC OS history and mobile OS → sort jobs into hardware, OS and applications → question an AI saying apps control hardware directly"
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
     "Good morning, class. When you plug the club's camera into the computer and it just works, thank the operating system. Today we learn what it does.",
     "Chào cả lớp. Khi cắm máy quay của CLB vào máy tính mà dùng được ngay, đó là nhờ hệ điều hành. Hôm nay ta tìm hiểu nó làm gì."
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
     "operating system (OS)",
     "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
     "hệ điều hành"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai01.html. Nội dung: năm nhóm chức năng, DOS và giao diện đồ hoạ, plug & play, các mốc Windows, Linux, hệ điều hành di động, quan hệ phần cứng – hệ điều hành – ứng dụng. Trang ghi Windows 10 hết hỗ trợ từ 14/10/2025 (kiểm 08/12/2026). Bài cũ (tin11-bai01) vẫn giữ để so sánh."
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
       "vi": "**Trình bày được** sơ lược lịch sử phát triển, chức năng của hệ điều hành máy tính cá nhân.",
       "en": "**Outline** the history and functions of PC operating systems."
      },
      {
       "vi": "**Chỉ ra được** đặc điểm của hệ điều hành thiết bị di động.",
       "en": "**Identify** features of mobile operating systems."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** quan hệ phần cứng – hệ điều hành – phần mềm ứng dụng.",
       "en": "**Explain in Vietnamese and in English** how hardware, the OS and applications relate."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm vai trò của hệ điều hành.",
       "en": "**Judge an AI answer**: spot a mistaken role for the OS."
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
         "vi": "Kiến thức song ngữ: hệ điều hành",
         "en": "Key ideas in two languages: operating systems"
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
         "vi": "1.1.NC1a",
         "en": "1.1.NC1a"
        },
        {
         "vi": "Xác định nhu cầu thông tin và tìm kiếm thông tin về lịch sử các hệ điều hành trên Internet.",
         "en": "Identify what information you need and search the Internet for the history of operating systems."
        }
       ],
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Lọc và chọn nguồn tin cậy (trang chính thức của Microsoft, Linux Foundation…) khi kiểm tra các mốc lịch sử.",
         "en": "Filter and choose reliable sources (official Microsoft or Linux Foundation pages…) when you check dates."
        }
       ],
       [
        {
         "vi": "AI 11.C3.2",
         "en": "AI 11.C3.2"
        },
        {
         "vi": "Mô tả một số công nghệ AI tích hợp trong hệ điều hành: trợ lí ảo, quản lí pin và ứng dụng thông minh.",
         "en": "Describe some AI technologies built into operating systems: virtual assistants, smart battery and app management."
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
         "vi": "operating system (OS)",
         "en": "operating system (OS)"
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
         "vi": "graphical user interface (GUI)",
         "en": "graphical user interface (GUI)"
        },
        {
         "vi": "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/",
         "en": "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/"
        },
        {
         "vi": "giao diện đồ hoạ",
         "en": "giao diện đồ hoạ"
        }
       ],
       [
        {
         "vi": "command line",
         "en": "command line"
        },
        {
         "vi": "/kəˈmɑːnd laɪn/",
         "en": "/kəˈmɑːnd laɪn/"
        },
        {
         "vi": "dòng lệnh",
         "en": "dòng lệnh"
        }
       ],
       [
        {
         "vi": "multitasking",
         "en": "multitasking"
        },
        {
         "vi": "/ˌmʌltiˈtɑːskɪŋ/",
         "en": "/ˌmʌltiˈtɑːskɪŋ/"
        },
        {
         "vi": "đa nhiệm",
         "en": "đa nhiệm"
        }
       ],
       [
        {
         "vi": "plug and play",
         "en": "plug and play"
        },
        {
         "vi": "/ˌplʌɡ ən ˈpleɪ/",
         "en": "/ˌplʌɡ ən ˈpleɪ/"
        },
        {
         "vi": "cắm là chạy",
         "en": "cắm là chạy"
        }
       ],
       [
        {
         "vi": "open source",
         "en": "open source"
        },
        {
         "vi": "/ˌəʊpən ˈsɔːs/",
         "en": "/ˌəʊpən ˈsɔːs/"
        },
        {
         "vi": "nguồn mở",
         "en": "nguồn mở"
        }
       ],
       [
        {
         "vi": "kernel",
         "en": "kernel"
        },
        {
         "vi": "/ˈkɜːnl/",
         "en": "/ˈkɜːnl/"
        },
        {
         "vi": "nhân (hệ điều hành)",
         "en": "nhân (hệ điều hành)"
        }
       ],
       [
        {
         "vi": "application software",
         "en": "application software"
        },
        {
         "vi": "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/",
         "en": "/ˌæplɪˈkeɪʃn ˈsɒftweə(r)/"
        },
        {
         "vi": "phần mềm ứng dụng",
         "en": "phần mềm ứng dụng"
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
     "operating system (OS)",
     "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
     "hệ điều hành"
    ],
    [
     "graphical user interface (GUI)",
     "/ˈɡræfɪkl ˈjuːzə(r) ˈɪntəfeɪs/",
     "giao diện đồ hoạ"
    ],
    [
     "command line",
     "/kəˈmɑːnd laɪn/",
     "dòng lệnh"
    ],
    [
     "multitasking",
     "/ˌmʌltiˈtɑːskɪŋ/",
     "đa nhiệm"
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
    "vi": "Tình huống: máy tính của CLB bóng đá",
    "en": "Problem: the football club's computers"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB có một máy tính Windows để dựng video, một máy tính bảng Android để huấn luyện viên xem chiến thuật bên sân. Cắm máy quay vào máy tính, máy tự nhận và cài trình điều khiển; phần mềm dựng video mở được tệp từ máy quay.",
      "en": "The club has a Windows computer for editing video and an Android tablet for the coach's touchline tactics. Plugging the camera into the computer, it is recognised and its driver installs itself; the editing software opens the camera's files."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cơ chế giúp máy tự nhận máy quay khi cắm vào gọi là gì?",
       "en": "What lets the computer recognise the camera when it's plugged in?"
      },
      "chon": [
       {
        "vi": "Plug & play (cắm và chạy).",
        "en": "Plug and play."
       },
       {
        "vi": "Đa nhiệm.",
        "en": "Multitasking."
       },
       {
        "vi": "Giao diện dòng lệnh.",
        "en": "Command line."
       },
       {
        "vi": "Nén tệp.",
        "en": "File compression."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Plug & play lần đầu được dùng ở Windows 95.",
       "en": "Plug and play first appeared in Windows 95."
      }
     }
    }
   ],
   "giang": [
    [
     "The OS sits between you and the hardware.",
     "Hệ điều hành nằm giữa người dùng và phần cứng."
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
      "vi": "Phần mềm dựng video muốn lưu tệp lên ổ đĩa. Ai trực tiếp làm việc với ổ đĩa?",
      "en": "The editing software wants to save a file to disk. What works directly with the disk?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Phần mềm dựng video tự ghi lên ổ đĩa.",
       "en": "A. The editing software writes to the disk itself."
      },
      {
       "vi": "B. Hệ điều hành nhận yêu cầu và điều khiển ổ đĩa.",
       "en": "B. The OS takes the request and controls the disk."
      },
      {
       "vi": "C. Người dùng gõ lệnh cho ổ đĩa.",
       "en": "C. The user types commands to the disk."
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
    "vi": "Theo trang tự học",
    "en": "With the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Hệ điều hành – trang tự học Tin 11 Bài 1",
       "en": "Operating systems – Tin 11 Lesson 1 self-study page"
      },
      "url": "../tin-hoc/tin11-bai01.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu năm nhóm chức năng, DOS và giao diện đồ hoạ, các mốc Windows, Linux, hệ điều hành di động, quan hệ phần cứng – hệ điều hành – ứng dụng.",
      "ds": [
       {
        "vi": "Đọc mục 1: ghi năm nhóm chức năng của hệ điều hành, mỗi nhóm một ví dụ ở máy tính CLB.",
        "en": "Read section 1: write the five OS function groups, each with an example on the club computer."
       },
       {
        "vi": "Lập dòng thời gian các mốc Windows: 1985, 1990, 1995, 2001, các bản mới.",
        "en": "Make a Windows timeline: 1985, 1990, 1995, 2001 and newer versions."
       },
       {
        "vi": "Đọc phần hệ điều hành di động: so sánh máy tính bảng của huấn luyện viên với máy tính dựng video.",
        "en": "Read the mobile OS part: compare the coach's tablet with the editing computer."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Find one club example for each function.",
     "Tìm một ví dụ ở CLB cho mỗi chức năng."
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
        "vi": "Chức năng",
        "en": "Function"
       },
       {
        "vi": "Ví dụ ở CLB",
        "en": "Club example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Quản lí thiết bị",
         "en": "Managing devices"
        },
        {
         "vi": "nhận máy quay, máy in",
         "en": "recognising the camera and printer"
        }
       ],
       [
        {
         "vi": "Quản lí tệp, thư mục",
         "en": "Managing files"
        },
        {
         "vi": "thư mục Video_tran_dau",
         "en": "the Video_tran_dau folder"
        }
       ],
       [
        {
         "vi": "Tổ chức chạy chương trình",
         "en": "Running programs"
        },
        {
         "vi": "vừa dựng video vừa nghe nhạc",
         "en": "editing video while playing music"
        }
       ],
       [
        {
         "vi": "Giao tiếp với người dùng",
         "en": "User interface"
        },
        {
         "vi": "cửa sổ, biểu tượng, chuột, cảm ứng",
         "en": "windows, icons, mouse, touch"
        }
       ],
       [
        {
         "vi": "Tiện ích",
         "en": "Utilities"
        },
        {
         "vi": "nén tệp video gửi đội",
         "en": "compressing video files to send"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Every job on the computer goes through the OS.",
     "Mọi việc trên máy tính đều qua hệ điều hành."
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
    "vi": "Phần cứng, hệ điều hành, phần mềm ứng dụng",
    "en": "Hardware, OS and applications"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành phần",
        "en": "Layer"
       },
       {
        "vi": "Vai trò",
        "en": "Role"
       },
       {
        "vi": "Ở CLB",
        "en": "At the club"
       }
      ],
      "hang": [
       [
        {
         "vi": "Phần mềm ứng dụng",
         "en": "Applications"
        },
        {
         "vi": "làm việc cụ thể cho người dùng",
         "en": "do specific jobs for users"
        },
        {
         "vi": "phần mềm dựng video, ứng dụng chiến thuật",
         "en": "video editor, tactics app"
        }
       ],
       [
        {
         "vi": "Hệ điều hành",
         "en": "Operating system"
        },
        {
         "vi": "quản lí tài nguyên, môi trường chạy ứng dụng",
         "en": "manages resources, runs applications"
        },
        {
         "vi": "Windows, Android",
         "en": "Windows, Android"
        }
       ],
       [
        {
         "vi": "Phần cứng",
         "en": "Hardware"
        },
        {
         "vi": "thực hiện lệnh",
         "en": "carries out instructions"
        },
        {
         "vi": "CPU, bộ nhớ, ổ đĩa, máy quay",
         "en": "CPU, memory, disk, camera"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Ứng dụng gửi yêu cầu cho hệ điều hành; hệ điều hành điều khiển phần cứng rồi trả kết quả cho ứng dụng.",
      "en": "Applications send requests to the OS; the OS controls the hardware and returns results."
     }
    }
   ],
   "giang": [
    [
     "Applications ask; the OS manages; hardware does.",
     "Ứng dụng yêu cầu, hệ điều hành quản lí, phần cứng thực hiện."
    ]
   ],
   "meo": "Năng lực số: hiểu nguyên lí hoạt động của hệ thống máy tính."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hệ điều hành máy tính cá nhân và di động",
    "en": "PC and mobile operating systems"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hệ điều hành có năm nhóm chức năng: quản lí thiết bị; quản lí lưu trữ (tệp, thư mục); tổ chức thực hiện chương trình, điều phối tài nguyên; giao tiếp với người dùng; cung cấp tiện ích.",
       "en": "An OS has five function groups: managing devices; managing storage (files, folders); running programs and allocating resources; the user interface; utilities."
      },
      {
       "vi": "Hệ điều hành PC phát triển theo hướng thân thiện: từ giao diện dòng lệnh (DOS) sang giao diện đồ hoạ, plug & play; Windows 1 (1985), Windows 3 đa nhiệm (1990), Windows 95 plug & play, Windows XP 64 bit (2001).",
       "en": "PC operating systems became friendlier: from the command line (DOS) to graphical interfaces and plug and play; Windows 1 (1985), multitasking Windows 3 (1990), plug-and-play Windows 95, 64-bit Windows XP (2001)."
      },
      {
       "vi": "Phần cứng, hệ điều hành, phần mềm ứng dụng phối hợp: ứng dụng chạy trên hệ điều hành, hệ điều hành điều khiển phần cứng.",
       "en": "Hardware, OS and applications work together: apps run on the OS, the OS controls the hardware."
      }
     ]
    }
   ],
   "giang": [
    [
     "The OS is the club's team manager.",
     "Hệ điều hành như ban điều hành của CLB."
    ]
   ],
   "lenh": [
    [
     "Say operating system and plug and play in English.",
     "Nói hệ điều hành, cắm và chạy bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "operating system",
     "/ˈɒpəreɪtɪŋ ˈsɪstəm/",
     "hệ điều hành"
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
    "vi": "Ví dụ: giao diện dòng lệnh và đồ hoạ",
    "en": "Example: command line versus graphical"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc",
        "en": "Task"
       },
       {
        "vi": "Dòng lệnh (DOS)",
        "en": "Command line (DOS)"
       },
       {
        "vi": "Đồ hoạ (Windows)",
        "en": "Graphical (Windows)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Xoá tệp danh sách đội",
         "en": "Delete the squad list file"
        },
        {
         "vi": "gõ erase C:\\dulieu\\danhsach.txt",
         "en": "type erase C:\\dulieu\\danhsach.txt"
        },
        {
         "vi": "kéo tệp vào thùng rác",
         "en": "drag the file to the bin"
        }
       ],
       [
        {
         "vi": "Mở video trận đấu",
         "en": "Open a match video"
        },
        {
         "vi": "phải nhớ đúng cú pháp lệnh",
         "en": "must remember the command syntax"
        },
        {
         "vi": "nháy đúp biểu tượng",
         "en": "double-click the icon"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Graphical interfaces made computers easy for everyone.",
     "Giao diện đồ hoạ giúp ai cũng dùng được máy tính."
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
      "vi": "Câu hỏi: phần mềm dựng video lưu tệp lên ổ đĩa thế nào? Chatbot trả lời: Phần mềm ứng dụng tự gửi lệnh thẳng tới ổ đĩa và máy quay; hệ điều hành chỉ để hiển thị hình nền.",
      "en": "Question: how does the editor save to disk? The chatbot says: Applications send commands straight to the disk and camera; the OS only shows the wallpaper."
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
        "vi": "Ứng dụng chạy trên hệ điều hành và gửi yêu cầu cho nó; hệ điều hành quản lí, điều khiển thiết bị và tệp.",
        "en": "Apps run on the OS and send it requests; the OS manages devices and files."
       },
       {
        "vi": "Đúng, hệ điều hành chỉ để trang trí.",
        "en": "It's right; the OS is decoration."
       },
       {
        "vi": "Sai vì ổ đĩa không lưu được video.",
        "en": "Wrong because disks can't store video."
       },
       {
        "vi": "Sai vì phải dùng DOS.",
        "en": "Wrong because DOS is required."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu phần quan hệ phần cứng – hệ điều hành – ứng dụng trên trang tự học.",
       "en": "Check the hardware–OS–application part on the self-study page."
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
       "vi": "Phiên bản Windows nào lần đầu có plug & play?",
       "en": "Which Windows first had plug and play?"
      },
      "chon": [
       {
        "vi": "Windows 95.",
        "en": "Windows 95."
       },
       {
        "vi": "Windows 1.",
        "en": "Windows 1."
       },
       {
        "vi": "Windows 3.1.",
        "en": "Windows 3.1."
       },
       {
        "vi": "Windows 11.",
        "en": "Windows 11."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Windows 95 còn có bảng chọn Start, Taskbar.",
       "en": "Windows 95 also introduced Start and the Taskbar."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 1 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 1 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hệ điều hành trên thiết bị của em",
    "en": "The OS on your devices"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kiểm tra tên và phiên bản hệ điều hành trên máy tính, điện thoại của em.",
       "en": "Check the OS name and version on your computer and phone."
      },
      {
       "vi": "Liệt kê ba ứng dụng bóng đá em dùng và hệ điều hành chúng chạy trên.",
       "en": "List three football apps you use and the OS they run on."
      },
      {
       "vi": "Viết ba câu tiếng Anh về vai trò của hệ điều hành.",
       "en": "Write three English sentences on what an OS does."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao hệ điều hành di động ưu tiên cảm ứng và tiết kiệm pin?",
      "en": "Discuss: why do mobile operating systems focus on touch and battery life?"
     }
    }
   ],
   "giang": [
    [
     "Know the system you use every day.",
     "Hiểu hệ thống em dùng hằng ngày."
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
        "operating system (OS)",
        "hệ điều hành"
       ],
       [
        "graphical user interface (GUI)",
        "giao diện đồ hoạ"
       ],
       [
        "command line",
        "dòng lệnh"
       ],
       [
        "multitasking",
        "đa nhiệm"
       ],
       [
        "plug and play",
        "cắm là chạy"
       ],
       [
        "open source",
        "nguồn mở"
       ],
       [
        "kernel",
        "nhân (hệ điều hành)"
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
       "vi": "Kể năm nhóm chức năng của hệ điều hành.",
       "en": "Name the five OS function groups."
      },
      {
       "vi": "Plug & play là gì?",
       "en": "What is plug and play?"
      },
      {
       "vi": "Ứng dụng làm việc với phần cứng qua đâu?",
       "en": "Through what do apps work with hardware?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: qua hệ điều hành.",
      "en": "Answer to question 3: through the operating system."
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
      "vi": "Bài sau: thực hành sử dụng hệ điều hành. Về nhà kiểm tra hệ điều hành trên thiết bị và làm đề tự luyện.",
      "en": "Next lesson: using an operating system. At home, check your devices' OS and do the practice test."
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
