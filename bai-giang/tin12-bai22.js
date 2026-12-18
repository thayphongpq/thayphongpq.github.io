/* Bài giảng song ngữ Anh – Việt · Tin học 12 (Tin học ứng dụng) · Kết nối tri thức với cuộc sống
   Bài 22. Thực hành kết nối các thiết bị số · Chủ đề 5. Hướng nghiệp với tin học · 2 tiết (bài thực hành)
   Nguồn: trang tóm tắt tin-hoc/tin12-bai22.html (theo SGK Tin học 12 KNTT; hình do trang vẽ để tóm tắt).
   Chưa đối chiếu với tệp PowerPoint Bài 22 (không tìm thấy trên Drive). Không dùng video, theo cách làm của Tin 11.
   Thầy kiểm tra giúp: bản PPCT tôi có chỉ đọc được tới Bài 11, nên số tiết (2 tiết) là tôi suy ra và để trống mã năng lực số, AI;
   tên mục trong Windows 10/11 và Android theo trang tóm tắt, có thể khác tuỳ máy; chiếu không dây (Windows + K) là phần mở rộng;
   việc đấu nối điện cho thiết bị nhà thông minh phải do người lớn hoặc thợ điện làm, lớp chỉ thao tác trên ứng dụng.
   Hai chương trình Python tự viết, chỉ để minh hoạ: chọn cáp hoặc bộ chuyển đổi theo cổng hai thiết bị;
   lập lịch hẹn giờ thiết bị nhà thông minh và cảnh báo giờ trùng.
   Quy ước: {vi,en}; giang/lenh/hoiGV là [tiếng Anh, tiếng Việt]; hình ở bai-giang/tin12-bai22/. */
