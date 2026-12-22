/* Bài giảng song ngữ – Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (22/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin11-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: thêm, xoá, sửa gọi chung là cập nhật dữ liệu; tìm kiếm, sắp xếp, lọc, ghép theo tiêu chí là truy xuất; phân tích, thống kê, tính toán là khai thác thông tin; mã vạch và công tơ điện tử thu thập dữ liệu tự động.
   Bài cũ tin11-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin11-bai10-moi",
 "tomTat": "../tin-hoc/tin11-bai10.html",
 "tieuDe": {
  "vi": "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí (khung Góc Lý Tin)",
  "en": "Lesson 10. Storing data and using information for management (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Python; bảng điểm ví dụ trên trang tự học.",
     "en": "Computers with Python; the sample mark book on the self-study page."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ và một phần Worksheet 10 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và ba động từ add, delete, edit. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh một hoạt động quản lí trong trường và dữ liệu cần lưu. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk and part of Worksheet 10 in English. New classes: Level 1 – only the word list and the verbs add, delete, edit. Stronger classes: Level 3 – groups present a school management task and the data it needs in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 11 Bài 10; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "data",
     "am": "/ˈdeɪtə/",
     "nghia": "dữ liệu",
     "cau": "The school stores data about every student."
    },
    {
     "tu": "store",
     "am": "/stɔː(r)/",
     "nghia": "lưu trữ",
     "cau": "Teachers store marks in a mark book."
    },
    {
     "tu": "update",
     "am": "/ˌʌpˈdeɪt/",
     "nghia": "cập nhật",
     "cau": "We update the data when a new student joins."
    },
    {
     "tu": "retrieve",
     "am": "/rɪˈtriːv/",
     "nghia": "truy xuất",
     "cau": "Retrieve the list of students with marks of 8 or more."
    },
    {
     "tu": "sort",
     "am": "/sɔːt/",
     "nghia": "sắp xếp",
     "cau": "Sort the list from the highest mark to the lowest."
    },
    {
     "tu": "barcode",
     "am": "/ˈbɑːkəʊd/",
     "nghia": "mã vạch",
     "cau": "The cashier scans the barcode on each item."
    },
    {
     "tu": "smart meter",
     "am": "/smɑːt ˈmiːtə(r)/",
     "nghia": "công tơ điện tử",
     "cau": "A smart meter sends data to the power company."
    },
    {
     "tu": "data science",
     "am": "/ˈdeɪtə ˈsaɪəns/",
     "nghia": "khoa học dữ liệu",
     "cau": "Data science studies how to get information from data."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả việc cập nhật",
       "en": "Describing updates"
      },
      "mau": [
       "We added a new mark for Duyen.",
       "We deleted the wrong mark and edited the name."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu yêu cầu truy xuất",
       "en": "Making a retrieval request"
      },
      "mau": [
       "Show me all students whose final mark is 7 or more.",
       "Sort the list by semester mark, from high to low."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lợi ích",
       "en": "Explaining benefits"
      },
      "mau": [
       "Barcodes save time because the cashier does not type data.",
       "Smart meters help the company find areas with power cuts."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi chạy chương trình cập nhật, truy xuất bảng điểm, kiểm tra mã vạch và khi trình bày một bài toán quản lí trong trường.",
     "en": "Ss use English when they run programs that update and retrieve marks, check a barcode, and present a school management problem."
    }
   },
   "c4": {
    "content": {
     "vi": "Lưu trữ dữ liệu; cập nhật (thêm, xoá, sửa); truy xuất (tìm kiếm, sắp xếp, lọc, ghép); khai thác thông tin (thống kê, phân tích); thu thập dữ liệu tự động (mã vạch, công tơ điện tử).",
     "en": "Storing data; updating (add, delete, edit); retrieving (search, sort, filter, combine); using information (statistics, analysis); automatic data collection (barcodes, smart meters)."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả việc cập nhật, nêu yêu cầu truy xuất, giải thích lợi ích.",
     "en": "Use the frames in b) to describe updates, make retrieval requests and explain benefits."
    },
    "cognition": {
     "vi": "Phân biệt cập nhật, truy xuất, khai thác; tính tỉ lệ thống kê; đánh giá lợi ích của thu thập tự động.",
     "en": "Tell updating, retrieving and using information apart; calculate percentages; judge the benefits of automatic collection."
    },
    "culture": {
     "vi": "Dữ liệu điểm, hồ sơ là thông tin cá nhân cần bảo mật; tác phong làm việc chính xác, trung thực với dữ liệu.",
     "en": "Marks and records are personal data to keep private; work with data accurately and honestly."
    }
   },
   "phieu": {
    "tomTat": [
     "Management problems are everywhere: schools, hospitals, banks, shops. They all need to store data.",
     "Updating data means adding, deleting and editing data. Data must be updated often so that it stays complete and correct.",
     "Retrieving data means searching, sorting, filtering or combining data. Using information means analysing and calculating statistics from data.",
     "Automatic data collection (barcodes, smart meters, IoT) saves work and gives large amounts of data for better decisions."
    ],
    "viDu": {
     "de": "Class 11A has 40 students. 8 are Very good, 16 Good, 16 Pass and 0 Not yet passed in Maths. What percentage is Very good?",
     "buoc": [
      "Step 1 – Check the total: 8 + 16 + 16 + 0 = 40.",
      "Step 2 – Percentage = number : total = 8 : 40 = 0.2.",
      "Step 3 – 0.2 = 20%."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which job is UPDATING data?",
      "chon": [
       "Sorting marks from high to low",
       "Fixing a student's name",
       "Counting Good students",
       "Listing marks of 8 or more"
      ],
      "dung": 1,
      "dap": "B. Fixing a student's name (editing)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "update",
        "cập nhật"
       ],
       [
        "retrieve",
        "truy xuất"
       ],
       [
        "barcode",
        "mã vạch"
       ],
       [
        "smart meter",
        "công tơ điện tử"
       ]
      ],
      "dap": "1 – cập nhật; 2 – truy xuất; 3 – mã vạch; 4 – công tơ điện tử."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Sorting a list is a kind of data retrieval.",
        "dung": true
       },
       {
        "en": "Data only needs to be stored once and never changed.",
        "dung": false
       },
       {
        "en": "A barcode reader saves the cashier from typing data.",
        "dung": true
       },
       {
        "en": "The biggest benefit of smart meters is printing bills faster.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "In a class of 40, 16 students are Good. What percentage is that?",
      "dap": "16 : 40 = 0.4 = 40%."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why data must be updated often.",
      "dap": "New data appears all the time and mistakes must be fixed, so the information we get from the data stays correct."
     }
    ],
    "nguon": "SGK Tin học 11 (Tin học ứng dụng), Bài 10."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được sự cần thiết của lưu trữ dữ liệu cho bài toán quản lí.",
      "en": "Explains why management problems need stored data."
     },
     {
      "vi": "Phân biệt được cập nhật, truy xuất dữ liệu và khai thác thông tin, cho ví dụ.",
      "en": "Tells updating, retrieving and using information apart, with examples."
     },
     {
      "vi": "Nêu được lợi ích của thu thập dữ liệu tự động qua ví dụ siêu thị, ngành điện.",
      "en": "States the benefits of automatic collection with the supermarket and power examples."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng add, delete, edit, sort, retrieve.",
      "en": "Uses add, delete, edit, sort and retrieve correctly."
     },
     {
      "vi": "Giải thích lợi ích với because / so.",
      "en": "Explains benefits with because / so."
     }
    ],
    "exit": [
     {
      "vi": "Viết ba việc cập nhật dữ liệu bằng tiếng Anh.",
      "en": "Write the three kinds of data update in English."
     },
     {
      "vi": "Nêu một hoạt động quản lí trong trường và một dữ liệu cần lưu.",
      "en": "Name one school management task and one piece of data it needs."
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
     "vi": "Trang tin-hoc/tin11-bai10.html.",
     "en": "Page tin-hoc/tin11-bai10.html."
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
     "vi": "Kiến thức: lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí",
     "en": "Explain: storing data and using information for management"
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
    "vi": "Chủ đề 4. Giới thiệu các hệ cơ sở dữ liệu",
    "en": "Topic 4. Introduction to database systems"
   },
   "tieu": {
    "vi": "Bài 10. Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí",
    "en": "Lesson 10. Storing data and using information for management"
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
      "vi": "CLB bóng đá cần quản lí điểm thể lực của cầu thủ cả mùa → làm theo trang tự học: sổ điểm môn học, cập nhật bằng Python (thêm, xoá, sửa), sắp xếp và lọc theo điểm học kì, mã vạch và công tơ điện tử → phân biệt cập nhật, truy xuất, khai thác → phản biện câu trả lời của AI rằng AI tự sửa được dữ liệu nhập sai",
      "en": "The football club must track players' fitness scores all season → follow the self-study page: a mark book, updating with Python (add, delete, edit), sorting and filtering by semester mark, barcodes and smart meters → tell updating, retrieving and analysing apart → question an AI saying it fixes wrong data by itself"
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
     "Good morning, class. A coach who only remembers results in his head soon forgets them. Today we see why managers store data and how they turn it into decisions.",
     "Chào cả lớp. Huấn luyện viên chỉ nhớ kết quả trong đầu thì sớm quên. Hôm nay ta tìm hiểu vì sao người quản lí phải lưu trữ dữ liệu và biến dữ liệu thành quyết định."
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
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (22/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin11-bai10.html. Bảng điểm trên trang là dữ liệu ví dụ của SGK, không dùng điểm thật của học sinh trong lớp. Công thức điểm trung bình môn học kì trên trang: (tổng điểm thường xuyên + 2 × giữa kì + 3 × cuối kì) : (số điểm thường xuyên + 5); đối chiếu quy định đánh giá hiện hành của trường trước giờ dạy. Bài cũ (tin11-bai10) vẫn giữ để so sánh."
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
       "vi": "**Giải thích** sự cần thiết của việc lưu trữ dữ liệu cho bài toán quản lí.",
       "en": "**Explain** why management problems need stored data."
      },
      {
       "vi": "**Phân biệt** cập nhật dữ liệu, truy xuất dữ liệu và khai thác thông tin.",
       "en": "**Tell apart** updating data, retrieving data and analysing information."
      },
      {
       "vi": "**Mô tả bằng tiếng Việt và tiếng Anh** ba việc này với ví dụ.",
       "en": "**Describe in Vietnamese and in English** these three jobs with examples."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện hiểu sai về chất lượng dữ liệu.",
       "en": "**Judge an AI answer**: spot a wrong idea about data quality."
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
         "vi": "Kiến thức song ngữ: lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí",
         "en": "Key ideas in two languages: storing data and using information for management"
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
         "vi": "Cập nhật, sắp xếp, lọc, thống kê dữ liệu bằng chương trình; hiểu thu thập dữ liệu tự động; giữ bí mật dữ liệu cá nhân.",
         "en": "Update, sort, filter and summarise data with programs; understand automatic data collection; keep personal data private."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Biết AI cần nhiều dữ liệu đúng để đưa ra dự báo, gợi ý; dữ liệu sai thì kết quả sai.",
         "en": "Know that AI needs lots of correct data to make forecasts and suggestions; wrong data gives wrong results."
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
         "vi": "store",
         "en": "store"
        },
        {
         "vi": "/stɔː(r)/",
         "en": "/stɔː(r)/"
        },
        {
         "vi": "lưu trữ",
         "en": "lưu trữ"
        }
       ],
       [
        {
         "vi": "update",
         "en": "update"
        },
        {
         "vi": "/ˌʌpˈdeɪt/",
         "en": "/ˌʌpˈdeɪt/"
        },
        {
         "vi": "cập nhật",
         "en": "cập nhật"
        }
       ],
       [
        {
         "vi": "retrieve",
         "en": "retrieve"
        },
        {
         "vi": "/rɪˈtriːv/",
         "en": "/rɪˈtriːv/"
        },
        {
         "vi": "truy xuất",
         "en": "truy xuất"
        }
       ],
       [
        {
         "vi": "sort",
         "en": "sort"
        },
        {
         "vi": "/sɔːt/",
         "en": "/sɔːt/"
        },
        {
         "vi": "sắp xếp",
         "en": "sắp xếp"
        }
       ],
       [
        {
         "vi": "barcode",
         "en": "barcode"
        },
        {
         "vi": "/ˈbɑːkəʊd/",
         "en": "/ˈbɑːkəʊd/"
        },
        {
         "vi": "mã vạch",
         "en": "mã vạch"
        }
       ],
       [
        {
         "vi": "smart meter",
         "en": "smart meter"
        },
        {
         "vi": "/smɑːt ˈmiːtə(r)/",
         "en": "/smɑːt ˈmiːtə(r)/"
        },
        {
         "vi": "công tơ điện tử",
         "en": "công tơ điện tử"
        }
       ],
       [
        {
         "vi": "data science",
         "en": "data science"
        },
        {
         "vi": "/ˈdeɪtə ˈsaɪəns/",
         "en": "/ˈdeɪtə ˈsaɪəns/"
        },
        {
         "vi": "khoa học dữ liệu",
         "en": "khoa học dữ liệu"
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
     "store",
     "/stɔː(r)/",
     "lưu trữ"
    ],
    [
     "update",
     "/ˌʌpˈdeɪt/",
     "cập nhật"
    ],
    [
     "retrieve",
     "/rɪˈtriːv/",
     "truy xuất"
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
    "vi": "Tình huống: sổ theo dõi thể lực của CLB",
    "en": "Problem: the club's fitness log"
   },
   "khoi": [
    {
     "p": {
      "vi": "Huấn luyện viên ghi điểm chạy bền của 25 cầu thủ trên giấy, mỗi tháng một lần. Cuối mùa cần biết ai tiến bộ nhất, ai cần tập thêm, nhưng sổ đã nhoè, thiếu trang.",
      "en": "The coach writes 25 players' endurance scores on paper each month. At the end of the season he needs to know who improved most and who needs extra work, but the book is smudged and pages are missing."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn trả lời câu hỏi cuối mùa, trước hết cần gì?",
       "en": "What is needed first to answer the end-of-season question?"
      },
      "chon": [
       {
        "vi": "Lưu trữ dữ liệu đầy đủ, chính xác suốt mùa.",
        "en": "Complete, accurate data stored all season."
       },
       {
        "vi": "Một máy in tốt.",
        "en": "A good printer."
       },
       {
        "vi": "Đội hình mạnh hơn.",
        "en": "A stronger team."
       },
       {
        "vi": "Một mạng xã hội.",
        "en": "A social network."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không có dữ liệu thì không khai thác được thông tin.",
       "en": "No data, no information."
      }
     }
    }
   ],
   "giang": [
    [
     "Good decisions need good data.",
     "Quyết định tốt cần dữ liệu tốt."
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
      "vi": "Sửa tên Dương Hồng Anh thành Dương Hoàng Anh trong bảng điểm là việc gì?",
      "en": "Fixing a student's name in the mark book is which job?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Cập nhật dữ liệu",
       "en": "A. Updating data"
      },
      {
       "vi": "B. Truy xuất dữ liệu",
       "en": "B. Retrieving data"
      },
      {
       "vi": "C. Khai thác thông tin",
       "en": "C. Analysing information"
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
       "vi": "Lưu trữ dữ liệu và khai thác thông tin phục vụ quản lí – trang tự học Tin 11 Bài 10",
       "en": "Storing data and using information for management – Tin 11 Lesson 10 self-study page"
      },
      "url": "../tin-hoc/tin11-bai10.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ, bảng tóm tắt, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "22/12/2026: đối chiếu hai chương trình Python (cập nhật; sắp xếp, lọc), bảng thống kê và bảng mã vạch, công tơ điện tử.",
      "ds": [
       {
        "vi": "Chạy chương trình cập nhật: xoá điểm 0, sửa tên, thêm một học sinh mới; ghi mỗi dòng là thêm, xoá hay sửa.",
        "en": "Run the update program: delete the 0, fix the name, add a new student; label each line as add, delete or edit."
       },
       {
        "vi": "Chạy chương trình điểm học kì: xem danh sách đã sắp xếp, nhập mốc 7 rồi 8 để lọc.",
        "en": "Run the semester program: read the sorted list, enter 7 then 8 to filter."
       },
       {
        "vi": "Đọc bảng mã vạch và công tơ điện tử; chạy chương trình kiểm tra số cuối của mã vạch.",
        "en": "Read the barcode and smart meter table; run the barcode check-digit program."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Update, retrieve, then analyse.",
     "Cập nhật, truy xuất, rồi khai thác."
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
        "vi": "Việc",
        "en": "Job"
       },
       {
        "vi": "Ví dụ trên trang",
        "en": "Example on the page"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cập nhật",
         "en": "Update"
        },
        {
         "vi": "xoá điểm 0, sửa tên, thêm học sinh",
         "en": "delete a 0, fix a name, add a student"
        }
       ],
       [
        {
         "vi": "Truy xuất",
         "en": "Retrieve"
        },
        {
         "vi": "sắp xếp từ cao xuống thấp, lọc điểm >= 7",
         "en": "sort high to low, filter marks >= 7"
        }
       ],
       [
        {
         "vi": "Khai thác",
         "en": "Analyse"
        },
        {
         "vi": "thống kê 20% Tốt, 40% Khá, 40% Đạt",
         "en": "statistics: 20% Very good, 40% Good, 40% Pass"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Data becomes information when we analyse it.",
     "Dữ liệu thành thông tin khi được khai thác."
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
    "vi": "Thu thập dữ liệu tự động",
    "en": "Collecting data automatically"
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
        "vi": "Siêu thị",
        "en": "Supermarket"
       },
       {
        "vi": "Ngành điện",
        "en": "Power company"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thiết bị",
         "en": "Device"
        },
        {
         "vi": "mã vạch và đầu đọc",
         "en": "barcodes and a reader"
        },
        {
         "vi": "công tơ điện tử",
         "en": "smart meters"
        }
       ],
       [
        {
         "vi": "Dữ liệu",
         "en": "Data"
        },
        {
         "vi": "hàng hoá, doanh thu",
         "en": "goods and sales"
        },
        {
         "vi": "điện tiêu thụ, điện áp, dòng điện",
         "en": "power used, voltage, current"
        }
       ],
       [
        {
         "vi": "Ra quyết định",
         "en": "Decisions"
        },
        {
         "vi": "báo tồn kho, hàng trên quầy",
         "en": "stock and shelf reports"
        },
        {
         "vi": "biết khu vực mất điện, quá tải",
         "en": "find outages and overloads"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết nối vạn vật (IoT) giúp nhiều hoạt động quản lí thu thập dữ liệu tự động. Dữ liệu là đối tượng của khoa học dữ liệu; AI dự báo tốt chỉ khi dữ liệu đúng.",
      "en": "The Internet of Things lets many organisations collect data automatically. Data is the subject of data science; AI predicts well only from correct data."
     }
    }
   ],
   "giang": [
    [
     "Automatic data saves time and errors.",
     "Dữ liệu tự động tiết kiệm công sức, ít sai."
    ]
   ],
   "meo": "Năng lực số: cập nhật, sắp xếp, lọc, thống kê dữ liệu; giữ bí mật dữ liệu cá nhân."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ba việc với dữ liệu quản lí",
    "en": "Three jobs with management data"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Bài toán quản lí rất phổ biến (học sinh, bệnh viện, ngân hàng, siêu thị) và đều cần lưu trữ dữ liệu.",
       "en": "Management problems are everywhere (schools, hospitals, banks, shops) and all need stored data."
      },
      {
       "vi": "Cập nhật: thêm, xoá, sửa. Truy xuất: tìm kiếm, sắp xếp, lọc, ghép. Khai thác: phân tích, thống kê, tính toán.",
       "en": "Update: add, delete, edit. Retrieve: search, sort, filter, join. Analyse: statistics and calculations."
      },
      {
       "vi": "Thu thập dữ liệu tự động (mã vạch, công tơ điện tử) giảm công sức và giúp ra quyết định nhanh.",
       "en": "Automatic collection (barcodes, smart meters) saves effort and speeds up decisions."
      }
     ]
    }
   ],
   "giang": [
    [
     "Store it, update it, use it.",
     "Lưu trữ, cập nhật, khai thác."
    ]
   ],
   "lenh": [
    [
     "Say update and retrieve in English.",
     "Nói cập nhật, truy xuất bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "retrieve",
     "/rɪˈtriːv/",
     "truy xuất"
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
    "vi": "Ví dụ: điểm học kì trên trang",
    "en": "Example: semester marks on the page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dương Hoàng Anh: (8 + 7 + 7 + 2 × 9 + 3 × 8) : (3 + 5) = 64 : 8 = 8.0.",
       "en": "Dương Hoàng Anh: (8 + 7 + 7 + 2 × 9 + 3 × 8) : (3 + 5) = 64 : 8 = 8.0."
      },
      {
       "vi": "Nguyễn Kì Duyên chỉ còn hai điểm thường xuyên sau khi xoá điểm 0: (7 + 8 + 20 + 27) : 7 ≈ 8.9, đứng đầu danh sách.",
       "en": "Nguyễn Kì Duyên has two regular marks after the 0 is deleted: (7 + 8 + 20 + 27) : 7 ≈ 8.9, top of the list."
      },
      {
       "vi": "Lọc từ 7: chỉ còn hai bạn (8.9 và 8.0).",
       "en": "Filter from 7: only two students remain (8.9 and 8.0)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Check one result by hand.",
     "Tự tính lại một kết quả để kiểm tra."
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
      "vi": "Câu hỏi: em lỡ nhập điểm 0 của một bạn thành 10 rồi nhờ AI xếp loại cả lớp, có sao không? Chatbot trả lời: Không sao, AI thông minh nên sẽ tự phát hiện điểm nhập sai và sửa lại trước khi xếp loại.",
      "en": "Question: I typed a classmate's 0 as 10, then asked AI to grade the class. Is that a problem? The chatbot says: No, AI is smart enough to spot and fix wrong marks before grading."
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
        "vi": "AI không biết điểm thật; dữ liệu sai thì kết quả sai, phải cập nhật đúng trước khi khai thác.",
        "en": "AI doesn't know the real mark; wrong data gives wrong results, so update correctly first."
       },
       {
        "vi": "Đúng, AI luôn tự sửa dữ liệu.",
        "en": "It's right; AI always fixes data."
       },
       {
        "vi": "Sai vì AI không xếp loại được.",
        "en": "Wrong because AI can't grade."
       },
       {
        "vi": "Sai vì điểm 10 không có thật.",
        "en": "Wrong because 10 isn't a real mark."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục AI và dữ liệu lớn trên trang tự học.",
       "en": "Check the AI and big data section on the self-study page."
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
       "vi": "Lập danh sách học sinh có điểm học kì từ 8 trở lên là việc gì?",
       "en": "Listing students with semester marks from 8 up is which job?"
      },
      "chon": [
       {
        "vi": "Truy xuất dữ liệu (lọc).",
        "en": "Retrieving data (filtering)."
       },
       {
        "vi": "Cập nhật dữ liệu.",
        "en": "Updating data."
       },
       {
        "vi": "Xoá dữ liệu.",
        "en": "Deleting data."
       },
       {
        "vi": "Thu thập dữ liệu tự động.",
        "en": "Collecting data automatically."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lọc theo tiêu chí là truy xuất.",
       "en": "Filtering by a criterion is retrieval."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 Tin 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 11 Lesson 10 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sổ thể lực điện tử cho CLB",
    "en": "A digital fitness log for the club"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sửa chương trình trên trang để lưu điểm chạy bền của 5 cầu thủ trong 3 tháng.",
       "en": "Adapt the page's program to store 5 players' endurance scores over 3 months."
      },
      {
       "vi": "Thêm lệnh sắp xếp theo mức tiến bộ và lọc cầu thủ cần tập thêm.",
       "en": "Add sorting by improvement and filter players who need extra work."
      },
      {
       "vi": "Viết ba câu tiếng Anh mô tả việc update, retrieve, analyse trong sổ này.",
       "en": "Write three English sentences about update, retrieve and analyse in this log."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không dán bảng điểm của bạn vào công cụ AI công cộng?",
      "en": "Discuss: why not paste classmates' marks into a public AI tool?"
     }
    }
   ],
   "giang": [
    [
     "Share your club log.",
     "Chia sẻ sổ thể lực của nhóm."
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
        "store",
        "lưu trữ"
       ],
       [
        "update",
        "cập nhật"
       ],
       [
        "retrieve",
        "truy xuất"
       ],
       [
        "sort",
        "sắp xếp"
       ],
       [
        "barcode",
        "mã vạch"
       ],
       [
        "smart meter",
        "công tơ điện tử"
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
       "vi": "Cập nhật dữ liệu gồm những việc nào?",
       "en": "What does updating data include?"
      },
      {
       "vi": "Sắp xếp, lọc thuộc việc gì?",
       "en": "Which job do sorting and filtering belong to?"
      },
      {
       "vi": "Nêu một lợi ích của công tơ điện tử.",
       "en": "Give one benefit of smart meters."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: thêm, xoá, sửa. Câu 2: truy xuất dữ liệu.",
      "en": "Answer to question 1: add, delete, edit. Question 2: retrieving data."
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
      "vi": "Bài sau: cơ sở dữ liệu. Về nhà hoàn thành sổ thể lực và làm đề tự luyện.",
      "en": "Next lesson: databases. At home, finish the fitness log and do the practice test."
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
