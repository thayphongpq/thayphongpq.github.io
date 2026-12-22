/* Bài giảng song ngữ – Bài 6. Dữ liệu âm thanh và hình ảnh – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin10-bai06.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Ghi âm 30 giây, 8000 mẫu mỗi giây, mỗi mẫu 8 bit, một kênh: 8000 × 8 × 30 = 1 920 000 bit = 240 000 byte. Ảnh 1920 × 1080 điểm ảnh, 24 bit: 1920 × 1080 × 24 = 49 766 400 bit = 6 220 800 byte ≈ 5,93 MB; ảnh xám 8 bit cùng cỡ: 2 073 600 byte. Màu (0, 128, 128) là xanh mòng két.
   Bài cũ tin10-bai06 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin10-bai06-moi",
 "tieuDe": {
  "vi": "Bài 6. Dữ liệu âm thanh và hình ảnh (khung Góc Lý Tin)",
  "en": "Lesson 6. Sound and image data (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · theo phân phối chương trình của trường",
  "thietBi": {
   "gv": [
    {
     "vi": "Điện thoại có máy ghi âm và máy ảnh để học sinh xem dung lượng tệp vừa ghi, vừa chụp.",
     "en": "A phone with a voice recorder and camera so students can check the size of a recording and a photo."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 3), lời giảng song ngữ, ô Python và Worksheet 6 bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và mẫu câu “The file size is …”.",
    "en": "Level 2: the word list (slide 3), bilingual teacher talk, the Python cells and Worksheet 6 in English. Beginner classes: Level 1 – only the word list and the frame “The file size is …”."
   },
   "nguonTu": "Từ vựng chọn theo SGK Tin học 10 (bài này) và lời giảng trên slide; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "analog",
     "am": "/ˈænəlɒɡ/",
     "nghia": "tương tự (liên tục)",
     "cau": "A sound wave is an analog signal."
    },
    {
     "tu": "sampling",
     "am": "/ˈsɑːmplɪŋ/",
     "nghia": "lấy mẫu",
     "cau": "Sampling measures the sound wave at equal time steps."
    },
    {
     "tu": "bit rate",
     "am": "/bɪt reɪt/",
     "nghia": "tốc độ bit",
     "cau": "A higher bit rate gives better sound."
    },
    {
     "tu": "compress",
     "am": "/kəmˈpres/",
     "nghia": "nén",
     "cau": "MP3 compresses sound and makes the file smaller."
    },
    {
     "tu": "lossy",
     "am": "/ˈlɒsi/",
     "nghia": "mất dữ liệu (nén)",
     "cau": "JPEG is a lossy format."
    },
    {
     "tu": "pixel",
     "am": "/ˈpɪksl/",
     "nghia": "điểm ảnh",
     "cau": "A bitmap image is a grid of pixels."
    },
    {
     "tu": "colour depth",
     "am": "/ˈkʌlə depθ/",
     "nghia": "độ sâu màu",
     "cau": "With 24-bit colour depth, each pixel has 3 bytes."
    },
    {
     "tu": "RGB",
     "am": "/ˌɑː dʒiː ˈbiː/",
     "nghia": "hệ màu đỏ – lục – lam",
     "cau": "RGB mixes red, green and blue light."
    },
    {
     "tu": "format",
     "am": "/ˈfɔːmæt/",
     "nghia": "định dạng",
     "cau": "PNG is an image format that supports transparency."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả quy trình",
       "en": "Describing a process"
      },
      "mau": [
       "First, we sample the sound wave. Then, we round each value. Finally, we store the values in binary.",
       "The converter changes the analog signal into digital data."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán",
       "en": "Calculating"
      },
      "mau": [
       "The image has 800 times 600 pixels.",
       "The file size is about 1.4 megabytes."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "An MP3 file is smaller than a WAV file.",
       "A higher colour depth gives more shades but a bigger file."
      ]
     },
     {
      "chucNang": {
       "vi": "Lựa chọn và giải thích",
       "en": "Choosing and explaining"
      },
      "mau": [
       "I choose PNG because it keeps a transparent background.",
       "I download the 128 kbps version because it saves data."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi mô tả ba bước số hoá âm thanh, khi đọc kết quả tính dung lượng trong ô Python, khi chọn định dạng tệp và khi chơi trò chơi ôn tập.",
     "en": "Students use English when they describe the three steps of digitising sound, read the file sizes calculated in Python, choose file formats and play the review games."
    }
   },
   "c4": {
    "content": {
     "vi": "Số hoá âm thanh bằng PCM: lấy mẫu, lượng tử hoá, lưu nhị phân; tốc độ bit; ảnh bitmap, điểm ảnh, độ sâu màu, RGB; định dạng tệp và nén.",
     "en": "Digitising sound with PCM: sampling, rounding, storing in binary; bit rate; bitmap images, pixels, colour depth, RGB; file formats and compression."
    },
    "communication": {
     "vi": "Dùng mẫu câu mô tả quy trình, tính toán, so sánh, lựa chọn.",
     "en": "Use frames to describe a process, calculate, compare and choose."
    },
    "cognition": {
     "vi": "Tính dung lượng tệp âm thanh, ảnh; so sánh chất lượng với dung lượng.",
     "en": "Calculate sound and image file sizes; weigh quality against size."
    },
    "culture": {
     "vi": "Tôn trọng bản quyền âm nhạc, hình ảnh; dùng dữ liệu 4G tiết kiệm.",
     "en": "Respect copyright for music and images; use mobile data wisely."
    }
   },
   "phieu": {
    "tomTat": [
     "Sound is an analog wave. Pulse code modulation (PCM) digitises it in three steps: sampling, representing the sample values with a fixed number of bits, and storing them in binary.",
     "Bit rate (bps) = number of samples per second × bits per sample. A higher bit rate is more faithful but makes a bigger file.",
     "Sound formats: WAV (not compressed), FLAC (lossless), MP3 (lossy, small).",
     "A bitmap image is a grid of pixels. Colour depth is the number of bits for each pixel; RGB with 24 bits gives about 16.7 million colours.",
     "Image size in bits = width × height × colour depth. Formats: BMP (not compressed), PNG (lossless, transparent background), JPEG (lossy)."
    ],
    "viDu": {
     "de": "An image is 800 × 600 pixels with 24-bit colour depth. How big is it without compression?",
     "buoc": [
      "Step 1 – Number of pixels: 800 × 600 = 480,000.",
      "Step 2 – Each pixel uses 24 bits = 3 bytes, so 480,000 × 3 = 1,440,000 bytes.",
      "Step 3 – 1,440,000 ÷ 1,024 ÷ 1,024 ≈ 1.37 MB."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which image format can keep a transparent background?",
      "chon": [
       "BMP",
       "JPEG",
       "PNG",
       "MP3"
      ],
      "dung": 2,
      "dap": "C. PNG."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "pixel",
        "điểm ảnh"
       ],
       [
        "sampling",
        "lấy mẫu"
       ],
       [
        "compress",
        "nén"
       ],
       [
        "colour depth",
        "độ sâu màu"
       ]
      ],
      "dap": "1 – điểm ảnh; 2 – lấy mẫu; 3 – nén; 4 – độ sâu màu."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A sound wave is an analog signal.",
        "dung": true
       },
       {
        "en": "A higher bit rate gives a smaller file.",
        "dung": false
       },
       {
        "en": "MP3 is a lossy format.",
        "dung": true
       },
       {
        "en": "An 8-bit grayscale image has 8 shades of grey.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F (8 bits give 256 shades)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: With 8 bits per pixel we can show ______ colours; with 24 bits, each pixel takes ______ bytes.",
      "dap": "256; 3."
     },
     {
      "loai": "giaiThich",
      "de": "You will post a photo of your class on the school website. Which format do you choose, JPEG or BMP? Explain in one or two English sentences.",
      "dap": "Example: I choose JPEG because the file is much smaller and loads faster, and the quality is still good for a photo."
     }
    ],
    "nguon": "SGK Tin học 10, Bài 6 (Dữ liệu âm thanh và hình ảnh)."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả được ba bước số hoá âm thanh (PCM).",
      "en": "Describes the three steps of digitising sound (PCM)."
     },
     {
      "vi": "Giải thích được điểm ảnh, độ sâu màu; tính được dung lượng ảnh bitmap.",
      "en": "Explains pixels and colour depth; calculates the size of a bitmap image."
     },
     {
      "vi": "So sánh được một số định dạng tệp âm thanh, hình ảnh.",
      "en": "Compares some sound and image file formats."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: sampling, bit rate, pixel, colour depth, compress.",
      "en": "Uses the key words correctly: sampling, bit rate, pixel, colour depth, compress."
     },
     {
      "vi": "Mô tả quy trình bằng First, Then, Finally.",
      "en": "Describes the process with First, Then, Finally."
     }
    ],
    "exit": [
     {
      "vi": "Một ảnh 100 × 100 điểm, độ sâu màu 8 bit nặng bao nhiêu byte?",
      "en": "How many bytes is a 100 × 100 image with 8-bit colour depth?"
     },
     {
      "vi": "Viết một câu tiếng Anh so sánh MP3 và WAV.",
      "en": "Write one English sentence comparing MP3 and WAV."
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
     "vi": "Đặt tình huống ghi âm cổ vũ, chụp ảnh trận đấu; dự đoán chu kì lấy mẫu nhỏ hơn thì tệp lớn hay nhỏ.",
     "en": "Set the recording and photo problem; predict whether a shorter sampling period makes a bigger or smaller file."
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
     "vi": "Làm Hoạt động 1, 2, đọc ba bước PCM, bảng độ sâu màu và trả lời câu hỏi trên trang tự học; mở đáp án tự kiểm tra.",
     "en": "Do Activities 1 and 2, read the three PCM steps and the colour depth table, and answer the questions on the self-study page; open the answers to self-check."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin10-bai06.html; bảng nhận xét.",
     "en": "Page tin-hoc/tin10-bai06.html; observation table."
    },
    "sanPham": {
     "vi": "Bảng câu trả lời.",
     "en": "An answer table."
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
     "vi": "Tính dung lượng đoạn ghi âm 30 giây và ảnh 1920 × 1080; so sánh ảnh màu và ảnh xám.",
     "en": "Work out the size of a 30-second recording and a 1920 × 1080 photo; compare colour and greyscale."
    },
    "noiDung": {
     "vi": "Công thức lượng dữ liệu; bảng tính.",
     "en": "Data size formulas; calculation table."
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
     "vi": "Kiến thức: dữ liệu âm thanh và hình ảnh",
     "en": "Explain: sound and image data"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu số hoá âm thanh, ảnh bitmap, hệ màu RGB, độ sâu màu, các định dạng nén song ngữ.",
     "en": "State sound digitisation, bitmaps, RGB, colour depth and compressed formats in both languages."
    },
    "noiDung": {
     "vi": "Số mẫu/giây × bit/mẫu × giây; số điểm ảnh × độ sâu màu.",
     "en": "Samples per second × bits per sample × seconds; pixels × colour depth."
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
     "vi": "Phản biện phép tính AI: ảnh 1920 × 1080, 24 bit cần 49 766 400 byte.",
     "en": "Question the AI result: a 1920 × 1080, 24-bit photo needs 49,766,400 bytes."
    },
    "noiDung": {
     "vi": "Phép tính của AI.",
     "en": "The AI calculation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, phép tính đúng.",
     "en": "The error named and the right calculation."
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
     "vi": "Luyện tập tính dung lượng, chọn định dạng tệp; củng cố từ vựng.",
     "en": "Practise size calculations and choosing file formats; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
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
    "vi": "Chủ đề 1. Máy tính và xã hội tri thức",
    "en": "Topic 1. Computers and the knowledge society"
   },
   "tieu": {
    "vi": "Bài 6. Dữ liệu âm thanh và hình ảnh",
    "en": "Lesson 6. Sound and image data"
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
      "vi": "Ghi âm tiếng cổ vũ và chụp ảnh trận đấu bằng điện thoại → tìm hiểu số hoá âm thanh và hình ảnh trên trang tự học → tính dung lượng đoạn ghi âm và ảnh trận đấu chưa nén → phản biện phép tính dung lượng ảnh do AI quên chia cho 8",
      "en": "Record the crowd's chant and photograph the match on a phone → learn how sound and images are digitised on the self-study page → work out the size of an uncompressed recording and match photo → question an AI size calculation that forgets to divide by 8"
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
     "Good morning, class. Your phone records the crowd's chant and photographs the winning goal. Today we see how sound and pictures become zeros and ones.",
     "Chào cả lớp. Điện thoại ghi lại tiếng cổ vũ và chụp bàn thắng quyết định. Hôm nay ta xem âm thanh và hình ảnh biến thành 0 và 1 như thế nào."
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
     "analog",
     "/ˈænəlɒɡ/",
     "tương tự (liên tục)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin10-bai06.html (Hoạt động 1 sóng âm, PCM ba bước, Hình 6.2–6.3 lấy mẫu, bảng thuật ngữ, Hoạt động 2 hệ màu RGB, độ sâu màu, ảnh xám, định dạng .bmp, .jpeg, .png, câu hỏi có đáp án). Bài cũ (tin10-bai06) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** cách số hoá âm thanh (PCM, chu kì lấy mẫu, tốc độ bit) và hình ảnh (điểm ảnh, hệ màu RGB, độ sâu màu).",
       "en": "**Recognise** how sound (PCM, sampling period, bit rate) and images (pixels, RGB, colour depth) are digitised."
      },
      {
       "vi": "**Làm hoạt động trên trang tự học** và tính được lượng dữ liệu âm thanh, ảnh chưa nén.",
       "en": "**Do the activities on the self-study page** and work out the size of uncompressed sound and images."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao cần nén và sự khác nhau giữa .jpeg, .png, Mp3.",
       "en": "**Explain in Vietnamese and in English** why we compress and how .jpeg, .png and Mp3 differ."
      },
      {
       "vi": "**Đánh giá phép tính của AI**: phát hiện quên đổi bit ra byte.",
       "en": "**Judge an AI calculation**: spot bits not converted to bytes."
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
         "vi": "Tình huống ghi âm, chụp ảnh trận đấu; dự đoán",
         "en": "Recording and photographing a match; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Hoạt động số hoá trên trang tự học",
         "en": "Digitisation activities on the self-study page"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "Tính dung lượng âm thanh và ảnh",
         "en": "Work out sound and image sizes"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Âm thanh số, ảnh số song ngữ",
         "en": "Digital sound and images in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa phép tính của AI",
         "en": "Fix the AI calculation"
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
         "vi": "analog",
         "en": "analog"
        },
        {
         "vi": "/ˈænəlɒɡ/",
         "en": "/ˈænəlɒɡ/"
        },
        {
         "vi": "tương tự (liên tục)",
         "en": "tương tự (liên tục)"
        }
       ],
       [
        {
         "vi": "sampling",
         "en": "sampling"
        },
        {
         "vi": "/ˈsɑːmplɪŋ/",
         "en": "/ˈsɑːmplɪŋ/"
        },
        {
         "vi": "lấy mẫu",
         "en": "lấy mẫu"
        }
       ],
       [
        {
         "vi": "bit rate",
         "en": "bit rate"
        },
        {
         "vi": "/bɪt reɪt/",
         "en": "/bɪt reɪt/"
        },
        {
         "vi": "tốc độ bit",
         "en": "tốc độ bit"
        }
       ],
       [
        {
         "vi": "compress",
         "en": "compress"
        },
        {
         "vi": "/kəmˈpres/",
         "en": "/kəmˈpres/"
        },
        {
         "vi": "nén",
         "en": "nén"
        }
       ],
       [
        {
         "vi": "lossy",
         "en": "lossy"
        },
        {
         "vi": "/ˈlɒsi/",
         "en": "/ˈlɒsi/"
        },
        {
         "vi": "mất dữ liệu (nén)",
         "en": "mất dữ liệu (nén)"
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
         "vi": "colour depth",
         "en": "colour depth"
        },
        {
         "vi": "/ˈkʌlə depθ/",
         "en": "/ˈkʌlə depθ/"
        },
        {
         "vi": "độ sâu màu",
         "en": "độ sâu màu"
        }
       ],
       [
        {
         "vi": "RGB",
         "en": "RGB"
        },
        {
         "vi": "/ˌɑː dʒiː ˈbiː/",
         "en": "/ˌɑː dʒiː ˈbiː/"
        },
        {
         "vi": "hệ màu đỏ – lục – lam",
         "en": "hệ màu đỏ – lục – lam"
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
     "analog",
     "/ˈænəlɒɡ/",
     "tương tự (liên tục)"
    ],
    [
     "sampling",
     "/ˈsɑːmplɪŋ/",
     "lấy mẫu"
    ],
    [
     "bit rate",
     "/bɪt reɪt/",
     "tốc độ bit"
    ],
    [
     "compress",
     "/kəmˈpres/",
     "nén"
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
    "vi": "Tình huống: ghi âm và chụp ảnh trận đấu",
    "en": "Problem: recording and photographing a match"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trận chung kết của trường, em dùng điện thoại ghi âm 30 giây tiếng cổ vũ và chụp ảnh bàn thắng. Máy tính chỉ lưu được dãy bit, vậy tiếng hò reo và màu áo đội được lưu thế nào?",
      "en": "At the school final you record 30 seconds of the crowd's chant and photograph the goal. A computer stores only bits, so how are the noise and the shirt colours stored?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Dạng thông tin",
        "en": "Information"
       },
       {
        "vi": "Cách số hoá",
        "en": "How it is digitised"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tiếng cổ vũ",
         "en": "The chant"
        },
        {
         "vi": "lấy mẫu biên độ sóng âm theo thời gian (PCM)",
         "en": "sample the sound wave's amplitude over time (PCM)"
        }
       ],
       [
        {
         "vi": "Ảnh bàn thắng",
         "en": "The goal photo"
        },
        {
         "vi": "chia thành điểm ảnh, ghi mã màu RGB từng điểm",
         "en": "split into pixels and store each one's RGB code"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Điểm ảnh trong tiếng Anh gọi là gì?",
       "en": "What is a picture element called in English?"
      },
      "chon": [
       {
        "vi": "pixel",
        "en": "pixel"
       },
       {
        "vi": "bit",
        "en": "bit"
       },
       {
        "vi": "byte",
        "en": "byte"
       },
       {
        "vi": "sample",
        "en": "sample"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "pixel là viết tắt của picture element.",
       "en": "pixel is short for picture element."
      }
     }
    }
   ],
   "giang": [
    [
     "Sound and pictures become numbers.",
     "Âm thanh và hình ảnh trở thành các con số."
    ]
   ],
   "meo": "Cho học sinh xem dung lượng một tệp ghi âm và một ảnh trên điện thoại."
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
      "vi": "Nếu chu kì lấy mẫu nhỏ hơn (mỗi giây lấy nhiều mẫu hơn) thì tệp ghi âm tiếng cổ vũ sẽ thế nào?",
      "en": "If the sampling period is shorter (more samples each second), what happens to the chant recording?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Tệp nhỏ hơn, âm thanh kém hơn.",
       "en": "A. A smaller file and worse sound."
      },
      {
       "vi": "B. Tệp lớn hơn, âm thanh trung thực hơn.",
       "en": "B. A bigger file and more faithful sound."
      },
      {
       "vi": "C. Không thay đổi.",
       "en": "C. No change."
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
    "vi": "Hoạt động trên trang tự học",
    "en": "Activities on the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Dữ liệu âm thanh và hình ảnh – trang tự học Tin 10 Bài 6",
       "en": "Sound and image data – Tin 10 Lesson 6 self-study page"
      },
      "url": "../tin-hoc/tin10-bai06.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, câu hỏi có đáp án ẩn, hình minh hoạ, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu Hoạt động 1, 2, ba bước PCM, Hình 6.2–6.3, bảng độ sâu màu, ví dụ lượng dữ liệu và câu hỏi có đáp án trên trang.",
      "ds": [
       {
        "vi": "Hoạt động 1: đọc ba bước PCM, xem Hình 6.2, 6.3 đường bậc thang bám theo sóng âm.",
        "en": "Activity 1: read the three PCM steps and see the staircase following the sound wave in Figures 6.2 and 6.3."
       },
       {
        "vi": "Câu hỏi mục 1: chu kì lấy mẫu tăng thì lượng dữ liệu tăng hay giảm; 128 Kb/s nghĩa là gì; mở Đáp án.",
        "en": "Section 1 questions: does a longer sampling period mean more or less data; what does 128 Kb/s mean; open the answer."
       },
       {
        "vi": "Hoạt động 2: đọc hệ màu RGB, bảng độ sâu màu; tính lại ví dụ ảnh 640 × 480, 24 bit.",
        "en": "Activity 2: read about RGB and the colour depth table; redo the 640 × 480, 24-bit example."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Smaller steps give truer sound.",
     "Bậc nhỏ hơn cho âm thanh trung thực hơn."
    ]
   ],
   "lenh": [
    [
     "Predict before you open the answer.",
     "Dự đoán trước khi mở đáp án."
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
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Chu kì lấy mẫu tăng",
         "en": "Longer sampling period"
        },
        {
         "vi": "lượng dữ liệu giảm, âm thanh kém trung thực",
         "en": "less data, less faithful sound"
        }
       ],
       [
        {
         "vi": "128 Kb/s",
         "en": "128 Kb/s"
        },
        {
         "vi": "mỗi giây âm thanh dùng 128 kilobit",
         "en": "128 kilobits per second of sound"
        }
       ],
       [
        {
         "vi": "Ảnh 640 × 480, 24 bit",
         "en": "640 × 480 photo, 24 bits"
        },
        {
         "vi": "921 600 byte = 900 KB",
         "en": "921 600 byte = 900 KB"
        }
       ],
       [
        {
         "vi": "Ảnh màu 24 bit",
         "en": "24-bit colour"
        },
        {
         "vi": "≈ 16,7 triệu màu",
         "en": "≈ 16.7 million colours"
        }
       ],
       [
        {
         "vi": "Ảnh xám 8 bit",
         "en": "8-bit greyscale"
        },
        {
         "vi": "256 mức xám",
         "en": "256 grey levels"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "More bits per pixel means more colours.",
     "Càng nhiều bit mỗi điểm ảnh càng nhiều màu."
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
    "vi": "Dung lượng ghi âm và ảnh trận đấu",
    "en": "Sizes of the match recording and photo"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tệp",
        "en": "File"
       },
       {
        "vi": "Cách tính",
        "en": "Working"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ghi âm cổ vũ 30 giây, 8000 mẫu/giây, 8 bit, 1 kênh",
         "en": "30 s chant, 8000 samples/s, 8 bits, 1 channel"
        },
        {
         "vi": "8000 × 8 × 30",
         "en": "8000 × 8 × 30"
        },
        {
         "vi": "1 920 000 bit = 240 000 byte",
         "en": "1 920 000 bit = 240 000 byte"
        }
       ],
       [
        {
         "vi": "Ảnh màu 1920 × 1080, 24 bit",
         "en": "1920 × 1080 colour, 24 bits"
        },
        {
         "vi": "1920 × 1080 × 24 : 8",
         "en": "1920 × 1080 × 24 : 8"
        },
        {
         "vi": "6 220 800 byte ≈ 5,93 MB",
         "en": "6,220,800 bytes ≈ 5.93 MB"
        }
       ],
       [
        {
         "vi": "Cùng ảnh, xám 8 bit",
         "en": "Same photo, 8-bit grey"
        },
        {
         "vi": "1920 × 1080 × 8 : 8",
         "en": "1920 × 1080 × 8 : 8"
        },
        {
         "vi": "2 073 600 byte",
         "en": "2 073 600 byte"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: âm thanh chưa nén = số mẫu mỗi giây × số bit mỗi mẫu × số giây (× số kênh); ảnh bitmap chưa nén = số điểm ảnh × độ sâu màu; nhớ chia cho 8 để ra byte. Vì tệp gốc rất lớn nên người ta dùng Mp3, .jpeg, .png.",
      "en": "Conclusion: uncompressed sound = samples per second × bits per sample × seconds (× channels); an uncompressed bitmap = pixels × colour depth; divide by 8 for bytes. Raw files are huge, so we use Mp3, .jpeg and .png."
     }
    }
   ],
   "giang": [
    [
     "Divide by eight to get bytes.",
     "Chia cho tám để ra byte."
    ]
   ],
   "meo": "Năng lực số: chọn định dạng phù hợp khi gửi ảnh, video trận đấu."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Âm thanh số và ảnh số",
    "en": "Digital sound and images"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Số hoá âm thanh bằng PCM: lấy mẫu biên độ theo chu kì, quy về thang (ví dụ 256 mức, 1 byte), ghi dãy giá trị. Chu kì nhỏ, thang chi tiết thì trung thực hơn nhưng tốn dung lượng. ADC chuyển tương tự sang số, DAC chuyển số sang tương tự. Tốc độ bit là số bit cho một giây âm thanh.",
       "en": "Sound is digitised by PCM: sample the amplitude every period, map it to a scale (e.g. 256 levels, 1 byte) and store the values. A shorter period and finer scale are more faithful but take more space. An ADC turns analogue into digital, a DAC turns it back. Bit rate is the bits per second of sound."
      },
      {
       "vi": "Ảnh bitmap lưu màu từng điểm ảnh (pixel); hệ màu RGB, ảnh màu 24 bit có 256³ ≈ 16,7 triệu màu; ảnh xám 8 bit có 256 mức; ảnh đen trắng 1 bit.",
       "en": "A bitmap stores each pixel's colour; with RGB, 24-bit colour gives 256³ ≈ 16.7 million colours; 8-bit greyscale has 256 levels; black and white uses 1 bit."
      },
      {
       "vi": "Nén không mất mát (lossless, .png) hoặc có mất mát chấp nhận được (Mp3, .jpeg); Mp3 giảm khoảng 10 lần so với .wav.",
       "en": "Compression is lossless (.png) or lossy with acceptable quality (Mp3, .jpeg); Mp3 is about ten times smaller than .wav."
      }
     ]
    }
   ],
   "giang": [
    [
     "Red, green and blue mix to make every colour.",
     "Đỏ, lục, lam pha trộn tạo mọi màu."
    ]
   ],
   "lenh": [
    [
     "Name the three RGB colours in English.",
     "Gọi tên ba màu RGB bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "colour depth",
     "/ˈkʌlə depθ/",
     "độ sâu màu"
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
    "vi": "Ví dụ: mã màu áo đội",
    "en": "Example: kit colour codes"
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
        "vi": "Mã RGB",
        "en": "RGB code"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trắng (áo sân khách)",
         "en": "White (away kit)"
        },
        {
         "vi": "(255, 255, 255)",
         "en": "(255. 255. 255)"
        }
       ],
       [
        {
         "vi": "Đỏ (áo sân nhà)",
         "en": "Red (home kit)"
        },
        {
         "vi": "(255, 0, 0)",
         "en": "(255. 0. 0)"
        }
       ],
       [
        {
         "vi": "Xanh mòng két",
         "en": "Teal"
        },
        {
         "vi": "(0, 128, 128)",
         "en": "(0. 128. 128)"
        }
       ],
       [
        {
         "vi": "Đen (số áo)",
         "en": "Black (numbers)"
        },
        {
         "vi": "(0, 0, 0)",
         "en": "(0. 0. 0)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mỗi thành phần đỏ, lục, lam dùng 8 bit (0 đến 255), cả điểm ảnh dùng 24 bit = 3 byte.",
      "en": "Each red, green and blue part uses 8 bits (0 to 255), so a pixel uses 24 bits = 3 bytes."
     }
    }
   ],
   "giang": [
    [
     "Each colour part is one byte.",
     "Mỗi thành phần màu là một byte."
    ]
   ],
   "meo": "Có thể mở bảng mã màu trên trang tự học để học sinh thử."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Phép tính này của AI đúng hay sai?",
    "en": "Is this AI calculation right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: ảnh bàn thắng 1920 × 1080 điểm ảnh, màu 24 bit, chưa nén, cần bao nhiêu byte? Chatbot trả lời: 1920 × 1080 × 24 = 49 766 400 byte, khoảng 47 MB.",
      "en": "Question: an uncompressed 24-bit goal photo of 1920 × 1080 pixels needs how many bytes? A chatbot answers: 1920 × 1080 × 24 = 49,766,400 bytes, about 47 MB."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phép tính sai ở đâu?",
       "en": "What is wrong with the calculation?"
      },
      "chon": [
       {
        "vi": "49 766 400 là số bit, chưa chia cho 8; đúng là 6 220 800 byte ≈ 5,93 MB.",
        "en": "49,766,400 is bits, not yet divided by 8; the right answer is 6,220,800 bytes ≈ 5.93 MB."
       },
       {
        "vi": "Đúng, 47 MB.",
        "en": "It's right: 47 MB."
       },
       {
        "vi": "Phải nhân thêm 3.",
        "en": "It should be multiplied by 3."
       },
       {
        "vi": "Phải chia cho 1024 trước.",
        "en": "It should be divided by 1024 first."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Độ sâu màu tính bằng bit; 1 byte = 8 bit.",
       "en": "Colour depth is in bits; 1 byte = 8 bits."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the units: bits or bytes?",
     "Chú ý đơn vị: bit hay byte?"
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
       "vi": "Ảnh xám có độ sâu màu 4 bit có bao nhiêu mức xám?",
       "en": "How many grey levels does 4-bit greyscale have?"
      },
      "chon": [
       {
        "vi": "16",
        "en": "16"
       },
       {
        "vi": "4",
        "en": "4"
       },
       {
        "vi": "8",
        "en": "8"
       },
       {
        "vi": "256",
        "en": "256"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "2⁴ = 16 mức xám.",
       "en": "2⁴ = 16 grey levels."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 6 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 6 practice test with solutions on Góc Lý Tin."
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
    "vi": "Album ảnh và video của đội",
    "en": "The team's photo and video album"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ở nhà: chụp một ảnh, xem kích thước (số điểm ảnh) và dung lượng tệp .jpg; so với dung lượng tính theo công thức chưa nén.",
       "en": "At home: take a photo, check its pixel size and .jpg file size, and compare with the uncompressed formula."
      },
      {
       "vi": "Ghi âm 10 giây, xem dung lượng và định dạng tệp.",
       "en": "Record 10 seconds and check the file size and format."
      },
      {
       "vi": "Chọn định dạng phù hợp: logo đội cần nền trong suốt; ảnh trận đấu gửi qua mạng xã hội.",
       "en": "Choose formats: a team logo with a transparent background; a match photo for social media."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao ảnh gửi qua mạng xã hội thường bị giảm chất lượng?",
      "en": "Discuss: why do photos sent over social media often lose quality?"
     }
    }
   ],
   "giang": [
    [
     "Compression trades quality for size.",
     "Nén đổi chất lượng lấy dung lượng nhỏ."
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
        "analog",
        "tương tự (liên tục)"
       ],
       [
        "sampling",
        "lấy mẫu"
       ],
       [
        "bit rate",
        "tốc độ bit"
       ],
       [
        "compress",
        "nén"
       ],
       [
        "lossy",
        "mất dữ liệu (nén)"
       ],
       [
        "pixel",
        "điểm ảnh"
       ],
       [
        "colour depth",
        "độ sâu màu"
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
       "vi": "Nêu ba bước số hoá âm thanh PCM.",
       "en": "Give the three PCM steps."
      },
      {
       "vi": "Ảnh màu 24 bit có khoảng bao nhiêu màu?",
       "en": "About how many colours does 24-bit colour have?"
      },
      {
       "vi": "Định dạng ảnh nào có nền trong suốt?",
       "en": "Which image format supports transparency?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 1: lấy mẫu, biểu diễn giá trị mẫu, biểu diễn âm thanh. Câu 2: khoảng 16,7 triệu. Câu 3: .png.",
      "en": "Answer to question 1: sample, represent the sample values, represent the sound. Question 2: about 16.7 million. Question 3: .png."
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
      "vi": "Bài sau: thực hành sử dụng thiết bị số thông dụng. Về nhà so dung lượng ảnh, ghi âm và làm đề tự luyện.",
      "en": "Next lesson: practice with common digital devices. At home, compare photo and recording sizes and do the practice test."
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
