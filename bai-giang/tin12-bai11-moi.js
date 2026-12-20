/* Bài giảng song ngữ – Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai11.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Ảnh có src sai: trình duyệt hiện biểu tượng ảnh hỏng kèm chữ alt. Đổi src thành https://thayphongpq.github.io/anh-chia-se.png thì ảnh hiện. Mã AI gõ scr thay cho src nên không có ảnh, chỉ hiện chữ alt. controls hiện thanh điều khiển; autoplay thường chỉ chạy khi có muted. iframe src="https://thayphongpq.github.io/tin-hoc/tin12-bai07.html" hiện trang Bài 7 trong khung.
   Bài cũ tin12-bai11 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai11-moi",
 "tomTat": "../tin-hoc/tin12-bai11.html",
 "tieuDe": {
  "vi": "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web (khung Góc Lý Tin)",
  "en": "Lesson 11. Adding media files and inline frames to a web page (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Một ảnh đội bóng, một đoạn nhạc cổ vũ ngắn (tệp thật) để học sinh chèn khi làm ở nhà.",
     "en": "A team photo and a short chant recording (real files) for students to insert at home."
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
    "vi": "Mức 3: img (image), src (source), alt (alternative text), audio, video, iframe (inline frame) đều là tiếng Anh, nên dạy được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 11. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên đầy đủ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: img (image), src (source), alt (alternative text), audio, video and iframe (inline frame) are all English, so much can be taught in English; word list (slide 4), Worksheet 11. New classes: Level 2 – teach in Vietnamese and read full names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 11; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "bitmap",
     "am": "/ˈbɪtmæp/",
     "nghia": "ảnh điểm ảnh",
     "cau": "A JPG photo is a bitmap image."
    },
    {
     "tu": "vector",
     "am": "/ˈvektə/",
     "nghia": "ảnh vectơ",
     "cau": "A vector logo stays sharp when you zoom in."
    },
    {
     "tu": "alternative text",
     "am": "/ɔːlˈtɜːnətɪv tekst/",
     "nghia": "văn bản thay thế",
     "cau": "Always add alternative text to images."
    },
    {
     "tu": "aspect ratio",
     "am": "/ˈæspekt ˈreɪʃiəʊ/",
     "nghia": "tỉ lệ khung hình",
     "cau": "Keep the aspect ratio so the photo is not stretched."
    },
    {
     "tu": "controls",
     "am": "/kənˈtrəʊlz/",
     "nghia": "thanh điều khiển",
     "cau": "Add controls so users can pause the video."
    },
    {
     "tu": "embed",
     "am": "/ɪmˈbed/",
     "nghia": "nhúng",
     "cau": "We embed a YouTube video with an iframe."
    },
    {
     "tu": "inline frame",
     "am": "/ˈɪnlaɪn freɪm/",
     "nghia": "khung nội tuyến",
     "cau": "An inline frame shows another page inside this one."
    },
    {
     "tu": "source",
     "am": "/sɔːs/",
     "nghia": "nguồn (tệp nguồn)",
     "cau": "The src attribute gives the source file."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Chọn định dạng",
       "en": "Choosing a format"
      },
      "mau": [
       "We should use PNG because it has a transparent background.",
       "SVG is better for logos because it stays sharp."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả mã",
       "en": "Describing code"
      },
      "mau": [
       "This video is 320 pixels wide and starts muted.",
       "The image is 400 pixels wide; the height is calculated."
      ]
     },
     {
      "chucNang": {
       "vi": "Tìm lỗi",
       "en": "Finding errors"
      },
      "mau": [
       "The image does not show because the path is wrong.",
       "The video has no buttons because controls is missing."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thẻ, thuộc tính, kết quả hai chương trình và khi giải thích vì sao ảnh, video không hiện.",
     "en": "Ss use English when they read tags, attributes and program results, and when they explain why an image or video does not show."
    }
   },
   "c4": {
    "content": {
     "vi": "Định dạng ảnh điểm ảnh, vectơ; thẻ img (src, alt, width, height, title); audio, video (controls, autoplay, muted, loop, poster), source; khung nội tuyến iframe (src, width, height, name), liên kết có target trùng tên khung.",
     "en": "Bitmap and vector formats; img (src, alt, width, height, title); audio and video (controls, autoplay, muted, loop, poster), source; iframe (src, width, height, name) and links whose target matches the frame name."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để chọn định dạng, mô tả mã và tìm lỗi.",
     "en": "Use the frames in b) to choose formats, describe code and find errors."
    },
    "cognition": {
     "vi": "Tính kích thước ảnh theo tỉ lệ; so sánh ưu, nhược điểm của khung nội tuyến.",
     "en": "Calculate image sizes by ratio; compare the pros and cons of inline frames."
    },
    "culture": {
     "vi": "Câu lạc bộ Nhiếp ảnh, Quốc ca, lễ khai giảng; văn bản thay thế giúp người khiếm thị.",
     "en": "A photography club, the national anthem and the school opening day; alternative text helps blind users."
    }
   },
   "phieu": {
    "tomTat": [
     "Bitmap images (JPG, PNG, GIF, WebP) store each pixel; vector images (SVG) stay sharp when zoomed.",
     "<img src=\"...\" alt=\"...\" width=\"...\"> has no closing tag; set only one of width or height to keep the shape.",
     "<audio> and <video> need controls to show buttons; autoplay usually needs muted; <source> gives several formats.",
     "<iframe src=\"...\" name=\"frame\"> shows another page inside this page; <a target=\"frame\"> opens a page in it."
    ],
    "viDu": {
     "de": "A photo is 720 x 450 pixels and is inserted with width=\"600\" only. What size is it on the page?",
     "buoc": [
      "Step 1 – Only the width is set, so the browser keeps the aspect ratio.",
      "Step 2 – Height = 450 x 600 / 720 = 375 pixels.",
      "Step 3 – The image shows at 600 x 375 pixels."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which attribute of img is required?",
      "chon": [
       "alt",
       "src",
       "width",
       "title"
      ],
      "dung": 1,
      "dap": "B. src gives the path to the image file."
     },
     {
      "loai": "ghep",
      "de": "Match each attribute with its job.",
      "cap": [
       [
        "alt",
        "văn bản thay thế"
       ],
       [
        "controls",
        "hiện nút điều khiển"
       ],
       [
        "poster",
        "ảnh trước khi phát video"
       ],
       [
        "name",
        "tên khung nội tuyến"
       ]
      ],
      "dap": "1 – văn bản thay thế; 2 – hiện nút điều khiển; 3 – ảnh trước khi phát video; 4 – tên khung nội tuyến."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "img can only show JPG files.",
        "dung": false
       },
       {
        "en": "SVG is a vector format.",
        "dung": true
       },
       {
        "en": "A YouTube watch?v= address works as an iframe src.",
        "dung": false
       },
       {
        "en": "A link with target equal to the iframe name opens inside the frame.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "A photo is 800 x 600 pixels and is inserted with height=\"300\" only. What is the width?",
      "dap": "800 x 300 / 600 = 400 pixels."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why you should always write alt for an image.",
      "dap": "alt shows when the image cannot load, and screen readers read it to blind users."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 11; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt ảnh điểm ảnh và ảnh vectơ; chọn định dạng phù hợp.",
      "en": "Tells bitmap and vector images apart and chooses a suitable format."
     },
     {
      "vi": "Chèn đúng ảnh, âm thanh, video với các thuộc tính chính.",
      "en": "Inserts images, sound and video with the main attributes."
     },
     {
      "vi": "Tạo khung nội tuyến và liên kết mở trang trong khung.",
      "en": "Makes an inline frame and links that open pages in it."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng wide, high, muted, embed.",
      "en": "Uses wide, high, muted and embed correctly."
     },
     {
      "vi": "Giải thích lỗi bằng câu có because.",
      "en": "Explains errors with a because sentence."
     }
    ],
    "exit": [
     {
      "vi": "Viết thẻ chèn âm thanh nhac.mp3 có thanh điều khiển.",
      "en": "Write the tag for nhac.mp3 with controls."
     },
     {
      "vi": "Viết liên kết mở tin_tuc.html trong khung name=\"khung\".",
      "en": "Write a link that opens tin_tuc.html in the frame named khung."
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
     "vi": "Đặt tình huống đưa ảnh, âm thanh, video lên website; dự đoán ảnh có đường dẫn sai.",
     "en": "Set the multimedia problem; predict an image with a wrong path."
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
     "vi": "Thử trang câu lạc bộ Nhiếp ảnh (đổi src ảnh), khung nội tuyến có tên và liên kết target.",
     "en": "Try the Photography club page (change the image src) and the named inline frame with target links."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai11.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai11.html; observation table."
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
     "vi": "Lập bảng thuộc tính của img, audio, video, iframe; giải thích vì sao luôn cần alt.",
     "en": "Make an attribute table for img, audio, video and iframe; explain why alt is always needed."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng thuộc tính.",
     "en": "Try-it cell, attribute table."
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
     "vi": "Kiến thức: chèn tệp đa phương tiện và khung nội tuyến",
     "en": "Explain: multimedia and inline frames"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định dạng tệp, các thẻ và thuộc tính song ngữ; đọc mã mẫu.",
     "en": "State file formats, tags and attributes in both languages; read sample code."
    },
    "noiDung": {
     "vi": "<img src alt width>; <audio controls>; <video controls muted loop poster>; <source>; <iframe src name>.",
     "en": "<img src alt width>; <audio controls>; <video controls muted loop poster>; <source>; <iframe src name>."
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
     "vi": "Phản biện mã chèn ảnh do AI viết gõ scr thay src.",
     "en": "Question AI image code that types scr for src."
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
     "vi": "Luyện tập chọn thuộc tính, làm trang đa phương tiện của đội; củng cố từ vựng.",
     "en": "Practise choosing attributes and make the team's multimedia page; review vocabulary."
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
    "vi": "Bài 11. Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web",
    "en": "Lesson 11. Adding media files and inline frames to a web page"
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
      "vi": "Đưa ảnh đội, bài hát cổ vũ, video bàn thắng lên website đội bóng → thử thẻ img, audio, video, iframe trên trang tự học → lập bảng thuộc tính → phản biện mã ảnh do AI gõ nhầm thuộc tính",
      "en": "Putting the team photo, the chant and a goal video on the team website → try img, audio, video and iframe on the self-study page → make an attribute table → question AI image code with a mistyped attribute"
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
     "Good morning, class. A website with a team photo, a chant and a goal video is much more fun than plain text. Today we add them with HTML.",
     "Chào cả lớp. Website có ảnh đội, bài hát cổ vũ, video bàn thắng hấp dẫn hơn nhiều so với toàn chữ. Hôm nay ta chèn chúng bằng HTML."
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
     "bitmap",
     "/ˈbɪtmæp/",
     "ảnh điểm ảnh"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai11.html (ô thử mã HTML: img, audio, video, iframe, khung có tên và liên kết target). Tệp ảnh, video trong ví dụ không có sẵn nên khung xem trước hiện chữ alt; để thấy ảnh thật, đổi src thành https://thayphongpq.github.io/anh-chia-se.png; để thấy khung nội tuyến, đổi src của iframe thành một trang của Góc Lý Tin. Bài cũ (tin12-bai11) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** các định dạng ảnh, âm thanh, video trên web; thẻ img, audio, video, source, iframe và các thuộc tính.",
       "en": "**Recognise** web image, audio and video formats; the img, audio, video, source and iframe tags and their attributes."
      },
      {
       "vi": "**Thử, sửa mã chèn ảnh, khung nội tuyến trên trang tự học** và quan sát kết quả.",
       "en": "**Try and edit image and inline frame code on the self-study page** and watch the result."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** ý nghĩa của src, alt, controls, width.",
       "en": "**Read and explain src, alt, controls and width in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện tên thuộc tính gõ sai.",
       "en": "**Judge code written by AI**: spot a mistyped attribute name."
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
         "vi": "Tình huống đa phương tiện cho website đội bóng; dự đoán",
         "en": "Multimedia for the team website; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử img, iframe trên trang tự học",
         "en": "Try img and iframe on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng thuộc tính các thẻ đa phương tiện",
         "en": "A table of multimedia tag attributes"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Ảnh, âm thanh, video, khung nội tuyến song ngữ",
         "en": "Images, audio, video and inline frames in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã ảnh của AI",
         "en": "Fix the AI image code"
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
         "vi": "Chọn định dạng tệp phù hợp; viết alt giúp người khiếm thị; dùng ảnh, nhạc đúng bản quyền.",
         "en": "Choose suitable file formats; write alt text for blind users; use pictures and music legally."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI gợi ý nội dung alt cho ảnh, rồi tự sửa cho đúng với ảnh.",
         "en": "Ask AI to suggest alt text, then correct it to match the picture."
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
         "vi": "bitmap",
         "en": "bitmap"
        },
        {
         "vi": "/ˈbɪtmæp/",
         "en": "/ˈbɪtmæp/"
        },
        {
         "vi": "ảnh điểm ảnh",
         "en": "ảnh điểm ảnh"
        }
       ],
       [
        {
         "vi": "vector",
         "en": "vector"
        },
        {
         "vi": "/ˈvektə/",
         "en": "/ˈvektə/"
        },
        {
         "vi": "ảnh vectơ",
         "en": "ảnh vectơ"
        }
       ],
       [
        {
         "vi": "alternative text",
         "en": "alternative text"
        },
        {
         "vi": "/ɔːlˈtɜːnətɪv tekst/",
         "en": "/ɔːlˈtɜːnətɪv tekst/"
        },
        {
         "vi": "văn bản thay thế",
         "en": "văn bản thay thế"
        }
       ],
       [
        {
         "vi": "aspect ratio",
         "en": "aspect ratio"
        },
        {
         "vi": "/ˈæspekt ˈreɪʃiəʊ/",
         "en": "/ˈæspekt ˈreɪʃiəʊ/"
        },
        {
         "vi": "tỉ lệ khung hình",
         "en": "tỉ lệ khung hình"
        }
       ],
       [
        {
         "vi": "controls",
         "en": "controls"
        },
        {
         "vi": "/kənˈtrəʊlz/",
         "en": "/kənˈtrəʊlz/"
        },
        {
         "vi": "thanh điều khiển",
         "en": "thanh điều khiển"
        }
       ],
       [
        {
         "vi": "embed",
         "en": "embed"
        },
        {
         "vi": "/ɪmˈbed/",
         "en": "/ɪmˈbed/"
        },
        {
         "vi": "nhúng",
         "en": "nhúng"
        }
       ],
       [
        {
         "vi": "inline frame",
         "en": "inline frame"
        },
        {
         "vi": "/ˈɪnlaɪn freɪm/",
         "en": "/ˈɪnlaɪn freɪm/"
        },
        {
         "vi": "khung nội tuyến",
         "en": "khung nội tuyến"
        }
       ],
       [
        {
         "vi": "source",
         "en": "source"
        },
        {
         "vi": "/sɔːs/",
         "en": "/sɔːs/"
        },
        {
         "vi": "nguồn (tệp nguồn)",
         "en": "nguồn (tệp nguồn)"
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
     "bitmap",
     "/ˈbɪtmæp/",
     "ảnh điểm ảnh"
    ],
    [
     "vector",
     "/ˈvektə/",
     "ảnh vectơ"
    ],
    [
     "alternative text",
     "/ɔːlˈtɜːnətɪv tekst/",
     "văn bản thay thế"
    ],
    [
     "aspect ratio",
     "/ˈæspekt ˈreɪʃiəʊ/",
     "tỉ lệ khung hình"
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
    "vi": "Tình huống: website đội bóng sinh động",
    "en": "Problem: a lively team website"
   },
   "khoi": [
    {
     "p": {
      "vi": "Website đội bóng cần có ảnh cả đội, bài hát cổ vũ, video bàn thắng đẹp nhất và một khung hiện trang lịch thi đấu ngay trong trang chủ.",
      "en": "The team website needs a team photo, the team chant, the best goal on video and a frame showing the fixtures page inside the home page."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Nội dung",
        "en": "Content"
       },
       {
        "vi": "Thẻ HTML",
        "en": "HTML tag"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ảnh cả đội",
         "en": "Team photo"
        },
        {
         "vi": "<img>",
         "en": "<img>"
        }
       ],
       [
        {
         "vi": "Bài hát cổ vũ",
         "en": "Team chant"
        },
        {
         "vi": "<audio>",
         "en": "<audio>"
        }
       ],
       [
        {
         "vi": "Video bàn thắng",
         "en": "Goal video"
        },
        {
         "vi": "<video>",
         "en": "<video>"
        }
       ],
       [
        {
         "vi": "Trang lịch thi đấu trong khung",
         "en": "Fixtures page in a frame"
        },
        {
         "vi": "<iframe>",
         "en": "<iframe>"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao ảnh trên web nên có thuộc tính alt?",
       "en": "Why should web images have an alt attribute?"
      },
      "chon": [
       {
        "vi": "Để hiện chữ thay thế khi ảnh không tải được và để phần mềm đọc màn hình đọc cho người khiếm thị.",
        "en": "To show replacement text when the image fails and so screen readers can read it to blind users."
       },
       {
        "vi": "Để ảnh to hơn.",
        "en": "To make the image bigger."
       },
       {
        "vi": "Để ảnh có màu.",
        "en": "To colour the image."
       },
       {
        "vi": "Không cần.",
        "en": "It isn't needed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học chèn ảnh, âm thanh, video và khung nội tuyến.",
       "en": "This lesson covers images, audio, video and inline frames."
      }
     }
    }
   ],
   "giang": [
    [
     "Pictures and sound make pages come alive.",
     "Hình ảnh và âm thanh làm trang sinh động."
    ]
   ],
   "meo": "Có thể chiếu trang web của một câu lạc bộ thể thao có ảnh và video."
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
      "vi": "<img src=\"hinh/clb_nhiep_anh.jpg\" alt=\"Thành viên câu lạc bộ chụp ảnh ngoài trời\">, nhưng thư mục hinh không có tệp đó. Trang hiện gì?",
      "en": "<img src=\"hinh/clb_nhiep_anh.jpg\" alt=\"Thành viên câu lạc bộ chụp ảnh ngoài trời\">, but the hinh folder has no such file. What does the page show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Không hiện gì.",
       "en": "A. Nothing."
      },
      {
       "vi": "B. Biểu tượng ảnh hỏng kèm chữ alt.",
       "en": "B. A broken image icon with the alt text."
      },
      {
       "vi": "C. Một trang báo lỗi.",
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
   "meo": "Đáp án B: alt thay cho ảnh khi ảnh không tải được."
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
       "vi": "Chèn tệp đa phương tiện và khung nội tuyến – trang tự học Tin 12 Bài 11 (ô thử mã HTML)",
       "en": "Multimedia and inline frames – Tin 12 Lesson 11 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai11.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này (trang câu lạc bộ Nhiếp ảnh, khung có tên).",
      "ds": [
       {
        "vi": "Trang câu lạc bộ Nhiếp ảnh: Thử mã này, xem chữ alt hiện thay ảnh; rồi đổi src thành https://thayphongpq.github.io/anh-chia-se.png.",
        "en": "Photography club page: Try this code and see the alt text instead of the photo; then change src to https://thayphongpq.github.io/anh-chia-se.png."
       },
       {
        "vi": "Đổi width=\"400\" thành width=\"200\": chiều cao thay đổi thế nào?",
        "en": "Change width=\"400\" to width=\"200\": what happens to the height?"
       },
       {
        "vi": "Khung có tên: đổi src của iframe thành https://thayphongpq.github.io/tin-hoc/tin12-bai07.html rồi Xem trang.",
        "en": "The named frame: change the iframe src to https://thayphongpq.github.io/tin-hoc/tin12-bai07.html and view the page."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the path and view the page again.",
     "Đổi đường dẫn rồi xem lại trang."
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
         "vi": "img, src sai",
         "en": "img, wrong src"
        },
        {
         "vi": "biểu tượng ảnh hỏng, chữ alt",
         "en": "broken image icon, alt text"
        }
       ],
       [
        {
         "vi": "img, src đúng (https://…/anh-chia-se.png)",
         "en": "img, correct src (https://…/anh-chia-se.png)"
        },
        {
         "vi": "ảnh hiện rộng 400 điểm ảnh",
         "en": "the image, 400 pixels wide"
        }
       ],
       [
        {
         "vi": "width=\"200\"",
         "en": "width=\"200\""
        },
        {
         "vi": "ảnh nhỏ lại, chiều cao tự giảm theo tỉ lệ",
         "en": "smaller image, height scales down to match"
        }
       ],
       [
        {
         "vi": "video, audio có controls",
         "en": "video, audio with controls"
        },
        {
         "vi": "thanh điều khiển phát, dừng, âm lượng",
         "en": "a play, pause and volume bar"
        }
       ],
       [
        {
         "vi": "iframe src là trang Bài 7",
         "en": "iframe src set to the Lesson 7 page"
        },
        {
         "vi": "trang Bài 7 hiện trong khung",
         "en": "the Lesson 7 page inside the frame"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The alt text appears when the picture is missing.",
     "Chữ alt hiện khi thiếu ảnh."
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
    "vi": "Thuộc tính của các thẻ đa phương tiện",
    "en": "Attributes of multimedia tags"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thuộc tính",
        "en": "Attribute"
       },
       {
        "vi": "Dùng với",
        "en": "Used with"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "src",
         "en": "src"
        },
        {
         "vi": "img, audio, video, source, iframe",
         "en": "img. audio. video. source. iframe"
        },
        {
         "vi": "đường dẫn tới tệp hoặc trang",
         "en": "the path to the file or page"
        }
       ],
       [
        {
         "vi": "alt",
         "en": "alt"
        },
        {
         "vi": "img",
         "en": "img"
        },
        {
         "vi": "chữ thay thế khi ảnh không hiện",
         "en": "text shown if the image fails"
        }
       ],
       [
        {
         "vi": "width, height",
         "en": "width. height"
        },
        {
         "vi": "img, video, iframe",
         "en": "img. video. iframe"
        },
        {
         "vi": "kích thước (điểm ảnh)",
         "en": "size (pixels)"
        }
       ],
       [
        {
         "vi": "controls",
         "en": "controls"
        },
        {
         "vi": "audio, video",
         "en": "audio. video"
        },
        {
         "vi": "hiện thanh điều khiển",
         "en": "show the control bar"
        }
       ],
       [
        {
         "vi": "autoplay, muted, loop",
         "en": "autoplay. muted. loop"
        },
        {
         "vi": "audio, video",
         "en": "audio. video"
        },
        {
         "vi": "tự phát, tắt tiếng, phát lặp",
         "en": "play automatically, mute, repeat"
        }
       ],
       [
        {
         "vi": "name",
         "en": "name"
        },
        {
         "vi": "iframe",
         "en": "iframe"
        },
        {
         "vi": "tên khung để liên kết target mở trang vào",
         "en": "the frame's name, so target links open pages in it"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: chỉ đặt width thì trình duyệt giữ tỉ lệ ảnh. Tệp phải có thật ở đúng đường dẫn; khi thiếu tệp, alt giúp người xem vẫn hiểu nội dung.",
      "en": "Conclusion: set only width and the browser keeps the image's proportions. The file must really exist at that path; when it doesn't, alt still tells the viewer what was there."
     }
    }
   ],
   "giang": [
    [
     "Always give an alt text.",
     "Luôn ghi chữ alt."
    ]
   ],
   "meo": "Năng lực số: dùng nội dung số có trách nhiệm, chú ý người dùng khiếm thị."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đa phương tiện và khung nội tuyến",
    "en": "Multimedia and inline frames"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ảnh trên web: JPG, PNG, GIF, WebP (điểm ảnh), SVG (vectơ). Chèn bằng thẻ rỗng <img src=\"…\" alt=\"…\" width=\"…\">.",
       "en": "Web images: JPG, PNG, GIF, WebP (bitmap) and SVG (vector). Insert them with the empty tag <img src=\"…\" alt=\"…\" width=\"…\">."
      },
      {
       "vi": "Âm thanh <audio>, video <video> (MP3, WAV, OGG; MP4, WebM). Thuộc tính controls, autoplay, muted, loop, poster; nhiều tệp dự phòng bằng <source>.",
       "en": "Audio <audio> and video <video> (MP3, WAV, OGG; MP4, WebM). Attributes controls, autoplay, muted, loop and poster; fallback files with <source>."
      },
      {
       "vi": "Khung nội tuyến <iframe src=\"…\" name=\"…\"> hiện một trang web khác bên trong trang; liên kết có target=\"tên khung\" mở trang vào khung đó.",
       "en": "An inline frame <iframe src=\"…\" name=\"…\"> shows another web page inside the page; a link with target=\"frame name\" opens a page in that frame."
      }
     ]
    }
   ],
   "giang": [
    [
     "An iframe is a window inside a page.",
     "iframe là một cửa sổ bên trong trang."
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
     "inline frame",
     "/ˈɪnlaɪn freɪm/",
     "khung nội tuyến"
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
    "vi": "Mã mẫu: trang chủ đội bóng",
    "en": "Sample code: the team home page"
   },
   "khoi": [
    {
     "p": {
      "vi": "<h1>Đội bóng 12A1</h1> <img src=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Ảnh giới thiệu Góc Lý Tin\" width=\"300\"> <h2>Bài học tuần này</h2> <iframe src=\"https://thayphongpq.github.io/tin-hoc/tin12-bai11.html\" width=\"500\" height=\"250\" title=\"Bài 11\"></iframe>",
      "en": "<h1>Team 12A1</h1> <img src=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Góc Lý Tin banner\" width=\"300\"> <h2>This week's lesson</h2> <iframe src=\"https://thayphongpq.github.io/tin-hoc/tin12-bai11.html\" width=\"500\" height=\"250\" title=\"Lesson 11\"></iframe>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: ảnh rộng 300 điểm ảnh và một khung hiện trang Bài 11.",
       "en": "Paste it into a try-it cell and view the page: a 300-pixel image and a frame showing the Lesson 11 page."
      },
      {
       "vi": "Ảnh và trang trong khung lấy từ Góc Lý Tin; khi làm website thật, em dùng ảnh của đội và trang của mình.",
       "en": "The image and the framed page come from Góc Lý Tin; on a real site, use your team's photo and pages."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Use full https addresses for files on the web.",
     "Dùng địa chỉ https đầy đủ cho tệp trên mạng."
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
    "vi": "Mã này của AI đúng hay sai?",
    "en": "Is this AI code right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Yêu cầu: chèn ảnh giới thiệu. Chatbot viết: <img scr=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Ảnh giới thiệu\" width=\"300\">.",
      "en": "Task: insert the banner image. A chatbot writes: <img scr=\"https://thayphongpq.github.io/anh-chia-se.png\" alt=\"Ảnh giới thiệu\" width=\"300\">."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao ảnh không hiện?",
       "en": "Why doesn't the image show?"
      },
      "chon": [
       {
        "vi": "Gõ nhầm scr thay cho src; trình duyệt không biết lấy ảnh ở đâu nên chỉ hiện chữ alt.",
        "en": "scr is typed instead of src; the browser doesn't know where to get the image, so it shows only the alt text."
       },
       {
        "vi": "Địa chỉ ảnh sai.",
        "en": "The image address is wrong."
       },
       {
        "vi": "Thiếu thẻ đóng </img>.",
        "en": "The </img> closing tag is missing."
       },
       {
        "vi": "width quá nhỏ.",
        "en": "width is too small."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã để thấy chỉ có chữ alt. Sửa scr thành src. img là thẻ rỗng, không có thẻ đóng.",
       "en": "Paste the AI code into a try-it cell and see only the alt text. Fix scr to src. img is an empty tag with no closing tag."
      }
     }
    }
   ],
   "giang": [
    [
     "One wrong letter can hide a picture.",
     "Sai một chữ cái có thể làm mất ảnh."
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
       "vi": "Thuộc tính nào làm hiện thanh phát, dừng, âm lượng của thẻ video?",
       "en": "Which attribute shows the play, pause and volume bar of a video?"
      },
      "chon": [
       {
        "vi": "controls",
        "en": "controls"
       },
       {
        "vi": "autoplay",
        "en": "autoplay"
       },
       {
        "vi": "loop",
        "en": "loop"
       },
       {
        "vi": "poster",
        "en": "poster"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "controls hiện thanh điều khiển; autoplay tự phát, loop phát lặp, poster là ảnh bìa trước khi phát.",
       "en": "controls shows the bar; autoplay starts it, loop repeats it, poster is the cover image before playing."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 11 practice test with solutions on Góc Lý Tin."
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
    "vi": "Trang đa phương tiện của đội",
    "en": "The team's multimedia page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: tạo thư mục web có hinh/doi_bong.jpg và am_thanh/co_vu.mp3; làm trang có ảnh đội (có alt), bài hát cổ vũ (controls).",
       "en": "At home: make a web folder with hinh/doi_bong.jpg and am_thanh/co_vu.mp3; build a page with the team photo (with alt) and the chant (with controls)."
      },
      {
       "vi": "Dùng khung có tên: hai liên kết target mở hai trang lịch thi đấu, kết quả vào cùng một iframe.",
       "en": "Use a named frame: two target links open the fixtures and results pages in the same iframe."
      },
      {
       "vi": "Nhúng một video bằng iframe theo mã Nhúng mà trang video cung cấp.",
       "en": "Embed a video with an iframe using the Embed code the video site gives you."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: khi đưa ảnh, video của bạn bè lên web, em cần xin phép và chú ý gì?",
      "en": "Discuss: what permission and care do you need before putting friends' photos or videos online?"
     }
    }
   ],
   "giang": [
    [
     "Ask before you post someone's photo.",
     "Xin phép trước khi đăng ảnh của người khác."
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
        "bitmap",
        "ảnh điểm ảnh"
       ],
       [
        "vector",
        "ảnh vectơ"
       ],
       [
        "alternative text",
        "văn bản thay thế"
       ],
       [
        "aspect ratio",
        "tỉ lệ khung hình"
       ],
       [
        "controls",
        "thanh điều khiển"
       ],
       [
        "embed",
        "nhúng"
       ],
       [
        "inline frame",
        "khung nội tuyến"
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
       "vi": "Viết thẻ chèn ảnh logo.png rộng 100 điểm ảnh, có alt.",
       "en": "Write the tag for logo.png, 100 pixels wide, with alt."
      },
      {
       "vi": "Thẻ nào chèn âm thanh?",
       "en": "Which tag inserts audio?"
      },
      {
       "vi": "iframe dùng để làm gì?",
       "en": "What is an iframe for?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: <img src=\"logo.png\" alt=\"Logo\" width=\"100\">. Câu 2: <audio>.",
      "en": "Answer to question 1: <img src=\"logo.png\" alt=\"Logo\" width=\"100\">. Question 2: <audio>."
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
      "vi": "Bài sau: tạo biểu mẫu. Về nhà làm trang đa phương tiện của đội và đề tự luyện.",
      "en": "Next lesson: forms. At home, make the team's multimedia page and do the practice test."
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
