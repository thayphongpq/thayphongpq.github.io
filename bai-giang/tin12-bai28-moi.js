/* Bài giảng song ngữ – Bài 28. Thực hành tổng hợp – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai28.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: yêu cầu sản phẩm: ít nhất 3–4 bài viết, đa phương tiện, đủ đầu, thân, chân trang, có liên kết, thanh điều hướng có bảng chọn tới trang con, có biểu mẫu, tư liệu được phép và ghi nguồn. Kéo thả trang để đổi thứ tự, kéo lệch phải để thành trang con. Cài đặt → Điều hướng → Chế độ Trên cùng hoặc Bên cạnh. Giao diện: chọn mẫu. Xuất bản dạng sites.google.com/view/ten-trang-web; sửa xong phải Xuất bản lại.
   Bài cũ tin12-bai28 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai28-moi",
 "tomTat": "../tin-hoc/tin12-bai28.html",
 "tieuDe": {
  "vi": "Bài 28. Thực hành tổng hợp (khung Góc Lý Tin)",
  "en": "Lesson 28. Final practice (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 yêu cầu sản phẩm, bốn nhiệm vụ, sắp xếp trang; tiết 2 điều hướng, giao diện, xuất bản, đánh giá (thầy đối chiếu PPCT giúp; phần xây dựng có thể làm thêm ở nhà)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính có Internet, tài khoản Google của trường, máy chiếu; bản thiết kế của nhóm; phiếu tiêu chí đánh giá.",
     "en": "Computers with Internet and school Google accounts, a projector; each group's design; evaluation sheets."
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
    "vi": "Mức 3: HS đọc tên lệnh bằng tiếng Anh (Pages, Settings, Navigation, Top, Side, Themes, Preview, Publish), dùng mẫu câu thuyết minh sản phẩm và nhận xét sản phẩm nhóm bạn; bảng từ (slide 4), Worksheet 28. Lớp mới làm quen: Mức 2 – thuyết minh tiếng Việt, đọc tên phần bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – thuyết minh toàn bộ bằng tiếng Anh.",
    "en": "Level 3: Ss read command names in English (Pages, Settings, Navigation, Top, Side, Themes, Preview, Publish) and use phrases to present their product and review other groups; word list (slide 4), Worksheet 28. New classes: Level 2 – present in Vietnamese, read part names in English. Advanced classes: Level 4 – the whole presentation in English."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 28; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "theme",
     "am": "/θiːm/",
     "nghia": "mẫu giao diện",
     "cau": "Choose a simple theme for the whole site."
    },
    {
     "tu": "preview",
     "am": "/ˈpriːvjuː/",
     "nghia": "xem trước",
     "cau": "Preview the site on a phone screen."
    },
    {
     "tu": "publish",
     "am": "/ˈpʌblɪʃ/",
     "nghia": "xuất bản",
     "cau": "Publish again after every change."
    },
    {
     "tu": "drag and drop",
     "am": "/ˌdræɡ ən ˈdrɒp/",
     "nghia": "kéo thả",
     "cau": "Drag and drop the page under Highlands."
    },
    {
     "tu": "level",
     "am": "/ˈlevl/",
     "nghia": "cấp",
     "cau": "Cu Chi moves up one level."
    },
    {
     "tu": "share",
     "am": "/ʃeə/",
     "nghia": "chia sẻ",
     "cau": "Share the site with your group to edit together."
    },
    {
     "tu": "present",
     "am": "/prɪˈzent/",
     "nghia": "trình bày, thuyết minh",
     "cau": "Each group presents its website."
    },
    {
     "tu": "criterion",
     "am": "/kraɪˈtɪəriən/",
     "nghia": "tiêu chí",
     "cau": "Navigation is one criterion in the rubric."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Giới thiệu sản phẩm",
       "en": "Presenting a product"
      },
      "mau": [
       "Our website is about our hometown.",
       "It is for students and visitors."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả điểm nổi bật, khó khăn",
       "en": "Describing highlights and problems"
      },
      "mau": [
       "The best part is the map of local food.",
       "We had problems with big photos, so we resized them."
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận xét sản phẩm nhóm bạn",
       "en": "Giving feedback"
      },
      "mau": [
       "The navigation is clear and easy to use.",
       "You could add sources for the photos."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi thuyết minh sản phẩm và nhận xét theo bảng tiêu chí.",
     "en": "Ss use English to present their products and give feedback with the rubric."
    }
   },
   "c4": {
    "content": {
     "vi": "Quy trình xây dựng trang web; yêu cầu sản phẩm; đổi thứ tự, cấp của trang; chế độ thanh điều hướng; mẫu giao diện; xem trước, xuất bản; đánh giá.",
     "en": "The website process; product requirements; reordering pages and changing levels; navigation modes; themes; preview and publish; review."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để thuyết minh và nhận xét.",
     "en": "Use the frames in b) to present and give feedback."
    },
    "cognition": {
     "vi": "Lập kế hoạch dự án, phân công; tự đánh giá và đánh giá chéo theo tiêu chí.",
     "en": "Plan the project and share tasks; self- and peer-review with criteria."
    },
    "culture": {
     "vi": "Hợp tác trong nhóm; tôn trọng bản quyền và quyền riêng tư khi xuất bản.",
     "en": "Teamwork; respect copyright and privacy when publishing."
    }
   },
   "phieu": {
    "tomTat": [
     "Four tasks: choose a topic → analyse and design → build with Google Sites → present the product.",
     "The site needs 3–4 short articles, multimedia, a clear layout, links, a navigation bar with subpages and a form.",
     "Drag pages in the Pages list to change their order and level; Settings → Navigation sets Top or Side mode; Themes styles the whole site.",
     "Preview on phone, tablet and large screens, then Publish; publish again after every change."
    ],
    "viDu": {
     "de": "Make Cu Chi its own menu item and show the menu at the side.",
     "buoc": [
      "Step 1 – Pages: drag Cu Chi to the left, out of South East; it moves up one level.",
      "Step 2 – Settings (gear) → Navigation → Mode: Side.",
      "Step 3 – Preview on a phone screen, then Publish again."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where do you switch the navigation bar between Top and Side?",
      "chon": [
       "Themes",
       "Settings → Navigation",
       "Insert → Button",
       "Pages → + New page"
      ],
      "dung": 1,
      "dap": "B. Settings → Navigation."
     },
     {
      "loai": "ghep",
      "de": "Match each lesson with its skill.",
      "cap": [
       [
        "Lesson 23",
        "Planning and design"
       ],
       [
        "Lesson 24",
        "The header"
       ],
       [
        "Lesson 26",
        "Subpages and links"
       ],
       [
        "Lesson 27",
        "Forms"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Dragging a page to the right under another page makes it a subpage.",
        "dung": true
       },
       {
        "en": "A theme changes only the home page.",
        "dung": false
       },
       {
        "en": "Visitors see your edits without publishing again.",
        "dung": false
       },
       {
        "en": "You should preview the site in phone mode too.",
        "dung": true
       }
      ],
      "dap": "T – F – F – T."
     },
     {
      "loai": "tinh",
      "de": "A group gets 2, 2, 1, 2, 1 for five criteria (0–2 each). What is the total out of 10?",
      "dap": "2 + 2 + 1 + 2 + 1 = 8 out of 10."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should choose a theme early.",
      "dap": "A new theme can change the colours and fonts you set block by block, so choosing it early saves work."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 28; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lập được bản thiết kế trang web theo chủ đề tự chọn.",
      "en": "Makes a design for a website on a chosen topic."
     },
     {
      "vi": "Xây dựng được trang web đáp ứng yêu cầu sản phẩm; đổi được thứ tự, cấp trang, chế độ điều hướng, mẫu giao diện.",
      "en": "Builds a site that meets the requirements; changes page order and level, navigation mode and theme."
     },
     {
      "vi": "Xem trước, xuất bản và thuyết minh được sản phẩm.",
      "en": "Previews, publishes and presents the product."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Thuyết minh sản phẩm bằng tiếng Anh (ít nhất ba câu).",
      "en": "Presents the product in English (at least three sentences)."
     },
     {
      "vi": "Nhận xét sản phẩm nhóm bạn bằng một câu tiếng Anh.",
      "en": "Gives one sentence of feedback in English."
     }
    ],
    "exit": [
     {
      "vi": "Kể bốn nhiệm vụ của bài thực hành.",
      "en": "Name the four tasks of the project."
     },
     {
      "vi": "Vì sao phải xem trước ở chế độ điện thoại?",
      "en": "Why preview in phone mode?"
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
     "vi": "Đặt tình huống dự án cuối chủ đề; tóm tắt quy trình; dự đoán điều cần làm sau mỗi lần sửa.",
     "en": "Set the final project; summarise the process; predict what to do after each edit."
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
     "vi": "Làm Nhiệm vụ 1–3: chọn chủ đề, lập thiết kế, xây dựng website trên Google Sites (chia sẻ quyền sửa trong nhóm).",
     "en": "Do Tasks 1–3: choose a topic, design, build in Google Sites (share editing within the group)."
    },
    "noiDung": {
     "vi": "Google Sites; trang tin-hoc/tin12-bai28.html.",
     "en": "Google Sites; page tin-hoc/tin12-bai28.html."
    },
    "sanPham": {
     "vi": "Website của nhóm.",
     "en": "The group's website."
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
     "vi": "Hoàn thiện: kéo thả trang, chế độ điều hướng, mẫu giao diện; xem trước ba kích thước màn hình; đối chiếu bảng yêu cầu.",
     "en": "Finish: drag pages, navigation mode, theme; preview at three screen sizes; check against the requirements."
    },
    "noiDung": {
     "vi": "Bảng yêu cầu sản phẩm.",
     "en": "Product requirements table."
    },
    "sanPham": {
     "vi": "Bảng tự kiểm tra.",
     "en": "A self-check table."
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
     "vi": "Kiến thức: thực hành tổng hợp xây dựng website",
     "en": "Explain: building a complete website"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu quy trình bốn nhiệm vụ, cách đổi vị trí, cấp trang, chế độ điều hướng, xuất bản.",
     "en": "State the four-task process, reordering, re-levelling, navigation mode and publishing."
    },
    "noiDung": {
     "vi": "Bảng trên trang tự học.",
     "en": "Tables on the self-study page."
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
     "vi": "Phản biện câu AI nói không cần xuất bản lại.",
     "en": "Question the AI saying no republishing is needed."
    },
    "noiDung": {
     "vi": "Câu trả lời của AI, trang tự học.",
     "en": "The AI answer and the self-study page."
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
     "vi": "Xuất bản, thuyết minh, đánh giá chéo theo tiêu chí; củng cố từ vựng.",
     "en": "Publish, present and peer-review with criteria; review vocabulary."
    },
    "noiDung": {
     "vi": "Phiếu tiêu chí, ghép thẻ, phiếu ra lớp.",
     "en": "Criteria sheet, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Website xuất bản, bài thuyết minh, phiếu đánh giá.",
     "en": "A published site, a presentation and evaluation sheets."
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
    "vi": "Bài 28. Thực hành tổng hợp",
    "en": "Lesson 28. Final practice"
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
      "vi": "Mỗi nhóm hoàn thiện và xuất bản một website theo chủ đề tự chọn; nhóm mẫu làm “CLB bóng đá trường em” → làm theo bốn nhiệm vụ của trang tự học: chọn chủ đề, thiết kế, xây dựng trên Google Sites, thuyết minh → hoàn thiện: đổi vị trí, cấp trang, chế độ thanh điều hướng, mẫu giao diện, xem trước, xuất bản → đánh giá chéo theo tiêu chí → phản biện câu trả lời của AI rằng sửa xong người xem tự thấy, không cần xuất bản lại",
      "en": "Each group finishes and publishes a website on a topic of its choice; the model group does “Our school football club” → follow the four tasks on the self-study page: choose a topic, design, build in Google Sites, present → finish: reorder and re-level pages, navigation mode, theme, preview, publish → peer-review with criteria → question an AI that says edits appear without republishing"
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
     "Good morning, class. This is our final match in the website project. Each group finishes, publishes and presents its own site, and we judge them like referees: fairly, with clear criteria.",
     "Chào cả lớp. Đây là trận chung kết của dự án website. Mỗi nhóm hoàn thiện, xuất bản và giới thiệu website của mình, còn cả lớp chấm như trọng tài: công bằng, theo tiêu chí rõ ràng."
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
     "theme",
     "/θiːm/",
     "mẫu giao diện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai28.html (bốn nhiệm vụ, yêu cầu sản phẩm, hoàn thiện trang web, lỗi thường gặp, bảng tiêu chí đánh giá). Bài thực hành tổng hợp nhiều tiết; chủ đề bóng đá là một gợi ý, các nhóm được chọn chủ đề khác. Nhắc học sinh không đưa thông tin cá nhân, ảnh bạn bè chưa được đồng ý lên trang xuất bản; chọn phạm vi người xem phù hợp khi xuất bản. Bài cũ (tin12-bai28) vẫn giữ để so sánh."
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
       "vi": "**Vận dụng** các bước chuẩn bị, thiết kế, kĩ năng ở Bài 23–27 để xây dựng hoàn chỉnh website theo chủ đề tự chọn.",
       "en": "**Apply** the preparation, design and skills from Lessons 23–27 to build a complete themed website."
      },
      {
       "vi": "**Thay đổi** vị trí, cấp trang, chế độ thanh điều hướng, mẫu giao diện; xem trước và xuất bản.",
       "en": "**Change** page order and level, the navigation mode and the theme; preview and publish."
      },
      {
       "vi": "**Thuyết minh** sản phẩm bằng tiếng Việt và giới thiệu ngắn bằng tiếng Anh; đánh giá theo tiêu chí.",
       "en": "**Present** the product in Vietnamese with a short English introduction; evaluate with criteria."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI** về xuất bản.",
       "en": "**Judge an AI answer** about publishing."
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
         "vi": "Tình huống dự án website cuối chủ đề; dự đoán",
         "en": "The final website project; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Bốn nhiệm vụ theo trang tự học",
         "en": "The four tasks on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Hoàn thiện, xem trước, kiểm tra yêu cầu",
         "en": "Finish, preview and check requirements"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy trình xây dựng website song ngữ",
         "en": "The website process in two languages"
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
         "vi": "Thuyết minh, đánh giá chéo",
         "en": "Present and peer-review"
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
         "vi": "Tạo và xuất bản sản phẩm số; cộng tác trực tuyến; tôn trọng bản quyền, quyền riêng tư.",
         "en": "Create and publish a digital product; collaborate online; respect copyright and privacy."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Có thể nhờ AI góp ý bản thiết kế; nội dung, ảnh do nhóm tự làm hoặc được phép và ghi rõ nếu dùng AI.",
         "en": "You may ask AI for feedback on the design; content and photos are your own or licensed, and say so if AI helped."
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
         "vi": "theme",
         "en": "theme"
        },
        {
         "vi": "/θiːm/",
         "en": "/θiːm/"
        },
        {
         "vi": "mẫu giao diện",
         "en": "mẫu giao diện"
        }
       ],
       [
        {
         "vi": "preview",
         "en": "preview"
        },
        {
         "vi": "/ˈpriːvjuː/",
         "en": "/ˈpriːvjuː/"
        },
        {
         "vi": "xem trước",
         "en": "xem trước"
        }
       ],
       [
        {
         "vi": "publish",
         "en": "publish"
        },
        {
         "vi": "/ˈpʌblɪʃ/",
         "en": "/ˈpʌblɪʃ/"
        },
        {
         "vi": "xuất bản",
         "en": "xuất bản"
        }
       ],
       [
        {
         "vi": "drag and drop",
         "en": "drag and drop"
        },
        {
         "vi": "/ˌdræɡ ən ˈdrɒp/",
         "en": "/ˌdræɡ ən ˈdrɒp/"
        },
        {
         "vi": "kéo thả",
         "en": "kéo thả"
        }
       ],
       [
        {
         "vi": "level",
         "en": "level"
        },
        {
         "vi": "/ˈlevl/",
         "en": "/ˈlevl/"
        },
        {
         "vi": "cấp",
         "en": "cấp"
        }
       ],
       [
        {
         "vi": "share",
         "en": "share"
        },
        {
         "vi": "/ʃeə/",
         "en": "/ʃeə/"
        },
        {
         "vi": "chia sẻ",
         "en": "chia sẻ"
        }
       ],
       [
        {
         "vi": "present",
         "en": "present"
        },
        {
         "vi": "/prɪˈzent/",
         "en": "/prɪˈzent/"
        },
        {
         "vi": "trình bày, thuyết minh",
         "en": "trình bày, thuyết minh"
        }
       ],
       [
        {
         "vi": "criterion",
         "en": "criterion"
        },
        {
         "vi": "/kraɪˈtɪəriən/",
         "en": "/kraɪˈtɪəriən/"
        },
        {
         "vi": "tiêu chí",
         "en": "tiêu chí"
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
     "theme",
     "/θiːm/",
     "mẫu giao diện"
    ],
    [
     "preview",
     "/ˈpriːvjuː/",
     "xem trước"
    ],
    [
     "publish",
     "/ˈpʌblɪʃ/",
     "xuất bản"
    ],
    [
     "drag and drop",
     "/ˌdræɡ ən ˈdrɒp/",
     "kéo thả"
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
    "vi": "Tình huống: trận chung kết của dự án website",
    "en": "Problem: the website project final"
   },
   "khoi": [
    {
     "p": {
      "vi": "Qua Bài 23–27, các nhóm đã học đủ kĩ năng. Bây giờ mỗi nhóm hoàn thiện và xuất bản một website theo chủ đề tự chọn. Nhóm mẫu làm “CLB bóng đá trường em”: trang chủ, Đội hình (các tuyến, từng cầu thủ), Lịch thi đấu, Tin tức, Đăng kí thành viên (biểu mẫu).",
      "en": "Through Lessons 23–27 the groups have learned the skills. Now each group finishes and publishes a site on its own topic. The model group makes “Our school football club”: Home, Squad (lines, players), Fixtures, News, Join (a form)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bước nào phải làm trước khi mở Google Sites?",
       "en": "Which step comes before opening Google Sites?"
      },
      "chon": [
       {
        "vi": "Phân tích, thiết kế: ý tưởng, dàn ý, bố cục, mĩ thuật, tư liệu.",
        "en": "Analysis and design: idea, outline, layout, look, materials."
       },
       {
        "vi": "Xuất bản ngay.",
        "en": "Publish straight away."
       },
       {
        "vi": "Chọn mẫu giao diện cuối cùng.",
        "en": "Choose the theme last of all."
       },
       {
        "vi": "Không cần bước nào.",
        "en": "No step is needed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Làm ngay mà không thiết kế thì trang lộn xộn, phải làm lại nhiều lần.",
       "en": "Building without a design leads to messy pages and rework."
      }
     }
    }
   ],
   "giang": [
    [
     "Design first, then build.",
     "Thiết kế trước, làm sau."
    ]
   ],
   "meo": "Các nhóm được chọn chủ đề khác chủ đề bóng đá."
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
      "vi": "Website đã xuất bản. Nhóm sửa tỉ số trận gần nhất trên trang Lịch thi đấu. Người xem có thấy ngay tỉ số mới không?",
      "en": "The site is published. The group updates the latest score on Fixtures. Do visitors see the new score straight away?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Có, tự cập nhật.",
       "en": "A. Yes, automatically."
      },
      {
       "vi": "B. Không, phải nháy Xuất bản lại.",
       "en": "B. No, you must click Publish again."
      },
      {
       "vi": "C. Phải tạo website mới.",
       "en": "C. You must make a new site."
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
   "phut": 15,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thực hành theo trang tự học",
    "en": "Practice with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành tổng hợp – trang tự học Tin 12 Bài 28",
       "en": "Final project – Tin 12 Lesson 28 self-study page"
      },
      "url": "../tin-hoc/tin12-bai28.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, bốn nhiệm vụ, bảng yêu cầu sản phẩm, các bước hoàn thiện và xuất bản, bảng tiêu chí đánh giá, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (yêu cầu sản phẩm), mục 2 (bốn nhiệm vụ), mục 3 (đổi vị trí và cấp trang, Cài đặt → Điều hướng, Giao diện, xem trước và xuất bản), lỗi thường gặp và mục 4 (tiêu chí đánh giá).",
      "ds": [
       {
        "vi": "Nhiệm vụ 1–2: chọn chủ đề, lập bản thiết kế (ý tưởng, sơ đồ cây các trang, bố cục, phông, màu, tư liệu, câu hỏi biểu mẫu), phân công.",
        "en": "Tasks 1–2: choose a topic and design (idea, page tree, layout, fonts, colours, materials, form questions), then assign jobs."
       },
       {
        "vi": "Nhiệm vụ 3: xây dựng trên Google Sites; chọn mẫu giao diện sớm; kéo thả trang để đúng thứ tự và cấp; Cài đặt → Điều hướng chọn Trên cùng hoặc Bên cạnh.",
        "en": "Task 3: build in Google Sites; choose the theme early; drag pages into the right order and level; Settings → Navigation, Top or Side."
       },
       {
        "vi": "Xem trước ở chế độ điện thoại, máy tính bảng, màn hình lớn; nháy thử mọi liên kết, điền thử biểu mẫu; rồi Xuất bản.",
        "en": "Preview on phone, tablet and large screen; click every link and test the form; then Publish."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Pick the theme early to avoid redoing colours.",
     "Chọn mẫu giao diện sớm để khỏi chỉnh lại màu."
    ]
   ],
   "lenh": [
    [
     "Tick each requirement as you finish it.",
     "Đánh dấu từng yêu cầu khi hoàn thành."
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
    "vi": "Bảng tự kiểm tra của nhóm",
    "en": "Your group's self-check"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Yêu cầu",
        "en": "Requirement"
       },
       {
        "vi": "Website CLB",
        "en": "Club site"
       },
       {
        "vi": "Đạt",
        "en": "Done"
       }
      ],
      "hang": [
       [
        {
         "vi": "3–4 bài viết đúng chủ đề, có đa phương tiện",
         "en": "3–4 on-topic articles with media"
        },
        {
         "vi": "giới thiệu CLB, hai bài tin trận đấu, hồ sơ cầu thủ; ảnh, video, bản đồ",
         "en": "club intro, two match reports, player profiles; photos, video, map"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "Đủ đầu, thân, chân trang",
         "en": "Header, body, footer"
        },
        {
         "vi": "logo, ảnh nền sân cỏ; các khối; liên hệ, bản quyền",
         "en": "logo, pitch background; blocks; contact, copyright"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "Liên kết và thanh điều hướng có trang con",
         "en": "Links and navigation with subpages"
        },
        {
         "vi": "“Xem hồ sơ”, Đội hình ▾",
         "en": "“View profile”, Squad ▾"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "Biểu mẫu",
         "en": "A form"
        },
        {
         "vi": "Đăng kí thành viên",
         "en": "Membership sign-up"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ],
       [
        {
         "vi": "Tư liệu được phép, ghi nguồn",
         "en": "Permitted, credited materials"
        },
        {
         "vi": "ảnh CLB tự chụp, có đồng ý",
         "en": "the club's own photos, with consent"
        },
        {
         "vi": "☐",
         "en": "☐"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Check every row before publishing.",
     "Kiểm tra mọi dòng trước khi xuất bản."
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
    "vi": "Lỗi thường gặp khi hoàn thiện",
    "en": "Common faults when finishing"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hiện tượng",
        "en": "Symptom"
       },
       {
        "vi": "Cách xử lí",
        "en": "Fix"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thả nhầm trang Tin tức vào dưới Đội hình",
         "en": "News dropped under Squad by mistake"
        },
        {
         "vi": "kéo trang ra lệch trái để lên cấp",
         "en": "drag it left to move it up a level"
        }
       ],
       [
        {
         "vi": "Đổi mẫu giao diện làm màu chữ các khối thay đổi",
         "en": "Changing the theme alters block colours"
        },
        {
         "vi": "chọn mẫu giao diện sớm",
         "en": "choose the theme early"
        }
       ],
       [
        {
         "vi": "Trên điện thoại bảng lịch thi đấu bị tràn",
         "en": "The fixtures table overflows on phones"
        },
        {
         "vi": "xem trước ở chế độ điện thoại, chỉnh lại khối",
         "en": "preview on phone and adjust the block"
        }
       ],
       [
        {
         "vi": "Trang có số điện thoại, địa chỉ nhà của cầu thủ",
         "en": "A page shows players' phone numbers and addresses"
        },
        {
         "vi": "xoá thông tin cá nhân trước khi xuất bản",
         "en": "remove personal details before publishing"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: hoàn thiện gồm sắp xếp trang, điều hướng, giao diện, kiểm tra trên nhiều màn hình và bảo vệ thông tin cá nhân; mỗi lần sửa xong phải xuất bản lại.",
      "en": "Conclusion: finishing means arranging pages, navigation and theme, checking several screens and protecting personal data; republish after every edit."
     }
    }
   ],
   "giang": [
    [
     "A published site is public; protect people's privacy.",
     "Trang đã xuất bản là công khai; bảo vệ quyền riêng tư."
    ]
   ],
   "meo": "Năng lực số: sáng tạo, xuất bản sản phẩm số có trách nhiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Quy trình xây dựng và xuất bản website",
    "en": "Building and publishing a website"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Bốn nhiệm vụ: chọn chủ đề → phân tích, thiết kế → xây dựng bằng Google Sites → thuyết minh sản phẩm.",
       "en": "Four tasks: choose a topic → analyse and design → build in Google Sites → present the product."
      },
      {
       "vi": "Hoàn thiện: kéo thả trang trong bảng chọn Trang để đổi thứ tự (lên, xuống) và cấp (lệch phải thành trang con, lệch trái lên cấp); Cài đặt → Điều hướng → Chế độ Trên cùng hoặc Bên cạnh; bảng chọn Giao diện chọn mẫu, màu chủ đạo, phông chữ.",
       "en": "Finishing: drag pages in the Pages menu to reorder (up, down) and re-level (right for subpage, left to move up); Settings → Navigation → Top or Side; the Themes menu sets the theme, main colour and font."
      },
      {
       "vi": "Xem trước (con mắt) ở nhiều kích thước màn hình; Xuất bản, nhập đường dẫn sites.google.com/view/…, chọn ai được xem; sửa xong phải Xuất bản lại.",
       "en": "Preview (the eye) at several screen sizes; Publish, enter the sites.google.com/view/… path and choose who can view; republish after edits."
      }
     ]
    }
   ],
   "giang": [
    [
     "Preview, publish, republish after changes.",
     "Xem trước, xuất bản, sửa xong xuất bản lại."
    ]
   ],
   "lenh": [
    [
     "Say preview, publish and theme in English.",
     "Nói xem trước, xuất bản, giao diện bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "publish",
     "/ˈpʌblɪʃ/",
     "xuất bản"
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
    "vi": "Ví dụ: bài thuyết minh của nhóm CLB",
    "en": "Example: the club group's presentation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Website nói về CLB bóng đá trường, dành cho học sinh, phụ huynh và đội bạn.",
       "en": "The site is about the school football club, for students, parents and other teams."
      },
      {
       "vi": "Gồm trang chủ, Đội hình (4 tuyến, hồ sơ cầu thủ), Lịch thi đấu, Tin tức, Đăng kí; điểm nổi bật: bản đồ sân tập, biểu mẫu đăng kí.",
       "en": "Pages: Home, Squad (4 lines, player profiles), Fixtures, News, Join; highlights: the pitch map and sign-up form."
      },
      {
       "vi": "Khó khăn: ảnh tràn trên điện thoại; cách giải quyết: chỉnh bố cục, xem trước chế độ điện thoại. Kết bằng một đoạn giới thiệu ngắn bằng tiếng Anh.",
       "en": "Challenge: photos overflowing on phones; solution: adjusted layout and phone preview. End with a short English introduction."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Tell the story of your site in two minutes.",
     "Kể câu chuyện website của nhóm trong hai phút."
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
      "vi": "Câu hỏi: website CLB đã xuất bản, nhóm vừa sửa tỉ số và thêm ảnh trận chung kết. Bạn xem trên điện thoại vẫn thấy tỉ số cũ, vì sao? Chatbot trả lời: Google Sites tự cập nhật ngay mọi thay đổi cho người xem, chắc do điện thoại của bạn lỗi.",
      "en": "Question: the club site is published; the group just changed the score and added final photos. A friend's phone still shows the old score; why? The chatbot says: Google Sites updates every change for visitors instantly; their phone must be faulty."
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
        "vi": "Mỗi lần chỉnh sửa sau khi xuất bản, phải nháy Xuất bản lại thì người xem mới thấy thay đổi.",
        "en": "After each edit to a published site, you must click Publish again for visitors to see it."
       },
       {
        "vi": "Đúng, điện thoại bị lỗi.",
        "en": "It's right; the phone is faulty."
       },
       {
        "vi": "Sai vì phải xoá website làm lại.",
        "en": "Wrong because the site must be rebuilt."
       },
       {
        "vi": "Sai vì ảnh không hiện trên điện thoại.",
        "en": "Wrong because photos never show on phones."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục 3d, Xem trước và xuất bản, trên trang tự học.",
       "en": "Check section 3d, Preview and publish, on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Check your own steps before blaming the device.",
     "Kiểm tra thao tác của mình trước khi đổ lỗi cho thiết bị."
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
       "vi": "Muốn thanh điều hướng thành bảng chọn dọc bên trái, em làm thế nào?",
       "en": "How do you make the navigation a vertical menu on the left?"
      },
      "chon": [
       {
        "vi": "Cài đặt → Điều hướng → Chế độ Bên cạnh.",
        "en": "Settings → Navigation → Side mode."
       },
       {
        "vi": "Kéo trang sang trái.",
        "en": "Drag pages left."
       },
       {
        "vi": "Chọn mẫu giao diện khác.",
        "en": "Choose another theme."
       },
       {
        "vi": "Chèn → Đường phân cách.",
        "en": "Insert → Divider."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chế độ Trên cùng là bảng chọn ngang ở đầu trang.",
       "en": "Top mode is a horizontal menu in the header."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 28 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 28 practice test with solutions on Góc Lý Tin."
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
    "vi": "Xuất bản, thuyết minh và đánh giá chéo",
    "en": "Publish, present and peer-review"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xuất bản website, chọn phạm vi người xem phù hợp, ghi địa chỉ vào bài thuyết minh.",
       "en": "Publish the site with a suitable audience setting and put the address in the presentation."
      },
      {
       "vi": "Thuyết minh 3–5 phút: chủ đề, đối tượng, các trang, điểm nổi bật, khó khăn và cách giải quyết; có một đoạn tiếng Anh.",
       "en": "Present for 3–5 minutes: topic, audience, pages, highlights, challenges and solutions; include an English part."
      },
      {
       "vi": "Xem website của nhóm khác, chấm theo bảng tiêu chí trên trang tự học, ghi một điểm mạnh, một góp ý.",
       "en": "Visit another group's site, score it with the criteria on the self-study page and give one strength and one suggestion."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: sau dự án, em sẽ dùng website để làm gì cho lớp hoặc CLB của mình?",
      "en": "Discuss: after the project, how will you use a website for your class or club?"
     }
    }
   ],
   "giang": [
    [
     "Judge fairly, like a good referee.",
     "Chấm công bằng như một trọng tài giỏi."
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
        "theme",
        "mẫu giao diện"
       ],
       [
        "preview",
        "xem trước"
       ],
       [
        "publish",
        "xuất bản"
       ],
       [
        "drag and drop",
        "kéo thả"
       ],
       [
        "level",
        "cấp"
       ],
       [
        "share",
        "chia sẻ"
       ],
       [
        "present",
        "trình bày, thuyết minh"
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
       "vi": "Kể bốn nhiệm vụ của bài thực hành tổng hợp.",
       "en": "Name the four tasks of the final project."
      },
      {
       "vi": "Làm thế nào để một trang trở thành trang con của trang khác?",
       "en": "How do you make a page a subpage of another?"
      },
      {
       "vi": "Sửa website đã xuất bản xong, cần làm gì để người xem thấy?",
       "en": "After editing a published site, what makes the changes visible?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: kéo thả trang vào dưới trang kia, lệch sang phải. Câu 3: nháy Xuất bản lại.",
      "en": "Answer to question 2: drag it under the other page, indented right. Question 3: click Publish again."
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
      "vi": "Đây là bài cuối của dự án website Tin học 12. Về nhà hoàn thiện góp ý cho nhóm bạn, cập nhật website và làm đề tự luyện.",
      "en": "This is the last lesson of the Computer Science 12 website project. At home, finish feedback for another group, update your site and do the practice test."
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
