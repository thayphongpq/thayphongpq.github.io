/* Bài giảng song ngữ – Bài 8. Định dạng văn bản – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai08.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Ví dụ 1 hiển thị 6 dòng: tiêu đề h2 Tin Học 12, đoạn Chủ đề 4, ba dòng Bài 7–9 (cùng một đoạn tách bằng br), đoạn Bài 10. H<sub>2</sub>O cho chỉ số dưới, x<sup>2</sup> cho chỉ số trên. style="color = red" (dấu bằng) bị trình duyệt bỏ qua, phải viết color: red. b và strong đều đậm, i và em đều nghiêng; strong, em mang thêm ý nhấn mạnh.
   Bài cũ tin12-bai08 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "ma": "tin12-bai08-moi",
 "tomTat": "../tin-hoc/tin12-bai08.html",
 "tieuDe": {
  "vi": "Bài 8. Định dạng văn bản (khung Góc Lý Tin)",
  "en": "Lesson 8. Formatting text (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · PPCT: 1 tiết lí thuyết + 1 tiết thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tờ thông báo trận đấu viết tay (hoặc ảnh) để so sánh với bản định dạng.",
     "en": "A handwritten match notice (or a photo) to compare with the formatted one."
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
    "vi": "Mức 3: tên thẻ và đặc tính style đều là tiếng Anh (bold, italic, color, font-size, text-align, center…), nên giảng được nhiều bằng tiếng Anh; bảng từ (slide 4), Worksheet 8. Lớp mới làm quen: Mức 2 – giảng tiếng Việt, đọc tên thẻ, đặc tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 3: tag names and style properties are English (bold, italic, color, font-size, text-align, center…), so much can be taught in English; word list (slide 4), Worksheet 8. New classes: Level 2 – teach in Vietnamese and read tags and properties in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 8; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "heading",
     "am": "/ˈhedɪŋ/",
     "nghia": "tiêu đề",
     "cau": "Use h1 for the main heading."
    },
    {
     "tu": "paragraph",
     "am": "/ˈpærəɡrɑːf/",
     "nghia": "đoạn văn",
     "cau": "Each paragraph starts on a new line."
    },
    {
     "tu": "bold",
     "am": "/bəʊld/",
     "nghia": "đậm",
     "cau": "The word water is in bold."
    },
    {
     "tu": "italic",
     "am": "/ɪˈtælɪk/",
     "nghia": "nghiêng",
     "cau": "The author's name is in italics."
    },
    {
     "tu": "subscript",
     "am": "/ˈsʌbskrɪpt/",
     "nghia": "chỉ số dưới",
     "cau": "The 2 in H2O is a subscript."
    },
    {
     "tu": "superscript",
     "am": "/ˈsuːpəskrɪpt/",
     "nghia": "chỉ số trên",
     "cau": "The 2 in x squared is a superscript."
    },
    {
     "tu": "font size",
     "am": "/ˈfɒnt saɪz/",
     "nghia": "cỡ chữ",
     "cau": "Set the font size to 20px."
    },
    {
     "tu": "align",
     "am": "/əˈlaɪn/",
     "nghia": "căn lề",
     "cau": "Align the title to the center."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả định dạng",
       "en": "Describing formatting"
      },
      "mau": [
       "The title is big, bold and red.",
       "The author's name is in italics."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn viết mã",
       "en": "Giving coding instructions"
      },
      "mau": [
       "Put the 2 inside a sub tag.",
       "Add a style attribute with color: red."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "b and strong look the same, but strong means important.",
       "Style 1 is bigger than style 2."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thẻ, đặc tính style, thông báo của hai chương trình và khi mô tả Hình 8.3.",
     "en": "Ss use English when they read tag names, style properties, the programs' messages and when they describe Figure 8.3."
    }
   },
   "c4": {
    "content": {
     "vi": "Thuộc tính thẻ; tiêu đề h1–h6; p, div, span, br, hr; thẻ kiểu chữ b, strong, i, em, u, del, mark, small, sub, sup; thuộc tính style (color, font-family, font-size, text-align, text-decoration).",
     "en": "Tag attributes; headings h1–h6; p, div, span, br, hr; text-style tags b, strong, i, em, u, del, mark, small, sub, sup; the style attribute (color, font-family, font-size, text-align, text-decoration)."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả định dạng, hướng dẫn và so sánh.",
     "en": "Use the frames in b) to describe formatting, give instructions and compare."
    },
    "cognition": {
     "vi": "Phân tích văn bản mẫu thành các thành phần và chọn thẻ phù hợp; phân biệt b và strong, p và br, div và span.",
     "en": "Break a sample text into parts and choose tags; tell b from strong, p from br, div from span."
    },
    "culture": {
     "vi": "Trình bày bài thơ Việt Nam (Sóng – Xuân Quỳnh) trên web; công thức Hoá, Toán chuẩn quốc tế; strong, em giúp người khiếm thị dùng phần mềm đọc màn hình.",
     "en": "Showing a Vietnamese poem (Song by Xuan Quynh) on the web; international chemistry and maths notation; strong and em help blind users with screen readers."
    }
   },
   "phieu": {
    "tomTat": [
     "Attributes are written as name=\"value\" in the opening tag; several attributes are separated by spaces.",
     "Headings h1 to h6; paragraph p; blocks div and span; line break br; horizontal line hr.",
     "Text styles: b and strong (bold), i and em (italic), u (underline), del (strikethrough), mark, small, sub (subscript), sup (superscript).",
     "The style attribute sets color, font-family, font-size, text-align and text-decoration; pairs are separated by semicolons."
    ],
    "viDu": {
     "de": "Write HTML for: Water, H2O, with the 2 as a subscript, in bold, and the sentence Save water! in red.",
     "buoc": [
      "Step 1 – Bold: <b>Water, H<sub>2</sub>O</b>",
      "Step 2 – Red text inside a line: <span style=\"color: red\">Save water!</span>",
      "Step 3 – Put both in a paragraph: <p>…<br>…</p>"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which tag writes the 2 in H2O correctly?",
      "chon": [
       "<sup>",
       "<sub>",
       "<small>",
       "<b>"
      ],
      "dung": 1,
      "dap": "B. Numbers in chemical formulas are subscripts."
     },
     {
      "loai": "ghep",
      "de": "Match each tag with its effect.",
      "cap": [
       [
        "<em>",
        "nghiêng, nhấn mạnh"
       ],
       [
        "<del>",
        "gạch ngang chữ"
       ],
       [
        "<mark>",
        "tô nền nổi bật"
       ],
       [
        "<sup>",
        "chỉ số trên"
       ]
      ],
      "dap": "1 – nghiêng, nhấn mạnh; 2 – gạch ngang chữ; 3 – tô nền nổi bật; 4 – chỉ số trên."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "h6 has the biggest text.",
        "dung": false
       },
       {
        "en": "br is a single tag.",
        "dung": true
       },
       {
        "en": "font-size: 20 is correct without a unit.",
        "dung": false
       },
       {
        "en": "red and rgb(255, 0, 0) are the same colour.",
        "dung": true
       }
      ],
      "dap": "F – T – F – T."
     },
     {
      "loai": "tinh",
      "de": "How many lines does the browser show for: <h2>A</h2><p>B<br>C</p><p>D</p>?",
      "dap": "4 lines: A, B, C, D."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English the difference between b and strong.",
      "dap": "Both look bold, but strong also marks the text as important, so screen readers stress it."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 8; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng thuộc tính thẻ và thuộc tính style.",
      "en": "Writes tag attributes and the style attribute correctly."
     },
     {
      "vi": "Dùng đúng thẻ tiêu đề, đoạn văn, xuống dòng, kẻ ngang.",
      "en": "Uses heading, paragraph, line break and horizontal line tags correctly."
     },
     {
      "vi": "Trình bày được văn bản mẫu (Hình 8.3) bằng các thẻ kiểu chữ và style.",
      "en": "Reproduces the sample text (Figure 8.3) with text-style tags and style."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng in bold, in italics, in red, centred.",
      "en": "Uses in bold, in italics, in red and centred correctly."
     },
     {
      "vi": "Đọc đúng subscript, superscript, font size, align.",
      "en": "Says subscript, superscript, font size and align correctly."
     }
    ],
    "exit": [
     {
      "vi": "Viết mã HTML hiển thị CO2 và a3 (3 là số mũ).",
      "en": "Write HTML for CO2 and a3 (3 as a power)."
     },
     {
      "vi": "Viết thẻ p chữ màu green, cỡ 16px, căn phải.",
      "en": "Write a p tag with green text, size 16px, aligned right."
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
     "vi": "Đặt tình huống làm thông báo trận đấu; dự đoán Ví dụ 1 hiện mấy dòng.",
     "en": "Set the match notice problem; predict how many lines Example 1 shows."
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
     "vi": "Thử Ví dụ 1 (thêm hr), các thẻ kiểu chữ, thuộc tính style; ghi nhận xét.",
     "en": "Try Example 1 (add hr), the text-style tags and the style attribute; note what changes."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai08.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin12-bai08.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng thẻ – kiểu chữ.",
     "en": "A tag–text style table."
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
     "vi": "So sánh br với p, b với strong; giải thích vì sao nhiều dấu cách chỉ hiện một.",
     "en": "Compare br with p and b with strong; explain why many spaces show as one."
    },
    "noiDung": {
     "vi": "Ô thử mã, bảng so sánh.",
     "en": "Try-it cell, comparison table."
    },
    "sanPham": {
     "vi": "Bảng so sánh hoàn chỉnh.",
     "en": "A completed comparison table."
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
     "vi": "Kiến thức: định dạng văn bản trong HTML",
     "en": "Explain: formatting text in HTML"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cách viết thuộc tính, các thẻ định dạng, style song ngữ; đọc mã mẫu.",
     "en": "State attribute syntax, formatting tags and style in both languages; read sample code."
    },
    "noiDung": {
     "vi": "tên=\"giá trị\"; h1–h6, p, br, hr; b, i, u, sub, sup, mark; style=\"color: …; font-size: …\".",
     "en": "name=\"value\"; h1–h6, p, br, hr; b, i, u, sub, sup, mark; style=\"color: …; font-size: …\"."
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
     "vi": "Phản biện thuộc tính style do AI viết bằng dấu bằng.",
     "en": "Question an AI style attribute written with equals signs."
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
     "vi": "Luyện tập chọn thẻ, viết công thức Vật lí, Hoá học bằng sub, sup; củng cố từ vựng.",
     "en": "Practise choosing tags and write Physics and Chemistry formulas with sub and sup; review vocabulary."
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
    "vi": "Bài 8. Định dạng văn bản",
    "en": "Lesson 8. Formatting text"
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
      "vi": "Làm thông báo trận đấu cho nổi bật → thử các thẻ định dạng và thuộc tính style trên trang tự học → lập bảng thẻ – kiểu chữ → phản biện thuộc tính style do AI viết sai cú pháp",
      "en": "Making a match notice stand out → try formatting tags and the style attribute on the self-study page → match each tag to its text style → question an AI style attribute with the wrong syntax"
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
     "Good morning, class. We need a notice for Saturday's match. How do we make the title big and blue, the time bold and the warning red?",
     "Chào cả lớp. Ta cần thông báo trận đấu thứ Bảy. Làm sao để tên trận to và xanh, giờ in đậm, lời nhắc màu đỏ?"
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
     "heading",
     "/ˈhedɪŋ/",
     "tiêu đề"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng thực hành chạy mã trên trang tự học (ô thử mã HTML xem ngay trang web) → 3 Phân tích kết quả, kiểm thử → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai08.html (ô thử mã HTML dưới các ví dụ: tiêu đề, đoạn văn, br, hr, các thẻ kiểu chữ, thuộc tính style). Bài cũ (tin12-bai08) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** thuộc tính của thẻ, các thẻ tiêu đề h1–h6, p, br, hr, các thẻ kiểu chữ và thuộc tính style.",
       "en": "**Recognise** tag attributes, h1–h6, p, br, hr, text-style tags and the style attribute."
      },
      {
       "vi": "**Thử, sửa mã định dạng trên trang tự học** và quan sát trang thay đổi.",
       "en": "**Try and edit formatting code on the self-study page** and watch the page change."
      },
      {
       "vi": "**Đọc và giải thích bằng tiếng Việt và tiếng Anh** ý nghĩa của từng thẻ định dạng.",
       "en": "**Read and explain each formatting tag in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá đoạn mã do AI viết**: phát hiện cú pháp style sai.",
       "en": "**Judge code written by AI**: spot wrong style syntax."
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
         "vi": "Tình huống thông báo trận đấu; dự đoán số dòng",
         "en": "The match notice problem; predict the number of lines"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Thử thẻ định dạng trên trang tự học",
         "en": "Try formatting tags on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng thẻ – kiểu chữ",
         "en": "A tag–text style table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thẻ định dạng, thuộc tính style song ngữ",
         "en": "Formatting tags and style in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa thuộc tính style của AI",
         "en": "Fix the AI style attribute"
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
         "vi": "Trình bày nội dung số rõ ràng, dễ đọc bằng thẻ và thuộc tính.",
         "en": "Present digital content clearly with tags and attributes."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.C2.1",
        {
         "vi": "Nhờ AI gợi ý cách định dạng, rồi tự kiểm tra mã trên trình duyệt.",
         "en": "Ask AI for formatting ideas, then check the code yourself in the browser."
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
         "vi": "heading",
         "en": "heading"
        },
        {
         "vi": "/ˈhedɪŋ/",
         "en": "/ˈhedɪŋ/"
        },
        {
         "vi": "tiêu đề",
         "en": "tiêu đề"
        }
       ],
       [
        {
         "vi": "paragraph",
         "en": "paragraph"
        },
        {
         "vi": "/ˈpærəɡrɑːf/",
         "en": "/ˈpærəɡrɑːf/"
        },
        {
         "vi": "đoạn văn",
         "en": "đoạn văn"
        }
       ],
       [
        {
         "vi": "bold",
         "en": "bold"
        },
        {
         "vi": "/bəʊld/",
         "en": "/bəʊld/"
        },
        {
         "vi": "đậm",
         "en": "đậm"
        }
       ],
       [
        {
         "vi": "italic",
         "en": "italic"
        },
        {
         "vi": "/ɪˈtælɪk/",
         "en": "/ɪˈtælɪk/"
        },
        {
         "vi": "nghiêng",
         "en": "nghiêng"
        }
       ],
       [
        {
         "vi": "subscript",
         "en": "subscript"
        },
        {
         "vi": "/ˈsʌbskrɪpt/",
         "en": "/ˈsʌbskrɪpt/"
        },
        {
         "vi": "chỉ số dưới",
         "en": "chỉ số dưới"
        }
       ],
       [
        {
         "vi": "superscript",
         "en": "superscript"
        },
        {
         "vi": "/ˈsuːpəskrɪpt/",
         "en": "/ˈsuːpəskrɪpt/"
        },
        {
         "vi": "chỉ số trên",
         "en": "chỉ số trên"
        }
       ],
       [
        {
         "vi": "font size",
         "en": "font size"
        },
        {
         "vi": "/ˈfɒnt saɪz/",
         "en": "/ˈfɒnt saɪz/"
        },
        {
         "vi": "cỡ chữ",
         "en": "cỡ chữ"
        }
       ],
       [
        {
         "vi": "align",
         "en": "align"
        },
        {
         "vi": "/əˈlaɪn/",
         "en": "/əˈlaɪn/"
        },
        {
         "vi": "căn lề",
         "en": "căn lề"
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
     "heading",
     "/ˈhedɪŋ/",
     "tiêu đề"
    ],
    [
     "paragraph",
     "/ˈpærəɡrɑːf/",
     "đoạn văn"
    ],
    [
     "bold",
     "/bəʊld/",
     "đậm"
    ],
    [
     "italic",
     "/ɪˈtælɪk/",
     "nghiêng"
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
    "vi": "Tình huống: thông báo trận đấu",
    "en": "Problem: a match notice"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bản thông báo cùng nội dung: một bản toàn chữ thường cùng cỡ; một bản có tên trận to, màu xanh, căn giữa, giờ thi đấu in đậm, lời nhắc màu đỏ. Bản nào học sinh đọc nhanh hơn?",
      "en": "Two notices with the same words: one in plain text of the same size; the other with the match title big, blue and centred, the time in bold and the reminder in red. Which one do students read faster?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Muốn",
        "en": "We want"
       },
       {
        "vi": "Dùng",
        "en": "Use"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tên trận to",
         "en": "A big title"
        },
        {
         "vi": "<h1>",
         "en": "<h1>"
        }
       ],
       [
        {
         "vi": "Căn giữa, màu xanh",
         "en": "Centred and blue"
        },
        {
         "vi": "style=\"text-align: center; color: blue\"",
         "en": "style=\"text-align: center; color: blue\""
        }
       ],
       [
        {
         "vi": "Giờ in đậm",
         "en": "The time in bold"
        },
        {
         "vi": "<b>",
         "en": "<b>"
        }
       ],
       [
        {
         "vi": "Xuống dòng trong một đoạn",
         "en": "A new line in a paragraph"
        },
        {
         "vi": "<br>",
         "en": "<br>"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong HTML, muốn đổi màu chữ của một đoạn ta dùng gì?",
       "en": "In HTML, how do we change a paragraph's text colour?"
      },
      "chon": [
       {
        "vi": "Thuộc tính style của thẻ, ví dụ <p style=\"color: red\">.",
        "en": "The tag's style attribute, e.g. <p style=\"color: red\">."
       },
       {
        "vi": "Thẻ <color>.",
        "en": "A <color> tag."
       },
       {
        "vi": "Gõ chữ đỏ trong Notepad.",
        "en": "Type red letters in Notepad."
       },
       {
        "vi": "Không làm được.",
        "en": "It can't be done."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bài này học thuộc tính và các thẻ định dạng văn bản.",
       "en": "This lesson covers attributes and text formatting tags."
      }
     }
    }
   ],
   "giang": [
    [
     "Formatting helps people read faster.",
     "Định dạng giúp người đọc đọc nhanh hơn."
    ]
   ],
   "meo": "Có thể dùng thông báo thật của đội bóng hoặc của Đoàn trường."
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
      "vi": "Ví dụ 1 có một tiêu đề h2, ba đoạn p; đoạn thứ hai có ba dòng tách bằng <br>. Trình duyệt hiển thị thành mấy dòng?",
      "en": "Example 1 has one h2 heading and three p paragraphs; the second paragraph has three lines split by <br>. How many lines does the browser show?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 4 dòng.",
       "en": "A. 4 lines."
      },
      {
       "vi": "B. 6 dòng.",
       "en": "B. 6 lines."
      },
      {
       "vi": "C. 1 dòng.",
       "en": "C. 1 line."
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
   "meo": "Đáp án B: 1 tiêu đề + 1 + 3 + 1 = 6 dòng."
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
       "vi": "Định dạng văn bản – trang tự học Tin 12 Bài 8 (ô thử mã HTML)",
       "en": "Formatting text – Tin 12 Lesson 8 self-study page (HTML try-it cells)"
      },
      "url": "../tin-hoc/tin12-bai08.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin, có ô thử mã HTML, CSS xem ngay trang web trên trình duyệt (không cần cài đặt)",
      "kiem": "20/12/2026: đối chiếu các khối mã trên trang có nút Thử mã này; Ví dụ 1 hiện 6 dòng.",
      "ds": [
       {
        "vi": "Ví dụ 1: bấm Thử mã này, đếm số dòng, rồi thêm <hr> ngay sau dòng tiêu đề.",
        "en": "Example 1: press Try this code, count the lines, then add <hr> right after the heading."
       },
       {
        "vi": "Thử các thẻ kiểu chữ: viết H<sub>2</sub>O và x<sup>2</sup> vào một đoạn.",
        "en": "Try the text-style tags: write H<sub>2</sub>O and x<sup>2</sup> in a paragraph."
       },
       {
        "vi": "Thêm style=\"color: red; text-align: center\" vào một thẻ p rồi Xem trang.",
        "en": "Add style=\"color: red; text-align: center\" to a p tag and view the page."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one tag and view the page again.",
     "Đổi một thẻ rồi xem lại trang."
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
         "vi": "Ví dụ 1",
         "en": "Example 1"
        },
        {
         "vi": "6 dòng",
         "en": "6 lines"
        }
       ],
       [
        {
         "vi": "<hr>",
         "en": "<hr>"
        },
        {
         "vi": "đường kẻ ngang dưới tiêu đề",
         "en": "a line under the heading"
        }
       ],
       [
        {
         "vi": "H<sub>2</sub>O",
         "en": "H<sub>2</sub>O"
        },
        {
         "vi": "H₂O",
         "en": "H₂O"
        }
       ],
       [
        {
         "vi": "x<sup>2</sup>",
         "en": "x<sup>2</sup>"
        },
        {
         "vi": "x²",
         "en": "x²"
        }
       ],
       [
        {
         "vi": "<p style=\"color: red; text-align: center\">",
         "en": "<p style=\"color: red; text-align: center\">"
        },
        {
         "vi": "đoạn chữ đỏ, căn giữa",
         "en": "a red, centred paragraph"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each tag changes one thing.",
     "Mỗi thẻ thay đổi một điều."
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
    "vi": "So sánh các cách định dạng",
    "en": "Comparing formatting choices"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "So sánh",
        "en": "Compare"
       },
       {
        "vi": "Giống",
        "en": "Same"
       },
       {
        "vi": "Khác",
        "en": "Different"
       }
      ],
      "hang": [
       [
        {
         "vi": "<br> và <p>",
         "en": "<br> và <p>"
        },
        {
         "vi": "đều sang dòng mới",
         "en": "both start a new line"
        },
        {
         "vi": "p tạo đoạn mới, có khoảng trống; br chỉ xuống dòng",
         "en": "p makes a new paragraph with space around it; br only breaks the line"
        }
       ],
       [
        {
         "vi": "<b> và <strong>",
         "en": "<b> và <strong>"
        },
        {
         "vi": "đều in đậm",
         "en": "both bold"
        },
        {
         "vi": "strong còn báo nội dung quan trọng",
         "en": "strong also marks important content"
        }
       ],
       [
        {
         "vi": "<i> và <em>",
         "en": "<i> và <em>"
        },
        {
         "vi": "đều in nghiêng",
         "en": "both italic"
        },
        {
         "vi": "em còn nhấn mạnh ý",
         "en": "em also adds emphasis"
        }
       ],
       [
        {
         "vi": "Nhiều dấu cách trong mã",
         "en": "Many spaces in the code"
        },
        {
         "vi": "–",
         "en": "–"
        },
        {
         "vi": "chỉ hiện một dấu cách",
         "en": "show as one space"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: trình duyệt bỏ qua dấu xuống dòng và gộp các dấu cách trong mã; muốn xuống dòng phải dùng br hoặc p. Chọn thẻ theo ý nghĩa nội dung, không chỉ theo hình thức.",
      "en": "Conclusion: the browser ignores line breaks and merges spaces in the code; to break a line, use br or p. Choose tags for meaning, not just for looks."
     }
    }
   ],
   "giang": [
    [
     "Choose tags by meaning.",
     "Chọn thẻ theo ý nghĩa."
    ]
   ],
   "meo": "Năng lực số: trình bày thông tin trên trang web rõ ràng, dễ đọc, kể cả với phần mềm đọc màn hình."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định dạng văn bản trong HTML",
    "en": "Formatting text in HTML"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thuộc tính viết trong thẻ mở: tên_thuộc_tính=\"giá trị\"; nhiều thuộc tính cách nhau bởi dấu cách.",
       "en": "Attributes go in the opening tag: name=\"value\"; several attributes are separated by spaces."
      },
      {
       "vi": "Tiêu đề h1–h6; đoạn văn p; khối div, span; xuống dòng br; đường kẻ hr. Kiểu chữ: b, strong, i, em, u, del, mark, small, sub, sup.",
       "en": "Headings h1–h6; paragraph p; blocks div and span; line break br; horizontal line hr. Text styles: b, strong, i, em, u, del, mark, small, sub, sup."
      },
      {
       "vi": "Thuộc tính style gồm các cặp đặc_tính: giá_trị cách nhau bởi dấu chấm phẩy: color, font-family, font-size, text-align.",
       "en": "The style attribute holds property: value pairs separated by semicolons: color, font-family, font-size, text-align."
      }
     ]
    }
   ],
   "giang": [
    [
     "Use a colon inside style, not an equals sign.",
     "Trong style dùng dấu hai chấm, không dùng dấu bằng."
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
     "attribute",
     "/ˈætrɪbjuːt/",
     "thuộc tính"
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
    "vi": "Mã mẫu: thông báo trận đấu",
    "en": "Sample code: a match notice"
   },
   "khoi": [
    {
     "p": {
      "vi": "<h1 style=\"text-align: center; color: blue\">Trận cầu 12A1 – 12A2</h1> <p>Thời gian: <b>16 giờ thứ Bảy</b><br>Địa điểm: sân trường</p> <p style=\"color: red\">Nhớ mang <u>giày đá bóng</u> và nước uống.</p>",
      "en": "<h1 style=\"text-align: center; color: blue\">12A1 v 12A2</h1> <p>Time: <b>4 pm Saturday</b><br>Place: the school pitch</p> <p style=\"color: red\">Bring your <u>football boots</u> and water.</p>"
     }
    },
    {
     "ds": [
      {
       "vi": "Dán vào một ô thử mã rồi Xem trang: tên trận xanh, căn giữa; giờ in đậm; lời nhắc đỏ, giày đá bóng gạch chân.",
       "en": "Paste it into a try-it cell and view the page: the title is blue and centred, the time bold, the reminder red with football boots underlined."
      },
      {
       "vi": "Thử đổi blue thành #006400 (mã hex của màu xanh lá đậm).",
       "en": "Try changing blue to #006400 (the hex code for dark green)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "One line of code, many styles.",
     "Một dòng mã, nhiều kiểu định dạng."
    ]
   ],
   "meo": "Trên slide mã viết liền; khi gõ vào ô thử mã nên xuống dòng sau mỗi thẻ cho dễ đọc."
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
      "vi": "Yêu cầu: đoạn văn chữ đỏ, cỡ 20px. Chatbot viết: <p style=\"color = red, font-size = 20px\">Nhớ mang giày.</p>.",
      "en": "Task: a red paragraph in 20px text. A chatbot writes: <p style=\"color = red, font-size = 20px\">Nhớ mang giày.</p>."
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
        "vi": "Trong style phải viết đặc_tính: giá_trị và ngăn cách bằng dấu chấm phẩy; viết dấu bằng và dấu phẩy nên trình duyệt bỏ qua, chữ vẫn đen, cỡ thường.",
        "en": "Inside style it must be property: value separated by semicolons; with equals signs and commas the browser ignores it, so the text stays black and normal size."
       },
       {
        "vi": "Thiếu thẻ đóng </p>.",
        "en": "The </p> is missing."
       },
       {
        "vi": "Phải viết RED in hoa.",
        "en": "RED must be in capitals."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dán mã AI vào ô thử mã để thấy không có tác dụng. Sửa: style=\"color: red; font-size: 20px\".",
       "en": "Paste the AI code into a try-it cell to see it has no effect. Fix: style=\"color: red; font-size: 20px\"."
      }
     }
    }
   ],
   "giang": [
    [
     "The browser ignores wrong style rules.",
     "Trình duyệt bỏ qua quy tắc style viết sai."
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
       "vi": "Muốn viết công thức động năng Wđ = ½mv² trên trang web, chữ số 2 ở v² dùng thẻ nào?",
       "en": "To write the kinetic energy formula Wđ = ½mv² on a web page, which tag makes the 2 in v²?"
      },
      "chon": [
       {
        "vi": "<sup>",
        "en": "<sup>"
       },
       {
        "vi": "<sub>",
        "en": "<sub>"
       },
       {
        "vi": "<small>",
        "en": "<small>"
       },
       {
        "vi": "<b>",
        "en": "<b>"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Số mũ là chỉ số trên: v<sup>2</sup>. Chữ đ trong Wđ là chỉ số dưới: W<sub>đ</sub>.",
       "en": "A power is a superscript: v<sup>2</sup>. The đ in Wđ is a subscript: W<sub>đ</sub>."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 8 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 8 practice test with solutions on Góc Lý Tin."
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
    "vi": "Định dạng trang web của em",
    "en": "Format your own page"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết trang “Công thức Vật lí 10” có tiêu đề căn giữa và ba công thức dùng sub, sup: v = v<sub>0</sub> + at, W<sub>đ</sub> = ½mv<sup>2</sup>, p = mv.",
       "en": "Make a “Physics 10 formulas” page with a centred title and three formulas using sub and sup: v = v<sub>0</sub> + at, W<sub>đ</sub> = ½mv<sup>2</sup>, p = mv."
      },
      {
       "vi": "Trình bày một bài thơ: tên bài in đậm, màu; tác giả in nghiêng; các khổ tách bằng p, các câu trong khổ tách bằng br.",
       "en": "Lay out a poem: the title bold and coloured, the author in italics, verses in p, lines inside a verse split by br."
      },
      {
       "vi": "Đổi màu một chữ bằng span: <span style=\"color: red\">đỏ</span>.",
       "en": "Colour one word with span: <span style=\"color: red\">red</span>."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên tô màu, in đậm quá nhiều trên một trang?",
      "en": "Discuss: why shouldn't a page use too much colour and bold?"
     }
    }
   ],
   "giang": [
    [
     "Less formatting is often clearer.",
     "Định dạng vừa phải thường rõ hơn."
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
        "heading",
        "tiêu đề"
       ],
       [
        "paragraph",
        "đoạn văn"
       ],
       [
        "bold",
        "đậm"
       ],
       [
        "italic",
        "nghiêng"
       ],
       [
        "subscript",
        "chỉ số dưới"
       ],
       [
        "superscript",
        "chỉ số trên"
       ],
       [
        "font size",
        "cỡ chữ"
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
       "vi": "Viết thẻ p có chữ màu xanh dương, căn giữa.",
       "en": "Write a p tag with blue, centred text."
      },
      {
       "vi": "br và p khác nhau thế nào?",
       "en": "How are br and p different?"
      },
      {
       "vi": "Viết H₂SO₄ bằng HTML.",
       "en": "Write H₂SO₄ in HTML."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: <p style=\"color: blue; text-align: center\">…</p>. Câu 3: H<sub>2</sub>SO<sub>4</sub>.",
      "en": "Answer to question 1: <p style=\"color: blue; text-align: center\">…</p>. Question 3: H<sub>2</sub>SO<sub>4</sub>."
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
      "vi": "Bài sau: tạo danh sách, bảng. Về nhà làm trang Công thức Vật lí 10 và đề tự luyện.",
      "en": "Next lesson: lists and tables. At home, make the Physics 10 formulas page and do the practice test."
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
