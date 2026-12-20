/* Bài giảng song ngữ – Bài 17. Các mức ưu tiên của bộ chọn – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai17.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: p class="test" với .test {color: green;} và p {color: red;}: chữ xanh lá, đổi chỗ hai mẫu vẫn xanh lá (trọng số 10 thắng 1). div id="khung" chữ đỏ, p bên trong có mẫu p {color: blue;}: chữ Xin chào xanh lam (mẫu trực tiếp thắng giá trị kế thừa). Trọng số: p > em = 2; .test #p11 = 110; a:hover = 11; #menu li a:hover = 112.
   Bài cũ tin12-bai17 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai17-moi",
 "tomTat": "../tin-hoc/tin12-bai17.html",
 "tieuDe": {
  "vi": "Bài 17. Các mức ưu tiên của bộ chọn (khung Góc Lý Tin)",
  "en": "Lesson 17. Selector priorities (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Thẻ giấy ghi các bộ chọn để học sinh xếp theo trọng số.",
     "en": "Paper cards with selectors for students to sort by weight."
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
    "vi": "Mức 3: hover, visited, active, focus, first-line, specificity, cascade là tiếng Anh; quy tắc ưu tiên nói được bằng câu ngắn; bảng từ (slide 4), Worksheet 17. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên lớp giả bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: hover, visited, active, focus, first-line, specificity and cascade are English; priority rules fit in short sentences; word list (slide 4), Worksheet 17. New classes: Level 2 – teach in Vietnamese and read pseudo-class names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 17; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "pseudo-class",
     "am": "/ˈsjuːdəʊ klɑːs/",
     "nghia": "lớp giả",
     "cau": ":hover is a pseudo-class."
    },
    {
     "tu": "pseudo-element",
     "am": "/ˈsjuːdəʊ ˈelɪmənt/",
     "nghia": "phần tử giả",
     "cau": "::first-line is a pseudo-element."
    },
    {
     "tu": "state",
     "am": "/steɪt/",
     "nghia": "trạng thái",
     "cau": "A link has a visited state."
    },
    {
     "tu": "hover",
     "am": "/ˈhɒvə/",
     "nghia": "di chuột lên",
     "cau": "The link turns pink when you hover over it."
    },
    {
     "tu": "specificity",
     "am": "/ˌspesɪˈfɪsəti/",
     "nghia": "trọng số (độ cụ thể)",
     "cau": "An id has a high specificity."
    },
    {
     "tu": "cascade",
     "am": "/kæˈskeɪd/",
     "nghia": "xếp tầng (thứ tự cuối cùng)",
     "cau": "By the cascade, the last rule wins."
    },
    {
     "tu": "override",
     "am": "/ˌəʊvəˈraɪd/",
     "nghia": "ghi đè, thắng",
     "cau": "A class rule overrides a tag rule."
    },
    {
     "tu": "media",
     "am": "/ˈmiːdiə/",
     "nghia": "thiết bị hiển thị",
     "cau": "@media rules depend on the screen size."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả trạng thái",
       "en": "Describing a state"
      },
      "mau": [
       "When you hover over the link, it turns pink.",
       "A visited link is green."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính trọng số",
       "en": "Working out specificity"
      },
      "mau": [
       "#menu li a:hover has one id, one pseudo-class and two elements, so its weight is 112.",
       "A class is worth ten."
      ]
     },
     {
      "chucNang": {
       "vi": "Nói mẫu thắng",
       "en": "Saying which rule wins"
      },
      "mau": [
       ".test overrides p because 10 is greater than 1.",
       "The two rules have the same weight, so the last one wins."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên lớp giả, tính trọng số và khi giải thích mẫu thắng.",
     "en": "Ss use English when they read pseudo-class names, work out weights and explain the winning rule."
    }
   },
   "c4": {
    "content": {
     "vi": "Pseudo-class, pseudo-element; thứ tự ưu tiên (!important, nội tuyến, media, trọng số, thứ tự cuối cùng, kế thừa, mặc định); cách tính trọng số.",
     "en": "Pseudo-classes and pseudo-elements; the priority order (!important, inline, media, specificity, cascade, inheritance, default); how to work out specificity."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả trạng thái, tính trọng số và nói mẫu thắng.",
     "en": "Use the frames in b) to describe states, work out weights and say which rule wins."
    },
    "cognition": {
     "vi": "Tách bộ chọn thành thành phần; suy luận theo bảng ưu tiên.",
     "en": "Split selectors into parts; reason with the priority table."
    },
    "culture": {
     "vi": "Thanh điều hướng của các website quen thuộc; thiết kế web cho điện thoại (@media).",
     "en": "Navigation bars on familiar websites; designing for phones (@media)."
    }
   },
   "phieu": {
    "tomTat": [
     "A pseudo-class (:) is a state: :link, :visited, :hover, :active, :focus, :first-child, :nth-child(n).",
     "A pseudo-element (::) is a part: ::first-line, ::first-letter, ::before, ::after.",
     "Priority: !important, inline style, media, specificity, cascade (last rule), inheritance, browser default.",
     "Specificity: id 100; class, pseudo-class, attribute 10; element, pseudo-element 1; *, combinators 0."
    ],
    "viDu": {
     "de": "Work out the weight of #menu li a:hover.",
     "buoc": [
      "Step 1 – Split it: #menu, li, a, :hover.",
      "Step 2 – One id = 100; two elements = 2; one pseudo-class = 10.",
      "Step 3 – Add them: 100 + 2 + 10 = 112."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which pseudo-class styles a link while the mouse is over it?",
      "chon": [
       ":link",
       ":visited",
       ":hover",
       ":first-child"
      ],
      "dung": 2,
      "dap": "C. :hover."
     },
     {
      "loai": "ghep",
      "de": "Match each selector with its weight.",
      "cap": [
       [
        "p > em",
        "2"
       ],
       [
        "a:hover",
        "11"
       ],
       [
        ".test #p11",
        "110"
       ],
       [
        "p > em#p123",
        "102"
       ]
      ],
      "dap": "1 – 2; 2 – 11; 3 – 110; 4 – 102."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "With <p class=\"test\">, .test {color: green} beats p {color: red} wherever it is written.",
        "dung": true
       },
       {
        "en": "class=\"xanh do\" and class=\"do xanh\" can give different colours.",
        "dung": false
       },
       {
        "en": "::before needs the content property.",
        "dung": true
       },
       {
        "en": "An inherited value beats a rule written for the child.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "Work out the weights of #n12 > .test and p + em.test.",
      "dap": "110 and 12."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why the order :link, :visited, :hover, :active matters.",
      "dap": "All four have the same weight, so the last rule wins; if :hover comes before :visited, visited links do not change colour on hover."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 17; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Dùng được pseudo-class và pseudo-element.",
      "en": "Uses pseudo-classes and pseudo-elements."
     },
     {
      "vi": "Nêu được thứ tự ưu tiên khi áp dụng CSS.",
      "en": "States the priority order of CSS."
     },
     {
      "vi": "Tính đúng trọng số, giải thích được mẫu thắng.",
      "en": "Works out weights and explains the winning rule."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng hover, visited, active, focus, specificity.",
      "en": "Reads hover, visited, active, focus and specificity correctly."
     },
     {
      "vi": "Giải thích bằng because, so.",
      "en": "Explains with because and so."
     }
    ],
    "exit": [
     {
      "vi": "Viết mẫu: đoạn văn to lên 120% khi di chuột qua.",
      "en": "Write a rule: a paragraph grows to 120% on hover."
     },
     {
      "vi": "Tính trọng số của p.test em.more.",
      "en": "Work out the weight of p.test em.more."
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
     "vi": "Đặt tình huống menu đội bóng và chữ không đổi màu; dự đoán mẫu lớp hay mẫu thẻ thắng.",
     "en": "Set the team menu problem with text that won't change colour; predict whether the class or the tag rule wins."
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
     "vi": "Thử p class=\"test\" với hai mẫu mâu thuẫn rồi đổi chỗ; thử div id=\"khung\" và kế thừa; thử :hover, ::first-letter.",
     "en": "Try p class=\"test\" with two clashing rules, then swap them; try div id=\"khung\" and inheritance; try :hover and ::first-letter."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai17.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai17.html; observation table."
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
     "vi": "Tính trọng số các bộ chọn của website đội bóng; xếp bảy mức ưu tiên.",
     "en": "Work out weights for the team site's selectors; order the seven priority levels."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng trọng số.",
     "en": "Try-it cell, weight table."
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
     "vi": "Kiến thức: các mức ưu tiên của bộ chọn",
     "en": "Explain: selector priority"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu lớp giả, phần tử giả, thứ tự ưu tiên, cách tính trọng số song ngữ; đọc mã mẫu.",
     "en": "State pseudo-classes, pseudo-elements, the priority order and how weights are counted in both languages; read sample code."
    },
    "noiDung": {
     "vi": ":hover; :first-child; ::first-line; ::before; id 100, lớp 10, thẻ 1; !important; cascading; kế thừa.",
     "en": ":hover; :first-child; ::first-line; ::before; id 100, class 10, tag 1; !important; cascading; inheritance."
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
     "vi": "Phản biện lời AI: chữ đỏ vì mẫu p viết sau.",
     "en": "Question the AI claim that the text is red because the p rule comes later."
    },
    "noiDung": {
     "vi": "Lời giải thích của AI, ô thử mã.",
     "en": "The AI explanation and a try-it cell."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, giải thích đúng.",
     "en": "The error named and the right explanation."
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
     "vi": "Luyện tập tính trọng số; làm menu có :hover cho website đội bóng; củng cố từ vựng.",
     "en": "Practise weights; build a menu with :hover for the team site; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Trang web, phiếu ra lớp.",
     "en": "Web pages and exit tickets."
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
    "vi": "Bài 17. Các mức ưu tiên của bộ chọn",
    "en": "Lesson 17. Selector priorities"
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
      "vi": "Thanh menu đội bóng đổi màu khi trỏ chuột, nhưng có chữ không theo mẫu mình viết → thử lớp giả, phần tử giả và các mẫu mâu thuẫn trên trang tự học → tính trọng số bộ chọn, xếp thứ tự ưu tiên → phản biện lời giải thích của AI về mẫu nào thắng",
      "en": "The team menu changes colour on hover, but some text ignores the rule we wrote → try pseudo-classes, pseudo-elements and clashing rules on the self-study page → work out selector weights and the order of priority → question an AI explanation of which rule wins"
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
     "Good morning, class. Yesterday a player card stayed green when we wanted red. Today we find out why: CSS has clear rules for which style wins.",
     "Chào cả lớp. Hôm qua có thẻ cầu thủ vẫn xanh dù ta muốn đỏ. Hôm nay ta tìm hiểu vì sao: CSS có quy tắc rõ ràng để quyết định mẫu nào thắng."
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
     "pseudo-class",
     "/ˈsjuːdəʊ klɑːs/",
     "lớp giả"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai17.html (ô thử mã HTML: các đoạn p class=\"test\", div id=\"khung\"). Các đoạn CSS trên trang viết tách riêng; khi thử, học sinh thêm thẻ style chứa CSS vào ô thử mã. Trang thực hành cuối bài dùng tệp bai17.css nên trong ô thử mã chỉ hiện nội dung chưa định dạng. Bài cũ (tin12-bai17) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** pseudo-class (:hover, :first-child…), pseudo-element (::first-line, ::before…) và bảy mức ưu tiên khi áp dụng CSS.",
       "en": "**Recognise** pseudo-classes (:hover, :first-child…), pseudo-elements (::first-line, ::before…) and the seven levels of CSS priority."
      },
      {
       "vi": "**Thử các mẫu mâu thuẫn trên trang tự học** và quan sát mẫu nào được áp dụng.",
       "en": "**Try clashing rules on the self-study page** and see which one applies."
      },
      {
       "vi": "**Tính trọng số bộ chọn và giải thích bằng tiếng Việt và tiếng Anh** vì sao một mẫu thắng.",
       "en": "**Work out selector weights and explain in Vietnamese and in English** why a rule wins."
      },
      {
       "vi": "**Đánh giá lời giải thích của AI**: phát hiện suy luận sai về thứ tự viết.",
       "en": "**Judge an AI explanation**: spot faulty reasoning about rule order."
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
         "vi": "Tình huống menu và màu chữ khó hiểu; dự đoán",
         "en": "The menu and the puzzling colour; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử mẫu mâu thuẫn trên trang tự học",
         "en": "Try clashing rules on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Tính trọng số, xếp mức ưu tiên",
         "en": "Work out weights and priority"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Lớp giả, phần tử giả, mức ưu tiên song ngữ",
         "en": "Pseudo-classes, pseudo-elements and priority in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải thích của AI",
         "en": "Correct the AI explanation"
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
         "vi": "Dùng Inspect (F12) xem mẫu nào đang được áp dụng, mẫu nào bị gạch.",
         "en": "Use Inspect (F12) to see which rule applies and which is crossed out."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI tính trọng số một bộ chọn, rồi tự kiểm tra bằng bảng và chương trình.",
         "en": "Ask AI for a selector's weight, then check it with the table and the program."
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
         "vi": "pseudo-class",
         "en": "pseudo-class"
        },
        {
         "vi": "/ˈsjuːdəʊ klɑːs/",
         "en": "/ˈsjuːdəʊ klɑːs/"
        },
        {
         "vi": "lớp giả",
         "en": "lớp giả"
        }
       ],
       [
        {
         "vi": "pseudo-element",
         "en": "pseudo-element"
        },
        {
         "vi": "/ˈsjuːdəʊ ˈelɪmənt/",
         "en": "/ˈsjuːdəʊ ˈelɪmənt/"
        },
        {
         "vi": "phần tử giả",
         "en": "phần tử giả"
        }
       ],
       [
        {
         "vi": "state",
         "en": "state"
        },
        {
         "vi": "/steɪt/",
         "en": "/steɪt/"
        },
        {
         "vi": "trạng thái",
         "en": "trạng thái"
        }
       ],
       [
        {
         "vi": "hover",
         "en": "hover"
        },
        {
         "vi": "/ˈhɒvə/",
         "en": "/ˈhɒvə/"
        },
        {
         "vi": "di chuột lên",
         "en": "di chuột lên"
        }
       ],
       [
        {
         "vi": "specificity",
         "en": "specificity"
        },
        {
         "vi": "/ˌspesɪˈfɪsəti/",
         "en": "/ˌspesɪˈfɪsəti/"
        },
        {
         "vi": "trọng số (độ cụ thể)",
         "en": "trọng số (độ cụ thể)"
        }
       ],
       [
        {
         "vi": "cascade",
         "en": "cascade"
        },
        {
         "vi": "/kæˈskeɪd/",
         "en": "/kæˈskeɪd/"
        },
        {
         "vi": "xếp tầng (thứ tự cuối cùng)",
         "en": "xếp tầng (thứ tự cuối cùng)"
        }
       ],
       [
        {
         "vi": "override",
         "en": "override"
        },
        {
         "vi": "/ˌəʊvəˈraɪd/",
         "en": "/ˌəʊvəˈraɪd/"
        },
        {
         "vi": "ghi đè, thắng",
         "en": "ghi đè, thắng"
        }
       ],
       [
        {
         "vi": "media",
         "en": "media"
        },
        {
         "vi": "/ˈmiːdiə/",
         "en": "/ˈmiːdiə/"
        },
        {
         "vi": "thiết bị hiển thị",
         "en": "thiết bị hiển thị"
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
     "pseudo-class",
     "/ˈsjuːdəʊ klɑːs/",
     "lớp giả"
    ],
    [
     "pseudo-element",
     "/ˈsjuːdəʊ ˈelɪmənt/",
     "phần tử giả"
    ],
    [
     "state",
     "/steɪt/",
     "trạng thái"
    ],
    [
     "hover",
     "/ˈhɒvə/",
     "di chuột lên"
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
    "vi": "Tình huống: chữ không theo mẫu",
    "en": "Problem: text that ignores the rule"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trang đội bóng có mẫu p {color: red;} viết ở cuối thẻ style, nhưng đoạn giới thiệu đội trưởng (class=\"noi-bat\") vẫn xanh lá vì có mẫu .noi-bat {color: green;} viết trước. Menu cũng cần đổi màu khi trỏ chuột.",
      "en": "The team page has p {color: red;} at the end of the style block, yet the captain's intro (class=\"noi-bat\") stays green because of .noi-bat {color: green;} written earlier. The menu also needs to change colour on hover."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Công cụ CSS",
        "en": "CSS tool"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mẫu nào thắng khi mâu thuẫn?",
         "en": "Which rule wins in a clash?"
        },
        {
         "vi": "thứ tự ưu tiên, trọng số",
         "en": "priority order, weight"
        }
       ],
       [
        {
         "vi": "Đổi màu khi trỏ chuột",
         "en": "Change colour on hover"
        },
        {
         "vi": ":hover",
         "en": ":hover"
        }
       ],
       [
        {
         "vi": "Định dạng chữ cái đầu đoạn",
         "en": "Style a paragraph's first letter"
        },
        {
         "vi": "::first-letter",
         "en": "::first-letter"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bộ chọn nào có trọng số lớn nhất?",
       "en": "Which selector has the largest weight?"
      },
      "chon": [
       {
        "vi": "#menu",
        "en": "#menu"
       },
       {
        "vi": ".noi-bat",
        "en": ".noi-bat"
       },
       {
        "vi": "p",
        "en": "p"
       },
       {
        "vi": "*",
        "en": "*"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "id 100, lớp 10, thẻ 1, * bằng 0.",
       "en": "id 100, class 10, tag 1, * counts 0."
      }
     }
    }
   ],
   "giang": [
    [
     "The more specific selector wins.",
     "Bộ chọn càng cụ thể càng thắng."
    ]
   ],
   "meo": "Có thể mở công cụ nhà phát triển (F12) của trình duyệt để học sinh thấy mẫu bị gạch ngang."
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
      "vi": "<p class=\"test\">Tin học 12</p> với .test {color: green;} viết trước, p {color: red;} viết sau. Chữ màu gì?",
      "en": "<p class=\"test\">Tin học 12</p> with .test {color: green;} first and p {color: red;} after. What colour is the text?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Đỏ, vì mẫu p viết sau.",
       "en": "A. Red, because the p rule comes later."
      },
      {
       "vi": "B. Xanh lá, vì bộ chọn lớp có trọng số lớn hơn.",
       "en": "B. Green, because the class selector weighs more."
      },
      {
       "vi": "C. Nửa đỏ nửa xanh.",
       "en": "C. Half red, half green."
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
   "meo": "Đáp án B: trọng số 10 thắng 1; thứ tự viết chỉ có tác dụng khi trọng số bằng nhau."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử các mẫu mâu thuẫn trên trang tự học",
    "en": "Try clashing rules on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Các mức ưu tiên của bộ chọn – trang tự học Tin 12 Bài 17 (ô thử mã HTML)",
       "en": "Selector priority – Tin 12 Lesson 17 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai17.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (p class=\"test\", div id=\"khung\").",
      "ds": [
       {
        "vi": "Hoạt động 2: Thử mã này ở dòng p class=\"test\", thêm phía trên <style>.test {color: green;} p {color: red;}</style> rồi Xem trang; sau đó đổi chỗ hai mẫu.",
        "en": "Activity 2: Try this code on the p class=\"test\" line, add <style>.test {color: green;} p {color: red;}</style> above it and view the page; then swap the two rules."
       },
       {
        "vi": "Ở dòng div id=\"khung\": thêm <style>#khung {color: red;} p {color: blue;}</style>. Chữ Xin chào màu gì?",
        "en": "On the div id=\"khung\" line: add <style>#khung {color: red;} p {color: blue;}</style>. What colour is Xin chào?"
       },
       {
        "vi": "Thêm p:hover {font-size: 120%;} và p::first-letter {font-size: 200%;}, rồi trỏ chuột vào đoạn văn.",
        "en": "Add p:hover {font-size: 120%;} and p::first-letter {font-size: 200%;}, then hover over the paragraph."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Swap the rules and check again.",
     "Đổi chỗ các mẫu rồi kiểm tra lại."
    ]
   ],
   "lenh": [
    [
     "Predict the colour before you press View.",
     "Dự đoán màu trước khi bấm Xem."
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
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Trang hiện ra",
        "en": "What the page shows"
       }
      ],
      "hang": [
       [
        {
         "vi": ".test {green} rồi p {red}",
         "en": ".test {green} then p {red}"
        },
        {
         "vi": "xanh lá",
         "en": "green"
        }
       ],
       [
        {
         "vi": "Đổi chỗ: p {red} rồi .test {green}",
         "en": "Swapped: p {red} then .test {green}"
        },
        {
         "vi": "vẫn xanh lá",
         "en": "still green"
        }
       ],
       [
        {
         "vi": "#khung {red}, p {blue}, p nằm trong div",
         "en": "#khung {red}, p {blue}, p inside the div"
        },
        {
         "vi": "xanh lam (mẫu trực tiếp thắng kế thừa)",
         "en": "blue (a direct rule beats inheritance)"
        }
       ],
       [
        {
         "vi": "p:hover {font-size: 120%;}",
         "en": "p:hover {font-size: 120%;}"
        },
        {
         "vi": "chữ to lên khi trỏ chuột",
         "en": "text grows on hover"
        }
       ],
       [
        {
         "vi": "p::first-letter {font-size: 200%;}",
         "en": "p::first-letter {font-size: 200%;}"
        },
        {
         "vi": "chữ cái đầu to gấp đôi",
         "en": "the first letter doubles in size"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Order only matters when weights are equal.",
     "Thứ tự viết chỉ có tác dụng khi trọng số bằng nhau."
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
    "vi": "Tính trọng số bộ chọn",
    "en": "Working out selector weights"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Bộ chọn",
        "en": "Selector"
       },
       {
        "vi": "Cách tính",
        "en": "Count"
       },
       {
        "vi": "Trọng số",
        "en": "Weight"
       }
      ],
      "hang": [
       [
        {
         "vi": "p > em",
         "en": "p > em"
        },
        {
         "vi": "2 thẻ: 1 + 1",
         "en": "2 tags: 1 + 1"
        },
        {
         "vi": "2",
         "en": "2"
        }
       ],
       [
        {
         "vi": "a:hover",
         "en": "a:hover"
        },
        {
         "vi": "1 thẻ + 1 lớp giả: 1 + 10",
         "en": "1 tag + 1 pseudo-class: 1 + 10"
        },
        {
         "vi": "11",
         "en": "11"
        }
       ],
       [
        {
         "vi": ".the p",
         "en": ".the p"
        },
        {
         "vi": "1 lớp + 1 thẻ: 10 + 1",
         "en": "1 class + 1 tag: 10 + 1"
        },
        {
         "vi": "11",
         "en": "11"
        }
       ],
       [
        {
         "vi": ".test #p11",
         "en": ".test #p11"
        },
        {
         "vi": "1 lớp + 1 id: 10 + 100",
         "en": "1 class + 1 id: 10 + 100"
        },
        {
         "vi": "110",
         "en": "110"
        }
       ],
       [
        {
         "vi": "#menu li a:hover",
         "en": "#menu li a:hover"
        },
        {
         "vi": "1 id + 2 thẻ + 1 lớp giả: 100 + 2 + 10",
         "en": "1 id + 2 tags + 1 pseudo-class: 100 + 2 + 10"
        },
        {
         "vi": "112",
         "en": "112"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận, thứ tự xét từ cao xuống: !important → CSS nội tuyến → mẫu theo thiết bị (@media) → trọng số → mẫu viết sau cùng → kế thừa → mặc định của trình duyệt.",
      "en": "Conclusion, checked from the top: !important → inline CSS → device rules (@media) → weight → the last rule written → inheritance → browser default."
     }
    }
   ],
   "giang": [
    [
     "An id is worth a hundred; a class is worth ten.",
     "id đáng 100, lớp đáng 10."
    ]
   ],
   "meo": "Năng lực số: gỡ lỗi có phương pháp thay vì thử bừa."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lớp giả, phần tử giả và mức ưu tiên",
    "en": "Pseudo-classes, pseudo-elements and priority"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Pseudo-class (một dấu hai chấm) là trạng thái có sẵn: :link, :visited, :hover, :active, :focus, :first-child, :last-child, :nth-child(n). Liên kết viết theo thứ tự :link → :visited → :hover → :active.",
       "en": "A pseudo-class (one colon) is a built-in state: :link, :visited, :hover, :active, :focus, :first-child, :last-child, :nth-child(n). For links use the order :link → :visited → :hover → :active."
      },
      {
       "vi": "Pseudo-element (hai dấu hai chấm) là một phần của phần tử: ::first-line, ::first-letter, ::before, ::after (dùng với content), ::selection.",
       "en": "A pseudo-element (two colons) is part of an element: ::first-line, ::first-letter, ::before, ::after (with content), ::selection."
      },
      {
       "vi": "Trọng số: id 100; lớp, lớp giả, thuộc tính 10; thẻ, phần tử giả 1; *, dấu kết hợp 0. Thứ tự ưu tiên: !important, nội tuyến, @media, trọng số, viết sau, kế thừa, mặc định.",
       "en": "Weight: id 100; class, pseudo-class, attribute 10; tag, pseudo-element 1; * and combinators 0. Priority: !important, inline, @media, weight, last written, inheritance, default."
      }
     ]
    }
   ],
   "giang": [
    [
     "One colon for a state, two colons for a part.",
     "Một dấu hai chấm cho trạng thái, hai dấu cho một phần."
    ]
   ],
   "lenh": [
    [
     "Read this selector aloud in English.",
     "Đọc to bộ chọn này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "specificity",
     "/ˌspesɪˈfɪsəti/",
     "trọng số (độ cụ thể) của bộ chọn"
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
    "vi": "Mã mẫu: menu đội bóng",
    "en": "Sample code: the team menu"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> #menu a {color: teal; text-decoration: none; padding: 4px 8px;} #menu a:hover {color: white; background-color: teal;} li:first-child {font-weight: bold;} </style> <ul id=\"menu\"><li><a href=\"#\">Trang chủ</a></li><li><a href=\"#\">Lịch thi đấu</a></li><li><a href=\"#\">Cầu thủ</a></li></ul>",
      "en": "<style> #menu a {color: teal; text-decoration: none; padding: 4px 8px;} #menu a:hover {color: white; background-color: teal;} li:first-child {font-weight: bold;} </style> <ul id=\"menu\"><li><a href=\"#\">Home</a></li><li><a href=\"#\">Fixtures</a></li><li><a href=\"#\">Players</a></li></ul>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: trỏ chuột vào mục nào thì mục đó chữ trắng nền teal; mục đầu in đậm.",
       "en": "Paste it into a try-it cell and view the page: the item under the mouse turns white on teal; the first item is bold."
      },
      {
       "vi": "#menu a:hover có trọng số 111, lớn hơn #menu a (101), nên khi trỏ chuột màu trắng thắng màu teal.",
       "en": "#menu a:hover weighs 111, more than #menu a (101), so white beats teal on hover."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Hover styles need a heavier selector.",
     "Mẫu :hover cần bộ chọn có trọng số lớn hơn."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi mẫu một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải thích này của AI đúng hay sai?",
    "en": "Is this AI explanation right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: <p class=\"noi-bat\">Đội trưởng</p> với .noi-bat {color: green;} viết trước, p {color: red;} viết sau thì chữ màu gì? Chatbot trả lời: Màu đỏ, vì trong CSS mẫu viết sau luôn được áp dụng.",
      "en": "Question: <p class=\"noi-bat\">Đội trưởng</p> with .noi-bat {color: green;} first and p {color: red;} after: what colour is the text? A chatbot answers: Red, because in CSS the later rule always applies."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời giải thích sai ở đâu?",
       "en": "What is wrong with the explanation?"
      },
      "chon": [
       {
        "vi": "Mẫu viết sau chỉ thắng khi cùng trọng số; .noi-bat có trọng số 10, lớn hơn p (1), nên chữ màu xanh lá.",
        "en": "The later rule only wins at equal weight; .noi-bat weighs 10, more than p (1), so the text is green."
       },
       {
        "vi": "Đúng, chữ màu đỏ.",
        "en": "It's right; the text is red."
       },
       {
        "vi": "Chữ màu đen vì hai mẫu triệt tiêu nhau.",
        "en": "The text is black because the rules cancel out."
       },
       {
        "vi": "Phải có !important mới có màu.",
        "en": "It needs !important to get any colour."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán vào ô thử mã để kiểm tra: chữ xanh lá. Quy tắc viết sau là mức thấp hơn trọng số.",
       "en": "Paste it into a try-it cell to check: the text is green. Rule order ranks below weight."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the claim, don't just trust it.",
     "Kiểm tra lời khẳng định, đừng chỉ tin."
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
       "vi": "Trọng số của bộ chọn p + em.test là bao nhiêu?",
       "en": "What is the weight of the selector p + em.test?"
      },
      "chon": [
       {
        "vi": "12",
        "en": "12"
       },
       {
        "vi": "11",
        "en": "11"
       },
       {
        "vi": "21",
        "en": "21"
       },
       {
        "vi": "102",
        "en": "102"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "2 thẻ (p, em) + 1 lớp: 2 + 10 = 12; dấu + bằng 0.",
       "en": "2 tags (p, em) + 1 class: 2 + 10 = 12; the + counts 0."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 17 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 17 practice test with solutions on Góc Lý Tin."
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
    "vi": "Menu và bảng xếp hạng của đội",
    "en": "The team menu and league table"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: thêm menu có :hover vào website đội bóng; viết mẫu theo thứ tự :link → :visited → :hover → :active.",
       "en": "At home: add a menu with :hover to the team website; write the link rules in the order :link → :visited → :hover → :active."
      },
      {
       "vi": "Dùng tr:nth-child(even) để tô nền xen kẽ cho bảng xếp hạng.",
       "en": "Use tr:nth-child(even) to stripe the league table."
      },
      {
       "vi": "Dùng h2::before {content: \"⚽ \";} để thêm biểu tượng trước mỗi tiêu đề mục.",
       "en": "Use h2::before {content: \"⚽ \";} to put an icon before each section heading."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên dùng !important ở khắp nơi?",
      "en": "Discuss: why shouldn't you use !important everywhere?"
     }
    }
   ],
   "giang": [
    [
     "Use !important sparingly.",
     "Hạn chế dùng !important."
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
        "pseudo-class",
        "lớp giả"
       ],
       [
        "pseudo-element",
        "phần tử giả"
       ],
       [
        "state",
        "trạng thái"
       ],
       [
        "hover",
        "di chuột lên"
       ],
       [
        "specificity",
        "trọng số (độ cụ thể)"
       ],
       [
        "cascade",
        "xếp tầng (thứ tự cuối cùng)"
       ],
       [
        "override",
        "ghi đè, thắng"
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
       "vi": "Tính trọng số của #menu li a.",
       "en": "Work out the weight of #menu li a."
      },
      {
       "vi": "Pseudo-class nào áp dụng khi trỏ chuột?",
       "en": "Which pseudo-class applies on hover?"
      },
      {
       "vi": "Hai mẫu cùng trọng số thì mẫu nào thắng?",
       "en": "Two rules with equal weight: which wins?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: 100 + 1 + 1 = 102. Câu 2: :hover. Câu 3: mẫu viết sau.",
      "en": "Answer to question 1: 100 + 1 + 1 = 102. Question 2: :hover. Question 3: the one written later."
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
      "vi": "Bài sau: thực hành tổng hợp thiết kế trang web. Về nhà làm menu có :hover và đề tự luyện.",
      "en": "Next lesson: a combined web design practice. At home, build the hover menu and do the practice test."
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
