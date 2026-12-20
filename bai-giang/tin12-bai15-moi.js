/* Bài giảng song ngữ – Bài 15. Tạo màu cho chữ và nền – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: rgb(255, 165, 0) = #FFA500 (cam); rgb(255, 215, 0) = #FFD700 (gold); rgb(0, 128, 128) = #008080 (teal); rgb(220, 20, 60) = #DC143C (crimson). Trong ví dụ, em ~ strong tô đỏ cả Tim Berners-Lee và CERN; em + strong chỉ tô Tim Berners-Lee. Mã AI dùng h1 ~ p nên cả hai đoạn văn có nền xanh nhạt; sửa thành h1 + p thì chỉ đoạn ngay sau tiêu đề.
   Bài cũ tin12-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai15-moi",
 "tomTat": "../tin-hoc/tin12-bai15.html",
 "tieuDe": {
  "vi": "Bài 15. Tạo màu cho chữ và nền (khung Góc Lý Tin)",
  "en": "Lesson 15. Colouring text and backgrounds (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 lí thuyết, tiết 2 thực hành (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Bảng màu hoặc công cụ chọn màu (color picker) của trình duyệt để học sinh tra mã màu.",
     "en": "A colour chart or the browser's colour picker so students can look up colour codes."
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
    "vi": "Mức 3: tên màu, hue, saturation, lightness, background, border là tiếng Anh, học sinh vừa học CSS vừa học từ chỉ màu; bảng từ (slide 4), Worksheet 15. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên màu và thuộc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: colour names, hue, saturation, lightness, background and border are English, so Ss learn CSS and colour words together; word list (slide 4), Worksheet 15. New classes: Level 2 – teach in Vietnamese and read colours and properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 15; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "hue",
     "am": "/hjuː/",
     "nghia": "vùng màu",
     "cau": "A hue of 240 is blue."
    },
    {
     "tu": "saturation",
     "am": "/ˌsætʃəˈreɪʃn/",
     "nghia": "độ bão hoà",
     "cau": "Zero saturation turns a colour gray."
    },
    {
     "tu": "lightness",
     "am": "/ˈlaɪtnəs/",
     "nghia": "độ sáng",
     "cau": "A lightness of 100% is white."
    },
    {
     "tu": "hexadecimal",
     "am": "/ˌheksəˈdesɪml/",
     "nghia": "hệ thập lục phân (hệ 16)",
     "cau": "#FF0000 is a hexadecimal colour code."
    },
    {
     "tu": "background",
     "am": "/ˈbækɡraʊnd/",
     "nghia": "nền",
     "cau": "The page has a light yellow background."
    },
    {
     "tu": "border",
     "am": "/ˈbɔːdə/",
     "nghia": "khung viền",
     "cau": "Each paragraph has a teal border."
    },
    {
     "tu": "descendant",
     "am": "/dɪˈsendənt/",
     "nghia": "con cháu",
     "cau": "p strong picks every strong that is a descendant of p."
    },
    {
     "tu": "sibling",
     "am": "/ˈsɪblɪŋ/",
     "nghia": "anh em (cùng cha)",
     "cau": "h1 + p picks the paragraph that is the next sibling of h1."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả màu",
       "en": "Describing a colour"
      },
      "mau": [
       "This colour has a hue of 120, full saturation and 50% lightness.",
       "Its hex code is #FFA500."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ phần tử",
       "en": "Describing element relations"
      },
      "mau": [
       "strong is a direct child of p.",
       "The second p is a later sibling of h1."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích phần tử được chọn",
       "en": "Explaining what is picked"
      },
      "mau": [
       "Only CERN is red because it comes right after em.",
       "The rule styles F, not E."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên màu, đọc kết quả hai chương trình và khi giải thích bộ chọn quan hệ.",
     "en": "Ss use English when they read colour names and program results and when they explain relationship selectors."
    }
   },
   "c4": {
    "content": {
     "vi": "Hệ màu RGB, mã hexa, hệ màu HSL, tên màu; color, background-color, border; bộ chọn E F, E > F, E + F, E ~ F.",
     "en": "The RGB system, hex codes, the HSL system, colour names; color, background-color, border; the selectors E F, E > F, E + F, E ~ F."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả màu, quan hệ phần tử và giải thích phần tử được chọn.",
     "en": "Use the frames in b) to describe colours and element relations and explain what is picked."
    },
    "cognition": {
     "vi": "Đổi số giữa hệ 10 và hệ 16; suy luận trên cây phần tử.",
     "en": "Convert between base 10 and base 16; reason on the element tree."
    },
    "culture": {
     "vi": "Tim Berners-Lee, CERN và World Wide Web; chọn màu dễ đọc cho mọi người.",
     "en": "Tim Berners-Lee, CERN and the World Wide Web; choosing colours everyone can read."
    }
   },
   "phieu": {
    "tomTat": [
     "RGB: rgb(r, g, b) with 0–255, or #rrggbb in base 16; 256 x 256 x 256 = 16,777,216 colours.",
     "HSL: hsl(hue 0–360, saturation %, lightness %). CSS also has about 140 colour names.",
     "color sets the text colour, background-color the background, border the width, style and colour of the frame; border is not inherited.",
     "E F descendant; E > F direct child; E + F next sibling; E ~ F later sibling. The rule styles F."
    ],
    "viDu": {
     "de": "Write rgb(255, 165, 0) as a hex code.",
     "buoc": [
      "Step 1 – 255 = 15 x 16 + 15, so 255 = FF.",
      "Step 2 – 165 = 10 x 16 + 5, so 165 = A5; 0 = 00.",
      "Step 3 – Join the pairs: #FFA500 (orange)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which selector picks only the strong that comes right after em?",
      "chon": [
       "em strong",
       "em > strong",
       "em + strong",
       "em, strong"
      ],
      "dung": 2,
      "dap": "C. E + F picks F that is the next sibling of E."
     },
     {
      "loai": "ghep",
      "de": "Match each colour with its hex code.",
      "cap": [
       [
        "red",
        "#FF0000"
       ],
       [
        "lime",
        "#00FF00"
       ],
       [
        "blue",
        "#0000FF"
       ],
       [
        "white",
        "#FFFFFF"
       ]
      ],
      "dap": "1 – #FF0000; 2 – #00FF00; 3 – #0000FF; 4 – #FFFFFF."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "color: FF0000; works without #.",
        "dung": false
       },
       {
        "en": "#F00 is the same as #FF0000.",
        "dung": true
       },
       {
        "en": "A border on p also appears around the strong inside it.",
        "dung": false
       },
       {
        "en": "hsl(0, 0%, 50%) is a gray.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "How many grays (black and white included) are there in RGB?",
      "dap": "256, because R = G = B and each can be 0 to 255."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English the difference between p strong and p, strong.",
      "dap": "p strong styles strong inside p; p, strong styles every p and every strong."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 15; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng màu theo rgb(), mã hexa, hsl() và tên màu.",
      "en": "Writes colours correctly with rgb(), hex, hsl() and names."
     },
     {
      "vi": "Đặt được màu chữ, màu nền, khung viền.",
      "en": "Sets text colour, background and border."
     },
     {
      "vi": "Dùng và giải thích được bốn bộ chọn quan hệ.",
      "en": "Uses and explains the four relationship selectors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng hue, saturation, lightness, sibling, descendant.",
      "en": "Uses hue, saturation, lightness, sibling and descendant correctly."
     },
     {
      "vi": "Giải thích bằng because, only.",
      "en": "Explains with because and only."
     }
    ],
    "exit": [
     {
      "vi": "Viết mẫu: trang nền vàng nhạt, chữ navy.",
      "en": "Write a rule: light yellow page, navy text."
     },
     {
      "vi": "h1 + p chọn phần tử nào?",
      "en": "What does h1 + p pick?"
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
     "vi": "Đặt tình huống tô trang theo màu áo đội; dự đoán ba cách viết có cùng một màu không.",
     "en": "Set the kit-colour problem; predict whether three colour codes are the same colour."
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
     "vi": "Thử ví dụ màu chữ, nền, khung viền; thay em ~ strong bằng em + strong, p > strong trong ví dụ Tim Berners-Lee.",
     "en": "Try the text, background and border example; swap em ~ strong for em + strong and p > strong in the Tim Berners-Lee example."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai15.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai15.html; observation table."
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
     "vi": "Đổi màu áo đội từ RGB sang hexa; so sánh phạm vi của bốn bộ chọn quan hệ.",
     "en": "Convert the kit colours from RGB to hex; compare the reach of the four relationship selectors."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng đổi màu.",
     "en": "Try-it cell, conversion table."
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
     "vi": "Kiến thức: tạo màu cho chữ và nền",
     "en": "Explain: colouring text and backgrounds"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu hệ màu RGB, HSL, mã hexa, tên màu, thuộc tính màu và bộ chọn quan hệ song ngữ; đọc mã mẫu.",
     "en": "State RGB, HSL, hex codes, colour names, colour properties and relationship selectors in both languages; read sample code."
    },
    "noiDung": {
     "vi": "rgb(r, g, b); #rrggbb; hsl(h, s%, l%); color; background-color; border; E F; E > F; E + F; E ~ F.",
     "en": "rgb(r, g, b); #rrggbb; hsl(h, s%, l%); color; background-color; border; E F; E > F; E + F; E ~ F."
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
     "vi": "Phản biện mẫu CSS do AI viết dùng h1 ~ p khi chỉ muốn đoạn ngay sau tiêu đề.",
     "en": "Question AI CSS that uses h1 ~ p when only the paragraph right after the heading should change."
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
     "vi": "Luyện tập đổi mã màu, chọn bộ chọn; tô màu trang đội bóng; củng cố từ vựng.",
     "en": "Practise colour codes and selectors; colour the team page; review vocabulary."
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
    "vi": "Bài 15. Tạo màu cho chữ và nền",
    "en": "Lesson 15. Colouring text and backgrounds"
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
      "vi": "Tô trang đội bóng theo màu áo đội → thử màu chữ, nền, khung viền và bộ chọn quan hệ trên trang tự học → đổi màu RGB sang mã hexa, so sánh E F, E > F, E + F, E ~ F → phản biện mẫu CSS do AI viết dùng ~ thay cho +",
      "en": "Colour the team page in the team's kit colours → try text, background and border colours and relationship selectors on the self-study page → convert RGB to hex and compare E F, E > F, E + F, E ~ F → question AI CSS that uses ~ instead of +"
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
     "Good morning, class. Our team plays in teal and gold. Today we paint the team website in those colours and learn the many ways CSS writes a colour.",
     "Chào cả lớp. Đội bóng của ta mặc áo xanh mòng két và vàng. Hôm nay ta tô website của đội theo màu đó và học các cách CSS viết một màu."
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
     "hue",
     "/hjuː/",
     "vùng màu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai15.html (ô thử mã HTML, CSS: màu chữ, nền, khung viền; ví dụ em ~ strong; trang Tim Berners-Lee). Màu hiển thị có thể hơi khác giữa các màn hình, nhưng mã màu thì như nhau. Bài cũ (tin12-bai15) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các cách biểu diễn màu (RGB, hexa, HSL, tên màu); thuộc tính color, background-color, border; bộ chọn E F, E > F, E + F, E ~ F.",
       "en": "**Recognise** the ways to write colours (RGB, hex, HSL, names); the color, background-color and border properties; the E F, E > F, E + F and E ~ F selectors."
      },
      {
       "vi": "**Thử, sửa mẫu màu và bộ chọn quan hệ trên trang tự học** và quan sát phần tử nào đổi màu.",
       "en": "**Try and edit colour rules and relationship selectors on the self-study page** and see which elements change."
      },
      {
       "vi": "**Đổi màu RGB sang hexa và giải thích bằng tiếng Việt và tiếng Anh** các bộ chọn quan hệ.",
       "en": "**Convert RGB to hex and explain the relationship selectors in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá mẫu CSS do AI viết**: phát hiện dùng ~ thay cho +.",
       "en": "**Judge CSS written by AI**: spot ~ used instead of +."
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
         "vi": "Tình huống màu áo đội; dự đoán",
         "en": "The team colours; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử màu và bộ chọn trên trang tự học",
         "en": "Try colours and selectors on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Đổi RGB sang hexa; so sánh bộ chọn quan hệ",
         "en": "Convert RGB to hex; compare relationship selectors"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Hệ màu, thuộc tính màu, bộ chọn song ngữ",
         "en": "Colour systems, colour properties and selectors in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mẫu CSS của AI",
         "en": "Fix the AI CSS"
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
         "vi": "Chọn màu chữ và nền tương phản để ai cũng đọc được.",
         "en": "Choose contrasting text and background colours so everyone can read."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI gợi ý bảng màu cho trang, rồi tự đổi mã và kiểm tra trên trình duyệt.",
         "en": "Ask AI for a colour palette, then convert the codes and check them in a browser."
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
         "vi": "hue",
         "en": "hue"
        },
        {
         "vi": "/hjuː/",
         "en": "/hjuː/"
        },
        {
         "vi": "vùng màu",
         "en": "vùng màu"
        }
       ],
       [
        {
         "vi": "saturation",
         "en": "saturation"
        },
        {
         "vi": "/ˌsætʃəˈreɪʃn/",
         "en": "/ˌsætʃəˈreɪʃn/"
        },
        {
         "vi": "độ bão hoà",
         "en": "độ bão hoà"
        }
       ],
       [
        {
         "vi": "lightness",
         "en": "lightness"
        },
        {
         "vi": "/ˈlaɪtnəs/",
         "en": "/ˈlaɪtnəs/"
        },
        {
         "vi": "độ sáng",
         "en": "độ sáng"
        }
       ],
       [
        {
         "vi": "hexadecimal",
         "en": "hexadecimal"
        },
        {
         "vi": "/ˌheksəˈdesɪml/",
         "en": "/ˌheksəˈdesɪml/"
        },
        {
         "vi": "hệ thập lục phân (hệ 16)",
         "en": "hệ thập lục phân (hệ 16)"
        }
       ],
       [
        {
         "vi": "background",
         "en": "background"
        },
        {
         "vi": "/ˈbækɡraʊnd/",
         "en": "/ˈbækɡraʊnd/"
        },
        {
         "vi": "nền",
         "en": "nền"
        }
       ],
       [
        {
         "vi": "border",
         "en": "border"
        },
        {
         "vi": "/ˈbɔːdə/",
         "en": "/ˈbɔːdə/"
        },
        {
         "vi": "khung viền",
         "en": "khung viền"
        }
       ],
       [
        {
         "vi": "descendant",
         "en": "descendant"
        },
        {
         "vi": "/dɪˈsendənt/",
         "en": "/dɪˈsendənt/"
        },
        {
         "vi": "con cháu",
         "en": "con cháu"
        }
       ],
       [
        {
         "vi": "sibling",
         "en": "sibling"
        },
        {
         "vi": "/ˈsɪblɪŋ/",
         "en": "/ˈsɪblɪŋ/"
        },
        {
         "vi": "anh em (cùng cha)",
         "en": "anh em (cùng cha)"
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
     "hue",
     "/hjuː/",
     "vùng màu"
    ],
    [
     "saturation",
     "/ˌsætʃəˈreɪʃn/",
     "độ bão hoà"
    ],
    [
     "lightness",
     "/ˈlaɪtnəs/",
     "độ sáng"
    ],
    [
     "hexadecimal",
     "/ˌheksəˈdesɪml/",
     "hệ thập lục phân (hệ 16)"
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
    "vi": "Tình huống: tô trang theo màu áo đội",
    "en": "Problem: the team colours on the page"
   },
   "khoi": [
    {
     "p": {
      "vi": "Áo đội 12A1 màu xanh mòng két (teal), số áo màu vàng (gold). Em muốn trang của đội có tiêu đề chữ trắng trên nền teal, nền trang vàng nhạt, mỗi đoạn văn có khung viền teal.",
      "en": "12A1's shirts are teal with gold numbers. You want the team page to have white headings on a teal background, a pale yellow page and a teal border round each paragraph."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Màu",
        "en": "Colour"
       },
       {
        "vi": "Tên",
        "en": "Name"
       },
       {
        "vi": "RGB",
        "en": "RGB"
       }
      ],
      "hang": [
       [
        {
         "vi": "Xanh mòng két",
         "en": "Teal"
        },
        {
         "vi": "teal",
         "en": "teal"
        },
        {
         "vi": "rgb(0, 128, 128)",
         "en": "rgb(0. 128. 128)"
        }
       ],
       [
        {
         "vi": "Vàng",
         "en": "Gold"
        },
        {
         "vi": "gold",
         "en": "gold"
        },
        {
         "vi": "rgb(255, 215, 0)",
         "en": "rgb(255. 215. 0)"
        }
       ],
       [
        {
         "vi": "Trắng",
         "en": "White"
        },
        {
         "vi": "white",
         "en": "white"
        },
        {
         "vi": "rgb(255, 255, 255)",
         "en": "rgb(255. 255. 255)"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thuộc tính nào đặt màu nền của một phần tử?",
       "en": "Which property sets an element's background colour?"
      },
      "chon": [
       {
        "vi": "background-color",
        "en": "background-color"
       },
       {
        "vi": "color",
        "en": "color"
       },
       {
        "vi": "border",
        "en": "border"
       },
       {
        "vi": "font-color",
        "en": "font-color"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "color là màu chữ; background-color là màu nền; border là khung viền.",
       "en": "color is the text colour; background-color is the background; border is the border."
      }
     }
    }
   ],
   "giang": [
    [
     "Colours give a site its identity.",
     "Màu sắc tạo nên bản sắc của website."
    ]
   ],
   "meo": "Có thể cho học sinh xem website một câu lạc bộ bóng đá dùng màu áo đội."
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
      "vi": "Ba mẫu h1 {color: rgb(255, 0, 0);}, h1 {color: #FF0000;} và h1 {color: hsl(0, 100%, 50%);} cho tiêu đề màu gì?",
      "en": "What colour do h1 {color: rgb(255, 0, 0);}, h1 {color: #FF0000;} and h1 {color: hsl(0, 100%, 50%);} give the heading?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ba màu đỏ khác nhau.",
       "en": "A. Three different reds."
      },
      {
       "vi": "B. Cùng một màu đỏ, chỉ khác cách viết.",
       "en": "B. The same red, written three ways."
      },
      {
       "vi": "C. Chỉ cách viết rgb đúng.",
       "en": "C. Only the rgb form works."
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
   "meo": "Đáp án B: RGB, hexa, HSL là ba cách viết cùng màu."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử màu và bộ chọn trên trang tự học",
    "en": "Try colours and selectors on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tạo màu cho chữ và nền – trang tự học Tin 12 Bài 15 (ô thử mã HTML, CSS)",
       "en": "Colouring text and backgrounds – Tin 12 Lesson 15 self-study page (HTML and CSS try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai15.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (màu chữ, nền, khung viền; trang Tim Berners-Lee).",
      "ds": [
       {
        "vi": "Ví dụ màu chữ, nền, khung viền: Thử mã này, đổi navy thành #008080 và solid thành dashed.",
        "en": "The text, background and border example: Try this code, change navy to #008080 and solid to dashed."
       },
       {
        "vi": "Trang Tim Berners-Lee (Thực hành): đổi em + strong thành em ~ strong, những chữ nào đổi nền?",
        "en": "The Tim Berners-Lee page (Practice): change em + strong to em ~ strong; which words get the background?"
       },
       {
        "vi": "Đổi h1 + p thành h1 ~ p rồi Xem trang: đoạn nào có nền xanh nhạt?",
        "en": "Change h1 + p to h1 ~ p and view the page: which paragraphs get the pale blue background?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The style goes to the last element in the selector.",
     "Mẫu áp dụng cho phần tử đứng cuối bộ chọn."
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
        "vi": "Bộ chọn",
        "en": "Selector"
       },
       {
        "vi": "Phần tử được tô (ví dụ Tim Berners-Lee)",
        "en": "Elements styled (Tim Berners-Lee example)"
       }
      ],
      "hang": [
       [
        {
         "vi": "p strong",
         "en": "p strong"
        },
        {
         "vi": "cả hai strong (con cháu của p)",
         "en": "both strong elements (descendants of p)"
        }
       ],
       [
        {
         "vi": "p > strong",
         "en": "p > strong"
        },
        {
         "vi": "cả hai strong (con trực tiếp của p)",
         "en": "both strong elements (direct children of p)"
        }
       ],
       [
        {
         "vi": "em + strong",
         "en": "em + strong"
        },
        {
         "vi": "chỉ Tim Berners-Lee (ngay sau em)",
         "en": "only Tim Berners-Lee (right after em)"
        }
       ],
       [
        {
         "vi": "em ~ strong",
         "en": "em ~ strong"
        },
        {
         "vi": "Tim Berners-Lee và CERN (đứng sau em)",
         "en": "Tim Berners-Lee and CERN (after em)"
        }
       ],
       [
        {
         "vi": "h1 + p / h1 ~ p",
         "en": "h1 + p / h1 ~ p"
        },
        {
         "vi": "đoạn đầu / cả hai đoạn",
         "en": "the first paragraph / both paragraphs"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Plus means right after; tilde means anywhere after.",
     "Dấu cộng là ngay sau; dấu ngã là đứng sau bất kì."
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
    "vi": "Đổi màu áo đội sang mã hexa",
    "en": "Converting the kit colours to hex"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Màu",
        "en": "Colour"
       },
       {
        "vi": "RGB",
        "en": "RGB"
       },
       {
        "vi": "Hexa",
        "en": "Hex"
       }
      ],
      "hang": [
       [
        {
         "vi": "orange",
         "en": "orange"
        },
        {
         "vi": "rgb(255, 165, 0)",
         "en": "rgb(255. 165. 0)"
        },
        {
         "vi": "#FFA500",
         "en": "#FFA500"
        }
       ],
       [
        {
         "vi": "gold",
         "en": "gold"
        },
        {
         "vi": "rgb(255, 215, 0)",
         "en": "rgb(255. 215. 0)"
        },
        {
         "vi": "#FFD700",
         "en": "#FFD700"
        }
       ],
       [
        {
         "vi": "teal",
         "en": "teal"
        },
        {
         "vi": "rgb(0, 128, 128)",
         "en": "rgb(0. 128. 128)"
        },
        {
         "vi": "#008080",
         "en": "#008080"
        }
       ],
       [
        {
         "vi": "crimson",
         "en": "crimson"
        },
        {
         "vi": "rgb(220, 20, 60)",
         "en": "rgb(220. 20. 60)"
        },
        {
         "vi": "#DC143C",
         "en": "#DC143C"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Cách đổi: mỗi số từ 0 đến 255 viết thành hai chữ số hệ 16, ví dụ 215 = 13 × 16 + 7 = D7, 20 = 1 × 16 + 4 = 14. Kết luận: màu chữ color được kế thừa; border không kế thừa; nền con mặc định trong suốt nên thấy nền của cha.",
      "en": "How: write each number 0–255 as two hexadecimal digits, e.g. 215 = 13 × 16 + 7 = D7 and 20 = 1 × 16 + 4 = 14. Conclusion: color is inherited; border isn't; a child's background is transparent by default, so the parent's shows through."
     }
    }
   ],
   "giang": [
    [
     "Each pair of hex digits is one colour channel.",
     "Mỗi cặp chữ số hexa là một kênh màu."
    ]
   ],
   "meo": "Năng lực số: chọn màu tương phản để người xem đọc rõ."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Hệ màu, thuộc tính màu và bộ chọn quan hệ",
    "en": "Colour systems, colour properties, relationship selectors"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "RGB: rgb(r, g, b), mỗi thành phần 0–255, có 256³ = 16 777 216 màu; mã hexa #rrggbb (viết gọn #F00 = #FF0000). HSL: hsl(vùng màu 0–360, độ bão hoà %, độ sáng %). Khoảng 140 tên màu tiếng Anh.",
       "en": "RGB: rgb(r, g, b), each part 0–255, giving 256³ = 16,777,216 colours; hex #rrggbb (short form #F00 = #FF0000). HSL: hsl(hue 0–360, saturation %, lightness %). About 140 English colour names."
      },
      {
       "vi": "color màu chữ (kế thừa); background-color màu nền; border: độ dày kiểu nét màu, ví dụ 2px solid teal (không kế thừa).",
       "en": "color for text (inherited); background-color for the background; border: width style colour, e.g. 2px solid teal (not inherited)."
      },
      {
       "vi": "Bộ chọn quan hệ, áp dụng cho F: E F con cháu; E > F con trực tiếp; E + F anh em liền ngay sau; E ~ F anh em đứng sau.",
       "en": "Relationship selectors, applied to F: E F descendant; E > F direct child; E + F next sibling; E ~ F any later sibling."
      }
     ]
    }
   ],
   "giang": [
    [
     "Hue, saturation, lightness.",
     "Vùng màu, độ bão hoà, độ sáng."
    ]
   ],
   "lenh": [
    [
     "Read this rule aloud in English.",
     "Đọc to mẫu này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "sibling",
     "/ˈsɪblɪŋ/",
     "anh em (cùng cha)"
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
    "vi": "Mã mẫu: trang màu áo đội",
    "en": "Sample code: the kit-colour page"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> body {background-color: #FFFFE0; color: navy;} h1 {color: white; background-color: teal; text-align: center;} p {border: 2px solid teal;} h1 + p {background-color: #E0F7FA;} strong {color: #DC143C;} </style> <h1>Đội bóng 12A1</h1> <p>Áo <strong>teal</strong>, số áo vàng.</p> <p>Sân nhà: sân trường.</p>",
      "en": "<style> body {background-color: #FFFFE0; color: navy;} h1 {color: white; background-color: teal; text-align: center;} p {border: 2px solid teal;} h1 + p {background-color: #E0F7FA;} strong {color: #DC143C;} </style> <h1>Team 12A1</h1> <p>Kit: <strong>teal</strong>, gold numbers.</p> <p>Home ground: the school pitch.</p>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: tiêu đề trắng trên nền teal, hai đoạn văn có khung teal, chỉ đoạn đầu có nền xanh nhạt.",
       "en": "Paste it into a try-it cell and view the page: a white heading on teal, a teal border on both paragraphs, and a pale blue background on the first only."
      },
      {
       "vi": "Chữ teal trong strong màu đỏ thẫm; khung của p không bao quanh strong.",
       "en": "The word teal in strong is crimson; the p border doesn't wrap the strong."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "h1 + p picks only the paragraph right after the heading.",
     "h1 + p chỉ chọn đoạn ngay sau tiêu đề."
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
    "vi": "Mẫu CSS này của AI đúng hay sai?",
    "en": "Is this AI CSS right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: chỉ đoạn văn đứng ngay sau tiêu đề có nền xanh nhạt. Chatbot viết: <style> h1 ~ p {background-color: lightblue;} </style> <h1>Đội bóng</h1> <p>Giới thiệu.</p> <p>Lịch tập.</p>",
      "en": "Task: only the paragraph right after the heading gets a light blue background. A chatbot writes: <style> h1 ~ p {background-color: lightblue;} </style> <h1>Đội bóng</h1> <p>Giới thiệu.</p> <p>Lịch tập.</p>"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao cả hai đoạn văn đều có nền xanh nhạt?",
       "en": "Why do both paragraphs get the light blue background?"
      },
      "chon": [
       {
        "vi": "h1 ~ p chọn mọi p đứng sau h1 cùng cha; muốn chỉ đoạn ngay sau thì dùng h1 + p.",
        "en": "h1 ~ p selects every p after the h1 with the same parent; for just the next one, use h1 + p."
       },
       {
        "vi": "Vì lightblue không phải tên màu.",
        "en": "Because lightblue isn't a colour name."
       },
       {
        "vi": "Vì phải viết h1 > p.",
        "en": "Because it should be h1 > p."
       },
       {
        "vi": "Vì nền được kế thừa.",
        "en": "Because backgrounds are inherited."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã: hai đoạn cùng xanh. Sửa thành h1 + p. h1 > p không chọn gì vì p không nằm trong h1.",
       "en": "Paste the AI code into a try-it cell: both paragraphs are blue. Fix it to h1 + p. h1 > p selects nothing because p isn't inside h1."
      }
     }
    }
   ],
   "giang": [
    [
     "One symbol changes which elements are picked.",
     "Một kí hiệu làm thay đổi phần tử được chọn."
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
       "vi": "Mã hexa của rgb(0, 128, 128) là gì?",
       "en": "What is the hex code for rgb(0, 128, 128)?"
      },
      "chon": [
       {
        "vi": "#008080",
        "en": "#008080"
       },
       {
        "vi": "#080800",
        "en": "#080800"
       },
       {
        "vi": "#00FFFF",
        "en": "#00FFFF"
       },
       {
        "vi": "#808000",
        "en": "#808000"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "128 = 8 × 16 + 0 = 80, nên rgb(0, 128, 128) = #008080 (teal).",
       "en": "128 = 8 × 16 + 0 = 80, so rgb(0, 128, 128) = #008080 (teal)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 15 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tô màu website của đội",
    "en": "Colour the team website"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: thêm vào tệp doi_bong.css màu nền trang, màu tiêu đề và khung viền theo màu áo đội lớp em, viết mỗi màu bằng mã hexa.",
       "en": "At home: add a page background, heading colours and borders in your class's kit colours to doi_bong.css, writing each colour as a hex code."
      },
      {
       "vi": "Dùng h2 + p để đoạn mở đầu mỗi mục có nền khác.",
       "en": "Use h2 + p to give each section's opening paragraph a different background."
      },
      {
       "vi": "Dùng công cụ chọn màu của trình duyệt để tìm mã màu từ ảnh áo đội.",
       "en": "Use the browser's colour picker to find codes from a photo of the kit."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao chữ vàng trên nền trắng khó đọc? Chọn cặp màu chữ và nền nào cho dễ đọc?",
      "en": "Discuss: why is yellow text on white hard to read? Which text and background pairs read well?"
     }
    }
   ],
   "giang": [
    [
     "Choose colours with strong contrast.",
     "Chọn cặp màu tương phản rõ."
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
        "hue",
        "vùng màu"
       ],
       [
        "saturation",
        "độ bão hoà"
       ],
       [
        "lightness",
        "độ sáng"
       ],
       [
        "hexadecimal",
        "hệ thập lục phân (hệ 16)"
       ],
       [
        "background",
        "nền"
       ],
       [
        "border",
        "khung viền"
       ],
       [
        "descendant",
        "con cháu"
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
       "vi": "Viết mẫu cho mọi tiêu đề h2 chữ trắng trên nền teal.",
       "en": "Write a rule for every h2: white text on teal."
      },
      {
       "vi": "Viết rgb(255, 0, 0) bằng mã hexa.",
       "en": "Write rgb(255, 0, 0) as a hex code."
      },
      {
       "vi": "E + F chọn phần tử nào?",
       "en": "Which element does E + F select?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: h2 {color: white; background-color: teal;}. Câu 2: #FF0000. Câu 3: F đứng ngay sau E, cùng cha.",
      "en": "Answer to question 1: h2 {color: white; background-color: teal;}. Question 2: #FF0000. Question 3: the F right after E, with the same parent."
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
      "vi": "Bài sau: định dạng khung. Về nhà tô màu website của đội và làm đề tự luyện.",
      "en": "Next lesson: the box model. At home, colour the team website and do the practice test."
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
