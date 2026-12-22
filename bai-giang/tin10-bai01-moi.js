/* Bài giảng song ngữ – Bài 1. Thông tin và xử lí thông tin – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai01.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: 3 MB = 3072 KB; 2 GB = 2 097 152 KB; 2048 B = 2 KB; video 4 GB = 4096 MB; thẻ nhớ 64 GB chứa được 64 : 4 = 16 video 4 GB. AI tính 2 MB = 2000 KB là sai vì các đơn vị hơn kém nhau 1024 lần: 2 MB = 2048 KB.
   Bài cũ tin10-bai01 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai01-moi",
 "tieuDe": {
  "vi": "Bài 1. Thông tin và xử lí thông tin (khung Góc Lý Tin)",
  "en": "Lesson 1. Information and information processing (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Một thẻ nhớ hoặc USB ghi dung lượng (ví dụ 32 GB, 64 GB) để học sinh quan sát.",
     "en": "A memory card or USB stick with its capacity printed (e.g. 32 GB, 64 GB) for students to look at."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ và một phần Worksheet 1 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “Data is …, information is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk and part of Worksheet 1 in English. Beginner classes: Level 1 – only the word list and the frame “Data is …, information is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "data",
     "am": "/ˈdeɪtə/",
     "nghia": "dữ liệu",
     "cau": "Data can be text, images or sound."
    },
    {
     "tu": "information",
     "am": "/ˌɪnfəˈmeɪʃn/",
     "nghia": "thông tin",
     "cau": "Information is the meaning that people get from data."
    },
    {
     "tu": "process",
     "am": "/ˈprəʊses/",
     "nghia": "xử lí",
     "cau": "A computer processes data very quickly."
    },
    {
     "tu": "bit",
     "am": "/bɪt/",
     "nghia": "bit (đơn vị nhỏ nhất)",
     "cau": "A bit is 0 or 1."
    },
    {
     "tu": "byte",
     "am": "/baɪt/",
     "nghia": "byte (8 bit)",
     "cau": "One byte is eight bits."
    },
    {
     "tu": "kilobyte (KB)",
     "am": "/ˈkɪləbaɪt/",
     "nghia": "kilobyte",
     "cau": "One kilobyte is 1,024 bytes."
    },
    {
     "tu": "storage",
     "am": "/ˈstɔːrɪdʒ/",
     "nghia": "lưu trữ",
     "cau": "A memory card is a storage device."
    },
    {
     "tu": "digital device",
     "am": "/ˈdɪdʒɪtl dɪˈvaɪs/",
     "nghia": "thiết bị số",
     "cau": "A smartphone is a digital device."
    },
    {
     "tu": "transmit",
     "am": "/trænzˈmɪt/",
     "nghia": "truyền",
     "cau": "Email transmits information in a few seconds."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "Data is what a computer stores and processes.",
       "Information is the meaning of data for people."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Email is faster and cheaper than post.",
       "A gigabyte is bigger than a megabyte."
      ]
     },
     {
      "chucNang": {
       "vi": "Đổi đơn vị",
       "en": "Converting units"
      },
      "mau": [
       "One megabyte is 1,024 kilobytes.",
       "To change MB into KB, we multiply by 1,024."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu ưu điểm",
       "en": "Giving advantages"
      },
      "mau": [
       "Digital devices process information quickly and accurately.",
       "They can store a lot of data in a small space."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi giải ô chữ, khi trả lời câu hỏi “one information – many kinds of data”, khi đọc kết quả đổi đơn vị trong ô Python và khi chơi Ghép thẻ, Đúng/Sai.",
     "en": "Students speak and write English when they solve the crossword, answer “one piece of information – many kinds of data”, read the unit-conversion output in Python and play the matching and true/false games."
    }
   },
   "c4": {
    "content": {
     "vi": "Phân biệt thông tin và dữ liệu; quá trình xử lí thông tin; bit, byte và các đơn vị lưu trữ; ưu điểm của thiết bị số.",
     "en": "Data and information; the information processing cycle; bits, bytes and storage units; advantages of digital devices."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu để định nghĩa, so sánh, đổi đơn vị và nêu ưu điểm; trả lời ngắn trong nhóm.",
     "en": "Use the key words and frames to define, compare, convert units and give advantages; answer briefly in groups."
    },
    "cognition": {
     "vi": "Phân loại ví dụ thành dữ liệu hay thông tin; tính toán đổi đơn vị; suy luận khi dữ liệu thiếu thì thông tin sai.",
     "en": "Classify examples as data or information; calculate unit conversions; reason why missing data gives wrong information."
    },
    "culture": {
     "vi": "Dùng thiết bị số có trách nhiệm; bảo vệ thông tin cá nhân khi dùng AI và mạng.",
     "en": "Use digital devices responsibly; protect personal information when using AI and the Internet."
    }
   },
   "phieu": {
    "tomTat": [
     "Data is what a computer receives, stores and processes (text, numbers, images, sound). Information is the meaning that people get from data.",
     "The information processing cycle: receive data → process data → give the result (output).",
     "One piece of information can come from many kinds of data, and one piece of data can give different information.",
     "A bit is the smallest unit (0 or 1). 1 byte = 8 bits; 1 KB = 1,024 bytes; 1 MB = 1,024 KB; 1 GB = 1,024 MB; 1 TB = 1,024 GB.",
     "Digital devices store, process and transmit information quickly, accurately and automatically, with a large capacity."
    ],
    "viDu": {
     "de": "A song file is 3 MB. How many kilobytes is it?",
     "buoc": [
      "Step 1 – Remember: 1 MB = 1,024 KB.",
      "Step 2 – Change MB into KB, so multiply: 3 × 1,024.",
      "Step 3 – Answer: the file is 3,072 KB."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which unit is the smallest?",
      "chon": [
       "byte",
       "bit",
       "kilobyte",
       "megabyte"
      ],
      "dung": 1,
      "dap": "B. bit."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "data",
        "dữ liệu"
       ],
       [
        "information",
        "thông tin"
       ],
       [
        "storage",
        "lưu trữ"
       ],
       [
        "transmit",
        "truyền"
       ]
      ],
      "dap": "1 – dữ liệu; 2 – thông tin; 3 – lưu trữ; 4 – truyền."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Data and information are always the same.",
        "dung": false
       },
       {
        "en": "1 byte = 8 bits.",
        "dung": true
       },
       {
        "en": "A mechanical watch is a digital device.",
        "dung": false
       },
       {
        "en": "Email transmits information faster than post.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: 2 GB = ______ MB; 4,096 KB = ______ MB.",
      "dap": "2,048; 4."
     },
     {
      "loai": "giaiThich",
      "de": "Give one example where the same data gives different information. Write one or two English sentences.",
      "dap": "Example: The sound of a school drum means “break time” to students, but “the end of the lesson” to teachers."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 1 (Thông tin và xử lí thông tin)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được thông tin và dữ liệu, nêu được ví dụ.",
      "en": "Tells data from information and gives examples."
     },
     {
      "vi": "Đổi đúng giữa bit, byte, KB, MB, GB, TB.",
      "en": "Converts correctly between bit, byte, KB, MB, GB and TB."
     },
     {
      "vi": "Nêu được ít nhất ba ưu điểm của việc lưu trữ, xử lí và truyền thông tin bằng thiết bị số.",
      "en": "Gives at least three advantages of storing, processing and transmitting information with digital devices."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: data, information, process, bit, byte, storage, digital device.",
      "en": "Uses the key words correctly: data, information, process, bit, byte, storage, digital device."
     },
     {
      "vi": "Nói hoặc viết được câu định nghĩa và câu đổi đơn vị theo mẫu.",
      "en": "Says or writes definition and unit-conversion sentences with the frames."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh phân biệt dữ liệu và thông tin.",
      "en": "Write one English sentence that shows the difference between data and information."
     },
     {
      "vi": "Đổi 5 MB ra KB.",
      "en": "Change 5 MB into KB."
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
     "vi": "Đặt tình huống con số 39 trong các bộ dữ liệu khác nhau; dự đoán đó là dữ liệu hay thông tin.",
     "en": "Set the problem of the number 39 in different data sets; predict whether it is data or information."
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
     "vi": "Làm Hoạt động 1 (An, Minh, Khoa), câu hỏi về tính toàn vẹn và bài đổi đơn vị trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activity 1 (An, Minh, Khoa), the integrity questions and the unit conversions on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai01.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai01.html; observation table."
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
     "vi": "Đổi dung lượng video trận đấu, thẻ nhớ; tính số video chép được.",
     "en": "Convert match video and memory card sizes; work out how many videos fit."
    },
    "noiDung": {
     "vi": "Bảng đơn vị lưu trữ, bảng tính.",
     "en": "Storage unit table, calculation table."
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
     "vi": "Kiến thức: thông tin và xử lí thông tin",
     "en": "Explain: information and information processing"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu quá trình xử lí thông tin, quan hệ thông tin – dữ liệu, đơn vị lưu trữ và ưu điểm thiết bị số song ngữ.",
     "en": "State the processing cycle, the information–data relationship, storage units and the advantages of digital devices in both languages."
    },
    "noiDung": {
     "vi": "Tiếp nhận – xử lí – đưa ra kết quả; 1 B = 8 bit; 1 KB = 1024 B…",
     "en": "Input – processing – output; 1 B = 8 bits; 1 KB = 1024 B…"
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
     "vi": "Phản biện phép đổi 2 MB = 2000 KB do AI đưa ra.",
     "en": "Question the AI conversion 2 MB = 2000 KB."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, bảng đơn vị.",
     "en": "The AI answer and the unit table."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, phép đổi đúng.",
     "en": "The error named and the right conversion."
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
     "vi": "Luyện tập đổi đơn vị, nhận biết thiết bị số; củng cố từ vựng.",
     "en": "Practise conversions and spotting digital devices; review vocabulary."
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
    "vi": "Bài 1. Thông tin và xử lí thông tin",
    "en": "Lesson 1. Information and information processing"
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
      "vi": "Số 39 trên bảng điểm trận đấu và trong sổ y tế mang ý nghĩa gì → làm hoạt động phân biệt thông tin và dữ liệu trên trang tự học → đổi đơn vị lưu trữ khi chép video trận đấu vào thẻ nhớ → phản biện phép đổi của AI coi 1 KB = 1000 B",
      "en": "What does the number 39 mean on a match sheet and in a medical record → do the information-versus-data activity on the self-study page → convert storage units when copying match videos to a memory card → question an AI conversion that treats 1 KB as 1000 B"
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
     "Good morning, class. The number 39 can mean a hot day, a high fever or a class size. Today we find out the difference between data and information.",
     "Chào cả lớp. Con số 39 có thể là trời rất nóng, sốt cao hay sĩ số lớp. Hôm nay ta tìm hiểu sự khác nhau giữa dữ liệu và thông tin."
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
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai01.html (bài đọc, Hoạt động 1 về An, Minh, Khoa; bảng đơn vị lưu trữ; câu hỏi có đáp án ẩn). Bài không có ô chạy mã; học sinh đọc, trả lời rồi mở đáp án để tự kiểm tra. Bài cũ (tin10-bai01) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** quá trình xử lí thông tin ba bước; phân biệt thông tin và dữ liệu; tính toàn vẹn của thông tin.",
       "en": "**Recognise** the three-step information processing cycle; tell information from data; the integrity of information."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học** và đổi được các đơn vị lưu trữ dữ liệu.",
       "en": "**Do the activities on the self-study page** and convert storage units."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** ưu điểm của lưu trữ, xử lí và truyền thông tin bằng thiết bị số.",
       "en": "**Explain in Vietnamese and in English** the advantages of storing, processing and sending information with digital devices."
      },
      {
       "vi": "**Đánh giá phép tính do AI đưa ra**: phát hiện coi 1 KB = 1000 B.",
       "en": "**Judge a calculation from AI**: spot 1 KB taken as 1000 B."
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
         "vi": "Tình huống con số 39; dự đoán",
         "en": "The number 39; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động phân biệt thông tin, dữ liệu trên trang tự học",
         "en": "The information–data activity on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Đổi đơn vị lưu trữ cho video trận đấu",
         "en": "Storage units for match videos"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thông tin, dữ liệu, đơn vị lưu trữ song ngữ",
         "en": "Information, data and storage units in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa phép đổi của AI",
         "en": "Fix the AI conversion"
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
         "vi": "data",
         "en": "data"
        },
        {
         "vi": "/ˈdeɪtə/",
         "en": "/ˈdeɪtə/"
        },
        {
         "vi": "dữ liệu",
         "en": "dữ liệu"
        }
       ],
       [
        {
         "vi": "information",
         "en": "information"
        },
        {
         "vi": "/ˌɪnfəˈmeɪʃn/",
         "en": "/ˌɪnfəˈmeɪʃn/"
        },
        {
         "vi": "thông tin",
         "en": "thông tin"
        }
       ],
       [
        {
         "vi": "process",
         "en": "process"
        },
        {
         "vi": "/ˈprəʊses/",
         "en": "/ˈprəʊses/"
        },
        {
         "vi": "xử lí",
         "en": "xử lí"
        }
       ],
       [
        {
         "vi": "bit",
         "en": "bit"
        },
        {
         "vi": "/bɪt/",
         "en": "/bɪt/"
        },
        {
         "vi": "bit (đơn vị nhỏ nhất)",
         "en": "bit (đơn vị nhỏ nhất)"
        }
       ],
       [
        {
         "vi": "byte",
         "en": "byte"
        },
        {
         "vi": "/baɪt/",
         "en": "/baɪt/"
        },
        {
         "vi": "byte (8 bit)",
         "en": "byte (8 bit)"
        }
       ],
       [
        {
         "vi": "kilobyte (KB)",
         "en": "kilobyte (KB)"
        },
        {
         "vi": "/ˈkɪləbaɪt/",
         "en": "/ˈkɪləbaɪt/"
        },
        {
         "vi": "kilobyte",
         "en": "kilobyte"
        }
       ],
       [
        {
         "vi": "storage",
         "en": "storage"
        },
        {
         "vi": "/ˈstɔːrɪdʒ/",
         "en": "/ˈstɔːrɪdʒ/"
        },
        {
         "vi": "lưu trữ",
         "en": "lưu trữ"
        }
       ],
       [
        {
         "vi": "digital device",
         "en": "digital device"
        },
        {
         "vi": "/ˈdɪdʒɪtl dɪˈvaɪs/",
         "en": "/ˈdɪdʒɪtl dɪˈvaɪs/"
        },
        {
         "vi": "thiết bị số",
         "en": "thiết bị số"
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
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "information",
     "/ˌɪnfəˈmeɪʃn/",
     "thông tin"
    ],
    [
     "process",
     "/ˈprəʊses/",
     "xử lí"
    ],
    [
     "bit",
     "/bɪt/",
     "bit (đơn vị nhỏ nhất)"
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
    "vi": "Tình huống: con số 39",
    "en": "Problem: the number 39"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thầy ghi lên bảng con số 39. Một bạn nói đó là nhiệt độ trời rất nóng, bạn khác nói là sốt cao, bạn khác nữa nói là sĩ số lớp hoặc phút ghi bàn của đội.",
      "en": "The teacher writes 39 on the board. One student says it's a very hot day, another a high fever, another the class size or the minute the team scored."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bộ dữ liệu",
        "en": "Data set"
       },
       {
        "vi": "Con số 39 mang thông tin",
        "en": "What 39 tells us"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bảng thời tiết (°C)",
         "en": "Weather table (°C)"
        },
        {
         "vi": "trời rất nóng",
         "en": "a very hot day"
        }
       ],
       [
        {
         "vi": "Bệnh án (°C)",
         "en": "Medical record (°C)"
        },
        {
         "vi": "sốt cao",
         "en": "a high fever"
        }
       ],
       [
        {
         "vi": "Biên bản trận đấu",
         "en": "Match report"
        },
        {
         "vi": "bàn thắng ở phút 39",
         "en": "a goal in the 39th minute"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chỉ có con số 39, em có biết đó là thông tin gì không?",
       "en": "With only the number 39, do you know what it means?"
      },
      "chon": [
       {
        "vi": "Chưa biết; cần thêm dữ liệu đi kèm như đơn vị, thuộc bộ dữ liệu nào.",
        "en": "No; we need more data such as the unit and which data set it belongs to."
       },
       {
        "vi": "Biết, đó là nhiệt độ.",
        "en": "Yes, it's a temperature."
       },
       {
        "vi": "Biết, đó là sĩ số.",
        "en": "Yes, it's a class size."
       },
       {
        "vi": "Con số không phải là dữ liệu.",
        "en": "A number isn't data."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thông tin có tính toàn vẹn: phải đủ dữ liệu mới hiểu đúng.",
       "en": "Information has integrity: it needs complete data to be understood."
      }
     }
    }
   ],
   "giang": [
    [
     "Data needs context to become information.",
     "Dữ liệu cần ngữ cảnh mới thành thông tin."
    ]
   ],
   "meo": "Có thể cho học sinh tự nêu thêm nghĩa của con số 39."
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
      "vi": "Trận đấu của lớp có ba thứ: bạn An ghi tỉ số vào vở, thầy gõ biên bản vào máy tính, bạn Khoa quay video. Đâu là dữ liệu của trận đấu?",
      "en": "The class match is recorded three ways: An writes the score in a notebook, the coach types a report on the computer, Khoa films a video. Which is data about the match?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chỉ biên bản trên máy tính.",
       "en": "A. Only the computer report."
      },
      {
       "vi": "B. Cả ba đều là dữ liệu của cùng một thông tin.",
       "en": "B. All three are data for the same information."
      },
      {
       "vi": "C. Chỉ video.",
       "en": "C. Only the video."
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
   "meo": "Đáp án B: một thông tin có nhiều dạng dữ liệu."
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
       "vi": "Thông tin và xử lí thông tin – trang tự học Tin 10 Bài 1",
       "en": "Information and information processing – Tin 10 Lesson 1 self-study page"
      },
      "url": "../tin-hoc/tin10-bai01.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, bảng đơn vị lưu trữ và các câu hỏi có đáp án trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: đọc ý kiến của An, Minh, Khoa; nhóm chọn bạn nói đúng rồi mở Đáp án.",
        "en": "Activity 1: read what An, Minh and Khoa say; the group picks who is right, then opens the answer."
       },
       {
        "vi": "Câu hỏi mục 1: nêu một ví dụ thông tin có nhiều dạng dữ liệu, lấy từ bóng đá hoặc thể thao.",
        "en": "Section 1 question: give an example of one piece of information in several data forms, from football or sport."
       },
       {
        "vi": "Câu hỏi mục 2: đổi 3 MB, 2 GB, 2048 B ra KB, rồi so với đáp án trên trang.",
        "en": "Section 2 question: convert 3 MB, 2 GB and 2048 B to KB, then check against the answers on the page."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Answer first, then open the answer.",
     "Trả lời trước, rồi mới mở đáp án."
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
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ai nói đúng trong Hoạt động 1?",
         "en": "Who is right in Activity 1?"
        },
        {
         "vi": "cả ba bạn",
         "en": "all three"
        }
       ],
       [
        {
         "vi": "Một thông tin, nhiều dạng dữ liệu",
         "en": "One piece of information, many data forms"
        },
        {
         "vi": "tỉ số: chữ trong vở, tệp biên bản, video",
         "en": "the score: notebook text, a report file, a video"
        }
       ],
       [
        {
         "vi": "3 MB",
         "en": "3 MB"
        },
        {
         "vi": "3072 KB",
         "en": "3072 KB"
        }
       ],
       [
        {
         "vi": "2 GB",
         "en": "2 GB"
        },
        {
         "vi": "2 097 152 KB",
         "en": "2 097 152 KB"
        }
       ],
       [
        {
         "vi": "2048 B",
         "en": "2048 B"
        },
        {
         "vi": "2 KB",
         "en": "2 KB"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One piece of information can have many data forms.",
     "Một thông tin có thể có nhiều dạng dữ liệu."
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
    "vi": "Chép video trận đấu vào thẻ nhớ",
    "en": "Copying match videos to a memory card"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Bài toán",
        "en": "Problem"
       },
       {
        "vi": "Cách tính",
        "en": "Working"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Video 4 GB ra MB",
         "en": "A 4 GB video in MB"
        },
        {
         "vi": "4 × 1024",
         "en": "4 × 1024"
        },
        {
         "vi": "4096 MB",
         "en": "4096 MB"
        }
       ],
       [
        {
         "vi": "Đoạn clip 1536 MB ra GB",
         "en": "A 1536 MB clip in GB"
        },
        {
         "vi": "1536 : 1024",
         "en": "1536 : 1024"
        },
        {
         "vi": "1,5 GB",
         "en": "1.5 GB"
        }
       ],
       [
        {
         "vi": "Thẻ 64 GB chứa mấy video 4 GB",
         "en": "Videos of 4 GB on a 64 GB card"
        },
        {
         "vi": "64 : 4",
         "en": "64 : 4"
        },
        {
         "vi": "16 video",
         "en": "16 videos"
        }
       ],
       [
        {
         "vi": "1 byte ra bit",
         "en": "1 byte in bits"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "8 bit",
         "en": "8 bit"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: từ byte trở lên, các đơn vị hơn kém nhau 2¹⁰ = 1024 lần; xuống một bậc nhân 1024, lên một bậc chia 1024. Kí hiệu b là bit, B là byte.",
      "en": "Conclusion: from the byte up, units differ by 2¹⁰ = 1024; multiply by 1024 to go down a step and divide to go up. Lower-case b is a bit; capital B is a byte."
     }
    }
   ],
   "giang": [
    [
     "Each step is a factor of one thousand and twenty-four.",
     "Mỗi bậc gấp 1024 lần."
    ]
   ],
   "meo": "Năng lực số: ước lượng dung lượng trước khi lưu trữ, chia sẻ tệp."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Thông tin, dữ liệu, đơn vị lưu trữ",
    "en": "Information, data and storage units"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Xử lí thông tin bằng máy tính gồm ba bước: tiếp nhận dữ liệu, xử lí dữ liệu, đưa ra kết quả. Trong tin học, dữ liệu là thông tin đã được đưa vào máy tính để máy tính nhận biết và xử lí được.",
       "en": "Computer information processing has three steps: input, processing and output. In computing, data is information put into the computer so it can be recognised and processed."
      },
      {
       "vi": "Thông tin là ý nghĩa của dữ liệu; hai bên độc lập tương đối. Thông tin có tính toàn vẹn: thiếu dữ liệu có thể làm thông tin sai lệch.",
       "en": "Information is the meaning of data; the two are relatively independent. Information has integrity: missing data can distort it."
      },
      {
       "vi": "Byte (8 bit) là đơn vị nhỏ nhất máy tính truy cập; KB, MB, GB, TB… hơn kém nhau 1024 lần. Thiết bị số lưu trữ nhiều, xử lí nhanh, truyền đi xa với chi phí thấp.",
       "en": "A byte (8 bits) is the smallest unit a computer accesses; KB, MB, GB, TB… differ by 1024. Digital devices store a lot, process fast and send far at low cost."
      }
     ]
    }
   ],
   "giang": [
    [
     "Information is the meaning of data.",
     "Thông tin là ý nghĩa của dữ liệu."
    ]
   ],
   "lenh": [
    [
     "Say the three steps in English.",
     "Nói ba bước bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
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
    "vi": "Ví dụ: ba bước xử lí khi chấm điểm trận đấu",
    "en": "Example: three steps when scoring a match"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tiếp nhận: trọng tài bấm phần mềm ghi bàn, thẻ phạt (dữ liệu nhập từ bàn phím, màn hình cảm ứng).",
       "en": "Input: the referee taps goals and cards into an app (data entered by keyboard or touch screen)."
      },
      {
       "vi": "Xử lí: phần mềm cộng điểm, sắp xếp bảng xếp hạng.",
       "en": "Processing: the app adds up points and sorts the league table."
      },
      {
       "vi": "Đưa ra kết quả: bảng xếp hạng hiện trên màn hình (thông tin người xem hiểu được) và được lưu lại cho vòng sau.",
       "en": "Output: the table shows on screen (information people understand) and is saved for the next round."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Đầu vào và đầu ra có thể là dữ liệu hoặc thông tin: bảng xếp hạng lưu lại lại trở thành dữ liệu đầu vào cho lần xử lí sau.",
      "en": "Input and output can be data or information: the saved table becomes input data for the next round."
     }
    }
   ],
   "giang": [
    [
     "Output can become the next input.",
     "Kết quả có thể thành đầu vào lần sau."
    ]
   ],
   "meo": "Có thể cho học sinh tự nêu ví dụ ba bước khác."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Phép đổi này của AI đúng hay sai?",
    "en": "Is this AI conversion right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: ảnh chụp đội bóng dung lượng 2 MB là bao nhiêu KB? Chatbot trả lời: 2 MB = 2 × 1000 = 2000 KB.",
      "en": "Question: a 2 MB team photo is how many KB? A chatbot answers: 2 MB = 2 × 1000 = 2000 KB."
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
        "vi": "Trong bảng đơn vị lưu trữ, các đơn vị hơn kém nhau 1024 lần, nên 2 MB = 2 × 1024 = 2048 KB.",
        "en": "In the storage unit table, units differ by 1024, so 2 MB = 2 × 1024 = 2048 KB."
       },
       {
        "vi": "Đúng, 2000 KB.",
        "en": "It's right: 2000 KB."
       },
       {
        "vi": "Phải là 16 KB.",
        "en": "It should be 16 KB."
       },
       {
        "vi": "Phải là 2 KB.",
        "en": "It should be 2 KB."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu Bảng 1.1 trên trang tự học: 1 MB = 2¹⁰ KB = 1024 KB.",
       "en": "Check Table 1.1 on the self-study page: 1 MB = 2¹⁰ KB = 1024 KB."
      }
     }
    }
   ],
   "giang": [
    [
     "Check AI answers against the textbook.",
     "Đối chiếu câu trả lời của AI với SGK."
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
       "vi": "Định nghĩa nào về Byte là đúng?",
       "en": "Which definition of a byte is correct?"
      },
      "chon": [
       {
        "vi": "Là đơn vị dữ liệu 8 bit.",
        "en": "A unit of data of 8 bits."
       },
       {
        "vi": "Là một kí tự.",
        "en": "One character."
       },
       {
        "vi": "Là đơn vị đo tốc độ máy tính.",
        "en": "A unit of computer speed."
       },
       {
        "vi": "Là một dãy 8 chữ số.",
        "en": "A string of 8 digits."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Byte là đơn vị dữ liệu 8 bit, nhỏ nhất mà máy tính truy cập được.",
       "en": "A byte is an 8-bit unit, the smallest a computer accesses."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 1 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 1 practice test with solutions on Góc Lý Tin."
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
    "vi": "Thư viện video của đội",
    "en": "The team's video library"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: xem dung lượng ba video trên điện thoại, đổi tổng dung lượng ra MB và GB.",
       "en": "At home: check the sizes of three videos on your phone and convert the total to MB and GB."
      },
      {
       "vi": "Tính xem thẻ nhớ 32 GB chứa được khoảng bao nhiêu video như vậy.",
       "en": "Work out roughly how many such videos fit on a 32 GB card."
      },
      {
       "vi": "Kể ba thiết bị số trong nhà em và một thiết bị không phải thiết bị số.",
       "en": "Name three digital devices at home and one that isn't digital."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: lưu ảnh, video của đội trên mạng có lợi gì và cần chú ý gì?",
      "en": "Discuss: what are the benefits and risks of storing team photos and videos online?"
     }
    }
   ],
   "giang": [
    [
     "Know your file sizes.",
     "Biết dung lượng tệp của mình."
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
        "data",
        "dữ liệu"
       ],
       [
        "information",
        "thông tin"
       ],
       [
        "process",
        "xử lí"
       ],
       [
        "bit",
        "bit (đơn vị nhỏ nhất)"
       ],
       [
        "byte",
        "byte (8 bit)"
       ],
       [
        "kilobyte (KB)",
        "kilobyte"
       ],
       [
        "storage",
        "lưu trữ"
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
       "vi": "Nêu ba bước xử lí thông tin của máy tính.",
       "en": "Name the three steps of computer information processing."
      },
      {
       "vi": "Đổi 3 GB ra MB.",
       "en": "Convert 3 GB to MB."
      },
      {
       "vi": "Vì sao chỉ có con số 39 thì chưa biết là thông tin gì?",
       "en": "Why doesn't the number 39 alone tell us the information?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: tiếp nhận, xử lí, đưa ra kết quả. Câu 2: 3 × 1024 = 3072 MB. Câu 3: thiếu dữ liệu đi kèm (tính toàn vẹn).",
      "en": "Answer to question 1: input, processing, output. Question 2: 3 × 1024 = 3072 MB. Question 3: the supporting data is missing (integrity)."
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
      "vi": "Bài sau: vai trò của thiết bị thông minh và tin học đối với xã hội. Về nhà làm bài đổi dung lượng video và đề tự luyện.",
      "en": "Next lesson: smart devices and the role of computing in society. At home, do the video size task and the practice test."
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
