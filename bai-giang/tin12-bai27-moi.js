/* Bài giảng song ngữ – Bài 27. Biểu mẫu trên trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai27.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Vị trí thi đấu (chọn một): Trắc nghiệm; buổi tập có thể đến (chọn nhiều): Hộp kiểm; mức độ yêu thích 1–5: Phạm vi tuyến tính; lời nhắn: Đoạn; lớp (danh sách dài): Menu thả xuống. Mã nhúng là thẻ iframe có src dạng docs.google.com/forms/d/e/…/viewform?embedded=true. Thẻ Câu trả lời → Tóm tắt cho biểu đồ tròn với câu Trắc nghiệm, biểu đồ cột với câu Hộp kiểm.
   Bài cũ tin12-bai27 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai27-moi",
 "tomTat": "../tin-hoc/tin12-bai27.html",
 "tieuDe": {
  "vi": "Bài 27. Biểu mẫu trên trang web (khung Góc Lý Tin)",
  "en": "Lesson 27. Forms on a website (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 chuẩn bị, giao diện Google Forms, tạo biểu mẫu; tiết 2 nhúng vào trang, xem thống kê (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Tài khoản Google của học sinh; trang Google Sites câu lạc bộ đã làm ở Bài 24–26.",
     "en": "Students' Google accounts; the club Google Sites site from Lessons 24–26."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu; mạng Internet để mở trang tự học Tin có ô thử mã HTML, CSS (bấm Thử mã này rồi Xem trang).",
     "en": "Computer, TV or projector; Internet for the Tin self-study page with HTML and CSS try-it cells (press Try this code, then View page)."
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
    "vi": "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Blank form, Add question, Required, Send, Responses, Link to Sheets), viết câu hỏi khảo sát bằng tiếng Anh và đọc kết quả thống kê; bảng từ (slide 4), Worksheet 27. Lớp mới làm quen: Mức 2 – giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – làm biểu mẫu hoàn toàn bằng tiếng Anh và báo cáo kết quả.",
    "en": "Level 3: Ss read command names in English (Blank form, Add question, Required, Send, Responses, Link to Sheets), write survey questions in English and read the results; word list (slide 4), Worksheet 27. New classes: Level 2 – Vietnamese interface with English names alongside. Advanced classes: Level 4 – build the whole form in English and report the results."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 27; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "form",
     "am": "/fɔːm/",
     "nghia": "biểu mẫu",
     "cau": "Fill in the form and click Submit."
    },
    {
     "tu": "survey",
     "am": "/ˈsɜːveɪ/",
     "nghia": "khảo sát",
     "cau": "We made a survey about our website."
    },
    {
     "tu": "response",
     "am": "/rɪˈspɒns/",
     "nghia": "câu trả lời, phản hồi",
     "cau": "We got twenty responses in one day."
    },
    {
     "tu": "required",
     "am": "/rɪˈkwaɪəd/",
     "nghia": "bắt buộc",
     "cau": "The score question is required."
    },
    {
     "tu": "multiple choice",
     "am": "/ˌmʌltɪpl ˈtʃɔɪs/",
     "nghia": "trắc nghiệm (chọn một)",
     "cau": "Use multiple choice for the favourite region."
    },
    {
     "tu": "checkbox",
     "am": "/ˈtʃekbɒks/",
     "nghia": "hộp kiểm",
     "cau": "Tick every checkbox that you like."
    },
    {
     "tu": "linear scale",
     "am": "/ˈlɪniə skeɪl/",
     "nghia": "phạm vi tuyến tính (thang điểm)",
     "cau": "Rate the site on a linear scale from 1 to 5."
    },
    {
     "tu": "privacy",
     "am": "/ˈprɪvəsi/",
     "nghia": "quyền riêng tư",
     "cau": "Respect privacy: ask only what you need."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Viết câu hỏi khảo sát",
       "en": "Writing survey questions"
      },
      "mau": [
       "Which region do you like best?",
       "How would you rate our website?"
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích lựa chọn loại câu hỏi",
       "en": "Explaining a question type"
      },
      "mau": [
       "We use checkboxes because people can choose many answers.",
       "This question is required because we need it for the chart."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả",
       "en": "Reporting results"
      },
      "mau": [
       "Most people chose the Central Highlands.",
       "The average score is 4.3 out of 5."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi viết câu hỏi, giải thích loại câu hỏi và đọc biểu đồ thống kê.",
     "en": "Ss use English to write questions, explain question types and read the summary charts."
    }
   },
   "c4": {
    "content": {
     "vi": "Vai trò biểu mẫu; giao diện Google Forms; các loại câu hỏi; nhúng biểu mẫu vào Google Sites; xem thống kê phản hồi.",
     "en": "The role of forms; the Google Forms window; question types; embedding a form in Google Sites; viewing response summaries."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để viết câu hỏi, giải thích, báo cáo kết quả.",
     "en": "Use the frames in b) to write questions, explain choices and report results."
    },
    "cognition": {
     "vi": "Chọn loại câu hỏi theo kiểu câu trả lời; quyết định câu nào bắt buộc; đọc và rút kết luận từ biểu đồ.",
     "en": "Match question types to answer types; decide which questions are required; read charts and draw conclusions."
    },
    "culture": {
     "vi": "Tôn trọng quyền riêng tư người trả lời; lắng nghe ý kiến để cải thiện sản phẩm.",
     "en": "Respect respondents' privacy; listen to feedback to improve the product."
    }
   },
   "phieu": {
    "tomTat": [
     "A form on a website collects information and opinions from visitors.",
     "Before making a form, decide its purpose and the questions; ask only what you need.",
     "Google Forms has Questions, Responses and Settings tabs; choose a question type for each question and switch on Required when needed.",
     "Embed the form: in Google Sites, Insert → Forms; or Send → < > to copy the embed code. Responses are summarised as charts and can go to Google Sheets."
    ],
    "viDu": {
     "de": "Make a Website feedback form and put it on the Feedback page.",
     "buoc": [
      "Step 1 – forms.google.com → Blank form; type the title and a short description.",
      "Step 2 – Add five questions with suitable types; switch on Required for the region and the score.",
      "Step 3 – In Google Sites open the Feedback page, Insert → Forms → choose the form → Insert; resize and publish."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Visitors may choose several kinds of media. Which question type fits?",
      "chon": [
       "Multiple choice",
       "Checkboxes",
       "Short answer",
       "Linear scale"
      ],
      "dung": 1,
      "dap": "B. Checkboxes."
     },
     {
      "loai": "ghep",
      "de": "Match each question with its type.",
      "cap": [
       [
        "Your name",
        "Short answer"
       ],
       [
        "Other ideas",
        "Paragraph"
       ],
       [
        "Score from 1 to 5",
        "Linear scale"
       ],
       [
        "Province you live in (long list)",
        "Drop-down"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "After editing the form, you must insert it into the site again.",
        "dung": false
       },
       {
        "en": "Required means people must answer before they can submit.",
        "dung": true
       },
       {
        "en": "A feedback form should ask for a password.",
        "dung": false
       },
       {
        "en": "Responses can be linked to a Google Sheets table.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "20 people answered. 9 chose the Central Highlands. What percentage is that?",
      "dap": "9 / 20 × 100 = 45%."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should not make every question required.",
      "dap": "People may stop and not submit if they must answer personal or unneeded questions; only the questions you really need should be required."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 27; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được vai trò của biểu mẫu và việc cần chuẩn bị.",
      "en": "States the role of a form and what to prepare."
     },
     {
      "vi": "Tạo được biểu mẫu Google Forms với loại câu hỏi phù hợp.",
      "en": "Creates a Google form with suitable question types."
     },
     {
      "vi": "Nhúng được biểu mẫu vào trang; xem được thống kê phản hồi.",
      "en": "Embeds the form in the site; views the response summary."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Viết được câu hỏi khảo sát bằng tiếng Anh.",
      "en": "Writes survey questions in English."
     },
     {
      "vi": "Đọc được kết quả thống kê bằng tiếng Anh.",
      "en": "Reads the results aloud in English."
     }
    ],
    "exit": [
     {
      "vi": "Phân biệt Trắc nghiệm và Hộp kiểm.",
      "en": "What is the difference between multiple choice and checkboxes?"
     },
     {
      "vi": "Nêu hai cách đưa biểu mẫu vào trang Google Sites.",
      "en": "Name two ways to put a form on a Google Sites page."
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
     "vi": "Đặt tình huống phiếu đăng kí, khảo sát giờ tập trên website câu lạc bộ; dự đoán loại câu hỏi cho câu chọn nhiều buổi tập.",
     "en": "Set the club sign-up and training-time survey problem; predict the question type for picking several training days."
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
     "vi": "Tạo biểu mẫu trên Google Forms, Xem trước; thử mã nhúng iframe trong ô thử mã, đổi width, height, src.",
     "en": "Build the form in Google Forms and Preview it; try the iframe embed code in the try-it cell, changing width, height and src."
    },
    "noiDung": {
     "vi": "Google Forms; trang tin-hoc/tin12-bai27.html; bảng nhận xét.",
     "en": "Google Forms; page tin-hoc/tin12-bai27.html; observation table."
    },
    "sanPham": {
     "vi": "Biểu mẫu nháp, bảng nhận xét.",
     "en": "A draft form and an observation table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn mở trang tự học, bấm Thử mã này, sửa mã HTML, bấm Xem trang và ghi nhận xét.",
      "en": "T sets the task (slides 7–8): show how to open the self-study page, press Try this code, edit the HTML, press View page and note what changes.",
      "noi": [
       [
        "Change one line at a time.",
        "Mỗi lần chỉ sửa một dòng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm chạy mã trên máy hoặc điện thoại, ghi kết quả vào bảng.",
      "en": "Groups run the code on a computer or phone and fill in the table.",
      "noi": [
       [
        "Run the code and record the output.",
        "Chạy mã và ghi kết quả."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc kết quả; các nhóm khác so sánh.",
      "en": "One group reads its output; the others compare.",
      "noi": [
       [
        "Our output is…",
        "Kết quả của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy tắc thấy được từ kết quả chạy.",
      "en": "T points out the rule shown by the output.",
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
     "vi": "Chọn loại câu hỏi cho từng câu của phiếu; xác định câu bắt buộc; đọc biểu đồ trong thẻ Câu trả lời.",
     "en": "Choose a question type for each item; decide which are required; read the charts on the Responses tab."
    },
    "noiDung": {
     "vi": "Bảng phân tích, thẻ Câu trả lời.",
     "en": "Analysis table and Responses tab."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu so kết quả dự đoán với kết quả chạy, thử thêm bộ dữ liệu kiểm thử.",
      "en": "T sets the task (slides 9–9): ask Ss to compare predicted and actual output and try extra test data.",
      "noi": [
       [
        "Predict the output before you run it.",
        "Dự đoán kết quả trước khi chạy."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lập bảng dự đoán – kết quả, tìm trường hợp chương trình chạy sai.",
      "en": "Groups make a prediction–output table and look for cases where the program fails.",
      "noi": [
       [
        "Try another test case.",
        "Thử một bộ dữ liệu khác."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày bảng và giải thích chỗ khác nhau.",
      "en": "Groups present the table and explain any differences.",
      "noi": [
       [
        "The output matches our prediction.",
        "Kết quả khớp với dự đoán."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm thử với nhiều bộ dữ liệu, kể cả trường hợp đặc biệt.",
      "en": "T concludes: test with many inputs, including special cases.sult holds within the uncertainty.",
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
     "vi": "Kiến thức: biểu mẫu trên trang web",
     "en": "Explain: forms on a website"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các bước tạo, nhúng biểu mẫu và xem phản hồi song ngữ; đọc mã nhúng.",
     "en": "State the steps to build, embed and review a form in both languages; read the embed code."
    },
    "noiDung": {
     "vi": "Google Forms: tiêu đề, mô tả, loại câu hỏi, Bắt buộc, Xem trước, Gửi → < >; Google Sites: Chèn → Biểu mẫu hoặc Nhúng mã.",
     "en": "Google Forms: title, description, question type, Required, Preview, Send → < >; Google Sites: Insert → Forms or Embed code."
    },
    "sanPham": {
     "vi": "Vở ghi, mã nhúng.",
     "en": "Notes and the embed code."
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
        "Read the code line by line.",
        "Đọc mã từng dòng."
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
     "vi": "Phản biện gợi ý AI dùng Hộp kiểm cho câu chọn đúng một vị trí thi đấu.",
     "en": "Question AI advice to use Checkboxes for a pick-one playing-position item."
    },
    "noiDung": {
     "vi": "Gợi ý của AI, Google Forms.",
     "en": "The AI advice and Google Forms."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, loại câu hỏi đúng.",
     "en": "The error named and the right type."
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
      "vi": "Nhóm tìm lỗi, chạy thử mã của AI trên trang để kiểm chứng, viết câu lệnh mới cho AI.",
      "en": "Groups find the mistake, run the AI code on the site to check it and write a new prompt.",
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
      "vi": "GV chốt: AI có thể sai, luôn chạy thử và kiểm thử mã do AI viết.",
      "en": "T concludes: AI can be wrong, so always run and test code that AI writes.",
      "noi": [
       [
        "We test AI code before we use it.",
        "Ta chạy thử mã của AI trước khi dùng."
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
     "vi": "Luyện tập chọn loại câu hỏi; nhúng phiếu vào trang câu lạc bộ, thu và đọc phản hồi; củng cố từ vựng.",
     "en": "Practise choosing question types; embed the form in the club site and read the responses; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Trang có biểu mẫu, phiếu ra lớp.",
     "en": "A site with a form, exit tickets."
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
    "vi": "Chủ đề 7. Ứng dụng tin học",
    "en": "Topic 7. Computer applications"
   },
   "tieu": {
    "vi": "Bài 27. Biểu mẫu trên trang web",
    "en": "Lesson 27. Forms on a website"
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
      "vi": "Câu lạc bộ bóng đá cần phiếu đăng kí và khảo sát giờ tập trên website → tạo Google Forms, thử mã nhúng iframe trên trang tự học → chọn loại câu hỏi phù hợp, đọc thống kê → phản biện gợi ý của AI chọn sai loại câu hỏi",
      "en": "The football club needs a sign-up and training-time survey on its website → build a Google Form and try the iframe embed code on the self-study page → choose the right question types and read the summary → question an AI suggestion that picks the wrong question type"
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
     "Good morning, class. Our club website needs a sign-up form. Today we build one with Google Forms, put it on the site and read the results as charts.",
     "Chào cả lớp. Website câu lạc bộ cần phiếu đăng kí. Hôm nay ta tạo biểu mẫu bằng Google Forms, đưa lên trang web và đọc kết quả dưới dạng biểu đồ."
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
     "form",
     "/fɔːm/",
     "biểu mẫu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai27.html. Phần Google Forms và Google Sites cần tài khoản Google và mạng; nếu phòng máy không vào được, giáo viên làm mẫu trên máy chiếu. Ô thử mã chứa mã nhúng iframe với chuỗi MÃ-BIỂU-MẪU giả định nên khung hiện trang báo lỗi của Google; học sinh dán mã nhúng của biểu mẫu mình tạo, hoặc đổi src thành một trang Góc Lý Tin để thấy cách khung nội tuyến hoạt động. Bài cũ (tin12-bai27) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** vai trò của biểu mẫu trên trang web; giao diện Google Forms và các loại câu hỏi; hai cách nhúng biểu mẫu vào Google Sites.",
       "en": "**Recognise** what forms do on a website; the Google Forms screen and question types; two ways to embed a form in Google Sites."
      },
      {
       "vi": "**Tạo biểu mẫu, nhúng vào trang và xem thống kê**; thử mã nhúng iframe trên trang tự học.",
       "en": "**Build a form, embed it and view the summary**; try the iframe embed code on the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** cách chọn loại câu hỏi và đọc biểu đồ phản hồi.",
       "en": "**Explain in Vietnamese and in English** how to choose question types and read the response charts."
      },
      {
       "vi": "**Đánh giá gợi ý do AI viết**: phát hiện chọn sai loại câu hỏi.",
       "en": "**Judge suggestions written by AI**: spot a wrong question type."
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
         "vi": "Tình huống phiếu đăng kí câu lạc bộ; dự đoán",
         "en": "The club sign-up form; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Tạo biểu mẫu, thử mã nhúng trên trang tự học",
         "en": "Build a form; try the embed code on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Chọn loại câu hỏi; đọc thống kê",
         "en": "Choose question types; read the summary"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Google Forms và cách nhúng song ngữ",
         "en": "Google Forms and embedding in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa gợi ý của AI",
         "en": "Fix the AI suggestion"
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
         "vi": "Thu thập, tổng hợp dữ liệu trực tuyến; bảo vệ dữ liệu cá nhân của người trả lời.",
         "en": "Collect and summarise online data; protect respondents' personal data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Có thể nhờ AI gợi ý câu hỏi khảo sát; em chọn lọc, sửa cho rõ và tôn trọng quyền riêng tư.",
         "en": "You may ask AI to suggest survey questions; you choose, make them clear and respect privacy."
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
         "vi": "form",
         "en": "form"
        },
        {
         "vi": "/fɔːm/",
         "en": "/fɔːm/"
        },
        {
         "vi": "biểu mẫu",
         "en": "biểu mẫu"
        }
       ],
       [
        {
         "vi": "survey",
         "en": "survey"
        },
        {
         "vi": "/ˈsɜːveɪ/",
         "en": "/ˈsɜːveɪ/"
        },
        {
         "vi": "khảo sát",
         "en": "khảo sát"
        }
       ],
       [
        {
         "vi": "response",
         "en": "response"
        },
        {
         "vi": "/rɪˈspɒns/",
         "en": "/rɪˈspɒns/"
        },
        {
         "vi": "câu trả lời, phản hồi",
         "en": "câu trả lời, phản hồi"
        }
       ],
       [
        {
         "vi": "required",
         "en": "required"
        },
        {
         "vi": "/rɪˈkwaɪəd/",
         "en": "/rɪˈkwaɪəd/"
        },
        {
         "vi": "bắt buộc",
         "en": "bắt buộc"
        }
       ],
       [
        {
         "vi": "multiple choice",
         "en": "multiple choice"
        },
        {
         "vi": "/ˌmʌltɪpl ˈtʃɔɪs/",
         "en": "/ˌmʌltɪpl ˈtʃɔɪs/"
        },
        {
         "vi": "trắc nghiệm (chọn một)",
         "en": "trắc nghiệm (chọn một)"
        }
       ],
       [
        {
         "vi": "checkbox",
         "en": "checkbox"
        },
        {
         "vi": "/ˈtʃekbɒks/",
         "en": "/ˈtʃekbɒks/"
        },
        {
         "vi": "hộp kiểm",
         "en": "hộp kiểm"
        }
       ],
       [
        {
         "vi": "linear scale",
         "en": "linear scale"
        },
        {
         "vi": "/ˈlɪniə skeɪl/",
         "en": "/ˈlɪniə skeɪl/"
        },
        {
         "vi": "phạm vi tuyến tính (thang điểm)",
         "en": "phạm vi tuyến tính (thang điểm)"
        }
       ],
       [
        {
         "vi": "privacy",
         "en": "privacy"
        },
        {
         "vi": "/ˈprɪvəsi/",
         "en": "/ˈprɪvəsi/"
        },
        {
         "vi": "quyền riêng tư",
         "en": "quyền riêng tư"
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
     "form",
     "/fɔːm/",
     "biểu mẫu"
    ],
    [
     "survey",
     "/ˈsɜːveɪ/",
     "khảo sát"
    ],
    [
     "response",
     "/rɪˈspɒns/",
     "câu trả lời, phản hồi"
    ],
    [
     "required",
     "/rɪˈkwaɪəd/",
     "bắt buộc"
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
    "vi": "Tình huống: phiếu đăng kí câu lạc bộ",
    "en": "Problem: the club sign-up form"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu lạc bộ bóng đá tuyển thành viên và muốn biết buổi nào nhiều bạn tập được. Thầy cần một phiếu trên website: họ tên, lớp, vị trí thi đấu, các buổi có thể tập, mức độ yêu thích bóng đá và lời nhắn; kết quả tự tổng hợp thành biểu đồ.",
      "en": "The football club is recruiting and wants to know which sessions most students can make. The coach needs a form on the website: name, class, position, available sessions, how much they love football and a message, with results charted automatically."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cần",
        "en": "Need"
       },
       {
        "vi": "Công cụ",
        "en": "Tool"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tạo phiếu, tự tổng hợp",
         "en": "Build a form, auto-summarise"
        },
        {
         "vi": "Google Forms",
         "en": "Google Forms"
        }
       ],
       [
        {
         "vi": "Đưa phiếu lên website",
         "en": "Put it on the website"
        },
        {
         "vi": "Google Sites: Chèn → Biểu mẫu",
         "en": "Google Sites: Insert → Forms"
        }
       ],
       [
        {
         "vi": "Xử lí số liệu tiếp",
         "en": "Process the data further"
        },
        {
         "vi": "Liên kết với Google Trang tính",
         "en": "Link to Google Sheets"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Biểu mẫu trên trang web dùng để làm gì?",
       "en": "What is a form on a website for?"
      },
      "chon": [
       {
        "vi": "Thu thập thông tin, ý kiến của người xem gửi về cho chủ trang.",
        "en": "Collecting visitors' information and opinions for the site owner."
       },
       {
        "vi": "Trang trí trang web.",
        "en": "Decorating the site."
       },
       {
        "vi": "Chèn video.",
        "en": "Inserting videos."
       },
       {
        "vi": "Đổi màu nền.",
        "en": "Changing the background."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đăng kí, khảo sát, góp ý, đặt hàng, liên hệ đều dùng biểu mẫu.",
       "en": "Sign-ups, surveys, feedback, orders and contact all use forms."
      }
     }
    }
   ],
   "giang": [
    [
     "Ask only for what you really need.",
     "Chỉ hỏi những gì thật sự cần."
    ]
   ],
   "meo": "Có thể cho học sinh điền thử một Google Form mẫu của giáo viên."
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
      "vi": "Câu hỏi “Em có thể tập những buổi nào?” với bốn lựa chọn thứ Hai, thứ Ba, thứ Năm, thứ Bảy; mỗi bạn có thể đi nhiều buổi. Nên chọn loại câu hỏi nào?",
      "en": "The item “Which sessions can you attend?” has four options, Monday, Tuesday, Thursday and Saturday, and students may pick several. Which question type fits?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Trắc nghiệm.",
       "en": "A. Multiple choice."
      },
      {
       "vi": "B. Hộp kiểm.",
       "en": "B. Checkboxes."
      },
      {
       "vi": "C. Trả lời ngắn.",
       "en": "C. Short answer."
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
   "meo": "Đáp án B: Hộp kiểm cho chọn nhiều."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Tạo biểu mẫu và thử mã nhúng",
    "en": "Build a form and try the embed code"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Biểu mẫu trên trang web – trang tự học Tin 12 Bài 27 (Google Forms; ô thử mã nhúng iframe)",
       "en": "Forms on a website – Tin 12 Lesson 27 self-study page (Google Forms; iframe embed try-it cell)"
      },
      "url": "../tin-hoc/tin12-bai27.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "21/12/2026: đối chiếu các bước Google Forms, cách nhúng và khối mã iframe có nút Thử mã này.",
      "ds": [
       {
        "vi": "Trên Google Forms: tạo biểu mẫu trống “Đăng kí CLB Bóng đá”, thêm ba câu hỏi bất kì, nháy Xem trước để thử điền.",
        "en": "In Google Forms: create a blank form “Đăng kí CLB Bóng đá”, add any three questions and click Preview to try filling it in."
       },
       {
        "vi": "Ô thử mã iframe trên trang tự học: Thử mã này, khung hiện trang báo lỗi vì MÃ-BIỂU-MẪU là chuỗi giả định; đổi src thành https://thayphongpq.github.io/tin-hoc/tin12-bai27.html rồi Xem trang.",
        "en": "The iframe try-it cell on the self-study page: Try this code; the frame shows an error because MÃ-BIỂU-MẪU is a placeholder; change src to https://thayphongpq.github.io/tin-hoc/tin12-bai27.html and view the page."
       },
       {
        "vi": "Đổi height=\"900\" thành 400: khung thay đổi thế nào? Ở nhà: dán mã nhúng thật lấy từ nút Gửi → < > của biểu mẫu em tạo.",
        "en": "Change height=\"900\" to 400: how does the frame change? At home: paste the real embed code from your form's Send → < > button."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "An embedded form is just an iframe.",
     "Biểu mẫu nhúng chỉ là một khung nội tuyến."
    ]
   ],
   "lenh": [
    [
     "Predict the frame before you press View.",
     "Dự đoán khung trước khi bấm Xem."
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
        "vi": "Thao tác",
        "en": "Action"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Xem trước biểu mẫu",
         "en": "Preview the form"
        },
        {
         "vi": "thấy biểu mẫu như người trả lời",
         "en": "the form as a respondent sees it"
        }
       ],
       [
        {
         "vi": "Bật Bắt buộc",
         "en": "Turn on Required"
        },
        {
         "vi": "câu có dấu *, chưa trả lời thì không gửi được",
         "en": "the item gets a * and the form won't send without it"
        }
       ],
       [
        {
         "vi": "iframe với MÃ-BIỂU-MẪU giả định",
         "en": "iframe with the placeholder code"
        },
        {
         "vi": "trang báo lỗi của Google trong khung",
         "en": "Google's error page in the frame"
        }
       ],
       [
        {
         "vi": "iframe trỏ tới trang Góc Lý Tin",
         "en": "iframe pointing to a Góc Lý Tin page"
        },
        {
         "vi": "trang đó hiện trong khung",
         "en": "that page inside the frame"
        }
       ],
       [
        {
         "vi": "height 400",
         "en": "height 400"
        },
        {
         "vi": "khung thấp hơn, có thanh cuộn",
         "en": "a shorter frame with a scroll bar"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Required questions show a star.",
     "Câu bắt buộc có dấu sao."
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
    "vi": "Chọn loại câu hỏi cho phiếu đăng kí",
    "en": "Question types for the sign-up form"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Item"
       },
       {
        "vi": "Loại câu hỏi",
        "en": "Question type"
       },
       {
        "vi": "Bắt buộc?",
        "en": "Required?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Họ và tên",
         "en": "Full name"
        },
        {
         "vi": "Trả lời ngắn",
         "en": "Short answer"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Lớp (danh sách dài)",
         "en": "Class (long list)"
        },
        {
         "vi": "Menu thả xuống",
         "en": "Dropdown"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Vị trí thi đấu (chọn một)",
         "en": "Position (pick one)"
        },
        {
         "vi": "Trắc nghiệm",
         "en": "Multiple choice"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Buổi có thể tập (chọn nhiều)",
         "en": "Available sessions (pick several)"
        },
        {
         "vi": "Hộp kiểm",
         "en": "Checkboxes"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "Mức độ yêu thích 1–5",
         "en": "Love of football 1–5"
        },
        {
         "vi": "Phạm vi tuyến tính",
         "en": "Linear scale"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: chọn loại câu hỏi theo kiểu câu trả lời. Thẻ Câu trả lời → Tóm tắt vẽ biểu đồ tròn cho câu Trắc nghiệm, biểu đồ cột cho Hộp kiểm và thang điểm; liên kết với Trang tính để lọc, sắp xếp.",
      "en": "Conclusion: pick the type that matches the answer. The Responses tab → Summary draws a pie chart for multiple choice and bar charts for checkboxes and scales; link to Sheets to filter and sort."
     }
    }
   ],
   "giang": [
    [
     "Match the question type to the answer.",
     "Chọn loại câu hỏi theo kiểu câu trả lời."
    ]
   ],
   "meo": "Năng lực số: bảo vệ dữ liệu cá nhân của người trả lời, chỉ hỏi thông tin cần thiết."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tạo, nhúng biểu mẫu và xem phản hồi",
    "en": "Build, embed and review a form"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Google Forms (forms.google.com): biểu mẫu trống hoặc mẫu có sẵn; thẻ Câu hỏi, Câu trả lời, Cài đặt; tiêu đề, mô tả; mỗi câu chọn loại (Trả lời ngắn, Đoạn, Trắc nghiệm, Hộp kiểm, Menu thả xuống, Phạm vi tuyến tính, Lưới, Ngày, Giờ…), bật Bắt buộc khi cần; tự lưu vào Google Drive.",
       "en": "Google Forms (forms.google.com): a blank form or template; Questions, Responses and Settings tabs; title and description; each item gets a type (Short answer, Paragraph, Multiple choice, Checkboxes, Dropdown, Linear scale, Grid, Date, Time…) and Required when needed; saved to Google Drive."
      },
      {
       "vi": "Nhúng vào Google Sites: Chèn → Biểu mẫu → chọn biểu mẫu → Chèn; hoặc nút Gửi → < > lấy mã iframe rồi Chèn → Nhúng → Nhúng mã.",
       "en": "Embed in Google Sites: Insert → Forms → choose the form → Insert; or Send → < > for the iframe code, then Insert → Embed → Embed code."
      },
      {
       "vi": "Xem phản hồi: thẻ Câu trả lời có Tóm tắt, Câu hỏi, Cá nhân; Liên kết với Trang tính; công tắc Chấp nhận phản hồi để dừng nhận.",
       "en": "Review: the Responses tab has Summary, Question and Individual views; Link to Sheets; the Accepting responses switch stops new answers."
      }
     ]
    }
   ],
   "giang": [
    [
     "Turn off Accepting responses when sign-up closes.",
     "Tắt Chấp nhận phản hồi khi hết hạn đăng kí."
    ]
   ],
   "lenh": [
    [
     "Name each question type in English.",
     "Gọi tên từng loại câu hỏi bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "response",
     "/rɪˈspɒns/",
     "câu trả lời, phản hồi"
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
    "vi": "Mã mẫu: khung nhúng trên trang câu lạc bộ",
    "en": "Sample code: the embed frame on the club page"
   },
   "khoi": [
    {
     "p": {
      "vi": "<h2>Đăng kí tham gia CLB Bóng đá</h2> <p>Điền phiếu dưới đây trước ngày 30/12.</p> <iframe src=\"https://thayphongpq.github.io/tin-hoc/tin12-bai12.html\" width=\"100%\" height=\"400\" title=\"Phiếu đăng kí\"></iframe>",
      "en": "<h2>Join the Football Club</h2> <p>Fill in the form below by 30 December.</p> <iframe src=\"https://thayphongpq.github.io/tin-hoc/tin12-bai12.html\" width=\"100%\" height=\"400\" title=\"Sign-up form\"></iframe>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: tiêu đề, lời dặn và một khung rộng hết trang hiện trang Bài 12 (thay cho biểu mẫu thật).",
       "en": "Paste it into a try-it cell and view the page: the heading, the note and a full-width frame showing the Lesson 12 page (standing in for the real form)."
      },
      {
       "vi": "Trên website thật, src là địa chỉ viewform?embedded=true mà Google Forms tạo; không gõ tay mà sao chép nguyên mã.",
       "en": "On a real site, src is the viewform?embedded=true address Google Forms makes; copy the whole code rather than typing it."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Copy the embed code; don't type it.",
     "Sao chép mã nhúng, không gõ tay."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi thẻ một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Gợi ý này của AI đúng hay sai?",
    "en": "Is this AI suggestion right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: phiếu đăng kí có câu “Vị trí thi đấu chính của em” (Thủ môn, Hậu vệ, Tiền vệ, Tiền đạo), mỗi bạn chỉ chọn một. Chatbot gợi ý: dùng loại Hộp kiểm để người trả lời dễ chọn.",
      "en": "Question: the sign-up form asks “Your main position” (Goalkeeper, Defender, Midfielder, Striker), and each student picks one. A chatbot suggests: use Checkboxes so it's easy to choose."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Gợi ý sai ở đâu?",
       "en": "What is wrong with the suggestion?"
      },
      "chon": [
       {
        "vi": "Hộp kiểm cho chọn nhiều nên một bạn có thể tích cả bốn vị trí; câu chọn đúng một phải dùng Trắc nghiệm.",
        "en": "Checkboxes allow several ticks, so a student could pick all four; a pick-one item needs Multiple choice."
       },
       {
        "vi": "Đúng, Hộp kiểm là tốt nhất.",
        "en": "It's right; Checkboxes is best."
       },
       {
        "vi": "Phải dùng Đoạn.",
        "en": "It must be Paragraph."
       },
       {
        "vi": "Phải dùng Tải tệp lên.",
        "en": "It must be File upload."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử trên Google Forms: tạo câu Hộp kiểm, Xem trước rồi tích cả bốn ô; đổi sang Trắc nghiệm thì chỉ chọn được một.",
       "en": "Try it in Google Forms: make a Checkboxes item, Preview and tick all four; switch to Multiple choice and only one can be picked."
      }
     }
    }
   ],
   "giang": [
    [
     "One answer: multiple choice. Several answers: checkboxes.",
     "Một đáp án: Trắc nghiệm. Nhiều đáp án: Hộp kiểm."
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
       "vi": "Câu “Em chấm trận đấu hôm qua bao nhiêu điểm từ 1 đến 5?” nên dùng loại câu hỏi nào?",
       "en": "Which type fits “Rate yesterday's match from 1 to 5”?"
      },
      "chon": [
       {
        "vi": "Phạm vi tuyến tính",
        "en": "Linear scale"
       },
       {
        "vi": "Hộp kiểm",
        "en": "Checkboxes"
       },
       {
        "vi": "Trả lời ngắn",
        "en": "Short answer"
       },
       {
        "vi": "Ngày",
        "en": "Date"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phạm vi tuyến tính cho chọn một mức trên thang số.",
       "en": "A linear scale picks one point on a number scale."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 27 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 27 practice test with solutions on Góc Lý Tin."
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
    "vi": "Phiếu đăng kí trên trang câu lạc bộ",
    "en": "A sign-up form on the club site"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: tạo phiếu đăng kí câu lạc bộ với năm câu ở phần Phân tích, tuỳ chỉnh màu hợp với trang web.",
       "en": "At home: build the club sign-up form with the five items from the Analyse step and match its colours to the site."
      },
      {
       "vi": "Nhúng phiếu vào trang Đăng kí của Google Sites, xuất bản lại và nhờ ba bạn điền thử.",
       "en": "Embed it on the Google Sites Sign-up page, publish again and ask three friends to try it."
      },
      {
       "vi": "Mở thẻ Câu trả lời, đọc biểu đồ: buổi tập nào được chọn nhiều nhất?",
       "en": "Open the Responses tab and read the charts: which session was picked most?"
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thông tin nào không nên hỏi trong phiếu đăng kí công khai trên mạng?",
      "en": "Discuss: what information shouldn't a public online sign-up form ask for?"
     }
    }
   ],
   "giang": [
    [
     "Protect respondents' personal data.",
     "Bảo vệ dữ liệu cá nhân của người trả lời."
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
        "form",
        "biểu mẫu"
       ],
       [
        "survey",
        "khảo sát"
       ],
       [
        "response",
        "câu trả lời, phản hồi"
       ],
       [
        "required",
        "bắt buộc"
       ],
       [
        "multiple choice",
        "trắc nghiệm (chọn một)"
       ],
       [
        "checkbox",
        "hộp kiểm"
       ],
       [
        "linear scale",
        "phạm vi tuyến tính (thang điểm)"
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
       "vi": "Câu chọn nhiều buổi tập dùng loại câu hỏi nào?",
       "en": "Which type fits picking several sessions?"
      },
      {
       "vi": "Nêu một cách đưa biểu mẫu vào Google Sites.",
       "en": "Name one way to put a form on Google Sites."
      },
      {
       "vi": "Xem biểu đồ phản hồi ở đâu?",
       "en": "Where do you see the response charts?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: Hộp kiểm. Câu 2: Chèn → Biểu mẫu (hoặc Nhúng mã). Câu 3: thẻ Câu trả lời → Tóm tắt.",
      "en": "Answer to question 1: Checkboxes. Question 2: Insert → Forms (or Embed code). Question 3: Responses tab → Summary."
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
      "vi": "Bài sau theo phân phối chương trình. Về nhà làm phiếu đăng kí câu lạc bộ và đề tự luyện.",
      "en": "The next lesson follows the syllabus. At home, make the club sign-up form and do the practice test."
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