window.BAI_GIANG = {
  ma: "tin12-bai22",
  tieuDe: { vi: "Bài 22. Thực hành kết nối các thiết bị số", en: "Lesson 22. Practice: connecting digital devices" },
  tomTat: "../tin-hoc/tin12-bai22.html",
  khbd: {
    thoiLuong: "2 tiết (90 phút) · tiết 1 các cách kết nối và nối máy tính với máy chiếu; tiết 2 Bluetooth và nhà thông minh (thầy đối chiếu PPCT giúp)",
    thietBi: {
      gv: [
        { vi: "Máy tính xách tay, máy chiếu hoặc ti vi, cáp HDMI và VGA, bộ chuyển đổi USB-C (nếu có), loa; bài giảng song ngữ này.", en: "A laptop, a projector or TV, HDMI and VGA cables, a USB-C adapter (if any), speakers; this bilingual slideshow." },
        { vi: "Phiếu từ vựng, Worksheet 22 (Phụ lục 2, 3); nếu có: một công tắc hoặc ổ cắm thông minh đã lắp sẵn để minh hoạ.", en: "The vocabulary handout, Worksheet 22 (Appendices 2 and 3); if available, a ready-installed smart switch or plug to demonstrate." }
      ],
      hs: [
        { vi: "SGK Tin học 12 (Tin học ứng dụng), vở ghi; điện thoại có Bluetooth (nếu trường cho phép).", en: "Informatics 12 textbook (Applied Informatics), notebook; a phone with Bluetooth (if the school allows)." },
        { vi: "Ôn Bài 3 (kết nối thiết bị) ở đầu năm.", en: "Revise Lesson 3 (connecting devices)." }
      ]
    },
    clil: {
      mucDo: { vi: "Mức 3: HS dùng tiếng Anh cho tên cổng, cáp, chế độ hiển thị, các nút trong Windows (Duplicate, Extend, Send a File) và mẫu câu hướng dẫn từng bước; bảng từ (slide 4), Worksheet 22. Lớp mới làm quen: Mức 2 – đọc tên nút bằng tiếng Anh, giải thích bằng tiếng Việt. Lớp chuyên sâu: Mức 4 – HS hướng dẫn bạn cả quy trình bằng tiếng Anh.", en: "Level 3: Ss use English for port, cable and display-mode names, Windows buttons (Duplicate, Extend, Send a File) and step-by-step instructions; word list (slide 4), Worksheet 22. New classes: Level 2 – read the button names in English, explain in Vietnamese. Advanced classes: Level 4 – Ss guide a partner through the whole process in English." },
      nguonTu: "Từ vựng do tổ chọn theo SGK Tin học 12 KNTT Bài 22; phát âm theo Từ điển Oxford, câu ví dụ tự soạn.",
      tuVung: [
        { tu: "connect", am: "/kəˈnekt/", nghia: "kết nối", cau: "Connect the laptop to the projector." },
        { tu: "cable", am: "/ˈkeɪbl/", nghia: "cáp, dây cáp", cau: "An HDMI cable carries picture and sound." },
        { tu: "port", am: "/pɔːt/", nghia: "cổng (kết nối)", cau: "This laptop has two USB-C ports." },
        { tu: "projector", am: "/prəˈdʒektə/", nghia: "máy chiếu", cau: "Turn on the projector and press Source." },
        { tu: "display mode", am: "/dɪˈspleɪ məʊd/", nghia: "chế độ hiển thị", cau: "Press Windows + P to choose a display mode." },
        { tu: "duplicate", am: "/ˈdjuːplɪkeɪt/", nghia: "nhân bản (hai màn hình giống nhau)", cau: "Duplicate shows the same picture on both screens." },
        { tu: "extend", am: "/ɪkˈstend/", nghia: "mở rộng", cau: "Extend lets you see your notes on the laptop." },
        { tu: "pair", am: "/peə/", nghia: "ghép đôi", cau: "Pair your phone with the computer by Bluetooth." }
      ],
      ngonNgu: {
        for: [
          { chucNang: { vi: "Hướng dẫn từng bước", en: "Giving step-by-step instructions" }, mau: ["First, plug the HDMI cable into the laptop.", "Then press Source on the projector."] },
          { chucNang: { vi: "Nêu lỗi và cách sửa", en: "Describing a problem and a fix" }, mau: ["The projector says No signal.", "Check the cable and choose the right input."] },
          { chucNang: { vi: "Khuyên dùng an toàn", en: "Giving safety advice" }, mau: ["Only pair with devices you know.", "Use a strong password for the smart home app."] }
        ],
        through: { vi: "Học sinh dùng tiếng Anh khi đọc nút trên Windows, Android và khi hướng dẫn bạn cùng nhóm làm từng bước.", en: "Ss use English to read Windows and Android buttons and to guide their partners step by step." }
      },
      c4: {
        content: { vi: "Kết nối có dây (USB, HDMI, VGA, DisplayPort, Ethernet), không dây (Bluetooth, Wi-Fi) và từ xa qua Internet; nối máy tính với máy chiếu, bốn chế độ hiển thị; ghép đôi Bluetooth, gửi nhận tệp; điều khiển thiết bị nhà thông minh.", en: "Wired links (USB, HDMI, VGA, DisplayPort, Ethernet), wireless links (Bluetooth, Wi-Fi) and remote links over the Internet; laptop to projector, four display modes; Bluetooth pairing and file transfer; controlling smart home devices." },
        communication: { vi: "Dùng mẫu câu ở mục b để hướng dẫn, nêu lỗi và khuyên dùng an toàn.", en: "Use the frames in b) to give instructions, describe problems and give safety advice." },
        cognition: { vi: "Chọn cáp phù hợp với cổng; chọn chế độ hiển thị theo tình huống; chẩn đoán lỗi “No signal”.", en: "Match cables to ports; choose a display mode for each situation; diagnose “No signal”." },
        culture: { vi: "Chỉ ghép đôi với thiết bị tin cậy; bảo vệ tài khoản; an toàn điện; giữ gìn thiết bị chung của lớp.", en: "Pair only with trusted devices; protect accounts; electrical safety; take care of shared class equipment." }
      },
      phieu: {
        tomTat: [
          "Wired: USB, HDMI, VGA, DisplayPort, Ethernet. Wireless: Bluetooth (close), Wi-Fi (local network), the Internet (far away).",
          "Projector: plug in the cable, press Source, then Windows + P to choose a display mode.",
          "Four modes: PC screen only, Duplicate, Extend, Second screen only.",
          "Bluetooth: turn it on, find the device, check the PIN, then Send a File or Receive a File."
        ],
        viDu: {
          de: "Your laptop has HDMI. The old projector has only VGA. You want to show a video with sound.",
          buoc: [
            "Step 1 – Use an HDMI to VGA adapter.",
            "Step 2 – VGA has no sound, so add an audio cable to the speakers.",
            "Step 3 – Press Source, choose VGA, then Windows + P and choose Duplicate."
          ]
        },
        cau: [
          { loai: "chon", de: "Which cable carries no sound?", chon: ["HDMI", "VGA", "DisplayPort", "USB-C"], dung: 1, dap: "B. VGA." },
          { loai: "ghep", de: "Match each display mode with its use.", cap: [["Duplicate", "everyone sees the same screen"], ["Extend", "slides on the projector, notes on the laptop"], ["PC screen only", "pause the show"], ["Second screen only", "use only the big screen"]], dap: "1 – a; 2 – b; 3 – c; 4 – d." },
          { loai: "dungSai", de: "Decide whether each statement is true or false.", y: [{ en: "Windows + P opens the display mode menu.", dung: true }, { en: "You can accept pairing even if the two PINs are different.", dung: false }, { en: "Bluetooth is good for sending large videos quickly.", dung: false }, { en: "Smart home devices registered to the cloud can be controlled from far away.", dung: true }], dap: "T – F – F – T." },
          { loai: "tinh", de: "A garden valve opens at 06:00 for 10 minutes and again at 17:30 for 15 minutes. How many minutes of watering per day?", dap: "10 + 15 = 25 minutes." },
          { loai: "giaiThich", de: "Explain in English why the projector says “No signal” and how to fix it.", dap: "The wrong input is selected or the cable is loose. Press Source to choose the right port and plug the cable in again." }
        ],
        nguon: "SGK Tin học 12 (Tin học ứng dụng), Kết nối tri thức với cuộc sống, Bài 22; trang tóm tắt Góc Lý Tin."
      },
      danhGia: {
        vatLi: [
          { vi: "Nối được máy tính với máy chiếu, chọn đúng chế độ hiển thị.", en: "Connects a computer to a projector and picks the right display mode." },
          { vi: "Ghép đôi và gửi được tệp qua Bluetooth.", en: "Pairs devices and sends a file by Bluetooth." },
          { vi: "Nêu được các bước điều khiển thiết bị nhà thông minh và lưu ý an toàn.", en: "States the steps to control smart home devices and the safety points." }
        ],
        ngonNgu: [
          { vi: "Hướng dẫn bạn 3 bước bằng tiếng Anh (First, Then, Finally).", en: "Guides a partner through 3 steps in English (First, Then, Finally)." },
          { vi: "Gọi đúng tên 4 chế độ hiển thị bằng tiếng Anh.", en: "Names the 4 display modes in English." }
        ],
        exit: [
          { vi: "Kể ba loại cáp nối máy tính với thiết bị hiển thị.", en: "Name three cables that connect a computer to a display." },
          { vi: "Vì sao phải so mã PIN khi ghép đôi Bluetooth?", en: "Why must you compare the PINs when pairing by Bluetooth?" }
        ]
      }
    },
    hoatDong: [
      { ten: { vi: "Mở đầu: thiết bị số em từng kết nối", en: "Warm-up: digital devices you have connected" }, slide: [1, 6], tiet: 1,
        mucTieu: { vi: "Nắm mục tiêu; làm quen từ vựng; nhớ lại thiết bị số.", en: "Know the objectives; meet the key words; recall digital devices." },
        noiDung: { vi: "Mục tiêu; năng lực số và AI; bảng 8 từ; câu hỏi khởi động; trò ghép thẻ.", en: "Objectives; digital and AI skills; the 8-word list; the warm-up question; the matching game." },
        sanPham: { vi: "Danh sách thiết bị; kết quả ghép thẻ.", en: "A device list; the matching results." },
        toChuc: {
          chuyenGiao: { vi: "GV giới thiệu bài (slide 1–3), đọc mẫu từ (slide 4), nêu câu hỏi (slide 5), luật ghép thẻ (slide 6).", en: "T introduces the lesson (slides 1–3), models the words (slide 4), asks the question (slide 5) and explains the matching game (slide 6).", noi: [["Which devices have you connected to a computer?", "Em đã kết nối thiết bị nào với máy tính?"]] },
          thucHien: { vi: "Cặp đôi kể tên thiết bị; chơi ghép thẻ.", en: "Pairs list devices; they play the matching game.", noi: [["I connected a printer with a USB cable.", "Em đã nối máy in bằng cáp USB."]] },
          baoCao: { vi: "Vài cặp trả lời.", en: "Some pairs answer.", noi: [["My headphones use Bluetooth.", "Tai nghe của em dùng Bluetooth."]] },
          ketLuan: { vi: "GV chốt khái niệm thiết bị số, vào bài.", en: "T sums up what a digital device is and starts the lesson.", noi: [["Today we practise three kinds of connection.", "Hôm nay ta thực hành ba kiểu kết nối."]] }
        } },
      { ten: { vi: "Nhiệm vụ 1: nối máy tính với máy chiếu", en: "Task 1: laptop to projector" }, slide: [7, 11], tiet: 1,
        mucTieu: { vi: "Phân biệt các cách kết nối; nối máy tính với máy chiếu và chọn chế độ hiển thị.", en: "Tell the kinds of connection apart; connect a laptop to a projector and pick a display mode." },
        noiDung: { vi: "Bảng các cách kết nối, kết nối từ xa; năm bước, Hình 22.1; bốn chế độ; chương trình chọn cáp.", en: "The connection table and remote links; five steps, Figure 22.1; four modes; the cable planner program." },
        sanPham: { vi: "Máy chiếu hiện hình; nhóm chọn đúng chế độ cho từng tình huống.", en: "The projector shows the picture; groups pick the right mode for each case." },
        toChuc: {
          chuyenGiao: { vi: "GV giảng bảng kết nối (slide 7), các bước (slide 8), bốn chế độ (slide 9), chạy chương trình (slide 10).", en: "T explains the connection table (slide 7), the steps (slide 8) and the four modes (slide 9) and runs the program (slide 10).", noi: [["Press Windows + P to choose a mode.", "Nhấn Windows + P để chọn chế độ."]] },
          thucHien: { vi: "Từng nhóm lần lượt nối máy, chọn nguồn vào, thử bốn chế độ.", en: "Groups take turns to connect, choose the input and try all four modes.", noi: [["First, plug in the HDMI cable.", "Trước hết, cắm cáp HDMI."]] },
          baoCao: { vi: "Nhóm trình chiếu thử; cả lớp chơi Đúng/Sai (slide 11).", en: "Groups test their projection; the class plays true/false (slide 11).", noi: [["We chose Extend to see our notes.", "Nhóm em chọn Mở rộng để xem ghi chú."]] },
          ketLuan: { vi: "GV chốt quy trình và cách sửa lỗi No signal.", en: "T sums up the process and the No signal fix.", noi: [["No signal? Check Source and the cable.", "Báo No signal? Kiểm tra nguồn vào và cáp."]] }
        } },
      { ten: { vi: "Nhiệm vụ 2, 3: Bluetooth và nhà thông minh", en: "Tasks 2 and 3: Bluetooth and the smart home" }, slide: [12, 16], tiet: 2,
        mucTieu: { vi: "Ghép đôi, gửi nhận tệp qua Bluetooth; nêu các bước điều khiển thiết bị nhà thông minh; kết nối an toàn.", en: "Pair devices and send and receive files by Bluetooth; state the steps to control smart home devices; connect safely." },
        noiDung: { vi: "Ghép đôi, gửi tệp, Hình 22.2; bốn bước nhà thông minh, Hình 22.3; chương trình lập lịch; lỗi thường gặp; luyện tập, vận dụng.", en: "Pairing and sending, Figure 22.2; four smart home steps, Figure 22.3; the schedule program; common mistakes; practice and application." },
        sanPham: { vi: "Tệp gửi thành công; lịch hẹn giờ của nhóm.", en: "A file sent successfully; the group's schedule." },
        toChuc: {
          chuyenGiao: { vi: "GV hướng dẫn Bluetooth (slide 12), nhà thông minh (slide 13), lập lịch (slide 14), lỗi (slide 15).", en: "T guides Bluetooth (slide 12), the smart home (slide 13), the schedule (slide 14) and mistakes (slide 15).", noi: [["Check that both PINs are the same.", "Kiểm tra hai mã PIN giống nhau."]] },
          thucHien: { vi: "Cặp đôi ghép đôi điện thoại – máy tính, gửi một ảnh; nhóm lập lịch tưới cây.", en: "Pairs pair a phone with a computer and send a photo; groups plan a watering schedule.", noi: [["I'm sending the photo now.", "Em đang gửi ảnh."]] },
          baoCao: { vi: "Cặp đôi báo kết quả và nơi lưu tệp.", en: "Pairs report the result and where the file was saved.", noi: [["The file is in the Download folder.", "Tệp nằm trong thư mục Download."]] },
          ketLuan: { vi: "GV chốt quy trình và lưu ý an toàn (slide 16).", en: "T sums up the process and the safety points (slide 16).", noi: [["Turn off Bluetooth when you don't use it.", "Tắt Bluetooth khi không dùng."]] }
        } },
      { ten: { vi: "Luyện tập và củng cố", en: "Practice and review" }, slide: [17, 18], tiet: 2,
        mucTieu: { vi: "Củng cố kiến thức cả bài.", en: "Consolidate the lesson." },
        noiDung: { vi: "Hộp quà 6 ô; ô chữ PAIR.", en: "A 6-box game; the PAIR crossword." },
        sanPham: { vi: "Đáp án hộp quà; từ khoá PAIR.", en: "Mystery box answers; the keyword PAIR." },
        toChuc: {
          chuyenGiao: { vi: "GV nêu luật hộp quà (slide 17) và ô chữ (slide 18).", en: "T explains the mystery boxes (slide 17) and the crossword (slide 18).", noi: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]] },
          thucHien: { vi: "Nhóm chọn hộp, trả lời, giải ô chữ.", en: "Groups pick boxes, answer and solve the crossword.", noi: [["Answer in English if you can.", "Trả lời bằng tiếng Anh nếu được."]] },
          baoCao: { vi: "Nhóm trả lời, cả lớp nhận xét.", en: "Groups answer and the class comments.", noi: [["Do you agree?", "Các em có đồng ý không?"]] },
          ketLuan: { vi: "GV tổng hợp điểm, chữa câu sai.", en: "T totals the points and corrects wrong answers.", noi: [["Well done, everyone.", "Cả lớp làm tốt lắm."]] }
        } },
      { ten: { vi: "Tổng kết và giao nhiệm vụ về nhà", en: "Summary and homework" }, slide: [19, 20], tiet: 2,
        mucTieu: { vi: "Hệ thống ý chính; giao nhiệm vụ.", en: "Review the key points; set homework." },
        noiDung: { vi: "Ghi nhớ; thực hành ở nhà; chuẩn bị Bài 23.", en: "Key points; practice at home; preparing for Lesson 23." },
        sanPham: { vi: "Phiếu ra lớp; nhiệm vụ về nhà.", en: "Exit tickets; homework." },
        toChuc: {
          chuyenGiao: { vi: "GV chiếu ghi nhớ và nhiệm vụ (slide 19).", en: "T shows the key points and homework (slide 19).", noi: [["Let's review the key points.", "Cùng ôn lại ý chính."]] },
          thucHien: { vi: "HS làm phiếu ra lớp.", en: "Ss do the exit ticket.", noi: [["Write your answers on the exit ticket.", "Viết câu trả lời vào phiếu ra lớp."]] },
          baoCao: { vi: "Hai HS đọc phiếu ra lớp.", en: "Two Ss read their exit tickets.", noi: [["Read your answer, please.", "Đọc câu trả lời của em."]] },
          ketLuan: { vi: "GV nhận xét, dặn chuẩn bị Bài 23 (slide 20).", en: "T comments and asks Ss to prepare Lesson 23 (slide 20).", noi: [["Next lesson we plan a website.", "Bài sau ta chuẩn bị xây dựng trang web."]] }
        } }
    ]
  },
  slides: [
    /* 1 */ { bia: true, phut: 2,
      hd: { vi: "Chủ đề 5. Hướng nghiệp với tin học", en: "Topic 5. Careers in informatics" },
      tieu: { vi: "Bài 22. Thực hành kết nối các thiết bị số", en: "Lesson 22. Practice: connecting digital devices" },
      khoi: [
        { p: { vi: "Tin học 12 · Tin học ứng dụng · Kết nối tri thức", en: "Informatics 12 · Applied Informatics · Connecting knowledge with life" } },
        { p: { vi: "Thời lượng: 2 tiết", en: "Time: 2 periods" } }
      ],
      giang: [
        ["Good morning, class. Today we connect real devices.", "Chào cả lớp. Hôm nay ta kết nối các thiết bị thật."],
        ["These are skills IT support staff use every day.", "Đây là kĩ năng nhân viên hỗ trợ kĩ thuật dùng hằng ngày."]
      ]
    },
    /* 2 */ { phut: 2,
      hd: { vi: "Mục tiêu · Objectives", en: "Objectives" },
      tieu: { vi: "Sau bài học, em sẽ…", en: "By the end of this lesson, you will be able to…" },
      khoi: [
        { ds: [
          { vi: "Kết nối được máy tính với máy chiếu, ti vi và chọn chế độ hiển thị phù hợp.", en: "Connect a computer to a projector or TV and choose a suitable display mode." },
          { vi: "Ghép đôi điện thoại với máy tính qua Bluetooth để truyền tệp.", en: "Pair a phone with a computer by Bluetooth to transfer files." },
          { vi: "Biết dùng điện thoại điều khiển một số thiết bị nhà thông minh.", en: "Know how to control some smart home devices with a phone." },
          { vi: "Kết nối an toàn: chỉ ghép nối với thiết bị tin cậy, bảo vệ tài khoản.", en: "Connect safely: pair only with trusted devices and protect accounts." }
        ] }
      ],
      giang: [["Every step today is hands-on.", "Mọi bước hôm nay đều là thực hành."]]
    },
    /* 3 */ { phut: 2,
      hd: { vi: "Năng lực số & AI trong bài", en: "Digital skills & AI in this lesson" },
      tieu: { vi: "Năng lực số và trí tuệ nhân tạo (AI)", en: "Digital competence and artificial intelligence (AI)" },
      khoi: [
        { bang: {
          dau: [{ vi: "Năng lực", en: "Skill" }, { vi: "Mã PPCT", en: "Syllabus code" }, { vi: "Em sẽ làm gì?", en: "What will you do?" }],
          hang: [
            [{ vi: "Năng lực số", en: "Digital skills" }, "—", { vi: "Kết nối thiết bị, xử lí lỗi kết nối, truyền tệp, ghép nối an toàn.", en: "Connect devices, fix connection problems, transfer files, pair safely." }],
            [{ vi: "AI", en: "AI" }, "—", { vi: "Thiết bị nhà thông minh dùng trợ lí giọng nói, kịch bản tự động; em tìm hiểu lợi ích và rủi ro.", en: "Smart home devices use voice assistants and automatic routines; you look at their benefits and risks." }]
          ] } }
      ],
      giang: [["Smart devices make life easier, but they need strong passwords.", "Thiết bị thông minh giúp cuộc sống dễ hơn nhưng cần mật khẩu mạnh."]]
    },
    /* 4 */ { phut: 3,
      hd: { vi: "Từ vựng · Vocabulary", en: "Vocabulary" },
      tieu: { vi: "Từ vựng của bài", en: "Key words of the lesson" },
      khoi: [
        { bang: {
          dau: [{ vi: "Từ", en: "Word" }, { vi: "Phát âm", en: "Pronunciation" }, { vi: "Nghĩa", en: "Meaning" }],
          hang: [
            ["connect", "/kəˈnekt/", "kết nối"],
            ["cable", "/ˈkeɪbl/", "cáp, dây cáp"],
            ["port", "/pɔːt/", "cổng (kết nối)"],
            ["projector", "/prəˈdʒektə/", "máy chiếu"],
            ["display mode", "/dɪˈspleɪ məʊd/", "chế độ hiển thị"],
            ["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản (hai màn hình giống nhau)"],
            ["extend", "/ɪkˈstend/", "mở rộng"],
            ["pair", "/peə/", "ghép đôi"]
          ] } }
      ],
      tu: [["duplicate", "/ˈdjuːplɪkeɪt/", "nhân bản"], ["pair", "/peə/", "ghép đôi"]],
      giang: [["You will see these words on the Windows screen.", "Em sẽ thấy các từ này trên màn hình Windows."]],
      lenh: [["Repeat after me.", "Nhắc lại theo thầy."]]
    },
    /* 5 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Em đã kết nối những thiết bị số nào với máy tính?", en: "Which digital devices have you connected to a computer?" },
      khoi: [
        { cot: [
          [{ p: { vi: "Thiết bị số là thiết bị làm việc với dữ liệu dạng số (dãy bit). Hãy kể tên một số thiết bị số mà em đã từng kết nối với máy tính.", en: "A digital device works with digital data (bits). Name some digital devices you have connected to a computer." } }],
          [{ hoi: { cau: { vi: "Thiết bị nào thường kết nối với máy tính qua Bluetooth?", en: "Which device usually connects to a computer by Bluetooth?" }, chon: [{ vi: "Máy chiếu đời cũ", en: "An old projector" }, { vi: "Tai nghe không dây", en: "Wireless headphones" }, { vi: "Ổ đĩa DVD gắn trong", en: "An internal DVD drive" }], dung: 1, giai: { vi: "Các thiết bị thường gặp: bàn phím, chuột, máy in, loa, tai nghe, ổ cứng gắn ngoài, ổ USB, máy ảnh số, điện thoại, máy chiếu.", en: "Common ones: keyboard, mouse, printer, speakers, headphones, external drive, USB stick, digital camera, phone, projector." } } }]
        ] }
      ],
      giang: [["Some devices use cables, others are wireless.", "Có thiết bị dùng cáp, có thiết bị không dây."]]
    },
    /* 6 */ { phut: 4,
      hd: { vi: "Khởi động · Warm-up", en: "Warm-up" },
      tieu: { vi: "Trò chơi khởi động: Ghép thẻ từ", en: "Warm-up game: Match the cards" },
      khoi: [
        { troChoi: { loai: "ghepThe", cap: [
          ["HDMI", "hình và tiếng số tới ti vi, máy chiếu"],
          ["VGA", "hình tương tự, không có tiếng"],
          ["USB", "nối điện thoại, máy in; sạc pin"],
          ["Ethernet (RJ45)", "nối máy tính với bộ định tuyến"],
          ["Bluetooth", "không dây, khoảng cách gần"],
          ["Wi-Fi", "không dây trong mạng cục bộ"]
        ] } }
      ],
      giang: [["Match each connection with what it does.", "Ghép mỗi kiểu kết nối với công dụng."]]
    },
    /* 7 */ { phut: 6,
      hd: { vi: "Tiết 1 · 1. Các cách kết nối thiết bị số", en: "Period 1 · 1. Ways to connect digital devices" },
      tieu: { vi: "Có dây, không dây và kết nối từ xa", en: "Wired, wireless and remote links" },
      khoi: [
        { bang: {
          dau: [{ vi: "Cách kết nối", en: "Connection" }, { vi: "Thường dùng để", en: "Used for" }],
          hang: [
            [{ vi: "Cáp USB (USB-A, USB-C)", en: "USB cable (USB-A, USB-C)" }, { vi: "Điện thoại, máy in, ổ USB; truyền dữ liệu, sạc pin", en: "Phones, printers, USB sticks; data and charging" }],
            [{ vi: "Cáp HDMI", en: "HDMI cable" }, { vi: "Hình và tiếng số chất lượng cao tới ti vi, máy chiếu", en: "High-quality digital picture and sound to TVs and projectors" }],
            [{ vi: "Cáp VGA (15 chân)", en: "VGA cable (15 pins)" }, { vi: "Hình tương tự tới máy chiếu đời cũ, không truyền tiếng", en: "Analogue picture to older projectors, no sound" }],
            [{ vi: "Cáp DisplayPort", en: "DisplayPort cable" }, { vi: "Hình, tiếng độ phân giải cao tới màn hình", en: "High-resolution picture and sound to monitors" }],
            [{ vi: "Cáp mạng Ethernet (RJ45)", en: "Ethernet cable (RJ45)" }, { vi: "Nối máy tính với bộ chuyển mạch, bộ định tuyến", en: "Computer to switch or router" }],
            [{ vi: "Bluetooth", en: "Bluetooth" }, { vi: "Không dây, gần (khoảng 10 m), tệp nhỏ", en: "Wireless, short range (about 10 m), small files" }],
            [{ vi: "Wi-Fi", en: "Wi-Fi" }, { vi: "Không dây trong mạng cục bộ, truy cập Internet", en: "Wireless in a local network, Internet access" }]
          ] } },
        { p: { vi: "**Kết nối từ xa:** hai thiết bị trao đổi dữ liệu qua Internet, thường qua máy chủ đám mây (điều khiển máy tính từ xa, lưu trữ đám mây, nhà thông minh). Cần tài khoản, mật khẩu mạnh và cấp quyền cẩn thận.", en: "**Remote links:** two devices exchange data over the Internet, usually through a cloud server (remote desktop, cloud storage, smart home). You need an account, a strong password and careful permissions." } }
      ],
      giang: [["Look at the ports on your laptop. Which ones can you name?", "Nhìn các cổng trên máy tính. Em gọi tên được cổng nào?"]]
    },
    /* 8 */ { phut: 7,
      hd: { vi: "Tiết 1 · 2. Nhiệm vụ 1", en: "Period 1 · 2. Task 1" },
      tieu: { vi: "Kết nối máy tính với máy chiếu", en: "Connecting a laptop to a projector" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Xác định cổng hai thiết bị (HDMI hay VGA), chuẩn bị cáp; máy chỉ có USB-C hoặc mini HDMI thì cần bộ chuyển đổi.", en: "Check the ports on both devices (HDMI or VGA) and get the cable; a laptop with only USB-C or mini HDMI needs an adapter." },
            { vi: "Cắm cáp vào hai thiết bị. Dùng VGA thì nối thêm cáp âm thanh tới loa.", en: "Plug the cable into both devices. With VGA, add an audio cable to the speakers." },
            { vi: "Bật máy chiếu, nhấn **Source** (hoặc **Input**) chọn đúng nguồn vào (HDMI 1, HDMI 2, VGA).", en: "Turn on the projector and press **Source** (or **Input**) to choose the right input (HDMI 1, HDMI 2, VGA)." },
            { vi: "Trên máy tính nhấn `Windows + P`, chọn chế độ hiển thị.", en: "On the laptop press `Windows + P` and choose a display mode." },
            { vi: "Hình mờ hoặc tràn khung: nháy phải màn hình nền → **Display settings** → chọn độ phân giải phù hợp.", en: "Blurry or cut-off picture: right-click the desktop → **Display settings** → choose a suitable resolution." }
          ] }],
          [{ hinh: "tin12-bai22/tin12-h22-1.svg", alt: "Máy tính nối máy chiếu và bốn chế độ hiển thị khi nhấn Windows + P", chu: { vi: "Hình 22.1. Nối máy chiếu và bốn chế độ hiển thị", en: "Figure 22.1. A projector and the four display modes" } }]
        ] }
      ],
      giang: [["Always choose the input on the projector first.", "Luôn chọn nguồn vào trên máy chiếu trước."]],
      lenh: [["Group one, connect the laptop now.", "Nhóm một, nối máy tính ngay bây giờ."]]
    },
    /* 9 */ { phut: 7,
      hd: { vi: "Tiết 1 · Bốn chế độ hiển thị", en: "Period 1 · Four display modes" },
      tieu: { vi: "Chọn chế độ theo tình huống", en: "Choosing a mode for each situation" },
      khoi: [
        { bang: {
          dau: [{ vi: "Chế độ", en: "Mode" }, { vi: "Hiển thị", en: "What you see" }, { vi: "Dùng khi", en: "Use it when" }],
          hang: [
            [{ vi: "Chỉ màn hình PC", en: "PC screen only" }, { vi: "Chỉ màn hình máy tính có hình", en: "Only the laptop screen" }, { vi: "Tạm dừng trình chiếu", en: "Pausing the show" }],
            [{ vi: "Nhân bản", en: "Duplicate" }, { vi: "Hai màn hình cùng nội dung", en: "Both screens the same" }, { vi: "Cả lớp cùng xem, người trình bày vẫn nhìn máy tính", en: "Everyone watches; the presenter still sees the laptop" }],
            [{ vi: "Mở rộng", en: "Extend" }, { vi: "Hai màn hình ghép thành một, kéo cửa sổ qua lại", en: "One wide desktop; drag windows across" }, { vi: "Chiếu ở màn ngoài, xem ghi chú ở máy tính", en: "Slides outside, notes on the laptop" }],
            [{ vi: "Chỉ màn hình thứ hai", en: "Second screen only" }, { vi: "Chỉ màn hình ngoài có hình", en: "Only the external screen" }, { vi: "Dùng màn hình lớn thay hẳn", en: "Using the big screen instead" }]
          ] } },
        { p: { vi: "**Mở rộng:** ti vi, máy chiếu đời mới có thể chiếu không dây – nhấn `Windows + K`, chọn tên thiết bị, nhập mã nếu được hỏi.", en: "**Extension:** newer TVs and projectors can show your screen wirelessly – press `Windows + K`, choose the device and enter the code if asked." } }
      ],
      giang: [["Which mode lets you read your notes while the class sees the slides?", "Chế độ nào cho em đọc ghi chú trong khi lớp xem trang chiếu?"]],
      hoiGV: [["Which mode do teachers use most?", "Giáo viên dùng chế độ nào nhiều nhất?", "Thường là Nhân bản; khi cần ghi chú thì Mở rộng."]]
    },
    /* 10 */ { them: true, phut: 5,
      hd: { vi: "Tiết 1 · Thực hành · Practice", en: "Period 1 · Hands-on" },
      tieu: { vi: "Chọn cáp nào? (Python)", en: "Which cable do I need? (Python)" },
      khoi: [
        { p: { vi: "Gõ từng cặp `cổng-máy-tính cổng-thiết-bị-hiển-thị`, cách nhau dấu phẩy (HDMI, VGA, DP, USB-C). Chương trình gợi ý cáp hoặc bộ chuyển đổi và nhắc cáp âm thanh khi có VGA.", en: "Type each pair `laptop-port display-port`, separated by commas (HDMI, VGA, DP, USB-C). The program suggests a cable or adapter and reminds you of an audio cable when VGA is involved." } },
        { py: "# Cable planner: laptop port -> display port\nAUDIO = {\"HDMI\": True, \"DP\": True, \"USB-C\": True, \"VGA\": False}\nnames = {\"DP\": \"DisplayPort\"}\nline = input(\"Pairs 'laptop display', comma-separated (HDMI, VGA, DP, USB-C): \")\nfor pair in line.split(\",\"):\n    p = pair.upper().split()\n    if len(p) != 2 or p[0] not in AUDIO or p[1] not in AUDIO:\n        print(\"Skipped '\" + pair.strip() + \"' - use two of: HDMI VGA DP USB-C\")\n        continue\n    a, b = p\n    na, nb = names.get(a, a), names.get(b, b)\n    if a == b:\n        msg = \"use one \" + na + \" cable\"\n    elif a == \"USB-C\":\n        msg = \"use a USB-C to \" + nb + \" adapter (the USB-C port must support video)\"\n    else:\n        msg = \"use an adapter from \" + na + \" to \" + nb\n    print(na, \"->\", nb + \":\", msg)\n    if not AUDIO[a] or not AUDIO[b]:\n        print(\"   VGA carries no sound: add a 3.5 mm audio cable to the speakers\")\n    print(\"   Then press Source on the display and Windows + P on the laptop\")", vao: "HDMI HDMI, USB-C HDMI, HDMI VGA" },
        { p: { vi: "Hãy thử với cổng thật của máy tính và máy chiếu trong lớp.", en: "Try it with the real ports of the class laptop and projector." } }
      ],
      giang: [["Check the ports before you buy a cable.", "Kiểm tra cổng trước khi mua cáp."]],
      lenh: [["Enter the ports you can see on our devices.", "Nhập các cổng em thấy trên thiết bị của lớp."]]
    },
    /* 11 */ { phut: 3,
      hd: { vi: "Tiết 1 · Luyện tập · Practice", en: "Period 1 · Practice" },
      tieu: { vi: "Đúng hay sai?", en: "True or false?" },
      khoi: [
        { troChoi: { loai: "dungSai", giay: 20, cau: [
          { vi: "Cáp VGA truyền cả hình và tiếng.", en: "A VGA cable carries picture and sound.", dung: false, giai: { vi: "VGA chỉ truyền hình; cần thêm cáp âm thanh.", en: "VGA carries only the picture; add an audio cable." } },
          { vi: "Máy chiếu báo No signal có thể do chọn sai nguồn vào.", en: "No signal can mean the wrong input is selected.", dung: true },
          { vi: "Chế độ Mở rộng hiện cùng nội dung trên hai màn hình.", en: "Extend shows the same content on both screens.", dung: false, giai: { vi: "Đó là Nhân bản.", en: "That is Duplicate." } },
          { vi: "`Windows + P` mở bảng chọn chế độ hiển thị.", en: "`Windows + P` opens the display mode menu.", dung: true }
        ] } }
      ],
      giang: [["True or false? Correct the false ones in English.", "Đúng hay sai? Sửa câu sai bằng tiếng Anh."]]
    },
    /* 12 */ { phut: 6,
      hd: { vi: "Tiết 2 · 3. Nhiệm vụ 2", en: "Period 2 · 3. Task 2" },
      tieu: { vi: "Ghép đôi điện thoại với máy tính qua Bluetooth", en: "Pairing a phone with a computer by Bluetooth" },
      khoi: [
        { cot: [
          [{ p: { vi: "**a) Ghép đôi**", en: "**a) Pairing**" } },
          { so: [
            { vi: "Bật Bluetooth trên điện thoại, cho phép thiết bị khác tìm thấy.", en: "Turn on Bluetooth on the phone and make it visible." },
            { vi: "Máy tính: **Settings → Bluetooth & devices → Add device → Bluetooth**.", en: "Computer: **Settings → Bluetooth & devices → Add device → Bluetooth**." },
            { vi: "Chọn tên điện thoại; so mã PIN hai bên giống nhau rồi xác nhận trên cả hai.", en: "Choose the phone; check both PINs match, then confirm on both." }
          ] },
          { p: { vi: "**b) Gửi tệp:** nháy phải biểu tượng Bluetooth → **Send a File** → chọn điện thoại → **Browse** chọn tệp → điện thoại chạm **Chấp nhận**. Nhận tệp: chọn **Receive a File**, gửi từ điện thoại (Chia sẻ → Bluetooth).", en: "**b) Sending:** right-click the Bluetooth icon → **Send a File** → choose the phone → **Browse** for the file → tap **Accept** on the phone. Receiving: choose **Receive a File**, then share from the phone (Share → Bluetooth)." } }],
          [{ hinh: "tin12-bai22/tin12-h22-2.svg", alt: "Sơ đồ ghép đôi điện thoại với máy tính qua Bluetooth", chu: { vi: "Hình 22.2. Ghép đôi qua Bluetooth", en: "Figure 22.2. Bluetooth pairing" } },
          { p: { vi: "Tên mục có thể khác tuỳ phiên bản Windows và hãng điện thoại.", en: "Menu names may differ with the Windows version and phone brand." } }]
        ] }
      ],
      giang: [["Different PINs? Do not accept. Someone else may be trying to connect.", "Mã khác nhau? Không chấp nhận. Có thể người lạ đang kết nối."]],
      lenh: [["Work in pairs and send one photo.", "Làm theo cặp và gửi một ảnh."]]
    },
    /* 13 */ { phut: 7,
      hd: { vi: "Tiết 2 · 4. Nhiệm vụ 3", en: "Period 2 · 4. Task 3" },
      tieu: { vi: "Điều khiển thiết bị nhà thông minh bằng điện thoại", en: "Controlling smart home devices with a phone" },
      khoi: [
        { cot: [
          [{ so: [
            { vi: "Cài phần mềm của nhà sản xuất từ kho ứng dụng chính thức, tạo tài khoản, đăng nhập.", en: "Install the maker's app from the official store, create an account and sign in." },
            { vi: "Kết nối Wi-Fi trong nhà (bật Bluetooth nếu ứng dụng yêu cầu). Việc đấu nối điện do người lớn hoặc thợ điện làm.", en: "Join the home Wi-Fi (turn on Bluetooth if the app asks). Wiring is done by an adult or an electrician." },
            { vi: "Đăng kí thiết bị lên đám mây: nhấn giữ nút đến khi đèn nháy, chọn **Thêm thiết bị**, nhập mật khẩu Wi-Fi.", en: "Register the device to the cloud: hold its button until the light blinks, choose **Add device** and enter the Wi-Fi password." },
            { vi: "Đặt tên, bật/tắt thử, hẹn giờ (van mở 6:00 trong 10 phút) hoặc kịch bản (18:30 bật đèn).", en: "Name it, test on/off, set a timer (valve opens at 6:00 for 10 minutes) or a routine (light on at 18:30)." }
          ] }],
          [{ hinh: "tin12-bai22/tin12-h22-3.svg", alt: "Điện thoại điều khiển thiết bị nhà thông minh qua Internet và đám mây", chu: { vi: "Hình 22.3. Điều khiển qua Internet và đám mây", en: "Figure 22.3. Control over the Internet and the cloud" } },
          { p: { vi: "Lệnh đi từ điện thoại qua Internet tới máy chủ nhà sản xuất rồi tới thiết bị, nên điều khiển được cả khi ở xa nhà.", en: "Commands go from the phone over the Internet to the maker's server, then to the device, so it works even far from home." } }]
        ] }
      ],
      giang: [["Change the default password before you use the app.", "Đổi mật khẩu mặc định trước khi dùng ứng dụng."]]
    },
    /* 14 */ { them: true, phut: 6,
      hd: { vi: "Tiết 2 · Thực hành · Practice", en: "Period 2 · Hands-on" },
      tieu: { vi: "Lập lịch hẹn giờ nhà thông minh (Python)", en: "Planning a smart home schedule (Python)" },
      khoi: [
        { p: { vi: "Gõ từng thiết bị theo dạng `Tên HH:MM số-phút`, cách nhau dấu chấm phẩy. Chương trình sắp xếp theo giờ, tính giờ kết thúc, cảnh báo hai lịch trùng của cùng thiết bị và thiết bị bật quá lâu.", en: "Type each device as `Name HH:MM minutes`, separated by semicolons. The program sorts by time, works out end times and warns about overlapping times for one device and devices left on too long." } },
        { py: "# Smart home schedule: device start time and minutes on\nline = input(\"Device HH:MM minutes; ... \")\njobs = []\nfor part in line.split(\";\"):\n    w = part.split()\n    if len(w) < 3 or \":\" not in w[-2]:\n        if part.strip():\n            print(\"Skipped '\" + part.strip() + \"' - write: Name HH:MM minutes\")\n        continue\n    try:\n        h, m = [int(x) for x in w[-2].split(\":\")]\n        mins = int(w[-1])\n    except ValueError:\n        print(\"Skipped '\" + part.strip() + \"' - time and minutes must be numbers\")\n        continue\n    if not (0 <= h < 24 and 0 <= m < 60) or mins <= 0:\n        print(\"Skipped '\" + part.strip() + \"' - check the time\")\n        continue\n    start = h * 60 + m\n    jobs.append((start, start + mins, \" \".join(w[:-2])))\njobs.sort()\ndef hm(t):\n    t %= 1440\n    return str(t // 60).zfill(2) + \":\" + str(t % 60).zfill(2)\nfor s, e, n in jobs:\n    print(hm(s), \"-\", hm(e), n, \"(\" + str(e - s) + \" min)\")\nfor i in range(len(jobs)):\n    for j in range(i + 1, len(jobs)):\n        a, b = jobs[i], jobs[j]\n        if a[2].lower() == b[2].lower() and b[0] < a[1]:\n            print(\"Warning:\", a[2], \"has two times that overlap\")\nfor s, e, n in jobs:\n    if e - s > 120:\n        print(\"Check:\", n, \"stays on for more than 2 hours\")\nif not jobs:\n    print(\"Example: Valve 06:00 10; Light 18:30 300\")", vao: "Garden valve 06:00 10; Living room light 18:30 300; Garden valve 06:05 15" },
        { p: { vi: "Ứng dụng thật cũng kiểm tra lịch trùng như vậy trước khi lưu.", en: "Real apps run similar checks before they save a schedule." } }
      ],
      giang: [["Fix the overlap, then run it again.", "Sửa lịch trùng rồi chạy lại."]],
      lenh: [["Plan a watering schedule for your family's garden.", "Lập lịch tưới cây cho vườn nhà em."]]
    },
    /* 15 */ { phut: 7,
      hd: { vi: "Tiết 2 · Lỗi thường gặp", en: "Period 2 · Common mistakes" },
      tieu: { vi: "Lỗi thường gặp và cách khắc phục", en: "Common mistakes and fixes" },
      khoi: [
        { bang: {
          dau: [{ vi: "Lỗi", en: "Problem" }, { vi: "Cách khắc phục", en: "Fix" }],
          hang: [
            [{ vi: "Máy chiếu báo “No signal”", en: "The projector says “No signal”" }, { vi: "Nhấn Source chọn đúng cổng, cắm lại cáp", en: "Press Source for the right port and plug the cable in again" }],
            [{ vi: "Chọn nhầm Mở rộng, máy chiếu chỉ hiện màn hình nền", en: "Extend by mistake; the projector shows only the desktop" }, { vi: "Chọn Nhân bản hoặc kéo cửa sổ sang màn hình thứ hai", en: "Choose Duplicate or drag the window to the second screen" }],
            [{ vi: "Không tìm thấy điện thoại khi thêm Bluetooth", en: "The phone is not found when adding Bluetooth" }, { vi: "Bật Bluetooth, cho phép tìm thấy, để hai máy gần nhau", en: "Turn on Bluetooth, make it visible, keep the devices close" }],
            [{ vi: "Chấp nhận ghép đôi khi mã khác nhau hoặc từ thiết bị lạ", en: "Accepting pairing with different codes or from a stranger's device" }, { vi: "Chỉ ghép đôi thiết bị mình biết; tắt Bluetooth khi không dùng", en: "Pair only with devices you know; turn Bluetooth off when not in use" }],
            [{ vi: "Giữ mật khẩu mặc định của ứng dụng nhà thông minh", en: "Keeping the default password of the smart home app" }, { vi: "Đặt mật khẩu mạnh, không chia sẻ tài khoản", en: "Set a strong password and don't share the account" }]
          ] } }
      ],
      giang: [["Most problems are fixed by checking the input and the cable.", "Phần lớn lỗi được sửa bằng cách kiểm tra nguồn vào và cáp."]]
    },
    /* 16 */ { phut: 4,
      hd: { vi: "Tiết 2 · Luyện tập – Vận dụng", en: "Period 2 · Practice and application" },
      tieu: { vi: "Thực hành thêm ở lớp và ở nhà", en: "More practice in class and at home" },
      khoi: [
        { cot: [
          [{ p: { vi: "**Luyện tập**", en: "**Practice**" } },
          { ds: [
            { vi: "Truyền một ảnh từ điện thoại sang máy tính qua Bluetooth (Receive a File).", en: "Send a photo from a phone to the computer by Bluetooth (Receive a File)." },
            { vi: "Ghép đôi hai điện thoại và truyền một bộ ảnh. Bluetooth chậm, chỉ hợp tệp nhỏ.", en: "Pair two phones and send a set of photos. Bluetooth is slow, so it suits small files." }
          ] }],
          [{ p: { vi: "**Vận dụng**", en: "**Application**" } },
          { ds: [
            { vi: "Kết nối máy tính với ti vi, máy chiếu hỗ trợ chiếu không dây (`Windows + K`).", en: "Connect a computer to a TV or projector that supports wireless display (`Windows + K`)." },
            { vi: "Tìm hiểu cách kết nối vòng đeo tay, đồng hồ thông minh với điện thoại (ứng dụng của hãng, Bluetooth).", en: "Find out how a fitness band or smartwatch connects to a phone (the maker's app, Bluetooth)." }
          ] }]
        ] }
      ],
      giang: [["Health data from a smartwatch is personal; protect it.", "Dữ liệu sức khoẻ từ đồng hồ là thông tin cá nhân; hãy bảo vệ nó."]]
    },
    /* 17 */ { phut: 4,
      hd: { vi: "Luyện tập · Practice", en: "Practice" },
      tieu: { vi: "Hộp quà bí mật", en: "Mystery boxes" },
      khoi: [
        { troChoi: { loai: "hopQua", o: [
          { cau: { vi: "Kể ba loại cáp nối máy tính với thiết bị hiển thị.", en: "Name three cables for a display." }, dap: { vi: "HDMI, VGA, DisplayPort (USB-C có hỗ trợ hình).", en: "HDMI, VGA, DisplayPort (USB-C with video support)." } },
          { cau: { vi: "Muốn chiếu bài và xem ghi chú riêng ở máy tính, chọn chế độ nào?", en: "Slides on the projector, notes on the laptop: which mode?" }, chon: [{ vi: "Nhân bản", en: "Duplicate" }, { vi: "Mở rộng", en: "Extend" }, { vi: "Chỉ màn hình PC", en: "PC screen only" }], dung: 1, dap: { vi: "Mở rộng.", en: "Extend." } },
          { cau: { vi: "Vì sao phải so mã PIN khi ghép đôi?", en: "Why compare the PINs when pairing?" }, dap: { vi: "Để chắc đang ghép với đúng thiết bị, tránh kẻ xấu kết nối.", en: "To be sure it is the right device and stop strangers connecting." } },
          { qua: { vi: "Cả nhóm được cộng 1 điểm!", en: "Your group gets one bonus point!" } },
          { cau: { vi: "Vì sao điều khiển được đèn khi đang ở xa nhà?", en: "Why can you control the light from far away?" }, dap: { vi: "Thiết bị đã đăng kí lên đám mây; lệnh đi qua Internet tới máy chủ rồi tới thiết bị.", en: "It is registered to the cloud; commands go over the Internet to the server, then to the device." } },
          { cau: { vi: "Máy chiếu báo No signal, em làm gì?", en: "The projector says No signal. What do you do?" }, dap: { vi: "Nhấn Source chọn đúng cổng, kiểm tra cáp.", en: "Press Source for the right port and check the cable." } }
        ] } }
      ],
      giang: [["Each group chooses a box.", "Mỗi nhóm chọn một hộp."]]
    },
    /* 18 */ { phut: 4,
      hd: { vi: "Củng cố · Review", en: "Review" },
      tieu: { vi: "Trò chơi củng cố: Ô chữ bí mật", en: "Review game: Secret crossword" },
      khoi: [
        { troChoi: { loai: "oChu", tuKhoa: "PAIR", hang: [
          { dap: "PROJECTOR", vt: 0, goiY: { vi: "Máy chiếu.", en: "It shows the laptop screen on a wall." } },
          { dap: "VGA", vt: 2, goiY: { vi: "Cáp 15 chân, không truyền tiếng.", en: "A 15-pin cable that carries no sound." } },
          { dap: "HDMI", vt: 3, goiY: { vi: "Cáp truyền hình và tiếng số.", en: "A cable for digital picture and sound." } },
          { dap: "SOURCE", vt: 3, goiY: { vi: "Nút chọn nguồn vào trên máy chiếu.", en: "The projector button to choose the input." } }
        ], loiKet: { vi: "PAIR – ghép đôi Bluetooth, chỉ với thiết bị tin cậy.", en: "PAIR – Bluetooth pairing, only with trusted devices." } } }
      ],
      giang: [["Solve the rows to find the keyword.", "Giải các hàng ngang để tìm từ khoá."]]
    },
    /* 19 */ { phut: 5,
      hd: { vi: "Tổng kết · Summary", en: "Summary" },
      tieu: { vi: "Ghi nhớ và nhiệm vụ về nhà", en: "Key points and homework" },
      khoi: [
        { ghiNho: [
          { vi: "Có dây: USB, HDMI, VGA, DisplayPort, Ethernet. Không dây: Bluetooth (gần), Wi-Fi (mạng cục bộ), Internet (từ xa).", en: "Wired: USB, HDMI, VGA, DisplayPort, Ethernet. Wireless: Bluetooth (close), Wi-Fi (local), the Internet (far)." },
          { vi: "Máy chiếu: cắm cáp → Source → `Windows + P` chọn chế độ.", en: "Projector: plug in → Source → `Windows + P` for the mode." },
          { vi: "Bluetooth: bật → tìm → so PIN, xác nhận → Send a File / Receive a File. Nhà thông minh: cài ứng dụng → Wi-Fi → đăng kí lên đám mây → đặt chế độ.", en: "Bluetooth: turn on → find → check the PIN, confirm → Send a File / Receive a File. Smart home: app → Wi-Fi → register to the cloud → set modes." }
        ] },
        { so: [
          { vi: "Làm bài Luyện tập 1 ở nhà, ghi lại nơi lưu tệp.", en: "Do Practice 1 at home and note where the file is saved." },
          { vi: "Hoàn thành Worksheet 22.", en: "Complete Worksheet 22." },
          { vi: "Chuẩn bị Bài 23. Chuẩn bị xây dựng trang web.", en: "Prepare for Lesson 23. Preparing to build a website." }
        ] }
      ],
      giang: [["You can now set up a classroom projector by yourself.", "Giờ em có thể tự lắp đặt máy chiếu cho lớp."]]
    },
    /* 20 */ { phut: 2,
      tieu: { vi: "Cảm ơn các em!", en: "Thank you!" },
      khoi: [{ p: { vi: "Hẹn gặp lại ở Bài 23. Chuẩn bị xây dựng trang web.", en: "See you in Lesson 23. Preparing to build a website." } }],
      giang: [["Thank you, everyone. See you next lesson!", "Cảm ơn cả lớp. Hẹn gặp lại bài sau!"]]
    }
  ]
};

