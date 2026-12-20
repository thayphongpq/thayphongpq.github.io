/* Bài giảng song ngữ – Bài 12. Tạo biểu mẫu – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Nháy vào nhãn có for đúng id thì con trỏ vào ô tương ứng. Các nút radio cùng name chỉ chọn được một; đặt name khác nhau thì chọn được nhiều nút cùng lúc. Kiểu password hiện kí tự thành dấu chấm. Thêm checked cho nút chọn sẵn, selected cho option chọn sẵn.
   Bài cũ tin12-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai12-moi",
 "tomTat": "../tin-hoc/tin12-bai12.html",
 "tieuDe": {
  "vi": "Bài 12. Tạo biểu mẫu (khung Góc Lý Tin)",
  "en": "Lesson 12. Making forms (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Một phiếu đăng kí giấy (đăng kí câu lạc bộ, đội bóng) để học sinh so sánh với biểu mẫu web.",
     "en": "A paper sign-up sheet (club or team) for students to compare with the web form."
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
    "vi": "Mức 3: form, input, label, submit, radio, checkbox, select, option đều là tiếng Anh thông dụng, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 12. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: form, input, label, submit, radio, checkbox, select and option are everyday English, so much can be taught in English; word list (slide 4), Worksheet 12. New classes: Level 2 – teach in Vietnamese and read tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 12; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "form",
     "am": "/fɔːm/",
     "nghia": "biểu mẫu",
     "cau": "Fill in the form and press Submit."
    },
    {
     "tu": "label",
     "am": "/ˈleɪbl/",
     "nghia": "nhãn",
     "cau": "Click the label to move into the box."
    },
    {
     "tu": "input field",
     "am": "/ˈɪnpʊt fiːld/",
     "nghia": "ô nhập",
     "cau": "Type your name in the input field."
    },
    {
     "tu": "password",
     "am": "/ˈpɑːswɜːd/",
     "nghia": "mật khẩu",
     "cau": "A password field hides what you type."
    },
    {
     "tu": "radio button",
     "am": "/ˈreɪdiəʊ ˈbʌtn/",
     "nghia": "nút chọn một",
     "cau": "You can choose only one radio button in a group."
    },
    {
     "tu": "checkbox",
     "am": "/ˈtʃekbɒks/",
     "nghia": "ô đánh dấu",
     "cau": "Tick every checkbox that applies."
    },
    {
     "tu": "drop-down list",
     "am": "/ˈdrɒp daʊn lɪst/",
     "nghia": "danh sách thả xuống",
     "cau": "Choose your province from the drop-down list."
    },
    {
     "tu": "submit",
     "am": "/səbˈmɪt/",
     "nghia": "gửi",
     "cau": "Submit the form to the server."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Chọn phần tử",
       "en": "Choosing an element"
      },
      "mau": [
       "We use radio buttons because only one answer is allowed.",
       "A drop-down list saves space when there are many choices."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh GET và POST",
       "en": "Comparing GET and POST"
      },
      "mau": [
       "GET puts the data in the address.",
       "POST is safer for passwords because the data is not shown."
      ]
     },
     {
      "chucNang": {
       "vi": "Tìm lỗi",
       "en": "Finding errors"
      },
      "mau": [
       "The label does not work because for does not match the id.",
       "All radios can be chosen because their names are different."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên phần tử, đọc kết quả hai chương trình và khi giải thích vì sao chọn phần tử đó.",
     "en": "Ss use English when they name elements, read the program results and explain why they chose an element."
    }
   },
   "c4": {
    "content": {
     "vi": "Vai trò biểu mẫu; form (action, method GET/POST); label for; input text, password, date, radio, checkbox, file, button, submit; select/option; textarea; fieldset/legend; id, name, value.",
     "en": "The role of forms; form (action, method GET/POST); label for; input text, password, date, radio, checkbox, file, button, submit; select/option; textarea; fieldset/legend; id, name, value."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để chọn phần tử, so sánh GET/POST và tìm lỗi.",
     "en": "Use the frames in b) to choose elements, compare GET and POST and find errors."
    },
    "cognition": {
     "vi": "Phân tích một biểu mẫu thật để chọn phần tử phù hợp cho từng ô.",
     "en": "Analyse a real form to choose the right element for each field."
    },
    "culture": {
     "vi": "Đăng kí môn thi tốt nghiệp THPT; hội chợ ẩm thực; an toàn mật khẩu.",
     "en": "Registering for the national graduation exam; a food fair; password safety."
    }
   },
   "phieu": {
    "tomTat": [
     "A form lets users enter data and send it to a web server: <form action=\"...\" method=\"get|post\">.",
     "GET adds the data to the URL; POST sends it in the request body, so use POST for passwords.",
     "<label for=\"id\"> belongs to the element with that id; name is the data name sent; value is the value.",
     "Radio: one choice per group (same name); checkbox: many; select/option: a drop-down list; textarea: many lines; fieldset/legend: a group."
    ],
    "viDu": {
     "de": "A sign-up form asks for gender (male or female) and hobbies (chess, travel, cooking). Which elements do you use?",
     "buoc": [
      "Step 1 – Gender has only one answer: two radio buttons with the same name, for example name=\"gioitinh\".",
      "Step 2 – Hobbies can have many answers: three checkboxes.",
      "Step 3 – Give each element an id and a label with a matching for."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which method should a login form use?",
      "chon": [
       "GET",
       "POST",
       "LINK",
       "SEND"
      ],
      "dung": 1,
      "dap": "B. POST does not show the password in the address."
     },
     {
      "loai": "ghep",
      "de": "Match each element with its use.",
      "cap": [
       [
        "radio",
        "chọn một trong nhóm"
       ],
       [
        "checkbox",
        "chọn nhiều"
       ],
       [
        "textarea",
        "nhập nhiều dòng"
       ],
       [
        "select",
        "danh sách thả xuống"
       ]
      ],
      "dap": "1 – chọn một trong nhóm; 2 – chọn nhiều; 3 – nhập nhiều dòng; 4 – danh sách thả xuống."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "input has a closing tag </input>.",
        "dung": false
       },
       {
        "en": "An element without name is not sent.",
        "dung": true
       },
       {
        "en": "Radios in one group must share the same name.",
        "dung": true
       },
       {
        "en": "GET hides the data from the address bar.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A form sends tu_khoa=html and lop=12 to tim_kiem.html with GET. Write the address.",
      "dap": "tim_kiem.html?tu_khoa=html&lop=12"
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a province field should be a drop-down list, not radio buttons.",
      "dap": "There are many provinces; a drop-down list saves space and still allows only one choice."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 12; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được vai trò của biểu mẫu, ý nghĩa action, method.",
      "en": "States the role of forms and the meaning of action and method."
     },
     {
      "vi": "Chọn đúng phần tử cho từng loại dữ liệu.",
      "en": "Chooses the right element for each kind of data."
     },
     {
      "vi": "Tạo được biểu mẫu có label, input, select, textarea, fieldset chạy đúng.",
      "en": "Builds a working form with label, input, select, textarea and fieldset."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng submit, tick, choose, fill in.",
      "en": "Uses submit, tick, choose and fill in correctly."
     },
     {
      "vi": "Giải thích lựa chọn bằng câu có because.",
      "en": "Explains choices with a because sentence."
     }
    ],
    "exit": [
     {
      "vi": "Viết ô nhập mật khẩu có nhãn Mật khẩu.",
      "en": "Write a password field labelled Password."
     },
     {
      "vi": "Nêu khác nhau giữa radio và checkbox.",
      "en": "Explain the difference between radio and checkbox."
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
     "vi": "Đặt tình huống phiếu đăng kí đội bóng trên web; dự đoán nhóm radio đặt name khác nhau.",
     "en": "Set the online team sign-up problem; predict a radio group with different names."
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
     "vi": "Thử biểu mẫu đăng kí môn thi: nháy nhãn, chọn radio, checkbox, select; đổi name một nút radio.",
     "en": "Try the exam sign-up form: click labels, choose radio, checkbox and select; change one radio's name."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai12.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai12.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng mã – kết quả.",
     "en": "A code–result table."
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
     "vi": "Chọn phần tử phù hợp cho từng ô của phiếu đăng kí đội bóng; so sánh radio, checkbox, select; GET và POST.",
     "en": "Choose the right element for each field of the team form; compare radio, checkbox and select; GET and POST."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng phân tích.",
     "en": "Try-it cell, analysis table."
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
     "vi": "Kiến thức: tạo biểu mẫu",
     "en": "Explain: creating forms"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu biểu mẫu, thuộc tính và các phần tử song ngữ; đọc mã mẫu.",
     "en": "State forms, attributes and elements in both languages; read sample code."
    },
    "noiDung": {
     "vi": "<form action method>; <label for>; <input type name id value>; <select><option>; <textarea>; <fieldset><legend>.",
     "en": "<form action method>; <label for>; <input type name id value>; <select><option>; <textarea>; <fieldset><legend>."
    },
    "sanPham": {
     "vi": "Vở ghi, mã mẫu.",
     "en": "Notes and sample code."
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
     "vi": "Phản biện biểu mẫu do AI viết: nhóm radio vị trí thi đấu đặt name khác nhau.",
     "en": "Question an AI form whose playing-position radios have different names."
    },
    "noiDung": {
     "vi": "Mã của AI, ô thử mã.",
     "en": "The AI code and a try-it cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, mã đã sửa.",
     "en": "The bug named and the fixed code."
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
     "vi": "Luyện tập chọn kiểu input, làm biểu mẫu đăng kí câu lạc bộ; củng cố từ vựng.",
     "en": "Practise choosing input types and make a club sign-up form; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Biểu mẫu, phiếu ra lớp.",
     "en": "Forms and exit tickets."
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
    "vi": "Chủ đề 4. Giải quyết vấn đề với sự trợ giúp của máy tính",
    "en": "Topic 4. Problem solving with computers"
   },
   "tieu": {
    "vi": "Bài 12. Tạo biểu mẫu",
    "en": "Lesson 12. Making forms"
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
      "vi": "Làm phiếu đăng kí tham gia đội bóng của trường trên web → thử biểu mẫu trên trang tự học → lập bảng chọn phần tử cho từng ô → phản biện biểu mẫu do AI viết đặt name khác nhau cho các nút radio",
      "en": "Make an online sign-up form for the school football team → try forms on the self-study page → choose an element for each field → question an AI form that gives radio buttons different names"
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
     "Good morning, class. Our football team wants players to sign up online instead of on paper. Today we build that sign-up form with HTML.",
     "Chào cả lớp. Đội bóng của trường muốn các bạn đăng kí trên web thay vì giấy. Hôm nay ta làm biểu mẫu đăng kí đó bằng HTML."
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
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai12.html (ô thử mã HTML: ô nhập, radio, checkbox, select, textarea, fieldset). Trong ô thử mã, học sinh nhập, chọn được như trang thật; nút gửi không gửi dữ liệu đi đâu vì chưa có chương trình máy chủ xử lí, đó là bình thường. Bài cũ (tin12-bai12) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** vai trò của biểu mẫu; thẻ form với action, method (GET, POST); các phần tử label, input (text, password, date, radio, checkbox, file, submit), select, textarea, fieldset.",
       "en": "**Recognise** what forms are for; the form tag with action and method (GET, POST); the label, input (text, password, date, radio, checkbox, file, submit), select, textarea and fieldset elements."
      },
      {
       "vi": "**Thử, sửa biểu mẫu trên trang tự học** và quan sát cách từng phần tử hoạt động.",
       "en": "**Try and edit forms on the self-study page** and watch how each element behaves."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** ý nghĩa của name, value, id, for.",
       "en": "**Read and explain name, value, id and for in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá biểu mẫu do AI viết**: phát hiện nhóm radio đặt name khác nhau.",
       "en": "**Judge a form written by AI**: spot a radio group with different names."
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
         "vi": "Tình huống phiếu đăng kí đội bóng; dự đoán",
         "en": "The team sign-up form; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử biểu mẫu trên trang tự học",
         "en": "Try forms on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Chọn phần tử cho từng ô thông tin",
         "en": "Choose an element for each field"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Biểu mẫu và các phần tử song ngữ",
         "en": "Forms and their elements in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa biểu mẫu của AI",
         "en": "Fix the AI form"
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
         "vi": "Hiểu dữ liệu em nhập vào biểu mẫu đi đâu; giữ an toàn mật khẩu.",
         "en": "Know where the data you type in a form goes; keep passwords safe."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI phác thảo biểu mẫu, rồi tự kiểm tra label for, id, name.",
         "en": "Ask AI to draft a form, then check label for, id and name yourself."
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
         "vi": "label",
         "en": "label"
        },
        {
         "vi": "/ˈleɪbl/",
         "en": "/ˈleɪbl/"
        },
        {
         "vi": "nhãn",
         "en": "nhãn"
        }
       ],
       [
        {
         "vi": "input field",
         "en": "input field"
        },
        {
         "vi": "/ˈɪnpʊt fiːld/",
         "en": "/ˈɪnpʊt fiːld/"
        },
        {
         "vi": "ô nhập",
         "en": "ô nhập"
        }
       ],
       [
        {
         "vi": "password",
         "en": "password"
        },
        {
         "vi": "/ˈpɑːswɜːd/",
         "en": "/ˈpɑːswɜːd/"
        },
        {
         "vi": "mật khẩu",
         "en": "mật khẩu"
        }
       ],
       [
        {
         "vi": "radio button",
         "en": "radio button"
        },
        {
         "vi": "/ˈreɪdiəʊ ˈbʌtn/",
         "en": "/ˈreɪdiəʊ ˈbʌtn/"
        },
        {
         "vi": "nút chọn một",
         "en": "nút chọn một"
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
         "vi": "ô đánh dấu",
         "en": "ô đánh dấu"
        }
       ],
       [
        {
         "vi": "drop-down list",
         "en": "drop-down list"
        },
        {
         "vi": "/ˈdrɒp daʊn lɪst/",
         "en": "/ˈdrɒp daʊn lɪst/"
        },
        {
         "vi": "danh sách thả xuống",
         "en": "danh sách thả xuống"
        }
       ],
       [
        {
         "vi": "submit",
         "en": "submit"
        },
        {
         "vi": "/səbˈmɪt/",
         "en": "/səbˈmɪt/"
        },
        {
         "vi": "gửi",
         "en": "gửi"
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
     "label",
     "/ˈleɪbl/",
     "nhãn"
    ],
    [
     "input field",
     "/ˈɪnpʊt fiːld/",
     "ô nhập"
    ],
    [
     "password",
     "/ˈpɑːswɜːd/",
     "mật khẩu"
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
    "vi": "Tình huống: phiếu đăng kí đội bóng trên web",
    "en": "Problem: an online team sign-up form"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội bóng của trường tuyển thành viên. Thay vì phát phiếu giấy, thầy muốn các bạn điền trên web: họ tên, lớp, ngày sinh, vị trí thi đấu, chân thuận, buổi tập có thể đến và lời nhắn.",
      "en": "The school team is recruiting. Instead of paper forms, students fill in a web page: name, class, date of birth, playing position, stronger foot, training days they can make and a message."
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
        "vi": "Phần tử gợi ý",
        "en": "Suggested element"
       }
      ],
      "hang": [
       [
        {
         "vi": "Họ tên, lớp",
         "en": "Name, class"
        },
        {
         "vi": "<input type=\"text\">",
         "en": "<input type=\"text\">"
        }
       ],
       [
        {
         "vi": "Ngày sinh",
         "en": "Date of birth"
        },
        {
         "vi": "<input type=\"date\">",
         "en": "<input type=\"date\">"
        }
       ],
       [
        {
         "vi": "Vị trí (chọn một)",
         "en": "Position (pick one)"
        },
        {
         "vi": "<input type=\"radio\">",
         "en": "<input type=\"radio\">"
        }
       ],
       [
        {
         "vi": "Buổi tập (chọn nhiều)",
         "en": "Training days (pick several)"
        },
        {
         "vi": "<input type=\"checkbox\">",
         "en": "<input type=\"checkbox\">"
        }
       ],
       [
        {
         "vi": "Lời nhắn",
         "en": "Message"
        },
        {
         "vi": "<textarea>",
         "en": "<textarea>"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Biểu mẫu web dùng để làm gì?",
       "en": "What is a web form for?"
      },
      "chon": [
       {
        "vi": "Để người dùng nhập dữ liệu vào trang và gửi tới máy chủ xử lí.",
        "en": "To let users type data into a page and send it to a server for processing."
       },
       {
        "vi": "Để trang có nhiều màu.",
        "en": "To make the page colourful."
       },
       {
        "vi": "Để chèn video.",
        "en": "To insert videos."
       },
       {
        "vi": "Để tạo bảng điểm.",
        "en": "To make a score table."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đăng nhập, đăng kí, tìm kiếm, đặt hàng đều dùng biểu mẫu.",
       "en": "Logging in, signing up, searching and ordering all use forms."
      }
     }
    }
   ],
   "giang": [
    [
     "A form lets the user talk back to the website.",
     "Biểu mẫu cho người dùng gửi thông tin lại cho website."
    ]
   ],
   "meo": "Có thể cho học sinh xem một phiếu đăng kí giấy rồi so sánh."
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
      "vi": "Ba nút radio Thủ môn, Hậu vệ, Tiền đạo được viết với name=\"vt1\", name=\"vt2\", name=\"vt3\" (ba name khác nhau). Khi nháy lần lượt cả ba nút thì sao?",
      "en": "Three radio buttons Goalkeeper, Defender, Striker are written with name=\"vt1\", name=\"vt2\", name=\"vt3\" (three different names). What happens when you click all three in turn?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Chỉ nút nháy sau cùng được chọn.",
       "en": "A. Only the last one clicked stays selected."
      },
      {
       "vi": "B. Cả ba nút cùng được chọn.",
       "en": "B. All three end up selected."
      },
      {
       "vi": "C. Không chọn được nút nào.",
       "en": "C. None can be selected."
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
   "meo": "Đáp án B: radio chỉ loại trừ nhau khi cùng name."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử biểu mẫu trên trang tự học",
    "en": "Try forms on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tạo biểu mẫu – trang tự học Tin 12 Bài 12 (ô thử mã HTML)",
       "en": "Creating forms – Tin 12 Lesson 12 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai12.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (biểu mẫu đăng kí môn thi, các phần tử a–d).",
      "ds": [
       {
        "vi": "Biểu mẫu đăng kí môn thi (Nhiệm vụ 2): Thử mã này, nháy vào chữ Vật lí, Nam, Họ và tên để thấy nhãn đưa con trỏ vào ô.",
        "en": "The exam sign-up form (Task 2): Try this code, then click the words Vật lí, Nam and Họ và tên to see labels move the cursor into the field."
       },
       {
        "vi": "Đổi name=\"gioitinh\" của nút Nữ thành name=\"gt2\", Xem trang, rồi chọn cả Nam và Nữ.",
        "en": "Change the Nữ button's name=\"gioitinh\" to name=\"gt2\", view the page, then pick both Nam and Nữ."
       },
       {
        "vi": "Thêm checked vào nút Nam và selected vào option Điểm thi khác: trang mở ra với các lựa chọn nào đã chọn sẵn?",
        "en": "Add checked to Nam and selected to the Điểm thi khác option: which choices are preselected when the page opens?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Click the label, not just the box.",
     "Nháy vào nhãn, không chỉ vào ô."
    ]
   ],
   "lenh": [
    [
     "Predict the page before you press View.",
     "Dự đoán trang trước khi bấm Xem."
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
        "vi": "Trang phản hồi",
        "en": "What the page does"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nháy nhãn có for đúng id",
         "en": "Click a label whose for matches an id"
        },
        {
         "vi": "con trỏ vào ô, hoặc ô được chọn",
         "en": "the cursor goes into the field, or the box is ticked"
        }
       ],
       [
        {
         "vi": "Chọn hai radio cùng name",
         "en": "Pick two radios with the same name"
        },
        {
         "vi": "nút trước tự bỏ chọn, chỉ còn một",
         "en": "the first is cleared; only one stays"
        }
       ],
       [
        {
         "vi": "Chọn hai radio khác name",
         "en": "Pick two radios with different names"
        },
        {
         "vi": "cả hai cùng được chọn",
         "en": "both stay selected"
        }
       ],
       [
        {
         "vi": "checked, selected",
         "en": "checked, selected"
        },
        {
         "vi": "nút và option được chọn sẵn khi mở trang",
         "en": "the button and option are preselected on load"
        }
       ],
       [
        {
         "vi": "Nhấn Đăng kí trong ô thử mã",
         "en": "Press Đăng kí in the try-it cell"
        },
        {
         "vi": "không gửi đi đâu (chưa có máy chủ xử lí)",
         "en": "nothing is sent (there is no server program)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Radio buttons with one name work as a group.",
     "Các nút radio cùng một name là một nhóm."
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
    "vi": "Chọn phần tử cho phiếu đội bóng",
    "en": "Choosing elements for the team form"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ô thông tin",
        "en": "Field"
       },
       {
        "vi": "Phần tử",
        "en": "Element"
       },
       {
        "vi": "Vì sao",
        "en": "Why"
       }
      ],
      "hang": [
       [
        {
         "vi": "Họ tên, lớp",
         "en": "Name, class"
        },
        {
         "vi": "input text",
         "en": "input text"
        },
        {
         "vi": "văn bản một dòng",
         "en": "one line of text"
        }
       ],
       [
        {
         "vi": "Vị trí thi đấu",
         "en": "Position"
        },
        {
         "vi": "input radio, cùng name",
         "en": "input radio, same name"
        },
        {
         "vi": "chỉ chọn một",
         "en": "pick only one"
        }
       ],
       [
        {
         "vi": "Buổi tập có thể đến",
         "en": "Training days"
        },
        {
         "vi": "input checkbox",
         "en": "input checkbox"
        },
        {
         "vi": "chọn được nhiều",
         "en": "pick several"
        }
       ],
       [
        {
         "vi": "Lớp học (nhiều lớp)",
         "en": "Class (many options)"
        },
        {
         "vi": "select + option",
         "en": "select + option"
        },
        {
         "vi": "danh sách dài, tiết kiệm chỗ",
         "en": "a long list that saves space"
        }
       ],
       [
        {
         "vi": "Lời nhắn",
         "en": "Message"
        },
        {
         "vi": "textarea",
         "en": "textarea"
        },
        {
         "vi": "nhiều dòng",
         "en": "several lines"
        }
       ],
       [
        {
         "vi": "Ảnh thẻ",
         "en": "ID photo"
        },
        {
         "vi": "input file",
         "en": "input file"
        },
        {
         "vi": "chọn tệp tải lên",
         "en": "choose a file to upload"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: name là tên dữ liệu gửi đi, value là giá trị gửi đi; phần tử không có name thì không được gửi. Biểu mẫu có mật khẩu dùng POST để mật khẩu không hiện trên thanh địa chỉ.",
      "en": "Conclusion: name is the data's name and value is what gets sent; an element without a name isn't sent. A form with a password uses POST so the password doesn't show in the address bar."
     }
    }
   ],
   "giang": [
    [
     "Pick the element that fits the answer.",
     "Chọn phần tử hợp với kiểu câu trả lời."
    ]
   ],
   "meo": "Năng lực số: thiết kế biểu mẫu thu thập vừa đủ thông tin, bảo vệ dữ liệu cá nhân."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Biểu mẫu và các phần tử",
    "en": "Forms and their elements"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biểu mẫu: <form action=\"trang xử lí\" method=\"get|post\">…</form>. GET gắn dữ liệu vào cuối địa chỉ; POST gửi trong thân yêu cầu.",
       "en": "A form: <form action=\"handler page\" method=\"get|post\">…</form>. GET adds the data to the end of the address; POST sends it in the request body."
      },
      {
       "vi": "<input type=\"…\">: text, password, date, radio, checkbox, file, button, submit. Thuộc tính id, name, value; checked chọn sẵn.",
       "en": "<input type=\"…\">: text, password, date, radio, checkbox, file, button, submit. Attributes id, name, value; checked preselects."
      },
      {
       "vi": "<label for=\"id\"> gắn nhãn; <select><option> danh sách thả xuống; <textarea rows cols> nhiều dòng; <fieldset><legend> nhóm phần tử.",
       "en": "<label for=\"id\"> attaches a label; <select><option> is a drop-down list; <textarea rows cols> takes several lines; <fieldset><legend> groups elements."
      }
     ]
    }
   ],
   "giang": [
    [
     "input is an empty tag: it has no closing tag.",
     "input là thẻ rỗng: không có thẻ đóng."
    ]
   ],
   "lenh": [
    [
     "Read this tag aloud in English.",
     "Đọc to thẻ này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "drop-down list",
     "/ˈdrɒp daʊn lɪst/",
     "danh sách thả xuống"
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
    "vi": "Mã mẫu: phiếu đăng kí đội bóng",
    "en": "Sample code: the team sign-up form"
   },
   "khoi": [
    {
     "p": {
      "vi": "<form method=\"post\"> <label for=\"ten\">Họ tên:</label> <input type=\"text\" id=\"ten\" name=\"ten\"><br> Vị trí: <input type=\"radio\" id=\"tm\" name=\"vitri\" value=\"thu_mon\"><label for=\"tm\">Thủ môn</label> <input type=\"radio\" id=\"td\" name=\"vitri\" value=\"tien_dao\"><label for=\"td\">Tiền đạo</label><br> <input type=\"checkbox\" id=\"t3\" name=\"t3\"><label for=\"t3\">Tập thứ Ba</label> <input type=\"checkbox\" id=\"t5\" name=\"t5\"><label for=\"t5\">Tập thứ Năm</label><br> <input type=\"submit\" value=\"Đăng kí\"> </form>",
      "en": "<form method=\"post\"> <label for=\"ten\">Name:</label> <input type=\"text\" id=\"ten\" name=\"ten\"><br> Position: <input type=\"radio\" id=\"tm\" name=\"vitri\" value=\"thu_mon\"><label for=\"tm\">Goalkeeper</label> <input type=\"radio\" id=\"td\" name=\"vitri\" value=\"tien_dao\"><label for=\"td\">Striker</label><br> <input type=\"checkbox\" id=\"t3\" name=\"t3\"><label for=\"t3\">Tuesday training</label> <input type=\"checkbox\" id=\"t5\" name=\"t5\"><label for=\"t5\">Thursday training</label><br> <input type=\"submit\" value=\"Sign up\"> </form>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: chỉ chọn được một vị trí nhưng chọn được cả hai buổi tập.",
       "en": "Paste it into a try-it cell and view the page: only one position can be picked, but both training days can."
      },
      {
       "vi": "Muốn nhận dữ liệu thật cần chương trình chạy trên máy chủ, hoặc dùng một dịch vụ biểu mẫu như Google Forms.",
       "en": "Receiving real data needs a program on a server, or a form service such as Google Forms."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Same name, one choice.",
     "Cùng name, một lựa chọn."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi phần tử một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Biểu mẫu này của AI đúng hay sai?",
    "en": "Is this AI form right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: cho chọn đúng một chân thuận. Chatbot viết: <input type=\"radio\" id=\"trai\" name=\"chan_trai\"><label for=\"trai\">Trái</label> <input type=\"radio\" id=\"phai\" name=\"chan_phai\"><label for=\"phai\">Phải</label>.",
      "en": "Task: let players pick exactly one stronger foot. A chatbot writes: <input type=\"radio\" id=\"trai\" name=\"chan_trai\"><label for=\"trai\">Trái</label> <input type=\"radio\" id=\"phai\" name=\"chan_phai\"><label for=\"phai\">Phải</label>."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao biểu mẫu chưa đúng yêu cầu?",
       "en": "Why doesn't the form meet the task?"
      },
      "chon": [
       {
        "vi": "Hai nút có name khác nhau nên chọn được cả hai; phải đặt chung một name, ví dụ name=\"chan\", và thêm value.",
        "en": "The two buttons have different names, so both can be picked; they need one shared name, such as name=\"chan\", plus a value."
       },
       {
        "vi": "Thiếu thẻ đóng </input>.",
        "en": "The </input> closing tag is missing."
       },
       {
        "vi": "Phải dùng checkbox.",
        "en": "It should use checkbox."
       },
       {
        "vi": "label viết sai chỗ.",
        "en": "The labels are in the wrong place."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã và chọn cả hai nút. Sửa thành name=\"chan\" value=\"trai\" và name=\"chan\" value=\"phai\". input là thẻ rỗng, không cần thẻ đóng.",
       "en": "Paste the AI code into a try-it cell and pick both buttons. Fix it to name=\"chan\" value=\"trai\" and name=\"chan\" value=\"phai\". input is an empty tag and needs no closing tag."
      }
     }
    }
   ],
   "giang": [
    [
     "Test AI code before you trust it.",
     "Thử mã của AI trước khi tin."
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
       "vi": "Kiểu input nào làm kí tự gõ vào hiện thành dấu chấm?",
       "en": "Which input type shows typed characters as dots?"
      },
      "chon": [
       {
        "vi": "password",
        "en": "password"
       },
       {
        "vi": "text",
        "en": "text"
       },
       {
        "vi": "hidden",
        "en": "hidden"
       },
       {
        "vi": "date",
        "en": "date"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "password che kí tự; text hiện rõ; date chọn ngày.",
       "en": "password hides the characters; text shows them; date picks a date."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 12 practice test with solutions on Góc Lý Tin."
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
    "vi": "Biểu mẫu đăng kí câu lạc bộ",
    "en": "A club sign-up form"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: làm trang dang_ki_clb.html có họ tên, ngày sinh, chọn câu lạc bộ (select), hình thức (radio), lí do (textarea), nút gửi và nút nhập lại (reset).",
       "en": "At home: build dang_ki_clb.html with name, date of birth, club (select), membership type (radio), reason (textarea), a submit button and a reset button."
      },
      {
       "vi": "Thêm liên kết Đăng kí vào trang câu lạc bộ Bài 11, target trùng tên khung để biểu mẫu hiện trong khung nội tuyến.",
       "en": "Add a Đăng kí link to the Lesson 11 club page, with target matching the frame's name, so the form opens in the inline frame."
      },
      {
       "vi": "Thêm required vào ô họ tên rồi thử bấm gửi khi để trống.",
       "en": "Add required to the name field and try submitting it empty."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: một biểu mẫu tuyển thành viên nên hỏi những thông tin nào, và không nên hỏi những gì?",
      "en": "Discuss: what should a sign-up form ask for, and what should it not ask for?"
     }
    }
   ],
   "giang": [
    [
     "Ask only for what you need.",
     "Chỉ hỏi những gì thật sự cần."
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
        "label",
        "nhãn"
       ],
       [
        "input field",
        "ô nhập"
       ],
       [
        "password",
        "mật khẩu"
       ],
       [
        "radio button",
        "nút chọn một"
       ],
       [
        "checkbox",
        "ô đánh dấu"
       ],
       [
        "drop-down list",
        "danh sách thả xuống"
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
       "vi": "Viết thẻ ô nhập mật khẩu có id và name là mk.",
       "en": "Write the tag for a password field with id and name mk."
      },
      {
       "vi": "Muốn ba nút radio chỉ chọn được một, cần làm gì?",
       "en": "What makes three radio buttons allow only one choice?"
      },
      {
       "vi": "Phần tử nào tạo danh sách thả xuống?",
       "en": "Which element makes a drop-down list?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: <input type=\"password\" id=\"mk\" name=\"mk\">. Câu 2: đặt cùng một name. Câu 3: select với các option.",
      "en": "Answer to question 1: <input type=\"password\" id=\"mk\" name=\"mk\">. Question 2: give them the same name. Question 3: select with option elements."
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
      "vi": "Bài sau: định dạng trang web bằng CSS. Về nhà làm biểu mẫu đăng kí câu lạc bộ và đề tự luyện.",
      "en": "Next lesson: styling web pages with CSS. At home, make the club sign-up form and do the practice test."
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
