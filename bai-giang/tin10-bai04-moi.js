/* Bài giảng song ngữ – Bài 4. Hệ nhị phân và dữ liệu số nguyên – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai04.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: 23 = 10111₂; 90 = 1011010₂; 45 = 101101₂; 101101 + 101101 = 1011010 (= 90). Với 8 bit: 23 = 00010111; −23 mã thuận 10010111, mã bù 1 11101000, mã bù 2 11101001. Đọc số dư từ trên xuống cho 11101 = 29, sai. 1011 × 11 = 100001 (11 × 3 = 33). Các số đã kiểm bằng Python.
   Bài cũ tin10-bai04 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai04-moi",
 "tieuDe": {
  "vi": "Bài 4. Hệ nhị phân và dữ liệu số nguyên (khung Góc Lý Tin)",
  "en": "Lesson 4. The binary system and integer data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Năm tấm thẻ ghi 16, 8, 4, 2, 1 (mặt sau để trống) để học sinh lật thẻ biểu diễn số nhị phân.",
     "en": "Five cards marked 16, 8, 4, 2 and 1 (blank on the back) so students can flip them to show binary numbers."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 4 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “… in binary is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 4 in English. Beginner classes: Level 1 – only the word list and the frame “… in binary is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "binary system",
     "am": "/ˈbaɪnəri ˈsɪstəm/",
     "nghia": "hệ nhị phân",
     "cau": "The binary system uses only 0 and 1."
    },
    {
     "tu": "decimal system",
     "am": "/ˈdesɪml ˈsɪstəm/",
     "nghia": "hệ thập phân",
     "cau": "We count in the decimal system every day."
    },
    {
     "tu": "digit",
     "am": "/ˈdɪdʒɪt/",
     "nghia": "chữ số",
     "cau": "The number 101 has three digits."
    },
    {
     "tu": "remainder",
     "am": "/rɪˈmeɪndə(r)/",
     "nghia": "số dư",
     "cau": "13 divided by 2 is 6, remainder 1."
    },
    {
     "tu": "integer",
     "am": "/ˈɪntɪdʒə(r)/",
     "nghia": "số nguyên",
     "cau": "−5 and 12 are integers."
    },
    {
     "tu": "sign bit",
     "am": "/saɪn bɪt/",
     "nghia": "bit dấu",
     "cau": "The leftmost bit is the sign bit."
    },
    {
     "tu": "carry",
     "am": "/ˈkæri/",
     "nghia": "nhớ (khi cộng)",
     "cau": "1 + 1 = 0, carry 1."
    },
    {
     "tu": "two's complement",
     "am": "/tuːz ˈkɒmplɪmənt/",
     "nghia": "mã bù hai",
     "cau": "Computers store negative numbers in two's complement."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đổi cơ số",
       "en": "Converting"
      },
      "mau": [
       "Thirteen in binary is one one zero one.",
       "Divide by 2 and read the remainders from the bottom up."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả các bước",
       "en": "Describing steps"
      },
      "mau": [
       "First, encode the numbers in binary. Then, calculate. Finally, decode the result.",
       "Add from right to left."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu quy tắc",
       "en": "Stating rules"
      },
      "mau": [
       "One plus one is zero, carry one.",
       "Multiplying by 2 shifts the bits to the left."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra",
       "en": "Checking"
      },
      "mau": [
       "Let's check the answer with Python.",
       "Convert the result back to decimal to check it."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc số nhị phân, khi mô tả các bước chia cho 2 và cộng nhị phân, khi đọc kết quả ô Python và khi chơi trò chơi ôn tập.",
     "en": "Students use English when they read binary numbers, describe division by 2 and binary addition, read the Python output and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Hệ thập phân, hệ nhị phân; chuyển đổi; biểu diễn số nguyên có dấu, không dấu; cộng, nhân nhị phân; mã bù hai.",
     "en": "Decimal and binary; converting; signed and unsigned integers; binary addition and multiplication; two's complement."
    },
    "communication": {
     "vi": "Dùng mẫu câu đổi cơ số, mô tả bước, nêu quy tắc, kiểm tra.",
     "en": "Use frames to convert, describe steps, state rules and check."
    },
    "cognition": {
     "vi": "Thực hiện thuật toán chia liên tiếp; tính toán nhị phân; kiểm tra kết quả bằng hai cách.",
     "en": "Carry out repeated division; calculate in binary; check results in two ways."
    },
    "culture": {
     "vi": "Hiểu cách máy tính tính toán; dùng AI để hỏi giải thích nhưng tự kiểm tra lại.",
     "en": "Understand how computers calculate; ask AI for explanations but check yourself."
    }
   },
   "phieu": {
    "tomTat": [
     "The decimal system has ten digits (0–9); the binary system has two digits (0 and 1).",
     "Decimal to binary: divide by 2 again and again, then read the remainders from the bottom up. Example: 13 = 1101₂.",
     "An unsigned integer in 1 byte is from 0 to 255. A signed integer uses the leftmost bit as the sign bit.",
     "Binary rules: 0+0=0, 0+1=1, 1+1=10 (0, carry 1); 0×0=0, 0×1=0, 1×1=1.",
     "A computer encodes numbers in binary, calculates, then decodes the result. Negative numbers use two's complement."
    ],
    "viDu": {
     "de": "Add 1011₂ and 0110₂.",
     "buoc": [
      "Step 1 – Add from right to left: 1 + 0 = 1.",
      "Step 2 – 1 + 1 = 0, carry 1; then 0 + 1 + 1 = 0, carry 1; then 1 + 0 + 1 = 0, carry 1.",
      "Step 3 – Write the last carry: the sum is 10001₂ (11 + 6 = 17)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is 10 in binary?",
      "chon": [
       "1010",
       "1100",
       "1001",
       "0110"
      ],
      "dung": 0,
      "dap": "A. 1010."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "digit",
        "chữ số"
       ],
       [
        "remainder",
        "số dư"
       ],
       [
        "carry",
        "nhớ"
       ],
       [
        "integer",
        "số nguyên"
       ]
      ],
      "dap": "1 – chữ số; 2 – số dư; 3 – nhớ; 4 – số nguyên."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "1 + 1 = 10 in binary.",
        "dung": true
       },
       {
        "en": "An unsigned integer in one byte can be 300.",
        "dung": false
       },
       {
        "en": "We read the remainders from the bottom up.",
        "dung": true
       },
       {
        "en": "Binary multiplication needs a carry table.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: 25 in binary is ______; 110₂ × 11₂ = ______₂.",
      "dap": "11001; 10010."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in two English sentences how a computer calculates 5 + 3.",
      "dap": "Example: First, it encodes 5 and 3 in binary as 101 and 011. Then it adds them to get 1000 and decodes the result as 8."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 4 (Hệ nhị phân và dữ liệu số nguyên)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Chuyển đổi được giữa hệ thập phân và hệ nhị phân.",
      "en": "Converts between decimal and binary."
     },
     {
      "vi": "Thực hiện được phép cộng, nhân hai số nhị phân.",
      "en": "Adds and multiplies binary numbers."
     },
     {
      "vi": "Biết cách biểu diễn số nguyên trong máy tính.",
      "en": "Knows how integers are represented in a computer."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng số nhị phân và từ khoá: binary, decimal, remainder, carry.",
      "en": "Reads binary numbers and the key words correctly: binary, decimal, remainder, carry."
     },
     {
      "vi": "Mô tả được các bước bằng First, Then, Finally.",
      "en": "Describes steps with First, Then, Finally."
     }
    ],
    "exit": [
     {
      "vi": "Đổi 19 sang hệ nhị phân.",
      "en": "Convert 19 to binary."
     },
     {
      "vi": "Tính 101₂ + 11₂ và viết kết quả bằng một câu tiếng Anh.",
      "en": "Calculate 101₂ + 11₂ and write the result in one English sentence."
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
     "vi": "Đặt tình huống bảng tỉ số chỉ có đèn sáng, tắt; dự đoán dãy đèn của số áo 23.",
     "en": "Set the on/off scoreboard problem; predict the light pattern for shirt 23."
    },
    "noiDung": {
     "vi": "Tình huống; thẻ lật; câu dự đoán.",
     "en": "The problem; flip cards; prediction question."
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
     "vi": "Làm Hoạt động 1, câu hỏi đổi hệ, Hoạt động 2 trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activity 1, the conversion questions and Activity 2 on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai04.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai04.html; observation table."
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
     "vi": "Cộng 45 + 45 trong hệ nhị phân, kiểm tra bằng thập phân; viết mã thuận, bù 1, bù 2 của −23.",
     "en": "Add 45 + 45 in binary and check in decimal; write −23 in sign-magnitude, ones' and two's complement."
    },
    "noiDung": {
     "vi": "Bảng cộng nhị phân, bảng mã.",
     "en": "Binary addition table, code table."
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
     "vi": "Kiến thức: hệ nhị phân và dữ liệu số nguyên",
     "en": "Explain: binary and integer data"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu hệ nhị phân, cách đổi hệ, biểu diễn số nguyên, phép cộng, nhân nhị phân song ngữ.",
     "en": "State binary, base conversion, integer representation and binary addition and multiplication in both languages."
    },
    "noiDung": {
     "vi": "Chia liên tiếp cho 2, đọc số dư từ dưới lên; 1 + 1 = 10.",
     "en": "Divide by 2 repeatedly and read the remainders bottom-up; 1 + 1 = 10."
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
     "vi": "Phản biện phép đổi 23 = 11101 do AI đọc số dư từ trên xuống.",
     "en": "Question the AI result 23 = 11101 from reading remainders top-down."
    },
    "noiDung": {
     "vi": "Phép đổi của AI, trang tự học.",
     "en": "The AI conversion and the self-study page."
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
     "vi": "Luyện tập đổi hệ, cộng nhị phân; củng cố từ vựng.",
     "en": "Practise conversions and binary addition; review vocabulary."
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
    "vi": "Bài 4. Hệ nhị phân và dữ liệu số nguyên",
    "en": "Lesson 4. The binary system and integer data"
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
      "vi": "Bảng tỉ số điện tử chỉ có đèn sáng, tắt: làm sao hiện số áo 23 và phút 90 → đổi số qua lại giữa thập phân và nhị phân trên trang tự học → cộng hai hiệp 45 + 45 trong hệ nhị phân, mã hoá số âm → phản biện phép đổi do AI đọc số dư từ trên xuống",
      "en": "An electronic scoreboard only has lights on and off: how can it show shirt 23 and minute 90 → convert numbers between decimal and binary on the self-study page → add two 45-minute halves in binary and encode negative numbers → question an AI conversion that reads the remainders top-down"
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
     "Good morning, class. Inside a computer there are only zeros and ones. So how does a scoreboard show minute ninety? Let's count in binary.",
     "Chào cả lớp. Trong máy tính chỉ có 0 và 1. Vậy bảng tỉ số hiện phút 90 bằng cách nào? Ta cùng đếm trong hệ nhị phân."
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
     "binary system",
     "/ˈbaɪnəri ˈsɪstəm/",
     "hệ nhị phân"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai04.html (Hoạt động 1 tách 19 thành luỹ thừa của 2, Hình 4.1 chia liên tiếp cho 2, bảng mã thuận, bù 1, bù 2, Hoạt động 2 và bảng cộng, nhân nhị phân, câu hỏi có đáp án). Bài cũ (tin10-bai04) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** hệ nhị phân, cách biểu diễn số nguyên không dấu và có dấu (mã thuận, bù 1, bù 2) trong máy tính.",
       "en": "**Recognise** the binary system and how unsigned and signed integers (sign-magnitude, ones' and two's complement) are stored."
      },
      {
       "vi": "**Đổi số** giữa hệ thập phân và nhị phân; cộng, nhân số nhị phân trên trang tự học.",
       "en": "**Convert numbers** between decimal and binary; add and multiply binary numbers on the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao máy tính dùng hệ nhị phân.",
       "en": "**Explain in Vietnamese and in English** why computers use binary."
      },
      {
       "vi": "**Đánh giá phép đổi do AI làm**: phát hiện đọc số dư sai chiều.",
       "en": "**Judge a conversion done by AI**: spot remainders read the wrong way."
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
         "vi": "Tình huống bảng tỉ số đèn; dự đoán",
         "en": "The light scoreboard; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đổi hệ đếm trên trang tự học",
         "en": "Convert bases on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Cộng hai hiệp trong hệ nhị phân; mã hoá số âm",
         "en": "Add two halves in binary; encode negatives"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Hệ nhị phân, số nguyên song ngữ",
         "en": "Binary and integers in two languages"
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
         "vi": "binary system",
         "en": "binary system"
        },
        {
         "vi": "/ˈbaɪnəri ˈsɪstəm/",
         "en": "/ˈbaɪnəri ˈsɪstəm/"
        },
        {
         "vi": "hệ nhị phân",
         "en": "hệ nhị phân"
        }
       ],
       [
        {
         "vi": "decimal system",
         "en": "decimal system"
        },
        {
         "vi": "/ˈdesɪml ˈsɪstəm/",
         "en": "/ˈdesɪml ˈsɪstəm/"
        },
        {
         "vi": "hệ thập phân",
         "en": "hệ thập phân"
        }
       ],
       [
        {
         "vi": "digit",
         "en": "digit"
        },
        {
         "vi": "/ˈdɪdʒɪt/",
         "en": "/ˈdɪdʒɪt/"
        },
        {
         "vi": "chữ số",
         "en": "chữ số"
        }
       ],
       [
        {
         "vi": "remainder",
         "en": "remainder"
        },
        {
         "vi": "/rɪˈmeɪndə(r)/",
         "en": "/rɪˈmeɪndə(r)/"
        },
        {
         "vi": "số dư",
         "en": "số dư"
        }
       ],
       [
        {
         "vi": "integer",
         "en": "integer"
        },
        {
         "vi": "/ˈɪntɪdʒə(r)/",
         "en": "/ˈɪntɪdʒə(r)/"
        },
        {
         "vi": "số nguyên",
         "en": "số nguyên"
        }
       ],
       [
        {
         "vi": "sign bit",
         "en": "sign bit"
        },
        {
         "vi": "/saɪn bɪt/",
         "en": "/saɪn bɪt/"
        },
        {
         "vi": "bit dấu",
         "en": "bit dấu"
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
         "vi": "nhớ (khi cộng)",
         "en": "nhớ (khi cộng)"
        }
       ],
       [
        {
         "vi": "two's complement",
         "en": "two's complement"
        },
        {
         "vi": "/tuːz ˈkɒmplɪmənt/",
         "en": "/tuːz ˈkɒmplɪmənt/"
        },
        {
         "vi": "mã bù hai",
         "en": "mã bù hai"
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
     "binary system",
     "/ˈbaɪnəri ˈsɪstəm/",
     "hệ nhị phân"
    ],
    [
     "decimal system",
     "/ˈdesɪml ˈsɪstəm/",
     "hệ thập phân"
    ],
    [
     "digit",
     "/ˈdɪdʒɪt/",
     "chữ số"
    ],
    [
     "remainder",
     "/rɪˈmeɪndə(r)/",
     "số dư"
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
    "vi": "Tình huống: bảng tỉ số chỉ có đèn",
    "en": "Problem: a scoreboard made of lights"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hãy tưởng tượng bảng tỉ số chỉ có năm bóng đèn, mỗi đèn chỉ sáng hoặc tắt; giá trị các đèn từ trái sang là 16, 8, 4, 2, 1. Muốn hiện số áo 23 thì bật những đèn nào?",
      "en": "Imagine a scoreboard with five bulbs, each on or off; from left to right they are worth 16, 8, 4, 2 and 1. Which bulbs show shirt number 23?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đèn",
        "en": "Bulb"
       },
       {
        "vi": "16",
        "en": "16"
       },
       {
        "vi": "8",
        "en": "8"
       },
       {
        "vi": "4",
        "en": "4"
       },
       {
        "vi": "2",
        "en": "2"
       },
       {
        "vi": "1",
        "en": "1"
       }
      ],
      "hang": [
       [
        {
         "vi": "Số 23",
         "en": "23"
        },
        {
         "vi": "sáng",
         "en": "on"
        },
        {
         "vi": "tắt",
         "en": "off"
        },
        {
         "vi": "sáng",
         "en": "on"
        },
        {
         "vi": "sáng",
         "en": "on"
        },
        {
         "vi": "sáng",
         "en": "on"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao máy tính dùng hệ nhị phân?",
       "en": "Why do computers use binary?"
      },
      "chon": [
       {
        "vi": "Vì mạch điện tử chỉ cần hai trạng thái (có điện, không có điện) ứng với 1 và 0.",
        "en": "Because electronic circuits need only two states (on, off) for 1 and 0."
       },
       {
        "vi": "Vì hệ nhị phân có nhiều chữ số hơn.",
        "en": "Because binary has more digits."
       },
       {
        "vi": "Vì hệ thập phân sai.",
        "en": "Because decimal is wrong."
       },
       {
        "vi": "Vì số nhị phân ngắn hơn.",
        "en": "Because binary numbers are shorter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bit 1 và 0 ứng với hai trạng thái sáng, tắt.",
       "en": "Bits 1 and 0 match the two states, on and off."
      }
     }
    }
   ],
   "giang": [
    [
     "Each bulb is one bit.",
     "Mỗi bóng đèn là một bit."
    ]
   ],
   "meo": "Phát năm thẻ 16, 8, 4, 2, 1 cho mỗi nhóm lật thử."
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
      "vi": "Với năm đèn 16, 8, 4, 2, 1 như trên, số áo 23 viết ở hệ nhị phân là gì?",
      "en": "With the five bulbs 16, 8, 4, 2, 1, what is shirt number 23 in binary?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 11101",
       "en": "A. 11101"
      },
      {
       "vi": "B. 10111",
       "en": "B. 10111"
      },
      {
       "vi": "C. 10011",
       "en": "C. 10011"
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
   "meo": "Đáp án B: 16 + 4 + 2 + 1 = 23."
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
       "vi": "Hệ nhị phân và dữ liệu số nguyên – trang tự học Tin 10 Bài 4",
       "en": "Binary and integer data – Tin 10 Lesson 4 self-study page"
      },
      "url": "../tin-hoc/tin10-bai04.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, 2, Hình 4.1, bảng mã thuận, bù 1, bù 2, bảng cộng và nhân nhị phân và câu hỏi đổi hệ trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: tách 19 thành tổng các luỹ thừa của 2; xem Hình 4.1 cách chia liên tiếp cho 2.",
        "en": "Activity 1: split 19 into powers of 2; see Figure 4.1 for repeated division by 2."
       },
       {
        "vi": "Câu hỏi mục 1: đổi 13, 155, 76 sang nhị phân và 110011, 10011011, 1001110 sang thập phân, rồi mở Đáp án.",
        "en": "Section 1 questions: convert 13, 155 and 76 to binary and 110011, 10011011 and 1001110 to decimal, then open the answer."
       },
       {
        "vi": "Hoạt động 2: chuyển 27 + 26 và 13 × 5 sang hệ nhị phân; đọc bảng cộng, nhân nhị phân.",
        "en": "Activity 2: write 27 + 26 and 13 × 5 in binary; read the binary addition and multiplication table."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the remainders from the bottom up.",
     "Đọc số dư từ dưới lên."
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
         "vi": "19",
         "en": "19"
        },
        {
         "vi": "16 + 2 + 1 = 10011₂",
         "en": "16 + 2 + 1 = 10011₂"
        }
       ],
       [
        {
         "vi": "13 · 155 · 76",
         "en": "13 · 155 · 76"
        },
        {
         "vi": "1101 · 10011011 · 1001100",
         "en": "1101 · 10011011 · 1001100"
        }
       ],
       [
        {
         "vi": "110011 · 10011011 · 1001110",
         "en": "110011 · 10011011 · 1001110"
        },
        {
         "vi": "51 · 155 · 78",
         "en": "51 · 155 · 78"
        }
       ],
       [
        {
         "vi": "27 + 26 = 53",
         "en": "27 + 26 = 53"
        },
        {
         "vi": "11011 + 11010 = 110101",
         "en": "11011 + 11010 = 110101"
        }
       ],
       [
        {
         "vi": "13 × 5 = 65",
         "en": "13 × 5 = 65"
        },
        {
         "vi": "1101 × 101 = 1000001",
         "en": "1101 × 101 = 1000001"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One plus one is one zero in binary.",
     "Trong hệ nhị phân, 1 + 1 = 10."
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
    "vi": "Hai hiệp đấu và số âm trong máy tính",
    "en": "Two halves and negative numbers"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phép tính / số",
        "en": "Sum / number"
       },
       {
        "vi": "Hệ nhị phân",
        "en": "Binary"
       },
       {
        "vi": "Kiểm tra",
        "en": "Check"
       }
      ],
      "hang": [
       [
        {
         "vi": "Một hiệp 45 phút",
         "en": "One 45-minute half"
        },
        {
         "vi": "101101",
         "en": "101101"
        },
        {
         "vi": "32 + 8 + 4 + 1 = 45",
         "en": "32 + 8 + 4 + 1 = 45"
        }
       ],
       [
        {
         "vi": "Hai hiệp 45 + 45",
         "en": "Two halves 45 + 45"
        },
        {
         "vi": "101101 + 101101 = 1011010",
         "en": "101101 + 101101 = 1011010"
        },
        {
         "vi": "64 + 16 + 8 + 2 = 90",
         "en": "64 + 16 + 8 + 2 = 90"
        }
       ],
       [
        {
         "vi": "11 cầu thủ × 3 đội",
         "en": "11 players × 3 teams"
        },
        {
         "vi": "1011 × 11 = 100001",
         "en": "1011 × 11 = 100001"
        },
        {
         "vi": "32 + 1 = 33",
         "en": "32 + 1 = 33"
        }
       ],
       [
        {
         "vi": "23 (8 bit)",
         "en": "23 (8 bits)"
        },
        {
         "vi": "00010111",
         "en": "00010111"
        },
        {
         "vi": "bit dấu 0",
         "en": "sign bit 0"
        }
       ],
       [
        {
         "vi": "−23: mã thuận / bù 1 / bù 2",
         "en": "−23: sign-magnitude / ones' / two's"
        },
        {
         "vi": "10010111 / 11101000 / 11101001",
         "en": "10010111 / 11101000 / 11101001"
        },
        {
         "vi": "bit dấu 1",
         "en": "sign bit 1"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: cộng nhị phân từ phải sang, 1 + 1 ghi 0 nhớ 1; số nguyên dương lưu bằng chính dạng nhị phân, thêm bit 0 bên trái cho đủ byte; số âm có bit dấu 1.",
      "en": "Conclusion: add binary from the right, writing 0 and carrying 1 for 1 + 1; positive integers are stored as their binary form padded with 0s to fill the byte; negative numbers have sign bit 1."
     }
    }
   ],
   "giang": [
    [
     "Carry one, just like in decimal.",
     "Nhớ 1, giống như trong hệ thập phân."
    ]
   ],
   "meo": "Năng lực số: hiểu cách máy tính lưu số để giải thích lỗi tràn số sau này."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hệ nhị phân và số nguyên",
    "en": "Binary and integers"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hệ nhị phân chỉ dùng hai chữ số 0 và 1; chữ số 1 ở vị trí thứ k (đếm từ phải, bắt đầu từ 1) có giá trị 2ᵏ⁻¹. Viết cơ số làm chỉ số dưới: 19₁₀ = 10011₂.",
       "en": "Binary uses only 0 and 1; a 1 in position k (counting from the right, starting at 1) is worth 2ᵏ⁻¹. The base is written as a subscript: 19₁₀ = 10011₂."
      },
      {
       "vi": "Đổi thập phân sang nhị phân: chia liên tiếp cho 2 đến khi thương bằng 0, đọc số dư từ dưới lên. Đổi ngược: cộng các luỹ thừa của 2 ứng với chữ số 1.",
       "en": "Decimal to binary: divide by 2 until the quotient is 0 and read the remainders bottom-up. Back again: add the powers of 2 under each 1."
      },
      {
       "vi": "Số nguyên không dấu lưu dạng nhị phân trong 1 hay nhiều byte; số có dấu dùng mã thuận, mã bù 1 hoặc mã bù 2 với bit trái nhất là bit dấu. Phép cộng, nhân nhị phân theo bảng 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10; 1 × 1 = 1.",
       "en": "Unsigned integers are stored in binary in one or more bytes; signed integers use sign-magnitude, ones' or two's complement with the leftmost bit as the sign. Binary sums follow 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 and 1 × 1 = 1."
      }
     ]
    }
   ],
   "giang": [
    [
     "The leftmost bit is the sign bit.",
     "Bit trái nhất là bit dấu."
    ]
   ],
   "lenh": [
    [
     "Read this binary number aloud in English.",
     "Đọc to số nhị phân này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "binary",
     "/ˈbaɪnəri/",
     "nhị phân"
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
    "vi": "Ví dụ: đổi phút 90 sang nhị phân",
    "en": "Example: minute 90 in binary"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phép chia",
        "en": "Division"
       },
       {
        "vi": "Thương",
        "en": "Quotient"
       },
       {
        "vi": "Số dư",
        "en": "Remainder"
       }
      ],
      "hang": [
       [
        {
         "vi": "90 : 2",
         "en": "90 : 2"
        },
        {
         "vi": "45",
         "en": "45"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "45 : 2",
         "en": "45 : 2"
        },
        {
         "vi": "22",
         "en": "22"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "22 : 2",
         "en": "22 : 2"
        },
        {
         "vi": "11",
         "en": "11"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "11 : 2",
         "en": "11 : 2"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "5 : 2",
         "en": "5 : 2"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ],
       [
        {
         "vi": "2 : 2",
         "en": "2 : 2"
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
         "vi": "1 : 2",
         "en": "1 : 2"
        },
        {
         "vi": "0",
         "en": "0"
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
      "vi": "Đọc số dư từ dưới lên: 90₁₀ = 1011010₂ (7 bit), lưu trong 1 byte là 01011010.",
      "en": "Read the remainders bottom-up: 90₁₀ = 1011010₂ (7 bits), stored in one byte as 01011010."
     }
    }
   ],
   "giang": [
    [
     "Stop when the quotient is zero.",
     "Dừng khi thương bằng 0."
    ]
   ],
   "meo": "Cho học sinh kiểm tra lại bằng tổng 64 + 16 + 8 + 2."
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
      "vi": "Câu hỏi: đổi số áo 23 sang hệ nhị phân. Chatbot làm: 23 : 2 dư 1, 11 : 2 dư 1, 5 : 2 dư 1, 2 : 2 dư 0, 1 : 2 dư 1; vậy 23 = 11101₂.",
      "en": "Question: convert shirt number 23 to binary. A chatbot works: 23 : 2 r 1, 11 : 2 r 1, 5 : 2 r 1, 2 : 2 r 0, 1 : 2 r 1; so 23 = 11101₂."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kết quả sai ở đâu?",
       "en": "What is wrong with the result?"
      },
      "chon": [
       {
        "vi": "AI đọc số dư từ trên xuống; phải đọc từ dưới lên: 23 = 10111₂. Số 11101₂ bằng 29.",
        "en": "The AI read the remainders top-down; they must be read bottom-up: 23 = 10111₂. 11101₂ is 29."
       },
       {
        "vi": "Đúng, 23 = 11101₂.",
        "en": "It's right: 23 = 11101₂."
       },
       {
        "vi": "Sai vì phải chia cho 10.",
        "en": "Wrong because you divide by 10."
       },
       {
        "vi": "Sai vì 23 không đổi được sang nhị phân.",
        "en": "Wrong because 23 can't be converted."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Kiểm tra bằng cách cộng ngược: 16 + 8 + 4 + 0 + 1 = 29, không phải 23.",
       "en": "Check by adding back: 16 + 8 + 4 + 0 + 1 = 29, not 23."
      }
     }
    }
   ],
   "giang": [
    [
     "Always convert back to check.",
     "Luôn đổi ngược lại để kiểm tra."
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
       "vi": "Số nhị phân 1011010 bằng bao nhiêu trong hệ thập phân?",
       "en": "What is binary 1011010 in decimal?"
      },
      "chon": [
       {
        "vi": "90",
        "en": "90"
       },
       {
        "vi": "45",
        "en": "45"
       },
       {
        "vi": "74",
        "en": "74"
       },
       {
        "vi": "106",
        "en": "106"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "64 + 16 + 8 + 2 = 90.",
       "en": "64 + 16 + 8 + 2 = 90."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 4 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 4 practice test with solutions on Góc Lý Tin."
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
    "vi": "Bảng tỉ số nhị phân",
    "en": "A binary scoreboard"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: vẽ bảng tỉ số 8 đèn, tô đèn sáng cho số áo của em và năm sinh 2 chữ số cuối.",
       "en": "At home: draw an 8-bulb scoreboard and shade the bulbs for your shirt number and the last two digits of your birth year."
      },
      {
       "vi": "Cộng hai số áo của em và bạn trong hệ nhị phân, kiểm tra lại bằng hệ thập phân.",
       "en": "Add your shirt number and a friend's in binary and check in decimal."
      },
      {
       "vi": "Tìm số lớn nhất hiện được bằng 8 đèn.",
       "en": "Find the largest number 8 bulbs can show."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: một byte lưu được số nguyên không dấu lớn nhất là bao nhiêu? Muốn lưu số lớn hơn thì làm thế nào?",
      "en": "Discuss: what is the largest unsigned integer one byte can hold? How do you store a bigger one?"
     }
    }
   ],
   "giang": [
    [
     "Eight bits make one byte.",
     "Tám bit tạo thành một byte."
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
        "binary system",
        "hệ nhị phân"
       ],
       [
        "decimal system",
        "hệ thập phân"
       ],
       [
        "digit",
        "chữ số"
       ],
       [
        "remainder",
        "số dư"
       ],
       [
        "integer",
        "số nguyên"
       ],
       [
        "sign bit",
        "bit dấu"
       ],
       [
        "carry",
        "nhớ (khi cộng)"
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
       "vi": "Đổi 13 sang hệ nhị phân.",
       "en": "Convert 13 to binary."
      },
      {
       "vi": "Đổi 110011₂ sang hệ thập phân.",
       "en": "Convert 110011₂ to decimal."
      },
      {
       "vi": "Trong hệ nhị phân, 1 + 1 bằng bao nhiêu?",
       "en": "In binary, what is 1 + 1?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: 1101. Câu 2: 51. Câu 3: 10.",
      "en": "Answer to question 1: 1101. Question 2: 51. Question 3: 10."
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
      "vi": "Bài sau: dữ liệu lôgic. Về nhà vẽ bảng tỉ số nhị phân và làm đề tự luyện.",
      "en": "Next lesson: logical data. At home, draw the binary scoreboard and do the practice test."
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