/* Phần thêm lời giảng 18/12/2026: thêm câu giảng, câu hỏi, câu lệnh lớp học, thuật ngữ và gợi ý dạy cho giáo viên.
   Sửa nội dung trong biến T (khoá là số thứ tự slide). g = lời giảng, q = câu hỏi [EN, VI, đáp án], l = câu lệnh, t = thuật ngữ, m = gợi ý dạy. */
(function () {
  var B = window.BAI_GIANG, T = {"5": {"q": [["Which digital devices have you connected to a computer?", "Em đã kết nối thiết bị số nào với máy tính?", "For example a phone, a printer, a projector, a USB stick."]]}, "7": {"t": [["wired", "/ˈwaɪəd/", "có dây"], ["wireless", "/ˈwaɪələs/", "không dây"]]}, "8": {"l": [["Plug the cable in, then press Source on the projector.", "Cắm cáp rồi nhấn Source trên máy chiếu."]], "t": [["port", "/pɔːt/", "cổng kết nối"]]}, "9": {"g": [["Press Windows plus P to choose a display mode.", "Nhấn Windows + P để chọn chế độ hiển thị."]]}, "10": {"q": [["Your laptop has only USB-C and the projector has HDMI. What do you need?", "Máy tính chỉ có USB-C, máy chiếu có HDMI. Cần gì?", "A USB-C to HDMI adapter or cable."]]}, "11": {"l": [["Hands up for true, hands down for false.", "Giơ tay nếu đúng, bỏ tay nếu sai."]]}, "12": {"t": [["pair", "/peə/", "ghép đôi"]], "l": [["Make your phone visible, then pair it.", "Bật chế độ hiển thị trên điện thoại rồi ghép đôi."]]}, "13": {"m": "Nhắc HS chỉ cài ứng dụng từ kho chính thức và đặt mật khẩu mạnh cho tài khoản nhà thông minh."}, "15": {"q": [["The projector says No signal. What do you check first?", "Máy chiếu báo No signal. Em kiểm tra gì trước?", "The Source button and the cable."]]}, "19": {"m": "Gọi 2–3 HS mô tả bằng tiếng Anh cách nối máy tính với máy chiếu: First…, then…, finally…"}};
  Object.keys(T).forEach(function (k) {
    var s = B.slides[k - 1], t = T[k]; if (!s) return;
    if (t.g) s.giang = (s.giang || []).concat(t.g);
    if (t.q) s.hoiGV = (s.hoiGV || []).concat(t.q);
    if (t.l) s.lenh = (s.lenh || []).concat(t.l);
    if (t.t) s.tu = (s.tu || []).concat(t.t);
    if (t.m) s.meo = (s.meo ? s.meo + " " : "") + t.m;
  });
})();
