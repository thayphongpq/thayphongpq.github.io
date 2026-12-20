/* Bài giảng song ngữ – Bài 10. Tạo liên kết – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: https://vi.wikipedia.org/wiki/HTML là đường dẫn tuyệt đối; thong_tin.html, bai_tap/bai_tap_1.html, ../index.html là tương đối. href="mail.google.com/mail" thiếu https:// nên bị hiểu là đường dẫn tương đối, báo không tìm thấy trang. Từ trang trong thư mục bai_tap về index.html ở thư mục cha: ../index.html. href="#lich" cuộn tới phần tử có id="lich". target="_blank" mở trang ở thẻ mới.
   Bài cũ tin12-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai10-moi",
 "tomTat": "../tin-hoc/tin12-bai10.html",
 "tieuDe": {
  "vi": "Bài 10. Tạo liên kết (khung Góc Lý Tin)",
  "en": "Lesson 10. Making links (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Sơ đồ thư mục website đội bóng (vẽ bảng): index.html, doi_hinh.html, thư mục lich/.",
     "en": "A folder sketch of the team website (on the board): index.html, doi_hinh.html, a lich/ folder."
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
    "vi": "Mức 3: thẻ a (anchor), href (hypertext reference), URL và các giá trị target đều là tiếng Anh, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 10. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: the a tag (anchor), href (hypertext reference), URL and the target values are all English, so much can be taught in English; word list (slide 4), Worksheet 10. New classes: Level 2 – teach in Vietnamese and read full names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 10; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "hypertext",
     "am": "/ˈhaɪpətekst/",
     "nghia": "siêu văn bản",
     "cau": "A web page is a hypertext document."
    },
    {
     "tu": "hyperlink",
     "am": "/ˈhaɪpəlɪŋk/",
     "nghia": "siêu liên kết",
     "cau": "Click the hyperlink to open the page."
    },
    {
     "tu": "URL",
     "am": "/ˌjuː ɑːr ˈel/",
     "nghia": "đường dẫn, địa chỉ tài nguyên",
     "cau": "Copy the URL from the address bar."
    },
    {
     "tu": "absolute path",
     "am": "/ˈæbsəluːt pɑːθ/",
     "nghia": "đường dẫn tuyệt đối",
     "cau": "An absolute path starts with https://."
    },
    {
     "tu": "relative path",
     "am": "/ˈrelətɪv pɑːθ/",
     "nghia": "đường dẫn tương đối",
     "cau": "Use a relative path inside your website."
    },
    {
     "tu": "anchor",
     "am": "/ˈæŋkə/",
     "nghia": "mỏ neo (thẻ a)",
     "cau": "The a tag is called an anchor."
    },
    {
     "tu": "domain",
     "am": "/dəˈmeɪn/",
     "nghia": "tên miền",
     "cau": "The domain is vi.wikipedia.org."
    },
    {
     "tu": "target",
     "am": "/ˈtɑːɡɪt/",
     "nghia": "đích, nơi mở",
     "cau": "Set the target to _blank."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phân biệt đường dẫn",
       "en": "Telling paths apart"
      },
      "mau": [
       "This is an absolute path because it has a protocol and a domain.",
       "This is a relative path; it starts from the current page."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả liên kết",
       "en": "Describing a link"
      },
      "mau": [
       "This link opens Wikipedia in a new tab.",
       "This link jumps to the section with id lich."
      ]
     },
     {
      "chucNang": {
       "vi": "Chỉ đường trong thư mục",
       "en": "Giving directions in folders"
      },
      "mau": [
       "Go up one level, then into the folder bai_tap.",
       "The file is in the same folder."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc URL, khi đọc kết quả hai chương trình và khi chỉ đường giữa các thư mục.",
     "en": "Ss use English when they read URLs and program results, and when they give directions between folders."
    }
   },
   "c4": {
    "content": {
     "vi": "Siêu văn bản, URL; đường dẫn tuyệt đối, tương đối (cùng thư mục, thư mục con, ../); thẻ a, href, target; liên kết tới trang, vị trí trong trang (id, #), thư điện tử (mailto), tệp tải về, hình ảnh.",
     "en": "Hypertext, URLs; absolute and relative paths (same folder, sub-folder, ../); the a tag, href, target; links to pages, positions (id, #), email (mailto), downloads and images."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để phân biệt đường dẫn, mô tả liên kết và chỉ đường.",
     "en": "Use the frames in b) to tell paths apart, describe links and give directions."
    },
    "cognition": {
     "vi": "Lần theo cây thư mục để viết đường dẫn tương đối; tìm lỗi liên kết hỏng.",
     "en": "Trace the folder tree to write relative paths; find broken links."
    },
    "culture": {
     "vi": "Website câu lạc bộ của trường; môn võ Vovinam của Việt Nam.",
     "en": "A school club website; Vovinam, a Vietnamese martial art."
    }
   },
   "phieu": {
    "tomTat": [
     "Hypertext holds many kinds of data and links to other hypertexts; a web page is hypertext written in HTML.",
     "URL = protocol + domain + path to the file. An absolute path is complete; a relative path starts from the current page.",
     "Relative paths: file.html (same folder), folder/file.html (sub-folder), ../file.html (parent folder).",
     "<a href=\"...\" target=\"...\">text</a>; target _self is the default, _blank opens a new tab; href=\"#id\" jumps inside the page; mailto: opens email."
    ],
    "viDu": {
     "de": "The page bai_tap/bai_tap_1.html needs a link back to index.html in the site folder. What is the href?",
     "buoc": [
      "Step 1 – The current page is in the folder bai_tap; index.html is in the site folder.",
      "Step 2 – Go up one level with ../ to reach the site folder.",
      "Step 3 – Add the file name: href=\"../index.html\"."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which href is an absolute path?",
      "chon": [
       "thong_tin.html",
       "../index.html",
       "https://google.com",
       "#lich"
      ],
      "dung": 2,
      "dap": "C. It has a protocol (https) and a domain."
     },
     {
      "loai": "ghep",
      "de": "Match each href with what it does.",
      "cap": [
       [
        "#lich",
        "tới vị trí trong trang"
       ],
       [
        "mailto:clb@example.com",
        "mở thư điện tử"
       ],
       [
        "../index.html",
        "lên thư mục cha"
       ],
       [
        "target=\"_blank\"",
        "mở thẻ mới"
       ]
      ],
      "dap": "1 – tới vị trí trong trang; 2 – mở thư điện tử; 3 – lên thư mục cha; 4 – mở thẻ mới."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "href=\"www.google.com\" opens Google.",
        "dung": false
       },
       {
        "en": "The target element of href=\"#top\" needs id=\"top\".",
        "dung": true
       },
       {
        "en": "_self is the default target.",
        "dung": true
       },
       {
        "en": "A path like C:/Users/thong_tin.html works on every computer.",
        "dung": false
       }
      ],
      "dap": "F – T – T – F."
     },
     {
      "loai": "tinh",
      "de": "A page is in a/b/page.html and the target is in the site folder. How many ../ do you need?",
      "dap": "Two: ../../target.html."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a website should use relative paths for its own pages.",
      "dap": "Relative paths do not depend on the computer or the domain, so the links still work when the folder is moved or put online."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 10; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được đường dẫn tuyệt đối và tương đối.",
      "en": "Tells absolute and relative paths apart."
     },
     {
      "vi": "Viết đúng đường dẫn tương đối tới tệp ở cùng thư mục, thư mục con, thư mục cha.",
      "en": "Writes correct relative paths to files in the same folder, a sub-folder and the parent folder."
     },
     {
      "vi": "Tạo được liên kết tới trang khác, vị trí trong trang, thư điện tử.",
      "en": "Makes links to other pages, positions in a page and email."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng absolute, relative, go up one level.",
      "en": "Uses absolute, relative and go up one level correctly."
     },
     {
      "vi": "Đọc đúng anchor, hypertext reference, URL.",
      "en": "Says anchor, hypertext reference and URL correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết liên kết mở trang https://vnexpress.net ở thẻ mới.",
      "en": "Write a link that opens https://vnexpress.net in a new tab."
     },
     {
      "vi": "Viết liên kết từ trang thong_tin.html quay về CLB.html (cùng thư mục).",
      "en": "Write a link from thong_tin.html back to CLB.html (same folder)."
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
     "vi": "Đặt tình huống nối các trang website đội bóng; dự đoán liên kết thiếu https://.",
     "en": "Set the linking problem for the team website; predict a link without https://."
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
     "vi": "Thử ví dụ các loại liên kết; thêm mục lục dùng #id; nháy thử trong khung xem trước.",
     "en": "Try the link types example; add a contents list using #id; click inside the preview."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai10.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai10.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng liên kết – kết quả khi nháy.",
     "en": "A link–what happens table."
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
     "vi": "Phân loại các đường dẫn; viết đường dẫn tương đối theo sơ đồ thư mục.",
     "en": "Sort the paths; write relative paths from the folder sketch."
    },
    "noiDung": {
     "vi": "Sơ đồ thư mục, bảng phân loại.",
     "en": "Folder sketch, sorting table."
    },
    "sanPham": {
     "vi": "Bảng phân loại hoàn chỉnh.",
     "en": "A completed sorting table."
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
     "vi": "Kiến thức: tạo liên kết",
     "en": "Explain: links"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu siêu văn bản, URL, hai loại đường dẫn, thẻ a, target song ngữ; đọc mã mẫu.",
     "en": "State hypertext, URL, the two kinds of path, the a tag and target in both languages; read sample code."
    },
    "noiDung": {
     "vi": "<a href=\"…\" target=\"_blank\">…</a>; tương đối: ten.html, thu_muc/ten.html, ../ten.html; #id.",
     "en": "<a href=\"…\" target=\"_blank\">…</a>; relative: name.html, folder/name.html, ../name.html; #id."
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
     "vi": "Phản biện liên kết do AI viết thiếu https://.",
     "en": "Question an AI link missing https://."
    },
    "noiDung": {
     "vi": "Mã của AI.",
     "en": "The AI code."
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
     "vi": "Luyện tập viết đường dẫn, làm thanh điều hướng website đội bóng; củng cố từ vựng.",
     "en": "Practise writing paths and make the team website's navigation bar; review vocabulary."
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
    "vi": "Bài 10. Tạo liên kết",
    "en": "Lesson 10. Making links"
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
      "vi": "Nối các trang của website đội bóng → thử thẻ liên kết trên trang tự học → phân loại đường dẫn tuyệt đối, tương đối, #id → phản biện liên kết do AI viết thiếu https://",
      "en": "Linking the pages of the team website → try link tags on the self-study page → sort absolute, relative and #id links → question an AI link missing https://"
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
     "Good morning, class. Our team website now has a home page, a squad page and a fixtures page. How do visitors jump from one to another?",
     "Chào cả lớp. Website đội bóng có trang chủ, trang đội hình và trang lịch thi đấu. Người xem chuyển từ trang này sang trang kia bằng cách nào?"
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
     "hypertext",
     "/ˈhaɪpətekst/",
     "siêu văn bản"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai10.html (ô thử mã HTML: các loại liên kết, liên kết tới vị trí trong trang bằng id, danh sách liên kết bài tập). Trong khung xem trước, liên kết #id chạy được; liên kết sang website khác có thể bị trang đó chặn hiển thị trong khung, nên thử bằng tệp .html thật. Bài cũ (tin12-bai10) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** siêu văn bản, URL, đường dẫn tuyệt đối và tương đối; thẻ <a> với href, target.",
       "en": "**Recognise** hypertext, URLs, absolute and relative paths, and the <a> tag with href and target."
      },
      {
       "vi": "**Thử, sửa liên kết trên trang tự học**, nhất là liên kết tới vị trí trong trang bằng id.",
       "en": "**Try and edit links on the self-study page**, especially links to a place in the page with id."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** một đường dẫn và đích của nó.",
       "en": "**Read and explain a path and its target in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện đường dẫn tuyệt đối viết thiếu giao thức.",
       "en": "**Judge code written by AI**: spot an absolute path written without its protocol."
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
         "vi": "Tình huống website nhiều trang; dự đoán",
         "en": "The multi-page website problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử liên kết trên trang tự học",
         "en": "Try links on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng phân loại đường dẫn",
         "en": "A table sorting the paths"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Siêu văn bản, URL, thẻ a song ngữ",
         "en": "Hypertext, URLs and the a tag in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa liên kết của AI",
         "en": "Fix the AI link"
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
         "vi": "Đọc hiểu URL, nhận ra liên kết lạ trước khi nháy.",
         "en": "Read URLs and spot strange links before you click."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI viết mục lục có liên kết, rồi tự kiểm tra id và đường dẫn.",
         "en": "Ask AI for a linked table of contents, then check the ids and paths yourself."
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
         "vi": "hypertext",
         "en": "hypertext"
        },
        {
         "vi": "/ˈhaɪpətekst/",
         "en": "/ˈhaɪpətekst/"
        },
        {
         "vi": "siêu văn bản",
         "en": "siêu văn bản"
        }
       ],
       [
        {
         "vi": "hyperlink",
         "en": "hyperlink"
        },
        {
         "vi": "/ˈhaɪpəlɪŋk/",
         "en": "/ˈhaɪpəlɪŋk/"
        },
        {
         "vi": "siêu liên kết",
         "en": "siêu liên kết"
        }
       ],
       [
        {
         "vi": "URL",
         "en": "URL"
        },
        {
         "vi": "/ˌjuː ɑːr ˈel/",
         "en": "/ˌjuː ɑːr ˈel/"
        },
        {
         "vi": "đường dẫn, địa chỉ tài nguyên",
         "en": "đường dẫn, địa chỉ tài nguyên"
        }
       ],
       [
        {
         "vi": "absolute path",
         "en": "absolute path"
        },
        {
         "vi": "/ˈæbsəluːt pɑːθ/",
         "en": "/ˈæbsəluːt pɑːθ/"
        },
        {
         "vi": "đường dẫn tuyệt đối",
         "en": "đường dẫn tuyệt đối"
        }
       ],
       [
        {
         "vi": "relative path",
         "en": "relative path"
        },
        {
         "vi": "/ˈrelətɪv pɑːθ/",
         "en": "/ˈrelətɪv pɑːθ/"
        },
        {
         "vi": "đường dẫn tương đối",
         "en": "đường dẫn tương đối"
        }
       ],
       [
        {
         "vi": "anchor",
         "en": "anchor"
        },
        {
         "vi": "/ˈæŋkə/",
         "en": "/ˈæŋkə/"
        },
        {
         "vi": "mỏ neo (thẻ a)",
         "en": "mỏ neo (thẻ a)"
        }
       ],
       [
        {
         "vi": "domain",
         "en": "domain"
        },
        {
         "vi": "/dəˈmeɪn/",
         "en": "/dəˈmeɪn/"
        },
        {
         "vi": "tên miền",
         "en": "tên miền"
        }
       ],
       [
        {
         "vi": "target",
         "en": "target"
        },
        {
         "vi": "/ˈtɑːɡɪt/",
         "en": "/ˈtɑːɡɪt/"
        },
        {
         "vi": "đích, nơi mở",
         "en": "đích, nơi mở"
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
     "hypertext",
     "/ˈhaɪpətekst/",
     "siêu văn bản"
    ],
    [
     "hyperlink",
     "/ˈhaɪpəlɪŋk/",
     "siêu liên kết"
    ],
    [
     "URL",
     "/ˌjuː ɑːr ˈel/",
     "đường dẫn, địa chỉ tài nguyên"
    ],
    [
     "absolute path",
     "/ˈæbsəluːt pɑːθ/",
     "đường dẫn tuyệt đối"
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
    "vi": "Tình huống: website đội bóng nhiều trang",
    "en": "Problem: a team website with many pages"
   },
   "khoi": [
    {
     "p": {
      "vi": "Website đội bóng có trang chủ index.html, trang đội hình doi_hinh.html và thư mục lich chứa trang lich_thi_dau.html. Người xem cần nháy chuột là sang trang khác, hoặc nhảy ngay xuống mục Liên hệ ở cuối trang.",
      "en": "The team website has a home page index.html, a squad page doi_hinh.html and a lich folder with lich_thi_dau.html. Visitors need one click to reach another page, or to jump straight to the Contact section at the bottom."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Muốn đi tới",
        "en": "Go to"
       },
       {
        "vi": "Đường dẫn",
        "en": "Path"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trang đội hình (cùng thư mục)",
         "en": "The squad page (same folder)"
        },
        {
         "vi": "doi_hinh.html",
         "en": "doi_hinh.html"
        }
       ],
       [
        {
         "vi": "Lịch thi đấu (thư mục con)",
         "en": "Fixtures (subfolder)"
        },
        {
         "vi": "lich/lich_thi_dau.html",
         "en": "lich/lich_thi_dau.html"
        }
       ],
       [
        {
         "vi": "Mục Liên hệ trong trang",
         "en": "The Contact section on the page"
        },
        {
         "vi": "#lien_he",
         "en": "#lien_he"
        }
       ],
       [
        {
         "vi": "Một trang trên Internet",
         "en": "A page on the Internet"
        },
        {
         "vi": "https://…",
         "en": "https://…"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Điểm khác biệt quan trọng nhất của trang web so với sách giấy là gì?",
       "en": "What is the biggest difference between a web page and a printed book?"
      },
      "chon": [
       {
        "vi": "Có liên kết: nháy chuột là sang ngay nội dung khác.",
        "en": "Links: one click takes you to other content."
       },
       {
        "vi": "Chữ nhỏ hơn.",
        "en": "Smaller text."
       },
       {
        "vi": "Không có hình.",
        "en": "No pictures."
       },
       {
        "vi": "Chỉ đọc được một lần.",
        "en": "It can only be read once."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Văn bản có liên kết như vậy gọi là siêu văn bản.",
       "en": "Text with links like this is called hypertext."
      }
     }
    }
   ],
   "giang": [
    [
     "One click takes you anywhere.",
     "Một cú nháy đưa em tới bất cứ đâu."
    ]
   ],
   "meo": "Vẽ sơ đồ thư mục lên bảng để dùng suốt bài."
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
      "vi": "Một liên kết viết href=\"mail.google.com/mail\" (không có https://). Nháy vào thì sao?",
      "en": "A link is written href=\"mail.google.com/mail\" (no https://). What happens when you click it?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Mở hộp thư Gmail.",
       "en": "A. Gmail opens."
      },
      {
       "vi": "B. Báo không tìm thấy trang.",
       "en": "B. Page not found."
      },
      {
       "vi": "C. Không có gì xảy ra.",
       "en": "C. Nothing happens."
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
   "meo": "Đáp án B: thiếu giao thức nên trình duyệt hiểu là đường dẫn tương đối tới thư mục mail.google.com cạnh trang hiện tại."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử mã trên trang tự học",
    "en": "Try the code on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tạo liên kết – trang tự học Tin 12 Bài 10 (ô thử mã HTML)",
       "en": "Links – Tin 12 Lesson 10 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai10.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (ví dụ liên kết, danh sách bài tập).",
      "ds": [
       {
        "vi": "Ví dụ các loại liên kết: Thử mã này, xem liên kết hiện thành chữ xanh gạch chân.",
        "en": "The link types example: Try this code and see links shown as blue underlined text."
       },
       {
        "vi": "Thêm <h2 id=\"lien_he\">Liên hệ</h2> ở cuối và <a href=\"#lien_he\">Liên hệ</a> ở đầu; thêm vài đoạn văn ở giữa rồi nháy thử.",
        "en": "Add <h2 id=\"lien_he\">Liên hệ</h2> at the end and <a href=\"#lien_he\">Liên hệ</a> at the top; put some paragraphs between, then click it."
       },
       {
        "vi": "Danh sách bài tập (đáp án câu hỏi mục 2): đổi chữ hiển thị của từng liên kết.",
        "en": "The exercises list (answer to section 2's question): change each link's visible text."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Click the link and see where it goes.",
     "Nháy liên kết và xem nó đi đâu."
    ]
   ],
   "lenh": [
    [
     "Predict where the link goes before you click.",
     "Dự đoán liên kết đi đâu trước khi nháy."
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
        "vi": "Liên kết",
        "en": "Link"
       },
       {
        "vi": "Khi nháy",
        "en": "When clicked"
       }
      ],
      "hang": [
       [
        {
         "vi": "href=\"#lien_he\"",
         "en": "href=\"#lien_he\""
        },
        {
         "vi": "cuộn tới phần tử có id=\"lien_he\"",
         "en": "scrolls to the element with id=\"lien_he\""
        }
       ],
       [
        {
         "vi": "href=\"#\"",
         "en": "href=\"#\""
        },
        {
         "vi": "cuộn về đầu trang",
         "en": "scrolls to the top"
        }
       ],
       [
        {
         "vi": "href=\"bai_tap_1.html\"",
         "en": "href=\"bai_tap_1.html\""
        },
        {
         "vi": "mở tệp cùng thư mục (trong khung thử: không có tệp nên báo lỗi)",
         "en": "opens a file in the same folder (in the try-it frame: no such file, so an error)"
        }
       ],
       [
        {
         "vi": "target=\"_blank\"",
         "en": "target=\"_blank\""
        },
        {
         "vi": "mở ở thẻ mới (khung thử chặn cửa sổ mới)",
         "en": "opens in a new tab (the try-it frame blocks new windows)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The id must match the link.",
     "id phải khớp với liên kết."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng. Khung thử mã chạy trong vùng an toàn nên không mở cửa sổ mới; thử target=\"_blank\" bằng tệp .html thật."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Phân tích kết quả · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Phân loại đường dẫn",
    "en": "Sorting the paths"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đường dẫn",
        "en": "Path"
       },
       {
        "vi": "Loại",
        "en": "Kind"
       },
       {
        "vi": "Trỏ tới",
        "en": "Points to"
       }
      ],
      "hang": [
       [
        {
         "vi": "https://vi.wikipedia.org/wiki/HTML",
         "en": "https://vi.wikipedia.org/wiki/HTML"
        },
        {
         "vi": "tuyệt đối",
         "en": "absolute"
        },
        {
         "vi": "trang trên website khác",
         "en": "a page on another site"
        }
       ],
       [
        {
         "vi": "doi_hinh.html",
         "en": "doi_hinh.html"
        },
        {
         "vi": "tương đối",
         "en": "relative"
        },
        {
         "vi": "tệp cùng thư mục",
         "en": "a file in the same folder"
        }
       ],
       [
        {
         "vi": "lich/lich_thi_dau.html",
         "en": "lich/lich_thi_dau.html"
        },
        {
         "vi": "tương đối",
         "en": "relative"
        },
        {
         "vi": "tệp trong thư mục con lich",
         "en": "a file in the lich subfolder"
        }
       ],
       [
        {
         "vi": "../index.html",
         "en": "../index.html"
        },
        {
         "vi": "tương đối",
         "en": "relative"
        },
        {
         "vi": "tệp ở thư mục cha",
         "en": "a file in the parent folder"
        }
       ],
       [
        {
         "vi": "#lien_he",
         "en": "#lien_he"
        },
        {
         "vi": "trong trang",
         "en": "within the page"
        },
        {
         "vi": "phần tử có id=\"lien_he\"",
         "en": "the element with id=\"lien_he\""
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: đường dẫn tuyệt đối có đủ giao thức và tên miền, dùng cho website khác; đường dẫn tương đối tính từ trang hiện tại, dùng trong cùng website, chép cả thư mục sang máy khác vẫn chạy.",
      "en": "Conclusion: an absolute path has the protocol and domain and is used for other sites; a relative path starts from the current page, is used inside one site, and still works when the whole folder is copied to another computer."
     }
    }
   ],
   "giang": [
    [
     "Two dots mean go up one folder.",
     "Hai dấu chấm nghĩa là lên một thư mục."
    ]
   ],
   "meo": "Năng lực số: tổ chức thư mục, tệp của website và liên kết đúng giữa các trang."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Siêu văn bản và liên kết",
    "en": "Hypertext and links"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Siêu văn bản chứa nhiều dạng dữ liệu và có liên kết tới siêu văn bản khác. Mỗi tài nguyên trên Internet có địa chỉ URL: giao thức, tên miền, đường dẫn tới tệp.",
       "en": "Hypertext holds many kinds of data and links to other hypertext. Each resource on the Internet has a URL: protocol, domain and path to the file."
      },
      {
       "vi": "Liên kết: <a href=\"đích\" target=\"nơi mở\">nội dung</a>. target=\"_self\" (mặc định) mở tại chỗ, \"_blank\" mở thẻ mới.",
       "en": "A link: <a href=\"target\" target=\"where\">content</a>. target=\"_self\" (default) opens in place, \"_blank\" opens a new tab."
      },
      {
       "vi": "Đích trong trang: phần tử có id=\"ten\", liên kết href=\"#ten\". Còn có mailto: (thư điện tử), download (tải tệp), ảnh làm liên kết.",
       "en": "Targets in a page: an element with id=\"name\", linked with href=\"#name\". There are also mailto: (email), download (files) and image links."
      }
     ]
    }
   ],
   "giang": [
    [
     "Href tells the browser where to go.",
     "href cho trình duyệt biết phải đi đâu."
    ]
   ],
   "lenh": [
    [
     "Read this link aloud in English.",
     "Đọc to liên kết này bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "hyperlink",
     "/ˈhaɪpəlɪŋk/",
     "siêu liên kết"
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
    "vi": "Mã mẫu: thanh điều hướng đội bóng",
    "en": "Sample code: the team navigation bar"
   },
   "khoi": [
    {
     "p": {
      "vi": "<p><a href=\"index.html\">Trang chủ</a> | <a href=\"doi_hinh.html\">Đội hình</a> | <a href=\"lich/lich_thi_dau.html\">Lịch thi đấu</a> | <a href=\"#lien_he\">Liên hệ</a></p> … <h2 id=\"lien_he\">Liên hệ</h2>",
      "en": "<p><a href=\"index.html\">Home</a> | <a href=\"doi_hinh.html\">Squad</a> | <a href=\"lich/lich_thi_dau.html\">Fixtures</a> | <a href=\"#lien_he\">Contact</a></p> … <h2 id=\"lien_he\">Contact</h2>"
     }
    },
    {
     "ds": [
      {
       "vi": "Ba liên kết đầu dùng đường dẫn tương đối tới trang khác; liên kết cuối nhảy xuống mục Liên hệ trong cùng trang.",
       "en": "The first three links use relative paths to other pages; the last jumps to the Contact section on the same page."
      },
      {
       "vi": "Trong ô thử mã, nháy Liên hệ chạy ngay; ba liên kết kia cần các tệp thật cùng thư mục.",
       "en": "In the try-it cell, Contact works at once; the other three need real files in the folder."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Every page should have the same menu.",
     "Mọi trang nên có cùng thanh điều hướng."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên mỗi liên kết một dòng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Liên kết này của AI đúng hay sai?",
    "en": "Is this AI link right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: liên kết tới trang của đội trên một website khác. Chatbot viết: <a href=\"www.example.com/doibong12a1\">Trang đội trên mạng</a>.",
      "en": "Task: a link to the team's page on another website. A chatbot writes: <a href=\"www.example.com/doibong12a1\">Trang đội trên mạng</a>."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của mã AI là gì?",
       "en": "What is wrong with the AI code?"
      },
      "chon": [
       {
        "vi": "Thiếu https:// nên trình duyệt hiểu là đường dẫn tương đối, tìm thư mục www.example.com cạnh trang hiện tại và báo không thấy.",
        "en": "It has no https://, so the browser reads it as a relative path, looks for a www.example.com folder next to the page and finds nothing."
       },
       {
        "vi": "Thiếu target.",
        "en": "target is missing."
       },
       {
        "vi": "Chữ hiển thị quá dài.",
        "en": "The visible text is too long."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Sửa: href=\"https://www.example.com/doibong12a1\". Liên kết tới website khác luôn viết đủ giao thức.",
       "en": "Fix: href=\"https://www.example.com/doibong12a1\". Links to another site always include the protocol."
      }
     }
    }
   ],
   "giang": [
    [
     "Absolute links need https.",
     "Liên kết tuyệt đối cần https."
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
       "vi": "Trang hiện tại nằm trong thư mục bai_tap. Liên kết về index.html ở thư mục cha viết thế nào?",
       "en": "The current page is in the bai_tap folder. How do you link to index.html in the parent folder?"
      },
      "chon": [
       {
        "vi": "../index.html",
        "en": "../index.html"
       },
       {
        "vi": "index.html",
        "en": "index.html"
       },
       {
        "vi": "bai_tap/index.html",
        "en": "bai_tap/index.html"
       },
       {
        "vi": "#index",
        "en": "#index"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "../ lùi lên một thư mục rồi lấy tệp index.html.",
       "en": "../ goes up one folder, then takes index.html."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 10 practice test with solutions on Góc Lý Tin."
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
    "vi": "Liên kết website của em",
    "en": "Linking your website"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Làm trang dài có mục lục ở đầu: mỗi mục là liên kết #id tới tiêu đề h2 tương ứng; cuối mỗi mục có “Lên đầu trang” href=\"#\".",
       "en": "Make a long page with a contents list at the top: each item is a #id link to its h2 heading; each section ends with “Back to top” href=\"#\"."
      },
      {
       "vi": "Ở nhà: tạo thư mục web gồm index.html, doi_hinh.html và thư mục lich; nối các trang bằng thanh điều hướng như mã mẫu.",
       "en": "At home: make a web folder with index.html, doi_hinh.html and a lich folder; link the pages with a navigation bar like the sample."
      },
      {
       "vi": "Thêm liên kết mailto: tới địa chỉ thư điện tử của lớp (địa chỉ giả để thử).",
       "en": "Add a mailto: link to a class email address (a made-up one for practice)."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao website của trường nên dùng đường dẫn tương đối cho các trang bên trong?",
      "en": "Discuss: why should a school website use relative paths for its own pages?"
     }
    }
   ],
   "giang": [
    [
     "Good links make a website easy to explore.",
     "Liên kết tốt giúp website dễ khám phá."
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
        "hypertext",
        "siêu văn bản"
       ],
       [
        "hyperlink",
        "siêu liên kết"
       ],
       [
        "URL",
        "đường dẫn, địa chỉ tài nguyên"
       ],
       [
        "absolute path",
        "đường dẫn tuyệt đối"
       ],
       [
        "relative path",
        "đường dẫn tương đối"
       ],
       [
        "anchor",
        "mỏ neo (thẻ a)"
       ],
       [
        "domain",
        "tên miền"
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
       "vi": "Đường dẫn tuyệt đối khác tương đối thế nào?",
       "en": "How is an absolute path different from a relative one?"
      },
      {
       "vi": "Viết liên kết mở https://www.w3schools.com ở thẻ mới.",
       "en": "Write a link that opens https://www.w3schools.com in a new tab."
      },
      {
       "vi": "Muốn liên kết tới mục có id=\"gioi_thieu\" trong cùng trang thì href là gì?",
       "en": "What href links to the section with id=\"gioi_thieu\" on the same page?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: <a href=\"https://www.w3schools.com\" target=\"_blank\">…</a>. Câu 3: href=\"#gioi_thieu\".",
      "en": "Answer to question 2: <a href=\"https://www.w3schools.com\" target=\"_blank\">…</a>. Question 3: href=\"#gioi_thieu\"."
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
      "vi": "Bài sau: chèn tệp đa phương tiện và khung nội tuyến. Về nhà làm trang có mục lục liên kết #id và đề tự luyện.",
      "en": "Next lesson: multimedia and inline frames. At home, make a page with a #id contents list and do the practice test."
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
