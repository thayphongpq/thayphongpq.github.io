/* Bài giảng song ngữ – Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai03.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: G = 71 = 01000111; O = 79 = 01001111; A = 65 = 01000001; L = 76 = 01001100; "GOAL" theo ASCII là 4 byte. Theo UTF-8: "BÓNG" 5 byte (Ó 2 byte), "ĐÁ" 4 byte, "Bóng đá" 10 byte (đã kiểm bằng Python). Tiếng Việt có 134 kí tự riêng, phần mở rộng ASCII chỉ có 128 vị trí.
   Bài cũ tin10-bai03 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai03-moi",
 "tieuDe": {
  "vi": "Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản (khung Góc Lý Tin)",
  "en": "Lesson 3. Some data types and text data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng mã ASCII in sẵn (phụ lục SGK trang 165) cho mỗi nhóm.",
     "en": "A printed ASCII table (textbook appendix, page 165) for each group."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, các ô Python và Worksheet 3 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The code of … is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 3 in English. Beginner classes: Level 1 – only the word list and the frame “The code of … is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "data type",
     "am": "/ˈdeɪtə taɪp/",
     "nghia": "kiểu dữ liệu",
     "cau": "Number, text and logic are data types."
    },
    {
     "tu": "text",
     "am": "/tekst/",
     "nghia": "văn bản",
     "cau": "Text is a sequence of characters."
    },
    {
     "tu": "character",
     "am": "/ˈkærəktə(r)/",
     "nghia": "kí tự",
     "cau": "The letter A is a character."
    },
    {
     "tu": "binary",
     "am": "/ˈbaɪnəri/",
     "nghia": "nhị phân",
     "cau": "Computers store data as binary numbers."
    },
    {
     "tu": "code table",
     "am": "/kəʊd ˈteɪbl/",
     "nghia": "bảng mã",
     "cau": "A code table gives each character a number."
    },
    {
     "tu": "ASCII",
     "am": "/ˈæski/",
     "nghia": "bảng mã ASCII",
     "cau": "ASCII uses 7 bits to encode 128 characters."
    },
    {
     "tu": "Unicode",
     "am": "/ˈjuːnikəʊd/",
     "nghia": "bảng mã Unicode",
     "cau": "Unicode can encode the letters of almost every language."
    },
    {
     "tu": "encode",
     "am": "/ɪnˈkəʊd/",
     "nghia": "mã hoá",
     "cau": "We encode a character as a bit sequence."
    },
    {
     "tu": "digitise",
     "am": "/ˈdɪdʒɪtaɪz/",
     "nghia": "số hoá",
     "cau": "We can digitise a book with a scanner."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phân loại",
       "en": "Classifying"
      },
      "mau": [
       "A citizen ID number is text, not a number.",
       "True and false are logic data."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu quy tắc",
       "en": "Stating a rule"
      },
      "mau": [
       "With n bits, we can encode 2 to the power of n characters.",
       "One ASCII character takes one byte."
      ]
     },
     {
      "chucNang": {
       "vi": "Tra cứu và đọc mã",
       "en": "Looking up and reading codes"
      },
      "mau": [
       "The code of S is 83, or 01010011 in binary.",
       "Find the row and the column of the letter."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lí do",
       "en": "Giving reasons"
      },
      "mau": [
       "We need Unicode because ASCII cannot encode Vietnamese letters with tone marks.",
       "UTF-8 is used on the web because it saves space."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi giải ô chữ, khi đọc mã kí tự tra được, khi đọc kết quả ô Python và khi chơi Ghép thẻ, Hộp quà, Đúng/Sai.",
     "en": "Students use English when they solve the crossword, read the character codes they find, read the Python output and play the matching, mystery box and true/false games."
    }
   },
   "c4": {
    "content": {
     "vi": "Các kiểu dữ liệu; biểu diễn văn bản bằng dãy bit; bảng mã ASCII, Unicode, UTF-8; số hoá văn bản.",
     "en": "Data types; representing text as bit sequences; ASCII, Unicode and UTF-8; digitising text."
    },
    "communication": {
     "vi": "Dùng mẫu câu phân loại, nêu quy tắc, đọc mã, giải thích lí do.",
     "en": "Use frames to classify, state rules, read codes and give reasons."
    },
    "cognition": {
     "vi": "Phân loại dữ liệu; tính số kí tự mã hoá được với n bit; so sánh các bảng mã.",
     "en": "Classify data; calculate how many characters n bits can encode; compare code tables."
    },
    "culture": {
     "vi": "Chuẩn chung giúp mọi ngôn ngữ, trong đó có tiếng Việt, được hiển thị đúng trên máy tính toàn cầu.",
     "en": "Shared standards let every language, Vietnamese included, show correctly on computers everywhere."
    }
   },
   "phieu": {
    "tomTat": [
     "Main data types: numbers (integers, real numbers), text, logic and multimedia (images, sound). Each type has its own operations.",
     "Text is a sequence of characters; each character is encoded as a bit sequence. With n bits we can encode 2ⁿ characters.",
     "ASCII uses 7 bits (128 characters); extended ASCII uses 8 bits (256 characters). Example: S = 83 = 01010011.",
     "Unicode can encode the characters of almost all languages. UTF-8 uses 1 to 4 bytes per character; Vietnamese letters with marks take 2 or 3 bytes.",
     "Text can be digitised by typing, by scanning with text recognition or by speech recognition."
    ],
    "viDu": {
     "de": "How many bits do we need to encode 200 different characters?",
     "buoc": [
      "Step 1 – Try 7 bits: 2⁷ = 128, which is less than 200.",
      "Step 2 – Try 8 bits: 2⁸ = 256, which is at least 200.",
      "Step 3 – Answer: we need 8 bits (one byte)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "How many characters can ASCII (7 bits) encode?",
      "chon": [
       "64",
       "128",
       "256",
       "65,536"
      ],
      "dung": 1,
      "dap": "B. 128."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "character",
        "kí tự"
       ],
       [
        "encode",
        "mã hoá"
       ],
       [
        "code table",
        "bảng mã"
       ],
       [
        "digitise",
        "số hoá"
       ]
      ],
      "dap": "1 – kí tự; 2 – mã hoá; 3 – bảng mã; 4 – số hoá."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A citizen ID number is usually stored as text.",
        "dung": true
       },
       {
        "en": "ASCII can encode all Vietnamese letters with tone marks.",
        "dung": false
       },
       {
        "en": "In UTF-8, one character always takes one byte.",
        "dung": false
       },
       {
        "en": "With 8 bits we can encode 256 characters.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The ASCII code of A is 65, so the code of C is ______; in binary it is ______.",
      "dap": "67; 01000011."
     },
     {
      "loai": "giaiThich",
      "de": "Why do we need Unicode? Answer in one or two English sentences.",
      "dap": "Example: ASCII has too few codes for languages like Vietnamese or Chinese, so we need Unicode to show all languages at the same time."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 3 (Một số kiểu dữ liệu và dữ liệu văn bản)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu và phân loại được một số kiểu dữ liệu.",
      "en": "Names and classifies some data types."
     },
     {
      "vi": "Tra được mã ASCII của kí tự và đổi sang nhị phân.",
      "en": "Looks up ASCII codes and converts them to binary."
     },
     {
      "vi": "Giải thích được vì sao cần Unicode.",
      "en": "Explains why we need Unicode."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: data type, character, encode, ASCII, Unicode.",
      "en": "Uses the key words correctly: data type, character, encode, ASCII, Unicode."
     },
     {
      "vi": "Đọc được câu “The code of … is …” và câu giải thích lí do.",
      "en": "Reads “The code of … is …” and reason sentences correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết mã nhị phân của chữ B (mã ASCII 66).",
      "en": "Write the binary code of B (ASCII code 66)."
     },
     {
      "vi": "Viết một câu tiếng Anh nói vì sao cần Unicode.",
      "en": "Write one English sentence about why we need Unicode."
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
     "vi": "Đặt tình huống thẻ cầu thủ; dự đoán số áo \"07\" nên lưu kiểu số hay kiểu văn bản.",
     "en": "Set the player card problem; predict whether shirt number \"07\" should be a number or text."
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
     "vi": "Làm Hoạt động 1, 2 và câu hỏi mã S, G, K trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activities 1 and 2 and the S, G, K code question on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai03.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai03.html; observation table."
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
     "vi": "Mã hoá chữ GOAL theo ASCII; đếm số byte UTF-8 của các từ tiếng Việt.",
     "en": "Encode GOAL in ASCII; count the UTF-8 bytes of Vietnamese words."
    },
    "noiDung": {
     "vi": "Bảng ASCII, bảng số byte UTF-8.",
     "en": "ASCII table and UTF-8 byte table."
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
     "vi": "Kiến thức: kiểu dữ liệu và dữ liệu văn bản",
     "en": "Explain: data types and text data"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu kiểu dữ liệu, ASCII 7 bit và 8 bit, Unicode, UTF-8, số hoá văn bản song ngữ.",
     "en": "State data types, 7-bit and 8-bit ASCII, Unicode, UTF-8 and text digitisation in both languages."
    },
    "noiDung": {
     "vi": "2⁷ = 128; 2⁸ = 256; UTF-8 1–4 byte.",
     "en": "2⁷ = 128; 2⁸ = 256; UTF-8 uses 1–4 bytes."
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
     "vi": "Phản biện câu trả lời AI: ASCII mở rộng có 256 kí tự nên đủ cho tiếng Việt.",
     "en": "Question the AI claim that extended ASCII has 256 characters, so it covers Vietnamese."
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
     "vi": "Luyện tập tra mã, chọn kiểu dữ liệu; củng cố từ vựng.",
     "en": "Practise looking up codes and choosing data types; review vocabulary."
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
    "vi": "Bài 3. Một số kiểu dữ liệu và dữ liệu văn bản",
    "en": "Lesson 3. Some data types and text data"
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
      "vi": "Thẻ cầu thủ có tên, số áo, ngày sinh, chiều cao, ảnh → phân loại thông tin và tra bảng mã ASCII trên trang tự học → mã hoá chữ GOAL, đếm byte UTF-8 của BÓNG, ĐÁ → phản biện câu trả lời của AI cho rằng ASCII mở rộng đủ cho tiếng Việt",
      "en": "A player card with name, shirt number, birth date, height and photo → classify the information and read the ASCII table on the self-study page → encode GOAL and count UTF-8 bytes in BÓNG and ĐÁ → question an AI claim that extended ASCII is enough for Vietnamese"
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
     "Good morning, class. A player card has a name, a number, a photo and a height. The computer stores each of them in a different way. Let's see how.",
     "Chào cả lớp. Thẻ cầu thủ có tên, số áo, ảnh và chiều cao. Máy tính lưu mỗi loại theo một cách khác nhau. Ta cùng tìm hiểu."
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
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai03.html (Hoạt động 1 thẻ căn cước, Hoạt động 2 bảng chữ cái, trích bảng mã ASCII 32–127, bảng số byte UTF-8, câu hỏi mã S, G, K có đáp án). Bài cũ (tin10-bai03) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các kiểu dữ liệu (số, văn bản, hình ảnh, âm thanh, lôgic); bảng mã ASCII, Unicode, UTF-8.",
       "en": "**Recognise** the data types (number, text, image, sound, logical); the ASCII and Unicode tables and UTF-8."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học**, tra được mã ASCII của một kí tự.",
       "en": "**Do the activities on the self-study page** and look up a character's ASCII code."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao cần Unicode cho tiếng Việt và cách số hoá văn bản.",
       "en": "**Explain in Vietnamese and in English** why Vietnamese needs Unicode and how text is digitised."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện suy luận sai về số vị trí trong ASCII mở rộng.",
       "en": "**Judge an AI answer**: spot faulty reasoning about the slots in extended ASCII."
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
         "vi": "Tình huống thẻ cầu thủ; dự đoán",
         "en": "The player card; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động phân loại thông tin, tra bảng ASCII trên trang tự học",
         "en": "Classify information and read the ASCII table on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Mã hoá GOAL, đếm byte UTF-8",
         "en": "Encode GOAL; count UTF-8 bytes"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Kiểu dữ liệu, bảng mã song ngữ",
         "en": "Data types and character sets in two languages"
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
         "vi": "data type",
         "en": "data type"
        },
        {
         "vi": "/ˈdeɪtə taɪp/",
         "en": "/ˈdeɪtə taɪp/"
        },
        {
         "vi": "kiểu dữ liệu",
         "en": "kiểu dữ liệu"
        }
       ],
       [
        {
         "vi": "text",
         "en": "text"
        },
        {
         "vi": "/tekst/",
         "en": "/tekst/"
        },
        {
         "vi": "văn bản",
         "en": "văn bản"
        }
       ],
       [
        {
         "vi": "character",
         "en": "character"
        },
        {
         "vi": "/ˈkærəktə(r)/",
         "en": "/ˈkærəktə(r)/"
        },
        {
         "vi": "kí tự",
         "en": "kí tự"
        }
       ],
       [
        {
         "vi": "binary",
         "en": "binary"
        },
        {
         "vi": "/ˈbaɪnəri/",
         "en": "/ˈbaɪnəri/"
        },
        {
         "vi": "nhị phân",
         "en": "nhị phân"
        }
       ],
       [
        {
         "vi": "code table",
         "en": "code table"
        },
        {
         "vi": "/kəʊd ˈteɪbl/",
         "en": "/kəʊd ˈteɪbl/"
        },
        {
         "vi": "bảng mã",
         "en": "bảng mã"
        }
       ],
       [
        {
         "vi": "ASCII",
         "en": "ASCII"
        },
        {
         "vi": "/ˈæski/",
         "en": "/ˈæski/"
        },
        {
         "vi": "bảng mã ASCII",
         "en": "bảng mã ASCII"
        }
       ],
       [
        {
         "vi": "Unicode",
         "en": "Unicode"
        },
        {
         "vi": "/ˈjuːnikəʊd/",
         "en": "/ˈjuːnikəʊd/"
        },
        {
         "vi": "bảng mã Unicode",
         "en": "bảng mã Unicode"
        }
       ],
       [
        {
         "vi": "encode",
         "en": "encode"
        },
        {
         "vi": "/ɪnˈkəʊd/",
         "en": "/ɪnˈkəʊd/"
        },
        {
         "vi": "mã hoá",
         "en": "mã hoá"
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
     "data type",
     "/ˈdeɪtə taɪp/",
     "kiểu dữ liệu"
    ],
    [
     "text",
     "/tekst/",
     "văn bản"
    ],
    [
     "character",
     "/ˈkærəktə(r)/",
     "kí tự"
    ],
    [
     "binary",
     "/ˈbaɪnəri/",
     "nhị phân"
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
    "vi": "Tình huống: thẻ cầu thủ",
    "en": "Problem: a player card"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thẻ cầu thủ của đội ghi: họ tên Nguyễn Văn Minh, số áo 07, ngày sinh 12/03/2010, chiều cao 1,68 m, ảnh chân dung, đã nộp lệ phí hay chưa.",
      "en": "The team's player card shows: name Nguyễn Văn Minh, shirt number 07, born 12/03/2010, height 1.68 m, a photo, and whether the fee is paid."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thông tin",
        "en": "Information"
       },
       {
        "vi": "Kiểu dữ liệu",
        "en": "Data type"
       }
      ],
      "hang": [
       [
        {
         "vi": "Họ tên",
         "en": "Name"
        },
        {
         "vi": "văn bản",
         "en": "text"
        }
       ],
       [
        {
         "vi": "Chiều cao 1,68 m",
         "en": "Height 1.68 m"
        },
        {
         "vi": "số (số thực)",
         "en": "number (real)"
        }
       ],
       [
        {
         "vi": "Ảnh chân dung",
         "en": "Photo"
        },
        {
         "vi": "hình ảnh",
         "en": "image"
        }
       ],
       [
        {
         "vi": "Đã nộp lệ phí?",
         "en": "Fee paid?"
        },
        {
         "vi": "lôgic (đúng/sai)",
         "en": "logical (true/false)"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dữ liệu kiểu văn bản cho phép làm gì?",
       "en": "What can you do with text data?"
      },
      "chon": [
       {
        "vi": "Tách, ghép, so sánh để tìm kiếm.",
        "en": "Split, join and compare it to search."
       },
       {
        "vi": "Cộng, trừ, nhân, chia.",
        "en": "Add, subtract, multiply and divide."
       },
       {
        "vi": "Phát thành âm thanh.",
        "en": "Play it as sound."
       },
       {
        "vi": "Không làm được gì.",
        "en": "Nothing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dữ liệu số thì tính toán, so sánh được; văn bản thì tách, ghép, so sánh.",
       "en": "Numbers can be calculated and compared; text can be split, joined and compared."
      }
     }
    }
   ],
   "giang": [
    [
     "Each kind of information has its own data type.",
     "Mỗi loại thông tin có kiểu dữ liệu riêng."
    ]
   ],
   "meo": "Có thể cho học sinh làm thẻ cầu thủ của chính mình."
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
      "vi": "Số áo \"07\" của Minh nên lưu kiểu số hay kiểu văn bản?",
      "en": "Should Minh's shirt number \"07\" be stored as a number or as text?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Kiểu số, vì toàn chữ số.",
       "en": "A. Number, because it is all digits."
      },
      {
       "vi": "B. Kiểu văn bản, vì chỉ dùng để nhận diện, không tính toán, và lưu kiểu số sẽ mất chữ số 0 ở đầu.",
       "en": "B. Text, because it only identifies the player, is never calculated, and as a number the leading 0 would be lost."
      },
      {
       "vi": "C. Kiểu lôgic.",
       "en": "C. Logical."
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
   "meo": "Đáp án B, giống câu hỏi số căn cước trên trang tự học."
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
       "vi": "Một số kiểu dữ liệu và dữ liệu văn bản – trang tự học Tin 10 Bài 3",
       "en": "Data types and text data – Tin 10 Lesson 3 self-study page"
      },
      "url": "../tin-hoc/tin10-bai03.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, 2, trích bảng mã ASCII, bảng số byte UTF-8 và câu hỏi mã S, G, K trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: chia thông tin trên thẻ căn cước thành nhóm văn bản, số, hình ảnh; trả lời câu hỏi số căn cước là kiểu gì.",
        "en": "Activity 1: sort the ID card information into text, number and image groups; answer what type the ID number is."
       },
       {
        "vi": "Hoạt động 2: đếm số kí tự tiếng Việt không có trong bảng chữ cái tiếng Anh rồi mở Gợi ý.",
        "en": "Activity 2: count the Vietnamese characters missing from the English alphabet, then open the hint."
       },
       {
        "vi": "Dùng trích bảng ASCII trên trang, tìm mã nhị phân và thập phân của S, G, K, so với Đáp án.",
        "en": "Use the ASCII extract on the page to find the binary and decimal codes of S, G and K, then check the answer."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the row first, then the column.",
     "Đọc hàng trước, rồi đến cột."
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
         "vi": "Số căn cước",
         "en": "ID number"
        },
        {
         "vi": "kiểu văn bản",
         "en": "text"
        }
       ],
       [
        {
         "vi": "Kí tự tiếng Việt ngoài bảng chữ cái tiếng Anh",
         "en": "Vietnamese characters outside the English alphabet"
        },
        {
         "vi": "67 chữ thường, 134 kể cả chữ hoa",
         "en": "67 lower case, 134 with capitals"
        }
       ],
       [
        {
         "vi": "S",
         "en": "S"
        },
        {
         "vi": "01010011 = 83",
         "en": "01010011 = 83"
        }
       ],
       [
        {
         "vi": "G",
         "en": "G"
        },
        {
         "vi": "01000111 = 71",
         "en": "01000111 = 71"
        }
       ],
       [
        {
         "vi": "K",
         "en": "K"
        },
        {
         "vi": "01001011 = 75",
         "en": "01001011 = 75"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Capital and small letters have different codes.",
     "Chữ hoa và chữ thường có mã khác nhau."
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
    "vi": "Mã hoá chữ trên áo và băng rôn",
    "en": "Encoding words on shirts and banners"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Kí tự / từ",
        "en": "Character / word"
       },
       {
        "vi": "Mã hoặc số byte",
        "en": "Code or bytes"
       }
      ],
      "hang": [
       [
        {
         "vi": "G",
         "en": "G"
        },
        {
         "vi": "71 = 01000111",
         "en": "71 = 01000111"
        }
       ],
       [
        {
         "vi": "O",
         "en": "O"
        },
        {
         "vi": "79 = 01001111",
         "en": "79 = 01001111"
        }
       ],
       [
        {
         "vi": "A",
         "en": "A"
        },
        {
         "vi": "65 = 01000001",
         "en": "65 = 01000001"
        }
       ],
       [
        {
         "vi": "L",
         "en": "L"
        },
        {
         "vi": "76 = 01001100",
         "en": "76 = 01001100"
        }
       ],
       [
        {
         "vi": "\"GOAL\" (ASCII)",
         "en": "\"GOAL\" (ASCII)"
        },
        {
         "vi": "4 byte",
         "en": "4 byte"
        }
       ],
       [
        {
         "vi": "\"BÓNG\" (UTF-8)",
         "en": "\"BÓNG\" (UTF-8)"
        },
        {
         "vi": "5 byte (Ó 2 byte)",
         "en": "5 bytes (Ó takes 2)"
        }
       ],
       [
        {
         "vi": "\"ĐÁ\" (UTF-8)",
         "en": "\"ĐÁ\" (UTF-8)"
        },
        {
         "vi": "4 byte",
         "en": "4 byte"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: mỗi kí tự ASCII là 1 byte; theo UTF-8, chữ không dấu 1 byte, chữ có dấu và đ, Đ 2 hoặc 3 byte. Thêm 1 bit thì số mã gấp đôi: 7 bit có 128 mã, 8 bit có 256 mã.",
      "en": "Conclusion: each ASCII character is 1 byte; in UTF-8, plain letters take 1 byte and accented letters and đ, Đ take 2 or 3. Each extra bit doubles the codes: 7 bits give 128, 8 bits give 256."
     }
    }
   ],
   "giang": [
    [
     "Accented letters need more bytes.",
     "Chữ có dấu cần nhiều byte hơn."
    ]
   ],
   "meo": "Năng lực số: chọn đúng bảng mã UTF-8 khi lưu văn bản tiếng Việt để không lỗi phông."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Kiểu dữ liệu và bảng mã",
    "en": "Data types and character sets"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biểu diễn thông tin là mã hoá thông tin thành dữ liệu nhị phân. Các kiểu dữ liệu thường gặp: văn bản, số (nguyên, thực), hình ảnh, âm thanh, lôgic.",
       "en": "Representing information means encoding it as binary data. Common types: text, numbers (integer, real), images, sound and logical values."
      },
      {
       "vi": "ASCII 7 bit có 128 kí tự, đủ cho tiếng Anh; ASCII mở rộng 8 bit có 256 kí tự, phần mở rộng chỉ 128 vị trí nên không đủ 134 kí tự riêng của tiếng Việt.",
       "en": "7-bit ASCII has 128 characters, enough for English; 8-bit extended ASCII has 256, but its extension has only 128 slots, too few for Vietnamese's 134 extra characters."
      },
      {
       "vi": "Unicode là bảng mã hợp nhất quốc tế, mã hoá hàng trăm nghìn kí tự, cho ứng dụng đa ngôn ngữ; Việt Nam dùng UTF-8, mỗi kí tự tiếng Việt 1 đến 3 byte. Số hoá văn bản bằng phần mềm soạn thảo hoặc nhận dạng tiếng nói.",
       "en": "Unicode is a unified international character set covering hundreds of thousands of characters for multilingual software; Vietnam uses UTF-8, with 1 to 3 bytes per Vietnamese character. Text is digitised with word processors or speech recognition."
      }
     ]
    }
   ],
   "giang": [
    [
     "Unicode lets one page mix many languages.",
     "Unicode cho một trang dùng nhiều ngôn ngữ."
    ]
   ],
   "lenh": [
    [
     "Say what ASCII stands for in English.",
     "Nói tên đầy đủ của ASCII bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "character set",
     "/ˈkærəktə set/",
     "bảng mã kí tự"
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
    "vi": "Ví dụ: đọc bảng mã ASCII",
    "en": "Example: reading the ASCII table"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kí tự \"A\" nằm ở hàng 0100, cột 0001: ghép lại được 01000001, tức 65.",
       "en": "\"A\" is in row 0100, column 0001: together 01000001, which is 65."
      },
      {
       "vi": "Kí tự \"a\" có mã 97 (01100001), khác \"A\"; kí tự \"0\" có mã 48, không phải số 0; dấu cách là kí tự số 32.",
       "en": "\"a\" is 97 (01100001), not the same as \"A\"; the character \"0\" is 48, not the number 0; a space is character 32."
      },
      {
       "vi": "Xâu \"Tin hoc\" có 7 kí tự (kể cả dấu cách): ASCII mở rộng 7 byte = 56 bit.",
       "en": "The string \"Tin hoc\" has 7 characters including the space: 7 bytes = 56 bits in extended ASCII."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "A space is a character too.",
     "Dấu cách cũng là một kí tự."
    ]
   ],
   "meo": "Phát bảng ASCII in sẵn cho các nhóm."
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
      "vi": "Câu hỏi: vì sao cần Unicode cho tiếng Việt? Chatbot trả lời: Thật ra không cần, vì ASCII mở rộng có tới 256 kí tự, nhiều hơn 134 kí tự riêng của tiếng Việt.",
      "en": "Question: why does Vietnamese need Unicode? A chatbot answers: It doesn't really, because extended ASCII has 256 characters, more than Vietnamese's 134 extra characters."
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
        "vi": "128 vị trí đầu đã dành cho kí tự ASCII gốc; phần mở rộng chỉ còn 128 vị trí, ít hơn 134 kí tự riêng của tiếng Việt.",
        "en": "The first 128 slots are taken by the original ASCII characters; the extension has only 128 slots, fewer than Vietnamese's 134."
       },
       {
        "vi": "Đúng, ASCII mở rộng đủ dùng.",
        "en": "It's right; extended ASCII is enough."
       },
       {
        "vi": "Sai vì ASCII chỉ có 64 kí tự.",
        "en": "Wrong because ASCII has only 64 characters."
       },
       {
        "vi": "Sai vì tiếng Việt không có kí tự riêng.",
        "en": "Wrong because Vietnamese has no extra characters."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục 2b trên trang tự học: phần mở rộng ASCII chỉ có 128 vị trí.",
       "en": "Check section 2b on the self-study page: the ASCII extension has only 128 slots."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the numbers behind an AI answer.",
     "Kiểm tra các con số trong câu trả lời của AI."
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
       "vi": "Theo UTF-8, mỗi kí tự tiếng Việt được biểu diễn bằng bao nhiêu byte?",
       "en": "In UTF-8, how many bytes does each Vietnamese character take?"
      },
      "chon": [
       {
        "vi": "Từ 1 đến 3 byte",
        "en": "1 to 3 bytes"
       },
       {
        "vi": "1 byte",
        "en": "1 byte"
       },
       {
        "vi": "2 byte",
        "en": "2 bytes"
       },
       {
        "vi": "4 byte",
        "en": "4 bytes"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chữ không dấu 1 byte; chữ có dấu 2 hoặc 3 byte.",
       "en": "Plain letters 1 byte; accented letters 2 or 3 bytes."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 3 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 3 practice test with solutions on Góc Lý Tin."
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
    "vi": "Mã hoá tên đội",
    "en": "Encode the team name"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: viết mã nhị phân ASCII của tên viết tắt đội em (ví dụ FC10A).",
       "en": "At home: write the binary ASCII codes of your team's short name (e.g. FC10A)."
      },
      {
       "vi": "Lập thẻ cầu thủ của em, ghi kiểu dữ liệu cho từng thông tin.",
       "en": "Make your own player card and label each item with its data type."
      },
      {
       "vi": "Thử gõ \"Bóng đá\" trong Word bằng nhận dạng giọng nói (Dictate) nếu máy có micro.",
       "en": "Try typing \"Bóng đá\" in Word with voice dictation if your computer has a microphone."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao có lúc mở văn bản tiếng Việt thấy chữ bị lỗi thành kí hiệu lạ?",
      "en": "Discuss: why does Vietnamese text sometimes show up as strange symbols?"
     }
    }
   ],
   "giang": [
    [
     "Save Vietnamese text in UTF-8.",
     "Lưu văn bản tiếng Việt bằng UTF-8."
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
        "data type",
        "kiểu dữ liệu"
       ],
       [
        "text",
        "văn bản"
       ],
       [
        "character",
        "kí tự"
       ],
       [
        "binary",
        "nhị phân"
       ],
       [
        "code table",
        "bảng mã"
       ],
       [
        "ASCII",
        "bảng mã ASCII"
       ],
       [
        "Unicode",
        "bảng mã Unicode"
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
       "vi": "Kể năm kiểu dữ liệu thường gặp.",
       "en": "Name five common data types."
      },
      {
       "vi": "Mã thập phân của \"A\" và \"a\" là bao nhiêu?",
       "en": "What are the decimal codes of \"A\" and \"a\"?"
      },
      {
       "vi": "Vì sao cần Unicode?",
       "en": "Why do we need Unicode?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: văn bản, số, hình ảnh, âm thanh, lôgic. Câu 2: 65 và 97. Câu 3: để có một bảng mã chung cho mọi ngôn ngữ.",
      "en": "Answer to question 1: text, number, image, sound, logical. Question 2: 65 and 97. Question 3: one shared character set for every language."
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
      "vi": "Bài sau: hệ nhị phân và dữ liệu số nguyên. Về nhà mã hoá tên đội và làm đề tự luyện.",
      "en": "Next lesson: binary and integer data. At home, encode the team name and do the practice test."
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
