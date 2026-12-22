/* Bài giảng song ngữ – Bài 4. Giao thức mạng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai04.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Đã kiểm tra bằng Python: 192.168.1.23 = 11000000 . 10101000 . 00000001 . 00010111. IPv4 32 bit có 2^32 = 4 294 967 296 địa chỉ. Mạng 192.168.1.0/24 đánh địa chỉ máy từ .1 đến .254 (254 địa chỉ). Theo trang: MAC 6 byte, IPv4 4 byte, IPv6 16 byte; web cổng 80, HTTPS 443, FTP 21.
   Bài cũ tin12-bai04 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai04-moi",
 "tomTat": "../tin-hoc/tin12-bai04.html",
 "tieuDe": {
  "vi": "Bài 4. Giao thức mạng (khung Góc Lý Tin)",
  "en": "Lesson 4. Network protocols (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính hoặc điện thoại có Internet; phiếu đổi nhị phân; thẻ gói tin đánh số để mô phỏng.",
     "en": "Computers or phones with Internet; a binary worksheet; numbered packet cards for a simulation."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên giao thức và lệnh tiếng Anh, một phần Worksheet 4. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS giải thích đường đi của gói tin bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English protocol names and commands, part of Worksheet 4. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss explain a packet's journey in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 4; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "protocol",
     "am": "/ˈprəʊtəkɒl/",
     "nghia": "giao thức",
     "cau": "Devices must follow the same protocol to talk."
    },
    {
     "tu": "frame",
     "am": "/freɪm/",
     "nghia": "khung dữ liệu",
     "cau": "Ethernet sends data in frames."
    },
    {
     "tu": "checksum",
     "am": "/ˈtʃeksʌm/",
     "nghia": "mã kiểm tra",
     "cau": "The checksum shows whether the data has errors."
    },
    {
     "tu": "IP address",
     "am": "/ˌaɪ ˈpiː əˌdres/",
     "nghia": "địa chỉ IP",
     "cau": "My computer's IP address is 192.168.1.10."
    },
    {
     "tu": "routing",
     "am": "/ˈruːtɪŋ/",
     "nghia": "định tuyến",
     "cau": "Routing finds the way for packets across the Internet."
    },
    {
     "tu": "packet",
     "am": "/ˈpækɪt/",
     "nghia": "gói dữ liệu",
     "cau": "TCP numbers every packet."
    },
    {
     "tu": "acknowledgement",
     "am": "/əkˈnɒlɪdʒmənt/",
     "nghia": "sự xác nhận",
     "cau": "The receiver sends an acknowledgement when the packets arrive."
    },
    {
     "tu": "domain name",
     "am": "/dəˈmeɪn ˌneɪm/",
     "nghia": "tên miền",
     "cau": "DNS turns a domain name into an IP address."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "A protocol is a set of rules for sending data.",
       "An IP address is a number that identifies a device on a network."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả trình tự",
       "en": "Describing a sequence"
      },
      "mau": [
       "First, TCP splits the data into packets.",
       "Then each router sends the packet to the next router."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích mục đích",
       "en": "Explaining purpose"
      },
      "mau": [
       "Packets are numbered so that the receiver can put them in order.",
       "A checksum is added in order to find errors."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên giao thức (HTTP, TCP, IP, DNS), lệnh ping, ipconfig và kết quả hai chương trình.",
     "en": "Ss use English when they read protocol names (HTTP, TCP, IP, DNS), the ping and ipconfig commands and the output of the two programs."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm, vai trò giao thức mạng qua Ethernet (địa chỉ MAC, khung, mã kiểm tra, xử lí xung đột); các giao thức phổ biến; TCP/IP: IP (địa chỉ IPv4, IPv6, định tuyến), TCP (cổng ứng dụng, chia gói, xác nhận); mở rộng UDP, DNS, ping.",
     "en": "The concept and role of network protocols through Ethernet (MAC address, frames, checksum, collision handling); common protocols; TCP/IP: IP (IPv4, IPv6 addresses, routing), TCP (ports, packets, acknowledgements); extensions: UDP, DNS, ping."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để định nghĩa, mô tả trình tự, giải thích mục đích.",
     "en": "Use the frames in b) to define, describe sequences and explain purpose."
    },
    "cognition": {
     "vi": "Đổi địa chỉ IP thập phân – nhị phân; so sánh MAC và IP, TCP và UDP; lập luận vì sao TCP tin cậy.",
     "en": "Convert IP addresses between decimal and binary; compare MAC and IP, TCP and UDP; reason why TCP is reliable."
    },
    "culture": {
     "vi": "Tên miền quốc gia .vn do VNNIC quản lí; quy tắc giao tiếp lịch sự giữa người với người giống giao thức.",
     "en": "The .vn country domain is managed by VNNIC; polite rules between people are like protocols."
    }
   },
   "phieu": {
    "tomTat": [
     "A network protocol is a set of rules for how devices communicate to send data accurately, reliably and efficiently.",
     "Ethernet uses MAC addresses, frames of fixed length, a checksum to find errors, and checks that the line is free before sending.",
     "IP gives each device an IP address (IPv4: 4 bytes, IPv6: 16 bytes) and routes data from sender to receiver through routers.",
     "TCP adds an application port to each packet, splits data into numbered packets, and uses acknowledgements to resend lost or damaged packets."
    ],
    "viDu": {
     "de": "Convert the IPv4 address 192.168.13.210 to binary.",
     "buoc": [
      "Step 1 – Treat each number as one byte (8 bits).",
      "Step 2 – Convert: 192 = 11000000, 168 = 10101000, 13 = 00001101, 210 = 11010010.",
      "Step 3 – Write the result: 11000000 10101000 00001101 11010010."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which protocol turns a domain name into an IP address?",
      "chon": [
       "FTP",
       "DNS",
       "SMTP",
       "SSH"
      ],
      "dung": 1,
      "dap": "B. DNS (Domain Name System)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "protocol",
        "giao thức"
       ],
       [
        "packet",
        "gói dữ liệu"
       ],
       [
        "routing",
        "định tuyến"
       ],
       [
        "checksum",
        "mã kiểm tra"
       ]
      ],
      "dap": "1 – giao thức; 2 – gói dữ liệu; 3 – định tuyến; 4 – mã kiểm tra."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A MAC address is 6 bytes long.",
        "dung": true
       },
       {
        "en": "192.168.1.300 is a valid IPv4 address.",
        "dung": false
       },
       {
        "en": "TCP numbers packets so they can be put back in order.",
        "dung": true
       },
       {
        "en": "UDP resends lost packets.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "Convert 10000011 11010110 00010111 00010000 to decimal.",
      "dap": "128+2+1 = 131; 128+64+16+4+2 = 214; 16+4+2+1 = 23; 16. Answer: 131.214.23.16."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why TCP is called a reliable protocol.",
      "dap": "TCP numbers the packets so the receiver can reassemble them in order, and it uses acknowledgements so that lost or damaged packets are sent again."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 4; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm và vai trò của giao thức mạng qua ví dụ Ethernet.",
      "en": "States the concept and role of protocols using Ethernet."
     },
     {
      "vi": "Nêu được nội dung, ý nghĩa của giao thức IP và TCP.",
      "en": "States the content and meaning of IP and TCP."
     },
     {
      "vi": "Đổi đúng địa chỉ IPv4 giữa thập phân và nhị phân.",
      "en": "Converts IPv4 addresses correctly between decimal and binary."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng First, … Then, … và so that / in order to đúng ngữ cảnh.",
      "en": "Uses First, … Then, … and so that / in order to correctly."
     },
     {
      "vi": "Dùng đúng protocol, packet, routing, acknowledgement.",
      "en": "Uses protocol, packet, routing and acknowledgement correctly."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai nội dung chính của giao thức IP.",
      "en": "State the two main parts of the IP protocol."
     },
     {
      "vi": "Đổi 10.0.0.255 sang nhị phân.",
      "en": "Convert 10.0.0.255 to binary."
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
     "vi": "Đặt tình huống gửi tỉ số và xem trực tiếp cùng lúc; dự đoán điều gì đưa dữ liệu tới đúng ứng dụng.",
     "en": "Set the sending-while-streaming problem; predict what delivers data to the right app."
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
     "vi": "Đọc mục 1, 2; đổi 192.168.1.23 sang nhị phân; mô phỏng chia gói, đánh số, gửi qua router bằng thẻ.",
     "en": "Read sections 1 and 2; convert 192.168.1.23 to binary; simulate splitting, numbering and routing with cards."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai04.html; phiếu, thẻ gói tin.",
     "en": "Page tin-hoc/tin12-bai04.html; worksheet, packet cards."
    },
    "sanPham": {
     "vi": "Kết quả đổi, bảng mô phỏng.",
     "en": "Conversion and a simulation table."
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
     "vi": "So sánh địa chỉ MAC, địa chỉ IP, cổng ứng dụng.",
     "en": "Compare MAC address, IP address and port."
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
     "vi": "Kiến thức: giao thức mạng và bộ giao thức TCP/IP",
     "en": "Explain: network protocols and TCP/IP"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm giao thức, nội dung IP, TCP, bảng giao thức phổ biến.",
     "en": "State the protocol concept, IP and TCP contents and common protocols."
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
     "vi": "Phản biện câu AI nói không cần cổng ứng dụng.",
     "en": "Question the AI saying ports aren't needed."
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
     "vi": "Luyện tập; tra địa chỉ IP, MAC của máy mình; củng cố từ vựng.",
     "en": "Practise; look up your device's IP and MAC; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Bảng tra cứu, phiếu ra lớp.",
     "en": "A lookup table and exit tickets."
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
    "vi": "Chủ đề 2. Mạng máy tính và Internet",
    "en": "Topic 2. Computer networks and the Internet"
   },
   "tieu": {
    "vi": "Bài 4. Giao thức mạng",
    "en": "Lesson 4. Network protocols"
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
      "vi": "Máy nhập tỉ số ở sân (địa chỉ 192.168.1.23) gửi tệp kết quả về máy chủ của trường, cùng lúc điện thoại xem trực tiếp trận đấu → đọc trang tự học về Ethernet, IP, TCP; đổi địa chỉ IP sang nhị phân; theo dõi gói dữ liệu qua router → rút ra vai trò của địa chỉ MAC, địa chỉ IP, cổng ứng dụng → phản biện câu trả lời của AI cho rằng IP đã đưa dữ liệu tới đúng ứng dụng nên không cần cổng",
      "en": "The pitch score computer (address 192.168.1.23) sends a results file to the school server while phones stream the match → read the self-study page on Ethernet, IP and TCP; convert the IP address to binary; follow packets through routers → work out the roles of MAC address, IP address and port → question an AI that says IP already delivers to the right application so ports aren't needed"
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
     "Good morning, class. A score sent from the pitch reaches the school server in under a second, even though it crosses many networks. Today we learn the rules that make that possible: network protocols.",
     "Chào cả lớp. Tỉ số gửi từ sân tới máy chủ của trường chưa đầy một giây dù đi qua nhiều mạng. Hôm nay ta học những quy tắc làm được điều đó: giao thức mạng."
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
     "protocol",
     "/ˈprəʊtəkɒl/",
     "giao thức"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang tự học: tin-hoc/tin12-bai04.html (giao thức mạng, Ethernet, bảng giao thức phổ biến, IP: địa chỉ, định tuyến; TCP: cổng, chia gói, xác nhận; mở rộng UDP). Bài không có thực hành mã; có bài đổi địa chỉ IPv4 sang nhị phân. Bài cũ (tin12-bai04) vẫn giữ để so sánh."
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
       "vi": "**Biết** giao thức mạng là gì, nêu vai trò của giao thức qua ví dụ Ethernet.",
       "en": "**Know** what a network protocol is and its role, using Ethernet as an example."
      },
      {
       "vi": "**Biết** nội dung, ý nghĩa của bộ giao thức TCP/IP: địa chỉ IP, định tuyến, cổng ứng dụng, chia gói, xác nhận.",
       "en": "**Know** the content and purpose of TCP/IP: IP addresses, routing, ports, packets and acknowledgement."
      },
      {
       "vi": "**Đổi** địa chỉ IPv4 sang nhị phân, giải thích bằng tiếng Việt và tiếng Anh.",
       "en": "**Convert** an IPv4 address to binary and explain in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá câu trả lời của AI**: phát hiện nhầm vai trò IP và TCP.",
       "en": "**Judge an AI answer**: spot confused IP and TCP roles."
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
         "vi": "Tình huống gửi tỉ số và xem trực tiếp; dự đoán",
         "en": "Sending scores while streaming; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, đổi IP sang nhị phân, theo dõi gói",
         "en": "Read the page, convert the IP, follow packets"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh MAC, IP, cổng",
         "en": "Compare MAC, IP and port"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Giao thức, TCP/IP song ngữ",
         "en": "Protocols and TCP/IP in two languages"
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
        "2.2.NC1a",
        {
         "vi": "Hiểu cách dữ liệu được chia sẻ, truyền đi qua mạng.",
         "en": "Understand how data is shared and sent over a network."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.D2.MR2",
        {
         "vi": "Biết dữ liệu của em đến công cụ AI trực tuyến nhờ giao thức TCP/IP, HTTPS.",
         "en": "Know that your data reaches online AI tools through TCP/IP and HTTPS."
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
         "vi": "protocol",
         "en": "protocol"
        },
        {
         "vi": "/ˈprəʊtəkɒl/",
         "en": "/ˈprəʊtəkɒl/"
        },
        {
         "vi": "giao thức",
         "en": "giao thức"
        }
       ],
       [
        {
         "vi": "frame",
         "en": "frame"
        },
        {
         "vi": "/freɪm/",
         "en": "/freɪm/"
        },
        {
         "vi": "khung dữ liệu",
         "en": "khung dữ liệu"
        }
       ],
       [
        {
         "vi": "checksum",
         "en": "checksum"
        },
        {
         "vi": "/ˈtʃeksʌm/",
         "en": "/ˈtʃeksʌm/"
        },
        {
         "vi": "mã kiểm tra",
         "en": "mã kiểm tra"
        }
       ],
       [
        {
         "vi": "IP address",
         "en": "IP address"
        },
        {
         "vi": "/ˌaɪ ˈpiː əˌdres/",
         "en": "/ˌaɪ ˈpiː əˌdres/"
        },
        {
         "vi": "địa chỉ IP",
         "en": "địa chỉ IP"
        }
       ],
       [
        {
         "vi": "routing",
         "en": "routing"
        },
        {
         "vi": "/ˈruːtɪŋ/",
         "en": "/ˈruːtɪŋ/"
        },
        {
         "vi": "định tuyến",
         "en": "định tuyến"
        }
       ],
       [
        {
         "vi": "packet",
         "en": "packet"
        },
        {
         "vi": "/ˈpækɪt/",
         "en": "/ˈpækɪt/"
        },
        {
         "vi": "gói dữ liệu",
         "en": "gói dữ liệu"
        }
       ],
       [
        {
         "vi": "acknowledgement",
         "en": "acknowledgement"
        },
        {
         "vi": "/əkˈnɒlɪdʒmənt/",
         "en": "/əkˈnɒlɪdʒmənt/"
        },
        {
         "vi": "sự xác nhận",
         "en": "sự xác nhận"
        }
       ],
       [
        {
         "vi": "domain name",
         "en": "domain name"
        },
        {
         "vi": "/dəˈmeɪn ˌneɪm/",
         "en": "/dəˈmeɪn ˌneɪm/"
        },
        {
         "vi": "tên miền",
         "en": "tên miền"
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
     "protocol",
     "/ˈprəʊtəkɒl/",
     "giao thức"
    ],
    [
     "frame",
     "/freɪm/",
     "khung dữ liệu"
    ],
    [
     "checksum",
     "/ˈtʃeksʌm/",
     "mã kiểm tra"
    ],
    [
     "IP address",
     "/ˌaɪ ˈpiː əˌdres/",
     "địa chỉ IP"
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
    "vi": "Tình huống: gửi tỉ số và xem trực tiếp",
    "en": "Problem: sending scores while streaming"
   },
   "khoi": [
    {
     "p": {
      "vi": "Máy nhập tỉ số ở sân có địa chỉ 192.168.1.23 gửi tệp kết quả về máy chủ của trường. Cùng lúc, trên máy đó còn mở trình duyệt xem trực tiếp và ứng dụng nhắn tin. Dữ liệu đi qua nhiều router trên Internet mà không lạc đường, không nhầm ứng dụng.",
      "en": "The pitch score computer at 192.168.1.23 sends a results file to the school server. At the same time it runs a browser streaming the match and a chat app. Data crosses many routers without getting lost or reaching the wrong app."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao máy của nhiều hãng, nhiều hệ điều hành vẫn hiểu nhau?",
       "en": "Why can devices from different makers and systems understand each other?"
      },
      "chon": [
       {
        "vi": "Vì cùng tuân theo giao thức mạng chung.",
        "en": "They follow shared network protocols."
       },
       {
        "vi": "Vì cùng một hãng sản xuất.",
        "en": "They're from one maker."
       },
       {
        "vi": "Vì cùng dùng một màn hình.",
        "en": "They share a screen."
       },
       {
        "vi": "Vì có cùng mật khẩu.",
        "en": "They share a password."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giống hai người phải dùng chung ngôn ngữ và phép tắc khi nói chuyện.",
       "en": "Like two people sharing a language and manners."
      }
     }
    }
   ],
   "giang": [
    [
     "Networks need shared rules.",
     "Mạng cần quy tắc chung."
    ]
   ],
   "meo": "Phát thẻ gói tin."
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
      "vi": "Dữ liệu đã tới đúng máy 192.168.1.23. Điều gì giúp nó tới đúng trình duyệt chứ không vào ứng dụng nhắn tin?",
      "en": "Data has reached 192.168.1.23. What makes it go to the browser rather than the chat app?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Địa chỉ MAC.",
       "en": "A. The MAC address."
      },
      {
       "vi": "B. Cổng ứng dụng (port) theo giao thức TCP.",
       "en": "B. The application port in TCP."
      },
      {
       "vi": "C. Tên của máy tính.",
       "en": "C. The computer's name."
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
    "vi": "Đọc và tính theo trang tự học",
    "en": "Read and work with the self-study page"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Giao thức mạng – trang tự học Tin 12 Bài 4",
       "en": "Network protocols – Tin 12 Lesson 4 self-study page"
      },
      "url": "../tin-hoc/tin12-bai04.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, hình khung Ethernet, định tuyến qua router, TCP chia gói và cổng ứng dụng, câu hỏi có đáp án ẩn, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (Ethernet, bảng giao thức), mục 2a (địa chỉ IP, định tuyến), mục 2b (TCP: cổng, chia gói, xác nhận), mở rộng UDP.",
      "ds": [
       {
        "vi": "Đọc mục 1: ghi năm quy định chính của Ethernet và tác dụng của mỗi quy định.",
        "en": "Read section 1: note Ethernet's five main rules and what each does."
       },
       {
        "vi": "Đọc mục 2a, đổi 192.168.1.23 sang nhị phân theo mẫu 192.168.1.10.",
        "en": "Read 2a and convert 192.168.1.23 to binary following the 192.168.1.10 example."
       },
       {
        "vi": "Đọc mục 2b, mô phỏng: chia tệp tỉ số thành 4 gói đánh số, xáo trộn, chuyển qua ba bạn làm router, bạn nhận ráp lại theo số.",
        "en": "Read 2b and simulate: split the score file into 4 numbered packets, shuffle, pass via three “routers”, and reassemble by number."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Numbers let packets arrive out of order and still fit.",
     "Đánh số giúp gói tới lộn xộn vẫn ráp đúng."
    ]
   ],
   "lenh": [
    [
     "Check each byte: eight bits.",
     "Kiểm tra mỗi byte: tám bit."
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
    "vi": "Kết quả của nhóm",
    "en": "Your group's results"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần",
        "en": "Part"
       },
       {
        "vi": "Thập phân",
        "en": "Decimal"
       },
       {
        "vi": "Nhị phân",
        "en": "Binary"
       }
      ],
      "hang": [
       [
        {
         "vi": "Byte 1",
         "en": "Byte 1"
        },
        {
         "vi": "192",
         "en": "192"
        },
        {
         "vi": "11000000",
         "en": "11000000"
        }
       ],
       [
        {
         "vi": "Byte 2",
         "en": "Byte 2"
        },
        {
         "vi": "168",
         "en": "168"
        },
        {
         "vi": "10101000",
         "en": "10101000"
        }
       ],
       [
        {
         "vi": "Byte 3",
         "en": "Byte 3"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "00000001",
         "en": "00000001"
        }
       ],
       [
        {
         "vi": "Byte 4",
         "en": "Byte 4"
        },
        {
         "vi": "23",
         "en": "23"
        },
        {
         "vi": "00010111",
         "en": "00010111"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mô phỏng: các gói tới theo thứ tự 3, 1, 4, 2 nhưng ráp lại đúng nhờ số thứ tự; gói nào thất lạc thì người nhận báo để gửi lại.",
      "en": "Simulation: packets arrived as 3, 1, 4, 2 but were reassembled by number; a lost packet is reported and resent."
     }
    }
   ],
   "giang": [
    [
     "Four bytes, thirty-two bits.",
     "Bốn byte, ba mươi hai bit."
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
    "vi": "MAC, IP và cổng ứng dụng",
    "en": "MAC, IP and port"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Địa chỉ MAC",
        "en": "MAC address"
       },
       {
        "vi": "Địa chỉ IP",
        "en": "IP address"
       },
       {
        "vi": "Cổng (port)",
        "en": "Port"
       }
      ],
      "hang": [
       [
        {
         "vi": "Độ dài",
         "en": "Length"
        },
        {
         "vi": "6 byte",
         "en": "6 bytes"
        },
        {
         "vi": "IPv4 4 byte, IPv6 16 byte",
         "en": "IPv4 4 bytes, IPv6 16 bytes"
        },
        {
         "vi": "một số hiệu",
         "en": "a number"
        }
       ],
       [
        {
         "vi": "Gắn với",
         "en": "Belongs to"
        },
        {
         "vi": "card mạng, không đổi",
         "en": "the network card, fixed"
        },
        {
         "vi": "thiết bị, có thể gán lại",
         "en": "the device, can change"
        },
        {
         "vi": "ứng dụng",
         "en": "the application"
        }
       ],
       [
        {
         "vi": "Dùng để",
         "en": "Used to"
        },
        {
         "vi": "truyền trong mạng cục bộ",
         "en": "deliver within a LAN"
        },
        {
         "vi": "tìm đường trên Internet",
         "en": "route across the Internet"
        },
        {
         "vi": "tới đúng ứng dụng",
         "en": "reach the right app"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "IP đưa gói tới đúng máy qua các router (mỗi router tra bảng định tuyến); TCP đưa dữ liệu tới đúng ứng dụng, đủ và đúng thứ tự.",
      "en": "IP takes packets to the right computer via routers (each checks its routing table); TCP delivers to the right app, complete and in order."
     }
    }
   ],
   "giang": [
    [
     "IP finds the computer; TCP finds the app.",
     "IP tìm máy, TCP tìm ứng dụng."
    ]
   ],
   "meo": "Năng lực số: hiểu nguyên lí truyền dữ liệu trên Internet."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Giao thức mạng và TCP/IP",
    "en": "Network protocols and TCP/IP"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Giao thức mạng là tập hợp các quy định về cách thức giao tiếp để truyền dữ liệu giữa các đối tượng tham gia mạng, đảm bảo gửi và nhận chính xác, tin cậy, hiệu quả. Ví dụ Ethernet trong mạng LAN: địa chỉ MAC, khung dữ liệu, mã kiểm tra, xử lí xung đột.",
       "en": "A network protocol is a set of rules for communicating data between network participants accurately, reliably and efficiently. Example: Ethernet in a LAN: MAC addresses, frames, check codes, collision handling."
      },
      {
       "vi": "Giao thức IP: thiết lập địa chỉ IP cho thiết bị và định tuyến để dữ liệu đi từ nơi gửi tới nơi nhận.",
       "en": "IP: assigns IP addresses and routes data from sender to receiver."
      },
      {
       "vi": "Giao thức TCP: gán cổng ứng dụng vào gói, chia dữ liệu thành gói đánh số thứ tự, xác nhận và gửi lại gói lỗi hoặc thất lạc.",
       "en": "TCP: adds the application port, splits data into numbered packets, acknowledges and resends faulty or lost ones."
      }
     ]
    }
   ],
   "giang": [
    [
     "Protocols are the rules of the network game.",
     "Giao thức là luật chơi của mạng."
    ]
   ],
   "lenh": [
    [
     "Say IP address, routing and port in English.",
     "Nói địa chỉ IP, định tuyến, cổng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "protocol",
     "/ˈprəʊtəkɒl/",
     "giao thức"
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
    "vi": "Ví dụ: các giao thức trong một ngày thi đấu",
    "en": "Example: protocols on match day"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc",
        "en": "Task"
       },
       {
        "vi": "Giao thức",
        "en": "Protocol"
       }
      ],
      "hang": [
       [
        {
         "vi": "Mở trang kết quả giải đấu an toàn",
         "en": "Open the results page securely"
        },
        {
         "vi": "HTTPS (cổng 443)",
         "en": "HTTPS (port 443)"
        }
       ],
       [
        {
         "vi": "Tải tệp tỉ số lên máy chủ",
         "en": "Upload the score file"
        },
        {
         "vi": "FTP (cổng 21)",
         "en": "FTP (port 21)"
        }
       ],
       [
        {
         "vi": "Gửi thư báo kết quả cho các lớp",
         "en": "Email results to classes"
        },
        {
         "vi": "SMTP",
         "en": "SMTP"
        }
       ],
       [
        {
         "vi": "Đổi tên miền trang giải thành địa chỉ IP",
         "en": "Turn the site name into an IP address"
        },
        {
         "vi": "DNS",
         "en": "DNS"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each job has its protocol.",
     "Mỗi việc có giao thức riêng."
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
      "vi": "Câu hỏi: máy nhập tỉ số vừa mở trình duyệt vừa mở ứng dụng nhắn tin, làm sao dữ liệu không bị lẫn? Chatbot trả lời: Địa chỉ IP đã chỉ rõ ứng dụng nhận, nên dữ liệu tự vào đúng ứng dụng. TCP chỉ dùng để tăng tốc, không liên quan.",
      "en": "Question: the score computer runs a browser and a chat app; how doesn't the data get mixed up? The chatbot says: The IP address already names the receiving app, so data goes to the right one. TCP is only for speed and doesn't matter here."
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
        "vi": "IP chỉ đưa dữ liệu tới đúng máy; TCP gắn cổng ứng dụng vào gói để dữ liệu tới đúng ứng dụng, đủ và đúng thứ tự.",
        "en": "IP only reaches the right computer; TCP adds the application port so data reaches the right app, complete and in order."
       },
       {
        "vi": "Đúng, IP chỉ rõ ứng dụng.",
        "en": "It's right; IP names the app."
       },
       {
        "vi": "Sai vì phải dùng địa chỉ MAC.",
        "en": "Wrong because MAC must be used."
       },
       {
        "vi": "Sai vì một máy chỉ chạy một ứng dụng mạng.",
        "en": "Wrong because a computer runs one network app."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục 2b, giao thức TCP, trên trang tự học.",
       "en": "Check section 2b, TCP, on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Separate the jobs of IP and TCP.",
     "Tách rõ việc của IP và TCP."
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
       "vi": "Địa chỉ IPv4 dài bao nhiêu byte?",
       "en": "How many bytes is an IPv4 address?"
      },
      "chon": [
       {
        "vi": "4 byte.",
        "en": "4 bytes."
       },
       {
        "vi": "6 byte.",
        "en": "6 bytes."
       },
       {
        "vi": "16 byte.",
        "en": "16 bytes."
       },
       {
        "vi": "8 byte.",
        "en": "8 bytes."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "MAC dài 6 byte, IPv6 dài 16 byte.",
       "en": "MAC is 6 bytes, IPv6 is 16 bytes."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 4 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 4 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tra địa chỉ của thiết bị em dùng",
    "en": "Find your device's addresses"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Trên điện thoại hoặc máy tính, mở phần thông tin Wi-Fi, ghi địa chỉ IP và địa chỉ MAC (có thể ghi là địa chỉ Wi-Fi).",
       "en": "On your phone or computer, open the Wi-Fi details and note the IP and MAC address (MAC may be called the Wi-Fi address)."
      },
      {
       "vi": "Đổi địa chỉ IP sang nhị phân, cho biết phần mạng nếu mặt nạ là 255.255.255.0.",
       "en": "Convert the IP to binary and give the network part for mask 255.255.255.0."
      },
      {
       "vi": "Viết ba câu tiếng Anh giải thích việc của IP và TCP khi em xem trực tiếp một trận đấu.",
       "en": "Write three English sentences on what IP and TCP do while you stream a match."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao thế giới cần chuyển dần sang IPv6?",
      "en": "Discuss: why does the world need to move to IPv6?"
     }
    }
   ],
   "giang": [
    [
     "Your device has more than one address.",
     "Thiết bị của em có nhiều hơn một địa chỉ."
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
        "protocol",
        "giao thức"
       ],
       [
        "frame",
        "khung dữ liệu"
       ],
       [
        "checksum",
        "mã kiểm tra"
       ],
       [
        "IP address",
        "địa chỉ IP"
       ],
       [
        "routing",
        "định tuyến"
       ],
       [
        "packet",
        "gói dữ liệu"
       ],
       [
        "acknowledgement",
        "sự xác nhận"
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
       "vi": "Giao thức mạng là gì?",
       "en": "What is a network protocol?"
      },
      {
       "vi": "Giao thức IP gồm hai nội dung chính nào?",
       "en": "What are IP's two main parts?"
      },
      {
       "vi": "Đổi 23 sang 8 bit nhị phân.",
       "en": "Write 23 as 8 binary bits."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: địa chỉ IP và định tuyến. Câu 3: 00010111.",
      "en": "Answer to question 2: IP addresses and routing. Question 3: 00010111."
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
      "vi": "Bài sau: thực hành chia sẻ tài nguyên trên mạng. Về nhà tra địa chỉ thiết bị và làm đề tự luyện.",
      "en": "Next lesson: sharing resources on a network. At home, look up your device's addresses and do the practice test."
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
