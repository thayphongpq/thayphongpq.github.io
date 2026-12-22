/* Bài giảng song ngữ – Bài 4. Bên trong máy tính – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai04.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: CPU gồm ALU và bộ điều khiển, đo bằng tần số xung (GHz) và số lõi; RAM ghi được, mất dữ liệu khi tắt máy; ROM chỉ đọc, giữ dữ liệu lâu dài, dung lượng nhỏ hơn, truy cập chậm hơn RAM; SSD nhanh hơn đĩa cứng, đĩa cứng nhanh hơn đĩa quang. AND cho 1 khi cả hai đầu vào là 1; OR cho 1 khi có ít nhất một đầu vào 1; NOT đảo giá trị.
   Bài cũ tin11-bai04 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai04-moi",
 "tomTat": "../tin-hoc/tin11-bai04.html",
 "tieuDe": {
  "vi": "Bài 4. Bên trong máy tính (khung Góc Lý Tin)",
  "en": "Lesson 4. Inside the computer (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Phiếu thông số hai máy tính; nếu có: thanh RAM, ổ cứng cũ để quan sát.",
     "en": "A spec sheet for two computers; if possible an old RAM stick and hard drive to look at."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 4 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và cách đọc thông số “three point two gigahertz, eight cores”. Lớp khá: Mức 3 – nhóm giới thiệu bằng tiếng Anh cấu hình máy tính của phòng tin. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 4 in English. New classes: Level 1 – only the word list and reading specifications aloud (“three point two gigahertz, eight cores”). Stronger classes: Level 3 – groups present the specifications of a lab computer in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 4 (SGK có sẵn thuật ngữ tiếng Anh CPU, ALU, Control Unit, register, cache, core, RAM, ROM, logic gate); phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "mainboard (motherboard)",
     "am": "/ˈmeɪnbɔːd/",
     "nghia": "bảng mạch chính",
     "cau": "All the parts inside a computer are connected to the mainboard."
    },
    {
     "tu": "central processing unit (CPU)",
     "am": "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/",
     "nghia": "bộ xử lí trung tâm",
     "cau": "The CPU carries out the instructions of computer programs."
    },
    {
     "tu": "clock speed",
     "am": "/ˈklɒk spiːd/",
     "nghia": "tần số đồng hồ xung",
     "cau": "Clock speed is measured in gigahertz (GHz)."
    },
    {
     "tu": "core",
     "am": "/kɔː(r)/",
     "nghia": "lõi (nhân) xử lí",
     "cau": "A multi-core CPU can do several jobs at the same time."
    },
    {
     "tu": "cache",
     "am": "/kæʃ/",
     "nghia": "bộ nhớ đệm",
     "cau": "The cache holds data loaded in advance from the main memory."
    },
    {
     "tu": "random access memory (RAM)",
     "am": "/ˈrændəm ˈækses ˈmeməri/",
     "nghia": "bộ nhớ truy cập ngẫu nhiên",
     "cau": "Data in RAM is lost when the computer is turned off."
    },
    {
     "tu": "logic gate",
     "am": "/ˈlɒdʒɪk ɡeɪt/",
     "nghia": "cổng lôgic",
     "cau": "AND, OR and NOT are basic logic gates."
    },
    {
     "tu": "carry",
     "am": "/ˈkæri/",
     "nghia": "số nhớ",
     "cau": "One plus one in binary gives zero and a carry of one."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chức năng thiết bị",
       "en": "Describing what a part does"
      },
      "mau": [
       "The CPU carries out programs; the ALU does arithmetic and logic operations.",
       "RAM stores data temporarily while programs are running."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc thông số",
       "en": "Reading specifications"
      },
      "mau": [
       "This CPU runs at three point two gigahertz and has eight cores.",
       "The laptop has sixteen gigabytes of RAM and a five-hundred-gigabyte SSD."
      ]
     },
     {
      "chucNang": {
       "vi": "Diễn đạt điều kiện lôgic",
       "en": "Expressing logic conditions"
      },
      "mau": [
       "x AND y is 1 only when both x and y are 1.",
       "x XOR y is 1 when x and y are different."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc thông số máy tính trong phòng tin, đọc bảng chân trị, sửa câu sai và đọc kết quả chương trình cộng nhị phân.",
     "en": "Ss speak and write English when they read the lab computer's specifications, read truth tables, correct false statements and read the output of the binary adder program."
    }
   },
   "c4": {
    "content": {
     "vi": "Thiết bị bên trong máy tính, chức năng và thông số hiệu năng; phép toán lôgic, mạch lôgic AND, OR, NOT; cộng nhị phân bằng mạch lôgic.",
     "en": "Parts inside a computer, their functions and performance measures; logic operations, AND, OR and NOT circuits; binary addition with logic circuits."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả, đọc thông số và diễn đạt điều kiện lôgic.",
     "en": "Use the frames in b) to describe parts, read specifications and express logic conditions."
    },
    "cognition": {
     "vi": "Phân loại bộ nhớ; suy luận z = x AND y, t = x XOR y từ bảng cộng; đánh giá thiết bị nào ảnh hưởng tốc độ máy.",
     "en": "Classify memory; work out z = x AND y and t = x XOR y from the addition table; judge which parts affect speed."
    },
    "culture": {
     "vi": "Chọn mua máy tính theo thông số, không theo quảng cáo; giữ gìn linh kiện, an toàn điện khi mở máy.",
     "en": "Choose a computer by its specifications, not by adverts; handle parts carefully and stay safe with electricity."
    }
   },
   "phieu": {
    "tomTat": [
     "Inside the computer, the CPU, RAM, storage and expansion cards are connected to the mainboard.",
     "The CPU has an ALU (arithmetic and logic) and a control unit; its speed is measured by clock speed (GHz); registers, cache and multiple cores make it faster.",
     "RAM is writable but loses data when the power is off; ROM is read-only and keeps data. Storage (HDD, SSD, optical discs) keeps data for a long time. Memory is measured by capacity and average access time.",
     "Logic gates AND, OR, NOT (and XOR) are the building blocks of digital devices. Adding two bits: carry z = x AND y, result t = x XOR y."
    ],
    "viDu": {
     "de": "Add the binary numbers 1001 and 1011, then check in decimal.",
     "buoc": [
      "Step 1 – From the right: 1 + 1 = 10, write 0 carry 1; 0 + 1 + 1 = 10, write 0 carry 1.",
      "Step 2 – 0 + 0 + 1 = 1, write 1; 1 + 1 = 10, write 0 carry 1; write the last carry 1.",
      "Step 3 – Result 10100. Check: 9 + 11 = 20 = 16 + 4."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which part does all arithmetic and logic operations?",
      "chon": [
       "Control unit",
       "ALU",
       "RAM",
       "ROM"
      ],
      "dung": 1,
      "dap": "B. The ALU (arithmetic and logic unit)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "cache",
        "bộ nhớ đệm"
       ],
       [
        "core",
        "lõi xử lí"
       ],
       [
        "logic gate",
        "cổng lôgic"
       ],
       [
        "carry",
        "số nhớ"
       ]
      ],
      "dap": "1 – bộ nhớ đệm; 2 – lõi xử lí; 3 – cổng lôgic; 4 – số nhớ."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Data in RAM is lost when the computer is turned off.",
        "dung": true
       },
       {
        "en": "ROM usually has a larger capacity than RAM.",
        "dung": false
       },
       {
        "en": "x OR y is 1 when at least one of x and y is 1.",
        "dung": true
       },
       {
        "en": "A hard disk is faster than an SSD.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "Work out 1010 + 101 in binary and check it in decimal.",
      "dap": "1111; 10 + 5 = 15."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the carry of a two-bit addition equals x AND y.",
      "dap": "The carry is 1 only when both x and y are 1, which is exactly the AND operation."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 4, tr.21–26."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhận diện được CPU, RAM, ROM, bộ nhớ ngoài, nêu chức năng và thông số hiệu năng.",
      "en": "Identifies the CPU, RAM, ROM and storage, with their functions and performance measures."
     },
     {
      "vi": "Nhận biết sơ đồ mạch AND, OR, NOT và lập được bảng chân trị.",
      "en": "Recognises AND, OR and NOT circuits and completes their truth tables."
     },
     {
      "vi": "Cộng được số nhị phân và giải thích vai trò của mạch lôgic trong phép cộng.",
      "en": "Adds binary numbers and explains the role of logic circuits in addition."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng thông số (GHz, GB, TB, cores).",
      "en": "Reads specifications correctly (GHz, GB, TB, cores)."
     },
     {
      "vi": "Diễn đạt được điều kiện lôgic bằng câu “… only when …”.",
      "en": "Expresses logic conditions with “… only when …”."
     }
    ],
    "exit": [
     {
      "vi": "Viết một câu tiếng Anh nêu sự khác nhau giữa RAM và ROM.",
      "en": "Write one English sentence about a difference between RAM and ROM."
     },
     {
      "vi": "Tính 110 + 11 trong hệ nhị phân.",
      "en": "Work out 110 + 11 in binary."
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
     "vi": "Trang tin-hoc/tin11-bai04.html.",
     "en": "Page tin-hoc/tin11-bai04.html."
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
     "vi": "Kiến thức: bên trong máy tính, mạch lôgic",
     "en": "Explain: inside the computer and logic circuits"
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
    "vi": "Bài 4. Bên trong máy tính",
    "en": "Lesson 4. Inside the computer"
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
      "vi": "CLB bóng đá cần chọn máy tính dựng video trận đấu → đọc trang tự học về CPU, RAM, ROM, bộ nhớ ngoài và thông số hiệu năng; mạch AND, OR, NOT → lập bảng chân lí cho luật “bàn thắng hợp lệ” → phản biện câu trả lời của AI rằng RAM giữ dữ liệu khi tắt máy",
      "en": "The football club must choose a computer for editing match video → read the self-study page on CPU, RAM, ROM, storage and performance figures, and AND, OR, NOT circuits → build a truth table for a “valid goal” rule → question an AI saying RAM keeps data when the power is off"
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
     "Good morning, class. Every computer has a team inside: a CPU that plays, memory that remembers and circuits that decide yes or no. Today we open the box.",
     "Chào cả lớp. Mỗi máy tính có một đội bên trong: CPU thi đấu, bộ nhớ ghi nhớ và mạch điện quyết định đúng hay sai. Hôm nay ta mở hộp máy ra xem."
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
     "mainboard (motherboard)",
     "/ˈmeɪnbɔːd/",
     "bảng mạch chính"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai04.html. Nội dung: CPU (ALU, bộ điều khiển, đồng hồ xung GHz, lõi, thanh ghi, cache), RAM, ROM, bộ nhớ ngoài, bảng thông số, mạch AND, OR, NOT. Nếu có, mang một thanh RAM, ổ cứng cũ cho học sinh quan sát. Bài cũ (tin11-bai04) vẫn giữ để so sánh."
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
       "vi": "**Nhận diện** các bộ phận chính bên trong máy tính và chức năng của chúng.",
       "en": "**Identify** the main parts inside a computer and their functions."
      },
      {
       "vi": "**Biết** thông số đo hiệu năng: tần số, số lõi, dung lượng, thời gian truy cập; nhận biết mạch AND, OR, NOT.",
       "en": "**Know** performance figures: clock speed, cores, capacity, access time; recognise AND, OR and NOT circuits."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vai trò mạch lôgic trong tính toán nhị phân.",
       "en": "**Explain in Vietnamese and in English** the role of logic circuits in binary calculation."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm tính chất của RAM.",
       "en": "**Judge an AI answer**: spot a wrong claim about RAM."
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
         "vi": "Kiến thức song ngữ: bên trong máy tính, mạch lôgic",
         "en": "Key ideas in two languages: inside the computer and logic circuits"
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
         "vi": "Xem và hiểu thông số phần cứng của máy tính (bộ xử lí, RAM, ổ đĩa) để chọn và dùng thiết bị phù hợp.",
         "en": "Find and understand a computer's hardware specifications (processor, RAM, drives) to choose and use devices well."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết phần cứng nào giúp chạy ứng dụng AI: lõi xử lí, GPU, bộ xử lí thần kinh (NPU).",
         "en": "Know which hardware runs AI apps: processor cores, GPUs and neural processing units (NPUs)."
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
         "vi": "mainboard (motherboard)",
         "en": "mainboard (motherboard)"
        },
        {
         "vi": "/ˈmeɪnbɔːd/",
         "en": "/ˈmeɪnbɔːd/"
        },
        {
         "vi": "bảng mạch chính",
         "en": "bảng mạch chính"
        }
       ],
       [
        {
         "vi": "central processing unit (CPU)",
         "en": "central processing unit (CPU)"
        },
        {
         "vi": "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/",
         "en": "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/"
        },
        {
         "vi": "bộ xử lí trung tâm",
         "en": "bộ xử lí trung tâm"
        }
       ],
       [
        {
         "vi": "clock speed",
         "en": "clock speed"
        },
        {
         "vi": "/ˈklɒk spiːd/",
         "en": "/ˈklɒk spiːd/"
        },
        {
         "vi": "tần số đồng hồ xung",
         "en": "tần số đồng hồ xung"
        }
       ],
       [
        {
         "vi": "core",
         "en": "core"
        },
        {
         "vi": "/kɔː(r)/",
         "en": "/kɔː(r)/"
        },
        {
         "vi": "lõi (nhân) xử lí",
         "en": "lõi (nhân) xử lí"
        }
       ],
       [
        {
         "vi": "cache",
         "en": "cache"
        },
        {
         "vi": "/kæʃ/",
         "en": "/kæʃ/"
        },
        {
         "vi": "bộ nhớ đệm",
         "en": "bộ nhớ đệm"
        }
       ],
       [
        {
         "vi": "random access memory (RAM)",
         "en": "random access memory (RAM)"
        },
        {
         "vi": "/ˈrændəm ˈækses ˈmeməri/",
         "en": "/ˈrændəm ˈækses ˈmeməri/"
        },
        {
         "vi": "bộ nhớ truy cập ngẫu nhiên",
         "en": "bộ nhớ truy cập ngẫu nhiên"
        }
       ],
       [
        {
         "vi": "logic gate",
         "en": "logic gate"
        },
        {
         "vi": "/ˈlɒdʒɪk ɡeɪt/",
         "en": "/ˈlɒdʒɪk ɡeɪt/"
        },
        {
         "vi": "cổng lôgic",
         "en": "cổng lôgic"
        }
       ],
       [
        {
         "vi": "carry",
         "en": "carry"
        },
        {
         "vi": "/ˈkæri/",
         "en": "/ˈkæri/"
        },
        {
         "vi": "số nhớ",
         "en": "số nhớ"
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
     "mainboard (motherboard)",
     "/ˈmeɪnbɔːd/",
     "bảng mạch chính"
    ],
    [
     "central processing unit (CPU)",
     "/ˈsentrəl ˈprəʊsesɪŋ ˈjuːnɪt/",
     "bộ xử lí trung tâm"
    ],
    [
     "clock speed",
     "/ˈklɒk spiːd/",
     "tần số đồng hồ xung"
    ],
    [
     "core",
     "/kɔː(r)/",
     "lõi (nhân) xử lí"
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
    "vi": "Tình huống: chọn máy tính dựng video",
    "en": "Problem: choosing a video editing computer"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB phân vân giữa hai máy: Máy A CPU 4 lõi 3,0 GHz, RAM 8 GB, ổ cứng HDD 1 TB; Máy B CPU 8 lõi 3,0 GHz, RAM 16 GB, ổ SSD 512 GB. Dựng video trận đấu cần xử lí nhiều, mở tệp nhanh.",
      "en": "The club weighs two computers: A has a 4-core 3.0 GHz CPU, 8 GB RAM and a 1 TB HDD; B has an 8-core 3.0 GHz CPU, 16 GB RAM and a 512 GB SSD. Editing match video needs heavy processing and fast file access."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bộ phận nào thực hiện các phép tính số học và lôgic?",
       "en": "Which part does arithmetic and logic?"
      },
      "chon": [
       {
        "vi": "ALU trong CPU.",
        "en": "The ALU in the CPU."
       },
       {
        "vi": "ROM.",
        "en": "ROM."
       },
       {
        "vi": "Ổ cứng.",
        "en": "The hard disk."
       },
       {
        "vi": "Màn hình.",
        "en": "The monitor."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bộ điều khiển trong CPU phối hợp đồng bộ các thiết bị.",
       "en": "The control unit coordinates the devices."
      }
     }
    }
   ],
   "giang": [
    [
     "Read the specs like a team sheet.",
     "Đọc thông số như đọc danh sách đội."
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
      "vi": "Máy nào hợp hơn để dựng video trận đấu?",
      "en": "Which computer suits video editing better?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Máy A vì ổ cứng 1 TB lớn hơn.",
       "en": "A. Computer A, its 1 TB disk is bigger."
      },
      {
       "vi": "B. Máy B vì nhiều lõi hơn, RAM lớn hơn, SSD truy cập nhanh hơn.",
       "en": "B. Computer B: more cores, more RAM and a faster SSD."
      },
      {
       "vi": "C. Như nhau vì cùng 3,0 GHz.",
       "en": "C. The same, both are 3.0 GHz."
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
       "vi": "Bên trong máy tính – trang tự học Tin 11 Bài 4",
       "en": "Inside the computer – Tin 11 Lesson 4 self-study page"
      },
      "url": "../tin-hoc/tin11-bai04.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu CPU, RAM, ROM, bộ nhớ ngoài, bảng thông số hiệu năng, mạch AND, OR, NOT.",
      "ds": [
       {
        "vi": "Đọc mục 1: gọi tên các thiết bị ở Hình 4.2 và ghi chức năng.",
        "en": "Read section 1: name the devices in Figure 4.2 and their functions."
       },
       {
        "vi": "Đối chiếu bảng thông số: so sánh Máy A và Máy B theo CPU, RAM, bộ nhớ ngoài.",
        "en": "Use the specs table to compare A and B by CPU, RAM and storage."
       },
       {
        "vi": "Đọc phần mạch lôgic: lập bảng chân lí của AND, OR, NOT.",
        "en": "Read the logic circuits part: build AND, OR and NOT truth tables."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Compare figure by figure.",
     "So sánh từng thông số."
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
        "vi": "Thông số",
        "en": "Figure"
       },
       {
        "vi": "Máy A",
        "en": "A"
       },
       {
        "vi": "Máy B",
        "en": "B"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số lõi CPU",
         "en": "CPU cores"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "8",
         "en": "8"
        }
       ],
       [
        {
         "vi": "RAM",
         "en": "RAM"
        },
        {
         "vi": "8 GB",
         "en": "8 GB"
        },
        {
         "vi": "16 GB",
         "en": "16 GB"
        }
       ],
       [
        {
         "vi": "Bộ nhớ ngoài",
         "en": "Storage"
        },
        {
         "vi": "HDD 1 TB, chậm hơn",
         "en": "HDD 1 TB, slower"
        },
        {
         "vi": "SSD 512 GB, nhanh hơn",
         "en": "SSD 512 GB, faster"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Capacity isn't everything; speed matters.",
     "Dung lượng chưa phải tất cả, tốc độ cũng quan trọng."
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
    "vi": "Mạch lôgic và luật bàn thắng",
    "en": "Logic circuits and the goal rule"
   },
   "khoi": [
    {
     "p": {
      "vi": "Gọi A = 1 khi bóng qua hết vạch vôi, B = 1 khi không có lỗi việt vị. Bàn thắng hợp lệ G = A AND B.",
      "en": "Let A = 1 when the ball fully crosses the line and B = 1 when there is no offside. A valid goal is G = A AND B."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "A",
        "en": "A"
       },
       {
        "vi": "B",
        "en": "B"
       },
       {
        "vi": "G = A AND B",
        "en": "G = A AND B"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Có việt vị là NOT B. OR cho 1 khi có ít nhất một đầu vào bằng 1. Các mạch này ghép lại để CPU tính toán trên số nhị phân.",
      "en": "Offside is NOT B. OR gives 1 when at least one input is 1. Combined, these circuits let the CPU calculate in binary."
     }
    }
   ],
   "giang": [
    [
     "AND needs both; OR needs one; NOT flips.",
     "AND cần cả hai, OR cần một, NOT đảo ngược."
    ]
   ],
   "meo": "Năng lực số: hiểu cấu tạo, lựa chọn thiết bị số theo thông số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Các bộ phận chính và thông số",
    "en": "Main parts and their figures"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "CPU thực hiện chương trình: ALU tính toán số học, lôgic; bộ điều khiển phối hợp thiết bị. Thông số: tần số đồng hồ xung (GHz), số lõi; có thanh ghi và bộ nhớ đệm (cache).",
       "en": "The CPU runs programs: the ALU does arithmetic and logic; the control unit coordinates. Figures: clock speed (GHz) and cores; it has registers and cache."
      },
      {
       "vi": "Bộ nhớ trong: RAM ghi được, mất dữ liệu khi tắt máy; ROM chỉ đọc, lưu lâu dài, chương trình khởi động. Bộ nhớ ngoài (đĩa cứng, SSD, đĩa quang) lưu dữ liệu lâu dài; thông số dung lượng (GB, TB), thời gian truy cập.",
       "en": "Memory: RAM is writable and loses data at power-off; ROM is read-only, permanent, holds start-up programs. Storage (HDD, SSD, optical) keeps data long-term; figures are capacity (GB, TB) and access time."
      },
      {
       "vi": "Mạch lôgic AND, OR, NOT là các phần tử cơ bản để thực hiện tính toán nhị phân trong máy tính.",
       "en": "AND, OR and NOT circuits are the basic building blocks of binary calculation."
      }
     ]
    }
   ],
   "giang": [
    [
     "RAM forgets, ROM remembers, storage keeps.",
     "RAM quên, ROM nhớ, bộ nhớ ngoài lưu giữ."
    ]
   ],
   "lenh": [
    [
     "Say CPU, RAM and logic gate in English.",
     "Nói CPU, RAM, cổng lôgic bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "logic gate",
     "/ˈlɒdʒɪk ɡeɪt/",
     "cổng (mạch) lôgic"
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
    "vi": "Ví dụ: bảng chân lí OR cho “dừng trận”",
    "en": "Example: an OR truth table for “stop play”"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trọng tài dừng trận S khi có phạm lỗi F = 1 hoặc bóng ra ngoài O = 1: S = F OR O.",
      "en": "The referee stops play S when there's a foul F = 1 or the ball is out O = 1: S = F OR O."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "F",
        "en": "F"
       },
       {
        "vi": "O",
        "en": "O"
       },
       {
        "vi": "S",
        "en": "S"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One true input is enough for OR.",
     "OR chỉ cần một đầu vào đúng."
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
      "vi": "Câu hỏi: đang dựng video thì mất điện, video chưa lưu có còn không? Chatbot trả lời: Còn, vì RAM giữ dữ liệu cả khi tắt máy, bật lại là thấy.",
      "en": "Question: the power goes off mid-edit; is the unsaved video still there? The chatbot says: Yes, RAM keeps data when the power is off; it'll be there when you restart."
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
        "vi": "RAM chỉ lưu tạm thời, tắt máy là mất; phải lưu tệp vào bộ nhớ ngoài (ổ cứng, SSD) thường xuyên.",
        "en": "RAM is temporary and clears at power-off; save to storage (HDD, SSD) often."
       },
       {
        "vi": "Đúng, RAM luôn giữ dữ liệu.",
        "en": "It's right; RAM always keeps data."
       },
       {
        "vi": "Sai vì video lưu trong ROM.",
        "en": "Wrong because video is stored in ROM."
       },
       {
        "vi": "Sai vì CPU lưu video.",
        "en": "Wrong because the CPU stores video."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục b, bộ nhớ trong ROM và RAM, trên trang tự học.",
       "en": "Check part b, ROM and RAM, on the self-study page."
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
       "vi": "Mạch nào cho kết quả 1 chỉ khi cả hai đầu vào đều bằng 1?",
       "en": "Which circuit outputs 1 only when both inputs are 1?"
      },
      "chon": [
       {
        "vi": "AND.",
        "en": "AND."
       },
       {
        "vi": "OR.",
        "en": "OR."
       },
       {
        "vi": "NOT.",
        "en": "NOT."
       },
       {
        "vi": "Không mạch nào.",
        "en": "None."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "OR cho 1 khi có ít nhất một đầu vào bằng 1.",
       "en": "OR gives 1 if at least one input is 1."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 4 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 4 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tư vấn mua máy cho CLB",
    "en": "Advise the club on a computer"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tra thông số CPU, RAM, ổ đĩa của máy tính ở nhà hoặc phòng máy (Settings → System → About).",
       "en": "Look up the CPU, RAM and disk of a home or lab computer (Settings → System → About)."
      },
      {
       "vi": "Viết đoạn tư vấn chọn máy dựng video cho CLB, nêu ba thông số quan trọng.",
       "en": "Write advice on a video editing computer for the club with three key figures."
      },
      {
       "vi": "Lập bảng chân lí cho luật: phạt đền P = phạm lỗi AND trong vòng cấm.",
       "en": "Build a truth table for: penalty P = foul AND inside the box."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao máy có SSD khởi động nhanh hơn máy chỉ có đĩa cứng?",
      "en": "Discuss: why does a computer with an SSD start faster than one with only an HDD?"
     }
    }
   ],
   "giang": [
    [
     "Choose by the job, not just the price.",
     "Chọn theo việc, không chỉ theo giá."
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
        "mainboard (motherboard)",
        "bảng mạch chính"
       ],
       [
        "central processing unit (CPU)",
        "bộ xử lí trung tâm"
       ],
       [
        "clock speed",
        "tần số đồng hồ xung"
       ],
       [
        "core",
        "lõi (nhân) xử lí"
       ],
       [
        "cache",
        "bộ nhớ đệm"
       ],
       [
        "random access memory (RAM)",
        "bộ nhớ truy cập ngẫu nhiên"
       ],
       [
        "logic gate",
        "cổng lôgic"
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
       "vi": "CPU gồm hai bộ phận chính nào?",
       "en": "What are the CPU's two main parts?"
      },
      {
       "vi": "RAM khác ROM thế nào?",
       "en": "How does RAM differ from ROM?"
      },
      {
       "vi": "1 AND 0 bằng bao nhiêu?",
       "en": "What is 1 AND 0?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: ALU và bộ điều khiển. Câu 3: 0.",
      "en": "Answer to question 1: the ALU and control unit. Question 3: 0."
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
      "vi": "Bài sau: kết nối máy tính với các thiết bị số. Về nhà tra thông số máy tính và làm đề tự luyện.",
      "en": "Next lesson: connecting computers to digital devices. At home, look up a computer's specs and do the practice test."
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
