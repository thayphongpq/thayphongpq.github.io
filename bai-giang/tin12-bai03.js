/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 3. Một số thiết bị mạng thông dụng · 2 tiết (90 phút), khớp PPCT (2LT) · Chủ đề 2
   Nguồn: trang tóm tắt tin-hoc/tin12-bai03.html (theo SGK Tin học 12 KNTT); PPCT Tin học 12 của tổ (năng lực số 2.1.NC1a, 2.1.NC1b;
   AI 12.D2.MR2). Chưa đối chiếu với tệp PowerPoint Bài 3 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: cột "Em sẽ làm gì?" ở slide 3 là tôi diễn giải theo nội dung bài (chưa có lời mô tả mã 12.D2.MR2);
   tên mục cài đặt Wi-Fi trên Android khác nhau tuỳ hãng; đèn báo PON/LOS ở slide 16 là thông tin mở rộng.
   Hai chương trình Python tự viết, chỉ để minh hoạ: Hub và Switch chuyển khung dữ liệu (Switch học bảng địa chỉ MAC);
   tính số switch cần cho một phòng máy (giả định các switch nối nối tiếp, mỗi đường nối giữa hai switch tốn 2 cổng).
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai03/. */
window.BAI_GIANG = {
  ma: "tin12-bai03",
  tieuDe: { vi: "Bài 3. Một số thiết bị mạng thông dụng", en: "Lesson 3. Common network devices" },
  tomTat: "../tin-hoc/tin12-bai03.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút)",
    thietBi: {
      gv: [
        { vi: "Máy tính có Internet, ti vi (hoặc máy chiếu); một switch, một router Wi-Fi (hoặc ảnh chụp) để HS quan sát; mạng Wi-Fi thực hành có mật khẩu; bài giảng song ngữ này.", en: "A computer with Internet, TV (or projector); a switch and a Wi-Fi router (or photos) for Ss to look at; a practice Wi-Fi network with a password; this bilingual slideshow." },
        { vi: "Phiếu từ vựng và Worksheet 3 (Phụ lục 2, 3).", en: "The vocabulary handout and Worksheet 3 (Appendices 2 and 3)." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi.", en: "Informatics 12 textbook (Applied Informatics), notebook." },
        { vi: "Điện thoại hoặc máy tính bảng (nếu nhà trường cho phép) để thực hành kết nối Wi-Fi.", en: "A phone or tablet (if the school allows) to practise connecting to Wi-Fi." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 2: dùng bảng từ vựng (slide 4), lời giảng song ngữ, tên thiết bị và tên nút bấm tiếng Anh, một phần Worksheet 3. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ. Lớp khá: Mức 3 – HS mô tả sơ đồ mạng gia đình bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.", en: "Level 2: the vocabulary list (slide 4), bilingual teacher talk, English device and button names, part of Worksheet 3. New classes: Level 1 – only the word list. Stronger classes: Level 3 – Ss describe their home network in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 3; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "hub", am: "/hʌb/", nghia: "bộ chia", cau: "A hub sends data to every port." },
        { tu: "switch", am: "/swɪtʃ/", nghia: "bộ chuyển mạch", cau: "A switch sends data only to the right port." },
        { tu: "access point", am: "/ˈækses ˌpɔɪnt/", nghia: "điểm truy cập không dây", cau: "An access point lets phones join the network by Wi-Fi." },
        { tu: "router", am: "/ˈruːtə/", nghia: "bộ định tuyến", cau: "The router connects our school network to the Internet." },
        { tu: "modem", am: "/ˈməʊdem/", nghia: "bộ điều chế – giải điều chế", cau: "A fibre modem changes light signals into digital data." },
        { tu: "port", am: "/pɔːt/", nghia: "cổng", cau: "This switch has 24 ports." },
        { tu: "MAC address", am: "/ˈmæk əˌdres/", nghia: "địa chỉ MAC", cau: "Every network card has a MAC address." },
        { tu: "wireless", am: "/ˈwaɪələs/", nghia: "không dây", cau: "Wi-Fi is a wireless network." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Mô tả chức năng", en: "Describing functions" }, mau: ["A router is used to connect networks.", "An access point allows wireless devices to join the network."] },
          { chucNang: { vi: "So sánh", en: "Comparing" }, mau: ["Both a hub and a switch connect computers in a LAN.", "Unlike a hub, a switch sends data only to the right port."] },
          { chucNang: { vi: "Hướng dẫn thao tác", en: "Giving instructions" }, mau: ["Click the Wi-Fi icon, then choose the network.", "Enter the password and click Connect."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc tên thiết bị, tên nút (Connect, Settings, Join), kết quả hai chương trình và đèn báo trên thiết bị.", en: "Ss use English when they read device names, button names (Connect, Settings, Join), the output of the two programs and the lights on devices." }
      },
      c4: {
        content: { vi: "Chức năng của Hub, Switch (địa chỉ MAC), Access Point, Router (cổng WAN, định tuyến), Modem (các loại); kết nối Windows, Android, iOS vào Wi-Fi; lỗi thường gặp.", en: "The functions of a hub, a switch (MAC addresses), an access point, a router (WAN port, routing) and a modem (types); connecting Windows, Android and iOS to Wi-Fi; common mistakes." },
        communication: { vi: "Dùng mẫu câu ở mục b để mô tả, so sánh, hướng dẫn.", en: "Use the frames in b) to describe, compare and give instructions." },
        cognition: { vi: "Nhận biết thiết bị qua đặc điểm; giải thích vì sao Switch nhanh hơn Hub; đề xuất thiết bị cho phòng máy.", en: "Identify devices by their features; explain why a switch is faster than a hub; suggest devices for a computer lab." },
        culture: { vi: "Thiết bị Wi-Fi nhà mạng lắp ở gia đình Việt Nam; an toàn khi dùng Wi-Fi công cộng.", en: "The Wi-Fi box that providers install in Vietnamese homes; staying safe on public Wi-Fi." }
      },
      phieu: {
        tomTat: [
          "A hub and a switch connect devices in a wired LAN: a hub sends data to every port; a switch sends it only to the port of the receiver, using MAC addresses.",
          "An access point sends and receives Wi-Fi signals so that wireless devices can join the network.",
          "A router connects networks together and finds the way for data packets, for example from a home LAN to the Internet.",
          "A modem changes signals between the computer and the provider's line; home Wi-Fi boxes often combine a modem, router, switch and access point."
        ],
        viDu: {
          de: "Computer A sends a frame to computer C on a 4-port device. How many copies are sent by a hub, and by a switch that already knows C's port?",
          buoc: [
            "Step 1 – A hub copies the frame to every other port: ports 2, 3 and 4.",
            "Step 2 – A switch looks up C's MAC address in its table and finds port 3.",
            "Step 3 – Conclude: the hub sends 3 copies, the switch sends only 1."
          ]
        },
        cau: [
          { loai: "chon", de: "Which device connects a school LAN to the Internet and finds the way for data packets?", chon: ["Hub", "Switch", "Router", "Access point"], dung: 2, dap: "C. A router connects networks and routes packets." },
          { loai: "ghep", de: "Match each word with its meaning.", cap: [["switch", "bộ chuyển mạch"], ["access point", "điểm truy cập không dây"], ["port", "cổng"], ["wireless", "không dây"]], dap: "1 – bộ chuyển mạch; 2 – điểm truy cập không dây; 3 – cổng; 4 – không dây." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "A switch uses MAC addresses.", dung: true }, { en: "A home router usually has many WAN ports.", dung: false }, { en: "Wi-Fi passwords are case-sensitive.", dung: true }, { en: "Being connected to Wi-Fi always means you can reach the Internet.", dung: false }], dap: "T – F – T – F." },
          { loai: "tinh", de: "A lab has 30 computers. Each switch has 24 ports. One port goes to the router and each link between two switches uses 2 ports. How many switches are needed?", dap: "One switch gives 24 - 1 = 23 ports: not enough. Two switches give 48 - 2 - 1 = 45 ports, so 2 switches are needed." },
          { loai: "giaiThich", de: "Explain in English why a switch makes a LAN faster than a hub.", dap: "A switch sends data only to the receiver's port, so there are fewer collisions and different pairs of computers can send data at the same time." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 3; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nêu được chức năng của Hub, Switch, Access Point, Router, Modem.", en: "States the functions of a hub, switch, access point, router and modem." },
          { vi: "Phân biệt được Hub và Switch.", en: "Tells a hub from a switch." },
          { vi: "Kết nối được máy tính, điện thoại vào mạng Wi-Fi.", en: "Connects a computer or phone to a Wi-Fi network." }
        ],
        ngonNgu: [
          { vi: "Dùng … is used to … và Unlike …, … đúng ngữ cảnh.", en: "Uses … is used to … and Unlike …, … correctly." },
          { vi: "Dùng đúng router, switch, access point, port.", en: "Uses router, switch, access point and port correctly." }
        ],
        exit: [
          { vi: "Switch dựa vào thông tin gì để gửi dữ liệu đến đúng máy?", en: "What information does a switch use to send data to the right computer?" },
          { vi: "Kể ba chức năng thường được gộp trong hộp Wi-Fi nhà mạng lắp ở gia đình.", en: "Name three functions usually combined in the Wi-Fi box a provider installs at home." }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: chiếc hộp có đèn nhấp nháy", en: "Warm-up: the box with blinking lights" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhớ lại thiết bị mạng ở nhà, ở trường.", en: "Know the objectives; meet the key words; recall network devices at home and at school." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Câu trả lời khởi động; kết quả ghép thẻ.", en: "Warm-up answers; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["What does the box with blinking lights at home do?", "Chiếc hộp có đèn nhấp nháy ở nhà có tác dụng gì?"]] },
          thucHien: { vi: "Cặp đôi trao đổi; chơi ghép thẻ.", en: "Pairs discuss; they play the matching game.", noi: [["Talk to your partner for one minute.", "Trao đổi với bạn trong một phút."]] },
          baoCao: { vi: "Vài HS trả lời.", en: "Some Ss answer.", noi: [["It gives us Wi-Fi.", "Nó phát Wi-Fi cho nhà em."]] },
          ketLuan: { vi: "GV dẫn vào bài: hộp đó gộp nhiều thiết bị mạng.", en: "T leads in: that box combines several network devices.", noi: [["Let's open the box and see what is inside.", "Cùng xem bên trong có những gì."]] }
        } },
      { ten: { vi: "Hub, Switch, Access Point, Router, Modem", en: "Hub, switch, access point, router, modem" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Nêu chức năng của các thiết bị mạng; phân biệt Hub và Switch.", en: "State the functions of network devices; tell a hub from a switch." },
        noiDung: { vi: "Hoạt động 1; Hub và Switch; chương trình mô phỏng; Access Point, Router, Modem; Đúng/Sai.", en: "Activity 1; hubs and switches; the simulation program; access points, routers and modems; true/false." },
        sanPham: { vi: "Phiếu quan sát thiết bị; kết quả chương trình.", en: "Device observation notes; the program output." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu Hoạt động 1 (slide 7), giảng Hub – Switch (slide 8), chạy chương trình (slide 9), giảng AP, Router, Modem (slide 10).", en: "T sets Activity 1 (slide 7), explains hubs and switches (slide 8), runs the program (slide 9) and explains access points, routers and modems (slide 10).", noi: [["How many ports does it have? Does it have antennas?", "Nó có bao nhiêu cổng? Có ăng-ten không?"]] },
          thucHien: { vi: "Nhóm quan sát thiết bị thật hoặc ảnh; HS chạy chương trình với các khung khác.", en: "Groups look at real devices or photos; Ss run the program with other frames.", noi: [["This is a switch because it has 24 ports and no antennas.", "Đây là switch vì có 24 cổng, không có ăng-ten."]] },
          baoCao: { vi: "Nhóm trình bày; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups present; the class plays true/false (slide 11).", noi: [["The hub sent 15 copies, the switch sent 7.", "Hub gửi 15 bản, switch gửi 7 bản."]] },
          ketLuan: { vi: "GV chốt chức năng từng thiết bị.", en: "T sums up each device's function.", noi: [["Switches connect, routers route, modems convert.", "Switch nối, router dẫn đường, modem chuyển đổi tín hiệu."]] }
        } },
      { ten: { vi: "Bảng tổng hợp; thực hành kết nối Wi-Fi; luyện tập, vận dụng", en: "Summary table; connecting to Wi-Fi; practice and application" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Hệ thống chức năng thiết bị; kết nối được thiết bị vào Wi-Fi; đề xuất thiết bị cho phòng máy.", en: "Summarise device functions; connect devices to Wi-Fi; suggest devices for a computer lab." },
        noiDung: { vi: "Bảng tổng hợp, câu hỏi; các bước trên Windows, Android, iOS; lỗi thường gặp; chương trình tính số switch; sơ đồ mạng gia đình.", en: "The summary table and questions; steps on Windows, Android and iOS; common mistakes; the switch-count program; a home network diagram." },
        sanPham: { vi: "Thiết bị đã kết nối Wi-Fi; sơ đồ mạng gia đình.", en: "Devices connected to Wi-Fi; home network diagrams." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu bảng (slide 12), hướng dẫn kết nối (slide 13–14), chạy chương trình (slide 15), giao luyện tập – vận dụng (slide 16).", en: "T shows the table (slide 12), guides the connection steps (slides 13–14), runs the program (slide 15) and sets practice and application (slide 16).", noi: [["Click the Wi-Fi icon, then choose the network.", "Nháy biểu tượng Wi-Fi rồi chọn mạng."]] },
          thucHien: { vi: "HS kết nối máy, điện thoại vào Wi-Fi thực hành; vẽ sơ đồ mạng.", en: "Ss connect computers and phones to the practice Wi-Fi; they draw network diagrams.", noi: [["Is your device connected? Open a web page to check.", "Máy em đã kết nối chưa? Mở một trang web để kiểm tra."]] },
          baoCao: { vi: "HS báo kết quả kết nối; trình bày sơ đồ.", en: "Ss report their connections and present their diagrams.", noi: [["It says Connected.", "Máy báo Đã kết nối."]] },
          ketLuan: { vi: "GV chốt các bước và lỗi thường gặp.", en: "T sums up the steps and common mistakes.", noi: [["Wi-Fi passwords are case-sensitive.", "Mật khẩu Wi-Fi phân biệt chữ hoa, chữ thường."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ ROUTER.", en: "A 6-box game; the ROUTER crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá ROUTER.", en: "Mystery box answers; the keyword ROUTER." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; quan sát thiết bị Wi-Fi ở nhà; chuẩn bị Bài 4.", en: "Key points; looking at the home Wi-Fi box; preparing for Lesson 4." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 4 (slide 20).", en: "T comments and asks Ss to prepare Lesson 4 (slide 20).", noi: [["See you next lesson.", "Hẹn gặp lại bài sau."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 2. Mạng máy tính và Internet", en: "Topic 2. Computer networks and the Internet" },
      tieu: { vi: "Bài 3. Một số thiết bị mạng thông dụng", en: "Lesson 3. Common network devices" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today we start Topic 2: computer networks.", "Chào cả lớp. Hôm nay ta bắt đầu Chủ đề 2: mạng máy tính."],
        ["We will meet the devices that connect our computers.", "Ta sẽ làm quen với các thiết bị nối các máy tính với nhau."]
      ],
      lenh: [["Open your books to Lesson 3.", "Mở sách Bài 3."]]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Biết chức năng của một số thiết bị mạng thông dụng: Hub, Switch, Access Point, Router, Modem.", en: "Know the functions of common network devices: hub, switch, access point, router, modem." },
          { vi: "Phân biệt Hub và Switch.", en: "Tell a hub from a switch." },
          { vi: "Kết nối được máy tính, điện thoại, máy tính bảng vào mạng Wi-Fi.", en: "Connect a computer, phone or tablet to a Wi-Fi network." }
        ] }
      ],
      giang: [["By the end, you can name every device in your home network.", "Cuối bài, em gọi tên được mọi thiết bị trong mạng ở nhà."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "2.1.NC1a · 2.1.NC1b", { vi: "Kết nối thiết bị vào mạng để trao đổi, tương tác qua công nghệ số.", en: "Connect devices to a network to communicate through digital technology." }],
            [{ vi: "AI", en: "AI" }, "12.D2.MR2", { vi: "Hiểu hạ tầng mạng mà các dịch vụ AI trực tuyến cần để hoạt động.", en: "Understand the network infrastructure that online AI services need." }]
          ] } }
      ],
      giang: [["Every online AI tool needs a network to reach you.", "Mọi công cụ AI trực tuyến đều cần mạng để đến được với em."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["hub", "/hʌb/", "bộ chia"],
            ["switch", "/swɪtʃ/", "bộ chuyển mạch"],
            ["access point", "/ˈækses ˌpɔɪnt/", "điểm truy cập không dây"],
            ["router", "/ˈruːtə/", "bộ định tuyến"],
            ["modem", "/ˈməʊdem/", "bộ điều chế – giải điều chế"],
            ["port", "/pɔːt/", "cổng"],
            ["MAC address", "/ˈmæk əˌdres/", "địa chỉ MAC"],
            ["wireless", "/ˈwaɪələs/", "không dây"]
          ] } }
      ],
      tu: [["router", "/ˈruːtə/", "bộ định tuyến"], ["modem", "/ˈməʊdem/", "modem"]],
      giang: [["Router: in British English it sounds like ROO-ter.", "Router: tiếng Anh Anh đọc gần như ru-tờ."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Chiếc hộp có đèn nhấp nháy", en: "The box with blinking lights" },
      khoi: [
        { cot: [
          [{ p: { vi: "Ở nhà em hoặc phòng máy của trường, các máy tính, điện thoại được nối với nhau và nối ra Internet nhờ những thiết bị nào?", en: "At home or in the school lab, which devices connect computers and phones to each other and to the Internet?" } },
          { p: { vi: "Em đã thấy chiếc hộp nhỏ có đèn nhấp nháy và vài ăng-ten mà nhân viên nhà mạng lắp đặt chưa? Nó có tác dụng gì?", en: "Have you seen the small box with blinking lights and antennas that the provider installed? What does it do?" } }],
          [{ hoi: { cau: { vi: "Hộp Wi-Fi nhà mạng lắp ở gia đình thường làm những việc gì?", en: "What does the provider's Wi-Fi box at home usually do?" }, chon: [{ vi: "Chỉ phát Wi-Fi", en: "Only gives Wi-Fi" }, { vi: "Gộp nhiều chức năng: modem, router, phát Wi-Fi, vài cổng LAN", en: "Several jobs: modem, router, Wi-Fi and a few LAN ports" }, { vi: "Chỉ để sạc điện thoại", en: "Only charges phones" }], dung: 1, giai: { vi: "Hôm nay ta tách từng chức năng ra để học.", en: "Today we study each job one by one." } } }]
        ] }
      ],
      giang: [["One box at home can do the work of four devices.", "Một chiếc hộp ở nhà có thể làm việc của bốn thiết bị."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["hub", "bộ chia"],
          ["switch", "bộ chuyển mạch"],
          ["router", "bộ định tuyến"],
          ["port", "cổng"],
          ["MAC address", "địa chỉ MAC"],
          ["wireless", "không dây"]
        ] } }
      ],
      giang: [["Match each English word with its Vietnamese meaning.", "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Một số thiết bị mạng thông dụng", en: "Period 1 · 1. Common network devices" },
      tieu: { vi: "Hoạt động 1: quan sát thiết bị mạng", en: "Activity 1: looking at network devices" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Hoạt động 1.** Quan sát thiết bị mạng ở phòng máy hoặc ở nhà: có bao nhiêu cổng cắm dây, có ăng-ten không? Nó dùng để làm gì?", en: "**Activity 1.** Look at the network devices in the lab or at home: how many ports? Any antennas? What are they for?" } },
          { ds: [
            { vi: "Nhiều cổng giống nhau (8, 16, 24 cổng), không ăng-ten: thường là **switch**.", en: "Many identical ports (8, 16, 24), no antennas: usually a **switch**." },
            { vi: "Có ăng-ten: thiết bị phát Wi-Fi (**access point**, hoặc **router Wi-Fi** nếu có cổng WAN).", en: "Antennas: a Wi-Fi device (an **access point**, or a **Wi-Fi router** if it has a WAN port)." },
            { vi: "Có cổng nối dây của nhà mạng (cáp quang, dây điện thoại): chức năng **modem**.", en: "A port for the provider's line (fibre, phone line): the **modem** function." }
          ] }],
          [{ hinh: "tin12-bai03/tin12-h03-1.svg", alt: "Các thiết bị mạng trong một mạng LAN nối Internet", chu: { vi: "Các thiết bị mạng trong một mạng LAN nối Internet", en: "Network devices in a LAN connected to the Internet" } }]
        ] }
      ],
      giang: [["Count the ports and look for antennas. That tells you a lot.", "Đếm số cổng và tìm ăng-ten. Điều đó cho em biết nhiều điều."]],
      hoiGV: [["What is the device with 24 ports in our lab?", "Thiết bị 24 cổng trong phòng máy là gì?", "Switch, nối các máy tính trong phòng bằng cáp mạng."]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · a), b) Hub và Switch", en: "Period 1 · a), b) Hub and switch" },
      tieu: { vi: "Hub và Switch chuyển dữ liệu khác nhau thế nào?", en: "How do a hub and a switch forward data differently?" },
      khoi: [
        { cot: [
          [{ ds: [
            { vi: "**Hub (bộ chia):** nhiều cổng nối máy trong LAN; nhận dữ liệu từ một cổng thì gửi tới **tất cả các cổng còn lại**. Máy đúng là nơi nhận thì giữ, máy khác bỏ qua. Dễ xung đột tín hiệu, mạng chậm; nay ít dùng.", en: "**Hub:** many ports for computers in a LAN; data from one port goes to **all other ports**. The right receiver keeps it, the others ignore it. Collisions happen easily and the network is slow; rarely used today." },
            { vi: "**Switch (bộ chuyển mạch):** ghi nhớ **địa chỉ MAC** của thiết bị ở từng cổng, chỉ gửi dữ liệu tới **đúng cổng** của máy đích. Giảm xung đột, nhiều cặp máy truyền cùng lúc, nhanh và an toàn hơn; là thiết bị trung tâm phổ biến của LAN có dây.", en: "**Switch:** remembers the **MAC address** of the device on each port and sends data only to the **right port**. Fewer collisions, many pairs can send at once, faster and safer; the usual centre of a wired LAN." }
          ] }],
          [{ hinh: "tin12-bai03/tin12-h03-2.svg", alt: "Hub và Switch chuyển dữ liệu khác nhau", chu: { vi: "Hub và Switch chuyển dữ liệu khác nhau", en: "A hub and a switch forward data differently" } },
          { p: { vi: "**Địa chỉ MAC:** địa chỉ vật lí gắn với card mạng, ví dụ 3C:52:82:1A:9F:04.", en: "**MAC address:** the physical address of a network card, e.g. 3C:52:82:1A:9F:04." } }]
        ] }
      ],
      giang: [["A hub shouts to everyone. A switch whispers to one person.", "Hub nói to cho cả phòng nghe. Switch nói nhỏ với đúng một người."]]
    },
    /* 9 */ { them: true, phut: 7,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Thực hành: mô phỏng Hub và Switch (Python)", en: "Hands-on: simulating a hub and a switch (Python)" },
      khoi: [
        { so: [
          { vi: "Bốn máy A, B, C, D nối vào cổng 1, 2, 3, 4. Mỗi khung dữ liệu gõ dạng máy_gửi>máy_nhận, cách nhau dấu phẩy, ví dụ A>C.", en: "Four computers A, B, C, D are on ports 1, 2, 3, 4. Type each frame as sender>receiver, separated by commas, e.g. A>C." },
          { vi: "Hub luôn gửi tới mọi cổng khác. Switch ghi nhớ cổng của máy gửi vào bảng MAC; nếu đã biết cổng máy nhận thì chỉ gửi tới cổng đó, chưa biết thì gửi tới mọi cổng.", en: "A hub always sends to all other ports. A switch records the sender's port in its MAC table; if it knows the receiver's port it sends only there, otherwise it sends to all ports." }
        ] },
        { py: "cong = {\"A\": 1, \"B\": 2, \"C\": 3, \"D\": 4}\nbang_mac = {}\ntong_hub = tong_sw = 0\nfor khung in input(\"Frames (sender>receiver), e.g. A>C, C>A: \").upper().split(\",\"):\n    if not khung.strip():\n        continue\n    gui, _, nhan = khung.partition(\">\")\n    gui, nhan = gui.strip(), nhan.strip()\n    if gui not in cong or nhan not in cong or gui == nhan:\n        print(\"Skipped:\", khung.strip())\n        continue\n    hub = [p for p in cong.values() if p != cong[gui]]\n    bang_mac[gui] = cong[gui]\n    if nhan in bang_mac:\n        sw = [bang_mac[nhan]]\n        cach = \"knows the port\"\n    else:\n        sw = hub\n        cach = \"unknown, sends to all\"\n    tong_hub += len(hub)\n    tong_sw += len(sw)\n    print(f\"{gui}>{nhan}: Hub -> ports {hub} | Switch ({cach}) -> ports {sw}\")\nprint(\"Switch MAC table:\", \", \".join(f\"{m}=port {p}\" for m, p in sorted(bang_mac.items())))\nprint(f\"Copies sent: Hub {tong_hub}, Switch {tong_sw}\")", vao: "A>C, C>A, B>A, A>B, D>C" },
        { hoi: { cau: { vi: "Vì sao ở khung đầu tiên A>C, Switch cũng gửi tới mọi cổng như Hub?", en: "Why does the switch also send the first frame A>C to all ports, like a hub?" }, chon: [{ vi: "Switch bị hỏng", en: "The switch is broken" }, { vi: "Bảng MAC chưa có cổng của C", en: "Its MAC table does not know C's port yet" }, { vi: "C ở xa nhất", en: "C is the farthest away" }], dung: 1, giai: { vi: "Sau khi C gửi lại, Switch học được cổng 3 của C.", en: "After C replies, the switch learns that C is on port 3." } } }
      ],
      giang: [["The longer the network runs, the more the switch knows and the fewer copies it sends.", "Mạng chạy càng lâu, switch biết càng nhiều và gửi càng ít bản sao."]],
      lenh: [["Count the copies for the hub and for the switch.", "Đếm số bản sao Hub và Switch đã gửi."]]
    },
    /* 10 */ { phut: 5,
      hd: { vi: "Tiết 1 · c), d), e) Access Point, Router, Modem", en: "Period 1 · c), d), e) Access point, router, modem" },
      tieu: { vi: "Access Point, Router và Modem", en: "Access points, routers and modems" },
      khoi: [
        { ds: [
          { vi: "**Access Point – AP (WAP, bộ phát Wi-Fi):** thu phát sóng Wi-Fi cho laptop, điện thoại, máy tính bảng; thường nối với switch hoặc router bằng cáp; nhiều AP mở rộng phạm vi LAN không dây.", en: "**Access point – AP (WAP, Wi-Fi transmitter):** sends and receives Wi-Fi for laptops, phones and tablets; usually cabled to a switch or router; several APs extend the wireless LAN." },
          { vi: "**Router (bộ định tuyến):** nối các mạng với nhau, dẫn đường cho gói dữ liệu, ví dụ nối LAN gia đình, trường học với Internet. Router nhà mạng có nhiều cổng WAN; router gia đình thường 1 cổng WAN, vài cổng LAN và tích hợp Wi-Fi.", en: "**Router:** connects networks and finds the way for data packets, e.g. from a home or school LAN to the Internet. Provider routers have many WAN ports; home routers usually have 1 WAN port, a few LAN ports and built-in Wi-Fi." },
          { vi: "**Modem (MOdulator – DEModulator):** chuyển tín hiệu số của máy tính thành tín hiệu trên đường truyền của nhà mạng và ngược lại. Các loại: quay số (lỗi thời), ADSL, modem quang (phổ biến nhất), modem 3G/4G/5G.", en: "**Modem (MOdulator – DEModulator):** changes the computer's digital signal into the signal on the provider's line and back. Types: dial-up (outdated), ADSL, fibre modem (most common), 3G/4G/5G modem." }
        ] }
      ],
      giang: [["Two distant LANs need routers and a provider to connect. A switch is not enough.", "Hai mạng LAN ở xa muốn nối nhau cần router và nhà cung cấp, chỉ switch là không đủ."]],
      hoiGV: [["What does a modem convert?", "Modem chuyển đổi gì?", "Tín hiệu số của máy tính và tín hiệu trên đường truyền của nhà mạng (ví dụ ánh sáng trong cáp quang)."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Hub gửi dữ liệu tới tất cả các cổng còn lại.", en: "A hub sends data to all other ports.", dung: true },
          { vi: "Switch dựa vào địa chỉ MAC để gửi tới đúng cổng.", en: "A switch uses MAC addresses to send to the right port.", dung: true },
          { vi: "Router gia đình thường có rất nhiều cổng WAN.", en: "A home router usually has many WAN ports.", dung: false, giai: { vi: "Thường chỉ có một cổng WAN nối ra Internet.", en: "It usually has only one WAN port to the Internet." } },
          { vi: "Chỉ dùng Switch là đủ để nối hai mạng LAN ở hai thành phố.", en: "A switch alone is enough to connect two LANs in two cities.", dung: false, giai: { vi: "Cần router và dịch vụ của nhà cung cấp.", en: "You need routers and a provider's service." } }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · Tổng hợp · Summary", en: "Period 2 · Summary" },
      tieu: { vi: "Bảng tổng hợp thiết bị mạng", en: "Network devices at a glance" },
      khoi: [
        { bang: {
          dau: [{ vi: "Thiết bị", en: "Device" }, { vi: "Chức năng chính", en: "Main function" }, { vi: "Đặc điểm nhận biết", en: "How to recognise it" }],
          hang: [
            ["Hub", { vi: "nối máy trong LAN; gửi tới tất cả các cổng", en: "connects LAN devices; sends to all ports" }, { vi: "nhiều cổng LAN; dễ xung đột, ít dùng", en: "many LAN ports; collisions, rarely used" }],
            ["Switch", { vi: "nối máy trong LAN; chỉ gửi tới cổng máy đích (địa chỉ MAC)", en: "connects LAN devices; sends only to the receiver's port (MAC address)" }, { vi: "nhiều cổng LAN (8, 16, 24, 48…)", en: "many LAN ports (8, 16, 24, 48…)" }],
            ["Access Point", { vi: "thu phát Wi-Fi; mở rộng LAN không dây", en: "sends and receives Wi-Fi; extends the wireless LAN" }, { vi: "có ăng-ten (trong hoặc ngoài)", en: "antennas (inside or outside)" }],
            ["Router", { vi: "nối các mạng, định tuyến, nối LAN với Internet", en: "connects networks, routes packets, links the LAN to the Internet" }, { vi: "có cổng WAN; thường tích hợp Wi-Fi", en: "a WAN port; often built-in Wi-Fi" }],
            ["Modem", { vi: "chuyển đổi tín hiệu với đường truyền nhà mạng", en: "converts signals for the provider's line" }, { vi: "có cổng nối cáp quang, dây điện thoại", en: "a port for fibre or a phone line" }]
          ] } },
        { hoi: { cau: { vi: "Muốn nối mạng LAN của trường với Internet cần những thiết bị nào?", en: "Which devices connect the school LAN to the Internet?" }, chon: [{ vi: "Chỉ cần Hub", en: "Only a hub" }, { vi: "Modem và router (cùng dịch vụ nhà mạng)", en: "A modem and a router (with a provider's service)" }, { vi: "Chỉ cần Access Point", en: "Only an access point" }], dung: 1, giai: { vi: "Bên trong trường dùng switch nối máy và access point phát Wi-Fi.", en: "Inside the school, switches connect computers and access points give Wi-Fi." } } }
      ],
      giang: [["Hub and switch: both connect LAN devices; the difference is where the data goes.", "Hub và switch đều nối thiết bị trong LAN; khác ở chỗ dữ liệu được gửi đi đâu."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 2. Thực hành kết nối Wi-Fi", en: "Period 2 · 2. Connecting to Wi-Fi" },
      tieu: { vi: "Kết nối máy tính Windows 10/11 vào Wi-Fi", en: "Connecting a Windows 10/11 computer to Wi-Fi" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Nháy biểu tượng mạng (sóng Wi-Fi) ở góc phải thanh Taskbar; nếu Wi-Fi đang tắt thì nháy nút Wi-Fi để bật.", en: "Click the network icon (Wi-Fi waves) on the right of the taskbar; if Wi-Fi is off, click the Wi-Fi button to turn it on." },
            { vi: "Chọn tên mạng (**SSID**). Biểu tượng khoá cho biết mạng cần mật khẩu.", en: "Choose the network name (**SSID**). A lock icon means it needs a password." },
            { vi: "Nháy **Connect**, nhập mật khẩu, nháy **Next**. Có thể chọn **Connect automatically**.", en: "Click **Connect**, enter the password, click **Next**. You can tick **Connect automatically**." },
            { vi: "Thấy **Connected** dưới tên mạng là thành công; mở trình duyệt vào một trang web để kiểm tra.", en: "**Connected** under the name means success; open a web page in the browser to check." }
          ] }],
          [{ hinh: "tin12-bai03/tin12-h03-3.svg", alt: "Các bước kết nối Wi-Fi trên Windows", chu: { vi: "Các bước kết nối Wi-Fi trên Windows (sơ đồ giản lược)", en: "Steps to connect to Wi-Fi on Windows (simplified)" } }]
        ] }
      ],
      giang: [["Click the Wi-Fi icon, choose the network, enter the password, then click Connect.", "Nháy biểu tượng Wi-Fi, chọn mạng, nhập mật khẩu rồi nháy Connect."]],
      lenh: [["Connect your computer to the practice network now.", "Kết nối máy của em vào mạng thực hành ngay bây giờ."]]
    },
    /* 14 */ { phut: 6,
      hd: { vi: "Tiết 2 · Android, iOS và lỗi thường gặp", en: "Period 2 · Android, iOS and common mistakes" },
      tieu: { vi: "Kết nối điện thoại, máy tính bảng", en: "Connecting phones and tablets" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Android:** Cài đặt (Settings) → Kết nối / Wi-Fi (tên mục tuỳ hãng) → bật Wi-Fi → chọn mạng → nhập mật khẩu → Kết nối.", en: "**Android:** Settings → Connections / Wi-Fi (names vary by brand) → turn on Wi-Fi → choose the network → enter the password → Connect." } },
          { p: { vi: "**iPhone, iPad:** Cài đặt → Wi-Fi → bật → chạm tên mạng → nhập mật khẩu → **Join**. Chạm biểu tượng **i** để xem địa chỉ IP, router.", en: "**iPhone, iPad:** Settings → Wi-Fi → turn on → tap the network → enter the password → **Join**. Tap the **i** icon to see the IP address and router." } }],
          [{ p: { vi: "**Lỗi thường gặp**", en: "**Common mistakes**" } },
          { ds: [
            { vi: "Nhập sai mật khẩu (nhầm chữ hoa, chữ thường; thừa dấu cách): mật khẩu Wi-Fi phân biệt chữ hoa, chữ thường.", en: "Wrong password (upper/lower case, extra spaces): Wi-Fi passwords are case-sensitive." },
            { vi: "Đã kết nối Wi-Fi nhưng không vào được Internet: kết nối Wi-Fi chỉ là vào mạng LAN; đường truyền nhà mạng có thể lỗi.", en: "Connected to Wi-Fi but no Internet: Wi-Fi only joins the LAN; the provider's line may be down." },
            { vi: "Dùng Wi-Fi công cộng không mật khẩu để đăng nhập ngân hàng, mạng xã hội: dễ bị đánh cắp thông tin.", en: "Logging in to banks or social media on open public Wi-Fi: your information can be stolen." }
          ] }]
        ] }
      ],
      giang: [["Connected to Wi-Fi does not always mean connected to the Internet.", "Đã kết nối Wi-Fi chưa chắc đã vào được Internet."]],
      lenh: [["If your phone is allowed, connect it and check the IP address.", "Nếu được phép dùng điện thoại, hãy kết nối và xem địa chỉ IP."]]
    },
    /* 15 */ { them: true, phut: 7,
      hd: { vi: "Tiết 2 · Luyện tập · Practice", en: "Period 2 · Practice" },
      tieu: { vi: "Luyện tập: cần bao nhiêu switch cho phòng máy? (Python)", en: "Practice: how many switches does the lab need? (Python)" },
      khoi: [
        { so: [
          { vi: "Bài toán SGK: phòng máy 30 máy tính cần nối bằng cáp và dùng chung Internet của trường. Đề xuất thiết bị.", en: "Textbook task: a lab of 30 computers must be cabled together and share the school's Internet. Suggest the devices." },
          { vi: "Gõ: số máy, số cổng mỗi switch, có Wi-Fi không (yes/no), ví dụ 30 24 yes. Giả định: 1 cổng nối router; mỗi đường nối giữa hai switch tốn 2 cổng (mỗi switch 1 cổng); access point chiếm 1 cổng.", en: "Type: computers, ports per switch, Wi-Fi (yes/no), e.g. 30 24 yes. Assumptions: 1 port to the router; each link between two switches uses 2 ports (1 on each); an access point uses 1 port." }
        ] },
        { py: "vao = input(\"Computers, ports per switch, Wi-Fi (yes/no): \").replace(\",\", \" \").split()\ntry:\n    may, cong = int(vao[0]), int(vao[1])\n    wifi = len(vao) > 2 and vao[2].lower() in (\"yes\", \"y\", \"co\")\n    if may < 1 or cong < 4:\n        raise ValueError\nexcept (ValueError, IndexError):\n    print(\"Please type e.g. 30 24 yes (at least 1 computer, 4 ports).\")\nelse:\n    can = may + (1 if wifi else 0)\n    k = 1\n    while k * cong - 2 * (k - 1) - 1 < can:\n        k += 1\n    du = k * cong - 2 * (k - 1) - 1 - can\n    print(f\"Ports needed: {can} ({may} computers\" + (\" + 1 access point)\" if wifi else \")\"))\n    print(f\"Switches with {cong} ports: {k} (1 port to the router, 2 ports per link between switches)\")\n    print(f\"Free ports left: {du}\")\n    print(\"Devices: modem + router\" + f\" + {k} switch(es)\" + (\" + 1 access point\" if wifi else \"\"))", vao: "30 24 yes" },
        { hoi: { cau: { vi: "Phòng có 23 máy, dùng switch 24 cổng, không cần Wi-Fi. Cần mấy switch?", en: "A lab has 23 computers, 24-port switches and no Wi-Fi. How many switches?" }, chon: [{ vi: "1", en: "1" }, { vi: "2", en: "2" }, { vi: "3", en: "3" }], dung: 0, giai: { vi: "24 − 1 cổng nối router = 23 cổng, vừa đủ. Thêm 1 máy nữa là cần 2 switch.", en: "24 − 1 port to the router = 23 ports, just enough. One more computer and you need 2 switches." } } }
      ],
      giang: [["Always plan a few free ports for new computers.", "Luôn dự trù vài cổng trống cho máy mới."]],
      lenh: [["Try 24 24 no. Why do we suddenly need two switches?", "Thử 24 24 no. Vì sao bỗng cần hai switch?"]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Sơ đồ mạng gia đình và hộp Wi-Fi nhà mạng", en: "Your home network and the provider's Wi-Fi box" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập:** vẽ sơ đồ mạng gia đình (hoặc phòng máy), ghi tên, chức năng từng thiết bị.", en: "**Practice:** draw your home (or lab) network and label each device and its function." } },
          { p: { vi: "Ví dụ: cáp quang nhà mạng → hộp nhà mạng (modem quang + router + Wi-Fi) → điện thoại, laptop qua Wi-Fi; máy bàn, ti vi cắm dây vào cổng LAN; có thể thêm bộ kích sóng ở tầng trên.", en: "Example: provider's fibre → provider's box (fibre modem + router + Wi-Fi) → phones and laptops by Wi-Fi; desktop and TV cabled to LAN ports; maybe a Wi-Fi extender upstairs." } }],
          [{ p: { vi: "**Vận dụng:** quan sát hộp Wi-Fi ở nhà: có những cổng, đèn báo nào? Gộp những chức năng nào?", en: "**Application:** look at the Wi-Fi box at home: which ports and lights does it have? Which functions does it combine?" } },
          { bang: {
            dau: [{ vi: "Bộ phận", en: "Part" }, { vi: "Chức năng", en: "Function" }],
            hang: [
              [{ vi: "cổng cáp quang (PON) hoặc dây điện thoại", en: "fibre (PON) or phone-line port" }, "modem"],
              [{ vi: "1–4 cổng LAN", en: "1–4 LAN ports" }, "switch"],
              [{ vi: "ăng-ten", en: "antennas" }, "access point"],
              [{ vi: "đèn POWER, PON/LOS (LOS đỏ: mất tín hiệu quang), INTERNET, LAN, WLAN", en: "POWER, PON/LOS (red LOS: no fibre signal), INTERNET, LAN, WLAN lights" }, { vi: "báo trạng thái", en: "status" }]
            ] } }]
        ] }
      ],
      giang: [["If the LOS light is red, call the provider: the fibre signal is lost.", "Nếu đèn LOS đỏ, hãy gọi nhà mạng: mất tín hiệu cáp quang."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Thiết bị nào gửi dữ liệu tới tất cả các cổng?", en: "Which device sends data to all ports?" }, dap: { vi: "Hub.", en: "A hub." } },
          { cau: { vi: "Switch dựa vào thông tin gì để gửi đúng cổng?", en: "What does a switch use to choose the right port?" }, dap: { vi: "Địa chỉ MAC của thiết bị đích.", en: "The receiver's MAC address." } },
          { cau: { vi: "Thiết bị nào thu phát sóng Wi-Fi?", en: "Which device sends and receives Wi-Fi?" }, chon: [{ vi: "Modem", en: "Modem" }, { vi: "Access Point", en: "Access point" }, { vi: "Hub", en: "Hub" }], dung: 1, dap: { vi: "Access Point (WAP, bộ phát Wi-Fi).", en: "An access point (WAP, Wi-Fi transmitter)." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Modem là viết tắt của cụm từ nào?", en: "What does modem stand for?" }, dap: { vi: "MOdulator – DEModulator (điều chế – giải điều chế).", en: "MOdulator – DEModulator." } },
          { cau: { vi: "Biểu tượng khoá cạnh tên mạng Wi-Fi nghĩa là gì?", en: "What does a lock icon next to a Wi-Fi name mean?" }, dap: { vi: "Mạng đó yêu cầu mật khẩu.", en: "The network needs a password." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "ROUTER", hang: [
          { dap: "PORT", vt: 2, goiY: { vi: "Cổng cắm dây mạng.", en: "The socket where you plug in a network cable." } },
          { dap: "MODEM", vt: 1, goiY: { vi: "Thiết bị điều chế – giải điều chế tín hiệu.", en: "The device that modulates and demodulates signals." } },
          { dap: "HUB", vt: 1, goiY: { vi: "Bộ chia, gửi dữ liệu tới mọi cổng.", en: "It sends data to every port." } },
          { dap: "SWITCH", vt: 3, goiY: { vi: "Bộ chuyển mạch dùng địa chỉ MAC.", en: "It uses MAC addresses to forward data." } },
          { dap: "WIRELESS", vt: 3, goiY: { vi: "Không dây.", en: "Without cables." } },
          { dap: "PASSWORD", vt: 6, goiY: { vi: "Thứ em phải nhập khi thấy biểu tượng khoá.", en: "What you must type when you see a lock icon." } }
        ], loiKet: { vi: "ROUTER – thiết bị nối mạng LAN với Internet và dẫn đường cho dữ liệu.", en: "ROUTER – the device that links the LAN to the Internet and routes data." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Hub và Switch nối thiết bị trong LAN có dây: Hub gửi tới mọi cổng; Switch chỉ gửi tới cổng máy đích dựa vào địa chỉ MAC.", en: "Hubs and switches connect wired LAN devices: a hub sends to every port; a switch sends only to the receiver's port using MAC addresses." },
          { vi: "Access Point phát sóng Wi-Fi để thiết bị không dây kết nối vào mạng.", en: "An access point gives Wi-Fi so that wireless devices can join the network." },
          { vi: "Router nối các mạng và dẫn đường cho dữ liệu; Modem chuyển đổi tín hiệu để nối LAN với Internet.", en: "A router connects networks and routes data; a modem converts signals to link the LAN to the Internet." }
        ] },
        { so: [
          { vi: "Vẽ sơ đồ mạng gia đình; ghi các cổng, đèn báo của hộp Wi-Fi; hoàn thành Worksheet 3.", en: "Draw your home network; note the ports and lights of the Wi-Fi box; finish Worksheet 3." },
          { vi: "Làm đề luyện tập Bài 3 trên Góc Lý Tin.", en: "Do the Lesson 3 practice test on Goc Ly Tin." },
          { vi: "Chuẩn bị Bài 4. Giao thức mạng.", en: "Prepare for Lesson 4. Network protocols." }
        ] }
      ],
      giang: [["Let's review, then note your homework.", "Cùng ôn lại rồi ghi nhiệm vụ về nhà."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 4. Giao thức mạng.", en: "See you in Lesson 4. Network protocols." } }],
      giang: [["Thank you, everyone. Next time: the rules that devices use to talk.", "Cảm ơn cả lớp. Lần sau: các quy tắc để thiết bị trò chuyện với nhau."]]
    }
  ]
};

/* Phần thêm lời giảng 17/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["What do the blinking lights on the box tell you?", "Đèn nhấp nháy trên hộp cho em biết điều gì?", "Data is being sent or received through that port (đang có dữ liệu truyền qua cổng)."]], "l": [["Look at the picture and guess the name of the box.", "Nhìn hình và đoán tên chiếc hộp."]], "m": "Nếu được, mang một switch hoặc router cũ vào lớp cho HS cầm, đếm cổng."}, "7": {"l": [["Count the ports and write the number down.", "Đếm số cổng và ghi lại."]], "t": [["antenna", "/ænˈtenə/", "ăng-ten"]], "m": "Chia nhóm đi quanh phòng máy tìm thiết bị mạng; nhắc HS không rút dây."}, "8": {"g": [["A hub sends data to every port, so the network gets busy.", "Hub gửi dữ liệu đến mọi cổng nên mạng dễ bị nghẽn."], ["A switch remembers which computer is on which port and sends data only to the right one.", "Switch nhớ máy nào ở cổng nào và chỉ gửi dữ liệu đến đúng máy."]], "q": [["Why is a switch faster and safer than a hub?", "Vì sao switch nhanh và an toàn hơn hub?", "It sends data only to the receiver, so less traffic and other computers cannot see it (chỉ gửi đến máy nhận)."]], "t": [["MAC address", "/mæk əˈdres/", "địa chỉ MAC"], ["forward", "/ˈfɔːwəd/", "chuyển tiếp"]], "m": "Đóng vai: một HS làm hub hét to cho cả lớp; một HS làm switch đi thẳng đến đúng người."}, "9": {"q": [["With the hub, how many computers receive the frame A>C?", "Với hub, có bao nhiêu máy nhận khung A>C?", "Three: B, C and D (ba máy)."]], "t": [["frame", "/freɪm/", "khung dữ liệu"]], "m": "Cho HS gõ cùng một dãy khung cho hub và switch rồi so sánh tổng số lần gửi."}, "10": {"g": [["A router connects different networks, for example your home network and the Internet.", "Router kết nối các mạng khác nhau, ví dụ mạng gia đình với Internet."], ["A modem changes signals so they can travel on the phone line or fibre cable.", "Modem chuyển đổi tín hiệu để truyền trên đường điện thoại hoặc cáp quang."]], "q": [["Which device gives Wi-Fi to your phone?", "Thiết bị nào phát Wi-Fi cho điện thoại?", "An access point (điểm truy cập, thường có sẵn trong router gia đình)."]], "t": [["access point", "/ˈækses pɔɪnt/", "điểm truy cập"], ["fibre", "/ˈfaɪbə/", "cáp quang"]], "m": "Nhấn mạnh hộp Wi-Fi nhà mạng thường gộp modem, router, switch và access point trong một."}, "11": {"l": [["Thumbs up for true, thumbs down for false.", "Ngón cái lên nếu đúng, xuống nếu sai."]]}, "12": {"l": [["Cover the right column and say the function of each device.", "Che cột bên phải và nói chức năng từng thiết bị."]], "m": "Cho HS luyện nói theo cặp: What does a router do? – It connects…"}, "13": {"g": [["Choose your network, type the password, then click Connect.", "Chọn mạng, gõ mật khẩu, rồi bấm Connect."]], "l": [["Connect your computer to the lab Wi-Fi now.", "Kết nối máy em với Wi-Fi phòng máy ngay bây giờ."]], "t": [["password", "/ˈpɑːswɜːd/", "mật khẩu"]], "m": "Chuẩn bị sẵn tên và mật khẩu Wi-Fi phòng máy; nhắc HS không chia sẻ mật khẩu ra ngoài."}, "14": {"q": [["Why should you avoid public Wi-Fi without a password for banking?", "Vì sao không nên dùng Wi-Fi công cộng không mật khẩu để giao dịch ngân hàng?", "Others on the same network may see your data (người khác có thể xem trộm dữ liệu)."]], "m": "Cho HS tự kết nối điện thoại và chỉ cho bạn bên cạnh, nói bằng tiếng Anh từng bước."}, "15": {"g": [["One switch has a limited number of ports, so we may need more than one.", "Một switch có số cổng giới hạn nên có thể cần nhiều hơn một."]], "q": [["How many 24-port switches does a lab of 30 computers need?", "Phòng 30 máy cần mấy switch 24 cổng?", "Two, linked together and to the router (hai switch nối với nhau và với router)."]], "m": "Cho HS đổi số máy và số cổng trong chương trình để kiểm tra lời giải của mình."}, "16": {"l": [["Draw your home network and label each device.", "Vẽ mạng gia đình em và ghi tên từng thiết bị."]], "m": "Chọn 2 hình vẽ tốt chiếu lên cho cả lớp nhận xét."}, "17": {"m": "Cho nhóm trả lời bằng câu đầy đủ tiếng Anh để được thêm điểm."}, "19": {"q": [["What is the difference between a hub and a switch?", "Hub và switch khác nhau thế nào?", "A hub sends to all ports; a switch sends only to the receiver."]], "l": [["Write down your homework.", "Ghi bài tập về nhà."]]}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
