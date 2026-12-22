/* Bài giảng song ngữ – Bài 3. Một số thiết bị mạng thông dụng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (21/12/2026)
   Khung 6 bước cho Tin học: tình huống thực tế → thực hành chạy mã trên trang → phân tích kết quả, kiểm thử → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ tin12-bai03.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Theo trang: Hub chuyển dữ liệu tới tất cả các cổng, dễ xung đột; Switch ghi nhớ địa chỉ MAC, chỉ chuyển tới cổng của thiết bị đích; Access Point thu phát Wi-Fi; Router nối các mạng, định tuyến, có cổng WAN; Modem chuyển đổi tín hiệu số với tín hiệu đường truyền của nhà mạng. Hai mạng LAN ở xa nhau nối qua Internet cần router và dịch vụ của nhà cung cấp, chỉ Hub hay Switch là không đủ.
   Bài cũ tin12-bai03 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "hienTungPhan": true,
 "ma": "tin12-bai03-moi",
 "tomTat": "../tin-hoc/tin12-bai03.html",
 "tieuDe": {
  "vi": "Bài 3. Một số thiết bị mạng thông dụng (khung Góc Lý Tin)",
  "en": "Lesson 3. Common network devices (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, điện thoại; mạng Wi-Fi có mật khẩu do giáo viên cung cấp; một switch, một router Wi-Fi để quan sát (nếu có).",
     "en": "Computers and phones; a password-protected Wi-Fi network from the teacher; a switch and Wi-Fi router to look at (if available)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên thiết bị và tên nút bấm tiếng Anh, một phần Worksheet 3. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS mô tả sơ đồ mạng gia đình bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English device and button names, part of Worksheet 3. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss describe their home network in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ vựng do tổ chọn theo SGK Tin học 12 Bài 3; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "hub",
     "am": "/hʌb/",
     "nghia": "bộ chia",
     "cau": "A hub sends data to every port."
    },
    {
     "tu": "switch",
     "am": "/swɪtʃ/",
     "nghia": "bộ chuyển mạch",
     "cau": "A switch sends data only to the right port."
    },
    {
     "tu": "access point",
     "am": "/ˈækses ˌpɔɪnt/",
     "nghia": "điểm truy cập không dây",
     "cau": "An access point lets phones join the network by Wi-Fi."
    },
    {
     "tu": "router",
     "am": "/ˈruːtə/",
     "nghia": "bộ định tuyến",
     "cau": "The router connects our school network to the Internet."
    },
    {
     "tu": "modem",
     "am": "/ˈməʊdem/",
     "nghia": "bộ điều chế – giải điều chế",
     "cau": "A fibre modem changes light signals into digital data."
    },
    {
     "tu": "port",
     "am": "/pɔːt/",
     "nghia": "cổng",
     "cau": "This switch has 24 ports."
    },
    {
     "tu": "MAC address",
     "am": "/ˈmæk əˌdres/",
     "nghia": "địa chỉ MAC",
     "cau": "Every network card has a MAC address."
    },
    {
     "tu": "wireless",
     "am": "/ˈwaɪələs/",
     "nghia": "không dây",
     "cau": "Wi-Fi is a wireless network."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chức năng",
       "en": "Describing functions"
      },
      "mau": [
       "A router is used to connect networks.",
       "An access point allows wireless devices to join the network."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Both a hub and a switch connect computers in a LAN.",
       "Unlike a hub, a switch sends data only to the right port."
      ]
     },
     {
      "chucNang": {
       "vi": "Hướng dẫn thao tác",
       "en": "Giving instructions"
      },
      "mau": [
       "Click the Wi-Fi icon, then choose the network.",
       "Enter the password and click Connect."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi đọc tên thiết bị, tên nút (Connect, Settings, Join), kết quả hai chương trình và đèn báo trên thiết bị.",
     "en": "Ss use English when they read device names, button names (Connect, Settings, Join), the output of the two programs and the lights on devices."
    }
   },
   "c4": {
    "content": {
     "vi": "Chức năng của Hub, Switch (địa chỉ MAC), Access Point, Router (cổng WAN, định tuyến), Modem (các loại); kết nối Windows, Android, iOS vào Wi-Fi; lỗi thường gặp.",
     "en": "The functions of a hub, a switch (MAC addresses), an access point, a router (WAN port, routing) and a modem (types); connecting Windows, Android and iOS to Wi-Fi; common mistakes."
    },
    "communication": {
     "vi": "Dùng mẫu câu ở mục b để mô tả, so sánh, hướng dẫn.",
     "en": "Use the frames in b) to describe, compare and give instructions."
    },
    "cognition": {
     "vi": "Nhận biết thiết bị qua đặc điểm; giải thích vì sao Switch nhanh hơn Hub; đề xuất thiết bị cho phòng máy.",
     "en": "Identify devices by their features; explain why a switch is faster than a hub; suggest devices for a computer lab."
    },
    "culture": {
     "vi": "Thiết bị Wi-Fi nhà mạng lắp ở gia đình Việt Nam; an toàn khi dùng Wi-Fi công cộng.",
     "en": "The Wi-Fi box that providers install in Vietnamese homes; staying safe on public Wi-Fi."
    }
   },
   "phieu": {
    "tomTat": [
     "A hub and a switch connect devices in a wired LAN: a hub sends data to every port; a switch sends it only to the port of the receiver, using MAC addresses.",
     "An access point sends and receives Wi-Fi signals so that wireless devices can join the network.",
     "A router connects networks together and finds the way for data packets, for example from a home LAN to the Internet.",
     "A modem changes signals between the computer and the provider's line; home Wi-Fi boxes often combine a modem, router, switch and access point."
    ],
    "viDu": {
     "de": "Computer A sends a frame to computer C on a 4-port device. How many copies are sent by a hub, and by a switch that already knows C's port?",
     "buoc": [
      "Step 1 – A hub copies the frame to every other port: ports 2, 3 and 4.",
      "Step 2 – A switch looks up C's MAC address in its table and finds port 3.",
      "Step 3 – Conclude: the hub sends 3 copies, the switch sends only 1."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which device connects a school LAN to the Internet and finds the way for data packets?",
      "chon": [
       "Hub",
       "Switch",
       "Router",
       "Access point"
      ],
      "dung": 2,
      "dap": "C. A router connects networks and routes packets."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "switch",
        "bộ chuyển mạch"
       ],
       [
        "access point",
        "điểm truy cập không dây"
       ],
       [
        "port",
        "cổng"
       ],
       [
        "wireless",
        "không dây"
       ]
      ],
      "dap": "1 – bộ chuyển mạch; 2 – điểm truy cập không dây; 3 – cổng; 4 – không dây."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "A switch uses MAC addresses.",
        "dung": true
       },
       {
        "en": "A home router usually has many WAN ports.",
        "dung": false
       },
       {
        "en": "Wi-Fi passwords are case-sensitive.",
        "dung": true
       },
       {
        "en": "Being connected to Wi-Fi always means you can reach the Internet.",
        "dung": false
       }
      ],
      "dap": "T – F – T – F."
     },
     {
      "loai": "tinh",
      "de": "A lab has 30 computers. Each switch has 24 ports. One port goes to the router and each link between two switches uses 2 ports. How many switches are needed?",
      "dap": "One switch gives 24 - 1 = 23 ports: not enough. Two switches give 48 - 2 - 1 = 45 ports, so 2 switches are needed."
     },
     {
      "loai": "giaiThich",
      "de": "Explain in English why a switch makes a LAN faster than a hub.",
      "dap": "A switch sends data only to the receiver's port, so there are fewer collisions and different pairs of computers can send data at the same time."
     }
    ],
    "nguon": "SGK Tin học 12 (Tin học ứng dụng), Bài 3; trang tóm tắt Góc Lý Tin."
   },
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được chức năng của Hub, Switch, Access Point, Router, Modem.",
      "en": "States the functions of a hub, switch, access point, router and modem."
     },
     {
      "vi": "Phân biệt được Hub và Switch.",
      "en": "Tells a hub from a switch."
     },
     {
      "vi": "Kết nối được máy tính, điện thoại vào mạng Wi-Fi.",
      "en": "Connects a computer or phone to a Wi-Fi network."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng … is used to … và Unlike …, … đúng ngữ cảnh.",
      "en": "Uses … is used to … and Unlike …, … correctly."
     },
     {
      "vi": "Dùng đúng router, switch, access point, port.",
      "en": "Uses router, switch, access point and port correctly."
     }
    ],
    "exit": [
     {
      "vi": "Switch dựa vào thông tin gì để gửi dữ liệu đến đúng máy?",
      "en": "What information does a switch use to send data to the right computer?"
     },
     {
      "vi": "Kể ba chức năng thường được gộp trong hộp Wi-Fi nhà mạng lắp ở gia đình.",
      "en": "Name three functions usually combined in the Wi-Fi box a provider installs at home."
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
     "vi": "Đặt tình huống mạng khu bàn trọng tài; dự đoán thiết bị nối ra Internet.",
     "en": "Set the officials' desk network problem; predict the device that reaches the Internet."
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
     "vi": "Đọc mục 1, chọn thiết bị cho từng việc; làm mục 2, kết nối điện thoại hoặc máy tính vào Wi-Fi.",
     "en": "Read section 1 and pick a device per job; do section 2 and join a phone or computer to Wi-Fi."
    },
    "noiDung": {
     "vi": "Trang tin-hoc/tin12-bai03.html; mạng Wi-Fi của lớp.",
     "en": "Page tin-hoc/tin12-bai03.html; the class Wi-Fi."
    },
    "sanPham": {
     "vi": "Bảng chọn thiết bị, kết nối thành công.",
     "en": "A device table and a working connection."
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
     "vi": "So sánh cách Hub và Switch chuyển dữ liệu; phân biệt Router và Modem.",
     "en": "Compare how a hub and a switch forward data; tell router from modem."
    },
    "noiDung": {
     "vi": "Hình minh hoạ trên trang.",
     "en": "Diagrams on the page."
    },
    "sanPham": {
     "vi": "Bảng so sánh.",
     "en": "A comparison table."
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
     "vi": "Kiến thức: thiết bị mạng thông dụng",
     "en": "Explain: common network devices"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu chức năng năm thiết bị và đặc điểm nhận biết.",
     "en": "State the five devices' functions and how to recognise them."
    },
    "noiDung": {
     "vi": "Bảng tóm tắt trên trang.",
     "en": "Summary table on the page."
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
     "vi": "Phản biện thiết kế AI dùng switch nối hai mạng ở xa.",
     "en": "Question the AI design linking distant networks with a switch."
    },
    "noiDung": {
     "vi": "Thiết kế của AI, trang tự học.",
     "en": "The AI design and the self-study page."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, thiết kế đúng.",
     "en": "The error named and a correct design."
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
     "vi": "Luyện tập; vẽ sơ đồ mạng cho giải bóng đá; củng cố từ vựng.",
     "en": "Practise; draw a network for the tournament; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, bài vận dụng, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, application, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Sơ đồ mạng, phiếu ra lớp.",
     "en": "A network diagram and exit tickets."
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
    "vi": "Bài 3. Một số thiết bị mạng thông dụng",
    "en": "Lesson 3. Common network devices"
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
      "vi": "Ban tổ chức giải bóng đá trường cần mạng cho khu bàn trọng tài: hai máy tính nhập tỉ số, một camera quay trận đấu, Wi-Fi cho điện thoại ban tổ chức và đường ra Internet để phát trực tiếp → đọc trang tự học, chọn thiết bị cho từng việc, kết nối điện thoại vào Wi-Fi → so sánh Hub và Switch, vai trò Router và Modem → phản biện thiết kế mạng của AI chỉ dùng switch để nối hai mạng ở xa",
      "en": "The school tournament needs a network at the officials' desk: two score-entry computers, a match camera, Wi-Fi for organisers' phones and an Internet link for streaming → read the self-study page, choose a device for each job and join a phone to Wi-Fi → compare Hub and Switch and the roles of Router and Modem → question an AI design that links two distant networks with only a switch"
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
     "Good morning, class. Every live football stream starts with a small box of blinking lights. Today we find out what each network device does and connect our own phones to Wi-Fi.",
     "Chào cả lớp. Mỗi buổi phát trực tiếp bóng đá đều bắt đầu từ một chiếc hộp nhỏ với đèn nhấp nháy. Hôm nay ta tìm hiểu từng thiết bị mạng làm gì và tự kết nối điện thoại vào Wi-Fi."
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
     "hub",
     "/hʌb/",
     "bộ chia"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (21/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng tình huống thực tế → 2 Khám phá bằng hoạt động trên trang tự học (bảng, câu hỏi có gợi ý, hình minh hoạ) → 3 Phân tích kết quả → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Trang thực hành: tin-hoc/tin12-bai03.html (Hub, Switch, Access Point, Router, Modem; các bước kết nối Wi-Fi trên Windows, Android, iOS). Chuẩn bị một mạng Wi-Fi có mật khẩu cho lớp; nếu có thể mang một switch, một router Wi-Fi cũ cho học sinh quan sát cổng. Bài cũ (tin12-bai03) vẫn giữ để so sánh."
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
       "vi": "**Biết được** chức năng của Hub, Switch, Access Point, Router, Modem.",
       "en": "**Know** what a hub, switch, access point, router and modem do."
      },
      {
       "vi": "**Kết nối được** máy tính, điện thoại, máy tính bảng vào mạng Wi-Fi.",
       "en": "**Connect** a computer, phone or tablet to Wi-Fi."
      },
      {
       "vi": "**Giải thích bằng tiếng Việt và tiếng Anh** vì sao Switch hiệu quả hơn Hub.",
       "en": "**Explain in Vietnamese and in English** why a switch beats a hub."
      },
      {
       "vi": "**Đánh giá thiết kế mạng của AI**: phát hiện thiếu router.",
       "en": "**Judge an AI network design**: spot a missing router."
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
         "vi": "Tình huống mạng cho khu bàn trọng tài; dự đoán",
         "en": "The officials' desk network; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc trang tự học, chọn thiết bị, kết nối Wi-Fi",
         "en": "Read the self-study page, choose devices, join Wi-Fi"
        }
       ],
       [
        {
         "vi": "3. Phân tích kết quả",
         "en": "3. Analyse"
        },
        {
         "vi": "So sánh Hub và Switch, Router và Modem",
         "en": "Compare hub and switch, router and modem"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thiết bị mạng song ngữ",
         "en": "Network devices in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa thiết kế của AI",
         "en": "Fix the AI design"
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
        "2.1.NC1a · 2.1.NC1b",
        {
         "vi": "Kết nối thiết bị vào mạng để trao đổi, tương tác qua công nghệ số.",
         "en": "Connect devices to a network to communicate through digital technology."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        "12.D2.MR2",
        {
         "vi": "Hiểu hạ tầng mạng mà các dịch vụ AI trực tuyến cần để hoạt động.",
         "en": "Understand the network infrastructure that online AI services need."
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
         "vi": "hub",
         "en": "hub"
        },
        {
         "vi": "/hʌb/",
         "en": "/hʌb/"
        },
        {
         "vi": "bộ chia",
         "en": "bộ chia"
        }
       ],
       [
        {
         "vi": "switch",
         "en": "switch"
        },
        {
         "vi": "/swɪtʃ/",
         "en": "/swɪtʃ/"
        },
        {
         "vi": "bộ chuyển mạch",
         "en": "bộ chuyển mạch"
        }
       ],
       [
        {
         "vi": "access point",
         "en": "access point"
        },
        {
         "vi": "/ˈækses ˌpɔɪnt/",
         "en": "/ˈækses ˌpɔɪnt/"
        },
        {
         "vi": "điểm truy cập không dây",
         "en": "điểm truy cập không dây"
        }
       ],
       [
        {
         "vi": "router",
         "en": "router"
        },
        {
         "vi": "/ˈruːtə/",
         "en": "/ˈruːtə/"
        },
        {
         "vi": "bộ định tuyến",
         "en": "bộ định tuyến"
        }
       ],
       [
        {
         "vi": "modem",
         "en": "modem"
        },
        {
         "vi": "/ˈməʊdem/",
         "en": "/ˈməʊdem/"
        },
        {
         "vi": "bộ điều chế – giải điều chế",
         "en": "bộ điều chế – giải điều chế"
        }
       ],
       [
        {
         "vi": "port",
         "en": "port"
        },
        {
         "vi": "/pɔːt/",
         "en": "/pɔːt/"
        },
        {
         "vi": "cổng",
         "en": "cổng"
        }
       ],
       [
        {
         "vi": "MAC address",
         "en": "MAC address"
        },
        {
         "vi": "/ˈmæk əˌdres/",
         "en": "/ˈmæk əˌdres/"
        },
        {
         "vi": "địa chỉ MAC",
         "en": "địa chỉ MAC"
        }
       ],
       [
        {
         "vi": "wireless",
         "en": "wireless"
        },
        {
         "vi": "/ˈwaɪələs/",
         "en": "/ˈwaɪələs/"
        },
        {
         "vi": "không dây",
         "en": "không dây"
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
     "hub",
     "/hʌb/",
     "bộ chia"
    ],
    [
     "switch",
     "/swɪtʃ/",
     "bộ chuyển mạch"
    ],
    [
     "access point",
     "/ˈækses ˌpɔɪnt/",
     "điểm truy cập không dây"
    ],
    [
     "router",
     "/ˈruːtə/",
     "bộ định tuyến"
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
    "vi": "Tình huống: mạng cho khu bàn trọng tài",
    "en": "Problem: a network for the officials' desk"
   },
   "khoi": [
    {
     "p": {
      "vi": "Giải bóng đá trường muốn phát trực tiếp trận chung kết. Khu bàn trọng tài có hai máy tính nhập tỉ số và một camera, nối bằng cáp mạng; điện thoại của ban tổ chức cần Wi-Fi; tất cả phải ra được Internet qua đường cáp quang của nhà mạng.",
      "en": "The school tournament wants to stream the final. The officials' desk has two score-entry computers and a camera on network cables; organisers' phones need Wi-Fi; everything must reach the Internet through the provider's fibre line."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc cần làm",
        "en": "Job"
       },
       {
        "vi": "Thiết bị",
        "en": "Device"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nối hai máy tính và camera bằng cáp",
         "en": "Cable the two computers and the camera"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "Phát Wi-Fi cho điện thoại",
         "en": "Wi-Fi for phones"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "Nối mạng của sân ra Internet",
         "en": "Link the pitch network to the Internet"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Each job needs the right device.",
     "Mỗi việc cần đúng thiết bị."
    ]
   ],
   "meo": "Cho học sinh quan sát switch, router Wi-Fi nếu có."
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
      "vi": "Thiết bị nào chuyển tín hiệu trên đường cáp quang của nhà mạng thành tín hiệu số cho mạng của sân?",
      "en": "Which device converts the provider's fibre signal into digital signals for the pitch network?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Hub.",
       "en": "A. Hub."
      },
      {
       "vi": "B. Modem.",
       "en": "B. Modem."
      },
      {
       "vi": "C. Access Point.",
       "en": "C. Access point."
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
       "vi": "Một số thiết bị mạng thông dụng – trang tự học Tin 12 Bài 3",
       "en": "Common network devices – Tin 12 Lesson 3 self-study page"
      },
      "url": "../tin-hoc/tin12-bai03.html",
      "nguon": "Trang tự học Tin của Góc Lý Tin: bài đọc song ngữ, sơ đồ mạng LAN nối Internet, hình Hub và Switch chuyển dữ liệu, các bước kết nối Wi-Fi, xem ngay trên trình duyệt",
      "kiem": "21/12/2026: đối chiếu mục 1 (Hub, Switch, Access Point, Router, Modem, bảng tóm tắt) và mục 2 (các bước kết nối Wi-Fi trên Windows, Android, iOS).",
      "ds": [
       {
        "vi": "Đọc mục 1, điền thiết bị cho ba việc ở bảng khởi động.",
        "en": "Read section 1 and fill in the device for each job in the opening table."
       },
       {
        "vi": "Xem hình Hub và Switch chuyển dữ liệu: dữ liệu từ máy nhập tỉ số tới camera đi qua những cổng nào?",
        "en": "Look at the hub and switch diagram: which ports does data from a score computer to the camera pass through?"
       },
       {
        "vi": "Làm mục 2: kết nối điện thoại hoặc máy tính vào Wi-Fi của lớp, mở một trang web để kiểm tra.",
        "en": "Do section 2: join a phone or computer to the class Wi-Fi and open a web page to check."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Check Connected before you browse.",
     "Kiểm tra Đã kết nối trước khi duyệt web."
    ]
   ],
   "lenh": [
    [
     "Predict, then check on the diagram.",
     "Dự đoán rồi kiểm tra trên hình."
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
    "vi": "Bảng chọn thiết bị của nhóm",
    "en": "Your group's device table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Việc cần làm",
        "en": "Job"
       },
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Lí do",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nối hai máy tính và camera bằng cáp",
         "en": "Cable the computers and camera"
        },
        {
         "vi": "Switch",
         "en": "Switch"
        },
        {
         "vi": "chỉ gửi dữ liệu tới đúng cổng",
         "en": "sends data only to the right port"
        }
       ],
       [
        {
         "vi": "Phát Wi-Fi cho điện thoại",
         "en": "Wi-Fi for phones"
        },
        {
         "vi": "Access Point",
         "en": "Access point"
        },
        {
         "vi": "thu phát sóng Wi-Fi",
         "en": "transmits and receives Wi-Fi"
        }
       ],
       [
        {
         "vi": "Chuyển tín hiệu cáp quang",
         "en": "Convert the fibre signal"
        },
        {
         "vi": "Modem",
         "en": "Modem"
        },
        {
         "vi": "điều chế, giải điều chế",
         "en": "modulates and demodulates"
        }
       ],
       [
        {
         "vi": "Nối mạng sân với Internet",
         "en": "Link to the Internet"
        },
        {
         "vi": "Router",
         "en": "Router"
        },
        {
         "vi": "nối các mạng, định tuyến",
         "en": "connects networks and routes"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A home box often combines all four.",
     "Hộp ở nhà thường gộp cả bốn chức năng."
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
    "vi": "Hub và Switch chuyển dữ liệu khác nhau",
    "en": "How a hub and a switch differ"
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
        "vi": "Hub",
        "en": "Hub"
       },
       {
        "vi": "Switch",
        "en": "Switch"
       }
      ],
      "hang": [
       [
        {
         "vi": "Gửi dữ liệu tới",
         "en": "Sends data to"
        },
        {
         "vi": "tất cả các cổng",
         "en": "every port"
        },
        {
         "vi": "chỉ cổng của thiết bị đích",
         "en": "only the destination port"
        }
       ],
       [
        {
         "vi": "Dựa vào",
         "en": "Uses"
        },
        {
         "vi": "không phân biệt",
         "en": "nothing"
        },
        {
         "vi": "địa chỉ MAC đã ghi nhớ",
         "en": "remembered MAC addresses"
        }
       ],
       [
        {
         "vi": "Khi nhiều máy cùng truyền",
         "en": "When many send at once"
        },
        {
         "vi": "dễ xung đột, mạng chậm",
         "en": "collisions, slow"
        },
        {
         "vi": "nhiều cặp truyền cùng lúc, nhanh hơn",
         "en": "several pairs at once, faster"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: khu bàn trọng tài dùng switch để camera và hai máy tính cùng truyền dữ liệu mà không làm chậm nhau. Router khác modem: router nối các mạng và dẫn đường cho gói dữ liệu; modem chuyển đổi tín hiệu với đường truyền của nhà mạng.",
      "en": "Conclusion: the officials' desk uses a switch so the camera and computers don't slow each other. A router connects networks and routes packets; a modem converts signals for the provider's line."
     }
    }
   ],
   "giang": [
    [
     "A switch knows where each device is.",
     "Switch biết mỗi thiết bị ở đâu."
    ]
   ],
   "meo": "Năng lực số: lựa chọn, kết nối thiết bị số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Năm thiết bị mạng thông dụng",
    "en": "Five common network devices"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hub và Switch nối các thiết bị trong mạng LAN có dây: Hub gửi dữ liệu tới mọi cổng; Switch chỉ gửi tới cổng của thiết bị đích dựa vào địa chỉ MAC.",
       "en": "A hub and a switch connect wired LAN devices: a hub sends to every port; a switch sends only to the destination port using MAC addresses."
      },
      {
       "vi": "Access Point phát sóng Wi-Fi để thiết bị không dây kết nối vào mạng; có thể dùng nhiều AP để mở rộng phạm vi.",
       "en": "An access point broadcasts Wi-Fi for wireless devices; several APs can extend coverage."
      },
      {
       "vi": "Router kết nối các mạng với nhau, định tuyến dữ liệu, nối LAN với Internet; Modem chuyển đổi tín hiệu số của máy tính với tín hiệu trên đường truyền của nhà cung cấp.",
       "en": "A router connects networks, routes data and links a LAN to the Internet; a modem converts between computer signals and the provider's line."
      }
     ]
    }
   ],
   "giang": [
    [
     "Router connects networks; modem converts signals.",
     "Router nối các mạng, modem chuyển đổi tín hiệu."
    ]
   ],
   "lenh": [
    [
     "Say what each device does in English.",
     "Nói chức năng mỗi thiết bị bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "router",
     "/ˈruːtə/",
     "bộ định tuyến"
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
    "vi": "Ví dụ: kết nối Wi-Fi trên Windows",
    "en": "Example: joining Wi-Fi on Windows"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nháy biểu tượng mạng ở góc phải Taskbar, bật Wi-Fi nếu đang tắt.",
       "en": "Click the network icon on the right of the taskbar; turn on Wi-Fi if it's off."
      },
      {
       "vi": "Chọn tên mạng (SSID) của sân, nháy Connect, nhập mật khẩu, nháy Next.",
       "en": "Choose the pitch network (SSID), click Connect, enter the password, click Next."
      },
      {
       "vi": "Thấy Connected dưới tên mạng là thành công; mở trang web để kiểm tra.",
       "en": "Connected under the name means success; open a web page to check."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The lock icon means a password is needed.",
     "Biểu tượng khoá nghĩa là cần mật khẩu."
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
    "vi": "Thiết kế này của AI đúng hay sai?",
    "en": "Is this AI design right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Câu hỏi: nối mạng phòng máy của trường với mạng ở sân vận động cách 5 km để gửi tỉ số về trường? Chatbot đề xuất: Đặt một switch ở trường và một switch ở sân, nối hai switch với nhau là xong, không cần thiết bị khác.",
      "en": "Question: how do I link the school computer lab with the stadium network 5 km away to send scores? The chatbot says: Put a switch at each site and connect them; nothing else is needed."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thiết kế sai ở đâu?",
       "en": "What is wrong with the design?"
      },
      "chon": [
       {
        "vi": "Hai mạng LAN ở xa nhau nối qua Internet phải dùng router (và modem) cùng dịch vụ của nhà cung cấp; chỉ switch là không đủ.",
        "en": "Two distant LANs linked over the Internet need routers (and modems) and a provider's service; switches alone aren't enough."
       },
       {
        "vi": "Đúng, switch nối được mọi khoảng cách.",
        "en": "It's right; switches link any distance."
       },
       {
        "vi": "Phải dùng hub thay switch.",
        "en": "Use hubs instead of switches."
       },
       {
        "vi": "Chỉ cần access point.",
        "en": "Only an access point is needed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đối chiếu mục Router trên trang tự học.",
       "en": "Check the Router part on the self-study page."
      }
     }
    }
   ],
   "giang": [
    [
     "Ask: which device joins two networks?",
     "Hỏi: thiết bị nào nối hai mạng?"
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
       "vi": "Thiết bị có nhiều cổng LAN, ghi nhớ địa chỉ MAC để gửi dữ liệu đúng cổng là gì?",
       "en": "Which device has many LAN ports and uses MAC addresses to send data to the right port?"
      },
      "chon": [
       {
        "vi": "Switch.",
        "en": "Switch."
       },
       {
        "vi": "Hub.",
        "en": "Hub."
       },
       {
        "vi": "Modem.",
        "en": "Modem."
       },
       {
        "vi": "Access Point.",
        "en": "Access point."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hub gửi tới mọi cổng.",
       "en": "A hub sends to every port."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 3 Tin 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Tin 12 Lesson 3 practice test with solutions on Góc Lý Tin."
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
    "vi": "Sơ đồ mạng cho giải bóng đá",
    "en": "A network plan for the tournament"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ sơ đồ mạng khu bàn trọng tài: modem, router, switch, access point, hai máy tính, camera, điện thoại.",
       "en": "Draw the officials' desk network: modem, router, switch, access point, two computers, camera, phones."
      },
      {
       "vi": "Ghi tên tiếng Anh và chức năng của mỗi thiết bị trên sơ đồ.",
       "en": "Label each device in English with its function."
      },
      {
       "vi": "Quan sát hộp mạng ở nhà: đếm cổng LAN, tìm cổng nối dây nhà mạng, cho biết nó gộp những chức năng nào.",
       "en": "Look at your home network box: count the LAN ports, find the provider's line port and say which functions it combines."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: sân rộng, điện thoại ở khán đài xa không bắt được Wi-Fi thì làm thế nào?",
      "en": "Discuss: if phones in the far stand lose Wi-Fi, what can you do?"
     }
    }
   ],
   "giang": [
    [
     "Label every device.",
     "Ghi tên mọi thiết bị."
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
        "hub",
        "bộ chia"
       ],
       [
        "switch",
        "bộ chuyển mạch"
       ],
       [
        "access point",
        "điểm truy cập không dây"
       ],
       [
        "router",
        "bộ định tuyến"
       ],
       [
        "modem",
        "bộ điều chế – giải điều chế"
       ],
       [
        "port",
        "cổng"
       ],
       [
        "MAC address",
        "địa chỉ MAC"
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
       "vi": "Hub khác Switch ở điểm nào?",
       "en": "How does a hub differ from a switch?"
      },
      {
       "vi": "Thiết bị nào phát sóng Wi-Fi?",
       "en": "Which device broadcasts Wi-Fi?"
      },
      {
       "vi": "Muốn nối LAN với Internet cần thiết bị nào?",
       "en": "What devices link a LAN to the Internet?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: Access Point. Câu 3: modem và router, cùng dịch vụ của nhà cung cấp.",
      "en": "Answer to question 2: an access point. Question 3: a modem and a router, with a provider's service."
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
      "vi": "Bài sau: giao thức mạng. Về nhà hoàn thành sơ đồ mạng và làm đề tự luyện.",
      "en": "Next lesson: network protocols. At home, finish the network plan and do the practice test."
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
