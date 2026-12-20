/* Bài giảng song ngữ – Bài 7. HTML và cấu trúc trang web – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai07.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Tệp lop12a1.html có 10 phần tử: html, head, meta, title, body, h1, p, hr, p, b (dòng <!DOCTYPE html> không phải phần tử). Chữ Trang của em trong <title> hiện ở thẻ trang, không hiện trong vùng nội dung. <p>Trời <b>xanh</b>, mây <i>trắng</i>, nắng <u>vàng</u>.</p> có 4 phần tử: p, b, i, u. Mã AI <h1>Đội bóng 12A1<h1> thiếu dấu / nên phần sau cũng thành chữ tiêu đề.
   Bài cũ tin12-bai07 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai07-moi",
 "tomTat": "../tin-hoc/tin12-bai07.html",
 "tieuDe": {
  "vi": "Bài 7. HTML và cấu trúc trang web (khung Góc Lý Tin)",
  "en": "Lesson 7. HTML and the structure of a web page (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Phòng máy có trình duyệt; có thể thêm Notepad hoặc Notepad++ để lưu tệp .html.",
     "en": "A computer room with browsers; Notepad or Notepad++ for saving .html files if wanted."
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
    "vi": "Mức 3: tên thẻ HTML vốn là tiếng Anh viết tắt (head, body, title, p = paragraph, b = bold…), nên dạy được nhiều bằng tiếng Anh; dùng bảng từ (slide 4), lời giảng song ngữ, Worksheet 7. Lớp mới làm quen: Mức 2 – giảng chủ yếu bằng tiếng Việt, đọc tên thẻ bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: HTML tag names are English words or short forms (head, body, title, p = paragraph, b = bold…), so much can be taught in English; use the word list (slide 4), bilingual teacher talk and Worksheet 7. New classes: Level 2 – teach mainly in Vietnamese and read tag names in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 7; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "markup language",
     "am": "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/",
     "nghia": "ngôn ngữ đánh dấu",
     "cau": "HTML is a markup language, not a programming language."
    },
    {
     "tu": "tag",
     "am": "/tæɡ/",
     "nghia": "thẻ",
     "cau": "A tag is written between angle brackets."
    },
    {
     "tu": "element",
     "am": "/ˈelɪmənt/",
     "nghia": "phần tử",
     "cau": "An element is a tag plus its content."
    },
    {
     "tu": "attribute",
     "am": "/ˈætrɪbjuːt/",
     "nghia": "thuộc tính",
     "cau": "The attribute charset sets the encoding."
    },
    {
     "tu": "nested",
     "am": "/ˈnestɪd/",
     "nghia": "lồng nhau",
     "cau": "The b element is nested inside p."
    },
    {
     "tu": "root",
     "am": "/ruːt/",
     "nghia": "gốc",
     "cau": "The root of the tree is html."
    },
    {
     "tu": "browser",
     "am": "/ˈbraʊzə/",
     "nghia": "trình duyệt",
     "cau": "The browser reads the tags and shows the page."
    },
    {
     "tu": "source code",
     "am": "/ˈsɔːs ˌkəʊd/",
     "nghia": "mã nguồn",
     "cau": "Press Ctrl + U to view the source code."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu trúc",
       "en": "Describing structure"
      },
      "mau": [
       "The head contains the title.",
       "The body is a child of html."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích chức năng thẻ",
       "en": "Explaining what a tag does"
      },
      "mau": [
       "The h1 tag makes a big heading.",
       "The hr tag draws a line."
      ]
     },
     {
      "chucNang": {
       "vi": "Chỉ ra lỗi",
       "en": "Pointing out errors"
      },
      "mau": [
       "The closing tag is missing.",
       "You must close i before b."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thẻ, thông báo của hai chương trình và khi mô tả cây phần tử.",
     "en": "Ss use English when they read tag names, the programs' messages and when they describe the element tree."
    }
   },
   "c4": {
    "content": {
     "vi": "HTML, thẻ (đôi, đơn, thuộc tính, lồng nhau), phần tử; cấu trúc tệp HTML và cây phần tử; soạn tệp bằng Notepad, phần mềm chuyên nghiệp, trang trực tuyến.",
     "en": "HTML, tags (paired, single, attributes, nesting), elements; the structure of an HTML file and the element tree; editing with Notepad, professional editors and online tools."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả cấu trúc, chức năng thẻ và chỉ ra lỗi.",
     "en": "Use the frames in b) to describe structure, explain tags and point out errors."
    },
    "cognition": {
     "vi": "Phân biệt thẻ và phần tử; chuyển mã HTML thành cây; tìm lỗi đóng thẻ.",
     "en": "Tell tags from elements; turn HTML into a tree; find closing-tag errors."
    },
    "culture": {
     "vi": "Tim Berners-Lee và CERN; web là chuẩn mở chung của thế giới; dùng UTF-8 để hiển thị tiếng Việt.",
     "en": "Tim Berners-Lee and CERN; the web as an open world standard; using UTF-8 for Vietnamese."
    }
   },
   "phieu": {
    "tomTat": [
     "HTML (HyperText Markup Language) is used to create web pages; HTML files end in .html or .htm and are shown by a browser.",
     "Tags are written in angle brackets: paired tags like <p>…</p>, single tags like <hr>; tags can have attributes and can be nested.",
     "An element is a tag plus the content it affects.",
     "Structure: <!DOCTYPE html>, then <html> with <head> (meta, title) and <body> (content); the element tree has one root, html."
    ],
    "viDu": {
     "de": "Find and fix the error: <p>Sky is <b><i>blue</b></i>.</p>",
     "buoc": [
      "Step 1 – Open tags in order: p, b, i.",
      "Step 2 – The last one opened (i) must be closed first, but the code closes b first.",
      "Step 3 – Fix: <p>Sky is <b><i>blue</i></b>.</p>"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which part of an HTML file holds the content shown on the page?",
      "chon": [
       "head",
       "title",
       "body",
       "meta"
      ],
      "dung": 2,
      "dap": "C. Everything shown in the page area is inside body."
     },
     {
      "loai": "ghep",
      "de": "Match each tag with what it does.",
      "cap": [
       [
        "<h1>",
        "tiêu đề lớn"
       ],
       [
        "<p>",
        "đoạn văn"
       ],
       [
        "<hr>",
        "đường kẻ ngang"
       ],
       [
        "<b>",
        "chữ đậm"
       ]
      ],
      "dap": "1 – tiêu đề lớn; 2 – đoạn văn; 3 – đường kẻ ngang; 4 – chữ đậm."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "<P> and <p> are the same tag.",
        "dung": true
       },
       {
        "en": "<hr> needs a closing tag </hr>.",
        "dung": false
       },
       {
        "en": "The title appears on the browser tab.",
        "dung": true
       },
       {
        "en": "An HTML tree can have two roots.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "How many elements are in: <body><h1>Hi</h1><p>A <b>B</b></p><hr></body>?",
      "dap": "5 elements: body, h1, p, b, hr."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why we add <meta charset=\"utf-8\">.",
      "dap": "It tells the browser to use UTF-8, so Vietnamese letters are shown correctly."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 7; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được thẻ và phần tử HTML; thẻ đôi, thẻ đơn, thuộc tính.",
      "en": "Tells tags from elements; paired tags, single tags and attributes."
     },
     {
      "vi": "Viết được khung tệp HTML và vẽ được cây phần tử.",
      "en": "Writes the HTML skeleton and draws the element tree."
     },
     {
      "vi": "Soạn, lưu (.html, UTF-8) và xem được tệp HTML trên trình duyệt.",
      "en": "Writes, saves (.html, UTF-8) and views an HTML file in a browser."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng contains, is a child of, is nested inside.",
      "en": "Uses contains, is a child of and is nested inside correctly."
     },
     {
      "vi": "Đọc đúng tên thẻ: paragraph, heading, bold, horizontal rule.",
      "en": "Reads tag names correctly: paragraph, heading, bold, horizontal rule."
     }
    ],
    "exit": [
     {
      "vi": "Viết khung tệp HTML gồm head, title, body.",
      "en": "Write an HTML skeleton with head, title and body."
     },
     {
      "vi": "Nêu một điểm khác nhau giữa thẻ và phần tử.",
      "en": "Give one difference between a tag and an element."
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
     "vi": "Đặt tình huống làm trang web đội bóng; dự đoán chữ nào hiện ở thẻ trang.",
     "en": "Set the team web page problem; predict which text appears on the browser tab."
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
     "vi": "Thử mã Hoạt động 1 và khung tệp HTML; sửa chữ, thêm thẻ, xoá dấu / để thấy lỗi.",
     "en": "Try the Activity 1 code and the HTML skeleton; change text, add tags, delete a / to see the bug."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai07.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai07.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng thẻ – thứ hiện trên trang.",
     "en": "A tag–what appears table."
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
     "vi": "Ghép từng thẻ với thứ hiện trên trang; đếm phần tử, vẽ cây.",
     "en": "Match each tag to what appears; count the elements and draw the tree."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng, sơ đồ cây.",
     "en": "Try-it cell, table, tree diagram."
    },
    "sanPham": {
     "vi": "Bảng và cây hoàn chỉnh.",
     "en": "A completed table and tree."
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
     "vi": "Kiến thức: HTML và cấu trúc trang web",
     "en": "Explain: HTML and the structure of a web page"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu HTML, thẻ, thuộc tính, phần tử, cấu trúc tệp song ngữ; đọc mã mẫu.",
     "en": "State HTML, tags, attributes, elements and file structure in both languages; read sample code."
    },
    "noiDung": {
     "vi": "<!DOCTYPE html>, html, head (meta, title), body; thẻ đôi <p>…</p>, thẻ đơn <hr>.",
     "en": "<!DOCTYPE html>, html, head (meta, title), body; paired <p>…</p>, single <hr>."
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
     "vi": "Phản biện mã HTML do AI viết thiếu dấu / ở thẻ đóng.",
     "en": "Question AI HTML missing the / in a closing tag."
    },
    "noiDung": {
     "vi": "Mã của AI, ô thử mã.",
     "en": "The AI code and the try-it cell."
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
     "vi": "Luyện tập nhận dạng phần tử, làm trang Lịch sử phát triển HTML; củng cố từ vựng.",
     "en": "Practise naming elements and make the History of HTML page; review vocabulary."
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
    "vi": "Bài 7. HTML và cấu trúc trang web",
    "en": "Lesson 7. HTML and the structure of a web page"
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
      "vi": "Làm trang web cho đội bóng của lớp → thử và sửa mã HTML ngay trên trang tự học → lập bảng thẻ – thứ hiện trên trang → phản biện mã HTML do AI viết quên dấu đóng thẻ",
      "en": "Making a web page for the class football team → try and edit HTML on the self-study page → match each tag to what appears on the page → question AI HTML that forgets a closing slash"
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
     "Good morning, class. Our football team wants its own web page. What does a browser read to show a heading, a paragraph or a bold number?",
     "Chào cả lớp. Đội bóng lớp muốn có trang web riêng. Trình duyệt đọc gì để hiện được tiêu đề, đoạn văn hay con số in đậm?"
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
     "markup language",
     "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/",
     "ngôn ngữ đánh dấu"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai07.html (ô thử mã HTML: bấm Thử mã này dưới mỗi khối mã, sửa mã rồi bấm Xem trang; trang hiện trong khung an toàn, không chạy JavaScript, không gửi biểu mẫu). Bài cũ (tin12-bai07) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** HTML, thẻ (thẻ đôi, thẻ đơn), thuộc tính, phần tử và cấu trúc cơ bản của một tệp HTML.",
       "en": "**Recognise** HTML, tags (paired and single), attributes, elements and the basic structure of an HTML file."
      },
      {
       "vi": "**Sửa mã HTML trên trang tự học** và quan sát ngay trang web thay đổi.",
       "en": "**Edit HTML on the self-study page** and see the web page change at once."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** vai trò của head, body, title, h1, p.",
       "en": "**Read and explain in Vietnamese and in English** what head, body, title, h1 and p do."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện thẻ đóng sai và sửa.",
       "en": "**Judge code written by AI**: spot a wrong closing tag and fix it."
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
         "vi": "Tình huống trang web đội bóng; dự đoán",
         "en": "The team web page problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử mã HTML trên trang tự học",
         "en": "Try HTML on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng thẻ – thứ hiện trên trang",
         "en": "A tag–what appears table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "HTML, thẻ, phần tử song ngữ",
         "en": "HTML, tags and elements in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa mã HTML của AI",
         "en": "Fix the AI HTML"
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
        "3.4.NC1a · 5.3.NC1b",
        {
         "vi": "Viết mã HTML để tạo nội dung số; dùng công cụ số (trình soạn thảo, trình duyệt) để tạo trang web.",
         "en": "Write HTML code to create digital content; use digital tools (editors, browsers) to make a web page."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI giải thích hoặc chỉ lỗi trong đoạn mã HTML, rồi tự kiểm tra lại trên trình duyệt.",
         "en": "Ask AI to explain or find errors in HTML code, then check it yourself in the browser."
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
         "vi": "markup language",
         "en": "markup language"
        },
        {
         "vi": "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/",
         "en": "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/"
        },
        {
         "vi": "ngôn ngữ đánh dấu",
         "en": "ngôn ngữ đánh dấu"
        }
       ],
       [
        {
         "vi": "tag",
         "en": "tag"
        },
        {
         "vi": "/tæɡ/",
         "en": "/tæɡ/"
        },
        {
         "vi": "thẻ",
         "en": "thẻ"
        }
       ],
       [
        {
         "vi": "element",
         "en": "element"
        },
        {
         "vi": "/ˈelɪmənt/",
         "en": "/ˈelɪmənt/"
        },
        {
         "vi": "phần tử",
         "en": "phần tử"
        }
       ],
       [
        {
         "vi": "attribute",
         "en": "attribute"
        },
        {
         "vi": "/ˈætrɪbjuːt/",
         "en": "/ˈætrɪbjuːt/"
        },
        {
         "vi": "thuộc tính",
         "en": "thuộc tính"
        }
       ],
       [
        {
         "vi": "nested",
         "en": "nested"
        },
        {
         "vi": "/ˈnestɪd/",
         "en": "/ˈnestɪd/"
        },
        {
         "vi": "lồng nhau",
         "en": "lồng nhau"
        }
       ],
       [
        {
         "vi": "root",
         "en": "root"
        },
        {
         "vi": "/ruːt/",
         "en": "/ruːt/"
        },
        {
         "vi": "gốc",
         "en": "gốc"
        }
       ],
       [
        {
         "vi": "browser",
         "en": "browser"
        },
        {
         "vi": "/ˈbraʊzə/",
         "en": "/ˈbraʊzə/"
        },
        {
         "vi": "trình duyệt",
         "en": "trình duyệt"
        }
       ],
       [
        {
         "vi": "source code",
         "en": "source code"
        },
        {
         "vi": "/ˈsɔːs ˌkəʊd/",
         "en": "/ˈsɔːs ˌkəʊd/"
        },
        {
         "vi": "mã nguồn",
         "en": "mã nguồn"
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
     "markup language",
     "/ˈmɑːkʌp ˌlæŋɡwɪdʒ/",
     "ngôn ngữ đánh dấu"
    ],
    [
     "tag",
     "/tæɡ/",
     "thẻ"
    ],
    [
     "element",
     "/ˈelɪmənt/",
     "phần tử"
    ],
    [
     "attribute",
     "/ˈætrɪbjuːt/",
     "thuộc tính"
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
    "vi": "Tình huống: trang web của đội bóng",
    "en": "Problem: a web page for the team"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đội bóng lớp 12A1 muốn có trang web: tên đội thật to, một đoạn giới thiệu, số cầu thủ in đậm. Trình duyệt chỉ đọc một tệp văn bản; làm sao nó biết chữ nào là tiêu đề, chữ nào in đậm?",
      "en": "Class 12A1's football team wants a web page: the team name in big letters, a short introduction and the number of players in bold. A browser only reads a text file; how does it know which words are a heading and which are bold?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Muốn hiện",
        "en": "We want"
       },
       {
        "vi": "Đánh dấu bằng thẻ",
        "en": "Marked with the tag"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tên đội thật to",
         "en": "The team name in big letters"
        },
        {
         "vi": "<h1> … </h1>",
         "en": "<h1> … </h1>"
        }
       ],
       [
        {
         "vi": "Một đoạn văn",
         "en": "A paragraph"
        },
        {
         "vi": "<p> … </p>",
         "en": "<p> … </p>"
        }
       ],
       [
        {
         "vi": "Số cầu thủ in đậm",
         "en": "The number of players in bold"
        },
        {
         "vi": "<b> … </b>",
         "en": "<b> … </b>"
        }
       ],
       [
        {
         "vi": "Đường kẻ ngang",
         "en": "A horizontal line"
        },
        {
         "vi": "<hr>",
         "en": "<hr>"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trình duyệt dựa vào đâu để trình bày trang web?",
       "en": "What does the browser use to lay out the page?"
      },
      "chon": [
       {
        "vi": "Các thẻ HTML đánh dấu từng phần nội dung.",
        "en": "The HTML tags that mark each part of the content."
       },
       {
        "vi": "Màu chữ người viết tự tô.",
        "en": "Colours the writer paints by hand."
       },
       {
        "vi": "Kích thước màn hình.",
        "en": "The screen size."
       },
       {
        "vi": "Không dựa vào gì.",
        "en": "Nothing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ngôn ngữ dùng thẻ để đánh dấu đó là HTML.",
       "en": "The language that marks content with tags is HTML."
      }
     }
    }
   ],
   "giang": [
    [
     "A web page is a text file with tags.",
     "Trang web là tệp văn bản có các thẻ."
    ]
   ],
   "meo": "Có thể mở một trang web bất kì, nhấn Ctrl + U để học sinh xem mã nguồn."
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
      "vi": "Tệp lop12a1.html có <title>Trang của em</title> trong head và <h1>Lớp 12A1</h1> trong body. Chữ nào hiện ở thẻ trang (tab) của trình duyệt?",
      "en": "lop12a1.html has <title>Trang của em</title> in the head and <h1>Lớp 12A1</h1> in the body. Which text appears on the browser tab?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Lớp 12A1.",
       "en": "A. Lớp 12A1."
      },
      {
       "vi": "B. Trang của em.",
       "en": "B. Trang của em."
      },
      {
       "vi": "C. Không có chữ nào.",
       "en": "C. No text."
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
   "meo": "Đáp án B: nội dung thẻ title hiện ở thẻ trang, không hiện trong vùng nội dung."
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
       "vi": "HTML và cấu trúc trang web – trang tự học Tin 12 Bài 7 (ô thử mã HTML)",
       "en": "HTML and the structure of a web page – Tin 12 Lesson 7 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai07.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: mở trang, bấm Thử mã này ở Hoạt động 1, khung xem trước hiện tiêu đề Lớp 12A1, hai đoạn văn, đường kẻ, số 40 in đậm.",
      "ds": [
       {
        "vi": "Hoạt động 1: bấm Thử mã này, đổi Lớp 12A1 thành tên đội bóng của lớp, bấm Xem trang.",
        "en": "Activity 1: press Try this code, change Lớp 12A1 to the class team's name and press View page."
       },
       {
        "vi": "Thêm một dòng <p>Lịch tập: chiều thứ Bảy.</p> vào body rồi xem lại.",
        "en": "Add the line <p>Lịch tập: chiều thứ Bảy.</p> to the body and look again."
       },
       {
        "vi": "Xoá dấu / trong </h1> rồi xem: trang thay đổi thế nào?",
        "en": "Delete the / in </h1> and look: how does the page change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the text and view the page again.",
     "Đổi chữ rồi xem lại trang."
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
        "vi": "Em sửa",
        "en": "You changed"
       },
       {
        "vi": "Trang hiện ra",
        "en": "What the page shows"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chữ trong <h1>",
         "en": "The text in <h1>"
        },
        {
         "vi": "tiêu đề lớn đổi theo",
         "en": "the big heading changes"
        }
       ],
       [
        {
         "vi": "Thêm <p>…</p>",
         "en": "Added <p>…</p>"
        },
        {
         "vi": "thêm một đoạn văn mới",
         "en": "a new paragraph"
        }
       ],
       [
        {
         "vi": "Chữ trong <title>",
         "en": "The text in <title>"
        },
        {
         "vi": "không đổi gì trong khung (title ở thẻ trang)",
         "en": "nothing in the frame (title is on the tab)"
        }
       ],
       [
        {
         "vi": "Xoá / trong </h1>",
         "en": "Deleted / in </h1>"
        },
        {
         "vi": "các dòng sau cũng thành chữ tiêu đề to",
         "en": "the lines after it also become big heading text"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Tags tell the browser how to show the text.",
     "Thẻ cho trình duyệt biết cách hiện chữ."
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
    "vi": "Thẻ nào hiện ra, thẻ nào không?",
    "en": "Which tags show, which don't?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần tử",
        "en": "Element"
       },
       {
        "vi": "Nằm trong",
        "en": "Inside"
       },
       {
        "vi": "Hiện trên trang?",
        "en": "Shown on the page?"
       }
      ],
      "hang": [
       [
        {
         "vi": "title",
         "en": "title"
        },
        {
         "vi": "head",
         "en": "head"
        },
        {
         "vi": "không (hiện ở thẻ trang)",
         "en": "no (on the tab)"
        }
       ],
       [
        {
         "vi": "meta",
         "en": "meta"
        },
        {
         "vi": "head",
         "en": "head"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "h1",
         "en": "h1"
        },
        {
         "vi": "body",
         "en": "body"
        },
        {
         "vi": "có, tiêu đề lớn",
         "en": "yes, a big heading"
        }
       ],
       [
        {
         "vi": "p",
         "en": "p"
        },
        {
         "vi": "body",
         "en": "body"
        },
        {
         "vi": "có, đoạn văn",
         "en": "yes, a paragraph"
        }
       ],
       [
        {
         "vi": "hr",
         "en": "hr"
        },
        {
         "vi": "body",
         "en": "body"
        },
        {
         "vi": "có, đường kẻ ngang",
         "en": "yes, a horizontal line"
        }
       ],
       [
        {
         "vi": "b",
         "en": "b"
        },
        {
         "vi": "p",
         "en": "p"
        },
        {
         "vi": "có, chữ in đậm",
         "en": "yes, bold text"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: phần head chứa thông tin về trang, không hiện trong vùng nội dung; mọi thứ hiện ra phải nằm trong body. Tệp có 10 phần tử: html, head, meta, title, body, h1, p, hr, p, b, xếp thành cây có gốc là html.",
      "en": "Conclusion: the head holds information about the page and is not shown; everything you see must be inside the body. The file has 10 elements: html, head, meta, title, body, h1, p, hr, p and b, arranged as a tree with html at the root."
     }
    }
   ],
   "giang": [
    [
     "Only the body is shown on the page.",
     "Chỉ phần body hiện trên trang."
    ]
   ],
   "meo": "Năng lực số: đọc mã nguồn trang web, hiểu cấu trúc cây phần tử."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "HTML và cấu trúc trang web",
    "en": "HTML and page structure"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "HTML (HyperText Markup Language) là ngôn ngữ đánh dấu siêu văn bản dùng để tạo trang web; tệp có đuôi .html hoặc .htm, được trình duyệt hiển thị.",
       "en": "HTML (HyperText Markup Language) is the markup language for making web pages; files end in .html or .htm and are shown by a browser."
      },
      {
       "vi": "Thẻ viết trong < >: thẻ đôi <p>…</p> (thẻ đóng có /), thẻ đơn <hr>, <br>, <img>. Thuộc tính đặt trong thẻ mở: <meta charset=\"utf-8\">. Phần tử = thẻ + nội dung.",
       "en": "Tags go in < >: paired <p>…</p> (the closing tag has /), single <hr>, <br>, <img>. Attributes sit in the opening tag: <meta charset=\"utf-8\">. Element = tags + content."
      },
      {
       "vi": "Cấu trúc: <!DOCTYPE html>, rồi <html> gồm <head> (meta, title) và <body> (nội dung hiển thị). Thẻ mở sau phải đóng trước.",
       "en": "Structure: <!DOCTYPE html>, then <html> with <head> (meta, title) and <body> (the visible content). The last tag opened is closed first."
      }
     ]
    }
   ],
   "giang": [
    [
     "Close the last tag you opened first.",
     "Thẻ mở sau thì đóng trước."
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
     "element",
     "/ˈelɪmənt/",
     "phần tử"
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
    "vi": "Mã mẫu: trang đội bóng",
    "en": "Sample code: the team page"
   },
   "khoi": [
    {
     "p": {
      "vi": "<!DOCTYPE html> <html> <head> <meta charset=\"utf-8\"> <title>Đội bóng 12A1</title> </head> <body> <h1>Đội bóng lớp 12A1</h1> <p>Đội có <b>15</b> cầu thủ.</p> <hr> <p>Lịch tập: chiều thứ Bảy.</p> </body> </html>",
      "en": "<!DOCTYPE html> <html> <head> <meta charset=\"utf-8\"> <title>Team 12A1</title> </head> <body> <h1>Class 12A1 football team</h1> <p>The team has <b>15</b> players.</p> <hr> <p>Training: Saturday afternoon.</p> </body> </html>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán mã này vào ô Hoạt động 1 (thay toàn bộ mã cũ) rồi bấm Xem trang.",
       "en": "Paste this into the Activity 1 cell (replacing all the old code) and press View page."
      },
      {
       "vi": "Thẻ trang ghi Đội bóng 12A1; vùng nội dung có tiêu đề, hai đoạn văn, số 15 in đậm và đường kẻ ngang.",
       "en": "The tab says Đội bóng 12A1; the page shows the heading, two paragraphs, 15 in bold and a horizontal line."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Head for information, body for content.",
     "head cho thông tin, body cho nội dung."
    ]
   ],
   "meo": "Trên slide mã viết liền một dòng; khi gõ vào ô thử mã nên xuống dòng sau mỗi thẻ cho dễ đọc."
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
      "vi": "Yêu cầu: tiêu đề đội bóng và một đoạn giới thiệu. Chatbot viết: <body> <h1>Đội bóng 12A1<h1> <p>Đội có 15 cầu thủ.</p> </body>.",
      "en": "Task: a team heading and a short introduction. A chatbot writes: <body> <h1>Đội bóng 12A1<h1> <p>Đội có 15 cầu thủ.</p> </body>."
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
        "vi": "Thẻ đóng thiếu dấu /: <h1> thứ hai là thẻ mở mới, nên đoạn văn sau cũng hiện thành chữ tiêu đề to.",
        "en": "The closing tag has no /: the second <h1> opens a new heading, so the paragraph after it also shows as big heading text."
       },
       {
        "vi": "Thiếu thẻ <b>.",
        "en": "A <b> tag is missing."
       },
       {
        "vi": "Không được viết tiếng Việt trong HTML.",
        "en": "Vietnamese isn't allowed in HTML."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã và Xem trang để thấy lỗi. Sửa thành </h1>.",
       "en": "Paste the AI code into a try-it cell and view the page to see the bug. Fix: </h1>."
      }
     }
    }
   ],
   "giang": [
    [
     "Check every closing tag.",
     "Kiểm tra từng thẻ đóng."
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
       "vi": "<p>Trời <b>xanh</b>, mây <i>trắng</i>, nắng <u>vàng</u>.</p> có bao nhiêu phần tử HTML?",
       "en": "How many HTML elements are in <p>Trời <b>xanh</b>, mây <i>trắng</i>, nắng <u>vàng</u>.</p>?"
      },
      "chon": [
       {
        "vi": "4",
        "en": "4"
       },
       {
        "vi": "3",
        "en": "3"
       },
       {
        "vi": "8",
        "en": "8"
       },
       {
        "vi": "1",
        "en": "1"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "p là cha; b, i, u là ba con: tổng 4 phần tử. Mỗi thẻ đôi tính một phần tử.",
       "en": "p is the parent; b, i and u are its three children: 4 elements. Each paired tag counts once."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 7 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 7 practice test with solutions on Góc Lý Tin."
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
    "vi": "Trang web đầu tiên của em",
    "en": "Your first web page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dùng ô thử mã của khung tệp HTML: làm trang “Lịch sử phát triển HTML” có một tiêu đề, vài đoạn văn.",
       "en": "Use the HTML skeleton cell: make a “History of HTML” page with a heading and a few paragraphs."
      },
      {
       "vi": "Vẽ cây các phần tử của trang em vừa làm.",
       "en": "Draw the element tree of the page you made."
      },
      {
       "vi": "Ở nhà: gõ lại trang bằng Notepad, lưu đuôi .html, bảng mã UTF-8, mở bằng trình duyệt.",
       "en": "At home: type the page in Notepad, save it with .html and UTF-8, and open it in a browser."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: một trang web em hay xem có những thẻ nào (nhấn Ctrl + U để xem mã)?",
      "en": "Discuss: which tags does a web page you often visit use (press Ctrl + U to see the code)?"
     }
    }
   ],
   "giang": [
    [
     "Every web page starts with HTML.",
     "Trang web nào cũng bắt đầu từ HTML."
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
        "markup language",
        "ngôn ngữ đánh dấu"
       ],
       [
        "tag",
        "thẻ"
       ],
       [
        "element",
        "phần tử"
       ],
       [
        "attribute",
        "thuộc tính"
       ],
       [
        "nested",
        "lồng nhau"
       ],
       [
        "root",
        "gốc"
       ],
       [
        "browser",
        "trình duyệt"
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
       "vi": "HTML là viết tắt của cụm từ nào?",
       "en": "What does HTML stand for?"
      },
      {
       "vi": "Thẻ đôi và thẻ đơn khác nhau thế nào? Cho ví dụ.",
       "en": "How are paired and single tags different? Give examples."
      },
      {
       "vi": "Nội dung hiển thị trên trang phải đặt trong phần nào?",
       "en": "Which part must hold the content shown on the page?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: thẻ đôi có thẻ mở và thẻ đóng (<p>…</p>), thẻ đơn chỉ có thẻ mở (<hr>). Câu 3: body.",
      "en": "Answer to question 2: paired tags have an opening and a closing tag (<p>…</p>); single tags have only one (<hr>). Question 3: the body."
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
      "vi": "Bài sau: định dạng văn bản trong HTML. Về nhà làm trang Lịch sử phát triển HTML và đề tự luyện.",
      "en": "Next lesson: formatting text in HTML. At home, make the History of HTML page and do the practice test."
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
