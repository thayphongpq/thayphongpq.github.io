/* Bài giảng song ngữ – Bài 24. Xây dựng phần đầu trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai24.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Tên tệp (ô Trang web không có tiêu đề) chỉ người soạn thấy; tên trang web hiện ở đầu trang và thẻ trình duyệt; tiêu đề trang là chữ lớn giữa đầu trang. Sửa xong phải Xuất bản lại thì người xem mới thấy. Trong ô thử mã, phần đầu trang có nền #0b7a75, chữ trắng căn giữa, logo hiện chữ alt.
   Bài cũ tin12-bai24 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai24-moi",
 "tomTat": "../tin-hoc/tin12-bai24.html",
 "tieuDe": {
  "vi": "Bài 24. Xây dựng phần đầu trang web (khung Góc Lý Tin)",
  "en": "Lesson 24. Building the header of a website (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tiết 1 làm quen Google Sites, bước 1–2; tiết 2 bước 3–6 và mở rộng HTML/CSS (thầy đối chiếu PPCT giúp)",
  "thietBi": {
   "gv": [
    {
     "vi": "Logo, favicon (ảnh vuông đơn giản) và ảnh nền tự chụp của câu lạc bộ; tài khoản Google của học sinh.",
     "en": "The club's logo, a simple square favicon and a background photo taken by students; students' Google accounts."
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
    "vi": "Mức 3: HS đọc tên nút Google Sites bằng tiếng Anh (Blank, Add logo, Header type, Preview, Publish), dùng mẫu câu hướng dẫn thao tác và nhận xét phần đầu trang; bảng từ (slide 4), Worksheet 24. Lớp mới làm quen: Mức 2 – dùng giao diện tiếng Việt, đối chiếu tên tiếng Anh. Lớp chuyên sâu: Mức 4 – đổi giao diện Google Sites sang tiếng Anh, làm cả bài.",
    "en": "Level 3: Ss read Google Sites buttons in English (Blank, Add logo, Header type, Preview, Publish) and use phrases to give instructions and comment on headers; word list (slide 4), Worksheet 24. New classes: Level 2 – use the Vietnamese interface and compare the English names. Advanced classes: Level 4 – switch Google Sites to English for the whole lesson."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 24; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "template",
     "am": "/ˈtempleɪt/",
     "nghia": "mẫu có sẵn",
     "cau": "Choose Blank or a template."
    },
    {
     "tu": "logo",
     "am": "/ˈləʊɡəʊ/",
     "nghia": "biểu trưng",
     "cau": "Click Add logo to upload a picture."
    },
    {
     "tu": "upload",
     "am": "/ˌʌpˈləʊd/",
     "nghia": "tải lên",
     "cau": "Upload the favicon from your computer."
    },
    {
     "tu": "banner",
     "am": "/ˈbænə/",
     "nghia": "biểu ngữ",
     "cau": "Banner is a smaller header type than Cover."
    },
    {
     "tu": "announcement",
     "am": "/əˈnaʊnsmənt/",
     "nghia": "thông báo",
     "cau": "Turn on the announcement banner for news."
    },
    {
     "tu": "theme",
     "am": "/θiːm/",
     "nghia": "chủ đề giao diện",
     "cau": "The theme sets colours and fonts."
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
     "cau": "Click Publish again after every change."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Click Settings, then Brand images.",
       "Hover over the header and choose Header type."
      ]
     },
     {
      "chucNang": {
       "vi": "Nhận xét phần đầu trang",
       "en": "Commenting on a header"
      },
      "mau": [
       "The title is hard to read on this photo.",
       "Try a darker picture or white text."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân biệt khái niệm",
       "en": "Telling ideas apart"
      },
      "mau": [
       "The file name is only for the editor.",
       "The site name is what visitors see."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc nút, khi hướng dẫn bạn bên cạnh và khi nhận xét phần đầu trang của nhóm khác.",
     "en": "Ss use English to read buttons, guide their neighbours and comment on other groups' headers."
    }
   },
   "c4": {
    "content": {
     "vi": "Màn hình Google Sites; sáu bước làm phần đầu trang: tên tệp, logo – tên trang – favicon – thông báo, loại tiêu đề – hình nền, tiêu đề trang, xem trước, xuất bản; mã HTML/CSS tương đương (mở rộng).",
     "en": "The Google Sites screen; six steps for the header: file name, logo – site name – favicon – announcement, header type – background, page title, preview, publish; equivalent HTML/CSS (extension)."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để hướng dẫn, nhận xét, phân biệt.",
     "en": "Use the frames in b) to instruct, comment and tell ideas apart."
    },
    "cognition": {
     "vi": "Phân biệt tên tệp, tên trang web, tiêu đề trang; chọn loại tiêu đề, màu chữ dễ đọc; so sánh kéo thả với viết mã.",
     "en": "Tell the file name, site name and page title apart; choose a header type and readable colours; compare drag-and-drop with code."
    },
    "culture": {
     "vi": "Dùng ảnh tự chụp hoặc được phép; ghi nguồn; nghĩ đến người khiếm thị (chữ thay thế, độ tương phản).",
     "en": "Use your own or licensed photos; cite sources; think of visually impaired users (alt text, contrast)."
    }
   },
   "phieu": {
    "tomTat": [
     "Create a site: sites.google.com → Blank. The editor has a top bar, a work area and a side panel (Insert, Pages, Themes).",
     "Name the file, add the logo, site name and favicon (Settings → Brand images).",
     "Choose a header type (Cover, Large banner, Banner, Title only) and a background picture; type the page title.",
     "Preview on several screens, then Publish; publish again after every change."
    ],
    "viDu": {
     "de": "Build the header of “Viet Nam – Hidden beauty”.",
     "buoc": [
      "Step 1 – File name VN - Ver 1; site name and logo; favicon in Settings → Brand images.",
      "Step 2 – Header type Cover with a landscape photo; page title in white, centred.",
      "Step 3 – Preview on a phone; Publish at sites.google.com/view/ with a short address."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Where do you upload the favicon in Google Sites?",
      "chon": [
       "Insert tab",
       "Settings → Brand images",
       "Pages tab",
       "Header type"
      ],
      "dung": 1,
      "dap": "B. Settings → Brand images."
     },
     {
      "loai": "ghep",
      "de": "Match each name with who sees it.",
      "cap": [
       [
        "File name",
        "only the editor (in Drive)"
       ],
       [
        "Site name",
        "visitors, in the header and tab"
       ],
       [
        "Page title",
        "large text in the header"
       ],
       [
        "Web address",
        "the browser address bar"
       ]
      ],
      "dap": "1 – a; 2 – b; 3 – c; 4 – d."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Google Sites has a Save button.",
        "dung": false
       },
       {
        "en": "Visitors see your changes only after you publish again.",
        "dung": true
       },
       {
        "en": "A detailed photo makes a good favicon.",
        "dung": false
       },
       {
        "en": "Cover is the largest header type.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "White text on a background has a contrast ratio of 2.8. Is it readable for normal text (needs 4.5)?",
      "dap": "No: 2.8 < 4.5 (and < 3 for big titles); change the colour or the picture."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you must click Publish again after editing.",
      "dap": "Visitors see the last published version; the new edits stay in the draft until you publish."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 24; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tạo được trang web mới, đặt tên tệp, logo, tên trang, favicon.",
      "en": "Creates a new site with a file name, logo, site name and favicon."
     },
     {
      "vi": "Chọn được loại tiêu đề, hình nền, tiêu đề trang dễ đọc.",
      "en": "Chooses a header type, background and readable page title."
     },
     {
      "vi": "Xem trước, xuất bản và mở được trang qua URL.",
      "en": "Previews, publishes and opens the site by its URL."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Đọc đúng tên 5 nút Google Sites bằng tiếng Anh.",
      "en": "Reads 5 Google Sites button names correctly in English."
     },
     {
      "vi": "Hướng dẫn bạn một bước bằng tiếng Anh.",
      "en": "Guides a partner through one step in English."
     }
    ],
    "exit": [
     {
      "vi": "Kể bốn loại tiêu đề.",
      "en": "Name the four header types."
     },
     {
      "vi": "Tên tệp khác tên trang web thế nào?",
      "en": "How is the file name different from the site name?"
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
     "vi": "Đặt tình huống làm phần đầu trang câu lạc bộ trên Google Sites; dự đoán việc cần làm sau khi sửa trang đã xuất bản.",
     "en": "Set the club header problem on Google Sites; predict what must happen after editing a published site."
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
     "vi": "Thử phần đầu trang HTML, CSS: thay <link> bằng <style>, đổi màu nền, chữ tiêu đề, thêm mục điều hướng; làm sáu bước trên Google Sites.",
     "en": "Try the HTML and CSS header: replace <link> with <style>, change the background colour and title, add a nav item; do the six steps on Google Sites."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai24.html, Google Sites; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai24.html and Google Sites; observation table."
    },
    "sanPham": {
     "vi": "Bảng mã – kết quả, phần đầu trang trên Google Sites.",
     "en": "A code–result table and a Google Sites header."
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
     "vi": "Phân biệt tên tệp, tên trang web, tiêu đề trang; chọn loại tiêu đề cho trang chủ và trang con.",
     "en": "Tell apart the file name, site name and page title; choose header types for the home page and sub-pages."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng so sánh.",
     "en": "Try-it cell, comparison table."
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
     "vi": "Kiến thức: xây dựng phần đầu trang web",
     "en": "Explain: building a web page header"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu sáu bước làm phần đầu trang và cách viết bằng HTML, CSS song ngữ; đọc mã mẫu.",
     "en": "State the six header steps and the HTML and CSS version in both languages; read sample code."
    },
    "noiDung": {
     "vi": "Google Sites: tên tệp, logo, favicon, loại tiêu đề, tiêu đề trang, xem trước, xuất bản; <header>, <link rel=\"icon\">, background-color, background-image.",
     "en": "Google Sites: file name, logo, favicon, header type, page title, preview, publish; <header>, <link rel=\"icon\">, background-color, background-image."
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
     "vi": "Phản biện hướng dẫn AI: đổi tên ở ô Trang web không có tiêu đề để người xem thấy tên câu lạc bộ.",
     "en": "Question AI advice to rename the Untitled site box so visitors see the club name."
    },
    "noiDung": {
     "vi": "Hướng dẫn của AI, Google Sites.",
     "en": "The AI advice and Google Sites."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, hướng dẫn đúng.",
     "en": "The error named and the right steps."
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
     "vi": "Luyện tập thay loại tiêu đề, hình nền, phông chữ; xuất bản và chia sẻ địa chỉ; củng cố từ vựng.",
     "en": "Practise changing header type, background and font; publish and share the address; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Trang web đã xuất bản, phiếu ra lớp.",
     "en": "Published sites and exit tickets."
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
    "vi": "Bài 24. Xây dựng phần đầu trang web",
    "en": "Lesson 24. Building the header of a website"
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
      "vi": "Làm phần đầu trang Google Sites cho câu lạc bộ bóng đá → thử phần đầu trang viết bằng HTML, CSS trên trang tự học → phân biệt tên tệp, tên trang web, tiêu đề trang và bốn loại tiêu đề → phản biện hướng dẫn do AI viết nhầm tên tệp với tên trang web",
      "en": "Build a Google Sites header for the football club → try a header written in HTML and CSS on the self-study page → tell apart the file name, site name and page title and the four header types → question AI instructions that confuse the file name with the site name"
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
     "Good morning, class. Not every website needs code. Today we build the header of our football club site on Google Sites, then see the same header written in HTML and CSS.",
     "Chào cả lớp. Không phải website nào cũng cần viết mã. Hôm nay ta làm phần đầu trang cho website câu lạc bộ bóng đá trên Google Sites, rồi xem cùng phần đầu trang đó viết bằng HTML, CSS."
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
     "template",
     "/ˈtempleɪt/",
     "mẫu có sẵn"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai24.html. Phần Google Sites cần tài khoản Google và mạng; nếu phòng máy không vào được, giáo viên làm mẫu trên máy chiếu. Phần Mở rộng có ô thử mã: index.html dùng <link> tới style.css nên học sinh thay bằng <style> chứa các mẫu ở tệp style.css; ảnh logo.png, nen.jpg không có sẵn nên hiện chữ alt và màu nền #0b7a75. Bài cũ (tin12-bai24) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** màn hình làm việc của Google Sites; các thành phần phần đầu trang: tên tệp, logo, favicon, tên trang web, thông báo, loại tiêu đề, hình nền, tiêu đề trang.",
       "en": "**Recognise** the Google Sites workspace and the header parts: file name, logo, favicon, site name, announcement, header type, background image and page title."
      },
      {
       "vi": "**Xây dựng, xem trước và xuất bản** phần đầu trang; thử phần đầu trang viết bằng HTML, CSS trên trang tự học.",
       "en": "**Build, preview and publish** a header; try a header written in HTML and CSS on the self-study page."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** các bước làm phần đầu trang và các thuộc tính background.",
       "en": "**Explain the header steps and the background properties in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá hướng dẫn do AI viết**: phát hiện nhầm tên tệp với tên trang web.",
       "en": "**Judge instructions written by AI**: spot the file name mixed up with the site name."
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
         "vi": "Tình huống phần đầu trang câu lạc bộ; dự đoán",
         "en": "The club header; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử phần đầu trang HTML, CSS trên trang tự học",
         "en": "Try the HTML and CSS header on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh tên tệp, tên trang, tiêu đề; bốn loại tiêu đề",
         "en": "Compare file name, site name and title; four header types"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Các bước Google Sites song ngữ",
         "en": "The Google Sites steps in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa hướng dẫn của AI",
         "en": "Fix the AI instructions"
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
         "vi": "Tạo và xuất bản nội dung số; dùng ảnh đúng bản quyền; chia sẻ liên kết an toàn.",
         "en": "Create and publish digital content; use pictures legally; share links safely."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "—",
        {
         "vi": "Có thể nhờ AI gợi ý câu tiêu đề, khẩu hiệu; ảnh do AI tạo cần ghi rõ.",
         "en": "You may ask AI for title or slogan ideas; label any AI-made picture clearly."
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
         "vi": "template",
         "en": "template"
        },
        {
         "vi": "/ˈtempleɪt/",
         "en": "/ˈtempleɪt/"
        },
        {
         "vi": "mẫu có sẵn",
         "en": "mẫu có sẵn"
        }
       ],
       [
        {
         "vi": "logo",
         "en": "logo"
        },
        {
         "vi": "/ˈləʊɡəʊ/",
         "en": "/ˈləʊɡəʊ/"
        },
        {
         "vi": "biểu trưng",
         "en": "biểu trưng"
        }
       ],
       [
        {
         "vi": "upload",
         "en": "upload"
        },
        {
         "vi": "/ˌʌpˈləʊd/",
         "en": "/ˌʌpˈləʊd/"
        },
        {
         "vi": "tải lên",
         "en": "tải lên"
        }
       ],
       [
        {
         "vi": "banner",
         "en": "banner"
        },
        {
         "vi": "/ˈbænə/",
         "en": "/ˈbænə/"
        },
        {
         "vi": "biểu ngữ",
         "en": "biểu ngữ"
        }
       ],
       [
        {
         "vi": "announcement",
         "en": "announcement"
        },
        {
         "vi": "/əˈnaʊnsmənt/",
         "en": "/əˈnaʊnsmənt/"
        },
        {
         "vi": "thông báo",
         "en": "thông báo"
        }
       ],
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
         "vi": "chủ đề giao diện",
         "en": "chủ đề giao diện"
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
     "template",
     "/ˈtempleɪt/",
     "mẫu có sẵn"
    ],
    [
     "logo",
     "/ˈləʊɡəʊ/",
     "biểu trưng"
    ],
    [
     "upload",
     "/ˌʌpˈləʊd/",
     "tải lên"
    ],
    [
     "banner",
     "/ˈbænə/",
     "biểu ngữ"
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
    "vi": "Tình huống: phần đầu trang câu lạc bộ bóng đá",
    "en": "Problem: the football club header"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu lạc bộ bóng đá muốn có website nhanh, không cần viết mã. Phần đầu trang cần logo đội, tên câu lạc bộ, ảnh nền sân bóng và dòng tiêu đề lớn; biểu tượng nhỏ trên thẻ trình duyệt là logo đội.",
      "en": "The football club wants a quick website with no coding. The header needs the team logo, the club name, a pitch photo as background and a large title; the small icon on the browser tab is the team logo."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành phần",
        "en": "Part"
       },
       {
        "vi": "Trên Google Sites",
        "en": "In Google Sites"
       }
      ],
      "hang": [
       [
        {
         "vi": "Logo",
         "en": "Logo"
        },
        {
         "vi": "Thêm biểu trưng (Add logo)",
         "en": "Add logo"
        }
       ],
       [
        {
         "vi": "Biểu tượng thẻ trình duyệt",
         "en": "Browser tab icon"
        },
        {
         "vi": "Cài đặt → Hình ảnh thương hiệu → Favicon",
         "en": "Settings → Brand images → Favicon"
        }
       ],
       [
        {
         "vi": "Ảnh nền",
         "en": "Background image"
        },
        {
         "vi": "Thay đổi hình ảnh (Change image)",
         "en": "Change image"
        }
       ],
       [
        {
         "vi": "Chữ lớn giữa đầu trang",
         "en": "Large text in the header"
        },
        {
         "vi": "Tiêu đề trang (Your page title)",
         "en": "Your page title"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Google Sites lưu trang web của em ở đâu?",
       "en": "Where does Google Sites save your site?"
      },
      "chon": [
       {
        "vi": "Tự động lưu vào Google Drive, không có nút Lưu.",
        "en": "Automatically to Google Drive; there is no Save button."
       },
       {
        "vi": "Trong máy tính của em.",
        "en": "On your computer."
       },
       {
        "vi": "Phải nhấn Ctrl + S.",
        "en": "You must press Ctrl + S."
       },
       {
        "vi": "Không lưu.",
        "en": "It isn't saved."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Google Sites tự lưu mọi thay đổi vào Google Drive.",
       "en": "Google Sites saves every change to Google Drive."
      }
     }
    }
   ],
   "giang": [
    [
     "You can build a website without writing code.",
     "Có thể làm website mà không cần viết mã."
    ]
   ],
   "meo": "Chiếu trước một trang Google Sites mẫu của một câu lạc bộ học sinh."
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
      "vi": "Trang câu lạc bộ đã xuất bản. Em sửa tiêu đề trang thành “Vô địch giải trường 2026” trên màn hình soạn thảo rồi đóng trình duyệt. Bạn em mở địa chỉ trang web sẽ thấy gì?",
      "en": "The club site is published. You change the page title to “School champions 2026” in the editor and close the browser. What does a friend see at the site address?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Tiêu đề mới ngay lập tức.",
       "en": "A. The new title straight away."
      },
      {
       "vi": "B. Vẫn tiêu đề cũ, cho đến khi em nháy Xuất bản lại.",
       "en": "B. The old title, until you publish again."
      },
      {
       "vi": "C. Trang báo lỗi.",
       "en": "C. An error page."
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
   "meo": "Đáp án B: sửa xong phải Xuất bản lại."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Thử phần đầu trang trên trang tự học",
    "en": "Try the header on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Xây dựng phần đầu trang web – trang tự học Tin 12 Bài 24 (Google Sites; ô thử mã HTML, CSS ở phần Mở rộng)",
       "en": "Building a web page header – Tin 12 Lesson 24 self-study page (Google Sites; HTML and CSS try-it cell in the Extension)"
      },
      "url": "../tin-hoc/tin12-bai24.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "21/12/2026: đối chiếu các bước Google Sites và khối mã index.html có nút Thử mã này ở phần Mở rộng.",
      "ds": [
       {
        "vi": "Phần Mở rộng, tệp index.html: Thử mã này; thay dòng <link rel=\"stylesheet\" href=\"style.css\"> bằng <style>…</style> chứa các mẫu ở tệp style.css, rồi Xem trang.",
        "en": "Extension, index.html: Try this code; replace <link rel=\"stylesheet\" href=\"style.css\"> with <style>…</style> holding the style.css rules, then view the page."
       },
       {
        "vi": "Đổi chữ h1 thành CLB Bóng đá 12A1 và background-color thành #10263a; thêm liên kết Lịch tập vào <nav>.",
        "en": "Change the h1 to CLB Bóng đá 12A1 and background-color to #10263a; add a Lịch tập link to the <nav>."
       },
       {
        "vi": "Trên Google Sites (ở nhà hoặc phòng máy): làm sáu bước, thử bốn loại tiêu đề rồi Xem trước trên màn hình điện thoại.",
        "en": "On Google Sites (at home or in the lab): do the six steps, try the four header types and Preview on a phone screen."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The same header can be built by clicking or by coding.",
     "Cùng một phần đầu trang có thể làm bằng thao tác hoặc bằng mã."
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
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ô thử mã, chưa có ảnh nen.jpg",
         "en": "Try-it cell, no nen.jpg image"
        },
        {
         "vi": "nền màu #0b7a75, chữ trắng căn giữa",
         "en": "a #0b7a75 background, white centred text"
        }
       ],
       [
        {
         "vi": "Ảnh logo.png không có",
         "en": "No logo.png image"
        },
        {
         "vi": "hiện chữ alt thay cho logo",
         "en": "the alt text shows instead"
        }
       ],
       [
        {
         "vi": "Đổi background-color",
         "en": "Change background-color"
        },
        {
         "vi": "phần đầu trang đổi màu",
         "en": "the header changes colour"
        }
       ],
       [
        {
         "vi": "Google Sites: Chỉ tiêu đề",
         "en": "Google Sites: Title only"
        },
        {
         "vi": "phần đầu trang thấp, không ảnh nền",
         "en": "a short header with no background image"
        }
       ],
       [
        {
         "vi": "Google Sites: Xem trước, chọn điện thoại",
         "en": "Google Sites: Preview on phone"
        },
        {
         "vi": "thấy phần đầu trang trên màn hình nhỏ",
         "en": "the header on a small screen"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Preview before you publish.",
     "Xem trước rồi mới xuất bản."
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
    "vi": "Ba cái tên dễ nhầm và bốn loại tiêu đề",
    "en": "Three easily confused names and four header types"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tên",
        "en": "Name"
       },
       {
        "vi": "Đặt ở đâu",
        "en": "Where"
       },
       {
        "vi": "Ai thấy",
        "en": "Who sees it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tên tệp",
         "en": "File name"
        },
        {
         "vi": "ô Trang web không có tiêu đề",
         "en": "the Untitled site box"
        },
        {
         "vi": "chỉ người soạn (trong Drive)",
         "en": "only the editor (in Drive)"
        }
       ],
       [
        {
         "vi": "Tên trang web",
         "en": "Site name"
        },
        {
         "vi": "Nhập tên trang web",
         "en": "Enter site name"
        },
        {
         "vi": "người xem, thẻ trình duyệt",
         "en": "visitors and the browser tab"
        }
       ],
       [
        {
         "vi": "Tiêu đề trang",
         "en": "Page title"
        },
        {
         "vi": "Tiêu đề trang, giữa đầu trang",
         "en": "Your page title, in the header"
        },
        {
         "vi": "người xem",
         "en": "visitors"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Bốn loại tiêu đề từ cao đến thấp: Ảnh bìa, Biểu ngữ lớn, Biểu ngữ, Chỉ tiêu đề. Trang chủ cần ấn tượng hợp với Ảnh bìa hoặc Biểu ngữ lớn; trang con nhiều nội dung hợp với Biểu ngữ hoặc Chỉ tiêu đề.",
      "en": "The four header types, tallest first: Cover, Large banner, Banner, Title only. A home page that should impress suits Cover or Large banner; content-heavy sub-pages suit Banner or Title only."
     }
    }
   ],
   "giang": [
    [
     "The file name is only for you.",
     "Tên tệp chỉ dành cho người soạn."
    ]
   ],
   "meo": "Năng lực số: dùng ảnh tự chụp hoặc có giấy phép, tôn trọng bản quyền."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sáu bước làm phần đầu trang",
    "en": "Six steps to build a header"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Google Sites: sites.google.com → Trống. Màn hình có thanh trên cùng, vùng làm việc và bảng bên phải với ba thẻ Chèn, Trang, Giao diện; tự lưu vào Google Drive.",
       "en": "Google Sites: sites.google.com → Blank. The screen has a top bar, a workspace and a right panel with Insert, Pages and Themes tabs; it saves to Google Drive automatically."
      },
      {
       "vi": "Sáu bước: (1) tên tệp; (2) logo, tên trang web, favicon, thông báo; (3) loại tiêu đề, hình nền; (4) tiêu đề trang; (5) xem trước; (6) xuất bản, truy cập qua URL sites.google.com/view/…; sửa xong phải xuất bản lại.",
       "en": "Six steps: (1) file name; (2) logo, site name, favicon, announcement; (3) header type, background; (4) page title; (5) preview; (6) publish and open the sites.google.com/view/… address; republish after every change."
      },
      {
       "vi": "Bằng mã: <header> chứa <img alt>, <h1>, <p>, <nav>; favicon khai báo bằng <link rel=\"icon\"> trong <head>; background-image phủ lên background-color, không tải được ảnh thì vẫn còn màu nền.",
       "en": "In code: <header> holds <img alt>, <h1>, <p> and <nav>; the favicon is declared with <link rel=\"icon\"> in <head>; background-image covers background-color, and the colour stays if the image fails."
      }
     ]
    }
   ],
   "giang": [
    [
     "Publish again after every change.",
     "Xuất bản lại sau mỗi lần sửa."
    ]
   ],
   "lenh": [
    [
     "Say the six steps aloud in English.",
     "Đọc to sáu bước bằng tiếng Anh."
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
    "vi": "Mã mẫu: phần đầu trang câu lạc bộ",
    "en": "Sample code: the club header"
   },
   "khoi": [
    {
     "p": {
      "vi": "<style> header {background-color: #10263a; color: white; text-align: center; padding: 20px;} header h1 {font-family: Arial, sans-serif; font-size: 32px; margin: 8px 0;} nav a {color: #f5a524; margin: 0 12px; text-decoration: none;} </style> <header> <img src=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Logo câu lạc bộ\" width=\"120\"> <h1>CLB Bóng đá 12A1</h1> <p>Đoàn kết – Kỉ luật – Chiến thắng</p> <nav><a href=\"#\">Trang chủ</a><a href=\"#\">Lịch tập</a><a href=\"#\">Cầu thủ</a></nav> </header>",
      "en": "<style> header {background-color: #10263a; color: white; text-align: center; padding: 20px;} header h1 {font-family: Arial, sans-serif; font-size: 32px; margin: 8px 0;} nav a {color: #f5a524; margin: 0 12px; text-decoration: none;} </style> <header> <img src=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Club logo\" width=\"120\"> <h1>12A1 Football Club</h1> <p>Unity – Discipline – Victory</p> <nav><a href=\"#\">Home</a><a href=\"#\">Training</a><a href=\"#\">Players</a></nav> </header>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: nền xanh đen, ảnh rộng 120px, tiêu đề trắng, thanh điều hướng chữ vàng cam.",
       "en": "Paste it into a try-it cell and view the page: a dark navy background, a 120px image, a white title and an amber nav bar."
      },
      {
       "vi": "Ảnh trong mã mẫu lấy từ Góc Lý Tin; trang thật dùng logo của câu lạc bộ.",
       "en": "The sample image comes from Góc Lý Tin; a real site uses the club's own logo."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Google Sites writes code like this for you.",
     "Google Sites viết mã kiểu này giúp em."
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
    "vi": "Hướng dẫn này của AI đúng hay sai?",
    "en": "Is this AI advice right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: làm sao để người xem thấy tên “CLB Bóng đá 12A1” ở đầu trang và trên thẻ trình duyệt? Chatbot trả lời: Nháy vào ô Trang web không có tiêu đề ở góc trên bên trái màn hình soạn thảo, nhập CLB Bóng đá 12A1 là xong.",
      "en": "Question: how do visitors see “CLB Bóng đá 12A1” in the header and on the browser tab? A chatbot answers: Click the Untitled site box at the top left of the editor, type CLB Bóng đá 12A1 and you're done."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hướng dẫn sai ở đâu?",
       "en": "What is wrong with the advice?"
      },
      "chon": [
       {
        "vi": "Ô đó là tên tệp, chỉ người soạn thấy trong Drive; muốn người xem thấy phải nhập ở Nhập tên trang web trên đầu trang.",
        "en": "That box is the file name, seen only by the editor in Drive; for visitors, type it in Enter site name on the header."
       },
       {
        "vi": "Đúng, không có gì sai.",
        "en": "It's right."
       },
       {
        "vi": "Phải nhập vào thẻ Chèn.",
        "en": "It must go in the Insert tab."
       },
       {
        "vi": "Phải đổi tên tài khoản Google.",
        "en": "You must rename the Google account."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thử trên Google Sites: đổi ô tên tệp, Xem trước thì đầu trang không đổi. Còn phải Xuất bản lại để người xem thấy.",
       "en": "Try it on Google Sites: change the file name box and Preview; the header doesn't change. You also need to publish again."
      }
     }
    }
   ],
   "giang": [
    [
     "Check AI steps on the real screen.",
     "Kiểm tra các bước của AI trên màn hình thật."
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
       "vi": "Favicon được thiết lập ở đâu trên Google Sites?",
       "en": "Where do you set the favicon in Google Sites?"
      },
      "chon": [
       {
        "vi": "Cài đặt → Hình ảnh thương hiệu → Biểu tượng trang web",
        "en": "Settings → Brand images → Favicon"
       },
       {
        "vi": "Thẻ Chèn → Hình ảnh",
        "en": "Insert tab → Images"
       },
       {
        "vi": "Loại tiêu đề",
        "en": "Header type"
       },
       {
        "vi": "Tiêu đề trang",
        "en": "Page title"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Favicon nằm trong Cài đặt, mục Hình ảnh thương hiệu; nên dùng ảnh vuông, đơn giản.",
       "en": "The favicon is in Settings, Brand images; use a simple square image."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 24 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 24 practice test with solutions on Góc Lý Tin."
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
    "vi": "Xuất bản trang câu lạc bộ",
    "en": "Publish the club site"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: làm phần đầu trang Google Sites cho câu lạc bộ của lớp em với logo, favicon, ảnh nền tự chụp và tiêu đề trang.",
       "en": "At home: build a Google Sites header for your class club with a logo, favicon, your own background photo and a page title."
      },
      {
       "vi": "Xuất bản với địa chỉ chữ thường, không dấu (ví dụ clb-bongda-12a1) và gửi địa chỉ cho cả nhóm kiểm tra.",
       "en": "Publish with a lower-case, accent-free address (e.g. clb-bongda-12a1) and send it to the group to check."
      },
      {
       "vi": "Thử bốn loại tiêu đề, chọn loại hợp nhất cho trang chủ.",
       "en": "Try the four header types and pick the best one for the home page."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ảnh nào được phép dùng làm ảnh nền? Vì sao nên dùng ảnh tự chụp?",
      "en": "Discuss: which photos may you use as a background? Why use your own?"
     }
    }
   ],
   "giang": [
    [
     "Use photos you have the right to use.",
     "Dùng ảnh em có quyền sử dụng."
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
        "template",
        "mẫu có sẵn"
       ],
       [
        "logo",
        "biểu trưng"
       ],
       [
        "upload",
        "tải lên"
       ],
       [
        "banner",
        "biểu ngữ"
       ],
       [
        "announcement",
        "thông báo"
       ],
       [
        "theme",
        "chủ đề giao diện"
       ],
       [
        "preview",
        "xem trước"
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
       "vi": "Kể bốn loại tiêu đề của Google Sites.",
       "en": "Name the four Google Sites header types."
      },
      {
       "vi": "Tên tệp và tên trang web khác nhau thế nào?",
       "en": "How do the file name and site name differ?"
      },
      {
       "vi": "Sửa trang xong cần làm gì để người xem thấy?",
       "en": "After editing, what must you do so visitors see it?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: Ảnh bìa, Biểu ngữ lớn, Biểu ngữ, Chỉ tiêu đề. Câu 3: nháy Xuất bản lại.",
      "en": "Answer to question 1: Cover, Large banner, Banner, Title only. Question 3: publish again."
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
      "vi": "Bài sau: xây dựng phần thân và chân trang web. Về nhà làm phần đầu trang câu lạc bộ và đề tự luyện.",
      "en": "Next lesson: building the body and footer. At home, make the club header and do the practice test."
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
