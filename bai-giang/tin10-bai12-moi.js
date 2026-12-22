/* Bài giảng song ngữ – Bài 12. Phần mềm thiết kế đồ hoạ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: đồ hoạ điểm ảnh định nghĩa bằng tập điểm, phóng to ảnh hưởng chất lượng; đồ hoạ vectơ định nghĩa bằng phương trình toán học, co dãn không vỡ hình, dễ chuyển sang điểm ảnh. Inkscape lưu tệp .svg. Chọn màu vẽ (viền) phải giữ Shift khi nháy bảng màu. Đối tượng vẽ trước nằm lớp dưới.
   Bài cũ tin10-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai12-moi",
 "tieuDe": {
  "vi": "Bài 12. Phần mềm thiết kế đồ hoạ (khung Góc Lý Tin)",
  "en": "Lesson 12. Graphic design software (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính cài Inkscape (miễn phí, tải tại trang chính thức inkscape.org); một ảnh chụp logo và một tệp logo .svg mẫu.",
     "en": "Computers with Inkscape (free, from the official inkscape.org); a photo of a logo and a sample .svg logo."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), tên công cụ và lệnh Inkscape bằng tiếng Anh, thí nghiệm phóng to ảnh và Worksheet 12. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và tên nút trên màn hình.",
    "en": "Level 2: the word list (slide 3), English Inkscape tool and command names, the zoom experiment and Worksheet 12. Beginner classes: Level 1 – only the word list and the on-screen button names."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "graphic design",
     "am": "/ˈɡræfɪk dɪˈzaɪn/",
     "nghia": "thiết kế đồ hoạ",
     "cau": "A logo is a product of graphic design."
    },
    {
     "tu": "bitmap",
     "am": "/ˈbɪtmæp/",
     "nghia": "ảnh điểm ảnh (bitmap)",
     "cau": "A photo is a bitmap image made of pixels."
    },
    {
     "tu": "pixel",
     "am": "/ˈpɪksl/",
     "nghia": "điểm ảnh",
     "cau": "When you zoom in a lot, you can see the pixels."
    },
    {
     "tu": "vector",
     "am": "/ˈvektə(r)/",
     "nghia": "đồ hoạ vectơ",
     "cau": "Vector graphics stay sharp when you resize them."
    },
    {
     "tu": "canvas",
     "am": "/ˈkænvəs/",
     "nghia": "vùng vẽ",
     "cau": "Draw your shapes on the canvas."
    },
    {
     "tu": "toolbox",
     "am": "/ˈtuːlbɒks/",
     "nghia": "hộp công cụ",
     "cau": "Choose the Ellipse tool in the toolbox."
    },
    {
     "tu": "object",
     "am": "/ˈɒbdʒɪkt/",
     "nghia": "đối tượng",
     "cau": "Each shape in Inkscape is an object."
    },
    {
     "tu": "fill",
     "am": "/fɪl/",
     "nghia": "màu tô",
     "cau": "Click a colour in the palette to change the fill."
    },
    {
     "tu": "stroke",
     "am": "/strəʊk/",
     "nghia": "đường viền",
     "cau": "Shift-click a colour to change the stroke."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Vector graphics stay sharp, but bitmap images become blurry.",
       "A vector file is usually smaller than a bitmap file."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Choose the Rectangle tool and drag on the canvas.",
       "Click a colour to fill the shape."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả vị trí lớp",
       "en": "Describing layers"
      },
      "mau": [
       "The star is in front of the rectangle.",
       "Lower the rectangle to the bottom."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sản phẩm",
       "en": "Describing your work"
      },
      "mau": [
       "I drew a flower with five ellipses.",
       "The flag has a red background and a yellow star."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đặt tên công cụ, khi đọc lệnh làm bài thực hành và khi mô tả sản phẩm vẽ (hoa, cờ, con vật) trước lớp.",
     "en": "Students use English when they name tools, read the practice instructions and describe their drawings (flower, flags, animals) to the class."
    }
   },
   "c4": {
    "content": {
     "vi": "Thiết kế đồ hoạ; ảnh bitmap và đồ hoạ vectơ; phần mềm Inkscape: cài đặt, giao diện, tạo, chọn, tô màu, lưu đối tượng; lớp trên/dưới.",
     "en": "Graphic design; bitmap and vector graphics; Inkscape: installing, the window, creating, selecting, colouring and saving objects; layers."
    },
    "communication": {
     "vi": "So sánh, hướng dẫn thao tác, mô tả vị trí lớp, mô tả sản phẩm.",
     "en": "Compare, give instructions, describe layers, describe work."
    },
    "cognition": {
     "vi": "Phân biệt hai loại đồ hoạ qua thí nghiệm phóng to; lập kế hoạch vẽ bằng hình cơ bản.",
     "en": "Tell the two kinds of graphics apart by zooming; plan drawings from basic shapes."
    },
    "culture": {
     "vi": "Vẽ cờ đúng tỉ lệ, đúng màu; dùng phần mềm miễn phí có giấy phép.",
     "en": "Draw flags with the right ratio and colours; use free, licensed software."
    }
   },
   "phieu": {
    "tomTat": [
     "Graphic design creates visual messages such as logos, posters and banners.",
     "Bitmap images are made of pixels and become blurry when enlarged; vector graphics are made of mathematical shapes and stay sharp at any size.",
     "Inkscape is free vector graphics software. Its window has a menu bar, toolbox, tool controls bar, canvas, colour palette and status bar.",
     "Each shape is an object with a fill and a stroke. Objects drawn later are on top; use Raise / Lower to change the order.",
     "Save drawings as .svg files; complex pictures are built from simple shapes."
    ],
    "viDu": {
     "de": "Draw the national flag of Viet Nam in Inkscape.",
     "buoc": [
      "Step 1 – Draw a rectangle with ratio 3 : 2 and fill it red.",
      "Step 2 – Choose the Star tool, set 5 corners and spoke ratio about 0.38, draw a star and fill it yellow with no stroke.",
      "Step 3 – Move the star to the centre; save the file as co-viet-nam.svg."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which kind of image stays sharp when you enlarge it?",
      "chon": [
       "a photo",
       "a bitmap image",
       "a vector graphic",
       "a screenshot"
      ],
      "dung": 2,
      "dap": "C. a vector graphic."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "canvas",
        "vùng vẽ"
       ],
       [
        "toolbox",
        "hộp công cụ"
       ],
       [
        "fill",
        "màu tô"
       ],
       [
        "stroke",
        "đường viền"
       ]
      ],
      "dap": "1 – vùng vẽ; 2 – hộp công cụ; 3 – màu tô; 4 – đường viền."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A bitmap image is made of pixels.",
        "dung": true
       },
       {
        "en": "Inkscape is expensive software.",
        "dung": false
       },
       {
        "en": "An object drawn later is on top of earlier objects.",
        "dung": true
       },
       {
        "en": "Inkscape saves drawings as .docx files.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Click a colour to change the ______; Shift-click a colour to change the ______.",
      "dap": "fill; stroke."
     },
     {
      "loai": "giaiThich",
      "de": "A school wants a logo that can be printed on a pen and on a big banner. Which kind of graphics should it use? Why? Write two English sentences.",
      "dap": "Example: It should use vector graphics. Vector graphics stay sharp at any size, so the logo looks good on a pen and on a banner."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 12 (Phần mềm thiết kế đồ hoạ)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt được ảnh bitmap và đồ hoạ vectơ.",
      "en": "Tells bitmap images and vector graphics apart."
     },
     {
      "vi": "Nêu được các thành phần giao diện Inkscape.",
      "en": "Names the parts of the Inkscape window."
     },
     {
      "vi": "Tạo, chọn, tô màu, sắp lớp, lưu được đối tượng; vẽ được hoa và cờ.",
      "en": "Creates, selects, colours, orders and saves objects; draws a flower and a flag."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: bitmap, vector, pixel, canvas, fill, stroke.",
      "en": "Uses the key words correctly: bitmap, vector, pixel, canvas, fill, stroke."
     },
     {
      "vi": "Mô tả được sản phẩm vẽ bằng hai câu tiếng Anh.",
      "en": "Describes a drawing in two English sentences."
     }
    ],
    "exit": [
     {
      "vi": "Viết một điểm khác nhau giữa ảnh bitmap và đồ hoạ vectơ.",
      "en": "Write one difference between bitmap and vector graphics."
     },
     {
      "vi": "Kể tên hai thành phần của cửa sổ Inkscape bằng tiếng Anh.",
      "en": "Name two parts of the Inkscape window in English."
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
     5
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đặt tình huống logo cho áo đấu và băng rôn; dự đoán loại hình giữ nét khi phóng to.",
     "en": "Set the shirt-and-banner logo problem; predict which kind stays sharp when enlarged."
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
      "vi": "GV giao nhiệm vụ (slide 1–5): nêu tình huống thực tế hoặc câu đố, yêu cầu nhóm dự đoán kết quả.",
      "en": "T sets the task (slides 1–5): present a real-life situation or puzzle and ask groups to predict the result.",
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
     6,
     7
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đọc mục 1, 2; phóng to ảnh chụp và hình vẽ để so sánh; nhận diện thành phần giao diện Inkscape.",
     "en": "Read sections 1 and 2; zoom a photo and a drawing to compare; identify the Inkscape interface parts."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai12.html; ảnh và tệp .svg mẫu.",
     "en": "Page tin-hoc/tin10-bai12.html; sample photo and .svg file."
    },
    "sanPham": {
     "vi": "Bảng nhận xét.",
     "en": "An observation table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 6–7): hướng dẫn mở trang tự học, làm hoạt động và câu hỏi trên trang, ghi nhận xét.",
      "en": "T sets the task (slides 6–7): show how to open the self-study page, do its activities and questions and note the findings.",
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
     8,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Lập bảng so sánh đồ hoạ điểm ảnh và vectơ; chọn phần mềm cho từng sản phẩm.",
     "en": "Compare bitmap and vector graphics; pick software for each product."
    },
    "noiDung": {
     "vi": "Bảng so sánh.",
     "en": "Comparison table."
    },
    "sanPham": {
     "vi": "Bảng hoàn chỉnh.",
     "en": "A completed table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 8–8): yêu cầu so dự đoán với kết quả hoạt động, thử thêm ví dụ khác.",
      "en": "T sets the task (slides 8–8): ask Ss to compare their prediction with the result and try another example.",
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
     "vi": "Kiến thức: thiết kế đồ hoạ với Inkscape",
     "en": "Explain: graphic design with Inkscape"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm, thứ tự lớp, màu tô, màu vẽ, cách lưu .svg.",
     "en": "State the ideas, layer order, fill, stroke and saving as .svg."
    },
    "noiDung": {
     "vi": "Bảng thao tác trên trang.",
     "en": "The action table on the page."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 9–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời khuyên phóng to ảnh chụp logo để in băng rôn.",
     "en": "Question the advice to enlarge a photo of the logo for a banner."
    },
    "noiDung": {
     "vi": "Lời khuyên của AI, trang tự học.",
     "en": "The AI advice and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, cách làm đúng.",
     "en": "The error named and the right way."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập; vẽ logo CLB đơn giản trong Inkscape; củng cố từ vựng.",
     "en": "Practise; draw a simple club logo in Inkscape; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Tệp logo .svg, phiếu ra lớp.",
     "en": "A logo .svg file and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Chủ đề 4. Ứng dụng tin học",
    "en": "Topic 4. Computer applications"
   },
   "tieu": {
    "vi": "Bài 12. Phần mềm thiết kế đồ hoạ",
    "en": "Lesson 12. Graphic design software"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tin học 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Computer Science 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "CLB bóng đá của trường cần một logo in trên áo đấu, cờ và băng rôn → đọc trang tự học, so sánh ảnh chụp và hình vẽ khi phóng to → chọn loại đồ hoạ và phần mềm phù hợp, tìm hiểu giao diện Inkscape, thứ tự lớp, màu tô và màu vẽ → phản biện lời khuyên của AI phóng to ảnh chụp logo để in băng rôn",
      "en": "The school football club needs a logo for shirts, flags and banners → read the self-study page and compare a photo with a drawing when zoomed → choose the graphics type and software, learn the Inkscape interface, layer order, fill and stroke → question AI advice to enlarge a photo of the logo for a banner"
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
     "Good morning, class. Our football club needs a logo that looks sharp on a shirt badge and on a five-metre banner. Today we find out which kind of graphics can do both.",
     "Chào cả lớp. CLB bóng đá của trường cần một logo nét cả trên huy hiệu áo lẫn trên băng rôn dài năm mét. Hôm nay ta tìm loại đồ hoạ làm được cả hai."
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
     "graphic design",
     "/ˈɡræfɪk dɪˈzaɪn/",
     "thiết kế đồ hoạ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin10-bai12.html (đồ hoạ điểm ảnh và vectơ, phần mềm đồ hoạ, giao diện Inkscape, đối tượng đồ hoạ, thứ tự lớp, màu tô và màu vẽ). Trang ghi bản mới khi kiểm tra 08/12/2026 là Inkscape 1.4.4, giao diện khác SGK (1.0.1) ở thanh kết dính; Windows mới không còn bản 32-bit. Bài cũ (tin10-bai12) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** khái niệm thiết kế đồ hoạ, phân biệt đồ hoạ điểm ảnh và đồ hoạ vectơ.",
       "en": "**State** what graphic design is and tell bitmap from vector graphics."
      },
      {
       "vi": "**Sử dụng được** các chức năng cơ bản của Inkscape để vẽ hình đơn giản.",
       "en": "**Use** basic Inkscape functions to draw simple shapes."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao logo nên vẽ bằng đồ hoạ vectơ.",
       "en": "**Explain in Vietnamese and in English** why a logo should be vector graphics."
      },
      {
       "vi": "**Đánh giá lời khuyên của AI**: phát hiện cách in logo sai.",
       "en": "**Judge AI advice**: spot a wrong way to print a logo."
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
         "vi": "Tình huống logo CLB bóng đá; dự đoán",
         "en": "The football club logo problem; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, so sánh khi phóng to",
         "en": "Read the self-study page and compare when zoomed"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Lập bảng so sánh hai loại đồ hoạ",
         "en": "Build a comparison table"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Inkscape: đối tượng, lớp, màu song ngữ",
         "en": "Inkscape objects, layers and colours in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời khuyên của AI",
         "en": "Fix the AI advice"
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
         "vi": "graphic design",
         "en": "graphic design"
        },
        {
         "vi": "/ˈɡræfɪk dɪˈzaɪn/",
         "en": "/ˈɡræfɪk dɪˈzaɪn/"
        },
        {
         "vi": "thiết kế đồ hoạ",
         "en": "thiết kế đồ hoạ"
        }
       ],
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
         "vi": "ảnh điểm ảnh (bitmap)",
         "en": "ảnh điểm ảnh (bitmap)"
        }
       ],
       [
        {
         "vi": "pixel",
         "en": "pixel"
        },
        {
         "vi": "/ˈpɪksl/",
         "en": "/ˈpɪksl/"
        },
        {
         "vi": "điểm ảnh",
         "en": "điểm ảnh"
        }
       ],
       [
        {
         "vi": "vector",
         "en": "vector"
        },
        {
         "vi": "/ˈvektə(r)/",
         "en": "/ˈvektə(r)/"
        },
        {
         "vi": "đồ hoạ vectơ",
         "en": "đồ hoạ vectơ"
        }
       ],
       [
        {
         "vi": "canvas",
         "en": "canvas"
        },
        {
         "vi": "/ˈkænvəs/",
         "en": "/ˈkænvəs/"
        },
        {
         "vi": "vùng vẽ",
         "en": "vùng vẽ"
        }
       ],
       [
        {
         "vi": "toolbox",
         "en": "toolbox"
        },
        {
         "vi": "/ˈtuːlbɒks/",
         "en": "/ˈtuːlbɒks/"
        },
        {
         "vi": "hộp công cụ",
         "en": "hộp công cụ"
        }
       ],
       [
        {
         "vi": "object",
         "en": "object"
        },
        {
         "vi": "/ˈɒbdʒɪkt/",
         "en": "/ˈɒbdʒɪkt/"
        },
        {
         "vi": "đối tượng",
         "en": "đối tượng"
        }
       ],
       [
        {
         "vi": "fill",
         "en": "fill"
        },
        {
         "vi": "/fɪl/",
         "en": "/fɪl/"
        },
        {
         "vi": "màu tô",
         "en": "màu tô"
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
     "graphic design",
     "/ˈɡræfɪk dɪˈzaɪn/",
     "thiết kế đồ hoạ"
    ],
    [
     "bitmap",
     "/ˈbɪtmæp/",
     "ảnh điểm ảnh (bitmap)"
    ],
    [
     "pixel",
     "/ˈpɪksl/",
     "điểm ảnh"
    ],
    [
     "vector",
     "/ˈvektə(r)/",
     "đồ hoạ vectơ"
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
    "vi": "Tình huống: logo CLB bóng đá",
    "en": "Problem: the football club logo"
   },
   "khoi": [
    {
     "p": {
      "vi": "CLB bóng đá của trường cần một logo dùng ở ba chỗ: huy hiệu nhỏ trên áo đấu, lá cờ cầm tay và băng rôn dài 5 m. Logo phải nét ở mọi kích thước.",
      "en": "The school football club needs one logo for three uses: a small shirt badge, a hand flag and a 5 m banner. It must be sharp at every size."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Sản phẩm",
        "en": "Product"
       },
       {
        "vi": "Kích thước",
        "en": "Size"
       }
      ],
      "hang": [
       [
        {
         "vi": "Huy hiệu áo đấu",
         "en": "Shirt badge"
        },
        {
         "vi": "khoảng 8 cm",
         "en": "about 8 cm"
        }
       ],
       [
        {
         "vi": "Cờ cầm tay",
         "en": "Hand flag"
        },
        {
         "vi": "khoảng 40 cm",
         "en": "about 40 cm"
        }
       ],
       [
        {
         "vi": "Băng rôn",
         "en": "Banner"
        },
        {
         "vi": "khoảng 5 m",
         "en": "about 5 m"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ảnh chụp thuộc loại đồ hoạ nào?",
       "en": "What kind of graphics is a photo?"
      },
      "chon": [
       {
        "vi": "Đồ hoạ điểm ảnh (bitmap).",
        "en": "Bitmap graphics."
       },
       {
        "vi": "Đồ hoạ vectơ.",
        "en": "Vector graphics."
       },
       {
        "vi": "Không thuộc loại nào.",
        "en": "Neither."
       },
       {
        "vi": "Cả hai.",
        "en": "Both."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ảnh chụp gồm rất nhiều điểm ảnh, mỗi điểm có màu riêng.",
       "en": "A photo is made of many pixels, each with its own colour."
      }
     }
    }
   ],
   "giang": [
    [
     "One logo, many sizes.",
     "Một logo, nhiều kích thước."
    ]
   ],
   "meo": "Cho xem ảnh logo phóng to bị vỡ."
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
      "vi": "Phóng to logo lên 60 lần để in băng rôn, loại hình nào vẫn giữ nét?",
      "en": "Enlarge the logo 60 times for the banner: which kind stays sharp?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ảnh chụp logo bằng điện thoại.",
       "en": "A. A phone photo of the logo."
      },
      {
       "vi": "B. Logo vẽ bằng phần mềm đồ hoạ vectơ.",
       "en": "B. A logo drawn in vector software."
      },
      {
       "vi": "C. Cả hai như nhau.",
       "en": "C. Both the same."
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
   "phut": 12,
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
       "vi": "Phần mềm thiết kế đồ hoạ – trang tự học Tin 10 Bài 12",
       "en": "Graphic design software – Tin 10 Lesson 12 self-study page"
      },
      "url": "../tin-hoc/tin10-bai12.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình minh hoạ giao diện Inkscape, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (điểm ảnh và vectơ), mục 2 (phần mềm, tải và giao diện Inkscape, ghi chú bản 1.4), mục 3 (đối tượng, lớp, màu).",
      "ds": [
       {
        "vi": "Đọc mục 1, xem Hình 12.2: phóng to một phần ảnh gốc thì thấy gì?",
        "en": "Read section 1 and Figure 12.2: what do you see when part of a photo is enlarged?"
       },
       {
        "vi": "Đọc mục 2: chỉ ra thanh bảng chọn, hộp công cụ, thanh điều khiển thuộc tính, vùng làm việc, bảng màu, thanh trạng thái.",
        "en": "Read section 2: point out the menu bar, toolbox, tool control bar, canvas, palette and status bar."
       },
       {
        "vi": "Mở Inkscape, vẽ một hình tròn (quả bóng) và một hình chữ nhật (khung thành), phóng to 10 lần để kiểm tra độ nét.",
        "en": "Open Inkscape, draw a circle (ball) and a rectangle (goal), zoom 10 times and check sharpness."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Zoom in and look closely.",
     "Phóng to và nhìn kĩ."
    ]
   ],
   "lenh": [
    [
     "Predict before you zoom.",
     "Dự đoán trước khi phóng to."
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
        "vi": "Đối tượng",
        "en": "Object"
       },
       {
        "vi": "Khi phóng to",
        "en": "When enlarged"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ảnh chụp logo",
         "en": "Photo of the logo"
        },
        {
         "vi": "nhoè, thấy các ô vuông điểm ảnh",
         "en": "blurry, pixels show as squares"
        }
       ],
       [
        {
         "vi": "Hình tròn vẽ trong Inkscape",
         "en": "Circle drawn in Inkscape"
        },
        {
         "vi": "vẫn nét",
         "en": "still sharp"
        }
       ],
       [
        {
         "vi": "Hình chữ nhật vẽ trong Inkscape",
         "en": "Rectangle drawn in Inkscape"
        },
        {
         "vi": "vẫn nét",
         "en": "still sharp"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Vectors stay sharp; pixels blur.",
     "Vectơ giữ nét, điểm ảnh bị nhoè."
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
    "vi": "So sánh hai loại đồ hoạ",
    "en": "Comparing the two kinds of graphics"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí",
        "en": "Feature"
       },
       {
        "vi": "Điểm ảnh (bitmap)",
        "en": "Bitmap"
       },
       {
        "vi": "Vectơ",
        "en": "Vector"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cách định nghĩa",
         "en": "Defined by"
        },
        {
         "vi": "tập điểm ảnh",
         "en": "a set of pixels"
        },
        {
         "vi": "phương trình toán học",
         "en": "mathematical equations"
        }
       ],
       [
        {
         "vi": "Phóng to",
         "en": "Enlarging"
        },
        {
         "vi": "giảm chất lượng",
         "en": "loses quality"
        },
        {
         "vi": "không vỡ hình",
         "en": "stays sharp"
        }
       ],
       [
        {
         "vi": "Phù hợp",
         "en": "Best for"
        },
        {
         "vi": "ảnh chụp, chỉnh sửa ảnh",
         "en": "photos, photo editing"
        },
        {
         "vi": "logo, minh hoạ, bản vẽ kĩ thuật",
         "en": "logos, illustrations, technical drawings"
        }
       ],
       [
        {
         "vi": "Phần mềm",
         "en": "Software"
        },
        {
         "vi": "Photoshop, GIMP",
         "en": "Photoshop, GIMP"
        },
        {
         "vi": "Illustrator, CorelDRAW, Inkscape",
         "en": "Illustrator, CorelDRAW, Inkscape"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: logo CLB nên vẽ bằng phần mềm vectơ (Inkscape, miễn phí) rồi xuất ra kích thước cần in; ảnh đội hình sau trận thì chỉnh bằng phần mềm xử lí ảnh bitmap (GIMP).",
      "en": "Conclusion: draw the club logo in vector software (free Inkscape) and export it at the print size; edit the team photo after a match in bitmap software (GIMP)."
     }
    }
   ],
   "giang": [
    [
     "Pick the tool to fit the job.",
     "Chọn công cụ hợp với việc."
    ]
   ],
   "meo": "Năng lực số: chọn phần mềm phù hợp, sáng tạo sản phẩm số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Đối tượng, lớp và màu trong Inkscape",
    "en": "Objects, layers and colours in Inkscape"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thiết kế đồ hoạ là tạo sản phẩm bằng hình ảnh, chữ để truyền tải thông tin. Có hai loại: đồ hoạ điểm ảnh và đồ hoạ vectơ.",
       "en": "Graphic design creates products with images and text to convey information. Two kinds: bitmap and vector."
      },
      {
       "vi": "Thêm đối tượng: chọn công cụ trên hộp công cụ, chỉnh tuỳ chọn trên thanh điều khiển thuộc tính, kéo thả chuột trên vùng làm việc. Đối tượng vẽ trước nằm lớp dưới, có thể bị đối tượng vẽ sau che.",
       "en": "Add an object: choose a tool, adjust the tool control bar, drag on the canvas. Objects drawn first sit lower and can be hidden by later ones."
      },
      {
       "vi": "Màu tô (Fill): nháy màu trên bảng màu. Màu vẽ, tức màu viền (Stroke): giữ Shift rồi nháy màu. Lưu tệp: Ctrl + S, phần mở rộng .svg.",
       "en": "Fill: click a palette colour. Stroke (outline): hold Shift and click. Save: Ctrl + S, extension .svg."
      }
     ]
    }
   ],
   "giang": [
    [
     "Fill is inside; stroke is the outline.",
     "Màu tô ở trong, màu vẽ là đường viền."
    ]
   ],
   "lenh": [
    [
     "Say fill, stroke and layer in English.",
     "Nói màu tô, màu vẽ, lớp bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "vector graphics",
     "/ˈvektə ˈɡræfɪks/",
     "đồ hoạ vectơ"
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
    "vi": "Ví dụ: vẽ huy hiệu đơn giản",
    "en": "Example: drawing a simple badge"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ hình tròn lớn làm nền, tô xanh lá (sân cỏ), giữ Shift chọn viền trắng.",
       "en": "Draw a big circle as the background, fill it green (pitch), Shift-click white for the outline."
      },
      {
       "vi": "Vẽ hình tròn nhỏ ở giữa làm quả bóng, tô trắng; vì vẽ sau nên nằm trên nền.",
       "en": "Draw a small circle in the middle as the ball, fill it white; drawn later, it sits on top."
      },
      {
       "vi": "Thêm chữ tên CLB, lưu tệp logo_clb.svg.",
       "en": "Add the club name and save as logo_clb.svg."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Nếu vẽ nền sau cùng, nền sẽ che mất quả bóng: cần đưa nền xuống lớp dưới.",
      "en": "If you draw the background last, it hides the ball: move it to a lower layer."
     }
    }
   ],
   "giang": [
    [
     "Order matters: what's on top covers what's below.",
     "Thứ tự quan trọng: lớp trên che lớp dưới."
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
    "vi": "Lời khuyên này của AI đúng hay sai?",
    "en": "Is this AI advice right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: làm sao in logo CLB lên băng rôn 5 m cho nét? Chatbot khuyên: Chụp logo trên áo bằng điện thoại ở độ phân giải cao nhất, rồi phóng to ảnh lên 5 m. Ảnh càng nhiều điểm ảnh thì phóng to bao nhiêu cũng nét.",
      "en": "Question: how do I print the club logo sharply on a 5 m banner? The chatbot says: Photograph the shirt logo at the highest resolution, then enlarge it to 5 m. With enough pixels it stays sharp at any size."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lời khuyên sai ở đâu?",
       "en": "What is wrong with the advice?"
      },
      "chon": [
       {
        "vi": "Ảnh chụp là đồ hoạ điểm ảnh, phóng to nhiều sẽ nhoè; nên vẽ lại logo bằng phần mềm vectơ rồi xuất kích thước cần in.",
        "en": "A photo is bitmap and blurs when enlarged a lot; redraw the logo in vector software and export at print size."
       },
       {
        "vi": "Đúng, chỉ cần đủ điểm ảnh.",
        "en": "It's right; just enough pixels."
       },
       {
        "vi": "Nên chụp ảnh đen trắng.",
        "en": "Shoot in black and white."
       },
       {
        "vi": "Không thể in logo lên băng rôn.",
        "en": "You can't print logos on banners."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu bảng so sánh: đồ hoạ điểm ảnh phóng to thì ảnh hưởng chất lượng.",
       "en": "Check the comparison table: enlarging bitmap affects quality."
      }
     }
    }
   ],
   "giang": [
    [
     "Test it: zoom in and see.",
     "Thử đi: phóng to rồi xem."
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
       "vi": "Muốn đổi màu viền của quả bóng trong Inkscape, em làm thế nào?",
       "en": "How do you change the ball's outline colour in Inkscape?"
      },
      "chon": [
       {
        "vi": "Chọn quả bóng, giữ Shift và nháy màu trên bảng màu.",
        "en": "Select the ball, hold Shift and click a palette colour."
       },
       {
        "vi": "Nháy thẳng vào màu trên bảng màu.",
        "en": "Just click a palette colour."
       },
       {
        "vi": "Nhấn Ctrl + S.",
        "en": "Press Ctrl + S."
       },
       {
        "vi": "Nhấn Ctrl + N.",
        "en": "Press Ctrl + N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nháy thẳng chỉ đổi màu tô bên trong.",
       "en": "A plain click only changes the fill."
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
    "vi": "Logo CLB của em",
    "en": "Your club logo"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ logo CLB bóng đá của lớp trong Inkscape từ ít nhất ba hình cơ bản, có tên CLB; lưu tệp .svg.",
       "en": "Draw your class football club logo in Inkscape from at least three basic shapes, with the club name; save as .svg."
      },
      {
       "vi": "Phóng to logo 20 lần, chụp màn hình để chứng minh vẫn nét.",
       "en": "Zoom the logo 20 times and take a screenshot to show it stays sharp."
      },
      {
       "vi": "Viết hai câu tiếng Anh giải thích vì sao chọn đồ hoạ vectơ.",
       "en": "Write two English sentences explaining why you chose vector graphics."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ảnh đội hình sau trận nên dùng phần mềm nào để chỉnh?",
      "en": "Discuss: which software should edit the team photo after a match?"
     }
    }
   ],
   "giang": [
    [
     "Show your logo at two sizes.",
     "Trình bày logo ở hai kích thước."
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
        "graphic design",
        "thiết kế đồ hoạ"
       ],
       [
        "bitmap",
        "ảnh điểm ảnh (bitmap)"
       ],
       [
        "pixel",
        "điểm ảnh"
       ],
       [
        "vector",
        "đồ hoạ vectơ"
       ],
       [
        "canvas",
        "vùng vẽ"
       ],
       [
        "toolbox",
        "hộp công cụ"
       ],
       [
        "object",
        "đối tượng"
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
       "vi": "Nêu hai loại đồ hoạ cơ bản.",
       "en": "Name the two basic kinds of graphics."
      },
      {
       "vi": "Vì sao logo nên vẽ bằng đồ hoạ vectơ?",
       "en": "Why should a logo be vector graphics?"
      },
      {
       "vi": "Inkscape lưu tệp với phần mở rộng nào?",
       "en": "What extension does Inkscape save?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: điểm ảnh và vectơ. Câu 3: .svg.",
      "en": "Answer to question 1: bitmap and vector. Question 3: .svg."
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
      "vi": "Bài sau: thực hành tạo đồ hoạ trên máy tính với các thao tác nâng cao. Về nhà hoàn thành logo CLB và làm đề tự luyện.",
      "en": "Next lesson: creating graphics with more advanced actions. At home, finish the club logo and do the practice test."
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
